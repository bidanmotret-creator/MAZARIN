"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { RolesData, SeatNode } from "@/lib/types";
import Istilah from "./Istilah";

type Mode = "bagan_padat" | "bagan" | "samping" | "grid" | "tabel";
const MODE: { id: Mode; label: string; tip: string }[] = [
  { id: "bagan_padat", label: "Bagan Padat", tip: "Pohon organisasi ringkas muat 1 layar (klik kursi untuk ubah/lihat tugas)" },
  { id: "bagan", label: "Bagan Detail", tip: "Pohon organisasi lengkap dengan seluruh butir tanggung jawab" },
  { id: "samping", label: "Pohon Samping", tip: "Bagan menyamping kiri ke kanan — cocok bila cabang banyak" },
  { id: "grid", label: "Kartu Grid", tip: "Grid multi-kolom padat dikelompokkan per departemen" },
  { id: "tabel", label: "Tabel Padat", tip: "Ringkasan spreadsheet satu baris per kursi" },
];
const KUNCI_MODE = "mos_peta_peran_mode_v2";
type StatusFilter = "ALL" | "ok" | "warn" | "bad";

const statusKursi = (s: SeatNode): "warn" | "bad" | "ok" => (s.isVacant ? "warn" : s.hasIssue ? "bad" : "ok");
const labelStatus = (s: SeatNode) => (s.isVacant ? "Kursi belum terisi" : s.hasIssue ? "Perlu tinjau kecocokan" : "Kecocokan peran lengkap");

/** Tiga penanda kecocokan peran: P = Paham, M = Mau, K = Mampu & punya waktu. */
function Penanda({ s }: { s: SeatNode }) {
  const baris: [string, string, boolean, boolean][] = [
    ["P", "Paham perannya", s.gwc.getSet, s.gwc.get],
    ["M", "Mau menjalaninya", s.gwc.wantSet, s.gwc.want],
    ["K", "Mampu dan punya waktu", s.gwc.capacitySet, s.gwc.capacity],
  ];
  return (
    <span className="gwc-baris">
      {baris.map(([h, lab, set, val]) => {
        const teks = `${lab}: ${!set ? "belum dinilai" : val ? "Ya" : "Belum"}`;
        return <span key={h} className={`gwc ${!set ? "na" : val ? "ok" : "bad"}`} title={teks} aria-label={teks}>{h}</span>;
      })}
    </span>
  );
}

function Cabang({ s, onUbah, padat }: { s: SeatNode; onUbah: (s: SeatNode) => void; padat?: boolean }) {
  const [buka, setBuka] = useState(false);
  return (
    <li className="bn">
      <div className={`kursi ${statusKursi(s)}${padat ? " padat" : ""}`}>
        <div className="kursi-top">
          <div className="kursi-nama">{s.name}</div>
          {s.department && <span className="kursi-dept-pill">{s.department}</span>}
        </div>
        <div className={`kursi-pemilik${s.isVacant ? " kosong" : ""}`}>{s.isVacant ? "Belum terisi" : s.owner}</div>
        {s.roles.length > 0 && (!padat || buka) && (
          <ol className="kursi-peran">{s.roles.map((r, i) => <li key={i}>{r}</li>)}</ol>
        )}
        <div className="kursi-kaki">
          <Penanda s={s} />
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {padat && s.roles.length > 0 && (
              <button
                type="button"
                className="btn ghost kursi-mini-btn"
                onClick={() => setBuka((v) => !v)}
                title="Lihat rincian tugas"
              >
                {buka ? "Tutup" : `${s.roles.length} tugas`}
              </button>
            )}
            <button type="button" className="btn ghost kursi-mini-btn" onClick={() => onUbah(s)} aria-label={`Ubah kursi ${s.name}`}>Ubah</button>
          </div>
        </div>
      </div>
      {s.children && s.children.length > 0 && (
        <ul className="bt">{s.children.map((c) => <Cabang key={c.id} s={c} onUbah={onUbah} padat={padat} />)}</ul>
      )}
    </li>
  );
}

function CabangSamping({ s, onUbah }: { s: SeatNode; onUbah: (s: SeatNode) => void }) {
  return (
    <li className="ht-node">
      <div className={`kursi padat ht-card ${statusKursi(s)}`}>
        <div className="kursi-top">
          <div className="kursi-nama">{s.name}</div>
          {s.department && <span className="kursi-dept-pill">{s.department}</span>}
        </div>
        <div className={`kursi-pemilik${s.isVacant ? " kosong" : ""}`}>{s.isVacant ? "Belum terisi" : s.owner}</div>
        {s.roles.length > 0 && (
          <div className="ht-roles" title={s.roles.join(" • ")}>
            {s.roles.slice(0, 2).join(" · ")}{s.roles.length > 2 ? ` (+${s.roles.length - 2})` : ""}
          </div>
        )}
        <div className="kursi-kaki">
          <Penanda s={s} />
          <button type="button" className="btn ghost kursi-mini-btn" onClick={() => onUbah(s)}>Ubah</button>
        </div>
      </div>
      {s.children && s.children.length > 0 && (
        <ul className="ht-children">{s.children.map((c) => <CabangSamping key={c.id} s={c} onUbah={onUbah} />)}</ul>
      )}
    </li>
  );
}

type EditForm = {
  id: string;
  name: string;
  Owner: string;
  Department: string;
  Role_1: string;
  Role_2: string;
  Role_3: string;
  Role_4: string;
  Role_5: string;
  GWC_Get: string;
  GWC_Want: string;
  GWC_Capacity: string;
  Notes: string;
};

function flattenSeats(nodes: SeatNode[], level = 0): { node: SeatNode; level: number }[] {
  const out: { node: SeatNode; level: number }[] = [];
  for (const n of nodes) {
    out.push({ node: n, level });
    if (n.children && n.children.length > 0) {
      out.push(...flattenSeats(n.children, level + 1));
    }
  }
  return out;
}

export default function RolesBoard({ data }: { data: RolesData }) {
  const router = useRouter();
  const [edit, setEdit] = useState<EditForm | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [mode, setMode] = useState<Mode>("bagan_padat");
  const [stFilter, setStFilter] = useState<StatusFilter>("ALL");
  const formRef = useRef<HTMLFormElement>(null);

  // Ingat pilihan mode di browser ini.
  useEffect(() => {
    try {
      const v = localStorage.getItem(KUNCI_MODE);
      if (v === "bagan_padat" || v === "bagan" || v === "samping" || v === "grid" || v === "tabel") setMode(v);
    } catch {}
  }, []);
  const pilihMode = (m: Mode) => {
    setMode(m);
    try { localStorage.setItem(KUNCI_MODE, m); } catch {}
  };
  // Formulir ubah ada di atas, jadi bawa ke layar saat dibuka dari bagan atau daftar.
  useEffect(() => {
    if (edit && formRef.current) {
      const kurang = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      formRef.current.scrollIntoView({ behavior: kurang ? "auto" : "smooth", block: "start" });
    }
  }, [edit?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const chart = data.chart;
  const barisSemua = flattenSeats(chart.tree || []);
  const baris = stFilter === "ALL" ? barisSemua : barisSemua.filter(({ node }) => statusKursi(node) === stFilter);
  const deptGroups = Array.from(
    baris.reduce((acc, item) => {
      const key = item.node.department || "Pimpinan & Umum";
      const arr = acc.get(key) || [];
      arr.push(item);
      acc.set(key, arr);
      return acc;
    }, new Map<string, { node: SeatNode; level: number }[]>())
  );

  function mulaiUbah(s: SeatNode) {
    setMsg(null);
    setEdit({
      id: s.id,
      name: s.name,
      Owner: s.raw.Owner || "",
      Department: s.raw.Department || "",
      Role_1: s.raw.Role_1 || "",
      Role_2: s.raw.Role_2 || "",
      Role_3: s.raw.Role_3 || "",
      Role_4: s.raw.Role_4 || "",
      Role_5: s.raw.Role_5 || "",
      GWC_Get: s.raw.GWC_Get || "Yes",
      GWC_Want: s.raw.GWC_Want || "Yes",
      GWC_Capacity: s.raw.GWC_Capacity || "Yes",
      Notes: s.raw.Notes || "",
    });
  }

  async function kirim(body: Record<string, unknown>, okText: string) {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.message);
      setMsg({ ok: true, text: okText });
      setEdit(null);
      router.refresh();
    } catch (err: any) {
      setMsg({ ok: false, text: err.message || "Gagal menyimpan." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="role-exec-bar">
        <div className="role-kpis">
          <button type="button" className={`rk${stFilter === "ALL" ? " on" : ""}`} onClick={() => setStFilter("ALL")}>
            <b>{chart.stats.total}</b><span>Total Kursi</span>
          </button>
          <button type="button" className={`rk ok${stFilter === "ok" ? " on" : ""}`} onClick={() => setStFilter(stFilter === "ok" ? "ALL" : "ok")}>
            <b>{Math.max(0, chart.stats.total - chart.stats.vacant)}</b><span>Terisi</span>
          </button>
          <button type="button" className={`rk warn${stFilter === "warn" ? " on" : ""}`} onClick={() => setStFilter(stFilter === "warn" ? "ALL" : "warn")}>
            <b>{chart.stats.vacant}</b><span>Kosong</span>
          </button>
          <button type="button" className={`rk bad${stFilter === "bad" ? " on" : ""}`} onClick={() => setStFilter(stFilter === "bad" ? "ALL" : "bad")}>
            <b>{chart.stats.gwcIssue}</b><span>Perlu Tinjau</span>
          </button>
        </div>
        <div className="role-exec-note muted">
          1 kursi = 1 PIC · <Istilah id="gwc" ringkas />: <span className="gwc ok">P</span> Paham · <span className="gwc ok">M</span> Mau · <span className="gwc ok">K</span> Mampu
          {chart.empty && (
            <button type="button" className="btn" style={{ marginLeft: 10, padding: "4px 10px", fontSize: ".78rem" }} disabled={busy} onClick={() => kirim({ action: "seed" }, "Kerangka awal Peta Peran berhasil dibuat.")}>
              {busy ? "Membuat..." : "Buat Kerangka Awal"}
            </button>
          )}
        </div>
      </div>

      <div className="mode-bar no-print">
        <div className="mode-judul" id="mode-peta-label">Pilihan Tampilan</div>
        <div className="mode-pilih" role="radiogroup" aria-labelledby="mode-peta-label">
          {MODE.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              className={mode === m.id ? "on" : ""}
              title={m.tip}
              onClick={() => pilihMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        {stFilter !== "ALL" && (
          <button type="button" className="btn ghost" style={{ padding: "4px 10px", fontSize: ".76rem" }} onClick={() => setStFilter("ALL")}>
            Reset Filter ({baris.length}/{barisSemua.length})
          </button>
        )}
      </div>

      {edit && (
        <form
          ref={formRef}
          className="card block"
          onSubmit={(e) => {
            e.preventDefault();
            const { id, name, ...raw } = edit;
            kirim({ action: "save", id, data: { Seat_Name: name, ...raw } }, "Kursi peran berhasil diperbarui.");
          }}
        >
          <h2>Ubah Kursi: {edit.name}</h2>
          <div className="formgrid" style={{ marginTop: 12 }}>
            <label className="f">Nama Kursi Peran
              <input type="text" required maxLength={120} value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
            </label>
            <label className="f">Penanggung Jawab
              <input type="text" maxLength={120} list="opsi-pemilik-peran" value={edit.Owner} onChange={(e) => setEdit({ ...edit, Owner: e.target.value })} placeholder="Kosongkan bila masih celah" />
              <datalist id="opsi-pemilik-peran">
                {data.options.users.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
              </datalist>
            </label>
            <label className="f">Departemen / Fungsi
              <input type="text" maxLength={100} list="opsi-dept-peran" value={edit.Department} onChange={(e) => setEdit({ ...edit, Department: e.target.value })} />
              <datalist id="opsi-dept-peran">
                {data.options.departments.map((d) => <option key={d} value={d} />)}
              </datalist>
            </label>
          </div>

          <div className="formgrid" style={{ marginTop: 12 }}>
            <label className="f">Tanggung Jawab Utama 1
              <input type="text" maxLength={200} value={edit.Role_1} onChange={(e) => setEdit({ ...edit, Role_1: e.target.value })} />
            </label>
            <label className="f">Tanggung Jawab Utama 2
              <input type="text" maxLength={200} value={edit.Role_2} onChange={(e) => setEdit({ ...edit, Role_2: e.target.value })} />
            </label>
            <label className="f">Tanggung Jawab Utama 3
              <input type="text" maxLength={200} value={edit.Role_3} onChange={(e) => setEdit({ ...edit, Role_3: e.target.value })} />
            </label>
            <label className="f">Tanggung Jawab Utama 4 (opsional)
              <input type="text" maxLength={200} value={edit.Role_4} onChange={(e) => setEdit({ ...edit, Role_4: e.target.value })} />
            </label>
            <label className="f">Tanggung Jawab Utama 5 (opsional)
              <input type="text" maxLength={200} value={edit.Role_5} onChange={(e) => setEdit({ ...edit, Role_5: e.target.value })} />
            </label>
          </div>

          <div className="formgrid" style={{ marginTop: 12 }}>
            <label className="f">Paham Perannya?
              <select value={edit.GWC_Get} onChange={(e) => setEdit({ ...edit, GWC_Get: e.target.value })}>
                <option value="Yes">Ya</option>
                <option value="No">Belum</option>
              </select>
            </label>
            <label className="f">Mau Menjalaninya?
              <select value={edit.GWC_Want} onChange={(e) => setEdit({ ...edit, GWC_Want: e.target.value })}>
                <option value="Yes">Ya</option>
                <option value="No">Belum</option>
              </select>
            </label>
            <label className="f">Mampu &amp; Punya Waktu?
              <select value={edit.GWC_Capacity} onChange={(e) => setEdit({ ...edit, GWC_Capacity: e.target.value })}>
                <option value="Yes">Ya</option>
                <option value="No">Belum</option>
              </select>
            </label>
          </div>

          <label className="f" style={{ marginTop: 12 }}>Catatan Kursi / Runbook
            <textarea rows={2} maxLength={500} value={edit.Notes} onChange={(e) => setEdit({ ...edit, Notes: e.target.value })} />
          </label>

          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button className="btn" disabled={busy}>{busy ? "Menyimpan..." : "Simpan Kursi"}</button>
            <button type="button" className="btn ghost" onClick={() => setEdit(null)}>Batal</button>
          </div>
        </form>
      )}

      {(mode === "bagan_padat" || mode === "bagan") && (
        chart.tree && chart.tree.length > 0 ? (
          <div className={`bagan${mode === "bagan_padat" ? " padat" : ""}`} tabIndex={0} aria-label="Bagan kursi peran, geser ke samping bila lebar">
            <ul className="bt akar">{chart.tree.map((s) => <Cabang key={s.id} s={s} onUbah={mulaiUbah} padat={mode === "bagan_padat"} />)}</ul>
          </div>
        ) : (
          <div className="empty">Belum ada kursi peran.</div>
        )
      )}

      {mode === "samping" && (
        chart.tree && chart.tree.length > 0 ? (
          <div className="bagan ht-wrap" tabIndex={0} aria-label="Bagan menyamping kiri ke kanan">
            <ul className="ht-root">{chart.tree.map((s) => <CabangSamping key={s.id} s={s} onUbah={mulaiUbah} />)}</ul>
          </div>
        ) : (
          <div className="empty">Belum ada kursi peran.</div>
        )
      )}

      {mode === "grid" && (
        deptGroups.length > 0 ? (
          <div className="role-dept-stack">
            {deptGroups.map(([dept, items]) => (
              <section key={dept} className="role-dept-grp">
                <div className="role-dept-head">
                  <strong>{dept}</strong>
                  <span>{items.length} kursi</span>
                </div>
                <div className="role-card-grid">
                  {items.map(({ node: s }) => (
                    <article className={`kursi padat grid-card ${statusKursi(s)}`} key={s.id}>
                      <div className="kursi-top">
                        <div className="kursi-nama">{s.name}</div>
                        <span className={`chip ${statusKursi(s)}`} style={{ fontSize: ".68rem", padding: "1px 6px" }}>
                          {s.isVacant ? "Kosong" : s.hasIssue ? "Tinjau" : "Cocok"}
                        </span>
                      </div>
                      <div className={`kursi-pemilik${s.isVacant ? " kosong" : ""}`}>{s.isVacant ? "Belum ada penanggung jawab" : s.owner}</div>
                      {s.roles.length > 0 && (
                        <ol className="kursi-peran">{s.roles.map((r, i) => <li key={i}>{r}</li>)}</ol>
                      )}
                      <div className="kursi-kaki">
                        <Penanda s={s} />
                        <button type="button" className="btn ghost kursi-mini-btn" onClick={() => mulaiUbah(s)}>Ubah</button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="empty">Tidak ada kursi peran pada filter ini.</div>
        )
      )}

      {mode === "tabel" && (
        baris.length > 0 ? (
          <div className="card tabel-peta padat">
            <table>
              <thead>
                <tr><th>Kursi peran</th><th>Penanggung jawab</th><th>Departemen</th><th>Tanggung jawab utama</th><th>P·M·K</th><th>Status</th><th><span className="sr-only">Aksi</span></th></tr>
              </thead>
              <tbody>
                {baris.map(({ node: s, level }) => (
                  <tr key={s.id}>
                    <td style={{ paddingLeft: 10 + Math.min(level, 3) * 14 }}><b>{level > 0 ? "└ " : ""}{s.name}</b></td>
                    <td>{s.isVacant ? <span className="muted">Belum ada</span> : s.owner}</td>
                    <td>{s.department || <span className="muted">-</span>}</td>
                    <td className="muted">{s.roles.length ? s.roles.join(" · ") : "-"}</td>
                    <td><Penanda s={s} /></td>
                    <td><span className={`chip ${statusKursi(s)}`}>{s.isVacant ? "Kosong" : s.hasIssue ? "Tinjau" : "Lengkap"}</span></td>
                    <td><button type="button" className="btn ghost kursi-mini-btn" onClick={() => mulaiUbah(s)} aria-label={`Ubah kursi ${s.name}`}>Ubah</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty">Belum ada kursi peran.</div>
        )
      )}

      {msg && <div className={`toast ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</div>}
    </>
  );
}
