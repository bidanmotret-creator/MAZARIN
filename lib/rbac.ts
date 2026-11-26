import type { SessionUser } from "./types";

const MANAGER_ROLE_RE = /^(owner|admin|super\s*admin|pimpinan|direktur|manajer|manager|pendamping|pelaksana\s*harian|integrator)$/i;
const USER_ADMIN_ROLE_RE = /^(owner|admin|super\s*admin|pimpinan|direktur)$/i;

/**
 * Boleh mengelola struktur strategis (Lembar Arah, Peta Peran, Master KPI Kartu Skor, Bagi Tugas).
 * Tim Mazarin (pendamping agensi) serta Owner/Admin/Manajer bisnis memiliki izin ini;
 * staf pelaksana harian tetap bisa mengisi Kartu Skor mingguan, Masalah, dan Tugas 7 Hari.
 */
export function canManageStructure(user: SessionUser | null): boolean {
  if (!user) return false;
  if (user.userType === "MAZARIN") return true;
  return MANAGER_ROLE_RE.test(String(user.role || "").trim());
}

/**
 * Boleh menambah/menonaktifkan akun pengguna & mengatur ulang kata sandi di ruang kerja aktif.
 * Hanya Owner/Admin bisnis atau Owner/Admin Mazarin.
 */
export function canManageUsers(user: SessionUser | null): boolean {
  if (!user) return false;
  return USER_ADMIN_ROLE_RE.test(String(user.role || "").trim());
}
