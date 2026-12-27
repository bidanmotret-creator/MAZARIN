"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FrameworkOnePageDiagram,
  FunnelMomentumChart,
  JikaMakaLab,
  MatrixScatterChart,
  PillarBarChart,
  ReadinessGauge,
} from "@/components/FrameworkVisuals";
import {
  INITIAL_MATRIX_IDEAS,
  KLIEN_NYATA,
  MENTOR_TOUR_STEPS,
  PERBAIKAN_CORETAN,
  POSISI_MAZARIN_TIERS,
  ROLE_SPECS,
  type CampaignRole,
  type FunnelStage,
  type MatrixIdea,
  type PosisiMazarin,
} from "@/lib/frameworkData";

type MainTab = "flowchart" | "klien" | "matriks" | "role" | "diagnosa";
type MomentumMode = "ISI_KOLAM" | "PANEN";
type QuadrantKey = "QUICK_WIN" | "BIG_BET" | "FILL_IN" | "MONEY_PIT";

const CHECK_KEY = "mos_framework_checks_v1";
const IDEAS_KEY = "mos_framework_ideas_v1";

function getQuadrant(effort: number, value: number): QuadrantKey {
  const highValue = value >= 4;
  const lowEffort = effort <= 2;
  if (highValue && lowEffort) return "QUICK_WIN";
  if (highValue && !lowEffort) return "BIG_BET";
  if (!highValue && lowEffort) return "FILL_IN";
  return "MONEY_PIT";
}

function quadrantLabel(q: QuadrantKey): { nama: string; aksi: string; cls: string } {
  if (q === "QUICK_WIN")
    return { nama: "1. Quick Wins", aksi: "Low Cost · High Value — JALANKAN DULU", cls: "q-win" };
  if (q === "BIG_BET")
    return { nama: "2. Big Bets", aksi: "High Cost · High Value — JADWALKAN BERTAHAP", cls: "q-bet" };
  if (q === "FILL_IN")
    return { nama: "3. Fill-Ins", aksi: "Low Cost · Low Value — OPSIONAL / TAMBALAN", cls: "q-fill" };
  return { nama: "4. Money Pits", aksi: "High Cost · Low Value — HINDARI / MATIKAN", cls: "q-pit" };
}

function bisnisQueryDariKode(kode: string): string {
  if (kode === "ASY") return "ASIYAH";
  if (kode === "BFK") return "BENTO";
  if (kode === "ELF") return "ELFATIH";
  if (kode === "BM") return "STUDIO";
  return "MAZARIN";
}

function posisiBadgeClass(p: PosisiMazarin): string {
  if (p === "ARSITEK_MANAGER") return "fw-badge navy";
  if (p === "SUPERVISOR_MENTOR") return "fw-badge amber";
  return "fw-badge emerald";
}

export default function FrameworkClient() {
  const [tab, setTab] = useState<MainTab>("flowchart");
  const [bukaMentor, setBukaMentor] = useState(true);
  const [tourIdx, setTourIdx] = useState(0);
  const [aktifNode, setAktifNode] = useState<number>(1);
  const [klienKode, setKlienKode] = useState<string>(KLIEN_NYATA[0].kode);
  const [momentum, setMomentum] = useState<MomentumMode>("ISI_KOLAM");
  const [filterStage, setFilterStage] = useState<FunnelStage | "ALL">("ALL");
  const [filterPeran, setFilterPeran] = useState<CampaignRole | "ALL">("ALL");
  const [filterPosisi, setFilterPosisi] = useState<PosisiMazarin | "ALL">("ALL");
  const [tampilCoretan, setTampilCoretan] = useState(false);

  // Interaktif: checklist per role & ide matriks custom
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [customIdeas, setCustomIdeas] = useState<MatrixIdea[]>([]);
  const [siap, setSiap] = useState(false);

  // Form tambah ide matriks
  const [ideJudul, setIdeJudul] = useState("");
  const [ideStage, setIdeStage] = useState<FunnelStage>("TOFU");
  const [idePeran, setIdePeran] = useState<CampaignRole>("TRAFFIC");
  const [ideEffort, setIdeEffort] = useState(2);
  const [ideValue, setIdeValue] = useState(5);
  const [ideFormat, setIdeFormat] = useState("");
  const [ideCatatan, setIdeCatatan] = useState("");

  useEffect(() => {
    try {
      const c = window.localStorage.getItem(CHECK_KEY);
      if (c) setChecks(JSON.parse(c) as Record<string, boolean>);
      const m = window.localStorage.getItem(IDEAS_KEY);
      if (m) setCustomIdeas(JSON.parse(m) as MatrixIdea[]);
    } catch {
      // Abaikan bila localStorage tidak tersedia.
    } finally {
      setSiap(true);
    }
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(CHECK_KEY, JSON.stringify(checks));
    } catch {
      // Abaikan.
    }
  }, [checks, siap]);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(IDEAS_KEY, JSON.stringify(customIdeas));
    } catch {
      // Abaikan.
    }
  }, [customIdeas, siap]);

  const klien = useMemo(
    () => KLIEN_NYATA.find((k) => k.kode === klienKode) ?? KLIEN_NYATA[0],
    [klienKode]
  );

  const semuaIde = useMemo(
    () => [...customIdeas, ...INITIAL_MATRIX_IDEAS],
    [customIdeas]
  );

  const ideTersaring = useMemo(() => {
    return semuaIde.filter((item) => {
      if (filterStage !== "ALL" && item.stage !== filterStage) return false;
      if (filterPeran !== "ALL" && item.peran !== filterPeran) return false;
      return true;
    });
  }, [semuaIde, filterStage, filterPeran]);

  const idePerKuadran = useMemo(() => {
    const map: Record<QuadrantKey, MatrixIdea[]> = {
      QUICK_WIN: [],
      BIG_BET: [],
      FILL_IN: [],
      MONEY_PIT: [],
    };
    for (const item of ideTersaring) {
      map[getQuadrant(item.effort, item.value)].push(item);
    }
    return map;
  }, [ideTersaring]);

  const totalChecklist = useMemo(
    () => ROLE_SPECS.reduce((acc, r) => acc + r.checklist.length, 0),
    []
  );
  const selesaiChecklist = useMemo(
    () => Object.values(checks).filter(Boolean).length,
    [checks]
  );
  const persenChecklist = totalChecklist
    ? Math.round((selesaiChecklist / totalChecklist) * 100)
    : 0;

  const roleTersaring = useMemo(() => {
    if (filterPosisi === "ALL") return ROLE_SPECS;
    return ROLE_SPECS.filter((r) => r.posisiMazarin === filterPosisi);
  }, [filterPosisi]);

  const pilarStats = useMemo(() => {
    const order: { pilar: (typeof ROLE_SPECS)[number]["pilar"]; color: string }[] = [
      { pilar: "Pengendali Utama", color: "#0F2A3D" },
      { pilar: "Marketing", color: "#1D9E75" },
      { pilar: "Sales", color: "#D97706" },
      { pilar: "AI & IT", color: "#7C3AED" },
      { pilar: "Product Development", color: "#0E7490" },
    ];
    return order.map((o) => {
      const roles = ROLE_SPECS.filter((r) => r.pilar === o.pilar);
      const total = roles.reduce((a, r) => a + r.checklist.length, 0);
      const done = roles.reduce(
        (a, r) => a + r.checklist.filter((_, idx) => checks[`${r.id}-${idx}`]).length,
        0
      );
      return {
        pilar: o.pilar,
        done,
        total,
        pct: total ? Math.round((done / total) * 100) : 0,
        color: o.color,
      };
    });
  }, [checks]);

  function toggleCheck(key: string) {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function tambahIde(e: React.FormEvent) {
    e.preventDefault();
    if (!ideJudul.trim()) return;
    const baru: MatrixIdea = {
      id: `custom-${Date.now()}`,
      judul: ideJudul.trim(),
      stage: ideStage,
      peran: idePeran,
      effort: ideEffort,
      value: ideValue,
      format: ideFormat.trim() || "Campaign Kustom",
      catatan: ideCatatan.trim() || "Ditambahkan dari sesi diskusi.",
    };
    setCustomIdeas((prev) => [baru, ...prev]);
    setIdeJudul("");
    setIdeFormat("");
    setIdeCatatan("");
  }

  function hapusIde(id: string) {
    setCustomIdeas((prev) => prev.filter((x) => x.id !== id));
  }

  function bukaBagian(targetTab: MainTab, targetId?: string) {
    setTab(targetTab);
    if (!targetId) return;
    window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  }

  const tour = MENTOR_TOUR_STEPS[tourIdx];
  const previewQ = quadrantLabel(getQuadrant(ideEffort, ideValue));

  const FLOW_NODES = [
    {
      no: 1,
      kode: "LAPIS 1 · WHO / WHERE / WHEN",
      judul: "AUDIENCE & MOMENTUM",
      warna: "teal",
      isi: "WHO (pembeli utama) · WHERE (tempat audiens berkumpul & berada — online/offline) · WHEN (momentum 2 dimensi: kalender/event + kondisi ideal pelanggan di CRM seperti HPL, Newborn 4–15 hr, fase umur layanan, anak ≥ 1 th).",
      tujuanTab: "klien" as MainTab,
      tujuanLabel: "Lihat Contoh Audience Klien",
    },
    {
      no: 2,
      kode: "LAPIS 2 · OFFER & POSITIONING",
      judul: "PRODUCT + BAGI → DARIPADA → MENDINGAN",
      warna: "amber",
      isi: "Benefit · Fitur · Value · Price yang diterjemahkan ke rumus tajam: BAGI [siapa], DARIPADA [masalah lama], MENDINGAN [solusi kita].",
      tujuanTab: "klien" as MainTab,
      tujuanLabel: "Lihat Rumus 4 Klien Aktif",
    },
    {
      no: 3,
      kode: "LAPIS 3 · WHAT",
      judul: "CAMPAIGN (TRAFFIC / PROFIT × 4 KUADRAN)",
      warna: "navy",
      isi: "TOFU · MOFU · BOFU · Repeat dipetakan ke Effort/Cost vs Value agar selalu eksekusi Quick Wins dulu dan buang Money Pits.",
      tujuanTab: "matriks" as MainTab,
      tujuanLabel: "Buka Matriks Interaktif",
    },
    {
      no: 4,
      kode: "LAPIS 4 · WHICH",
      judul: "CUSTOMER JOURNEY (LEADS → CUST)",
      warna: "purple",
      isi: "LEADS: Cold → Warm → Hot · masuk CUST: New Order → Repeat → Recommended (rujukan berbiaya iklan Rp 0).",
      tujuanTab: "klien" as MainTab,
      tujuanLabel: "Cek Journey Tiap Klien",
    },
    {
      no: 5,
      kode: "LAPIS 5 · HOW",
      judul: "PETA PERAN (4 PILAR) → KARTU SKOR",
      warna: "emerald",
      isi: "Marketing (Ads & Content) · Sales (CS, CRM, Data) · AI & IT (Automation, Builder, Tracking) · Product Dev — dikawal 3 Posisi Mazarin.",
      tujuanTab: "role" as MainTab,
      tujuanLabel: "Buka Checklist & Kartu Skor",
    },
  ];

  const nodeDipilih = FLOW_NODES.find((n) => n.no === aktifNode) ?? FLOW_NODES[0];

  return (
    <div className="fw-wrap">
      <section className="hero fw-hero">
        <div className="fw-hero-flex">
          <div>
            <div className="kicker">Internal Mazarin · Formula Winning Marketing 5W+1H</div>
            <h1>Master Framework Marketing &amp; Sistem Eksekusi Mazarin</h1>
            <p className="muted">
              Dari coretan tangan menjadi sistem kerja utuh: <strong>Audience &amp; Momentum</strong> →{" "}
              <strong>Product (Bagi–Daripada–Mendingan)</strong> →{" "}
              <strong>Campaign 4 Kuadran (Traffic/Profit)</strong> →{" "}
              <strong>Customer Journey</strong> →{" "}
              <strong>Peta Peran, 3 Posisi Mazarin &amp; Kartu Skor</strong>.
            </p>
            <div className="kit-hero-actions no-print">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setBukaMentor((v) => !v);
                  if (!bukaMentor) setTourIdx(0);
                }}
              >
                {bukaMentor ? "Sembunyikan Tur Mentor" : "Buka Tur Mentor Mazarin (8 Langkah)"}
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => bukaBagian("diagnosa", "fw-sec-diagnosa")}
              >
                Tes Diagnosa Jika → Maka
              </button>
              <a
                className="btn ghost"
                href="/api/dokumen-internal/flowchart-framework-1lembar.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Diagram 1 Lembar ↗
              </a>
              <Link className="btn fw-theory-hero-btn" href="/pustaka-teori?mode=galeri">
                📚 Bukti Ilmiah (33 Hukum &amp; 15 Grafik) →
              </Link>
              <button
                type="button"
                className="btn ghost"
                onClick={() => window.print()}
              >
                Cetak / PDF
              </button>
            </div>
          </div>
          <ReadinessGauge
            score={persenChecklist}
            done={selesaiChecklist}
            total={totalChecklist}
          />
        </div>
      </section>

      {bukaMentor && (
        <section className="card fw-mentor-box no-print" aria-label="Tur Mentor Mazarin">
          <div className="fw-mentor-top">
            <div className="fw-mentor-avatar" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
                <circle cx="24" cy="24" r="23" fill="#0F2A3D" stroke="#1D9E75" strokeWidth="2" />
                <circle cx="24" cy="18" r="7" fill="#F1EFE8" />
                <path d="M11 39c2.5-7 7.5-10 13-10s10.5 3 13 10" fill="#1D9E75" />
                <path d="M18 11l6-3 6 3" stroke="#F2A33A" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div className="kit-step-kicker">
                Mentor Mazarin · Langkah {tour.no} / {MENTOR_TOUR_STEPS.length}
              </div>
              <h2>{tour.judul}</h2>
            </div>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setBukaMentor(false)}
            >
              Tutup
            </button>
          </div>
          <p className="fw-mentor-quote">&ldquo;{tour.pesanMentor}&rdquo;</p>
          <div className="fw-mentor-aksi">
            <strong>Saran aksi:</strong> {tour.aksi}
          </div>
          <div className="kit-tour-dots" aria-hidden="true">
            {MENTOR_TOUR_STEPS.map((s, i) => (
              <i key={s.no} className={i <= tourIdx ? "on" : ""} />
            ))}
          </div>
          <div className="kit-tour-nav">
            <button
              type="button"
              className="btn ghost"
              disabled={tourIdx === 0}
              onClick={() => {
                const next = Math.max(0, tourIdx - 1);
                setTourIdx(next);
                setTab(MENTOR_TOUR_STEPS[next].targetTab);
              }}
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => bukaBagian(tour.targetTab, tour.targetId)}
            >
              {tour.tombolLabel}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (tourIdx < MENTOR_TOUR_STEPS.length - 1) {
                  const next = tourIdx + 1;
                  setTourIdx(next);
                  setTab(MENTOR_TOUR_STEPS[next].targetTab);
                } else {
                  setBukaMentor(false);
                }
              }}
            >
              {tourIdx < MENTOR_TOUR_STEPS.length - 1 ? "Lanjut →" : "Selesai Tur"}
            </button>
          </div>
        </section>
      )}

      <nav className="kit-tabs no-print fw-mt" aria-label="Menu framework">
        <button
          type="button"
          className={tab === "flowchart" ? "on" : ""}
          onClick={() => setTab("flowchart")}
        >
          1. Flowchart &amp; 3 Posisi
        </button>
        <button
          type="button"
          className={tab === "klien" ? "on" : ""}
          onClick={() => setTab("klien")}
        >
          2. Contoh 4 Klien Asli
        </button>
        <button
          type="button"
          className={tab === "matriks" ? "on" : ""}
          onClick={() => setTab("matriks")}
        >
          3. Matriks Campaign 2×2
        </button>
        <button
          type="button"
          className={tab === "role" ? "on" : ""}
          onClick={() => setTab("role")}
        >
          4. Role, Checklist &amp; Kartu Skor ({persenChecklist}%)
        </button>
        <button
          type="button"
          className={tab === "diagnosa" ? "on" : ""}
          onClick={() => setTab("diagnosa")}
        >
          5. Diagnosa Jika → Maka
        </button>
      </nav>

      {/* ==================== TAB 1: FLOWCHART & 3 POSISI ==================== */}
      {tab === "flowchart" && (
        <div className="kit-stack">
          <FrameworkOnePageDiagram onJump={bukaBagian} />

          <section id="fw-sec-flowchart" className="card kit-card fw-scroll-target">
            <div className="kit-step-kicker">Rincian Interaktif Per Lapis (Klik Tiap Lapis)</div>
            <h2>Bedah 5 Lapis Formula Winning Marketing Mazarin</h2>
            <p className="muted kit-desc">
              Urutan telah dirapikan dari hulu ke hilir agar tidak langsung melompat ke teknis iklan sebelum audiens dan penawaran tajam.
            </p>

            <div className="fw-flow">
              {FLOW_NODES.map((n, idx) => (
                <div key={n.no} className="fw-flow-step">
                  <button
                    type="button"
                    className={`fw-node ${n.warna} ${aktifNode === n.no ? "active" : ""}`}
                    onClick={() => setAktifNode(n.no)}
                  >
                    <span className="fw-node-code">{n.kode}</span>
                    <strong>{n.judul}</strong>
                    <span className="fw-node-desc">{n.isi}</span>
                  </button>
                  {idx < FLOW_NODES.length - 1 && (
                    <div className="fw-arrow" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 4v14m0 0l-5-5m5 5l5-5" stroke="#1D9E75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className={`fw-node-detail ${nodeDipilih.warna}`}>
              <div>
                <div className="kit-step-kicker">Fokus Dipilih · {nodeDipilih.kode}</div>
                <strong>{nodeDipilih.judul}</strong>
                <p className="kit-desc">{nodeDipilih.isi}</p>
              </div>
              <button
                type="button"
                className="btn"
                onClick={() =>
                  bukaBagian(
                    nodeDipilih.tujuanTab,
                    nodeDipilih.tujuanTab === "klien"
                      ? "fw-sec-bdm"
                      : nodeDipilih.tujuanTab === "matriks"
                      ? "fw-sec-kuadran"
                      : "fw-sec-role"
                  )
                }
              >
                {nodeDipilih.tujuanLabel} →
              </button>
            </div>
          </section>

          <section id="fw-sec-posisi" className="card kit-card fw-scroll-target">
            <div className="kit-step-kicker">Positioning Mahal &amp; Valuable</div>
            <h2>3 Tingkat Posisi Mazarin (Tidak Jadi Admin Serabutan)</h2>
            <p className="muted kit-desc">
              Mazarin memimpin sistem, mengawasi &amp; melatih tim klien, dan <strong>hanya</strong> turun sebagai eksekutor di titik berdaya ungkit tinggi.
            </p>

            <div className="fw-tier-grid fw-mt">
              {POSISI_MAZARIN_TIERS.map((tier) => (
                <div key={tier.id} className={`fw-tier-card ${tier.warna}`}>
                  <div className="fw-tier-code">{tier.kode}</div>
                  <h3>{tier.judul}</h3>
                  <div className="fw-tier-sub">{tier.peranLabel}</div>
                  <p className="fw-tier-fokus">{tier.fokus}</p>
                  <ul className="fw-list">
                    {tier.ruangLingkup.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="fw-tier-not">
                    <strong>Bukan tugas kita:</strong> {tier.bukanTugasKami}
                  </div>
                  <div className="fw-tier-val">
                    <strong>Nilai jual mahal:</strong> {tier.alasanBernilaiTinggi}
                  </div>
                </div>
              ))}
            </div>

            <div className="fw-theory-bar no-print">
              <span>📚 <strong>Landasan Industri &amp; Model Bisnis:</strong> Lihat bagaimana 3 Posisi ini diterjemahkan menjadi 4 Lapis Harga &amp; Struktur Tim AI-Native Pod.</span>
              <Link className="fw-theory-link purple" href="/pustaka-teori?mode=agency">
                🏢 Buka Blueprint AI Agency →
              </Link>
            </div>
          </section>

          <section className="card kit-card">
            <div className="fw-row-head">
              <div>
                <div className="kit-step-kicker">Audit &amp; Penyempurnaan</div>
                <h2>4 Perbaikan dari Coretan Asli</h2>
              </div>
              <button
                type="button"
                className="btn ghost no-print"
                onClick={() => setTampilCoretan((v) => !v)}
              >
                {tampilCoretan ? "Tutup Gambar Asli" : "Lihat Coretan & Referensi Asli"}
              </button>
            </div>

            <div className="fw-fix-list fw-mt">
              {PERBAIKAN_CORETAN.map((p) => (
                <div key={p.no} className="fw-fix-card">
                  <div className="fw-fix-num">#{p.no}</div>
                  <div>
                    <p className="fw-fix-line">
                      <span className="chip bad">Temuan</span> {p.temuan}
                    </p>
                    <p className="fw-fix-line">
                      <span className="chip ok">Perbaikan</span> {p.perbaikan}
                    </p>
                    <p className="muted fw-fix-dampak">Dampak: {p.dampak}</p>
                  </div>
                </div>
              ))}
            </div>

            {tampilCoretan && (
              <div className="fw-gallery fw-mt">
                <figure className="fw-figure">
                  <img
                    src="/api/dokumen-internal/coretan-framework-master.jpeg"
                    alt="Coretan asli Master Framework Mazarin"
                  />
                  <figcaption>Coretan tangan asli 5W+1H Anda (23 Des 2026) yang menjadi sumber utama framework ini.</figcaption>
                </figure>
                <figure className="fw-figure">
                  <img
                    src="/api/dokumen-internal/ref-tofu-mofu-bofu.jpeg"
                    alt="Referensi TOFU MOFU BOFU berbasis momentum"
                  />
                  <figcaption>Referensi momentum Isi Kolam vs Panen (TOFU–MOFU–BOFU).</figcaption>
                </figure>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== TAB 2: CONTOH 4 KLIEN ASLI ==================== */}
      {tab === "klien" && (
        <div className="kit-stack">
          <section className="card kit-card">
            <div className="kit-step-kicker">Data Nyata Klien Mazarin (Internal · Tanpa Data Pribadi &amp; Tanpa Harga Downsell)</div>
            <h2>Pilih Klien Aktif untuk Melihat Penerapan Framework</h2>
            <div className="fw-client-pills fw-mt no-print">
              {KLIEN_NYATA.map((k) => (
                <button
                  key={k.kode}
                  type="button"
                  className={`fw-client-btn ${k.warna} ${klienKode === k.kode ? "on" : ""}`}
                  onClick={() => setKlienKode(k.kode)}
                >
                  <strong>{k.nama}</strong>
                  <span>{k.sektor}</span>
                </button>
              ))}
            </div>
          </section>

          <section id="fw-sec-bdm" className={`card kit-card fw-scroll-target fw-client-header ${klien.warna}`}>
            <div className="fw-row-head">
              <div>
                <div className="kit-step-kicker">Klien {klien.kode} · {klien.kota}</div>
                <h2>{klien.nama}</h2>
                <p className="muted kit-desc">{klien.sektor}</p>
              </div>
              <span className="chip ok">Data Konfigurasi Aktif</span>
            </div>

            <div className="fw-bdm-box fw-mt">
              <div className="kit-step-kicker">Rumus Positioning: BAGI → DARIPADA → MENDINGAN</div>
              <p><strong>BAGI</strong> {klien.posisiPesan.bagi},</p>
              <p><strong>DARIPADA</strong> {klien.posisiPesan.daripada},</p>
              <p><strong>MENDINGAN</strong> {klien.posisiPesan.mendingan}.</p>
            </div>

            <div className="banner rule fw-mt">
              <strong>Pagar Aturan Khusus {klien.kode}:</strong> {klien.pagarKhusus}
            </div>

            <div className="fw-theory-bar no-print">
              <span>📚 <strong>Bukti Ilmiah Pesan &amp; Kisah:</strong> Perkuat rumus ini dengan hukum copywriting &amp; studi kasus khusus {klien.nama}.</span>
              <div className="fw-theory-links">
                <Link className="fw-theory-link purple" href="/pustaka-teori?pilar=KONTEN_ADS">
                  ✍️ 5 Hukum Copywriting &amp; Video Hook →
                </Link>
                <Link
                  className="fw-theory-link teal"
                  href={`/pustaka-teori?bisnis=${bisnisQueryDariKode(klien.kode)}`}
                >
                  📖 Kisah Teori {klien.nama} →
                </Link>
              </div>
            </div>
          </section>

          <div className="fw-two-col">
            <section className="card kit-card fw-accent teal">
              <div className="kit-step-kicker">Lapis 1 · Audience (3W)</div>
              <h2>WHO · WHERE · WHEN</h2>
              <div className="fw-kv">
                <div><strong>WHO:</strong> {klien.audience.who}</div>
                <div><strong>WHERE (Ruang Online — tempat audiens aktif):</strong> {klien.audience.whereChannel}</div>
                <div><strong>WHERE (Ruang Offline — tempat audiens berkumpul):</strong> {klien.audience.whereLocation}</div>
                <div><strong>WHEN (Momentum):</strong> {klien.audience.whenMomentum}</div>
              </div>
            </section>

            <section className="card kit-card fw-accent amber">
              <div className="kit-step-kicker">Lapis 2 · Product (4 Unsur)</div>
              <h2>Benefit · Fitur · Value · Price</h2>
              <div className="fw-kv">
                <div><strong>Benefit:</strong> {klien.product.benefit}</div>
                <div><strong>Fitur:</strong> {klien.product.fitur}</div>
                <div><strong>Value:</strong> {klien.product.value}</div>
                <div><strong>Price:</strong> {klien.product.price}</div>
              </div>
            </section>
          </div>

          <section className="card kit-card fw-accent navy">
            <div className="kit-step-kicker">Lapis 3 · Peta Campaign (Traffic vs Profit)</div>
            <h2>TOFU → MOFU → BOFU → REPEAT ({klien.nama})</h2>
            <div className="fw-camp-grid fw-mt">
              {klien.campaignMap.map((c) => (
                <div key={c.stage} className="fw-camp-item">
                  <div className="fw-camp-top">
                    <span className="fw-stage-pill">{c.stage}</span>
                    <span className={`chip ${c.peran === "PROFIT" ? "ok" : "warn"}`}>
                      {c.peran}
                    </span>
                    <span className="chip na">{c.kuadran}</span>
                  </div>
                  <p className="fw-camp-aksi">{c.aksi}</p>
                  <small className="kit-help">Pemicu / Pelacakan: {c.pemicu}</small>
                </div>
              ))}
            </div>
          </section>

          <section id="fw-sec-journey" className="card kit-card fw-scroll-target fw-accent purple">
            <div className="fw-row-head">
              <div>
                <div className="kit-step-kicker">Lapis 4 · WHICH (Customer Journey)</div>
                <h2>Perjalanan LEADS (Cold → Warm → Hot) ke CUST (New → Repeat → Recommended)</h2>
              </div>
              <Link className="fw-theory-link emerald no-print" href="/pustaka-teori?pilar=STRATEGI_LAIN">
                🧭 7 Strategi Non-Ads, CS &amp; Referral →
              </Link>
            </div>
            <div className="fw-journey-grid fw-mt">
              <div className="fw-j-step leads">
                <span className="fw-j-tag">LEADS · COLD</span>
                <p>{klien.journey.cold}</p>
              </div>
              <div className="fw-j-step leads">
                <span className="fw-j-tag">LEADS · WARM</span>
                <p>{klien.journey.warm}</p>
              </div>
              <div className="fw-j-step leads">
                <span className="fw-j-tag">LEADS · HOT</span>
                <p>{klien.journey.hot}</p>
              </div>
              <div className="fw-j-step cust">
                <span className="fw-j-tag">CUST · NEW ORDER</span>
                <p>{klien.journey.newOrder}</p>
              </div>
              <div className="fw-j-step cust">
                <span className="fw-j-tag">CUST · REPEAT</span>
                <p>{klien.journey.repeat}</p>
              </div>
              <div className="fw-j-step cust">
                <span className="fw-j-tag">CUST · RECOMMENDED</span>
                <p>{klien.journey.recommended}</p>
              </div>
            </div>
          </section>

          {klien.gambarAsli && klien.gambarAsli.length > 0 && (
            <section className="card kit-card">
              <div className="kit-step-kicker">Visual Lapangan Asli</div>
              <h2>Tangkapan Layar Publik {klien.nama}</h2>
              <div className="fw-gallery fw-mt">
                {klien.gambarAsli.map((g) => (
                  <figure key={g.src} className="fw-figure">
                    <img src={g.src} alt={g.caption} loading="lazy" />
                    <figcaption>{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ==================== TAB 3: MATRIKS CAMPAIGN 2x2 ==================== */}
      {tab === "matriks" && (
        <div className="kit-stack">
          <section id="fw-sec-momentum" className="card kit-card fw-scroll-target">
            <div className="kit-step-kicker">Saklar Momentum 2 Dimensi · Kalender Event + Kondisi Ideal Pelanggan Tervalidasi (CRM)</div>
            <h2>Pilih Fase Momentum Saat Ini</h2>
            <p className="muted kit-desc" style={{ marginTop: 4 }}>
              Fase momentum ditentukan dari <strong>dua sinyal</strong>: (1) <strong>Kalender &amp; Event</strong> (gajian, libur, musim belanja), dan (2) <strong>Kondisi Ideal / Fase Hidup Pelanggan di CRM</strong> — sehingga CS &amp; iklan memprioritaskan prospek yang jendela kebutuhannya paling dekat.
            </p>
            <div className="fw-momentum-grid fw-mt no-print">
              <button
                type="button"
                className={`fw-mom-btn ${momentum === "ISI_KOLAM" ? "on teal" : ""}`}
                onClick={() => {
                  setMomentum("ISI_KOLAM");
                  setFilterStage("ALL");
                  setFilterPeran("TRAFFIC");
                }}
              >
                <strong>Fase Isi Kolam (Fokus TRAFFIC)</strong>
                <span>Belum masuk fase ideal (mis. hamil muda/HPL jauh, anak &lt; 1 th, akun baru) — perbesar TOFU &amp; MOFU + rawat data CRM.</span>
              </button>
              <button
                type="button"
                className={`fw-mom-btn ${momentum === "PANEN" ? "on emerald" : ""}`}
                onClick={() => {
                  setMomentum("PANEN");
                  setFilterStage("ALL");
                  setFilterPeran("PROFIT");
                }}
              >
                <strong>Fase Panen (Fokus PROFIT)</strong>
                <span>Masuk kondisi ideal (HPL dekat, Newborn 4–15 hr, anak ≥ 1 th, usia layanan pas) atau momen gajian/event — perbesar BOFU &amp; REPEAT.</span>
              </button>
            </div>

            <FunnelMomentumChart mode={momentum} />

            <div className="fw-theory-bar no-print">
              <span>📚 <strong>Bukti Ilmiah Momentum &amp; Corong:</strong> Kenapa 95% pasar perlu Isi Kolam (CEPs) dan kapan Panen pakai Bonus Nilai + Kuota Nyata.</span>
              <div className="fw-theory-links">
                <Link className="fw-theory-link blue" href="/pustaka-teori?pilar=ADS">
                  🎯 7 Hukum Paid Ads &amp; 95-5 →
                </Link>
                <Link className="fw-theory-link amber" href="/pustaka-teori?pilar=PROMO_EVENT">
                  🎁 9 Hukum Promo &amp; Momentum →
                </Link>
              </div>
            </div>

            <div className="fw-op-table-wrap fw-mt">
              <table className="fw-op-table">
                <thead>
                  <tr>
                    <th>Bisnis / Layanan</th>
                    <th>Data Wajib di CRM (Kualifikasi CS)</th>
                    <th>Masih Isi Kolam (Rawat &amp; Edukasi)</th>
                    <th>Kondisi Ideal → Prioritas Panen</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Elfatih Farm (Aqiqah)</b></td>
                    <td>HPL / tanggal lahir bayi</td>
                    <td>Hamil muda (HPL &gt; 45 hari) → Undangan Digital &amp; Tabungan</td>
                    <td><b>Mendekati HPL (≤ 45 hr) s/d H+40 lahiran</b> → Free Test Food &amp; booking</td>
                  </tr>
                  <tr>
                    <td><b>Asiyah (Newborn &amp; Baby Spa)</b></td>
                    <td>Usia kehamilan / tanggal lahir bayi–anak</td>
                    <td>Hamil awal / baru tanya-tanya → Edukasi &amp; katalog</td>
                    <td><b>Newborn lahir 4–15 hari</b> (Paket 3 Hari); tiap layanan sesuai fase umur (bumil TM 2–3, laktasi nifas, bayi 1–12 bln, anak &gt; 1 th)</td>
                  </tr>
                  <tr>
                    <td><b>Bento for Kids</b></td>
                    <td>Usia anak &amp; jenjang sekolah</td>
                    <td>Bayi &lt; 1 tahun → Edukasi nutrisi &amp; persiapan makan</td>
                    <td><b>Anak mulai 1 tahun</b> (makan keluarga, PAUD/TK/SD, fase GTM) → paket lauk rutin</td>
                  </tr>
                  <tr>
                    <td><b>Arutara Studio &amp; Lainnya</b></td>
                    <td>Tanggal momen / usia kehamilan / rencana acara</td>
                    <td>Belum ada tanggal acara → Simpan ide &amp; inspirasi gaya</td>
                    <td><b>Hamil TM 3 (maternity), jelang ultah/kumpul keluarga/wisuda</b> → kunci slot</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="fw-filter-row fw-mt no-print">
              <div className="fw-filter-group">
                <span className="muted">Funnel:</span>
                {(["ALL", "TOFU", "MOFU", "BOFU", "REPEAT"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`kit-pill-sm ${filterStage === st ? "on ok" : ""}`}
                    onClick={() => setFilterStage(st)}
                  >
                    {st === "ALL" ? "Semua" : st}
                  </button>
                ))}
              </div>
              <div className="fw-filter-group">
                <span className="muted">Peran:</span>
                {(["ALL", "TRAFFIC", "PROFIT"] as const).map((pr) => (
                  <button
                    key={pr}
                    type="button"
                    className={`kit-pill-sm ${filterPeran === pr ? "on warn" : ""}`}
                    onClick={() => setFilterPeran(pr)}
                  >
                    {pr === "ALL" ? "Semua" : pr}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="card kit-card">
            <div className="kit-step-kicker">Diagram Peta Kuadran Interaktif (Klik Titik untuk Detail)</div>
            <h2>Peta Scatter Effort/Cost vs Value (4 Kuadran)</h2>
            <p className="muted kit-desc">
              Titik kuning emas menunjukkan posisi langsung ide baru yang sedang Anda simulasikan di form bawah.
            </p>
            <MatrixScatterChart
              ideas={ideTersaring}
              previewEffort={ideEffort}
              previewValue={ideValue}
              previewLabel={previewQ.nama}
            />
          </section>

          <section id="fw-sec-kuadran" className="fw-quad-grid fw-scroll-target">
            {(["QUICK_WIN", "BIG_BET", "FILL_IN", "MONEY_PIT"] as QuadrantKey[]).map((qk) => {
              const info = quadrantLabel(qk);
              const items = idePerKuadran[qk];
              return (
                <div key={qk} className={`card fw-quad ${info.cls}`}>
                  <div className="fw-quad-head">
                    <h3>{info.nama}</h3>
                    <span className="fw-quad-count">{items.length}</span>
                  </div>
                  <div className="fw-quad-sub">{info.aksi}</div>
                  {items.length === 0 ? (
                    <p className="muted fw-empty-q">Belum ada ide di filter ini.</p>
                  ) : (
                    <div className="fw-idea-list">
                      {items.map((item) => (
                        <div key={item.id} className="fw-idea-card">
                          <div className="fw-camp-top">
                            <span className="fw-stage-pill">{item.stage}</span>
                            <span className={`chip ${item.peran === "PROFIT" ? "ok" : "warn"}`}>
                              {item.peran}
                            </span>
                            <span className="chip na">
                              Cost {item.effort}/5 · Val {item.value}/5
                            </span>
                          </div>
                          <strong>{item.judul}</strong>
                          <small className="kit-help">
                            {item.format} — {item.catatan}
                          </small>
                          {item.id.startsWith("custom-") && (
                            <button
                              type="button"
                              className="fw-del-btn no-print"
                              onClick={() => hapusIde(item.id)}
                            >
                              Hapus ide ini
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          <section className="card kit-card no-print">
            <div className="kit-step-kicker">Simulasi Cepat Bersama Klien</div>
            <h2>Tambahkan Ide Campaign ke Matriks</h2>
            <form className="kit-stack-sm fw-mt" onSubmit={tambahIde}>
              <div className="formgrid">
                <label className="f">
                  Nama Ide Campaign
                  <input
                    type="text"
                    placeholder="cth. Promo Senin–Kamis 15 Slot + Video Testimoni"
                    value={ideJudul}
                    onChange={(e) => setIdeJudul(e.target.value)}
                    required
                  />
                </label>
                <label className="f">
                  Format / Kanal
                  <input
                    type="text"
                    placeholder="cth. Reels + Meta Ads + WA"
                    value={ideFormat}
                    onChange={(e) => setIdeFormat(e.target.value)}
                  />
                </label>
                <label className="f">
                  Level Funnel
                  <select
                    value={ideStage}
                    onChange={(e) => setIdeStage(e.target.value as FunnelStage)}
                  >
                    <option value="TOFU">TOFU (Kenalkan)</option>
                    <option value="MOFU">MOFU (Yakinkan)</option>
                    <option value="BOFU">BOFU (Tuai / Closing)</option>
                    <option value="REPEAT">REPEAT (Beli Ulang)</option>
                  </select>
                </label>
                <label className="f">
                  Peran Campaign
                  <select
                    value={idePeran}
                    onChange={(e) => setIdePeran(e.target.value as CampaignRole)}
                  >
                    <option value="TRAFFIC">TRAFFIC (Isi Kolam)</option>
                    <option value="PROFIT">PROFIT (Cetak Margin)</option>
                  </select>
                </label>
              </div>
              <div className="formgrid">
                <label className="f">
                  Skor Effort / Cost: <strong>{ideEffort} / 5</strong> (1 = sangat ringan, 5 = mahal/rumit)
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={ideEffort}
                    onChange={(e) => setIdeEffort(Number(e.target.value))}
                  />
                </label>
                <label className="f">
                  Skor Value / Dampak: <strong>{ideValue} / 5</strong> (1 = kecil, 5 = sangat besar)
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={ideValue}
                    onChange={(e) => setIdeValue(Number(e.target.value))}
                  />
                </label>
              </div>
              <label className="f">
                Catatan Singkat
                <input
                  type="text"
                  placeholder="Alasan / syarat kapasitas"
                  value={ideCatatan}
                  onChange={(e) => setIdeCatatan(e.target.value)}
                />
              </label>
              <div className="fw-preview-row">
                <span>
                  Otomatis masuk ke: <strong>{previewQ.nama}</strong> ({previewQ.aksi})
                </span>
                <button type="submit" className="btn">
                  + Masukkan ke Matriks
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* ==================== TAB 4: ROLE, CHECKLIST & KARTU SKOR ==================== */}
      {tab === "role" && (
        <div className="kit-stack">
          <section id="fw-sec-role" className="card kit-card fw-scroll-target">
            <div className="fw-row-head">
              <div>
                <div className="kit-step-kicker">Lapis 5 · HOW (Peta Peran → Kartu Skor)</div>
                <h2>Checklist Operasional &amp; Kartu Skor 8 Role</h2>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <a
                  className="btn ghost no-print"
                  href="/api/dokumen-internal/master-scorecard-staf.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka Kartu Skor Kolom Tanggal (Harian/Mgg/Bln) ↗
                </a>
                <Link className="fw-theory-link purple no-print" href="/pustaka-teori?mode=agency">
                  🏢 AI-Native Pod (3 Manusia + Swarm) →
                </Link>
                <div className="fw-prog-pill">
                  <strong>{selesaiChecklist}/{totalChecklist}</strong> ({persenChecklist}%)
                </div>
              </div>
            </div>
            <div className="meter fw-mt">
              <i style={{ width: `${persenChecklist}%` }} />
            </div>

            <PillarBarChart rows={pilarStats} />

            <div className="fw-filter-group fw-mt no-print">
              <span className="muted">Saring Posisi Mazarin:</span>
              <button
                type="button"
                className={`kit-pill-sm ${filterPosisi === "ALL" ? "on ok" : ""}`}
                onClick={() => setFilterPosisi("ALL")}
              >
                Semua Role ({ROLE_SPECS.length})
              </button>
              <button
                type="button"
                className={`kit-pill-sm ${filterPosisi === "ARSITEK_MANAGER" ? "on ok" : ""}`}
                onClick={() => setFilterPosisi("ARSITEK_MANAGER")}
              >
                Arsitek &amp; Manager
              </button>
              <button
                type="button"
                className={`kit-pill-sm ${filterPosisi === "SUPERVISOR_MENTOR" ? "on warn" : ""}`}
                onClick={() => setFilterPosisi("SUPERVISOR_MENTOR")}
              >
                Supervisor &amp; Mentor
              </button>
              <button
                type="button"
                className={`kit-pill-sm ${filterPosisi === "EKSEKUTOR_SPESIALIS" ? "on ok" : ""}`}
                onClick={() => setFilterPosisi("EKSEKUTOR_SPESIALIS")}
              >
                Eksekutor Spesialis
              </button>
            </div>
          </section>

          {roleTersaring.map((role) => {
            const doneCount = role.checklist.filter((_, idx) => checks[`${role.id}-${idx}`]).length;
            const rolePct = Math.round((doneCount / role.checklist.length) * 100);
            return (
              <section key={role.id} className={`card kit-card fw-accent ${role.warna}`}>
                <div className="fw-row-head">
                  <div>
                    <div className="fw-camp-top">
                      <span className="fw-stage-pill">{role.pilar}</span>
                      <span className={posisiBadgeClass(role.posisiMazarin)}>
                        {role.posisiLabel}
                      </span>
                    </div>
                    <h2 style={{ marginTop: 6 }}>{role.nama}</h2>
                    <p className="muted kit-desc">{role.ringkas}</p>
                  </div>
                  <span className={`chip ${rolePct === 100 ? "ok" : "na"}`}>
                    {doneCount}/{role.checklist.length} ceklis
                  </span>
                </div>

                <div className="fw-two-col fw-mt">
                  <div>
                    <div className="judul-kartu">Checklist Eksekusi (Klik untuk Centang)</div>
                    <div className="kit-check-list">
                      {role.checklist.map((teks, idx) => {
                        const key = `${role.id}-${idx}`;
                        return (
                          <label key={key} className="kit-check">
                            <input
                              type="checkbox"
                              checked={Boolean(checks[key])}
                              onChange={() => toggleCheck(key)}
                            />
                            <span className={checks[key] ? "fw-done-text" : ""}>{teks}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="judul-kartu">Kartu Skor Wajib Role Ini</div>
                    <div className="fw-score-list">
                      {role.kartuSkor.map((ks) => (
                        <div key={ks.metrik} className="fw-score-item">
                          <strong>{ks.metrik}</strong>
                          <div className="fw-score-meta">
                            <span className="chip ok">Target: {ks.target}</span>
                            <span className="chip bad">Merah: {ks.batasMerah}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
      {/* ==================== TAB 5: DIAGNOSA JIKA -> MAKA ==================== */}
      {tab === "diagnosa" && (
        <div id="fw-sec-diagnosa" className="fw-scroll-target">
          <JikaMakaLab />
        </div>
      )}
    </div>
  );
}
