"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { VtoData, VtoForm } from "@/lib/types";
import Istilah from "./Istilah";
import type { IdIstilah } from "@/lib/glossary";

const pad = (arr: string[] | undefined, len: number): string[] => {
  const a = Array.isArray(arr) ? [...arr] : [];
  while (a.length < len) a.push("");
  return a.slice(0, len);
};

const awal = (v: VtoForm): VtoForm => ({
  ...v,
  coreValues: pad(v.coreValues, 5),
  tenYear: pad(v.tenYear, 2),
  threeUniques: pad(v.threeUniques, 3),
  ty_look: pad(v.ty_look, 5),
  oy_goals: pad(v.oy_goals, 7),
});

// Kosong atau masih "[ISI]" dianggap belum diisi.
const kosong = (s?: string) => !s || !s.trim() || /^\[isi\]$/i.test(s.trim());

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
// Tanggal ISO (2029-12-31) tampil sebagai "31 Des 2029". Teks lain dibiarkan apa adanya.
const tglIndo = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s.trim());
  return m && +m[2] >= 1 && +m[2] <= 12 ? `${+m[3]} ${BULAN[+m[2] - 1]} ${m[1]}` : s;
};

type KunciTeks =
  | "orgName" | "purpose" | "niche" | "targetMarket" | "provenProcess" | "guarantee"
  | "ty_date" | "ty_revenue" | "ty_profit" | "ty_measurables"
  | "oy_date" | "oy_revenue" | "oy_profit" | "oy_measurables";
type KunciDaftar = "coreValues" | "tenYear" | "threeUniques" | "ty_look" | "oy_goals";

function Kotak({ no, id, judul, tema, children }: { no: number; id?: IdIstilah; judul?: string; tema: "visi" | "eksekusi"; children: ReactNode }) {
  return (
    <section className={`vto-kotak ${tema}`}>
      <header>
        <span className="vto-no" aria-hidden="true">{no}</span>
        <h3>{id ? <Istilah id={id} ringkas /> : judul}</h3>
      </header>
      <div className="vto-isi">{children}</div>
    </section>
  );
}

export default function VtoBoard({ data }: { data: VtoData }) {
  const router = useRouter();
  const [f, setF] = useState<VtoForm>(awal(data.vto));
  const [ubah, setUbah] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const setField = (k: KunciTeks, v: string) => setF((s) => ({ ...s, [k]: v }));
  const setList = (k: KunciDaftar, idx: number, val: string) =>
    setF((s) => {
      const next = [...s[k]];
      next[idx] = val;
      return { ...s, [k]: next };
    });

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/vto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.message);
      setMsg({ ok: true, text: "Lembar Arah berhasil disimpan." });
      setUbah(false);
      router.refresh();
    } catch (err: any) {
      setMsg({ ok: false, text: err.message || "Gagal menyimpan Lembar Arah." });
    } finally {
      setBusy(false);
    }
  }

  function batal() {
    setF(awal(data.vto));
    setUbah(false);
    setMsg(null);
  }

  // ---- pembantu tampilan: satu fungsi untuk mode baca dan mode ubah ----
  const T = (k: KunciTeks, label: string, ph: string, max = 250, area = false) => {
    const v = f[k];
    if (!ubah) return kosong(v) ? <span className="vto-kosong">Belum diisi</span> : <>{tglIndo(v)}</>;
    return area ? (
      <textarea aria-label={label} rows={3} maxLength={max} value={v} onChange={(e) => setField(k, e.target.value)} placeholder={ph} />
    ) : (
      <input type="text" aria-label={label} maxLength={max} value={v} onChange={(e) => setField(k, e.target.value)} placeholder={ph} />
    );
  };

  const Daftar = (k: KunciDaftar, label: string, ph: string, max = 200) => {
    if (!ubah) {
      const isi = f[k].filter((x) => x.trim());
      return isi.length === 0 ? (
        <span className="vto-kosong">Belum diisi</span>
      ) : (
        <ol className="vto-ol">{isi.map((x, i) => <li key={i}>{x}</li>)}</ol>
      );
    }
    return (
      <div className="vto-ubah-daftar">
        {f[k].map((x, i) => (
          <input key={i} type="text" aria-label={`${label} ${i + 1}`} maxLength={max} value={x} onChange={(e) => setList(k, i, e.target.value)} placeholder={`${ph} ${i + 1}`} />
        ))}
      </div>
    );
  };

  const Angka = (p: "ty" | "oy") => {
    const sel = (s: "date" | "revenue" | "profit" | "measurables") => `${p}_${s}` as KunciTeks;
    const sel4: [string, "date" | "revenue" | "profit" | "measurables", string, number][] = [
      ["Tanggal", "date", p === "ty" ? "Contoh: 31 Des 2029" : "Contoh: 31 Des 2027", 40],
      ["Omzet", "revenue", "Tulis [ISI] bila belum ditentukan", 80],
      ["Profit", "profit", "Tulis [ISI] bila belum ditentukan", 80],
      ["Ukuran Kunci", "measurables", "Angka utama yang dipantau", 200],
    ];
    return (
      <div className="vto-angka">
        {sel4.map(([lab, s, ph, max]) => (
          <div key={s} className={kosong(f[sel(s)]) && !ubah ? "vto-sel kosong" : "vto-sel"}>
            <div className="vto-lab">{lab}</div>
            <div className="vto-val">{T(sel(s), `${lab} ${p === "ty" ? "3 tahun" : "1 tahun"}`, ph, max)}</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <form onSubmit={simpan} className="vto-lembar">
      <div className="vto-kepala">
        <div>
          <div className="vto-kicker">Lembar Arah · satu halaman</div>
          <div className="vto-org">
            {ubah ? (
              <input type="text" aria-label="Nama bisnis" required maxLength={150} value={f.orgName} onChange={(e) => setField("orgName", e.target.value)} placeholder="Nama bisnis, contoh: Bento For Kids" />
            ) : kosong(f.orgName) ? <span className="vto-kosong">Nama bisnis belum diisi</span> : f.orgName}
          </div>
        </div>
        <div className="vto-aksi no-print">
          {!ubah ? (
            <>
              <button key="cetak" type="button" className="btn ghost" onClick={() => window.print()}>Cetak satu halaman</button>
              <button key="ubah" type="button" className="btn" onClick={() => { setUbah(true); setMsg(null); }}>Ubah</button>
            </>
          ) : (
            <>
              {/* key berbeda wajib: tanpa itu React memakai ulang tombol "Ubah" sebagai tombol kirim dan form langsung tersimpan */}
              <button key="batal" type="button" className="btn ghost" onClick={batal} disabled={busy}>Batal</button>
              <button key="simpan" type="submit" className="btn" disabled={busy}>{busy ? "Menyimpan..." : "Simpan Lembar Arah"}</button>
            </>
          )}
        </div>
      </div>

      <div className="vto-kolom">
        {/* ============ KIRI: VISI ============ */}
        <div className="vto-sisi visi">
          <div className="vto-pita visi"><b>VISI</b><span>Ke mana bisnis ini dibawa</span></div>

          <Kotak no={1} id="coreValues" tema="visi">
            {Daftar("coreValues", "Nilai Inti", "Nilai inti ke-", 120)}
          </Kotak>

          <Kotak no={2} id="coreFocus" tema="visi">
            <div className="vto-baris"><span className="vto-lab">Tujuan utama</span><div>{T("purpose", "Tujuan utama", "Mengapa bisnis ini ada...")}</div></div>
            <div className="vto-baris"><span className="vto-lab">Keunggulan inti</span><div>{T("niche", "Keunggulan inti", "Hal yang paling dikuasai bisnis ini...")}</div></div>
          </Kotak>

          <Kotak no={3} id="target10" tema="visi">
            {ubah ? (
              <div className="vto-ubah-daftar">
                <input type="text" aria-label="Cita-cita utama 10 tahun" maxLength={250} value={f.tenYear[0]} onChange={(e) => setList("tenYear", 0, e.target.value)} placeholder="Cita-cita utama: arah besar jangka panjang..." />
                <input type="text" aria-label="Ukuran pendukung 10 tahun" maxLength={250} value={f.tenYear[1]} onChange={(e) => setList("tenYear", 1, e.target.value)} placeholder="Ukuran pendukung: cakupan pasar atau dampak..." />
              </div>
            ) : kosong(f.tenYear[0]) && kosong(f.tenYear[1]) ? (
              <span className="vto-kosong">Belum diisi</span>
            ) : (
              <>
                {!kosong(f.tenYear[0]) && <p className="vto-besar">{f.tenYear[0]}</p>}
                {!kosong(f.tenYear[1]) && <p className="vto-sub">{f.tenYear[1]}</p>}
              </>
            )}
          </Kotak>

          <Kotak no={4} id="marketingStrategy" tema="visi">
            <div className="vto-baris"><span className="vto-lab">Pasar sasaran</span><div>{T("targetMarket", "Pasar sasaran", "Siapa pembeli utama, di mana, dan apa masalah nyatanya...", 500, true)}</div></div>
            <div className="vto-baris"><span className="vto-lab">3 keunggulan unik</span><div>{Daftar("threeUniques", "Keunggulan unik", "Pembeda utama ke-", 160)}</div></div>
            <div className="vto-baris"><span className="vto-lab">Alur kerja teruji</span><div>{T("provenProcess", "Alur kerja teruji", "Kenalkan - Yakinkan - Tuai: langkah baku dari kenal sampai beli ulang...", 500, true)}</div></div>
            <div className="vto-baris"><span className="vto-lab">Janji utama</span><div>{T("guarantee", "Janji utama ke pelanggan", "Komitmen mutu yang dijaga...")}</div></div>
          </Kotak>
        </div>

        {/* ============ KANAN: EKSEKUSI ============ */}
        <div className="vto-sisi eksekusi">
          <div className="vto-pita eksekusi"><b>EKSEKUSI</b><span>Bagaimana sampai ke sana</span></div>

          <Kotak no={5} id="gambar3" tema="eksekusi">
            {Angka("ty")}
            <div className="vto-lab" style={{ marginTop: 10 }}>Gambaran nyata</div>
            {Daftar("ty_look", "Gambaran nyata 3 tahun", "Kondisi bisnis ke-", 200)}
          </Kotak>

          <Kotak no={6} id="rencana1" tema="eksekusi">
            {Angka("oy")}
            <div className="vto-lab" style={{ marginTop: 10 }}>Sasaran tahun ini</div>
            {Daftar("oy_goals", "Sasaran 1 tahun", "Sasaran prioritas ke-", 200)}
          </Kotak>

          <Kotak no={7} judul="Fokus 90 Hari" tema="eksekusi">
            {data.rocks.items.length === 0 ? (
              <span className="vto-kosong">Belum ada Fokus yang berjalan.</span>
            ) : (
              <ul className="vto-daftar">
                {data.rocks.items.map((r) => (
                  <li key={r.id}>
                    <div className="vto-baris-atas">
                      <span className="vto-judul">{r.name}</span>
                      <span className={`chip ${r.overdue ? "bad" : "ok"}`}>{r.progress}%</span>
                    </div>
                    <div className="vto-bar" aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, r.progress))}%` }} /></div>
                    <div className="vto-meta">{r.owner} · {r.quarter} · Tenggat {r.dueDisplay}</div>
                  </li>
                ))}
              </ul>
            )}
            <p className="vto-tautan no-print"><Link href="/rocks">Kelola Fokus 90 Hari →</Link></p>
          </Kotak>

          <Kotak no={8} judul="Daftar Masalah" tema="eksekusi">
            {data.issues.items.length === 0 ? (
              <span className="vto-kosong">Tidak ada Masalah terbuka.</span>
            ) : (
              <ul className="vto-daftar">
                {data.issues.items.slice(0, 5).map((i) => (
                  <li key={i.id}>
                    <div className="vto-baris-atas">
                      <span className="vto-judul">{i.title}</span>
                      <span className={`chip ${i.overdue ? "bad" : "warn"}`}>{i.priority || "Terbuka"}</span>
                    </div>
                    <div className="vto-meta">{i.owner} · Tenggat {i.dueDisplay}</div>
                  </li>
                ))}
              </ul>
            )}
            {data.issues.open > 5 && <p className="vto-meta">dan {data.issues.open - 5} masalah terbuka lainnya</p>}
            <p className="vto-tautan no-print"><Link href="/issues">Kelola Daftar Masalah →</Link></p>
          </Kotak>
        </div>
      </div>

      <p className="vto-catatan no-print">Kotak 7 dan 8 ditarik otomatis dari Fokus 90 Hari dan Daftar Masalah, jadi Lembar Arah selalu selaras dengan kerja mingguan.</p>
      {msg && <div className={`toast ${msg.ok ? "ok" : "err"}`} role="status">{msg.text}</div>}
    </form>
  );
}
