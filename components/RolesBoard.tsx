"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { RolesData, SeatNode } from "@/lib/types";
import Istilah from "./Istilah";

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

  const chart = data.chart;
  const baris = flattenSeats(chart.tree || []);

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
      <div className="grid tiles">
        <div className="card tile">
          <div className="n">{chart.stats.total}</div>
          <div className="l">Total Kursi Peran</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: "var(--ok)" }}>{Math.max(0, chart.stats.total - chart.stats.vacant)}</div>
          <div className="l">Sudah Terisi</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: chart.stats.vacant > 0 ? "var(--warn)" : "var(--ok)" }}>{chart.stats.vacant}</div>
          <div className="l">Kursi Kosong (Celah)</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: chart.stats.gwcIssue > 0 ? "var(--bad)" : "var(--ok)" }}>{chart.stats.gwcIssue}</div>
          <div className="l">Perlu Tinjau Kecocokan</div>
        </div>
      </div>

      <section className="card block">
        <h2>Prinsip <Istilah id="accountabilityChart" /> &amp; <Istilah id="delegateElevate" /></h2>
        <p className="muted">
          Satu kursi peran dipegang oleh satu penanggung jawab. Setiap kursi dinilai dengan <Istilah id="gwc" />:
          <b> Paham Perannya</b>, <b>Mau Menjalaninya</b>, dan <b>Mampu &amp; Punya Waktu</b>.
        </p>
        {chart.empty && (
          <div style={{ marginTop: 12 }}>
            <button type="button" className="btn" disabled={busy} onClick={() => kirim({ action: "seed" }, "Kerangka awal Peta Peran berhasil dibuat.")}>
              {busy ? "Membuat..." : "Buat Kerangka Awal Peta Peran"}
            </button>
          </div>
        )}
      </section>

      {edit && (
        <form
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

      {baris.map(({ node: s, level }) => (
        <article className="card rock" key={s.id} style={{ marginLeft: Math.min(level * 20, 60) }}>
          <div className="top">
            <div>
              <div className="judul">{s.name}</div>
              <div className="muted meta">
                <b>{s.owner}</b>
                {s.department ? ` · ${s.department}` : ""}
                {s.notes ? ` · ${s.notes}` : ""}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span className={`chip ${s.isVacant ? "warn" : s.hasIssue ? "bad" : "ok"}`}>
                {s.isVacant ? "Kursi belum terisi" : s.hasIssue ? "Perlu tinjau kecocokan" : "Kecocokan peran lengkap"}
              </span>
              <button type="button" className="btn ghost" onClick={() => mulaiUbah(s)}>Ubah</button>
            </div>
          </div>
          {s.roles.length > 0 && (
            <ul style={{ margin: "10px 0 0 18px", padding: 0 }}>
              {s.roles.map((r, idx) => (
                <li key={idx} className="muted" style={{ marginBottom: 4 }}>{r}</li>
              ))}
            </ul>
          )}
          <div className="muted meta" style={{ marginTop: 10 }}>
            Cek Kecocokan Peran: Paham ({s.gwc.getSet ? (s.gwc.get ? "Ya" : "Belum") : "-"}) · Mau ({s.gwc.wantSet ? (s.gwc.want ? "Ya" : "Belum") : "-"}) · Kapasitas ({s.gwc.capacitySet ? (s.gwc.capacity ? "Ya" : "Belum") : "-"})
          </div>
        </article>
      ))}

      {msg && <div className={`toast ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</div>}
    </>
  );
}
