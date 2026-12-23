"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CHECKLIST_PRA_TAYANG,
  GLOSARIUM_MARKETING,
  KLAIM_TERLARANG,
  KPI_AWAL,
  PITCH_SLIDES,
  STATUS_BUKTI_OPSI,
  type StatusBukti,
} from "@/lib/kitKlien";
import {
  DEFAULT_STATE,
  SIMULASI_PRESETS,
  TOUR_STEPS,
  type DocId,
  type KitState,
  type TabUtama,
} from "@/lib/kitKlienPresets";

const STORAGE_KEY = "mos_kit_klien_v1";

function angka(v: string): number {
  const bersih = v.replace(/[^\d-]/g, "");
  const n = Number(bersih);
  return Number.isFinite(n) ? n : 0;
}

function formatRp(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

function Hint({ text }: { text: string }) {
  return <small className="kit-help">{text}</small>;
}

function StatusPicker({
  value,
  onChange,
}: {
  value: StatusBukti;
  onChange: (v: StatusBukti) => void;
}) {
  return (
    <div className="kit-status-row" role="group" aria-label="Status bukti">
      {STATUS_BUKTI_OPSI.map((opsi) => {
        const aktif = value === opsi;
        const cls =
          opsi === "Terlihat" ? "ok" : opsi === "Dugaan" ? "warn" : "na";
        return (
          <button
            key={opsi}
            type="button"
            className={`kit-pill-sm ${aktif ? `on ${cls}` : ""}`}
            onClick={() => onChange(aktif ? "" : opsi)}
          >
            {opsi}
          </button>
        );
      })}
    </div>
  );
}

export default function KitKlienClient() {
  const [tab, setTab] = useState<TabUtama>("dokumen");
  const [doc, setDoc] = useState<DocId>("d1");
  const [slideIdx, setSlideIdx] = useState(0);
  const [lihatSemuaSlide, setLihatSemuaSlide] = useState(false);
  const [state, setState] = useState<KitState>(DEFAULT_STATE);
  const [siap, setSiap] = useState(false);
  const [pesan, setPesan] = useState<string>("");
  const [modeSimulasi, setModeSimulasi] = useState<string>("");
  const [bukaTour, setBukaTour] = useState(false);
  const [tourIdx, setTourIdx] = useState(0);

  useEffect(() => {
    try {
      const mentah = window.localStorage.getItem(STORAGE_KEY);
      if (mentah) {
        const parsed = JSON.parse(mentah) as Partial<KitState>;
        setState({ ...DEFAULT_STATE, ...parsed });
      }
    } catch {
      // Abaikan bila localStorage tidak tersedia.
    } finally {
      setSiap(true);
    }
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan bila penyimpanan penuh.
    }
  }, [state, siap]);

  function ubah<K extends keyof KitState>(k: K, v: KitState[K]) {
    setState((prev) => ({ ...prev, [k]: v }));
  }

  function toggleIndex(k: "d2KlaimCek" | "mpPraTayang", idx: number) {
    setState((prev) => {
      const ada = prev[k].includes(idx);
      return {
        ...prev,
        [k]: ada ? prev[k].filter((x) => x !== idx) : [...prev[k], idx],
      };
    });
  }

  function tampilPesan(teks: string) {
    setPesan(teks);
    window.setTimeout(() => setPesan(""), 2800);
  }

  function terapkanSimulasi(presetId: string) {
    const preset = SIMULASI_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setState({ ...DEFAULT_STATE, ...preset.data });
    setModeSimulasi(preset.label);
    setTab("dokumen");
    setDoc("d1");
    tampilPesan(`Contoh simulasi "${preset.label}" dimuat (bukan data asli klien).`);
  }

  function lompatTour(idx: number, gulir = false) {
    const s = TOUR_STEPS[idx];
    if (!s) return;
    setTab(s.tab);
    if (s.doc) setDoc(s.doc);
    setTourIdx(idx);
    if (gulir) {
      window.setTimeout(() => {
        const el = document.getElementById("kit-main-content");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }

  const marginKotor = useMemo(() => {
    const jual = angka(state.d1HargaJual);
    const biaya =
      angka(state.d1Hpp) +
      angka(state.d1Kemasan) +
      angka(state.d1Ongkir) +
      angka(state.d1Komisi);
    return { jual, biaya, sisa: jual - biaya };
  }, [
    state.d1HargaJual,
    state.d1Hpp,
    state.d1Kemasan,
    state.d1Ongkir,
    state.d1Komisi,
  ]);

  const progresDokumen = useMemo(() => {
    const cek = [
      state.namaBisnis,
      state.d1Produk,
      state.d1Masalah,
      state.d1Bukti,
      state.d1HargaJual,
      state.d1Hpp,
      state.d1Icp,
      state.d1KapOrder,
      state.d2Segmen,
      state.d2Utama,
      state.d2Janji,
      state.d2Keberatan,
      state.d3FokusUtama,
      state.d3TargetOmzet,
      state.d3Fokus1,
      state.d3Masalah1,
      state.d4BudgetUji,
      state.d4BatasCutLoss,
      state.d4HariRapat,
    ];
    const terisi = cek.filter((x) => x.trim().length > 0).length;
    return Math.round((terisi / cek.length) * 100);
  }, [state]);

  function buatRingkasan(): string {
    const isi = (v: string) => (v.trim() ? v.trim() : "[ISI]");
    return [
      `RINGKASAN KIT KLIEN MAZARIN DIGITAL${modeSimulasi ? ` (CONTOH SIMULASI: ${modeSimulasi})` : ""}`,
      `Bisnis: ${isi(state.namaBisnis)}`,
      `Tanggal: ${isi(state.tanggal)} | Pemilik: ${isi(state.namaOwner)}`,
      ``,
      `[1] KECOCOKAN PRODUK & PEMBELI`,
      `- Produk utama: ${isi(state.d1Produk)} (${state.d1ProdukSt || "Belum ditandai"})`,
      `- Masalah nyata: ${isi(state.d1Masalah)} (${state.d1MasalahSt || "Belum ditandai"})`,
      `- Bukti/ulasan: ${isi(state.d1Bukti)} (${state.d1BuktiSt || "Belum ditandai"})`,
      `- Pesanan 30 hari: ${isi(state.d1Pesanan30)}`,
      `- Untung kotor/pesanan: ${marginKotor.jual > 0 ? formatRp(marginKotor.sisa) : "[ISI]"}`,
      `- Pembeli utama: ${isi(state.d1Icp)}`,
      `- Kapasitas harian: ${isi(state.d1KapChat)} chat/hari | ${isi(state.d1KapOrder)} order/hari`,
      `- Kesimpulan Bagian 1: ${isi(state.d1Kesimpulan1)} | Bagian 2: ${isi(state.d1Kesimpulan2)}`,
      ``,
      `[2] KANVAS PENAWARAN & BATAS PROMO`,
      `- Paket utama: ${isi(state.d2Utama)}`,
      `- Janji realistis: ${isi(state.d2Janji)}`,
      `- Keberatan utama: ${isi(state.d2Keberatan)}`,
      `- Maks diskon: ${isi(state.d2MaksDiskon)} | Kuota riil: ${isi(state.d2Kuota)}`,
      ``,
      `[3] LEMBAR ARAH & FOKUS 90 HARI`,
      `- Target 1 tahun (omzet): ${isi(state.d3TargetOmzet)}`,
      `- Fokus 90 hari #1: ${isi(state.d3Fokus1)}`,
      `- Masalah utama #1: ${isi(state.d3Masalah1)}`,
      ``,
      `[4] KARTU SKOR & ATURAN MAIN`,
      `- Anggaran uji awal: ${isi(state.d4BudgetUji)}`,
      `- Batas berhenti: ${isi(state.d4BatasCutLoss)}`,
      `- Jadwal rapat mingguan: ${isi(state.d4HariRapat)} ${isi(state.d4JamRapat)}`,
    ].join("\n");
  }

  async function salinRingkasan() {
    try {
      await navigator.clipboard.writeText(buatRingkasan());
      tampilPesan("Ringkasan disalin ke papan klip.");
    } catch {
      tampilPesan("Gagal menyalin otomatis. Gunakan fitur Cetak/PDF.");
    }
  }

  function kirimWa() {
    const teks = encodeURIComponent(buatRingkasan());
    window.open(`https://wa.me/?text=${teks}`, "_blank", "noopener,noreferrer");
  }

  function resetSemua() {
    if (!window.confirm("Kosongkan semua isian di perangkat ini?")) return;
    setState(DEFAULT_STATE);
    setModeSimulasi("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan.
    }
    tampilPesan("Semua isian telah dikosongkan.");
  }

  const slide = PITCH_SLIDES[slideIdx];
  const tour = TOUR_STEPS[tourIdx];

  return (
    <div className="kit-shell">
      <header className="kit-topbar no-print">
        <div className="kit-topbar-in">
          <div className="kit-brand">
            <span className="kit-dot" aria-hidden="true" />
            <div>
              <strong>Mazarin Digital</strong>
              <span className="kit-sub">Kit Klien &amp; Pemasaran</span>
            </div>
          </div>
          <div className="kit-actions">
            <button type="button" className="btn ghost" onClick={salinRingkasan}>
              Salin
            </button>
            <button type="button" className="btn ghost" onClick={kirimWa}>
              Kirim WA
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => window.print()}
            >
              Cetak / PDF
            </button>
          </div>
        </div>
      </header>

      <main className="kit-wrap">
        <section className="hero kit-hero">
          <div className="kicker">Akses HP · Tersimpan Otomatis di Perangkat</div>
          <h1>4 Dokumen Fondasi, Marketing Plan &amp; Pitch Deck</h1>
          <p className="muted">
            Diisi bersama klien sebelum menyalakan iklan agar arah pemasaran jelas,
            terukur, dan saling paham. Tidak ada kata sandi atau data pelanggan
            rahasia yang disimpan ke server.
          </p>
          <div className="kit-hero-actions no-print">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setBukaTour((v) => !v);
                if (!bukaTour) setTourIdx(0);
              }}
            >
              {bukaTour ? "Tutup Tur Panduan" : "Mulai Tur Panduan (6 Langkah)"}
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={resetSemua}
            >
              Kosongkan Isian
            </button>
          </div>
          <div className="kit-progress">
            <div className="kit-progress-top">
              <span>Progres 4 Dokumen Fondasi</span>
              <strong>{progresDokumen}%</strong>
            </div>
            <div className="meter">
              <i style={{ width: `${progresDokumen}%` }} />
            </div>
          </div>
        </section>

        {bukaTour && (
          <section className="card kit-tour-card no-print" aria-label="Tur panduan">
            <div className="kit-tour-head">
              <div className="kit-step-kicker">
                Tur Panduan · Langkah {tour.no} dari {TOUR_STEPS.length}
              </div>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setBukaTour(false)}
              >
                Tutup
              </button>
            </div>
            <h2>{tour.judul}</h2>
            <p className="muted kit-desc"><strong>{tour.ringkas}</strong></p>
            <p className="kit-desc">{tour.detail}</p>
            <div className="kit-tour-dots" aria-hidden="true">
              {TOUR_STEPS.map((s, i) => (
                <i key={s.no} className={i <= tourIdx ? "on" : ""} />
              ))}
            </div>
            <div className="kit-tour-nav">
              <button
                type="button"
                className="btn ghost"
                disabled={tourIdx === 0}
                onClick={() => lompatTour(Math.max(0, tourIdx - 1))}
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => lompatTour(tourIdx, true)}
              >
                Lihat Bagian Ini ↓
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  if (tourIdx < TOUR_STEPS.length - 1) lompatTour(tourIdx + 1);
                  else setBukaTour(false);
                }}
              >
                {tourIdx < TOUR_STEPS.length - 1 ? "Lanjut →" : "Selesai"}
              </button>
            </div>
          </section>
        )}

        <section className="kit-sim-bar no-print" aria-label="Contoh simulasi anonim">
          <div>
            <div className="judul-kartu" style={{ marginBottom: 4 }}>
              Isi Contoh Simulasi (Anonim — Bukan Data Asli Klien)
            </div>
            <small className="kit-help">
              Pilih salah satu pola bisnis di bawah untuk melihat contoh pengisian lengkap. Anda bisa langsung mengubah angka dan teks sesuai kondisi bisnis sendiri.
            </small>
          </div>
          <div className="kit-sim-grid">
            {SIMULASI_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`kit-sim-btn ${modeSimulasi === p.label ? "on" : ""}`}
                onClick={() => terapkanSimulasi(p.id)}
              >
                <strong>{p.label}</strong>
                <span>{p.sublabel}</span>
              </button>
            ))}
          </div>
          {modeSimulasi && (
            <div className="banner rule kit-sim-banner" style={{ margin: 0 }}>
              <span>
                Mode <strong>Contoh Simulasi ({modeSimulasi})</strong> aktif — seluruh angka bersifat ilustratif, bukan data asli klien.
              </span>
              <button type="button" className="btn ghost" onClick={resetSemua}>
                Reset ke Kosong
              </button>
            </div>
          )}
        </section>

        <nav className="kit-tabs no-print kit-mt" aria-label="Bagian kit klien">
          <button
            type="button"
            className={tab === "dokumen" ? "on" : ""}
            onClick={() => setTab("dokumen")}
          >
            4 Dokumen Fondasi
          </button>
          <button
            type="button"
            className={tab === "plan" ? "on" : ""}
            onClick={() => setTab("plan")}
          >
            Marketing Plan (ID/EN)
          </button>
          <button
            type="button"
            className={tab === "pitch" ? "on" : ""}
            onClick={() => setTab("pitch")}
          >
            Pitch Deck (9 Slide)
          </button>
          <button
            type="button"
            className={tab === "panduan" ? "on" : ""}
            onClick={() => setTab("panduan")}
          >
            Panduan
          </button>
        </nav>

        <div id="kit-main-content">
        {tab === "dokumen" && (
          <div className="kit-stack">
            <div className="card kit-card">
              <h2>Identitas Sesi</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Nama Bisnis / Klien
                  <Hint text="Tulis nama merek/usaha yang sedang dipetakan." />
                  <input
                    type="text"
                    placeholder="cth. Klinik / Toko / Brand"
                    value={state.namaBisnis}
                    onChange={(e) => ubah("namaBisnis", e.target.value)}
                  />
                </label>
                <label className="f">
                  Tanggal Pengisian
                  <Hint text="Tanggal sesi diskusi atau kick-off bersama." />
                  <input
                    type="date"
                    value={state.tanggal}
                    onChange={(e) => ubah("tanggal", e.target.value)}
                  />
                </label>
                <label className="f">
                  Pemilik Bisnis
                  <Hint text="Nama pengambil keputusan akhir (harga, promo, & anggaran)." />
                  <input
                    type="text"
                    placeholder="Nama pemilik"
                    value={state.namaOwner}
                    onChange={(e) => ubah("namaOwner", e.target.value)}
                  />
                </label>
                <label className="f">
                  Pendamping Mazarin
                  <Hint text="PIC dari tim Mazarin yang memandu pengisian." />
                  <input
                    type="text"
                    placeholder="Nama pendamping"
                    value={state.namaPendamping}
                    onChange={(e) => ubah("namaPendamping", e.target.value)}
                  />
                </label>
              </div>
            </div>

            <div className="kit-subtabs no-print" role="tablist">
              <button
                type="button"
                className={doc === "d1" ? "on" : ""}
                onClick={() => setDoc("d1")}
              >
                1. Kecocokan
              </button>
              <button
                type="button"
                className={doc === "d2" ? "on" : ""}
                onClick={() => setDoc("d2")}
              >
                2. Penawaran
              </button>
              <button
                type="button"
                className={doc === "d3" ? "on" : ""}
                onClick={() => setDoc("d3")}
              >
                3. Lembar Arah
              </button>
              <button
                type="button"
                className={doc === "d4" ? "on" : ""}
                onClick={() => setDoc("d4")}
              >
                4. Kartu Skor
              </button>
            </div>

            {doc === "d1" && (
              <div className="kit-stack">
                <div className="card kit-card">
                  <div className="kit-step-kicker">Dokumen 1 dari 4</div>
                  <h2>Borang Kecocokan Produk &amp; Pembeli</h2>
                  <p className="muted kit-desc">
                    Boleh menjawab belum tahu. Tandai status bukti agar kita tahu
                    mana fakta (<strong>Terlihat</strong>), asumsi (<strong>Dugaan</strong>), atau data yang belum tersedia (<strong>Belum ada</strong>).
                  </p>

                  <div className="kit-field">
                    <label className="f">
                      1.1 Produk/jasa utama yang ingin dijual paling dulu
                      <Hint text="Pilih 1 produk atau paket andalan saja untuk fokus awal. Sumber: daftar produk terlaris di kasir." />
                      <textarea
                        rows={2}
                        value={state.d1Produk}
                        onChange={(e) => ubah("d1Produk", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1ProdukSt}
                      onChange={(v) => ubah("d1ProdukSt", v)}
                    />
                  </div>

                  <div className="kit-field">
                    <label className="f">
                      1.2 Masalah nyata pembeli (pakai bahasa pembeli sendiri)
                      <Hint text="Salin kalimat asli keluhan/pertanyaan yang sering muncul di chat WA, komentar, atau ulasan." />
                      <textarea
                        rows={2}
                        value={state.d1Masalah}
                        onChange={(e) => ubah("d1Masalah", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1MasalahSt}
                      onChange={(v) => ubah("d1MasalahSt", v)}
                    />
                  </div>

                  <div className="kit-field">
                    <label className="f">
                      1.3 Seberapa sering &amp; mendesak masalah ini dicari?
                      <Hint text="Catat apakah kebutuhan harian, bulanan, atau musiman (mis. naik saat awal tahun/hari besar)." />
                      <textarea
                        rows={2}
                        value={state.d1Pasar}
                        onChange={(e) => ubah("d1Pasar", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1PasarSt}
                      onChange={(v) => ubah("d1PasarSt", v)}
                    />
                  </div>

                  <div className="kit-field">
                    <label className="f">
                      2.1 Hasil utama yang dirasakan pembeli
                      <Hint text="Tulis perubahan nyata setelah memakai produk/jasa Anda (bukan sekadar fitur teknis)." />
                      <textarea
                        rows={2}
                        value={state.d1Hasil}
                        onChange={(e) => ubah("d1Hasil", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1HasilSt}
                      onChange={(v) => ubah("d1HasilSt", v)}
                    />
                  </div>

                  <div className="kit-field">
                    <label className="f">
                      2.2 Bukti nyata (ulasan asli, foto/video proses, izin BPOM/Halal bila relevan)
                      <Hint text="Klaim kesehatan/makanan/kecantikan wajib punya dasar resmi. Jika belum ada, pilih 'Belum ada'." />
                      <textarea
                        rows={2}
                        value={state.d1Bukti}
                        onChange={(e) => ubah("d1Bukti", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1BuktiSt}
                      onChange={(v) => ubah("d1BuktiSt", v)}
                    />
                  </div>

                  <div className="kit-field">
                    <label className="f">
                      2.3 Penawaran utama saat ini (paket, harga, alasan beli)
                      <Hint text="Ringkas isi paket, kisaran harga, dan alasan pelanggan biasanya memilih Anda dibanding alternatif lain." />
                      <textarea
                        rows={2}
                        value={state.d1Tawaran}
                        onChange={(e) => ubah("d1Tawaran", e.target.value)}
                      />
                    </label>
                    <StatusPicker
                      value={state.d1TawaranSt}
                      onChange={(v) => ubah("d1TawaranSt", v)}
                    />
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Hitungan Untung per Pesanan (Otomatis)</h2>
                  <p className="muted kit-desc">
                    Gunakan angka rata-rata per 1 transaksi. Pastikan sisa margin kotor bernilai positif sebelum mengeluarkan anggaran iklan.
                  </p>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Harga jual rata-rata (Rp)
                      <Hint text="Rata-rata nominal yang dibayar pembeli per pesanan (AOV)." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="0"
                        value={state.d1HargaJual}
                        onChange={(e) => ubah("d1HargaJual", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      (−) HPP / biaya produk (Rp)
                      <Hint text="Total biaya bahan baku atau harga modal barang per pesanan (COGS)." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="0"
                        value={state.d1Hpp}
                        onChange={(e) => ubah("d1Hpp", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      (−) Kemasan &amp; operasional (Rp)
                      <Hint text="Biaya box, stiker, bungkus, atau perlengkapan langsung per order." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="0"
                        value={state.d1Kemasan}
                        onChange={(e) => ubah("d1Kemasan", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      (−) Ongkir penjual / potongan platform (Rp)
                      <Hint text="Subsidi ongkir, biaya admin marketplace, atau biaya payment gateway." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="0"
                        value={state.d1Ongkir}
                        onChange={(e) => ubah("d1Ongkir", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      (−) Komisi tim/mitra (Rp)
                      <Hint text="Isi 0 bila tidak ada komisi penjualan/terapis/affiliate per transaksi." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="0"
                        value={state.d1Komisi}
                        onChange={(e) => ubah("d1Komisi", e.target.value)}
                      />
                    </label>
                  </div>
                  <div
                    className={`kit-calc ${
                      marginKotor.jual === 0
                        ? ""
                        : marginKotor.sisa > 0
                        ? "ok"
                        : "bad"
                    }`}
                  >
                    <span>Sisa Margin Kotor per Pesanan (sebelum biaya iklan)</span>
                    <strong>{formatRp(marginKotor.sisa)}</strong>
                  </div>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Pesanan nyata 30 hari terakhir
                      <Hint text="Ambil dari kasir/rekap penjualan bulan terakhir untuk validasi permintaan." />
                      <input
                        type="text"
                        placeholder="cth. 85 order"
                        value={state.d1Pesanan30}
                        onChange={(e) => ubah("d1Pesanan30", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Perkiraan pembelian ulang (repeat order)
                      <Hint text="Persentase pelanggan lama yang membeli lagi dalam 30–60 hari." />
                      <input
                        type="text"
                        placeholder="cth. 20% dalam 60 hari"
                        value={state.d1Repeat}
                        onChange={(e) => ubah("d1Repeat", e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Pembeli Utama &amp; Kesiapan Operasional</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Satu kelompok pembeli utama
                      <Hint text="Usia, peran, lokasi, dan kebutuhan spesifik dari pembeli yang paling cepat closing." />
                      <textarea
                        rows={2}
                        value={state.d1Icp}
                        onChange={(e) => ubah("d1Icp", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Yang bukan target saat ini
                      <Hint text="Tulis siapa yang sengaja tidak dikejar agar anggaran iklan tidak terbuang." />
                      <textarea
                        rows={2}
                        value={state.d1BukanTarget}
                        onChange={(e) => ubah("d1BukanTarget", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Kanal utama tempat pembeli mencari
                      <Hint text="Contoh: Instagram, TikTok, Facebook, Threads, Google Maps, WhatsApp." />
                      <input
                        type="text"
                        placeholder="IG, TikTok, FB, WA, Google"
                        value={state.d1Kanal}
                        onChange={(e) => ubah("d1Kanal", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Jalur penjualan utama
                      <Hint text="Di mana transaksi terjadi? (CS WhatsApp, toko fisik, marketplace, mitra)." />
                      <input
                        type="text"
                        placeholder="WA CS, toko, marketplace, mitra"
                        value={state.d1Jalur}
                        onChange={(e) => ubah("d1Jalur", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Kapasitas harian chat (per hari)
                      <Hint text="Jumlah chat maksimal yang sanggup dibalas CS dengan cepat & ramah per hari." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="cth. 40"
                        value={state.d1KapChat}
                        onChange={(e) => ubah("d1KapChat", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Kapasitas harian order (per hari)
                      <Hint text="Jumlah pesanan maksimal yang sanggup diproduksi/dikirim per hari." />
                      <input
                        type="number"
                        inputMode="numeric"
                        placeholder="cth. 20"
                        value={state.d1KapOrder}
                        onChange={(e) => ubah("d1KapOrder", e.target.value)}
                      />
                    </label>
                  </div>
                  <label className="f kit-mt">
                    Jika permintaan naik 2× lipat, titik mana paling cepat kewalahan?
                    <Hint text="Mis. stok bahan baku, tenaga produksi, jadwal kurir, atau jam balas admin CS." />
                    <textarea
                      rows={2}
                      value={state.d1TitikRawan}
                      onChange={(e) => ubah("d1TitikRawan", e.target.value)}
                    />
                  </label>
                </div>

                <div className="card kit-card">
                  <h2>Lembar Keputusan Satu Halaman</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Kesimpulan Bagian 1
                      <Hint text="Dinilai dari bukti nyata, pesanan, dan margin kotor positif." />
                      <select
                        value={state.d1Kesimpulan1}
                        onChange={(e) => ubah("d1Kesimpulan1", e.target.value)}
                      >
                        <option value="">Pilih...</option>
                        <option value="Cukup kuat">Cukup kuat</option>
                        <option value="Perlu dibuktikan dulu">Perlu dibuktikan dulu</option>
                        <option value="Perlu dirapikan dulu">Perlu dirapikan dulu</option>
                      </select>
                    </label>
                    <label className="f">
                      Kesimpulan Bagian 2
                      <Hint text="Dinilai dari kejelasan kelompok pembeli dan kesiapan kapasitas." />
                      <select
                        value={state.d1Kesimpulan2}
                        onChange={(e) => ubah("d1Kesimpulan2", e.target.value)}
                      >
                        <option value="">Pilih...</option>
                        <option value="Pembeli & jalur jelas">Pembeli &amp; jalur jelas</option>
                        <option value="Perlu dipersempit">Perlu dipersempit</option>
                        <option value="Perlu diuji">Perlu diuji</option>
                      </select>
                    </label>
                  </div>
                  <label className="f kit-mt">
                    Keputusan pemilik bisnis
                    <Hint text="Jangan lanjut ke iklan berbayar bila data inti masih belum siap." />
                    <select
                      value={state.d1Keputusan}
                      onChange={(e) => ubah("d1Keputusan", e.target.value)}
                    >
                      <option value="">Pilih...</option>
                      <option value="Lanjut ke Kanvas Penawaran">
                        Lanjut ke Kanvas Penawaran
                      </option>
                      <option value="Lengkapi data dulu sebelum iklan">
                        Lengkapi data dulu sebelum iklan
                      </option>
                    </select>
                  </label>
                </div>
              </div>
            )}

            {doc === "d2" && (
              <div className="kit-stack">
                <div className="card kit-card">
                  <div className="kit-step-kicker">Dokumen 2 dari 4</div>
                  <h2>Kanvas Penawaran (9 Kotak)</h2>
                  <p className="muted kit-desc">
                    Harga paket downsell / alternatif hemat hanya disimpan di
                    panduan privat CS WhatsApp, tidak ditulis di dokumen terbuka.
                  </p>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      1. Segmen Pembeli Utama
                      <Hint text="Tarik ringkas dari Dokumen 1 (siapa yang paling tepat)." />
                      <textarea rows={2} value={state.d2Segmen} onChange={(e) => ubah("d2Segmen", e.target.value)} />
                    </label>
                    <label className="f">
                      2. Masalah &amp; Keinginan Utama
                      <Hint text="Apa yang paling mengganggu mereka dan hasil apa yang diidamkan?" />
                      <textarea rows={2} value={state.d2Masalah} onChange={(e) => ubah("d2Masalah", e.target.value)} />
                    </label>
                    <label className="f">
                      3. Janji / Hasil Realistis
                      <Hint text="Tulis janji yang benar-benar sanggup dipenuhi tim tanpa melebih-lebihkan." />
                      <textarea rows={2} value={state.d2Janji} onChange={(e) => ubah("d2Janji", e.target.value)} />
                    </label>
                    <label className="f">
                      4. Paket Utama (Nilai Sehat)
                      <Hint text="Paket prioritas yang margin dan nilai transaksinya paling ideal." />
                      <textarea rows={2} value={state.d2Utama} onChange={(e) => ubah("d2Utama", e.target.value)} />
                    </label>
                    <label className="f">
                      5. Produk Pintu Masuk / Penarik
                      <Hint text="Paket coba/konsultasi ringan agar pembeli baru berani mencoba." />
                      <textarea rows={2} value={state.d2PintuMasuk} onChange={(e) => ubah("d2PintuMasuk", e.target.value)} />
                    </label>
                    <label className="f">
                      6. Jalur Pembelian Ulang
                      <Hint text="Cara membuat pelanggan lama kembali beli atau merekomendasikan." />
                      <textarea rows={2} value={state.d2Ulang} onChange={(e) => ubah("d2Ulang", e.target.value)} />
                    </label>
                    <label className="f">
                      7. Bukti &amp; Alasan Percaya
                      <Hint text="Ulasan asli, video proses, sertifikasi resmi, atau pengalaman tim." />
                      <textarea rows={2} value={state.d2Bukti} onChange={(e) => ubah("d2Bukti", e.target.value)} />
                    </label>
                    <label className="f">
                      8. Keberatan Utama Pembeli
                      <Hint text="Alasan paling sering menunda beli (harga, ongkir, ragu, lokasi, jadwal)." />
                      <textarea rows={2} value={state.d2Keberatan} onChange={(e) => ubah("d2Keberatan", e.target.value)} />
                    </label>
                    <label className="f">
                      9. Pembeda Utama
                      <Hint text="Satu hal konkret yang membuat Anda lebih cocok dibanding pilihan lain." />
                      <textarea rows={2} value={state.d2Pembeda} onChange={(e) => ubah("d2Pembeda", e.target.value)} />
                    </label>
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Pagar Harga, Promo &amp; Klaim Terlarang</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Harga reguler paket utama (Rp)
                      <Hint text="Harga resmi sebelum diskon/promo." />
                      <input type="text" value={state.d2HargaReguler} onChange={(e) => ubah("d2HargaReguler", e.target.value)} />
                    </label>
                    <label className="f">
                      Batas maksimal diskon
                      <Hint text="Batas aman agar iklan dan promo tidak membuat pesanan rugi." />
                      <input type="text" placeholder="cth. 10% atau Rp 25.000" value={state.d2MaksDiskon} onChange={(e) => ubah("d2MaksDiskon", e.target.value)} />
                    </label>
                    <label className="f">
                      Bonus yang diizinkan
                      <Hint text="Bonus bernilai tinggi di mata pembeli namun biayanya terkendali." />
                      <input type="text" value={state.d2Bonus} onChange={(e) => ubah("d2Bonus", e.target.value)} />
                    </label>
                    <label className="f">
                      Kuota promo riil (sesuai kapasitas)
                      <Hint text="Wajib berbasis kapasitas nyata tim/stok, bukan kelangkaan palsu." />
                      <input type="text" placeholder="cth. 15 slot/hari" value={state.d2Kuota} onChange={(e) => ubah("d2Kuota", e.target.value)} />
                    </label>
                  </div>
                  <div className="kit-check-list kit-mt">
                    <div className="judul-kartu">Checklist Larangan Promosi (Wajib Dipahami Bersama)</div>
                    {KLAIM_TERLARANG.map((teks, i) => (
                      <label key={teks} className="kit-check">
                        <input
                          type="checkbox"
                          checked={state.d2KlaimCek.includes(i)}
                          onChange={() => toggleIndex("d2KlaimCek", i)}
                        />
                        <span>{teks}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {doc === "d3" && (
              <div className="kit-stack">
                <div className="card kit-card">
                  <div className="kit-step-kicker">Dokumen 3 dari 4</div>
                  <h2>Lembar Arah &amp; Target Bisnis</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Periode
                      <Hint text="Contoh: Kuartal 1 2027 (berlaku 90 hari)." />
                      <input type="text" placeholder="cth. Kuartal 1 2027" value={state.d3Periode} onChange={(e) => ubah("d3Periode", e.target.value)} />
                    </label>
                    <label className="f">
                      Fokus Utama Bisnis
                      <Hint text="Satu kalimat sederhana tentang nilai utama yang Anda perjuangkan." />
                      <input type="text" value={state.d3FokusUtama} onChange={(e) => ubah("d3FokusUtama", e.target.value)} />
                    </label>
                    <label className="f">
                      Target 1 Tahun — Omzet
                      <Hint text="Target bersyarat sesuai kapasitas & anggaran." />
                      <input type="text" value={state.d3TargetOmzet} onChange={(e) => ubah("d3TargetOmzet", e.target.value)} />
                    </label>
                    <label className="f">
                      Target 1 Tahun — Profit / Margin
                      <Hint text="Persentase atau nominal keuntungan bersih yang diharapkan." />
                      <input type="text" value={state.d3TargetProfit} onChange={(e) => ubah("d3TargetProfit", e.target.value)} />
                    </label>
                    <label className="f">
                      Target Pesanan per Bulan
                      <Hint text="Ubah target omzet menjadi jumlah transaksi agar mudah dikejar tiap minggu." />
                      <input type="text" value={state.d3TargetOrder} onChange={(e) => ubah("d3TargetOrder", e.target.value)} />
                    </label>
                    <label className="f">
                      Target Kecepatan Balas CS (menit)
                      <Hint text="Makin cepat dibalas saat jam operasional, makin tinggi peluang closing." />
                      <input type="text" placeholder="cth. < 10 menit" value={state.d3SlaCs} onChange={(e) => ubah("d3SlaCs", e.target.value)} />
                    </label>
                  </div>
                  <label className="f kit-mt">
                    Nilai Inti Bisnis (3–5 hal)
                    <Hint text="Prinsip kerja yang tidak boleh ditawar dalam pelayanan & promosi." />
                    <textarea rows={2} value={state.d3Nilai} onChange={(e) => ubah("d3Nilai", e.target.value)} />
                  </label>
                </div>

                <div className="card kit-card">
                  <h2>Strategi Kenalkan → Yakinkan → Tuai</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Kenalkan (isi kolam audiens)
                      <Hint text="Konten edukasi, cerita, & di balik layar untuk menarik orang baru." />
                      <textarea rows={2} value={state.d3Kenalkan} onChange={(e) => ubah("d3Kenalkan", e.target.value)} />
                    </label>
                    <label className="f">
                      Yakinkan (bukti &amp; promo)
                      <Hint text="Bukti sosial, perbandingan jujur, dan iklan untuk mengundang chat." />
                      <textarea rows={2} value={state.d3Yakinkan} onChange={(e) => ubah("d3Yakinkan", e.target.value)} />
                    </label>
                    <label className="f">
                      Tuai (closing &amp; repeat order)
                      <Hint text="Alur CS WhatsApp, tindak lanjut chat menggantung, dan pembelian ulang." />
                      <textarea rows={2} value={state.d3Tuai} onChange={(e) => ubah("d3Tuai", e.target.value)} />
                    </label>
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Fokus 90 Hari &amp; Daftar Masalah Awal</h2>
                  <Hint text="Tiap Fokus 90 Hari wajib jelas ukuran selesainya dan terhubung ke penjualan/profit." />
                  <div className="kit-mt kit-stack-sm">
                    <label className="f">
                      Fokus 90 Hari #1 (+ angka penjualan/profit terkait)
                      <input type="text" value={state.d3Fokus1} onChange={(e) => ubah("d3Fokus1", e.target.value)} />
                    </label>
                    <label className="f">
                      Fokus 90 Hari #2
                      <input type="text" value={state.d3Fokus2} onChange={(e) => ubah("d3Fokus2", e.target.value)} />
                    </label>
                    <label className="f">
                      Fokus 90 Hari #3
                      <input type="text" value={state.d3Fokus3} onChange={(e) => ubah("d3Fokus3", e.target.value)} />
                    </label>
                    <label className="f">
                      Masalah Utama #1 (penghambat saat ini)
                      <Hint text="Catat hambatan paling terasa yang menahan penjualan minggu ini." />
                      <input type="text" value={state.d3Masalah1} onChange={(e) => ubah("d3Masalah1", e.target.value)} />
                    </label>
                    <label className="f">
                      Masalah Utama #2
                      <input type="text" value={state.d3Masalah2} onChange={(e) => ubah("d3Masalah2", e.target.value)} />
                    </label>
                    <label className="f">
                      Masalah Utama #3
                      <input type="text" value={state.d3Masalah3} onChange={(e) => ubah("d3Masalah3", e.target.value)} />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {doc === "d4" && (
              <div className="kit-stack">
                <div className="card kit-card">
                  <div className="kit-step-kicker">Dokumen 4 dari 4</div>
                  <h2>Aturan Main, Anggaran &amp; Rapat Mingguan</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Anggaran uji awal (micro-testing)
                      <Hint text="Mulai kecil untuk validasi pesan & penawaran sebelum memperbesar budget." />
                      <input type="text" placeholder="cth. Rp 40.000/hari" value={state.d4BudgetUji} onChange={(e) => ubah("d4BudgetUji", e.target.value)} />
                    </label>
                    <label className="f">
                      Batas berhenti / revisi iklan
                      <Hint text="Syarat objektif kapan iklan dimatikan atau direvisi (cut-loss)." />
                      <input type="text" placeholder="cth. biaya chat > Rp 15.000 selama 3 hari" value={state.d4BatasCutLoss} onChange={(e) => ubah("d4BatasCutLoss", e.target.value)} />
                    </label>
                    <label className="f">
                      Hari Rapat Mingguan
                      <Hint text="Hari tetap setiap minggu untuk membaca Kartu Skor bersama." />
                      <input type="text" placeholder="cth. Selasa" value={state.d4HariRapat} onChange={(e) => ubah("d4HariRapat", e.target.value)} />
                    </label>
                    <label className="f">
                      Jam Rapat (WIB)
                      <Hint text="Durasi ideal 60–90 menit; fokus baca angka & selesaikan 3 masalah teratas." />
                      <input type="text" placeholder="cth. 10.00 WIB" value={state.d4JamRapat} onChange={(e) => ubah("d4JamRapat", e.target.value)} />
                    </label>
                  </div>
                  <div className="banner rule kit-mt">
                    Tidak ada iklan yang diaktifkan atau dinaikkan anggarannya
                    tanpa persetujuan eksplisit dari pemilik bisnis.
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Kartu Skor Mingguan (15 Angka Kunci)</h2>
                  <p className="muted kit-desc">
                    Isi <strong>Target</strong> (angka yang dikejar), <strong>Realisasi</strong> (angka minggu ini dari kasir/CRM/iklan), dan <strong>Pemilik angka</strong> (siapa yang menjaga angka tersebut).
                  </p>
                  <div className="kit-kpi-list">
                    {KPI_AWAL.map((kpi) => (
                      <div key={kpi.id} className="kit-kpi-item">
                        <div className="kit-kpi-head">
                          <strong>{kpi.nama}</strong>
                          <span className="chip na">{kpi.kategori}</span>
                        </div>
                        <div className="kit-kpi-inputs">
                          <input
                            type="text"
                            placeholder={`Target (${kpi.satuan})`}
                            value={state.d4KpiTarget[kpi.id] ?? ""}
                            onChange={(e) =>
                              ubah("d4KpiTarget", {
                                ...state.d4KpiTarget,
                                [kpi.id]: e.target.value,
                              })
                            }
                          />
                          <input
                            type="text"
                            placeholder="Realisasi"
                            value={state.d4KpiAktual[kpi.id] ?? ""}
                            onChange={(e) =>
                              ubah("d4KpiAktual", {
                                ...state.d4KpiAktual,
                                [kpi.id]: e.target.value,
                              })
                            }
                          />
                          <input
                            type="text"
                            placeholder="Pemilik angka"
                            value={state.d4KpiPemilik[kpi.id] ?? ""}
                            onChange={(e) =>
                              ubah("d4KpiPemilik", {
                                ...state.d4KpiPemilik,
                                [kpi.id]: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "plan" && (
          <div className="kit-stack">
            <div className="card kit-card">
              <div className="kit-step-kicker">Template Bilingual</div>
              <h2>Marketing Plan (8 Bagian: Indonesia – English)</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Periode / Campaign
                  <Hint text="Nama & rentang waktu kampanye." />
                  <input type="text" value={state.mpPeriode} onChange={(e) => ubah("mpPeriode", e.target.value)} />
                </label>
                <label className="f">
                  1. Tujuan Utama (North Star Metric)
                  <Hint text="Satu angka penjualan/profit terpenting." />
                  <input type="text" value={state.mpTujuan} onChange={(e) => ubah("mpTujuan", e.target.value)} />
                </label>
                <label className="f">
                  Garis Dasar Saat Ini (Baseline)
                  <Hint text="Angka saat ini dari Kartu Skor sebelum kampanye jalan." />
                  <input type="text" value={state.mpBaseline} onChange={(e) => ubah("mpBaseline", e.target.value)} />
                </label>
                <label className="f">
                  Target dengan Syarat (SMART Target)
                  <Hint text="Target realistis beserta syarat budget, kapasitas, & CS." />
                  <input type="text" value={state.mpTarget} onChange={(e) => ubah("mpTarget", e.target.value)} />
                </label>
                <label className="f">
                  2. Pembeli Utama (ICP)
                  <Hint text="Ideal Customer Profile — segmen paling menguntungkan." />
                  <textarea rows={2} value={state.mpIcp} onChange={(e) => ubah("mpIcp", e.target.value)} />
                </label>
                <label className="f">
                  Masalah Nyata (Pain Points / JTBD)
                  <Hint text="Alasan mendesak kenapa mereka mencari solusi sekarang." />
                  <textarea rows={2} value={state.mpPain} onChange={(e) => ubah("mpPain", e.target.value)} />
                </label>
                <label className="f">
                  Keberatan Utama (Objections)
                  <Hint text="Hal yang biasanya menahan pembeli untuk langsung transaksi." />
                  <textarea rows={2} value={state.mpObjection} onChange={(e) => ubah("mpObjection", e.target.value)} />
                </label>
                <label className="f">
                  3. Nilai Unik (UVP &amp; Offer Architecture)
                  <Hint text="Pembeda utama + susunan paket utama & pintu masuk." />
                  <textarea rows={2} value={state.mpUvp} onChange={(e) => ubah("mpUvp", e.target.value)} />
                </label>
              </div>
            </div>

            <div className="card kit-card">
              <h2>4. Full-Funnel (TOFU / MOFU / BOFU) &amp; 5. Konten</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Kenalkan (TOFU — Awareness)
                  <Hint text="Konten pembuka untuk menarik audiens baru tanpa menjual keras." />
                  <textarea rows={2} value={state.mpTofu} onChange={(e) => ubah("mpTofu", e.target.value)} />
                </label>
                <label className="f">
                  Yakinkan (MOFU — Consideration)
                  <Hint text="Bukti sosial, edukasi, dan iklan untuk memicu chat berkualitas." />
                  <textarea rows={2} value={state.mpMofu} onChange={(e) => ubah("mpMofu", e.target.value)} />
                </label>
                <label className="f">
                  Tuai (BOFU — Conversion &amp; Retention)
                  <Hint text="Skrip CS WhatsApp, tindak lanjut, dan program repeat order." />
                  <textarea rows={2} value={state.mpBofu} onChange={(e) => ubah("mpBofu", e.target.value)} />
                </label>
                <label className="f">
                  Pilar &amp; Sudut Konten (Content Pillars)
                  <Hint text="Tema berulang: proses nyata, edukasi, bukti hasil, cerita pemilik." />
                  <textarea rows={2} value={state.mpPilar} onChange={(e) => ubah("mpPilar", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 1: Pemicu DM (Trigger)
                  <Hint text="Satu kata kapital unik untuk komentar → DM → WhatsApp." />
                  <input type="text" value={state.mpKeyword1} onChange={(e) => ubah("mpKeyword1", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 2: Pencarian Sosial (Social SEO)
                  <Hint text="Frasa yang ditaruh di layar 3 detik pertama & 2 baris caption." />
                  <input type="text" value={state.mpKeyword2} onChange={(e) => ubah("mpKeyword2", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 3: Pemantauan Permintaan
                  <Hint text="Kata keluhan/kebutuhan pasar untuk sumber ide konten baru." />
                  <input type="text" value={state.mpKeyword3} onChange={(e) => ubah("mpKeyword3", e.target.value)} />
                </label>
              </div>
            </div>

            <div className="card kit-card">
              <h2>6. Pelacakan, 7. Anggaran &amp; 8. Evaluasi</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Kode Sumber / UTM (Lead Code)
                  <Hint text="Kode unik yang dicatat sampai kasir agar tahu sumber omzet." />
                  <input type="text" value={state.mpKodeLead} onChange={(e) => ubah("mpKodeLead", e.target.value)} />
                </label>
                <label className="f">
                  Anggaran Uji (Test Budget)
                  <Hint text="Nominal uji awal yang disetujui pemilik." />
                  <input type="text" value={state.mpBudgetUji} onChange={(e) => ubah("mpBudgetUji", e.target.value)} />
                </label>
                <label className="f">
                  Rencana Scale (Scale Budget)
                  <Hint text="Syarat menaikkan budget bila hasil uji positif." />
                  <input type="text" value={state.mpBudgetScale} onChange={(e) => ubah("mpBudgetScale", e.target.value)} />
                </label>
                <label className="f">
                  Kriteria Berhenti (Kill Rules / Stop-Loss)
                  <Hint text="Kondisi jelas kapan kampanye wajib dihentikan/direvisi." />
                  <input type="text" value={state.mpKillRule} onChange={(e) => ubah("mpKillRule", e.target.value)} />
                </label>
                <label className="f">
                  Tanggal Mulai
                  <input type="date" value={state.mpTglMulai} onChange={(e) => ubah("mpTglMulai", e.target.value)} />
                </label>
                <label className="f">
                  Tanggal Evaluasi
                  <input type="date" value={state.mpTglEvaluasi} onChange={(e) => ubah("mpTglEvaluasi", e.target.value)} />
                </label>
              </div>
              <div className="kit-check-list kit-mt">
                <div className="judul-kartu">Checklist Sebelum Tayang (Pre-launch QA)</div>
                {CHECKLIST_PRA_TAYANG.map((teks, i) => (
                  <label key={teks} className="kit-check">
                    <input
                      type="checkbox"
                      checked={state.mpPraTayang.includes(i)}
                      onChange={() => toggleIndex("mpPraTayang", i)}
                    />
                    <span>{teks}</span>
                  </label>
                ))}
              </div>
              <div className="formgrid kit-mt">
                <label className="f">
                  Yang Berhasil (What Worked)
                  <Hint text="Diisi setelah kampanye selesai untuk diulang." />
                  <textarea rows={2} value={state.mpBerhasil} onChange={(e) => ubah("mpBerhasil", e.target.value)} />
                </label>
                <label className="f">
                  Yang Gagal (What Didn&apos;t Work)
                  <Hint text="Diisi jujur agar kesalahan sama tidak terulang." />
                  <textarea rows={2} value={state.mpGagal} onChange={(e) => ubah("mpGagal", e.target.value)} />
                </label>
              </div>
            </div>

            <div className="card kit-card">
              <h2>Glosarium Bisnis &amp; 4 Rumus Inti</h2>
              <div className="kit-glossary">
                {GLOSARIUM_MARKETING.map((g) => (
                  <div key={g.istilah} className="kit-glossary-item">
                    <strong>{g.istilah}</strong>
                    <span className="muted">{g.arti}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "pitch" && (
          <div className="kit-stack">
            <div className="kit-pitch-bar no-print">
              <span className="muted">
                Slide {slideIdx + 1} dari {PITCH_SLIDES.length}
              </span>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setLihatSemuaSlide((v) => !v)}
              >
                {lihatSemuaSlide ? "Mode Satu Slide" : "Lihat Semua Slide"}
              </button>
            </div>

            {!lihatSemuaSlide ? (
              <div className="card kit-slide">
                <div className="kit-step-kicker">
                  Slide {slide.no} / {PITCH_SLIDES.length}
                </div>
                <h2>{slide.judul}</h2>
                <p className="kit-slide-sub">{slide.subjudul}</p>
                {slide.poin.length > 0 && (
                  <ul className="kit-slide-list">
                    {slide.poin.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {slide.opsi && (
                  <div className="kit-opsi-grid">
                    {slide.opsi.map((o) => (
                      <div key={o.nama} className="kit-opsi-card">
                        <strong>{o.nama}</strong>
                        <p className="muted">Cocok untuk: {o.cocok}</p>
                        <p>Hasil: {o.hasil}</p>
                      </div>
                    ))}
                  </div>
                )}
                {slide.catatan && (
                  <div className="banner rule kit-mt">
                    <strong>Catatan presenter:</strong> {slide.catatan}
                  </div>
                )}
                <div className="kit-slide-nav no-print">
                  <button
                    type="button"
                    className="btn ghost"
                    disabled={slideIdx === 0}
                    onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  >
                    ← Sebelumnya
                  </button>
                  <button
                    type="button"
                    className="btn"
                    disabled={slideIdx === PITCH_SLIDES.length - 1}
                    onClick={() =>
                      setSlideIdx((i) => Math.min(PITCH_SLIDES.length - 1, i + 1))
                    }
                  >
                    Berikutnya →
                  </button>
                </div>
              </div>
            ) : (
              PITCH_SLIDES.map((s) => (
                <div key={s.no} className="card kit-slide">
                  <div className="kit-step-kicker">Slide {s.no}</div>
                  <h2>{s.judul}</h2>
                  <p className="kit-slide-sub">{s.subjudul}</p>
                  {s.poin.length > 0 && (
                    <ul className="kit-slide-list">
                      {s.poin.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {s.opsi && (
                    <div className="kit-opsi-grid">
                      {s.opsi.map((o) => (
                        <div key={o.nama} className="kit-opsi-card">
                          <strong>{o.nama}</strong>
                          <p className="muted">Cocok untuk: {o.cocok}</p>
                          <p>Hasil: {o.hasil}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "panduan" && (
          <div className="kit-stack">
            <div className="card kit-card">
              <h2>Urutan Pemakaian yang Disarankan</h2>
              <ol className="kit-slide-list">
                <li>
                  Saat pitching awal, buka tab <strong>Pitch Deck (9 Slide)</strong>.
                  Tutup dengan ajakan mengisi 4 dokumen fondasi.
                </li>
                <li>
                  Saat pertemuan awal klien baru, isi berurutan:{" "}
                  <strong>1. Kecocokan → 2. Penawaran → 3. Lembar Arah → 4. Kartu Skor</strong>.
                </li>
                <li>
                  Bingung cara mengisinya? Klik{" "}
                  <strong>Mulai Tur Panduan</strong> atau muat salah satu{" "}
                  <strong>Contoh Simulasi (Anonim)</strong> di bagian atas.
                </li>
                <li>
                  Jangan mengaktifkan iklan sebelum hitungan untung per pesanan dan
                  kapasitas operasional disetujui pemilik bisnis.
                </li>
              </ol>
            </div>
            <div className="card kit-card">
              <h2>Aturan Kejujuran &amp; Keamanan</h2>
              <ul className="kit-slide-list">
                <li>
                  <strong>Terlihat:</strong> ada bukti di kasir, CRM, ulasan asli,
                  atau riwayat iklan.
                </li>
                <li>
                  <strong>Dugaan:</strong> masih asumsi dan harus diuji kecil dulu.
                </li>
                <li>
                  <strong>Belum ada:</strong> data belum tersedia; jangan diisi
                  tebakan.
                </li>
                <li>
                  Isian halaman ini tersimpan di browser HP/komputer Anda sendiri.
                  Gunakan tombol <strong>Salin</strong>, <strong>Kirim WA</strong>,
                  atau <strong>Cetak / PDF</strong> untuk membagikannya.
                </li>
              </ul>
              <div className="kit-mt no-print">
                <button type="button" className="btn ghost" onClick={resetSemua}>
                  Kosongkan Semua Isian
                </button>
              </div>
            </div>
          </div>
        )}

        {pesan && <div className="toast ok no-print">{pesan}</div>}
        </div>
      </main>
    </div>
  );
}
