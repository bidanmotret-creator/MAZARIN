export interface AgencyTier {
  lapis: string;
  nama: string;
  warna: string;
  warnaSoft: string;
  polaGlobal: string;
  modelTagih: string;
  adaptasiMazarin: string;
}

export interface PodRole {
  peran: string;
  badge: string;
  warna: string;
  fokusManusia: string;
  dukunganSwarm: string[];
}

export interface AgencyUpgrade {
  prioritas: "P1" | "P2" | "P3";
  judul: string;
  masalahLama: string;
  caraMazarin: string;
  warna: string;
}

export interface RoadmapTahap {
  periode: string;
  tema: string;
  warna: string;
  langkah: string[];
}

export const AGENCY_TIERS: AgencyTier[] = [
  {
    lapis: "LAPIS 1",
    nama: "Pintu Masuk Diagnostik",
    warna: "#0284C7",
    warnaSoft: "#E0F2FE",
    polaGlobal: "Self-Serve Funnel Calculator → Paid Deep Audit (7 hari) berbasis data iklan & CRM klien.",
    modelTagih: "Gratis (kuis otomatis) → Proyek Audit Tetap (berbayar ringan).",
    adaptasiMazarin: "Kalkulator Kebocoran Funnel 2 Menit (IKEA Effect) → Sesi Audit 7 Hari [1d] dibantu radar MOS.",
  },
  {
    lapis: "LAPIS 2",
    nama: "Pasang Infrastruktur (Setup Fee)",
    warna: "#7C3AED",
    warnaSoft: "#F3E8FF",
    polaGlobal: "One-Time Infrastructure Build: koneksi data, CAPI, CRM, Brand Voice AI, dashboard & SOP ($2.5K–$15K global [D]).",
    modelTagih: "Biaya Proyek Sekali Bayar (lingkup tetap, tonggak jelas, jangan digratiskan di bulan 1).",
    adaptasiMazarin: "Proyek Pasang MOS 4 Minggu [2a]: pasang web MOS, Kode Leads, KirimDev RAG, Meta CAPI, 10 CEPs & panduan suara.",
  },
  {
    lapis: "LAPIS 3",
    nama: "Productized Retainer + AI Units",
    warna: "#059669",
    warnaSoft: "#D1FAE5",
    polaGlobal: "Langganan Agency OS + kuota Creative Velocity mingguan + RevOps ($1K–$7.5K UMKM/Mid, $10K+ Enterprise [D]).",
    modelTagih: "Flat Retainer Berjenjang + Ad Spend & Biaya API/Token AI terpisah (pass-through ala Gartner).",
    adaptasiMazarin: "Langganan Operasional MOS [3a/3b]: uji kreatif mingguan, optimasi iklan/konten, CS/CRM; biaya API & iklan transparan terpisah.",
  },
  {
    lapis: "LAPIS 4",
    nama: "Outcome / Performance Bonus",
    warna: "#D97706",
    warnaSoft: "#FEF3C7",
    polaGlobal: "Hybrid Base + Performance Share (McKinsey: tren hingga 25%+ porsi fee berbasis hasil terverifikasi).",
    modelTagih: "Biaya Tetap + Bonus Variabel di atas garis dasar 8–12 minggu (dengan batas atas / cap).",
    adaptasiMazarin: "Bonus Kinerja [3c]: hanya dibuka untuk klien dengan data kasir bersih, SLA CS terjaga, dan baseline disepakati tertulis.",
  },
];

export const AI_POD_ROLES: PodRole[] = [
  {
    peran: "1. Growth Architect / Strategist",
    badge: "1 Manusia · Posisi Karvien",
    warna: "#0F2A3D",
    fokusManusia: "Memegang strategi penawaran, hitungan margin, batas risiko, keputusan scale/kill, dan hubungan dengan owner klien.",
    dukunganSwarm: ["mos-strategist", "mos-product-lab", "mos-riset-pasar", "mos-promo-event", "mos-orchestrator"],
  },
  {
    peran: "2. AI Orchestrator & RevOps Engineer",
    badge: "1 Manusia · Rekrutmen Kunci #1",
    warna: "#0284C7",
    fokusManusia: "Merawat Unified Data Layer (MAIE, CRM, Kasir, Meta CAPI, KirimDev, Repliz), memperbaiki alur otomasi, & menjaga data bersih.",
    dukunganSwarm: ["mos-implementor", "mos-automation", "mos-performance", "mos-advertiser", "mos-integrator"],
  },
  {
    peran: "3. Creative Director / Editor-in-Chief",
    badge: "1 Manusia · Rekrutmen Kunci #2",
    warna: "#7C3AED",
    fokusManusia: "Naik dari tukang eksekusi menjadi kurator rasa, budaya, & empati: memilih sudut pemenang, menjaga suara anti-slop, & memoles video unggulan.",
    dukunganSwarm: ["mos-copywriter", "mos-storyteller", "mos-content-ops", "mos-halal-threads-octopus", "mos-sales-force"],
  },
  {
    peran: "4. QA & Compliance Layer (0 Token)",
    badge: "Otomatis Deterministik",
    warna: "#059669",
    fokusManusia: "Berjalan otomatis sebelum masuk mata manusia: menyaring kamus klien, isolasi downsell, klaim sensitif, dan kesiapan aset.",
    dukunganSwarm: ["content_guardrails.py", "cek-kamus.mjs", "audit_sharia_and_platform_compliance", "cek_kesiapan_produksi.py"],
  },
];

export const AGENCY_UPGRADES: AgencyUpgrade[] = [
  {
    prioritas: "P1",
    judul: "1. Meta CAPI Offline / CRM Conversion Feedback Loop",
    masalahLama: "Algoritma Meta hanya belajar mengejar 'chat murah', belum tahu siapa yang benar-benar HQL atau Lunas di kasir.",
    caraMazarin: "Kirim balik sinyal QualifiedLead (HQL) & Purchase (Lunas) dari CRM/Kasir ke Meta CAPI agar iklan otomatis memburu pembeli sungguhan.",
    warna: "#DC2626",
  },
  {
    prioritas: "P1",
    judul: "2. Creative Intelligence Tagging Otomatis (Ala Motion / Atria)",
    masalahLama: "Tahu iklan mana menang, tapi belum otomatis memetakan DNA elemen (CEP, tipe hook, visual) pemenang lintas minggu.",
    caraMazarin: "Tambah kolom baku di master kreatif & rekap mingguan: CEP, Hook_Type, Visual_Format, Offer_Type, 3s_Hook_Rate, CPQL, Closing.",
    warna: "#DC2626",
  },
  {
    prioritas: "P1",
    judul: "3. Pisah Biaya Setup + AI Compute Pass-Through",
    masalahLama: "Margin agensi tergerus oleh beban onboarding bulan pertama dan naiknya biaya token/API AI saat volume klien tumbuh.",
    caraMazarin: "Pisahkan penawaran jadi 3 pos: Biaya Pasang MOS sekali bayar, Retainer Operasional, dan biaya Ad Spend + API/Token AI terpisah.",
    warna: "#DC2626",
  },
  {
    prioritas: "P2",
    judul: "4. Productized Funnel Leak Audit (Mesin Leads B2B Mazarin)",
    masalahLama: "Akuisisi klien B2B Mazarin masih banyak mengandalkan obrolan manual dari nol.",
    caraMazarin: "Bangun Kalkulator Kebocoran Funnel 2 Menit → Audit 7 Hari Berbayar (semi-otomatis radar MOS) → Proyek Pasang MOS.",
    warna: "#D97706",
  },
  {
    prioritas: "P2",
    judul: "5. Meja Persetujuan 1-Klik (Anti Review Bottleneck)",
    masalahLama: "Kemacetan terbesar agensi AI bukan membuat draf, melainkan antrean review manusia yang tersebar di banyak tempat.",
    caraMazarin: "Kumpulkan draf yang sudah lolos saringan mesin ke 1 layar ringkas (Setuju / Revisi) agar waktu tinjau owner turun drastis.",
    warna: "#D97706",
  },
  {
    prioritas: "P2",
    judul: "6. Paket Tambahan GEO / AEO + Local AI Search",
    masalahLama: "Makin banyak calon pembeli bertanya ke ChatGPT, Gemini, dan Google Maps sebelum menghubungi klinik, travel, atau B2B.",
    caraMazarin: "Optimasi Google Business Profile + sistem koleksi ulasan asli (4,2–4,7★) + konten otoritas terstruktur agar direkomendasikan AI.",
    warna: "#D97706",
  },
  {
    prioritas: "P3",
    judul: "7. SaaS-Enabled Client Portal di MOS Web (Moat Retensi)",
    masalahLama: "Klien agensi biasa mudah berhenti setelah 3 bulan karena merasa tidak memegang aset sistem jangka panjang.",
    caraMazarin: "Jadikan MOS Web ruang komando harian klien (Kartu Skor, Laporan Harian, Rapat Mingguan, Kit Klien) sehingga retensi naik alami.",
    warna: "#0284C7",
  },
];

export const ROADMAP_90_HARI: RoadmapTahap[] = [
  {
    periode: "Hari 1–30",
    tema: "Kunci Margin & Sinyal Kasir",
    warna: "#0284C7",
    langkah: [
      "Finalisasi struktur harga 3 lapis Mazarin (Setup Fee + Retainer + AI Compute Pass-Through) via mos-product-lab.",
      "Pilot Meta CAPI Offline/CRM Conversion (HQL & Lunas) di 1 klien terpadat datanya untuk uji dampak ke CPQL.",
      "Pasang tag Creative Intelligence (CEP, Hook_Type, Visual_Format) di rekap mingguan.",
    ],
  },
  {
    periode: "Hari 31–60",
    tema: "Pangkas Review & Pintu Masuk B2B",
    warna: "#7C3AED",
    langkah: [
      "Luncurkan Kalkulator Audit Kebocoran Funnel + skema Audit 7 Hari Berbayar sebagai mesin leads Mazarin.",
      "Uji coba Meja Persetujuan 1-Klik untuk draf konten & iklan (PAUSED) agar antrean tinjau cepat bersih.",
    ],
  },
  {
    periode: "Hari 61–90",
    tema: "Skala AI-Native Pod & GEO/Local AI",
    warna: "#059669",
    langkah: [
      "Siapkan SOP rekrutmen Pod #1 (AI Orchestrator/RevOps) atau Pod #2 (Creative Curator) saat melampaui kapasitas solo.",
      "Tambahkan modul Local AI Search / GEO & Review Engine untuk klien klinik, spa, studio, dan umrah.",
    ],
  },
];
