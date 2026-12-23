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

type TabUtama = "dokumen" | "plan" | "pitch" | "panduan";
type DocId = "d1" | "d2" | "d3" | "d4";

type KitState = {
  // Identitas
  namaBisnis: string;
  tanggal: string;
  namaOwner: string;
  namaPendamping: string;
  // Dokumen 1 - Kecocokan Produk & Pembeli
  d1Produk: string;
  d1ProdukSt: StatusBukti;
  d1Masalah: string;
  d1MasalahSt: StatusBukti;
  d1Pasar: string;
  d1PasarSt: StatusBukti;
  d1Hasil: string;
  d1HasilSt: StatusBukti;
  d1Bukti: string;
  d1BuktiSt: StatusBukti;
  d1Tawaran: string;
  d1TawaranSt: StatusBukti;
  d1Pesanan30: string;
  d1Repeat: string;
  d1HargaJual: string;
  d1Hpp: string;
  d1Kemasan: string;
  d1Ongkir: string;
  d1Komisi: string;
  d1Icp: string;
  d1BukanTarget: string;
  d1Kanal: string;
  d1Sosok: string;
  d1KontenYakin: string;
  d1Jalur: string;
  d1KapChat: string;
  d1KapOrder: string;
  d1TitikRawan: string;
  d1Kesimpulan1: string;
  d1Kesimpulan2: string;
  d1Keputusan: string;
  // Dokumen 2 - Kanvas Penawaran
  d2Segmen: string;
  d2Masalah: string;
  d2Janji: string;
  d2Utama: string;
  d2PintuMasuk: string;
  d2Ulang: string;
  d2Bukti: string;
  d2Keberatan: string;
  d2Pembeda: string;
  d2HargaReguler: string;
  d2MaksDiskon: string;
  d2Bonus: string;
  d2Kuota: string;
  d2AturanKirim: string;
  d2KlaimCek: number[];
  d2Sudut1: string;
  d2Sudut2: string;
  d2Sudut3: string;
  d2Sudut4: string;
  // Dokumen 3 - Lembar Arah & Fokus 90 Hari
  d3Periode: string;
  d3Nilai: string;
  d3FokusUtama: string;
  d3Target3Th: string;
  d3TargetOmzet: string;
  d3TargetProfit: string;
  d3TargetOrder: string;
  d3Kenalkan: string;
  d3Yakinkan: string;
  d3Tuai: string;
  d3Keunggulan: string;
  d3SlaCs: string;
  d3Fokus1: string;
  d3Fokus2: string;
  d3Fokus3: string;
  d3Masalah1: string;
  d3Masalah2: string;
  d3Masalah3: string;
  // Dokumen 4 - Kartu Skor & Aturan Main
  d4HariRapat: string;
  d4JamRapat: string;
  d4BudgetUji: string;
  d4BatasCutLoss: string;
  d4KpiTarget: Record<string, string>;
  d4KpiAktual: Record<string, string>;
  d4KpiPemilik: Record<string, string>;
  // Marketing Plan
  mpPeriode: string;
  mpTujuan: string;
  mpBaseline: string;
  mpTarget: string;
  mpIcp: string;
  mpPain: string;
  mpObjection: string;
  mpUvp: string;
  mpTofu: string;
  mpMofu: string;
  mpBofu: string;
  mpPilar: string;
  mpKeyword1: string;
  mpKeyword2: string;
  mpKeyword3: string;
  mpKodeLead: string;
  mpPraTayang: number[];
  mpBudgetUji: string;
  mpBudgetScale: string;
  mpTglMulai: string;
  mpTglEvaluasi: string;
  mpKillRule: string;
  mpBerhasil: string;
  mpGagal: string;
  mpBerikutnya: string;
};

const STORAGE_KEY = "mos_kit_klien_v1";

const DEFAULT_STATE: KitState = {
  namaBisnis: "",
  tanggal: "",
  namaOwner: "",
  namaPendamping: "",
  d1Produk: "",
  d1ProdukSt: "",
  d1Masalah: "",
  d1MasalahSt: "",
  d1Pasar: "",
  d1PasarSt: "",
  d1Hasil: "",
  d1HasilSt: "",
  d1Bukti: "",
  d1BuktiSt: "",
  d1Tawaran: "",
  d1TawaranSt: "",
  d1Pesanan30: "",
  d1Repeat: "",
  d1HargaJual: "",
  d1Hpp: "",
  d1Kemasan: "",
  d1Ongkir: "",
  d1Komisi: "",
  d1Icp: "",
  d1BukanTarget: "",
  d1Kanal: "",
  d1Sosok: "",
  d1KontenYakin: "",
  d1Jalur: "",
  d1KapChat: "",
  d1KapOrder: "",
  d1TitikRawan: "",
  d1Kesimpulan1: "",
  d1Kesimpulan2: "",
  d1Keputusan: "",
  d2Segmen: "",
  d2Masalah: "",
  d2Janji: "",
  d2Utama: "",
  d2PintuMasuk: "",
  d2Ulang: "",
  d2Bukti: "",
  d2Keberatan: "",
  d2Pembeda: "",
  d2HargaReguler: "",
  d2MaksDiskon: "",
  d2Bonus: "",
  d2Kuota: "",
  d2AturanKirim: "",
  d2KlaimCek: [],
  d2Sudut1: "",
  d2Sudut2: "",
  d2Sudut3: "",
  d2Sudut4: "",
  d3Periode: "",
  d3Nilai: "",
  d3FokusUtama: "",
  d3Target3Th: "",
  d3TargetOmzet: "",
  d3TargetProfit: "",
  d3TargetOrder: "",
  d3Kenalkan: "",
  d3Yakinkan: "",
  d3Tuai: "",
  d3Keunggulan: "",
  d3SlaCs: "",
  d3Fokus1: "",
  d3Fokus2: "",
  d3Fokus3: "",
  d3Masalah1: "",
  d3Masalah2: "",
  d3Masalah3: "",
  d4HariRapat: "",
  d4JamRapat: "",
  d4BudgetUji: "",
  d4BatasCutLoss: "",
  d4KpiTarget: {},
  d4KpiAktual: {},
  d4KpiPemilik: {},
  mpPeriode: "",
  mpTujuan: "",
  mpBaseline: "",
  mpTarget: "",
  mpIcp: "",
  mpPain: "",
  mpObjection: "",
  mpUvp: "",
  mpTofu: "",
  mpMofu: "",
  mpBofu: "",
  mpPilar: "",
  mpKeyword1: "",
  mpKeyword2: "",
  mpKeyword3: "",
  mpKodeLead: "",
  mpPraTayang: [],
  mpBudgetUji: "",
  mpBudgetScale: "",
  mpTglMulai: "",
  mpTglEvaluasi: "",
  mpKillRule: "",
  mpBerhasil: "",
  mpGagal: "",
  mpBerikutnya: "",
};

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
      `RINGKASAN KIT KLIEN MAZARIN DIGITAL`,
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
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan.
    }
    tampilPesan("Semua isian telah dikosongkan.");
  }

  const slide = PITCH_SLIDES[slideIdx];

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

        <nav className="kit-tabs no-print" aria-label="Bagian kit klien">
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

        {tab === "dokumen" && (
          <div className="kit-stack">
            <div className="card kit-card">
              <h2>Identitas Sesi</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Nama Bisnis / Klien
                  <input
                    type="text"
                    placeholder="cth. Klinik / Toko / Brand"
                    value={state.namaBisnis}
                    onChange={(e) => ubah("namaBisnis", e.target.value)}
                  />
                </label>
                <label className="f">
                  Tanggal Pengisian
                  <input
                    type="date"
                    value={state.tanggal}
                    onChange={(e) => ubah("tanggal", e.target.value)}
                  />
                </label>
                <label className="f">
                  Pemilik Bisnis
                  <input
                    type="text"
                    placeholder="Nama pemilik"
                    value={state.namaOwner}
                    onChange={(e) => ubah("namaOwner", e.target.value)}
                  />
                </label>
                <label className="f">
                  Pendamping Mazarin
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
                    mana fakta dan mana dugaan yang masih harus diuji.
                  </p>

                  <div className="kit-field">
                    <label className="f">
                      1.1 Produk/jasa utama yang ingin dijual paling dulu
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
                    Pastikan margin kotor bernilai positif sebelum mengeluarkan
                    anggaran iklan.
                  </p>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Harga jual rata-rata (Rp)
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
                      <input
                        type="text"
                        placeholder="cth. 85 order"
                        value={state.d1Pesanan30}
                        onChange={(e) => ubah("d1Pesanan30", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Perkiraan pembelian ulang (repeat order)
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
                      <textarea
                        rows={2}
                        value={state.d1Icp}
                        onChange={(e) => ubah("d1Icp", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Yang bukan target saat ini
                      <textarea
                        rows={2}
                        value={state.d1BukanTarget}
                        onChange={(e) => ubah("d1BukanTarget", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Kanal utama tempat pembeli mencari
                      <input
                        type="text"
                        placeholder="IG, TikTok, FB, WA, Google"
                        value={state.d1Kanal}
                        onChange={(e) => ubah("d1Kanal", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Jalur penjualan utama
                      <input
                        type="text"
                        placeholder="WA CS, toko, marketplace, mitra"
                        value={state.d1Jalur}
                        onChange={(e) => ubah("d1Jalur", e.target.value)}
                      />
                    </label>
                    <label className="f">
                      Kapasitas harian chat (per hari)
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
                      <textarea rows={2} value={state.d2Segmen} onChange={(e) => ubah("d2Segmen", e.target.value)} />
                    </label>
                    <label className="f">
                      2. Masalah &amp; Keinginan Utama
                      <textarea rows={2} value={state.d2Masalah} onChange={(e) => ubah("d2Masalah", e.target.value)} />
                    </label>
                    <label className="f">
                      3. Janji / Hasil Realistis
                      <textarea rows={2} value={state.d2Janji} onChange={(e) => ubah("d2Janji", e.target.value)} />
                    </label>
                    <label className="f">
                      4. Paket Utama (Nilai Sehat)
                      <textarea rows={2} value={state.d2Utama} onChange={(e) => ubah("d2Utama", e.target.value)} />
                    </label>
                    <label className="f">
                      5. Produk Pintu Masuk / Penarik
                      <textarea rows={2} value={state.d2PintuMasuk} onChange={(e) => ubah("d2PintuMasuk", e.target.value)} />
                    </label>
                    <label className="f">
                      6. Jalur Pembelian Ulang
                      <textarea rows={2} value={state.d2Ulang} onChange={(e) => ubah("d2Ulang", e.target.value)} />
                    </label>
                    <label className="f">
                      7. Bukti &amp; Alasan Percaya
                      <textarea rows={2} value={state.d2Bukti} onChange={(e) => ubah("d2Bukti", e.target.value)} />
                    </label>
                    <label className="f">
                      8. Keberatan Utama Pembeli
                      <textarea rows={2} value={state.d2Keberatan} onChange={(e) => ubah("d2Keberatan", e.target.value)} />
                    </label>
                    <label className="f">
                      9. Pembeda Utama
                      <textarea rows={2} value={state.d2Pembeda} onChange={(e) => ubah("d2Pembeda", e.target.value)} />
                    </label>
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Pagar Harga, Promo &amp; Klaim Terlarang</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Harga reguler paket utama (Rp)
                      <input type="text" value={state.d2HargaReguler} onChange={(e) => ubah("d2HargaReguler", e.target.value)} />
                    </label>
                    <label className="f">
                      Batas maksimal diskon
                      <input type="text" placeholder="cth. 10% atau Rp 25.000" value={state.d2MaksDiskon} onChange={(e) => ubah("d2MaksDiskon", e.target.value)} />
                    </label>
                    <label className="f">
                      Bonus yang diizinkan
                      <input type="text" value={state.d2Bonus} onChange={(e) => ubah("d2Bonus", e.target.value)} />
                    </label>
                    <label className="f">
                      Kuota promo riil (sesuai kapasitas)
                      <input type="text" placeholder="cth. 15 slot/hari" value={state.d2Kuota} onChange={(e) => ubah("d2Kuota", e.target.value)} />
                    </label>
                  </div>
                  <div className="kit-check-list kit-mt">
                    <div className="judul-kartu">Checklist Larangan Promosi</div>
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
                      <input type="text" placeholder="cth. Kuartal 1 2027" value={state.d3Periode} onChange={(e) => ubah("d3Periode", e.target.value)} />
                    </label>
                    <label className="f">
                      Fokus Utama Bisnis
                      <input type="text" value={state.d3FokusUtama} onChange={(e) => ubah("d3FokusUtama", e.target.value)} />
                    </label>
                    <label className="f">
                      Target 1 Tahun — Omzet
                      <input type="text" value={state.d3TargetOmzet} onChange={(e) => ubah("d3TargetOmzet", e.target.value)} />
                    </label>
                    <label className="f">
                      Target 1 Tahun — Profit / Margin
                      <input type="text" value={state.d3TargetProfit} onChange={(e) => ubah("d3TargetProfit", e.target.value)} />
                    </label>
                    <label className="f">
                      Target Pesanan per Bulan
                      <input type="text" value={state.d3TargetOrder} onChange={(e) => ubah("d3TargetOrder", e.target.value)} />
                    </label>
                    <label className="f">
                      Target Kecepatan Balas CS (menit)
                      <input type="text" placeholder="cth. < 10 menit" value={state.d3SlaCs} onChange={(e) => ubah("d3SlaCs", e.target.value)} />
                    </label>
                  </div>
                  <label className="f kit-mt">
                    Nilai Inti Bisnis (3–5 hal)
                    <textarea rows={2} value={state.d3Nilai} onChange={(e) => ubah("d3Nilai", e.target.value)} />
                  </label>
                </div>

                <div className="card kit-card">
                  <h2>Strategi Kenalkan → Yakinkan → Tuai</h2>
                  <div className="formgrid kit-mt">
                    <label className="f">
                      Kenalkan (isi kolam audiens)
                      <textarea rows={2} value={state.d3Kenalkan} onChange={(e) => ubah("d3Kenalkan", e.target.value)} />
                    </label>
                    <label className="f">
                      Yakinkan (bukti &amp; promo)
                      <textarea rows={2} value={state.d3Yakinkan} onChange={(e) => ubah("d3Yakinkan", e.target.value)} />
                    </label>
                    <label className="f">
                      Tuai (closing &amp; repeat order)
                      <textarea rows={2} value={state.d3Tuai} onChange={(e) => ubah("d3Tuai", e.target.value)} />
                    </label>
                  </div>
                </div>

                <div className="card kit-card">
                  <h2>Fokus 90 Hari &amp; Daftar Masalah Awal</h2>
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
                      <input type="text" placeholder="cth. Rp 40.000/hari" value={state.d4BudgetUji} onChange={(e) => ubah("d4BudgetUji", e.target.value)} />
                    </label>
                    <label className="f">
                      Batas berhenti / revisi iklan
                      <input type="text" placeholder="cth. biaya chat > Rp 15.000 selama 3 hari" value={state.d4BatasCutLoss} onChange={(e) => ubah("d4BatasCutLoss", e.target.value)} />
                    </label>
                    <label className="f">
                      Hari Rapat Mingguan
                      <input type="text" placeholder="cth. Selasa" value={state.d4HariRapat} onChange={(e) => ubah("d4HariRapat", e.target.value)} />
                    </label>
                    <label className="f">
                      Jam Rapat (WIB)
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
                    Isi target, realisasi, dan pemilik angka untuk tiap baris yang
                    dipakai. Kosongkan yang belum relevan.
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
                  <input type="text" value={state.mpPeriode} onChange={(e) => ubah("mpPeriode", e.target.value)} />
                </label>
                <label className="f">
                  1. Tujuan Utama (North Star Metric)
                  <input type="text" value={state.mpTujuan} onChange={(e) => ubah("mpTujuan", e.target.value)} />
                </label>
                <label className="f">
                  Garis Dasar Saat Ini (Baseline)
                  <input type="text" value={state.mpBaseline} onChange={(e) => ubah("mpBaseline", e.target.value)} />
                </label>
                <label className="f">
                  Target dengan Syarat (SMART Target)
                  <input type="text" value={state.mpTarget} onChange={(e) => ubah("mpTarget", e.target.value)} />
                </label>
                <label className="f">
                  2. Pembeli Utama (ICP)
                  <textarea rows={2} value={state.mpIcp} onChange={(e) => ubah("mpIcp", e.target.value)} />
                </label>
                <label className="f">
                  Masalah Nyata (Pain Points / JTBD)
                  <textarea rows={2} value={state.mpPain} onChange={(e) => ubah("mpPain", e.target.value)} />
                </label>
                <label className="f">
                  Keberatan Utama (Objections)
                  <textarea rows={2} value={state.mpObjection} onChange={(e) => ubah("mpObjection", e.target.value)} />
                </label>
                <label className="f">
                  3. Nilai Unik (UVP &amp; Offer Architecture)
                  <textarea rows={2} value={state.mpUvp} onChange={(e) => ubah("mpUvp", e.target.value)} />
                </label>
              </div>
            </div>

            <div className="card kit-card">
              <h2>4. Full-Funnel (TOFU / MOFU / BOFU) &amp; 5. Konten</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Kenalkan (TOFU — Awareness)
                  <textarea rows={2} value={state.mpTofu} onChange={(e) => ubah("mpTofu", e.target.value)} />
                </label>
                <label className="f">
                  Yakinkan (MOFU — Consideration)
                  <textarea rows={2} value={state.mpMofu} onChange={(e) => ubah("mpMofu", e.target.value)} />
                </label>
                <label className="f">
                  Tuai (BOFU — Conversion &amp; Retention)
                  <textarea rows={2} value={state.mpBofu} onChange={(e) => ubah("mpBofu", e.target.value)} />
                </label>
                <label className="f">
                  Pilar &amp; Sudut Konten (Content Pillars)
                  <textarea rows={2} value={state.mpPilar} onChange={(e) => ubah("mpPilar", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 1: Pemicu DM (Trigger)
                  <input type="text" value={state.mpKeyword1} onChange={(e) => ubah("mpKeyword1", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 2: Pencarian Sosial (Social SEO)
                  <input type="text" value={state.mpKeyword2} onChange={(e) => ubah("mpKeyword2", e.target.value)} />
                </label>
                <label className="f">
                  Keyword 3: Pemantauan Permintaan
                  <input type="text" value={state.mpKeyword3} onChange={(e) => ubah("mpKeyword3", e.target.value)} />
                </label>
              </div>
            </div>

            <div className="card kit-card">
              <h2>6. Pelacakan, 7. Anggaran &amp; 8. Evaluasi</h2>
              <div className="formgrid kit-mt">
                <label className="f">
                  Kode Sumber / UTM (Lead Code)
                  <input type="text" value={state.mpKodeLead} onChange={(e) => ubah("mpKodeLead", e.target.value)} />
                </label>
                <label className="f">
                  Anggaran Uji (Test Budget)
                  <input type="text" value={state.mpBudgetUji} onChange={(e) => ubah("mpBudgetUji", e.target.value)} />
                </label>
                <label className="f">
                  Rencana Scale (Scale Budget)
                  <input type="text" value={state.mpBudgetScale} onChange={(e) => ubah("mpBudgetScale", e.target.value)} />
                </label>
                <label className="f">
                  Kriteria Berhenti (Kill Rules / Stop-Loss)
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
                  <textarea rows={2} value={state.mpBerhasil} onChange={(e) => ubah("mpBerhasil", e.target.value)} />
                </label>
                <label className="f">
                  Yang Gagal (What Didn&apos;t Work)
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
                  Jangan mengaktifkan iklan sebelum hitungan untung per pesanan dan
                  kapasitas operasional disetujui pemilik bisnis.
                </li>
                <li>
                  Setelah fondasi beres, tuangkan rencana kampanye ke tab{" "}
                  <strong>Marketing Plan (ID/EN)</strong>.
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
      </main>
    </div>
  );
}
