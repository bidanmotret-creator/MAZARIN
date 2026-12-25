"use client";

import { useMemo, useState } from "react";
import type { MatrixIdea } from "@/lib/frameworkData";

export function ReadinessGauge({
  score,
  done,
  total,
}: {
  score: number;
  done: number;
  total: number;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const r = 42;
  const c = 2 * Math.PI * r;
  const dash = (clamped / 100) * c;
  const color = clamped >= 75 ? "#1D9E75" : clamped >= 40 ? "#D97706" : "#DC2626";
  const status =
    clamped >= 75
      ? "Siap Scale-Up"
      : clamped >= 40
      ? "Siap Micro-Testing"
      : "Rapikan Fondasi Dulu";
  const badgeCls = clamped >= 75 ? "ok" : clamped >= 40 ? "warn" : "bad";

  return (
    <div className="fw-gauge-card">
      <svg viewBox="0 0 110 110" width="96" height="96" aria-label={`Skor kesiapan ${clamped}%`}>
        <circle cx="55" cy="55" r={r} fill="none" stroke="#E5E1D6" strokeWidth="11" />
        <circle
          cx="55"
          cy="55"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          transform="rotate(-90 55 55)"
          style={{ transition: "stroke-dasharray .4s ease, stroke .3s ease" }}
        />
        <text
          x="55"
          y="53"
          textAnchor="middle"
          fontSize="22"
          fontWeight="800"
          fill="#0F2A3D"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          {clamped}%
        </text>
        <text x="55" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5B6F7D">
          KESIAPAN
        </text>
      </svg>
      <div className="fw-gauge-info">
        <span className={`chip ${badgeCls}`}>{status}</span>
        <strong>Evaluasi Kesiapan 8 Role</strong>
        <span className="muted">
          {done} dari {total} checklist SOP aktif. Centang di Tab 4 untuk menaikkan skor kesiapan tim.
        </span>
      </div>
    </div>
  );
}

export function FunnelMomentumChart({
  mode,
}: {
  mode: "ISI_KOLAM" | "PANEN";
}) {
  const rows =
    mode === "ISI_KOLAM"
      ? [
          { stage: "TOFU", label: "Kenalkan (Non-Followers)", pct: 45, peran: "TRAFFIC", fill: "#0E7490", w: 100 },
          { stage: "MOFU", label: "Yakinkan (Engage → Chat)", pct: 35, peran: "TRAFFIC", fill: "#2563EB", w: 82 },
          { stage: "BOFU", label: "Tuai (Closing Kasir)", pct: 15, peran: "PROFIT", fill: "#7C3AED", w: 64 },
          { stage: "REPEAT", label: "Beli Ulang & Rujukan", pct: 5, peran: "PROFIT", fill: "#1D9E75", w: 48 },
        ]
      : [
          { stage: "TOFU", label: "Kenalkan (Jaga Kolam)", pct: 15, peran: "TRAFFIC", fill: "#0E7490", w: 100 },
          { stage: "MOFU", label: "Yakinkan (Hangatkan)", pct: 20, peran: "TRAFFIC", fill: "#2563EB", w: 82 },
          { stage: "BOFU", label: "Tuai (Panen Closing)", pct: 45, peran: "PROFIT", fill: "#7C3AED", w: 64 },
          { stage: "REPEAT", label: "Repeat & Rujukan (Cash Cow)", pct: 20, peran: "PROFIT", fill: "#1D9E75", w: 48 },
        ];

  const trafficPct = rows.filter((r) => r.peran === "TRAFFIC").reduce((a, b) => a + b.pct, 0);
  const profitPct = 100 - trafficPct;

  return (
    <div className="fw-funnel-viz">
      <div className="fw-funnel-bars">
        {rows.map((r) => (
          <div key={r.stage} className="fw-funnel-row">
            <div
              className="fw-funnel-trap"
              style={{
                width: `${r.w}%`,
                background: r.fill,
              }}
            >
              <span className="fw-funnel-stage">{r.stage}</span>
              <span className="fw-funnel-lbl">{r.label}</span>
              <strong className="fw-funnel-pct">{r.pct}%</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="fw-split-box">
        <div className="fw-split-head">
          <span>Porsi <strong>TRAFFIC ({trafficPct}%)</strong></span>
          <span>Porsi <strong>PROFIT ({profitPct}%)</strong></span>
        </div>
        <div className="fw-split-bar" role="img" aria-label={`Traffic ${trafficPct}% dibanding Profit ${profitPct}%`}>
          <i className="traffic" style={{ width: `${trafficPct}%` }} />
          <i className="profit" style={{ width: `${profitPct}%` }} />
        </div>
        <small className="kit-help">
          {mode === "ISI_KOLAM"
            ? "Fase Isi Kolam: fokus 80% energi pada TOFU & MOFU agar kolam audiens hangat penuh sebelum momen panen."
            : "Fase Panen: geser 65% energi ke BOFU & REPEAT untuk memanen kolam hangat menjadi uang nyata di kasir."}
        </small>
      </div>
    </div>
  );
}

export function MatrixScatterChart({
  ideas,
  previewEffort,
  previewValue,
  previewLabel,
}: {
  ideas: MatrixIdea[];
  previewEffort: number;
  previewValue: number;
  previewLabel: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => ideas.find((i) => i.id === selectedId) ?? null,
    [ideas, selectedId]
  );

  // SVG coord space: 360 x 260, plot area x: 46..342, y: 24..216
  // X = Value (1..5), Y = Effort/Cost (1 at bottom -> 5 at top? Better: Low Cost at TOP so Quick Wins is Top-Right OR standard: High Value at TOP, Low Cost at LEFT so Quick Wins is Top-Left!)
  // Let's match the 2x2 table layout:
  // X-axis (Left -> Right) = Effort / Cost (1 Low -> 5 High)
  // Y-axis (Bottom -> Top) = Value / Dampak (1 Low -> 5 High)
  // => Top-Left = Quick Wins (Low Cost, High Value) [GREEN]
  // => Top-Right = Big Bets (High Cost, High Value) [NAVY]
  // => Bottom-Left = Fill-Ins (Low Cost, Low Value) [AMBER]
  // => Bottom-Right = Money Pits (High Cost, Low Value) [RED]
  const mapX = (effort: number) => 46 + ((effort - 0.5) / 5) * 296;
  const mapY = (val: number) => 216 - ((val - 0.5) / 5) * 192;
  const splitX = 46 + (2.5 / 5) * 296; // effort 2.5
  const splitY = 216 - (3.0 / 5) * 192; // value 3.5 boundary (1..3 low, 4..5 high)

  const stageColor = (s: MatrixIdea["stage"]) => {
    if (s === "TOFU") return "#0E7490";
    if (s === "MOFU") return "#2563EB";
    if (s === "BOFU") return "#7C3AED";
    return "#1D9E75";
  };

  return (
    <div className="fw-scatter-wrap">
      <svg viewBox="0 0 360 250" className="fw-scatter-svg" role="img" aria-label="Diagram Scatter Matriks Effort Cost versus Value">
        {/* 4 Quadrant Backgrounds */}
        <rect x="46" y="24" width={splitX - 46} height={splitY - 24} fill="#DCFCE7" opacity="0.65" />
        <rect x={splitX} y="24" width={342 - splitX} height={splitY - 24} fill="#DBEAFE" opacity="0.65" />
        <rect x="46" y={splitY} width={splitX - 46} height={216 - splitY} fill="#FEF3C7" opacity="0.7" />
        <rect x={splitX} y={splitY} width={342 - splitX} height={216 - splitY} fill="#FEE2E2" opacity="0.7" />

        {/* Quadrant Labels */}
        <text x="54" y="40" fontSize="9.5" fontWeight="800" fill="#065F46">1. QUICK WINS</text>
        <text x={splitX + 8} y="40" fontSize="9.5" fontWeight="800" fill="#1E3A8A">2. BIG BETS</text>
        <text x="54" y="208" fontSize="9.5" fontWeight="800" fill="#92400E">3. FILL-INS</text>
        <text x={splitX + 8} y="208" fontSize="9.5" fontWeight="800" fill="#991B1B">4. MONEY PITS</text>

        {/* Grid Axes */}
        <line x1={splitX} y1="24" x2={splitX} y2="216" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.2" />
        <line x1="46" y1={splitY} x2="342" y2={splitY} stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.2" />
        <rect x="46" y="24" width="296" height="192" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* Axis Titles */}
        <text x="194" y="240" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F2A3D">
          EFFORT / COST (1 = Ringan  →  5 = Mahal/Rumit)
        </text>
        <text
          x="16"
          y="122"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#0F2A3D"
          transform="rotate(-90 16 122)"
        >
          VALUE / DAMPAK (1 → 5)
        </text>

        {/* Plotted Ideas with slight deterministic jitter so overlapping points stay clickable */}
        {ideas.map((item, idx) => {
          const jx = ((idx % 3) - 1) * 9;
          const jy = (Math.floor(idx / 3) % 3 - 1) * 7;
          const cx = Math.max(56, Math.min(332, mapX(item.effort) + jx));
          const cy = Math.max(34, Math.min(204, mapY(item.value) + jy));
          const isSel = selectedId === item.id;
          return (
            <g
              key={item.id}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedId(isSel ? null : item.id)}
            >
              {isSel && <circle cx={cx} cy={cy} r="13" fill={stageColor(item.stage)} opacity="0.25" />}
              <circle
                cx={cx}
                cy={cy}
                r={isSel ? 8.5 : 6.8}
                fill={stageColor(item.stage)}
                stroke="#ffffff"
                strokeWidth="1.8"
              />
              <text
                x={cx}
                y={cy + 2.8}
                textAnchor="middle"
                fontSize="6.5"
                fontWeight="800"
                fill="#ffffff"
                pointerEvents="none"
              >
                {item.stage[0]}
              </text>
            </g>
          );
        })}

        {/* Live Preview Dot for Form */}
        <g pointerEvents="none">
          <circle
            cx={mapX(previewEffort)}
            cy={mapY(previewValue)}
            r="12"
            fill="#F2A33A"
            opacity="0.32"
          />
          <circle
            cx={mapX(previewEffort)}
            cy={mapY(previewValue)}
            r="6"
            fill="#F2A33A"
            stroke="#0F2A3D"
            strokeWidth="2"
          />
        </g>
      </svg>

      <div className="fw-scatter-legend">
        <span><i style={{ background: "#0E7490" }} /> T = TOFU</span>
        <span><i style={{ background: "#2563EB" }} /> M = MOFU</span>
        <span><i style={{ background: "#7C3AED" }} /> B = BOFU</span>
        <span><i style={{ background: "#1D9E75" }} /> R = REPEAT</span>
        <span><i style={{ background: "#F2A33A", border: "1.5px solid #0F2A3D" }} /> Posisi Ide Baru ({previewLabel})</span>
      </div>

      {selected && (
        <div className="fw-scatter-selected">
          <div className="fw-camp-top">
            <span className="fw-stage-pill">{selected.stage}</span>
            <span className={`chip ${selected.peran === "PROFIT" ? "ok" : "warn"}`}>{selected.peran}</span>
            <span className="chip na">Cost {selected.effort}/5 · Value {selected.value}/5</span>
          </div>
          <strong>{selected.judul}</strong>
          <small className="kit-help">{selected.format} — {selected.catatan}</small>
        </div>
      )}
    </div>
  );
}

export function PillarBarChart({
  rows,
}: {
  rows: { pilar: string; done: number; total: number; pct: number; color: string }[];
}) {
  return (
    <div className="fw-pbar-list">
      {rows.map((r) => (
        <div key={r.pilar} className="fw-pbar-row">
          <div className="fw-pbar-top">
            <strong>{r.pilar}</strong>
            <span>
              {r.done}/{r.total} ({r.pct}%)
            </span>
          </div>
          <div className="fw-pbar-track">
            <i style={{ width: `${r.pct}%`, background: r.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

type JikaMakaRule = {
  id: string;
  warna: "bad" | "teal" | "amber" | "purple" | "ok";
  badge: string;
  jika: string;
  maka: string;
  posisiMazarin: string;
  pic: string;
  ikon: "stop" | "kolam" | "cs" | "cut" | "scale" | "slot";
};

const JIKA_MAKA_RULES: JikaMakaRule[] = [
  {
    id: "jm1",
    warna: "bad",
    badge: "TAHAN IKLAN",
    jika: "Margin kotor per pesanan ≤ 0 atau bukti produk (ulasan/izin) masih kosong",
    maka: "STOP dulu belanja iklan! Rapikan paket, hitung ulang HPP/harga di Product Dev, dan kumpulkan minimal bukti nyata lapangan.",
    posisiMazarin: "Arsitek & Manager",
    pic: "Product Dev & Pemilik Bisnis",
    ikon: "stop",
  },
  {
    id: "jm2",
    warna: "teal",
    badge: "ISI KOLAM",
    jika: "Akun baru atau kolam pengunjung hangat masih kecil (< 1.000 profil / 60 hari)",
    maka: "Aktifkan Fase ISI KOLAM: alokasikan 80% energi ke TOFU & MOFU (raw footage proses nyata, Social SEO, Comment-to-DM).",
    posisiMazarin: "Supervisor & Eksekutor Konten/Ads",
    pic: "Content & AI/IT",
    ikon: "kolam",
  },
  {
    id: "jm3",
    warna: "amber",
    badge: "AUDIT CS & PENAWARAN",
    jika: "Iklan sudah ramai chat (biaya chat murah), tetapi tingkat closing rendah (< 15%)",
    maka: "Jangan buru-buru mematikan iklan! Audit dulu kecepatan balas CS (< 10 menit), cara qualifying chat, dan tindak lanjut H+1/H+4.",
    posisiMazarin: "Supervisor & Mentor",
    pic: "CS Sales & CRM",
    ikon: "cs",
  },
  {
    id: "jm4",
    warna: "bad",
    badge: "CUT-LOSS & ITERASI",
    jika: "Biaya per chat (CPL/CPQL) melewati batas aman selama 3 hari berturut-turut",
    maka: "Matikan kreatif yang boros! Uji ulang dengan mengganti 1 variabel saja: Hook 3 detik, sudut BAGI–DARIPADA–MENDINGAN, atau filter audiens.",
    posisiMazarin: "Eksekutor Spesialis",
    pic: "Ads & Content",
    ikon: "cut",
  },
  {
    id: "jm5",
    warna: "ok",
    badge: "SCALE-UP & PANEN",
    jika: "Iklan pemenang tembus order lunas di kasir, margin sehat, dan kapasitas harian masih cukup",
    maka: "Lulus gerbang Scale-Up! Naikkan budget bertahap +15–25% tiap 3 hari (atas izin pemilik) + nyalakan Repeat WA H+20/30.",
    posisiMazarin: "Arsitek + Eksekutor Spesialis",
    pic: "Ads, CRM & Data Kasir",
    ikon: "scale",
  },
  {
    id: "jm6",
    warna: "purple",
    badge: "TAKTIK KAPASITAS",
    jika: "Slot akhir pekan (Sabtu–Minggu) penuh sesak, tetapi hari kerja (Senin–Kamis) sepi",
    maka: "Jangan hentikan mesin pemasaran; jalankan Campaign Taktis Pengisi Hari Kerja berbatas kuota riil agar arus kas merata.",
    posisiMazarin: "Arsitek & Eksekutor Ads",
    pic: "Marketing & Operasional",
    ikon: "slot",
  },
];

function RuleIcon({ ikon }: { ikon: JikaMakaRule["ikon"] }) {
  if (ikon === "stop")
    return (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <path d="M12 12l12 12M24 12L12 24" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  if (ikon === "kolam")
    return (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="16" fill="#E0F2FE" stroke="#0E7490" strokeWidth="2" />
        <path d="M9 20c3-3 6 3 9 0s6 3 9 0M9 25c3-2 6 2 9 0s6 2 9 0" stroke="#0E7490" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M18 9v6m-3-3l3 3 3-3" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (ikon === "cs")
    return (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M10 14a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3h-6l-4 3v-3h0a3 3 0 01-3-3v-7z" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  if (ikon === "cut")
    return (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="16" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
        <path d="M11 23l6-6 4 4 5-8" stroke="#B91C1C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (ikon === "scale")
    return (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="16" fill="#DCFCE7" stroke="#1D9E75" strokeWidth="2" />
        <path d="M10 24l6-6 4 3 7-9m0 0h-5m5 0v5" stroke="#1D9E75" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
      <circle cx="18" cy="18" r="16" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" />
      <rect x="10" y="12" width="16" height="13" rx="2.5" stroke="#7C3AED" strokeWidth="2" />
      <path d="M10 16h16M14 9v4M22 9v4" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function JikaMakaLab() {
  const [marginOk, setMarginOk] = useState(true);
  const [buktiOk, setBuktiOk] = useState(true);
  const [kolamOk, setKolamOk] = useState(false);
  const [csOk, setCsOk] = useState(true);
  const [kapOk, setKapOk] = useState(true);

  const vonis = useMemo(() => {
    if (!marginOk || !buktiOk) {
      return {
        warna: "bad",
        judul: "MAKA: TAHAN IKLAN — Rapikan Fondasi Produk & Margin",
        penjelasan:
          "Jangan keluarkan anggaran iklan dulu. Perbaiki struktur harga/paket di Product Development dan kumpulkan bukti ulasan/proses nyata agar biaya akuisisi tidak boncos.",
        posisi: "Posisi Mazarin: Arsitek & Mentor Produk",
        aksiUtama: "Isi ulang Dokumen 1 (Margin) & Dokumen 2 (Kanvas Penawaran).",
      };
    }
    if (!kolamOk) {
      return {
        warna: "teal",
        judul: "MAKA: JALANKAN FASE ISI KOLAM (TOFU 45% + MOFU 35%)",
        penjelasan:
          "Produk & bukti sudah kuat, tetapi kolam audiens masih perlu diisi. Genjot konten raw footage harian, 3 lapis kata kunci, dan Comment-to-DM sebelum berharap panen besar.",
        posisi: "Posisi Mazarin: Supervisor Konten + Eksekutor Automasi & Micro-Test",
        aksiUtama: "Nyalakan batch konten organik + uji mikro Rp40rb/hari untuk memanen kolam.",
      };
    }
    if (!csOk) {
      return {
        warna: "amber",
        judul: "MAKA: PERBAIKI PIPA CLOSING CS & CRM DULU",
        penjelasan:
          "Kolam sudah hangat dan produk sehat, namun kebocoran ada di balasan chat. Naikkan kecepatan balas (< 10 menit), pakai pertanyaan qualifying, dan aktifkan follow-up H+1/H+4.",
        posisi: "Posisi Mazarin: Supervisor Mutu & Trainer CS",
        aksiUtama: "Audit 20 sampel chat WA & latih CS sebelum menambah budget iklan.",
      };
    }
    if (!kapOk) {
      return {
        warna: "purple",
        judul: "MAKA: TAHAN SCALE — OPTIMALKAN HARGA & SLOT HARI KERJA",
        penjelasan:
          "Permintaan sudah melampaui kapasitas harian. Jangan naikkan budget iklan dulu; alihkan promosi untuk mengisi slot hari kerja sepi atau naikkan nilai paket utama.",
        posisi: "Posisi Mazarin: Arsitek Sistem & Manager Kapasitas",
        aksiUtama: "Batasi kuota promo riil & siapkan rencana tambah kapasitas tim/stok.",
      };
    }
    return {
      warna: "ok",
      judul: "MAKA: LULUS GERBANG SCALE-UP & PANEN PROFIT!",
      penjelasan:
        "Seluruh 5 syarat hijau (margin sehat, bukti kuat, kolam hangat penuh, CS cepat, kapasitas siap). Konsolidasikan budget ke kampanye pemenang (+15–25% tiap 3 hari) & aktifkan Repeat WA!",
      posisi: "Posisi Mazarin: Arsitek + Eksekutor Spesialis Ads & AI/IT",
      aksiUtama: "Jalankan Fase Panen (BOFU 45% + REPEAT 20%) & pantau ROAS kasir tiap minggu.",
    };
  }, [marginOk, buktiOk, kolamOk, csOk, kapOk]);

  return (
    <div className="kit-stack">
      <section className="card kit-card fw-eval-lab">
        <div className="kit-step-kicker">Evaluator Interaktif · Tes Cepat 5 Syarat Bisnis</div>
        <h2>Simulator Keputusan &ldquo;JIKA → MAKA&rdquo;</h2>
        <p className="muted kit-desc">
          Klik 5 saklar kondisi nyata klien di bawah ini. Sistem otomatis menggambar keputusan <strong>MAKA</strong> beserta peran Mazarin yang harus bertindak.
        </p>

        <div className="fw-toggle-grid fw-mt">
          {[
            { label: "1. Margin kotor/pesanan positif?", val: marginOk, set: setMarginOk },
            { label: "2. Bukti produk & ulasan asli tersedia?", val: buktiOk, set: setBuktiOk },
            { label: "3. Kolam audiens hangat sudah terisi?", val: kolamOk, set: setKolamOk },
            { label: "4. CS balas cepat (< 10 mnt) & rajin FU?", val: csOk, set: setCsOk },
            { label: "5. Kapasitas stok/slot harian masih cukup?", val: kapOk, set: setKapOk },
          ].map((t) => (
            <button
              key={t.label}
              type="button"
              className={`fw-switch-card ${t.val ? "yes" : "no"}`}
              onClick={() => t.set(!t.val)}
            >
              <span>{t.label}</span>
              <strong className={`chip ${t.val ? "ok" : "bad"}`}>
                {t.val ? "YA / SIAP" : "BELUM"}
              </strong>
            </button>
          ))}
        </div>

        <div className="fw-branch-arrow" aria-hidden="true">
          <svg viewBox="0 0 240 34" width="220" height="32" fill="none">
            <path d="M20 4 C20 20, 120 12, 120 28" stroke="#1D9E75" strokeWidth="2.2" />
            <path d="M220 4 C220 20, 120 12, 120 28" stroke="#0F2A3D" strokeWidth="2.2" />
            <path d="M120 4 L120 28 M113 22 L120 30 L127 22" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className={`fw-verdict ${vonis.warna}`}>
          <div className="fw-verdict-top">
            <span className="fw-stage-pill">HASIL EVALUASI OTOMATIS</span>
            <span className="fw-verdict-pos">{vonis.posisi}</span>
          </div>
          <h3>{vonis.judul}</h3>
          <p>{vonis.penjelasan}</p>
          <div className="fw-verdict-aksi">
            <strong>Langkah segera:</strong> {vonis.aksiUtama}
          </div>
        </div>
      </section>

      <section className="card kit-card">
        <div className="kit-step-kicker">Peta Ilustrasi 6 Skenario Lapangan</div>
        <h2>Kartu Keputusan JIKA → MAKA (Anti Panik Saat Rapat)</h2>
        <div className="fw-jm-grid fw-mt">
          {JIKA_MAKA_RULES.map((r) => (
            <div key={r.id} className={`fw-jm-card ${r.warna}`}>
              <div className="fw-jm-head">
                <RuleIcon ikon={r.ikon} />
                <div>
                  <span className={`chip ${r.warna === "teal" || r.warna === "purple" ? "na" : r.warna === "amber" ? "warn" : r.warna}`}>
                    {r.badge}
                  </span>
                  <div className="fw-jm-pic">{r.posisiMazarin} · PIC: {r.pic}</div>
                </div>
              </div>

              <div className="fw-jm-box jika">
                <span className="fw-jm-tag">JIKA (Kondisi Terlihat)</span>
                <p>{r.jika}</p>
              </div>

              <div className="fw-jm-down" aria-hidden="true">↓ MAKA</div>

              <div className="fw-jm-box maka">
                <span className="fw-jm-tag">MAKA (Tindakan Standar)</span>
                <p>{r.maka}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function FrameworkOnePageDiagram({
  onJump,
}: {
  onJump: (tab: "flowchart" | "klien" | "matriks" | "role" | "diagnosa", targetId?: string) => void;
}) {
  return (
    <section id="fw-sec-onepage" className="card kit-card fw-onepage-card fw-scroll-target">
      <div className="fw-row-head">
        <div>
          <div className="kit-step-kicker">Visualisasi Utuh 1 Lembar · Baca Kiri → Kanan, Atas → Bawah</div>
          <h2>Diagram Flowchart Master Framework Mazarin (1 Lembar)</h2>
          <p className="muted kit-desc">
            Seluruh alur 5W+1H, Gerbang Kelayakan Margin, Matriks Campaign 2×2, Customer Journey, 3 Posisi Mazarin, Kartu Skor Berkolom Tanggal, dan Loop Jika → Maka terlihat sekaligus. Klik kotak mana pun untuk membuka detailnya.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} className="no-print">
          <a
            className="btn"
            href="/api/dokumen-internal/flowchart-framework-1lembar.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka Poster 1 Lembar (Siap Cetak PDF) ↗
          </a>
          <a
            className="btn ghost"
            href="/api/dokumen-internal/master-scorecard-staf.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kartu Skor Kolom Tanggal ↗
          </a>
        </div>
      </div>

      <div className="fw-op-sheet fw-mt">
        {/* BARIS 1: HULU STRATEGI + GERBANG KELAYAKAN */}
        <div className="fw-op-row r1">
          <button
            type="button"
            className="fw-op-node teal"
            onClick={() => onJump("klien", "fw-sec-bdm")}
          >
            <div className="fw-op-head">
              <span>LAPIS 1 · WHO / WHERE / WHEN</span>
              <i className="fw-op-num">1</i>
            </div>
            <strong>Audience &amp; Saklar Momentum</strong>
            <div className="fw-op-mini">
              <span><b>WHO:</b> Pembeli utama &amp; daya beli</span>
              <span><b>WHERE:</b> Tempat audiens berkumpul (online &amp; offline)</span>
            </div>
            <div className="fw-op-pair">
              <div className="fw-op-pill kolam">
                <b>ISI KOLAM</b>
                <span>80% Traffic · 20% Profit</span>
              </div>
              <div className="fw-op-pill panen">
                <b>PANEN</b>
                <span>35% Traffic · 65% Profit</span>
              </div>
            </div>
          </button>

          <div className="fw-op-arr-h" aria-hidden="true">→</div>

          <button
            type="button"
            className="fw-op-node amber"
            onClick={() => onJump("klien", "fw-sec-bdm")}
          >
            <div className="fw-op-head">
              <span>LAPIS 2 · OFFER &amp; POSITIONING</span>
              <i className="fw-op-num">2</i>
            </div>
            <strong>Product + Rumus Pesan Tajam</strong>
            <div className="fw-op-mini">
              <span><b>4 Unsur:</b> Benefit · Fitur · Value · Price + cek HPP</span>
            </div>
            <div className="fw-op-bdm">
              <span><b>BAGI</b> [pembeli spesifik],</span>
              <span><b>DARIPADA</b> [masalah lama],</span>
              <span><b>MENDINGAN</b> [solusi + bukti nyata].</span>
            </div>
          </button>

          <div className="fw-op-arr-h" aria-hidden="true">→</div>

          <button
            type="button"
            className="fw-op-node gate"
            onClick={() => onJump("diagnosa", "fw-sec-diagnosa")}
          >
            <div className="fw-op-head">
              <span>GERBANG KELAYAKAN AWAL</span>
              <i className="fw-op-num">◆</i>
            </div>
            <strong>Cek Margin &amp; Bukti Produk</strong>
            <div className="fw-op-gate-q">Margin kotor &gt; 0 &amp; bukti nyata ada?</div>
            <div className="fw-op-pair">
              <div className="fw-op-pill stop">
                <b>✕ TIDAK</b>
                <span>Tahan iklan · Rapikan HPP</span>
              </div>
              <div className="fw-op-pill panen">
                <b>✓ YA</b>
                <span>Lanjut ke Lapis 3 ↓</span>
              </div>
            </div>
          </button>
        </div>

        <div className="fw-op-vbar" aria-hidden="true">
          <span>↓ Lulus Gerbang Margin · Masuk Mesin Campaign &amp; Customer Journey</span>
        </div>

        {/* BARIS 2: CAMPAIGN 2x2 -> CUSTOMER JOURNEY */}
        <div className="fw-op-row r2">
          <button
            type="button"
            className="fw-op-node navy"
            onClick={() => onJump("matriks", "fw-sec-kuadran")}
          >
            <div className="fw-op-head">
              <span>LAPIS 3 · WHAT (COST/EFFORT × VALUE)</span>
              <i className="fw-op-num">3</i>
            </div>
            <strong>Matriks Campaign 4 Kuadran</strong>
            <div className="fw-op-quad">
              <div className="q1"><b>1. Quick Wins ★</b><span>Jalan dulu</span></div>
              <div className="q2"><b>2. Big Bets</b><span>Bertahap</span></div>
              <div className="q3"><b>3. Fill-Ins</b><span>Opsional</span></div>
              <div className="q4"><b>4. Money Pits ✕</b><span>Matikan</span></div>
            </div>
            <div className="fw-op-tags">
              <span className="t-trf">TRAFFIC: TOFU + MOFU</span>
              <span className="t-prf">PROFIT: BOFU + REPEAT</span>
            </div>
          </button>

          <div className="fw-op-arr-h" aria-hidden="true">→</div>

          <button
            type="button"
            className="fw-op-node purple"
            onClick={() => onJump("klien", "fw-sec-bdm")}
          >
            <div className="fw-op-head">
              <span>LAPIS 4 · WHICH (LEADS → CUST)</span>
              <i className="fw-op-num">4</i>
            </div>
            <strong>Customer Journey End-to-End</strong>
            <div className="fw-op-chain">
              <div className="c-leads"><b>COLD</b><span>Konten &amp; Ads</span></div>
              <i>→</i>
              <div className="c-leads"><b>WARM</b><span>DM / CTWA / CPAS</span></div>
              <i>→</i>
              <div className="c-leads"><b>HOT</b><span>CS ≤ 10 mnt · HQL</span></div>
            </div>
            <div className="fw-op-bridge">↓ CLOSING LUNAS DI KASIR / POS (Kode Sumber · Lag 0 Hari) ↓</div>
            <div className="fw-op-chain">
              <div className="c-cust"><b>NEW ORDER</b><span>Profil CRM</span></div>
              <i>→</i>
              <div className="c-cust"><b>REPEAT</b><span>FU H+20/30 (Rp 0)</span></div>
              <i>→</i>
              <div className="c-cust"><b>RECOMMENDED</b><span>Ulasan &amp; Mitra</span></div>
            </div>
          </button>
        </div>

        <div className="fw-op-vbar" aria-hidden="true">
          <span>↓ Dijalankan 3 Posisi Mazarin · Dipantau lewat Kartu Skor Berkolom Tanggal</span>
        </div>

        {/* BARIS 3: 3 POSISI MAZARIN -> KARTU SKOR */}
        <div className="fw-op-row r3">
          <button
            type="button"
            className="fw-op-node emerald"
            onClick={() => onJump("flowchart", "fw-sec-posisi")}
          >
            <div className="fw-op-head">
              <span>LAPIS 5 · HOW (4 PILAR &amp; 3 POSISI MAZARIN)</span>
              <i className="fw-op-num">5</i>
            </div>
            <strong>Pembagian Tugas (Anti Admin Serabutan)</strong>
            <div className="fw-op-triple">
              <div className="p1"><b>1. Arsitek &amp; Manager</b><span>Strategi, Matriks, Rapat Mingguan, Margin</span></div>
              <div className="p2"><b>2. Supervisor &amp; Mentor</b><span>Kawal &amp; latih CS WA, CRM, Konten, Kasir</span></div>
              <div className="p3"><b>3. Eksekutor Spesialis</b><span>Meta Ads, Shopee Ads, AI/IT &amp; Tracking</span></div>
            </div>
          </button>

          <div className="fw-op-arr-h" aria-hidden="true">→</div>

          <button
            type="button"
            className="fw-op-node emerald"
            onClick={() => onJump("role", "fw-sec-role")}
          >
            <div className="fw-op-head">
              <span>LAPIS 6 · KONTROL ANGKA (43 METRIK)</span>
              <i className="fw-op-num">6</i>
            </div>
            <strong>Kartu Skor Berkolom Tanggal</strong>
            <div className="fw-op-triple">
              <div className="k-hr"><b>Harian (9)</b><span>Stok konten, Spend, SLA CS, Webhook</span></div>
              <div className="k-mg"><b>Mingguan (24)</b><span>Chat ≥ 100, HQL, Closing, Lag POS 0</span></div>
              <div className="k-bl"><b>Bulanan (10)</b><span>ROAS Kasir, Repeat Rp 0, Margin</span></div>
            </div>
          </button>
        </div>

        {/* BARIS 4: LOOP UMPAN BALIK JIKA -> MAKA */}
        <button
          type="button"
          className="fw-op-loop"
          onClick={() => onJump("diagnosa", "fw-sec-diagnosa")}
        >
          <div className="fw-op-loop-head">
            <strong>↺ LOOP EVALUASI JIKA → MAKA (Umpan Balik Kembali ke Lapis #1–#4)</strong>
            <span>Klik untuk buka Simulator Interaktif →</span>
          </div>
          <div className="fw-op-loop-grid">
            <div><b className="l1">Kolam Kecil</b><span>Aktifkan Isi Kolam (80% TOFU/MOFU)</span></div>
            <div><b className="l2">Chat Ramai, Closing &lt; 15%</b><span>Audit SLA CS &amp; FU (jangan matikan ads dulu)</span></div>
            <div><b className="l3">CPL Mahal &gt; 3 Hari</b><span>Cut-Loss &amp; uji ulang 1 variabel</span></div>
            <div><b className="l4">Tembus Kasir &amp; Margin Sehat</b><span>Scale-Up +15–25% &amp; nyalakan Repeat</span></div>
          </div>
        </button>
      </div>
    </section>
  );
}
