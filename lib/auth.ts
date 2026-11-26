import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { callTenantApi } from "./api";
import {
  getConfiguredTenants,
  getHubTenant,
  readTenantCookies,
  resolveMazarinAllowedCodes,
  toTenantOption,
} from "./tenants";
import type { SessionUser } from "./types";

const devMock = process.env.DEV_MOCK === "1" && process.env.NODE_ENV !== "production";

export const MIN_PASSWORD = 10;
export const MAX_PASSWORD = 72; // batas bcrypt

type AuthInfo = {
  allowed: boolean;
  name: string;
  role: string;
  hash: string;
  locked: boolean;
  allowedClients?: string;
};

export type VerifiedLogin = {
  name: string;
  role: string;
  userType: "MAZARIN" | "CLIENT";
  homeTenant: string;
  allowedCodes: string[];
};

// Hash tiruan supaya waktu respons tidak membocorkan apakah sebuah email terdaftar.
let dummyHash: string | null = null;
const getDummy = () => (dummyHash ??= bcrypt.hashSync("tidak-dipakai-sama-sekali", 12));

/** Memeriksa kata sandi terhadap satu tenant tertentu (dipakai juga saat ganti kata sandi). */
export async function verifyPasswordOnTenant(
  tenantCode: string,
  email: string,
  password: string
): Promise<AuthInfo | null> {
  if (!email || !password || password.length > MAX_PASSWORD) return null;

  let info: AuthInfo;
  try {
    info = await callTenantApi<AuthInfo>(tenantCode, "auth.get", email);
  } catch {
    return null;
  }

  if (info.locked) {
    await bcrypt.compare(password, getDummy());
    return null;
  }

  if (!info.hash && !info.allowed) {
    return null;
  }

  const ok = await bcrypt.compare(password, info.hash || getDummy());
  if (!ok || !info.allowed || !info.hash) {
    await callTenantApi(tenantCode, "auth.fail", email).catch(() => undefined);
    return null;
  }
  await callTenantApi(tenantCode, "auth.clear", email).catch(() => undefined);
  return info;
}

/**
 * Login 1 pintu untuk Tim Mazarin & Klien:
 * 1) Cek Sheet Pusat Mazarin (MAZ) terlebih dahulu -> bila cocok, masuk sebagai MAZARIN dengan daftar klien sesuai PIC.
 * 2) Bila tidak terdaftar di MAZ, cek Sheet Klien yang aktif -> bila cocok di Klien A, terkunci mutlak ke Klien A saja.
 */
export async function verifyPassword(email: string, password: string): Promise<VerifiedLogin | null> {
  if (!email || !password || password.length > MAX_PASSWORD) return null;

  const hub = getHubTenant();
  const configured = getConfiguredTenants();

  // 1. Cek di Sheet Pusat Mazarin (Hub)
  if (hub && hub.configured) {
    try {
      const hubInfo = await callTenantApi<AuthInfo>(hub.code, "auth.get", email);
      if (hubInfo.locked) {
        await bcrypt.compare(password, getDummy());
        return null;
      }
      if (hubInfo.hash || hubInfo.allowed) {
        const ok = await bcrypt.compare(password, hubInfo.hash || getDummy());
        if (!ok || !hubInfo.allowed || !hubInfo.hash) {
          await callTenantApi(hub.code, "auth.fail", email).catch(() => undefined);
          return null;
        }
        await callTenantApi(hub.code, "auth.clear", email).catch(() => undefined);
        const allowedCodes = resolveMazarinAllowedCodes(email, hubInfo.role, hubInfo.allowedClients);
        return {
          name: hubInfo.name,
          role: hubInfo.role,
          userType: "MAZARIN",
          homeTenant: hub.code,
          allowedCodes,
        };
      }
    } catch {
      /* lanjut cek tenant klien bila hub gagal dijangkau sementara */
    }
  }

  // 2. Cek di Sheet Klien (hanya tenant yang sudah dikonfigurasi selain Hub)
  const clientTenants = configured.filter((t) => t.configured && (!hub || t.code !== hub.code));
  if (clientTenants.length === 0) {
    await bcrypt.compare(password, getDummy());
    return null;
  }

  const probes = await Promise.all(
    clientTenants.map(async (t) => {
      try {
        const info = await callTenantApi<AuthInfo>(t.code, "auth.get", email);
        return { code: t.code, info };
      } catch {
        return null;
      }
    })
  );

  const candidates = probes.filter((p): p is { code: string; info: AuthInfo } =>
    Boolean(p && (p.info.hash || p.info.allowed || p.info.locked))
  );

  if (candidates.length === 0) {
    await bcrypt.compare(password, getDummy());
    return null;
  }

  const matchedCodes: string[] = [];
  let matchedName = "";
  let matchedRole = "";

  for (const c of candidates) {
    if (c.info.locked) {
      await bcrypt.compare(password, getDummy());
      continue;
    }
    const ok = await bcrypt.compare(password, c.info.hash || getDummy());
    if (!ok || !c.info.allowed || !c.info.hash) {
      await callTenantApi(c.code, "auth.fail", email).catch(() => undefined);
      continue;
    }
    await callTenantApi(c.code, "auth.clear", email).catch(() => undefined);
    matchedCodes.push(c.code);
    if (!matchedName) matchedName = c.info.name;
    if (!matchedRole) matchedRole = c.info.role;
  }

  if (matchedCodes.length === 0) return null;

  return {
    name: matchedName,
    role: matchedRole,
    userType: "CLIENT",
    homeTenant: matchedCodes[0],
    allowedCodes: matchedCodes,
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Email dan kata sandi",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Kata sandi", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = String(credentials?.password ?? "");
        const who = await verifyPassword(email, password);
        if (!who) return null;
        return {
          id: email,
          email,
          name: who.name,
          role: who.role,
          userType: who.userType,
          homeTenant: who.homeTenant,
          allowedCodes: who.allowedCodes,
        } as any;
      },
    }),
  ],
  pages: { signIn: "/login", error: "/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as any;
        token.role = u.role ?? "";
        token.displayName = u.name ?? "";
        token.userType = u.userType ?? "CLIENT";
        token.homeTenant = u.homeTenant ?? (getHubTenant()?.code || "MAZ");
        token.allowedCodes = Array.isArray(u.allowedCodes) ? u.allowedCodes : [token.homeTenant];
        token.revoked = false;
        token.checkedAt = Date.now();
        return token;
      }

      // Cek ulang peran/status & daftar klien PIC tiap 5 menit ke homeTenant pengguna.
      const stale = token.checkedAt === undefined || Date.now() - (token.checkedAt as number) > 5 * 60 * 1000;
      const homeCode = String(token.homeTenant || getHubTenant()?.code || "MAZ");
      if (token.email && stale) {
        try {
          const who = await callTenantApi<{
            allowed: boolean;
            name: string;
            role: string;
            allowedClients?: string;
          }>(homeCode, "whoami", String(token.email));
          if (!who.allowed) return { ...token, role: null, revoked: true, checkedAt: Date.now() };
          token.role = who.role;
          token.displayName = who.name;
          if (token.userType === "MAZARIN") {
            token.allowedCodes = resolveMazarinAllowedCodes(String(token.email), who.role, who.allowedClients);
          }
          token.revoked = false;
          token.checkedAt = Date.now();
        } catch {
          /* pakai nilai lama bila Apps Script sedang tidak terjangkau */
        }
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).role = token.role ?? null;
      (session as any).revoked = token.revoked ?? false;
      (session as any).userType = token.userType ?? "CLIENT";
      (session as any).homeTenant = token.homeTenant ?? (getHubTenant()?.code || "MAZ");
      (session as any).allowedCodes = Array.isArray(token.allowedCodes)
        ? token.allowedCodes
        : [(session as any).homeTenant];
      if (token.displayName) session.user = { ...session.user, name: token.displayName as string };
      return session;
    },
  },
};

/** Dipakai di halaman server & API route. Mengembalikan user beserta ruang kerja klien yang diizinkan sesi. */
export async function currentUser(): Promise<SessionUser | null> {
  if (devMock) {
    const mockEmail = (process.env.DEV_MOCK_EMAIL || "uji@mazarin.local").trim().toLowerCase();
    const mockType = process.env.DEV_MOCK_USER_TYPE === "CLIENT" ? "CLIENT" : "MAZARIN";
    const allowedCodes =
      mockType === "CLIENT"
        ? [(process.env.DEV_MOCK_CLIENT_CODE || "BFK").trim().toUpperCase()]
        : resolveMazarinAllowedCodes(mockEmail, process.env.DEV_MOCK_ROLE || "Owner", process.env.DEV_MOCK_ALLOWED || "*");
    const { activeTenant, allowedTenants, presentationLock } = readTenantCookies(allowedCodes);
    return {
      email: mockEmail,
      name: mockType === "CLIENT" ? "Owner Klien (uji)" : "Karvien (uji)",
      role: process.env.DEV_MOCK_ROLE || "Owner",
      userType: mockType,
      homeTenant: mockType === "CLIENT" ? allowedCodes[0] : "MAZ",
      activeTenant: activeTenant ? toTenantOption(activeTenant) : undefined,
      allowedTenants,
      presentationLock,
    };
  }

  const s = await getServerSession(authOptions);
  if (!s?.user?.email || (s as any).revoked) return null;

  const homeTenant = String((s as any).homeTenant || getHubTenant()?.code || "MAZ");
  const allowedCodes: string[] = Array.isArray((s as any).allowedCodes) && (s as any).allowedCodes.length > 0
    ? (s as any).allowedCodes
    : [homeTenant];

  const { activeTenant, allowedTenants, presentationLock } = readTenantCookies(allowedCodes);

  return {
    email: s.user.email.toLowerCase(),
    name: s.user.name ?? s.user.email,
    role: (s as any).role ?? "",
    userType: (s as any).userType === "MAZARIN" ? "MAZARIN" : "CLIENT",
    homeTenant,
    activeTenant: activeTenant ? toTenantOption(activeTenant) : undefined,
    allowedTenants,
    presentationLock,
  };
}
