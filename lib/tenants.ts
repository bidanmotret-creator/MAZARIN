import { cookies } from "next/headers";
import type { TenantOption } from "./types";

export const COOKIE_ACTIVE_CLIENT = "mos_active_client";
export const COOKIE_PRESENT_LOCK = "mos_present_lock";
export const DEFAULT_BRIDGE_EMAIL = "pendamping@mazarin.internal";

export type TenantServerConfig = {
  code: string;
  name: string;
  url: string;
  secret: string;
  ownerWa: string;
  mazarinWa: string;
  bridgeEmail: string;
  isHub: boolean;
  configured: boolean;
};

const devMock = process.env.DEV_MOCK === "1" && process.env.NODE_ENV !== "production";

const MOCK_TENANTS: TenantServerConfig[] = [
  {
    code: "MAZ",
    name: "Mazarin Digital (Internal)",
    url: "https://mock.local/maz",
    secret: "mock-secret-mazarin-internal-000000",
    ownerWa: "",
    mazarinWa: process.env.NEXT_PUBLIC_MAZARIN_WA || "",
    bridgeEmail: DEFAULT_BRIDGE_EMAIL,
    isHub: true,
    configured: true,
  },
  {
    code: "BFK",
    name: "Bento For Kids",
    url: "https://mock.local/bfk",
    secret: "mock-secret-bento-for-kids-00000000",
    ownerWa: "",
    mazarinWa: process.env.NEXT_PUBLIC_MAZARIN_WA || "",
    bridgeEmail: DEFAULT_BRIDGE_EMAIL,
    isHub: false,
    configured: true,
  },
  {
    code: "ASY",
    name: "Asiyah Baby Spa & Mom Care",
    url: "https://mock.local/asy",
    secret: "mock-secret-asiyah-baby-spa-0000000",
    ownerWa: "",
    mazarinWa: process.env.NEXT_PUBLIC_MAZARIN_WA || "",
    bridgeEmail: DEFAULT_BRIDGE_EMAIL,
    isHub: false,
    configured: true,
  },
];

function isValidUrl(url: string): boolean {
  if (!url) return false;
  if (/ISI_DEPLOYMENT_ID_BARU|XXXXXXXX/i.test(url)) return false;
  return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/i.test(url.trim());
}

/** Membaca seluruh definisi ruang kerja klien di sisi server (tidak pernah dikirim ke browser). */
export function getAllTenants(): TenantServerConfig[] {
  if (devMock) return MOCK_TENANTS;

  const rawJson = (process.env.MOS_TENANTS_JSON || "").trim();
  const globalMazarinWa = (process.env.NEXT_PUBLIC_MAZARIN_WA || "").trim();
  const globalBridge = (process.env.MOS_BRIDGE_EMAIL || DEFAULT_BRIDGE_EMAIL).trim().toLowerCase();

  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const list: TenantServerConfig[] = parsed.map((item: any, idx: number) => {
          const code = String(item.code || `KLIEN_${idx + 1}`).trim().toUpperCase();
          const url = String(item.url || "").trim();
          const secret = String(item.secret || "").trim();
          const isHub = Boolean(item.isHub) || code === "MAZ";
          return {
            code,
            name: String(item.name || code).trim(),
            url,
            secret,
            ownerWa: String(item.ownerWa || "").trim(),
            mazarinWa: String(item.mazarinWa || globalMazarinWa).trim(),
            bridgeEmail: String(item.bridgeEmail || globalBridge).trim().toLowerCase(),
            isHub,
            configured: isValidUrl(url) && secret.length >= 32,
          };
        });
        if (!list.some((t) => t.isHub) && list.length > 0) {
          list[0].isHub = true;
        }
        return list;
      }
    } catch {
      /* fallback ke konfigurasi tunggal di bawah bila JSON rusak */
    }
  }

  // Fallback kompatibilitas mode 1 spreadsheet tunggal (.env.local lama)
  const singleUrl = (process.env.APPS_SCRIPT_URL || "").trim();
  const singleSecret = (process.env.APPS_SCRIPT_SECRET || "").trim();
  const singleName = (process.env.NEXT_PUBLIC_CLIENT_NAME || "Mazarin Digital").trim();
  const singleCode = (process.env.MOS_DEFAULT_CODE || "MAZ").trim().toUpperCase();

  return [
    {
      code: singleCode,
      name: singleName,
      url: singleUrl,
      secret: singleSecret,
      ownerWa: (process.env.NEXT_PUBLIC_OWNER_WA || "").trim(),
      mazarinWa: globalMazarinWa,
      bridgeEmail: globalBridge,
      isHub: true,
      configured: isValidUrl(singleUrl) && singleSecret.length >= 32,
    },
  ];
}

export function getConfiguredTenants(): TenantServerConfig[] {
  const all = getAllTenants();
  const ready = all.filter((t) => t.configured);
  return ready.length > 0 ? ready : all;
}

export function getHubTenant(): TenantServerConfig | undefined {
  const all = getAllTenants();
  return all.find((t) => t.isHub && t.configured) ?? all.find((t) => t.isHub) ?? all[0];
}

export function getTenantByCode(code: string): TenantServerConfig | undefined {
  const norm = String(code || "").trim().toUpperCase();
  return getAllTenants().find((t) => t.code === norm);
}

export function toTenantOption(t: TenantServerConfig): TenantOption {
  return {
    code: t.code,
    name: t.name,
    ownerWa: t.ownerWa,
    mazarinWa: t.mazarinWa,
  };
}

function parseClientCodes(raw: string): string[] {
  return raw
    .split(/[,;\s]+/)
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

/**
 * Menentukan kode ruang kerja klien mana saja yang boleh dibuka oleh personel Tim Mazarin (per PIC).
 * Urutan prioritas:
 *   1) Kolom `Allowed_Clients` pada tab MASTER_USER di Sheet Pusat MAZ (mis. `*` atau `BFK,ASY`).
 *   2) Variabel server `MOS_PIC_ACCESS_JSON` (mis. `{"pic@mazarin.com":["BFK","ASY"],"owner@mazarin.com":["*"]}`).
 *   3) Default aman (least-privilege):
 *      - Role Owner / Admin Mazarin mendapat akses seluruh klien aktif (`*`).
 *      - Role staf/PIC yang belum diisi daftar kliennya hanya mendapat ruang kerja internal `MAZ`.
 */
export function resolveMazarinAllowedCodes(email: string, role: string, sheetAllowedClients?: string): string[] {
  const configured = getConfiguredTenants();
  const allCodes = configured.map((t) => t.code);
  const hubCode = getHubTenant()?.code ?? allCodes[0] ?? "MAZ";

  const fromSheet = String(sheetAllowedClients || "").trim();
  let tokens: string[] = [];

  if (fromSheet) {
    tokens = parseClientCodes(fromSheet);
  } else {
    const picJson = (process.env.MOS_PIC_ACCESS_JSON || "").trim();
    if (picJson) {
      try {
        const map = JSON.parse(picJson) as Record<string, string[] | string>;
        const entry = map[email.toLowerCase()] ?? map["*"];
        if (Array.isArray(entry)) tokens = entry.map((x) => String(x).trim().toUpperCase()).filter(Boolean);
        else if (typeof entry === "string") tokens = parseClientCodes(entry);
      } catch {
        /* abaikan bila format JSON salah */
      }
    }
  }

  if (tokens.includes("*") || tokens.includes("ALL") || tokens.includes("SEMUA")) {
    return allCodes;
  }

  if (tokens.length > 0) {
    const valid = tokens.filter((c) => allCodes.includes(c));
    return valid.length > 0 ? valid : [hubCode];
  }

  const isAdminRole = /^(owner|admin|super\s*admin|pimpinan|direktur)$/i.test(String(role || "").trim());
  if (isAdminRole || allCodes.length <= 1) {
    return allCodes;
  }

  // Fail-safe PIC: bila belum di-assign ke klien tertentu, hanya buka internal Mazarin
  return allCodes.includes(hubCode) ? [hubCode] : [allCodes[0]];
}

/** Membaca pilihan klien aktif & status kunci layar presentasi dari cookie, divalidasi ketat terhadap hak akses sesi. */
export function readTenantCookies(allowedCodes: string[]): {
  activeTenant: TenantServerConfig | undefined;
  allowedTenants: TenantOption[];
  presentationLock: boolean;
} {
  const configured = getConfiguredTenants();
  const allowedConfigs = configured.filter((t) => allowedCodes.includes(t.code));
  const fallbackList = allowedConfigs.length > 0 ? allowedConfigs : configured.slice(0, 1);

  let cookieCode = "";
  let presentationLock = false;
  try {
    const jar = cookies();
    cookieCode = (jar.get(COOKIE_ACTIVE_CLIENT)?.value || "").trim().toUpperCase();
    presentationLock = jar.get(COOKIE_PRESENT_LOCK)?.value === "1";
  } catch {
    /* dipanggil di luar konteks request */
  }

  const chosen = fallbackList.find((t) => t.code === cookieCode) ?? fallbackList[0];
  return {
    activeTenant: chosen,
    allowedTenants: fallbackList.map(toTenantOption),
    presentationLock,
  };
}
