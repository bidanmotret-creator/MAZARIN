"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { VtoData, VtoForm } from "@/lib/types";
import Istilah from "./Istilah";

const pad = (arr: string[] | undefined, len: number): string[] => {
  const a = Array.isArray(arr) ? [...arr] : [];
  while (a.length < len) a.push("");
  return a.slice(0, len);
};

export default function VtoBoard({ data }: { data: VtoData }) {
  const router = useRouter();
  const [f, setF] = useState<VtoForm>({
    ...data.vto,
    coreValues: pad(data.vto.coreValues, 5),
    tenYear: pad(data.vto.tenYear, 2),
    threeUniques: pad(data.vto.threeUniques, 3),
    ty_look: pad(data.vto.ty_look, 5),
    oy_goals: pad(data.vto.oy_goals, 7),
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const setField = <K extends keyof VtoForm>(k: K, v: VtoForm[K]) => setF((s) => ({ ...s, [k]: v }));
  const setList = (k: "coreValues" | "tenYear" | "threeUniques" | "ty_look" | "oy_goals", idx: number, val: string) => {
    setF((s) => {
      const next = [...s[k]];
      next[idx] = val;
      return { ...s, [k]: next };
    });
  };

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/vto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.message);
      setMsg({ ok: true, text: "Lembar Arah berhasil disimpan." });
      router.refresh();
    } catch (err: any) {
      setMsg({ ok: false, text: err.message || "Gagal menyimpan Lembar Arah." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={simpan}>
      <div className="grid tiles">
        <div className="card tile">
          <div className="n">{f.coreValues.filter((v) => v.trim()).length}</div>
          <div className="l">Nilai Inti aktif</div>
        </div>
        <div className="card tile">
          <div className="n">{data.rocks.total}</div>
          <div className="l">Fokus 90 Hari berjalan</div>
        </div>
        <div className="card tile">
          <div className="n">{data.rocks.avgProgress}%</div>
          <div className="l">Rata-rata progres Fokus</div>
        </div>
        <div className="card tile">
          <div className="n">{data.issues.open}</div>
          <div className="l">Masalah terbuka</div>
        </div>
      </div>

      <section className="card block">
        <h2>Identitas &amp; <Istilah id="coreValues" /></h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <label className="f">Nama Bisnis / Organisasi
            <input type="text" required maxLength={150} value={f.orgName} onChange={(e) => setField("orgName", e.target.value)} placeholder="Contoh: Bento For Kids" />
          </label>
          <label className="f"><Istilah id="coreFocus" /> — Tujuan Utama
            <input type="text" maxLength={250} value={f.purpose} onChange={(e) => setField("purpose", e.target.value)} placeholder="Mengapa bisnis ini ada..." />
          </label>
          <label className="f">Keunggulan / Spesialisasi Inti
            <input type="text" maxLength={250} value={f.niche} onChange={(e) => setField("niche", e.target.value)} placeholder="Hal yang paling dikuasai bisnis ini..." />
          </label>
        </div>
        <div className="formgrid" style={{ marginTop: 12 }}>
          {f.coreValues.map((v, i) => (
            <label className="f" key={i}>Nilai Inti {i + 1}
              <input type="text" maxLength={120} value={v} onChange={(e) => setList("coreValues", i, e.target.value)} placeholder={`Nilai inti ke-${i + 1}`} />
            </label>
          ))}
        </div>
      </section>

      <section className="card block">
        <h2><Istilah id="target10" /> &amp; <Istilah id="marketingStrategy" /></h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <label className="f">Cita-cita Utama 10 Tahun
            <input type="text" maxLength={250} value={f.tenYear[0]} onChange={(e) => setList("tenYear", 0, e.target.value)} placeholder="Arah besar jangka panjang..." />
          </label>
          <label className="f">Ukuran Pendukung 10 Tahun
            <input type="text" maxLength={250} value={f.tenYear[1]} onChange={(e) => setList("tenYear", 1, e.target.value)} placeholder="Cakupan pasar atau dampak..." />
          </label>
          <label className="f">Pasar Sasaran (Pelanggan Ideal)
            <textarea rows={2} maxLength={500} value={f.targetMarket} onChange={(e) => setField("targetMarket", e.target.value)} placeholder="Siapa pembeli utama, di mana, dan apa masalah nyatanya..." />
          </label>
          <label className="f">Alur Kerja Teruji (Kenalkan - Yakinkan - Tuai)
            <textarea rows={2} maxLength={500} value={f.provenProcess} onChange={(e) => setField("provenProcess", e.target.value)} placeholder="Langkah baku melayani pelanggan dari kenal sampai beli ulang..." />
          </label>
        </div>
        <div className="formgrid" style={{ marginTop: 12 }}>
          {f.threeUniques.map((u, i) => (
            <label className="f" key={i}>Keunggulan Unik {i + 1}
              <input type="text" maxLength={160} value={u} onChange={(e) => setList("threeUniques", i, e.target.value)} placeholder={`Pembeda utama ke-${i + 1}`} />
            </label>
          ))}
          <label className="f">Janji Utama ke Pelanggan
            <input type="text" maxLength={250} value={f.guarantee} onChange={(e) => setField("guarantee", e.target.value)} placeholder="Komitmen mutu yang dijaga..." />
          </label>
        </div>
      </section>

      <section className="card block">
        <h2><Istilah id="gambar3" /></h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <label className="f">Tanggal Sasaran (3 Tahun)
            <input type="text" maxLength={40} value={f.ty_date} onChange={(e) => setField("ty_date", e.target.value)} placeholder="Contoh: 31 Des 2029" />
          </label>
          <label className="f">Target Omzet (3 Tahun)
            <input type="text" maxLength={80} value={f.ty_revenue} onChange={(e) => setField("ty_revenue", e.target.value)} placeholder="Tulis [ISI] bila belum ditentukan" />
          </label>
          <label className="f">Target Profit (3 Tahun)
            <input type="text" maxLength={80} value={f.ty_profit} onChange={(e) => setField("ty_profit", e.target.value)} placeholder="Tulis [ISI] bila belum ditentukan" />
          </label>
          <label className="f">Ukuran Kunci (3 Tahun)
            <input type="text" maxLength={200} value={f.ty_measurables} onChange={(e) => setField("ty_measurables", e.target.value)} placeholder="Contoh: jumlah transaksi, cabang, atau mitra aktif" />
          </label>
        </div>
        <div className="formgrid" style={{ marginTop: 12 }}>
          {f.ty_look.map((g, i) => (
            <label className="f" key={i}>Gambaran Nyata 3 Tahun ({i + 1})
              <input type="text" maxLength={200} value={g} onChange={(e) => setList("ty_look", i, e.target.value)} placeholder={`Kondisi bisnis ke-${i + 1}`} />
            </label>
          ))}
        </div>
      </section>

      <section className="card block">
        <h2><Istilah id="rencana1" /></h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <label className="f">Tanggal Sasaran (1 Tahun)
            <input type="text" maxLength={40} value={f.oy_date} onChange={(e) => setField("oy_date", e.target.value)} placeholder="Contoh: 31 Des 2027" />
          </label>
          <label className="f">Target Omzet (1 Tahun)
            <input type="text" maxLength={80} value={f.oy_revenue} onChange={(e) => setField("oy_revenue", e.target.value)} placeholder="Tulis [ISI] bila belum ditentukan" />
          </label>
          <label className="f">Target Profit (1 Tahun)
            <input type="text" maxLength={80} value={f.oy_profit} onChange={(e) => setField("oy_profit", e.target.value)} placeholder="Tulis [ISI] bila belum ditentukan" />
          </label>
          <label className="f">Ukuran Kunci (1 Tahun)
            <input type="text" maxLength={200} value={f.oy_measurables} onChange={(e) => setField("oy_measurables", e.target.value)} placeholder="Angka utama yang menggerakkan penjualan dan profit" />
          </label>
        </div>
        <div className="formgrid" style={{ marginTop: 12 }}>
          {f.oy_goals.map((g, i) => (
            <label className="f" key={i}>Sasaran 1 Tahun ({i + 1})
              <input type="text" maxLength={200} value={g} onChange={(e) => setList("oy_goals", i, e.target.value)} placeholder={`Sasaran prioritas ke-${i + 1}`} />
            </label>
          ))}
        </div>
      </section>

      <section className="card block">
        <h2>Tautan Langsung: Fokus 90 Hari &amp; Daftar Masalah Aktif</h2>
        <p className="muted">Bagian ini ditarik otomatis dari data aktif agar Lembar Arah selalu selaras dengan eksekusi mingguan.</p>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <div>
            <h3>Fokus 90 Hari ({data.rocks.total})</h3>
            {data.rocks.items.length === 0 ? (
              <p className="muted">Belum ada Fokus aktif.</p>
            ) : (
              data.rocks.items.map((r) => (
                <div className="item" key={r.id}>
                  <div className="isi">
                    <div className="judul">{r.name}</div>
                    <div className="muted meta">{r.owner} · {r.quarter} · Tenggat {r.dueDisplay}</div>
                  </div>
                  <span className={`chip ${r.overdue ? "bad" : "ok"}`}>{r.progress}%</span>
                </div>
              ))
            )}
            <p style={{ marginTop: 8 }}><Link href="/rocks" className="btn ghost">Kelola Fokus 90 Hari</Link></p>
          </div>
          <div>
            <h3>Daftar Masalah Terbuka ({data.issues.open})</h3>
            {data.issues.items.length === 0 ? (
              <p className="muted">Tidak ada Masalah terbuka.</p>
            ) : (
              data.issues.items.slice(0, 5).map((i) => (
                <div className="item" key={i.id}>
                  <div className="isi">
                    <div className="judul">{i.title}</div>
                    <div className="muted meta">{i.owner} · Tenggat {i.dueDisplay}</div>
                  </div>
                  <span className={`chip ${i.overdue ? "bad" : "warn"}`}>{i.priority || "Terbuka"}</span>
                </div>
              ))
            )}
            <p style={{ marginTop: 8 }}><Link href="/issues" className="btn ghost">Kelola Daftar Masalah</Link></p>
          </div>
        </div>
      </section>

      <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
        <button className="btn" disabled={busy}>{busy ? "Menyimpan..." : "Simpan Lembar Arah"}</button>
      </div>
      {msg && <div className={`toast ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</div>}
    </form>
  );
}
