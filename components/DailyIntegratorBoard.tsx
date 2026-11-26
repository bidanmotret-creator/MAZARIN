"use client";
import { useState } from "react";
import type { ScorecardData, WorkData } from "@/lib/types";
import { L } from "@/lib/labels";
import { tgl, lewatTenggat } from "@/lib/tanggal";

type ModePesan = "kondisi" | "keputusan" | "koordinasi";

const fmt = (n: number) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(n);

export default function DailyIntegratorBoard({
  scorecard,
  work,
  clientName,
  defaultOwnerWa,
  mazarinWa,
}: {
  scorecard: ScorecardData;
  work: WorkData;
  clientName?: string;
  defaultOwnerWa?: string;
  mazarinWa?: string;
}) {
  const [mode, setMode] = useState<ModePesan>("kondisi");
  const [waOwner, setWaOwner] = useState(defaultOwnerWa ?? L.ownerWa ?? "");
  const [catatanAnalisis, setCatatanAnalisis] = useState("");
  const [disalin, setDisalin] = useState(false);

  const namaBisnis = clientName || L.client || "Bisnis Klien";
  const nomorMazarin = mazarinWa ?? L.mazarinWa ?? "";
  const semuaKpi = [...scorecard.company, ...Object.values(scorecard.departments).flat()];
  const kpiMelenceng = semuaKpi.filter((k) => k.status?.text === "OFF TRACK");
  const kpiPerhatian = semuaKpi.filter((k) => k.status?.text === "WARNING");
  const kpiBasi = semuaKpi.filter((k) => k.isStale);

  const masalahBuka = work.issues.filter((i) => i.status === "Open");
  const masalahPenting = masalahBuka.filter((i) => i.priority === "High" || i.priority === "Critical");
  const tugasBuka = work.todos.filter((t) => t.status === "Open");
  const tugasTelat = tugasBuka.filter((t) => lewatTenggat(t.due, false));
  const fokusAktif = work.rocks.filter((r) => !r.done);

  function susunPesan(jenis: ModePesan): string {
    const baris: string[] = [];
    if (jenis === "kondisi") {
      baris.push(`*[MAZARIN DIGITAL] Laporan Kondisi & Analisis Marketing — ${namaBisnis}*`);
      baris.push(`Periode: ${scorecard.week} (diperbarui ${scorecard.updatedAt})`);
      baris.push("");
      baris.push(`*1. Kesehatan Kartu Skor:* ${scorecard.summary.health}% sesuai jalur (${scorecard.summary.onTrack} hijau, ${scorecard.summary.warning} kuning, ${scorecard.summary.offTrack} merah dari ${scorecard.summary.total} angka).`);
      if (scorecard.company.length > 0) {
        baris.push("");
        baris.push("*2. Angka Utama Bisnis:*");
        for (const k of scorecard.company) {
          const st = L.status[k.status?.text] ?? k.status?.text;
          baris.push(`- ${k.kpiName}: *${fmt(k.actual)}* / target ${fmt(k.target)} (${st}${k.isStale ? " · menunggu pembaruan data" : ""})`);
        }
      }
      if (kpiMelenceng.length > 0 || kpiPerhatian.length > 0) {
        baris.push("");
        baris.push("*3. Sorotan & Titik Perhatian Marketing:*");
        for (const k of [...kpiMelenceng, ...kpiPerhatian].slice(0, 5)) {
          baris.push(`- ${k.kpiName} (${k.department}): ${fmt(k.actual)} dari target ${fmt(k.target)} · PIC: ${k.owner || "Belum diisi"}`);
        }
      }
      if (catatanAnalisis.trim()) {
        baris.push("");
        baris.push(`*4. Analisis & Rekomendasi Pendamping Mazarin:*`);
        baris.push(catatanAnalisis.trim());
      }
      baris.push("");
      baris.push("Balas pesan ini bila ada angka yang ingin dibedah lebih dulu sebelum Rapat Mingguan 90 Menit.");
    } else if (jenis === "keputusan") {
      baris.push(`*[MAZARIN DIGITAL] Permintaan Keputusan Owner — ${namaBisnis}*`);
      baris.push(`Untuk menjaga progres marketing dan Fokus 90 Hari tetap sesuai jalur, mohon keputusan Bapak/Ibu atas poin berikut:`);
      baris.push("");
      const daftar = masalahPenting.length > 0 ? masalahPenting : masalahBuka;
      if (daftar.length === 0) {
        baris.push("1. [Tulis keputusan anggaran/promo/data yang dibutuhkan dari owner]");
      } else {
        daftar.slice(0, 4).forEach((m, idx) => {
          baris.push(`*${idx + 1}. ${m.title}*`);
          if (m.rootCause) baris.push(`   Dasar/akar masalah: ${m.rootCause}`);
          baris.push(`   Tenggat: ${tgl(m.due)} · PIC: ${m.owner}`);
        });
      }
      if (catatanAnalisis.trim()) {
        baris.push("");
        baris.push(`*Usulan Taktis Mazarin:*`);
        baris.push(catatanAnalisis.trim());
      }
      baris.push("");
      baris.push("Mohon balas singkat dengan nomor dan keputusan (*SETUJU* / *REVISI* / *TUNDA*) agar tim kami langsung mengeksekusi.");
    } else {
      baris.push(`*[MAZARIN DIGITAL] Koordinasi Progres & Tugas 7 Hari — ${namaBisnis}*`);
      baris.push(`Ringkasan eksekusi mingguan menjelang Rapat Mingguan 90 Menit:`);
      baris.push("");
      baris.push(`- Fokus 90 Hari aktif: *${fokusAktif.length}* prioritas`);
      baris.push(`- Tugas 7 Hari berjalan: *${tugasBuka.length}* tugas (${tugasTelat.length} lewat tenggat)`);
      if (kpiBasi.length > 0) {
        baris.push(`- Data menunggu dilengkapi sebelum rapat: *${kpiBasi.map((k) => k.kpiName).join(", ")}*`);
      }
      if (tugasBuka.length > 0) {
        baris.push("");
        baris.push("*Daftar Tugas 7 Hari Terdekat:*");
        tugasBuka.slice(0, 5).forEach((t, idx) => {
          baris.push(`${idx + 1}. ${t.task} — *${t.owner}* (Tenggat: ${tgl(t.due)}${lewatTenggat(t.due, false) ? " · LEWAT" : ""})`);
        });
      }
      if (catatanAnalisis.trim()) {
        baris.push("");
        baris.push(`*Catatan Koordinasi Mazarin:*`);
        baris.push(catatanAnalisis.trim());
      }
    }
    return baris.join("\n");
  }

  const teksPesan = susunPesan(mode);
  const nomorBersih = waOwner.replace(/[^0-9]/g, "");
  const urlWa = nomorBersih
    ? `https://wa.me/${nomorBersih}?text=${encodeURIComponent(teksPesan)}`
    : `https://wa.me/?text=${encodeURIComponent(teksPesan)}`;

  async function salinPesan() {
    try {
      await navigator.clipboard.writeText(teksPesan);
      setDisalin(true);
      setTimeout(() => setDisalin(false), 3000);
    } catch {
      /* fallback bila clipboard diblokir */
    }
  }

  return (
    <>
      <div className="grid tiles">
        <div className="card tile">
          <div className="n">{scorecard.summary.health}%</div>
          <div className="l">Kartu Skor Sesuai Jalur</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: kpiMelenceng.length > 0 ? "var(--bad)" : "var(--ok)" }}>{kpiMelenceng.length}</div>
          <div className="l">Angka Melenceng (Merah)</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: masalahPenting.length > 0 ? "var(--warn)" : "var(--ok)" }}>{masalahPenting.length}</div>
          <div className="l">Keputusan / Masalah Prioritas</div>
        </div>
        <div className="card tile">
          <div className="n" style={{ color: tugasTelat.length > 0 ? "var(--bad)" : "var(--ok)" }}>{tugasTelat.length}</div>
          <div className="l">Tugas 7 Hari Lewat Tenggat</div>
        </div>
      </div>

      <section className="card block">
        <h2>Pemisahan Jalur Komunikasi: Nomor WA Admin/CS Klien vs Nomor WA Pendamping Mazarin</h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <div className="item">
            <div className="isi">
              <div className="judul">1. Nomor WA Admin / CS Bisnis Klien</div>
              <div className="muted meta">
                Khusus melayani chat calon pembeli (KirimDev / Agen CS), mengirim notifikasi order/booking operasional toko, dan rekap harian kasir internal.
              </div>
            </div>
            <span className="chip ok">Jalur Pelanggan &amp; Toko</span>
          </div>
          <div className="item">
            <div className="isi">
              <div className="judul">
                2. Nomor WA Pendamping Mazarin (1 Nomor Resmi Agensi)
                {nomorMazarin ? ` · ${nomorMazarin}` : ""}
              </div>
              <div className="muted meta">
                Khusus menghubungi Owner Klien untuk melaporkan kondisi &amp; analisis marketing terkini, berkoordinasi progres Fokus 90 Hari, dan meminta keputusan strategis owner (anggaran, promo, HPP, target).
              </div>
            </div>
            <span className="chip warn">Jalur Mazarin ke Owner</span>
          </div>
        </div>
      </section>

      <section className="card block">
        <h2>Generator Pesan WA Pendamping Mazarin ke Owner Klien</h2>
        <p className="muted">
          Pesan di bawah disusun otomatis dari Kartu Skor, Fokus 90 Hari, Daftar Masalah, dan Tugas 7 Hari terkini dengan kamus klien baku.
        </p>

        <div className="toolbar" style={{ marginTop: 12 }}>
          <label className="f">Jenis Pesan Koordinasi
            <select value={mode} onChange={(e) => setMode(e.target.value as ModePesan)}>
              <option value="kondisi">1. Laporan Kondisi &amp; Analisis Marketing Terkini</option>
              <option value="keputusan">2. Permintaan Keputusan Owner (Kebutuhan &amp; Progres Marketing)</option>
              <option value="koordinasi">3. Koordinasi Pra-Rapat &amp; Tagihan Tugas 7 Hari</option>
            </select>
          </label>
          <label className="f">Nomor WA Owner Tujuan (opsional, format 628...)
            <input
              type="text"
              maxLength={25}
              value={waOwner}
              onChange={(e) => setWaOwner(e.target.value)}
              placeholder="Contoh: 62812xxxxxxx"
            />
          </label>
        </div>

        <label className="f" style={{ marginTop: 12 }}>
          Tambahan Analisis / Rekomendasi Taktis Mazarin (opsional, otomatis masuk ke pesan)
          <textarea
            rows={3}
            maxLength={1500}
            value={catatanAnalisis}
            onChange={(e) => setCatatanAnalisis(e.target.value)}
            placeholder="Contoh: Biaya per chat minggu ini turun ke Rp8.593 (hijau), namun konversi ke kasir tertahan di CS. Mohon persetujuan uji skrip follow-up h4/h20 dan jadwal unggah kasir."
          />
        </label>

        <label className="f" style={{ marginTop: 12 }}>
          Pratinjau Pesan WA Mazarin (Siap Kirim)
          <textarea rows={14} readOnly value={teksPesan} style={{ fontFamily: "monospace", fontSize: ".88rem" }} />
        </label>

        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          <button type="button" className="btn" onClick={salinPesan}>
            {disalin ? "Tersalin ke Clipboard!" : "Salin Teks WA Mazarin"}
          </button>
          <a href={urlWa} target="_blank" rel="noopener noreferrer" className="btn ghost">
            Buka di WhatsApp Mazarin
          </a>
        </div>
      </section>

      <section className="card block">
        <h2>Ringkasan Kondisi Terkini di Layar</h2>
        <div className="formgrid" style={{ marginTop: 12 }}>
          <div>
            <h3>Angka Melenceng / Perlu Perhatian ({kpiMelenceng.length + kpiPerhatian.length})</h3>
            {kpiMelenceng.length + kpiPerhatian.length === 0 ? (
              <p className="muted">Semua angka Kartu Skor berada di jalur aman.</p>
            ) : (
              [...kpiMelenceng, ...kpiPerhatian].map((k) => (
                <div className="item" key={k.department + k.kpiName}>
                  <div className="isi">
                    <div className="judul">{k.kpiName}</div>
                    <div className="muted meta">{k.department} · {k.owner || "Tanpa PIC"} · Target {fmt(k.target)}</div>
                  </div>
                  <span className={`chip ${k.status?.text === "OFF TRACK" ? "bad" : "warn"}`}>
                    {fmt(k.actual)} · {L.status[k.status?.text] ?? k.status?.text}
                  </span>
                </div>
              ))
            )}
          </div>
          <div>
            <h3>Keputusan &amp; Masalah Prioritas ({masalahBuka.length})</h3>
            {masalahBuka.length === 0 ? (
              <p className="muted">Tidak ada Masalah yang menahan progres.</p>
            ) : (
              masalahBuka.slice(0, 6).map((m) => (
                <div className="item" key={m.id}>
                  <div className="isi">
                    <div className="judul">{m.title}</div>
                    <div className="muted meta">{m.owner} · Tenggat {tgl(m.due)} · {m.rockLabel}</div>
                  </div>
                  <span className={`chip ${m.priority === "High" || m.priority === "Critical" ? "bad" : "warn"}`}>
                    {m.priority}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
