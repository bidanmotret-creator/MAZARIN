import type { ScorecardData, WeeklyList } from "./types";
import {
  getMockScorecardByTenant,
  getMockVtoByTenant,
  mockMeeting,
  mockRocks,
  mockRoles,
  mockWeekly,
  mockWork,
} from "./mock";
import { getConfiguredTenants, getHubTenant, getTenantByCode, readTenantCookies } from "./tenants";

const devMock = process.env.DEV_MOCK === "1" && process.env.NODE_ENV !== "production";

type ApiResult<T> = { ok: true; data: T } | { ok: false; code: string; message: string };

async function postToAppsScript<T>(
  url: string,
  secret: string,
  action: string,
  email: string,
  payload: unknown
): Promise<T> {
  if (!url || !secret) throw new Error("Konfigurasi koneksi ruang kerja klien ini belum diisi.");

  const res = await fetch(url, {
    method: "POST",
    // text/plain menghindari preflight CORS dan memang yang diharapkan Apps Script
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret, email, action, payload }),
    redirect: "follow",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Apps Script membalas ${res.status}`);

  let json: ApiResult<T>;
  try {
    json = await res.json();
  } catch {
    throw new Error("Balasan Apps Script bukan JSON (cek deployment dan hak akses).");
  }
  if (!json.ok) throw new Error(json.message || json.code);
  return json.data;
}

/** Panggilan langsung ke ruang kerja (tenant) spesifik — dipakai oleh modul autentikasi & ganti sandi. */
export async function callTenantApi<T>(
  tenantCode: string,
  action: string,
  email: string,
  payload: unknown = {}
): Promise<T> {
  const tenant = getTenantByCode(tenantCode) ?? getHubTenant();
  if (devMock) return mockHandler(tenant?.code || "MAZ", tenant?.name || "Mazarin Digital", action, payload) as T;
  if (!tenant || !tenant.configured) {
    throw new Error(`Ruang kerja '${tenantCode}' belum terhubung ke URL Apps Script aktif.`);
  }
  return postToAppsScript<T>(tenant.url, tenant.secret, action, email, payload);
}

/**
 * Panggilan server-ke-server ke Apps Script milik klien yang sedang aktif di sesi pengguna.
 * Kode klien dikunci berdasarkan allowedCodes pada JWT sesi server (mustahil ditembus ke klien lain).
 */
export async function callApi<T>(action: string, email: string, payload: unknown = {}): Promise<T> {
  if (devMock) {
    const allCodes = getConfiguredTenants().map((t) => t.code);
    const { activeTenant } = readTenantCookies(allCodes);
    return mockHandler(
      activeTenant?.code || "MAZ",
      activeTenant?.name || "Mazarin Digital",
      action,
      payload
    ) as T;
  }

  // Ambil sesi secara dinamis agar tidak terjadi impor melingkar saat inisialisasi modul
  const { getServerSession } = await import("next-auth");
  const { authOptions } = await import("./auth");
  const session = await getServerSession(authOptions);

  const hub = getHubTenant();
  const homeCode = String((session as any)?.homeTenant || hub?.code || "MAZ");
  const userType: "MAZARIN" | "CLIENT" = (session as any)?.userType === "MAZARIN" ? "MAZARIN" : "CLIENT";
  const allowedCodes: string[] =
    Array.isArray((session as any)?.allowedCodes) && (session as any).allowedCodes.length > 0
      ? (session as any).allowedCodes
      : [homeCode];

  const { activeTenant } = readTenantCookies(allowedCodes);
  const target = activeTenant ?? getTenantByCode(allowedCodes[0]);
  if (!target || !target.configured) {
    throw new Error("Ruang kerja klien ini belum dihubungkan ke Spreadsheet / Apps Script aktif.");
  }

  // Bila PIC Tim Mazarin membuka Sheet Klien A, coba email asli PIC lebih dulu;
  // bila belum terdaftar di MASTER_USER Sheet Klien A, otomatis gunakan akun jembatan resmi Mazarin.
  const isCrossTenantMazarin = userType === "MAZARIN" && target.code !== homeCode;
  if (!isCrossTenantMazarin) {
    return postToAppsScript<T>(target.url, target.secret, action, email, payload);
  }

  try {
    return await postToAppsScript<T>(target.url, target.secret, action, email, payload);
  } catch (err: any) {
    const msg = String(err?.message || "");
    if (target.bridgeEmail && target.bridgeEmail !== email && /tidak terdaftar|FORBIDDEN/i.test(msg)) {
      return postToAppsScript<T>(target.url, target.secret, action, target.bridgeEmail, payload);
    }
    throw err;
  }
}

function mockHandler(tenantCode: string, tenantName: string, action: string, payload: any): unknown {
  const sc = getMockScorecardByTenant(tenantCode);
  switch (action) {
    case "whoami":
      return { allowed: true, name: "Karvien (uji)", role: "Owner", allowedClients: "*" };
    case "auth.get":
      return { allowed: true, name: "Karvien (uji)", role: "Owner", hash: "", locked: false, allowedClients: "*" };
    case "auth.fail":
    case "auth.clear":
    case "auth.setPassword":
      return {};
    case "scorecard.get":
      return sc;
    case "scorecard.weekly": {
      const kpis = [...sc.company, ...Object.values(sc.departments).flat()].map((k) => ({
        key: `${k.department}||${k.kpiName}`,
        department: k.department,
        kpiName: k.kpiName,
        target: k.target,
        owner: k.owner,
        linkedRock: "",
        currentActual: null,
      }));
      return { ...mockWeekly, weekDateStr: payload?.week || mockWeekly.weekDateStr, kpis };
    }
    case "scorecard.submit":
      return { updated: Object.keys(payload?.scores || {}).length, added: 0 };
    case "rocks.list":
      return mockRocks;
    case "rocks.save":
      return { created: !payload?.id };
    case "work.list":
      return mockWork;
    case "issues.save":
    case "issues.solve":
    case "todos.save":
    case "todos.finish":
    case "meeting.save":
    case "meeting.finish":
      return {};
    case "meeting.workspace":
      return {
        ...mockMeeting,
        scorecard: {
          onTrack: sc.summary.onTrack,
          warning: sc.summary.warning,
          offTrack: sc.summary.offTrack,
          total: sc.summary.total,
        },
      };
    case "vto.get":
      return getMockVtoByTenant(tenantCode, tenantName);
    case "vto.save":
      return { ...getMockVtoByTenant(tenantCode, tenantName).vto, ...(payload || {}) };
    case "roles.get":
      return mockRoles;
    case "roles.save":
    case "roles.seed":
      return { success: true };
    default:
      throw new Error("Aksi tidak dikenal: " + action);
  }
}

export type { ScorecardData, WeeklyList };
