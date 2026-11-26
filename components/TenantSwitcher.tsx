"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/types";

export default function TenantSwitcher({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const daftar = user.allowedTenants ?? [];
  // Akun Klien A (atau PIC yang hanya memegang 1 ruang kerja) tidak melihat menu pilih klien sama sekali.
  if (daftar.length <= 1) return null;

  const kodeAktif = user.activeTenant?.code || daftar[0].code;
  const terkunci = Boolean(user.presentationLock);

  async function atur(payload: { clientCode?: string; presentationLock?: boolean }) {
    setBusy(true);
    try {
      const res = await fetch("/api/tenant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  if (terkunci) {
    return (
      <button
        type="button"
        className="btn ghost btn-lock locked"
        disabled={busy}
        onClick={() => atur({ presentationLock: false })}
        title="Daftar klien lain sedang disembunyikan untuk presentasi rapat. Klik untuk membuka kembali."
      >
        {"\u{1F512}"} Mode Rapat
      </button>
    );
  }

  return (
    <div className="tenant-bar">
      <select
        className="tenant-select"
        aria-label="Pilih ruang kerja klien"
        disabled={busy}
        value={kodeAktif}
        onChange={(e) => atur({ clientCode: e.target.value })}
      >
        {daftar.map((t) => (
          <option key={t.code} value={t.code}>
            {t.name}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="btn ghost btn-lock"
        disabled={busy}
        onClick={() => atur({ presentationLock: true })}
        title="Sembunyikan daftar klien lain saat berbagi layar rapat dengan klien ini"
      >
        {"\u{1F512}"} Kunci Layar
      </button>
    </div>
  );
}
