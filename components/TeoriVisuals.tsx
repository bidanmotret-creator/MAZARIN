"use client";

import type { VisualKey } from "@/lib/teoriData";

function CreativeLiftSvg() {
  const bars = [
    { label: "Kreatif (Pesan & Visual)", pct: 49, color: "#7C3AED", bg: "#EDE9FE" },
    { label: "Faktor Merek", pct: 21, color: "#0284C7", bg: "#E0F2FE" },
    { label: "Jangkauan (Reach)", pct: 14, color: "#059669", bg: "#D1FAE5" },
    { label: "Targeting Audiens", pct: 11, color: "#EA580C", bg: "#FFEDD5" },
    { label: "Recency", pct: 5, color: "#D97706", bg: "#FEF3C7" },
  ];
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Kontribusi Kualitas Kreatif 49 persen terhadap sales lift">
      <defs>
        <linearGradient id="ptGradCr" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FAF5FF" />
      <text x="16" y="23" fontSize="11" fontWeight="800" fill="#5B21B6">5 KUNCI PENGGERAK SALES LIFT (NCSOLUTIONS / CIRCANA)</text>
      {bars.map((b, i) => {
        const y = 38 + i * 26;
        const w = Math.round((b.pct / 55) * 205);
        return (
          <g key={b.label}>
            <text x="16" y={y + 13} fontSize="10.5" fontWeight={i === 0 ? "800" : "600"} fill="#1E293B">
              {b.label}
            </text>
            <rect x="168" y={y + 2} width="205" height="15" rx="7.5" fill={b.bg} />
            <rect x="168" y={y + 2} width={w} height="15" rx="7.5" fill={i === 0 ? "url(#ptGradCr)" : b.color} />
            <text x="380" y={y + 13} fontSize="11" fontWeight="800" fill={b.color}>
              {b.pct}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Market955Svg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Hukum 95-5 Out-of-Market vs In-Market dan keseimbangan 60 banding 40">
      <defs>
        <linearGradient id="ptSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
        <linearGradient id="ptSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="62" rx="12" fill="url(#ptSky)" />
      <rect x="0" y="58" width="420" height="117" rx="12" fill="url(#ptSea)" />
      <polygon points="105,12 135,58 75,58" fill="#F59E0B" />
      <polygon points="75,58 135,58 175,158 35,158" fill="#38BDF8" opacity="0.88" />
      <line x1="12" y1="58" x2="408" y2="58" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="5 4" />
      <text x="105" y="45" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">5%</text>
      <text x="105" y="114" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0F2A3D">95%</text>
      <text x="105" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F2A3D">OUT-OF-MARKET</text>
      <rect x="195" y="13" width="210" height="36" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
      <text x="206" y="29" fontSize="10.5" fontWeight="800" fill="#92400E">5% SIAP BELI HARI INI</text>
      <text x="206" y="42" fontSize="9.5" fill="#78350F">Dipanen Iklan Aktivasi (40%)</text>
      <rect x="195" y="74" width="210" height="84" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" />
      <text x="206" y="93" fontSize="10.5" fontWeight="800" fill="#FDE68A">95% BELUM SIAP BELI HARI INI</text>
      <text x="206" y="110" fontSize="9.5" fill="#FFFFFF">Kunci memori lewat 5–10 CEPs</text>
      <text x="206" y="124" fontSize="9.5" fill="#E0F2FE">(Momen kapan &amp; di mana masalah</text>
      <text x="206" y="138" fontSize="9.5" fill="#E0F2FE">muncul) + Brand Building (60%)</text>
    </svg>
  );
}

function EmotionArcSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Kurva emosi video iklan Surprise di 0-3 detik dan gelombang Joy Velocity">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FFF7ED" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#9A3412">KURVA EMOSI VIDEO (TEIXEIRA, WEDEL &amp; PIETERS, JMR)</text>
      {/* Grid */}
      <line x1="34" y1="142" x2="402" y2="142" stroke="#FED7AA" strokeWidth="1.5" />
      <line x1="34" y1="36" x2="34" y2="142" stroke="#FED7AA" strokeWidth="1.5" />
      {/* Zona 0-3 detik */}
      <rect x="36" y="36" width="66" height="106" fill="#FFEDD5" opacity="0.7" />
      <text x="69" y="156" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#EA580C">0–3 dtk</text>
      <text x="175" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">4–18 dtk (Cerita &amp; Solusi)</text>
      <text x="345" y="156" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#059669">Puncak CTA</text>
      {/* Garis iklan datar */}
      <path d="M 36 120 L 395 118" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x="278" y="132" fontSize="9" fontWeight="700" fill="#64748B">Iklan datar → penonton skip ❌</text>
      {/* Garis Surprise + Joy Velocity */}
      <path
        d="M 36 122 C 55 46, 76 46, 98 92 C 135 128, 175 62, 222 86 C 268 106, 310 42, 360 44 C 378 45, 390 52, 398 56"
        fill="none"
        stroke="#DB2777"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="67" cy="57" r="6" fill="#EA580C" stroke="#fff" strokeWidth="2" />
      <rect x="78" y="35" width="110" height="22" rx="6" fill="#EA580C" />
      <text x="133" y="49" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">1. SURPRISE SPIKE</text>
      <circle cx="352" cy="44" r="6" fill="#059669" stroke="#fff" strokeWidth="2" />
      <rect x="242" y="25" width="156" height="22" rx="6" fill="#059669" />
      <text x="320" y="39" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">2. JOY VELOCITY → CTA WA</text>
    </svg>
  );
}

function GoldilocksSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Kurva U-Terbalik Goldilocks Influencers dari Nano ke Micro Mid-Tier lalu Mega">
      <defs>
        <linearGradient id="ptGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#ECFDF5" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#065F46">KURVA GOLDILOCKS INFLUENCERS (WIES ET AL., JM 2023)</text>
      {/* Sweet spot zone */}
      <rect x="145" y="34" width="132" height="110" rx="10" fill="#D1FAE5" stroke="#34D399" strokeDasharray="4 3" />
      <text x="211" y="49" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#047857">SWEET SPOT (5K–100K)</text>
      <text x="211" y="61" textAnchor="middle" fontSize="8.5" fill="#065F46">Jangkauan + Keintiman Tinggi</text>
      <line x1="32" y1="144" x2="400" y2="144" stroke="#A7F3D0" strokeWidth="2" />
      <path d="M 42 136 Q 210 18 386 126" fill="none" stroke="url(#ptGold)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="211" cy="78" r="7" fill="#059669" stroke="#fff" strokeWidth="2.5" />
      <text x="64" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">Nano (&lt;5K)</text>
      <text x="211" y="160" textAnchor="middle" fontSize="10" fontWeight="900" fill="#047857">Micro &amp; Mid-Tier ✅</text>
      <text x="355" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">Mega (&gt;500K) ↓</text>
    </svg>
  );
}

function ReviewSweetSpotSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Kurva konversi ulasan online memuncak di rating 4,2 hingga 4,7 bintang">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FFFBEB" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#92400E">SWEET SPOT ULASAN &amp; RATING (SPIEGEL RESEARCH CENTER)</text>
      <rect x="236" y="34" width="106" height="108" rx="10" fill="#DCFCE7" stroke="#22C55E" strokeDasharray="4 3" />
      <text x="289" y="49" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">PUNCAK TRUST</text>
      <text x="289" y="61" textAnchor="middle" fontSize="10" fontWeight="900" fill="#166534">4,2 – 4,7 ★</text>
      <line x1="30" y1="142" x2="398" y2="142" stroke="#FDE68A" strokeWidth="2" />
      <path d="M 40 136 C 110 134, 175 110, 232 76 C 266 56, 305 56, 336 74 C 358 88, 376 108, 390 116" fill="none" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="290" cy="64" r="7" fill="#16A34A" stroke="#fff" strokeWidth="2.5" />
      <circle cx="386" cy="114" r="5.5" fill="#DC2626" stroke="#fff" strokeWidth="2" />
      <rect x="34" y="42" width="144" height="44" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
      <text x="44" y="59" fontSize="10" fontWeight="900" fill="#B45309">5 ULASAN PERTAMA</text>
      <text x="44" y="74" fontSize="9.5" fontWeight="700" fill="#78350F">Lonjakan hingga +270% [D]</text>
      <text x="56" y="159" fontSize="9.5" fontWeight="700" fill="#78350F">1,0★</text>
      <text x="155" y="159" fontSize="9.5" fontWeight="700" fill="#78350F">3,0★</text>
      <text x="288" y="159" textAnchor="middle" fontSize="10" fontWeight="900" fill="#15803D">4,5★ ✅</text>
      <text x="385" y="159" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#DC2626">5,0★ (ragu)</text>
    </svg>
  );
}

function SpeedToLeadSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Kurva penurunan peluang kualifikasi lead berdasarkan kecepatan balas CS">
      <defs>
        <linearGradient id="ptDecay" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FEF2F2" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#991B1B">KECEPATAN BALAS CS VS PELUANG KUALIFIKASI (HBR · 1,25 JT LEADS)</text>
      <line x1="34" y1="142" x2="400" y2="142" stroke="#FECACA" strokeWidth="2" />
      <path d="M 46 42 C 74 44, 92 98, 152 118 C 220 134, 300 137, 388 139" fill="none" stroke="url(#ptDecay)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="43" r="7" fill="#059669" stroke="#fff" strokeWidth="2.5" />
      <rect x="68" y="34" width="142" height="32" rx="8" fill="#059669" />
      <text x="139" y="48" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">&lt; 5–10 MENIT (ZONA EMAS)</text>
      <text x="139" y="60" textAnchor="middle" fontSize="8.8" fill="#D1FAE5">Peluang kontak tertinggi</text>
      <circle cx="152" cy="118" r="6" fill="#D97706" stroke="#fff" strokeWidth="2" />
      <rect x="166" y="84" width="112" height="28" rx="7" fill="#FEF3C7" stroke="#F59E0B" />
      <text x="222" y="97" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#92400E">&lt; 1 Jam = 7× lebih kuat</text>
      <text x="222" y="108" textAnchor="middle" fontSize="8.5" fill="#78350F">dibanding &gt; 1 jam [D]</text>
      <text x="54" y="159" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#059669">5 mnt</text>
      <text x="152" y="159" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">1 jam</text>
      <text x="268" y="159" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">6 jam</text>
      <text x="380" y="159" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#991B1B">24+ jam (÷60)</text>
    </svg>
  );
}

function ChatbotDisclosureSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan konversi chat manusiawi dan penurunannya hingga 79,7 persen saat bot kaku di awal">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#F0FDF4" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#166534">CHAT MANUSIAWI + FOLLOW-UP VS BOT KAKU (MS 2019 &amp; JPSP)</text>
      {/* Bar 1 */}
      <text x="16" y="52" fontSize="10.5" fontWeight="800" fill="#0F2A3D">CS Terlatih / AI Hangat + Human Mode</text>
      <rect x="16" y="58" width="335" height="24" rx="8" fill="#10B981" />
      <text x="26" y="74" fontSize="10" fontWeight="800" fill="#fff">Jawab Konteks + Pertanyaan Lanjutan + Bahasa Konkret</text>
      <text x="360" y="75" fontSize="12" fontWeight="900" fill="#059669">100%</text>
      {/* Bar 2 */}
      <text x="16" y="106" fontSize="10.5" fontWeight="800" fill="#991B1B">Pengumuman &quot;Saya Bot AI&quot; Kaku di Pembuka</text>
      <rect x="16" y="112" width="335" height="24" rx="8" fill="#FEE2E2" />
      <rect x="16" y="112" width="68" height="24" rx="8" fill="#EF4444" />
      <text x="92" y="128" fontSize="10" fontWeight="800" fill="#B91C1C">Pembelian turun hingga -79,7% [D]</text>
      <text x="360" y="129" fontSize="12" fontWeight="900" fill="#DC2626">~20%</text>
      <text x="16" y="159" fontSize="9.3" fontWeight="600" fill="#334155">Aturan MOS: Sapaan natural membantu + jujur jika ditanya + pindah halus ke Human Mode.</text>
    </svg>
  );
}

function RetargetingMatrixSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Peta 2 lapis retargeting Warm Early vs Hot Late">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#EFF6FF" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#1E40AF">ARSITEKTUR RETARGETING 2 LAPIS (LAMBRECHT &amp; TUCKER, JMR)</text>
      {/* Box 1 */}
      <rect x="16" y="34" width="182" height="124" rx="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
      <rect x="16" y="34" width="182" height="28" rx="10" fill="#0284C7" />
      <text x="107" y="52" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">LAPIS 1 · WARM EARLY</text>
      <text x="26" y="79" fontSize="9.5" fontWeight="700" fill="#0369A1">Audiens: Penonton 50% / IG</text>
      <text x="26" y="97" fontSize="9.5" fill="#1E293B">✅ Konten otoritas &amp; cerita hasil</text>
      <text x="26" y="113" fontSize="9.5" fill="#1E293B">✅ Payung solusi (All Treatment)</text>
      <text x="26" y="131" fontSize="9.5" fontWeight="700" fill="#DC2626">❌ Jangan kejar 1 SKU harga!</text>
      <text x="26" y="147" fontSize="8.8" fill="#64748B">Bangun trust dulu (anti-creepy)</text>
      {/* Arrow */}
      <text x="210" y="102" textAnchor="middle" fontSize="18" fontWeight="900" fill="#2563EB">→</text>
      {/* Box 2 */}
      <rect x="222" y="34" width="182" height="124" rx="10" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
      <rect x="222" y="34" width="182" height="28" rx="10" fill="#7C3AED" />
      <text x="313" y="52" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">LAPIS 2 · HOT LATE</text>
      <text x="232" y="79" fontSize="9.5" fontWeight="700" fill="#6D28D9">Audiens: Klik Katalog / Chat WA</text>
      <text x="232" y="97" fontSize="9.5" fill="#1E293B">✅ Penawaran paket spesifik</text>
      <text x="232" y="113" fontSize="9.5" fill="#1E293B">✅ Bukti ulasan + kuota nyata</text>
      <text x="232" y="131" fontSize="9.5" fontWeight="700" fill="#059669">✅ CTA booking / jadwal jelas</text>
      <text x="232" y="147" fontSize="8.8" fill="#64748B">Preferensi sudah mengerucut</text>
    </svg>
  );
}

function ChoiceOverloadSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan 20 menu membingungkan vs 3 opsi paket terkurasi">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#F8FAFC" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#0F2A3D">ANTI-CHOICE OVERLOAD &amp; MIXED BUNDLING (JCP 2015 &amp; JM)</text>
      {/* Left: 18 options */}
      <rect x="16" y="34" width="166" height="126" rx="10" fill="#FEF2F2" stroke="#FCA5A5" />
      <text x="99" y="51" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B91C1C">❌ 20+ MENU SEKALIGUS</text>
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={26 + (i % 3) * 50}
          y={60 + Math.floor(i / 3) * 19}
          width="44"
          height="13"
          rx="4"
          fill="#FECACA"
        />
      ))}
      <text x="99" y="149" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">Bingung → Read saja / kabur</text>
      {/* Arrow */}
      <text x="197" y="102" textAnchor="middle" fontSize="18" fontWeight="900" fill="#059669">→</text>
      {/* Right: 3 tiers */}
      <rect x="212" y="34" width="192" height="126" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
      <text x="308" y="51" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">✅ 3 OPSI TERKURASI</text>
      <rect x="222" y="62" width="52" height="72" rx="7" fill="#fff" stroke="#CBD5E1" />
      <text x="248" y="84" textAnchor="middle" fontSize="9" fontWeight="800" fill="#475569">SATUAN</text>
      <text x="248" y="100" textAnchor="middle" fontSize="8" fill="#64748B">Anchor</text>
      <text x="248" y="114" textAnchor="middle" fontSize="8" fill="#64748B">Jujur</text>
      <rect x="280" y="56" width="56" height="82" rx="7" fill="#059669" />
      <text x="308" y="73" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FDE68A">★ FAVORIT</text>
      <text x="308" y="92" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">PAKET 2</text>
      <text x="308" y="108" textAnchor="middle" fontSize="8" fill="#D1FAE5">Hemat</text>
      <text x="308" y="122" textAnchor="middle" fontSize="8" fill="#D1FAE5">Jelas</text>
      <rect x="342" y="62" width="52" height="72" rx="7" fill="#fff" stroke="#CBD5E1" />
      <text x="368" y="84" textAnchor="middle" fontSize="9" fontWeight="800" fill="#475569">KOMPLIT</text>
      <text x="368" y="100" textAnchor="middle" fontSize="8" fill="#64748B">Bonus</text>
      <text x="368" y="114" textAnchor="middle" fontSize="8" fill="#64748B">Ekstra</text>
      <text x="308" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">Cepat pilih 1, 2, atau 3!</text>
    </svg>
  );
}

function VisualComplexitySvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan Feature Complexity berantakan vs Design Complexity bersih">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FDF4FF" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#86198F">DAYA HENTI VISUAL (PIETERS, WEDEL &amp; BATRA, JM 2010)</text>
      {/* Bad poster */}
      <rect x="18" y="34" width="175" height="126" rx="10" fill="#FEF2F2" stroke="#F87171" strokeWidth="2" />
      <text x="105" y="50" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B91C1C">❌ FEATURE COMPLEXITY</text>
      <rect x="28" y="58" width="56" height="24" rx="4" fill="#FDE047" />
      <rect x="88" y="56" width="94" height="14" rx="3" fill="#F97316" />
      <rect x="88" y="74" width="94" height="14" rx="3" fill="#3B82F6" />
      <circle cx="48" cy="108" r="16" fill="#EF4444" />
      <rect x="70" y="94" width="50" height="30" rx="4" fill="#A855F7" />
      <rect x="126" y="94" width="56" height="14" rx="4" fill="#10B981" />
      <rect x="126" y="112" width="56" height="14" rx="4" fill="#EC4899" />
      <text x="105" y="148" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#991B1B">Mata lelah → Atensi merek turun</text>
      {/* Good poster */}
      <rect x="224" y="34" width="178" height="126" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
      <text x="313" y="50" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#047857">✅ DESIGN COMPLEXITY</text>
      <circle cx="272" cy="96" r="28" fill="#D1FAE5" stroke="#10B981" strokeWidth="2.5" />
      <text x="272" y="100" textAnchor="middle" fontSize="11" fontWeight="900" fill="#065F46">1 FOKUS</text>
      <rect x="310" y="74" width="78" height="12" rx="4" fill="#0F2A3D" />
      <rect x="310" y="92" width="60" height="8" rx="4" fill="#94A3B8" />
      <rect x="310" y="108" width="66" height="18" rx="9" fill="#10B981" />
      <text x="343" y="120" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">1 CTA JELAS</text>
      <text x="313" y="148" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#065F46">Rapi, kontras → Jempol berhenti</text>
    </svg>
  );
}

function ValuableViralitySvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Viralitas kosong vs Brand-Integral Valuable Virality">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FFF7ED" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#C2410C">VALUABLE VIRALITY (AKPINAR &amp; BERGER, JMR 2017)</text>
      {/* Row 1: Bad */}
      <rect x="16" y="36" width="388" height="54" rx="9" fill="#FFFFFF" stroke="#FECACA" />
      <text x="28" y="53" fontSize="9.5" fontWeight="800" fill="#DC2626">❌ VIRAL KOSONG (Logo ditempel di akhir)</text>
      <rect x="28" y="60" width="110" height="22" rx="6" fill="#FDE68A" />
      <text x="83" y="75" textAnchor="middle" fontSize="9" fontWeight="700" fill="#78350F">Cerita Lucu Umum</text>
      <text x="148" y="75" fontSize="12" fontWeight="800" fill="#94A3B8">+</text>
      <rect x="160" y="60" width="64" height="22" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeDasharray="3 2" />
      <text x="192" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B91C1C">Logo Akhir</text>
      <text x="235" y="75" fontSize="12" fontWeight="800" fill="#DC2626">→</text>
      <text x="250" y="75" fontSize="9.2" fontWeight="700" fill="#991B1B">Logo rontok saat di-share</text>
      {/* Row 2: Good */}
      <rect x="16" y="102" width="388" height="58" rx="9" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.5" />
      <text x="28" y="120" fontSize="9.5" fontWeight="800" fill="#047857">✅ BRAND-INTEGRAL (Produk = Inti Perubahan Cerita)</text>
      <rect x="28" y="128" width="215" height="24" rx="12" fill="#059669" />
      <text x="135" y="143" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fff">Emosi High-Arousal + Metode Khas Klien</text>
      <text x="253" y="144" fontSize="12" fontWeight="900" fill="#059669">→</text>
      <text x="268" y="144" fontSize="9.2" fontWeight="800" fill="#065F46">Share + Ingat Merek + Lead!</text>
    </svg>
  );
}

function VirtueViceSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan produk Virtue pakai Bonus Nilai Tambah vs Vice pakai Diskon Terarah">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#FFFBEB" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#92400E">PSIKOLOGI PROMO: VIRTUE VS VICE &amp; GAIN FRAMING</text>
      <rect x="16" y="34" width="188" height="126" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
      <text x="110" y="53" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#047857">🌿 PRODUK VIRTUE / SEHAT</text>
      <text x="110" y="69" textAnchor="middle" fontSize="8.8" fill="#065F46">Spa Bayi · Bento · Aqiqah · Umrah · Klinik</text>
      <rect x="28" y="80" width="164" height="32" rx="7" fill="#059669" />
      <text x="110" y="95" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">UTAMAKAN BONUS NILAI</text>
      <text x="110" y="107" textAnchor="middle" fontSize="8.3" fill="#D1FAE5">Harga inti &amp; margin tetap utuh</text>
      <text x="110" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#047857">+ Kuota Nyata (LQS) &amp; Hari Kerja</text>
      <text x="110" y="146" textAnchor="middle" fontSize="8.5" fill="#065F46">Jeda 10–14 hari antar promo publik</text>

      <rect x="216" y="34" width="188" height="126" rx="10" fill="#FDF2F8" stroke="#EC4899" strokeWidth="2" />
      <text x="310" y="53" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#BE185D">🎀 PRODUK VICE / TREAT</text>
      <text x="310" y="69" textAnchor="middle" fontSize="8.8" fill="#9D174D">Fesyen · Snack · Impulsif / Hadiah</text>
      <rect x="228" y="80" width="164" height="32" rx="7" fill="#DB2777" />
      <text x="310" y="95" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">DISKON TERARAH BOLEH</text>
      <text x="310" y="107" textAnchor="middle" fontSize="8.3" fill="#FCE7F3">Ringankan purchase guilt</text>
      <text x="310" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#BE185D">+ Mixed Bundling (Anchor jujur)</text>
      <text x="310" y="146" textAnchor="middle" fontSize="8.5" fill="#9D174D">Tetap cek Break-Even Volume Lift</text>
    </svg>
  );
}

function MicroLadderSvg() {
  const steps = [
    { n: "1", t: "Komentar Kata Kunci", sub: "Foot-in-the-Door (Nol beban)", c: "#0EA5E9", x: 18, y: 112 },
    { n: "2", t: "Kuis / Kalkulator", sub: "IKEA Effect (60 detik)", c: "#8B5CF6", x: 116, y: 86 },
    { n: "3", t: "Komunitas & Live", sub: "Social Dollars & Trust", c: "#F59E0B", x: 214, y: 60 },
    { n: "4", t: "Booking / DP WA", sub: "Prospek HQL Siap Beli", c: "#10B981", x: 312, y: 34 },
  ];
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Tangga 4 langkah mikro-komitmen dari komentar ke booking WA">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#F0FDFA" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#115E59">TANGGA MIKRO-KOMITMEN NON-ADS (FITD · IKEA · SOCIAL $)</text>
      {steps.map((s) => (
        <g key={s.n}>
          <rect x={s.x} y={s.y} width="90" height={160 - s.y} rx="8" fill={s.c} />
          <text x={s.x + 8} y={s.y + 17} fontSize="10" fontWeight="900" fill="#fff">
            #{s.n}
          </text>
          <text x={s.x + 8} y={s.y + 31} fontSize="8.6" fontWeight="800" fill="#fff">
            {s.t}
          </text>
          <text x={s.x + 8} y={s.y + 44} fontSize="7.4" fill="rgba(255,255,255,0.92)">
            {s.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SpacingFreqSvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan bombardir berdekatan vs jeda temporal spacing H+1 H+4 H+10 H+20">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#F5F3FF" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#5B21B6">TEMPORAL SPACING: JEDA WAKTU VS BOMBARDIR (SAHNI 2015)</text>
      {/* Massed */}
      <text x="16" y="48" fontSize="9.5" fontWeight="800" fill="#DC2626">❌ MASSED (Spam 3 hari berturut-turut → jenuh &amp; diabaikan)</text>
      <line x1="20" y1="68" x2="400" y2="68" stroke="#CBD5E1" strokeWidth="3" />
      {[36, 54, 72, 90].map((cx) => (
        <circle key={cx} cx={cx} cy="68" r="8" fill="#EF4444" stroke="#fff" strokeWidth="2" />
      ))}
      <text x="235" y="72" fontSize="9" fontWeight="700" fill="#94A3B8">... lalu menghilang total</text>
      {/* Spaced */}
      <text x="16" y="108" fontSize="9.5" fontWeight="800" fill="#047857">✅ SPACED (Ritme berjeda → memori merek kuat &amp; siap beli)</text>
      <line x1="20" y1="130" x2="400" y2="130" stroke="#A7F3D0" strokeWidth="3" />
      {[
        { cx: 42, l: "H+1" },
        { cx: 140, l: "H+4" },
        { cx: 252, l: "H+10" },
        { cx: 368, l: "H+20" },
      ].map((p) => (
        <g key={p.l}>
          <circle cx={p.cx} cy="130" r="10" fill="#10B981" stroke="#fff" strokeWidth="2.5" />
          <text x={p.cx} y="156" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">
            {p.l}
          </text>
        </g>
      ))}
    </svg>
  );
}

function IncrementalitySvg() {
  return (
    <svg viewBox="0 0 420 175" className="pt-svg" role="img" aria-label="Perbandingan atribusi platform vs lift tambahan nyata dan sinergi lintas kanal">
      <rect x="0" y="0" width="420" height="175" rx="12" fill="#ECFEFF" />
      <text x="16" y="22" fontSize="10.5" fontWeight="800" fill="#155E75">ATRIBUSI PLATFORM VS DAMPAK NYATA KASIR (GORDON &amp; VAN HEERDE)</text>
      {/* Bar 1 */}
      <text x="16" y="48" fontSize="9.8" fontWeight="800" fill="#475569">Klaim Dashboard Ads Manager (Rawan Bias)</text>
      <rect x="16" y="55" width="350" height="22" rx="7" fill="#94A3B8" />
      <text x="190" y="70" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">Tampak Besar (Mencampur Pembeli Organik &amp; Lama)</text>
      {/* Bar 2 */}
      <text x="16" y="102" fontSize="9.8" fontWeight="800" fill="#0F2A3D">Dampak Nyata di Kasir + Lintas Kanal (H+7 s/d H+30)</text>
      <rect x="16" y="110" width="128" height="26" rx="7" fill="#059669" />
      <text x="80" y="126" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">~33% Switch Baru</text>
      <rect x="148" y="110" width="126" height="26" rx="7" fill="#0284C7" />
      <text x="211" y="126" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">Ekspansi + Walk-In</text>
      <rect x="278" y="110" width="110" height="26" rx="7" fill="#F59E0B" />
      <text x="333" y="126" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">Pull-Forward</text>
      <text x="16" y="158" fontSize="9" fontWeight="700" fill="#155E75">Wajib rekonsiliasi Kode Leads + Baseline 30 Hari + Total Blended Revenue.</text>
    </svg>
  );
}

export function TeoriVisual({ visualKey }: { visualKey: VisualKey }) {
  switch (visualKey) {
    case "creative-lift":
      return <CreativeLiftSvg />;
    case "market-95-5":
      return <Market955Svg />;
    case "emotion-arc":
      return <EmotionArcSvg />;
    case "goldilocks":
      return <GoldilocksSvg />;
    case "review-sweetspot":
      return <ReviewSweetSpotSvg />;
    case "speed-to-lead":
      return <SpeedToLeadSvg />;
    case "chatbot-disclosure":
      return <ChatbotDisclosureSvg />;
    case "retargeting-matrix":
      return <RetargetingMatrixSvg />;
    case "choice-overload":
      return <ChoiceOverloadSvg />;
    case "visual-complexity":
      return <VisualComplexitySvg />;
    case "valuable-virality":
      return <ValuableViralitySvg />;
    case "virtue-vice":
      return <VirtueViceSvg />;
    case "micro-ladder":
      return <MicroLadderSvg />;
    case "spacing-freq":
      return <SpacingFreqSvg />;
    case "incrementality":
      return <IncrementalitySvg />;
    default:
      return <CreativeLiftSvg />;
  }
}

export const GALERI_GRAFIK: { key: VisualKey; judul: string; ringkas: string; pilarWarna: string }[] = [
  { key: "creative-lift", judul: "1. Dominasi Kualitas Kreatif (49%)", ringkas: "Kreatif mengalahkan targeting & jangkauan — fokuskan 70%+ energi pada uji hook, visual, dan sudut penawaran.", pilarWarna: "#7C3AED" },
  { key: "market-95-5", judul: "2. Gunung Es 95-5 & Rasio 60:40", ringkas: "Hanya 5% pasar siap beli hari ini; 95% out-of-market dikunci lewat Category Entry Points & konten otoritas.", pilarWarna: "#0284C7" },
  { key: "emotion-arc", judul: "3. Gelombang Emosi Video 0–3 Detik", ringkas: "Buka dengan Surprise Spike, pertahankan penonton lewat Joy Velocity naik-turun, tutup dengan CTA di puncak lega.", pilarWarna: "#DB2777" },
  { key: "visual-complexity", judul: "4. Daya Henti Poster: Bersih vs Ramai", ringkas: "Kurangi elemen acak (Feature Complexity), perkuat struktur 1 fokus utama (Design Complexity).", pilarWarna: "#86198F" },
  { key: "valuable-virality", judul: "5. Anti-Viral Kosong (Brand-Integral)", ringkas: "Merek & metode harus menjadi inti perubahan cerita agar tidak rontok saat dibagikan ulang.", pilarWarna: "#EA580C" },
  { key: "goldilocks", judul: "6. Kurva Goldilocks Kreator (∩)", ringkas: "Micro & mid-tier lokal (5K–100K) yang autentik sering memberi interaksi lebih sehat daripada mega-influencer.", pilarWarna: "#059669" },
  { key: "review-sweetspot", judul: "7. Efek 5 Ulasan & Sweet Spot 4,2–4,7★", ringkas: "5 ulasan asli pertama mendongkrak konversi paling tajam; rating 4,5★ justru terasa lebih otentik daripada 5,0★.", pilarWarna: "#D97706" },
  { key: "speed-to-lead", judul: "8. Kurva Speed-to-Lead (< 5–10 Menit)", ringkas: "Peluang kualifikasi merosot tajam selepas 1 jam — jam iklan dan broadcast wajib selaras jam jaga CS.", pilarWarna: "#DC2626" },
  { key: "chatbot-disclosure", judul: "9. Seni Chat WA & Aturan Bot AI", ringkas: "Follow-up questions + bahasa konkret menaikkan trust; pembuka bot kaku di awal bisa menjatuhkan pembelian.", pilarWarna: "#10B981" },
  { key: "retargeting-matrix", judul: "10. Retargeting 2 Lapis (Warm vs Hot)", ringkas: "Warm Early diberi edukasi & payung solusi; Hot Late baru disapa penawaran paket spesifik & kuota nyata.", pilarWarna: "#2563EB" },
  { key: "choice-overload", judul: "11. Menu 3 Opsi Anti-Choice Overload", ringkas: "Ganti daftar 20 menu yang melumpuhkan dengan 3 opsi terkurasi + 1 jangkar satuan jujur.", pilarWarna: "#0D9488" },
  { key: "virtue-vice", judul: "12. Virtue vs Vice & Gain Framing", ringkas: "Produk sehat/keluarga pakai Value-Add Bonus & keuntungan hari kerja; produk treat boleh diskon terarah.", pilarWarna: "#B45309" },
  { key: "micro-ladder", judul: "13. Tangga Mikro-Komitmen Non-Ads", ringkas: "Komentar → Kuis/IKEA Effect → Komunitas Social Dollars & Live → Booking WA HQL.", pilarWarna: "#0EA5E9" },
  { key: "spacing-freq", judul: "14. Temporal Spacing (H+1, H+4, H+10, H+20)", ringkas: "Eksposur iklan & follow-up berjeda membangun memori lebih kuat daripada bombardir berdekatan.", pilarWarna: "#6D28D9" },
  { key: "incrementality", judul: "15. Atribusi Platform vs Dampak Kasir", ringkas: "Uji dampak bersih lewat Kode Leads, Baseline 30 hari, dan sinergi lintas kanal WA + Maps + Walk-In.", pilarWarna: "#0891B2" },
];

export function AgencyPodLoopSvg() {
  const nodes = [
    { n: "1", t: "Kumpul Data Asli", sub: "Iklan + Chat WA + Kasir", foot: "Bukan tebakan", c: "#0284C7", x: 14 },
    { n: "2", t: "Asisten AI Bekerja", sub: "16 Skill + 33 Hukum", foot: "Buat draf cepat", c: "#7C3AED", x: 184 },
    { n: "3", t: "Cek Otomatis", sub: "Cek kata & aturan", foot: "Gratis / 0 token", c: "#059669", x: 354 },
    { n: "4", t: "Ketuk OK Manusia", sub: "1 layar persetujuan", foot: "Anda tetap kendali", c: "#EA580C", x: 524 },
    { n: "5", t: "Tayang & Belajar", sub: "Data lunas → Meta", foot: "Makin lama makin tajam", c: "#D97706", x: 694 },
  ];
  return (
    <svg viewBox="0 0 850 165" className="pt-svg" role="img" aria-label="Cara kerja mesin agensi AI dalam 5 langkah yang berputar otomatis dengan kendali manusia">
      <rect x="0" y="0" width="850" height="165" rx="14" fill="#0F2A3D" />
      <text x="18" y="25" fontSize="11.5" fontWeight="800" fill="#FDE68A" letterSpacing="0.04em">
        CARA KERJA MESIN AGENSI AI: 5 LANGKAH BERPUTAR (TIM RAMPING 3 ORANG + 16 ASISTEN AI)
      </text>
      {nodes.map((nd, idx) => (
        <g key={nd.n}>
          <rect x={nd.x} y="42" width="142" height="74" rx="11" fill={nd.c} />
          <circle cx={nd.x + 19} cy="60" r="10" fill="rgba(255,255,255,0.22)" />
          <text x={nd.x + 19} y="64" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">
            {nd.n}
          </text>
          <text x={nd.x + 35} y="64" fontSize="10.2" fontWeight="800" fill="#fff">
            {nd.t}
          </text>
          <text x={nd.x + 12} y="88" fontSize="9.3" fontWeight="600" fill="rgba(255,255,255,0.92)">
            {nd.sub}
          </text>
          <text x={nd.x + 12} y="104" fontSize="8.3" fill="rgba(255,255,255,0.82)">
            {nd.foot}
          </text>
          {idx < nodes.length - 1 && (
            <text x={nd.x + 156} y="84" textAnchor="middle" fontSize="18" fontWeight="900" fill="#34D399">
              →
            </text>
          )}
        </g>
      ))}
      <path d="M 765 118 L 765 142 L 85 142 L 85 120" fill="none" stroke="#34D399" strokeWidth="2.5" strokeDasharray="6 4" />
      <polygon points="85,116 79,126 91,126" fill="#34D399" />
      <rect x="242" y="131" width="366" height="20" rx="10" fill="#065F46" stroke="#34D399" />
      <text x="425" y="144" textAnchor="middle" fontSize="9.3" fontWeight="800" fill="#D1FAE5">
        HASIL 24–72 JAM &amp; KASIR BULANAN MASUK BALIK KE LANGKAH #1 OTOMATIS
      </text>
    </svg>
  );
}
