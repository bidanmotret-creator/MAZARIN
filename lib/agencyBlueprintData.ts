export interface AgencyTier {
  lapis: string;
  nama: string;
  warna: string;
  warnaSoft: string;
  kenapaPenting: string;
  caraTagih: string;
  contohDiMazarin: string;
}

export interface PodRole {
  peran: string;
  badge: string;
  warna: string;
  tugasHarianManusia: string;
  dibantuOleh: string[];
}

export interface AgencyUpgrade {
  prioritas: "WAJIB DULU" | "TAHAP 2" | "SKALA";
  judul: string;
  masalahSekarang: string;
  langkahDiMazarin: string;
  warna: string;
}

export interface RoadmapTahap {
  periode: string;
  tema: string;
  warna: string;
  langkah: string[];
}

export interface KisahAgency {
  id: string;
  nomor: string;
  labelTopik: string;
  emoji: string;
  warna: string;
  warnaSoft: string;
  judul: string;
  adegan: string;
  caraLama: string;
  caraMazarin: string;
  pelajaranInti: string;
}

export const KISAH_AGENCY_LIST: KisahAgency[] = [
  {
    id: "kisah-harga-4-tahap",
    nomor: "CERITA #1",
    labelTopik: "4 Tahap Layanan & Harga",
    emoji: "💰",
    warna: "#7C3AED",
    warnaSoft: "#F3E8FF",
    judul: "Kenapa Harga 1 Paket Bulanan Bikin Agensi Rugi Saat Klien Makin Ramai",
    adegan:
      "Sebuah klinik ibu & bayi meminta agensi memasang iklan, merapikan chat WA, dan menyambungkan laporan kasir. Di bulan pertama, tim agensi lembur 3 minggu membangun semua sistem dari nol — tapi semuanya digratiskan demi mengunci biaya bulanan tetap. Bulan ke-2 iklan berhasil besar dan chat WA naik 4× lipat, namun tagihan token AI & API WA ikut melonjak dan memakan separuh keuntungan agensi. Bulan ke-3, setelah sistem rapi, klien berhenti karena merasa sudah bisa jalan sendiri.",
    caraLama:
      "Semua digabung jadi 1 harga bulanan: pasang sistem digratiskan, biaya token AI ditanggung agensi, lalu rugi saat klien ramai atau berhenti lebih cepat.",
    caraMazarin:
      "Dipecah jujur sejak awal: (1) Audit 7 Hari berbayar ringan agar klien lihat titik bocornya, (2) Biaya Pasang Sistem MOS sekali bayar di depan, (3) Jasa Bulanan tetap + saldo iklan & biaya API AI/WA dibayar terpisah oleh klien, (4) Bonus bagi hasil baru dibuka setelah data kasir 3 bulan rapi.",
    pelajaranInti:
      "Biaya pasang adalah aset permanen klien, bukan bonus gratisan. Dengan memisahkan biaya pasang dan biaya AI, Mazarin untung sehat sejak bulan pertama dan makin aman saat klien tumbuh besar.",
  },
  {
    id: "kisah-sehari-pod-3-orang",
    nomor: "CERITA #2",
    labelTopik: "Tim Ramping 3 Orang + 16 Asisten AI",
    emoji: "⚡",
    warna: "#0284C7",
    warnaSoft: "#E0F2FE",
    judul: "Pukul 08.00–09.15 Pagi: Bagaimana 3 Orang + AI Mengawal 8 Bisnis Sekaligus",
    adegan:
      "Pukul 08.00 pagi, program radar MOS otomatis membaca angka iklan, kecepatan balas WA, dan stok konten 8 klien (tanpa harus membuka 8 file secara manual). Muncul 1 lampu merah: biaya chat iklan pijat GTM di satu klinik naik dan stok video tinggal 2 hari. Dulu, menyelesaikan masalah ini butuh rapat 1 jam, nunggu copywriter 2 hari, nunggu desainer 2 hari, lalu baru revisi.",
    caraLama:
      "Tim terpecah per tugas (admin, penulis, desainer, pemasang iklan) bekerja berurutan secara lambat. Tambah 4 klien berarti harus rekrut 5 karyawan baru.",
    caraMazarin:
      "Pod 3 orang bergerak serempak: (1) Penjaga Data & Otomasi baca temuan radar lalu meminta asisten AI menyiapkan 3 sudut baru & draf iklan status PAUSED; (2) Penjaga Rasa & Visual memoles bahasa draf dalam 20 menit agar hangat seperti ibu sungguhan; (3) Pengawas Otomatis mengecek kamus & aturan dalam 3 detik; (4) Pukul 09.15, Otak Strategi cukup buka 1 layar persetujuan lalu ketuk Setuju.",
    pelajaranInti:
      "AI mengerjakan 80% pekerjaan ulang-alik yang melelahkan, sementara 3 manusia fokus pada 20% yang paling mahal: arah strategi, rasa manusiawi, dan ketuk palu keputusan.",
  },
  {
    id: "kisah-pembeli-lunas-capi",
    nomor: "CERITA #3",
    labelTopik: "Data Kasir Balik ke Meta & Resep Iklan Menang",
    emoji: "🎯",
    warna: "#059669",
    warnaSoft: "#D1FAE5",
    judul: "Dari 100 Chat 'Tanya Harga Doang' Menjadi Pembeli Lunas yang Betah Berlangganan",
    adegan:
      "Sebuah usaha aqiqah dan travel umrah gembira melihat laporan iklan: 100 chat WA masuk dalam seminggu dengan biaya murah Rp7.000/chat. Namun CS kelelahan karena 85 orang hanya menanyakan daftar harga lalu menghilang. Agensi lama tetap menyarankan naik budget karena di layar Meta angkanya terlihat murah.",
    caraLama:
      "Menilai iklan cuma dari chat murah di Ads Manager tanpa melihat kasir — algoritma Meta pun terus mengirim tipe orang yang cuma suka klik & tanya harga.",
    caraMazarin:
      "Lewat Kode Leads dan data kasir, Mazarin menemukan iklan A murah tapi nol closing, sedangkan iklan B (biaya chat Rp14.000) menghasilkan 6 transaksi lunas. Data pembeli lunas dikirim balik ke Meta (Meta CAPI) agar iklan mencari orang yang sanggup bayar, 'resep' iklan B dicatat untuk diulang, dan klien melihat bukti omzet bersihnya langsung di Kartu Skor web MOS.",
    pelajaranInti:
      "Klien tidak membayar kita untuk 100 chat murah, melainkan untuk omzet lunas yang terlacak jelas. Saat klien melihat bukti itu di rumah kerja MOS setiap minggu, mereka jauh lebih betah bertahan jangka panjang.",
  },
];

export const AGENCY_TIERS: AgencyTier[] = [
  {
    lapis: "TAHAP 1",
    nama: "Pintu Masuk: Cek Bocor & Audit Berbayar",
    warna: "#0284C7",
    warnaSoft: "#E0F2FE",
    kenapaPenting:
      "Calon klien bisnis jarang langsung berani bayar jasa mahal saat baru kenal. Mereka jauh lebih nyaman kalau diajak mengecek dulu di mana letak bocornya iklan dan CS mereka.",
    caraTagih: "Kuis cek mandiri (Gratis) → Audit mendalam 7 hari (Biaya tetap ringan).",
    contohDiMazarin:
      "Kuis 2 menit 'Cek Di Mana Omzet Iklanmu Bocor' → berlanjut ke Sesi Audit 7 Hari berbayar yang dibantu radar MOS.",
  },
  {
    lapis: "TAHAP 2",
    nama: "Biaya Pasang Sistem di Awal (Sekali Bayar)",
    warna: "#7C3AED",
    warnaSoft: "#F3E8FF",
    kenapaPenting:
      "Menyambungkan iklan ke WA, merapikan data kasir, melatih bot CS, dan memasang web MOS itu kerja berat dan jadi aset jangka panjang klien. Kalau digratiskan di bulan pertama, agensi sering rugi tenaga.",
    caraTagih: "Tagih terpisah sekali bayar di depan (proyek pasang 4 minggu, hasil serah terima jelas).",
    contohDiMazarin:
      "Proyek Pasang Sistem MOS 4 Minggu: pasang web MOS, Kode Leads, bot CS/CRM, pelacakan kasir, panduan suara, & 10 momen pembeli.",
  },
  {
    lapis: "TAHAP 3",
    nama: "Langganan Bulanan + Biaya AI/Iklan Terpisah",
    warna: "#059669",
    warnaSoft: "#D1FAE5",
    kenapaPenting:
      "Saat chat klien membludak dan produksi video AI makin banyak, biaya token AI & API WA ikut naik. Kalau dicampur ke biaya bulanan yang tetap, untung agensi malah tergerus saat klien makin ramai.",
    caraTagih:
      "Biaya jasa bulanan tetap (sesuai jumlah kanal & jumlah uji iklan) + saldo iklan & biaya token AI/WA dibayar terpisah secara transparan.",
    contohDiMazarin:
      "Paket Langganan Operasional MOS: kita urus uji iklan rutin, konten, & kawal CS mingguan; saldo iklan + biaya API AI/WA ditanggung klien.",
  },
  {
    lapis: "TAHAP 4",
    nama: "Bonus Bagi Hasil (Hanya Jika Data Sudah Rapi)",
    warna: "#D97706",
    warnaSoft: "#FEF3C7",
    kenapaPenting:
      "Klien besar suka agensi yang ikut merasakan hasil. Tapi bagi hasil baru aman dilakukan kalau angka kasir sudah bersih dan tim CS klien memang cepat membalas chat.",
    caraTagih:
      "Biaya bulanan tetap + bonus persenan HANYA dari kenaikan omzet di atas rata-rata 2–3 bulan awal (ada batas atas yang disepakati).",
    contohDiMazarin:
      "Bonus Kinerja Tambahan: baru dibuka setelah data kasir 8–12 minggu rapi, SLA balas CS < 10 menit, dan target dasar ditulis di kontrak.",
  },
];

export const AI_POD_ROLES: PodRole[] = [
  {
    peran: "1. Otak Strategi & Pemimpin Klien",
    badge: "1 Orang · Posisi Anda Sekarang",
    warna: "#0F2A3D",
    tugasHarianManusia:
      "Menentukan arah jualan, mengecek hitungan untung-rugi, memutuskan iklan mana yang lanjut atau dimatikan, serta berdiskusi langsung dengan pemilik bisnis klien.",
    dibantuOleh: ["mos-strategist", "mos-product-lab", "mos-riset-pasar", "mos-promo-event", "mos-orchestrator"],
  },
  {
    peran: "2. Penjaga Data, Iklan & Otomasi",
    badge: "1 Orang · Rekrutmen Pertama",
    warna: "#0284C7",
    tugasHarianManusia:
      "Merapikan sambungan iklan ke WA dan kasir, memasang draf iklan di Ads Manager, memastikan angka Kartu Skor masuk tepat waktu, dan merawat mesin otomasi.",
    dibantuOleh: ["mos-implementor", "mos-automation", "mos-performance", "mos-advertiser", "mos-integrator"],
  },
  {
    peran: "3. Penjaga Rasa, Cerita & Visual",
    badge: "1 Orang · Rekrutmen Kedua",
    warna: "#7C3AED",
    tugasHarianManusia:
      "Bukan mengetik dan mendesain dari nol satu per satu — melainkan memilih ide terbaik dari draf AI, memoles bahasanya agar terasa seperti manusia sungguhan, dan menjaga mutu video/poster.",
    dibantuOleh: ["mos-copywriter", "mos-storyteller", "mos-content-ops", "mos-halal-threads-octopus", "mos-sales-force"],
  },
  {
    peran: "4. Pengawas Otomatis (Tanpa Biaya Token)",
    badge: "Program Pengecek Otomatis",
    warna: "#059669",
    tugasHarianManusia:
      "Program kecil yang berjalan otomatis sebelum berkas sampai ke meja Anda: memeriksa apakah ada kata terlarang, klaim berlebihan, salah format, atau kebocoran harga rahasia.",
    dibantuOleh: ["content_guardrails.py", "cek-kamus.mjs", "audit_sharia_and_platform_compliance", "cek_kesiapan_produksi.py"],
  },
];

export const AGENCY_UPGRADES: AgencyUpgrade[] = [
  {
    prioritas: "WAJIB DULU",
    judul: "1. Kirim Data Pembeli Lunas Balik ke Meta (Meta CAPI)",
    masalahSekarang:
      "Sekarang Meta hanya tahu siapa yang klik tombol WA — makanya iklan sering mengundang orang yang sekadar tanya harga lalu menghilang.",
    langkahDiMazarin:
      "Kirim balik data orang yang lolos saringan CS dan benar-benar bayar di kasir ke Meta (lewat Meta CAPI), supaya algoritma Meta otomatis mencari calon pembeli yang memang sanggup bayar.",
    warna: "#DC2626",
  },
  {
    prioritas: "WAJIB DULU",
    judul: "2. Catat 'Resep' Iklan Pemenang Secara Rapi",
    masalahSekarang:
      "Kita sering tahu 'iklan A murah', tapi belum mencatat resep pastinya (momen apa, 3 detik pembukanya apa, bentuk visualnya apa) sehingga sulit diulang minggu depan.",
    langkahDiMazarin:
      "Tambahkan label resep di laporan mingguan: momen pembeli, gaya pembuka 3 detik, jenis visual, jenis promo, biaya lead berkualitas, dan jumlah lunas.",
    warna: "#DC2626",
  },
  {
    prioritas: "WAJIB DULU",
    judul: "3. Pisahkan Biaya Pasang, Bulanan, dan Biaya Token AI",
    masalahSekarang:
      "Beban pasang sistem di bulan pertama sangat berat, dan makin sukses klien makin besar biaya token AI/WA. Kalau semua jadi satu harga bulanan, untung agensi tergerus.",
    langkahDiMazarin:
      "Pecah penawaran klien jadi 3 pos yang jujur & jelas: (1) Biaya Pasang Awal sekali bayar, (2) Jasa Bulanan tetap, (3) Saldo iklan & biaya API AI/WA dibayar terpisah.",
    warna: "#DC2626",
  },
  {
    prioritas: "TAHAP 2",
    judul: "4. Bikin Pintu Masuk Otomatis untuk Cari Klien Mazarin Sendiri",
    masalahSekarang:
      "Mencari klien baru untuk Mazarin masih banyak mengandalkan penjelasan panjang secara manual dari awal.",
    langkahDiMazarin:
      "Buat kuis singkat 2 menit 'Cek Di Mana Omzet Iklanmu Bocor' → arahkan ke Audit 7 Hari berbayar ringan (dikerjakan mesin radar MOS) → baru tawarkan pasang sistem penuh.",
    warna: "#D97706",
  },
  {
    prioritas: "TAHAP 2",
    judul: "5. Satukan Persetujuan di 1 Layar (Biar Pemilik Tidak Pusing)",
    masalahSekarang:
      "Masalah terbesar agensi AI bukan lambat membuat draf, tapi pemilik kewalahan meninjau puluhan draf konten dan iklan yang tersebar di banyak chat dan folder.",
    langkahDiMazarin:
      "Kumpulkan semua draf yang sudah lolos pemeriksaan otomatis ke 1 layar ringkas (atau pesan Telegram ber-tombol): pemilik cukup klik Setuju atau Minta Revisi.",
    warna: "#D97706",
  },
  {
    prioritas: "TAHAP 2",
    judul: "6. Tambah Layanan Muncul di Pencarian AI & Google Maps",
    masalahSekarang:
      "Makin banyak calon pembeli bertanya ke ChatGPT, Gemini, dan Google Maps sebelum memilih klinik, spa bayi, aqiqah, atau travel umrah.",
    langkahDiMazarin:
      "Tawarkan paket tambahan merapikan Google Maps, mengumpulkan ulasan asli pelanggan (target 4,2–4,7 bintang), dan konten tanya-jawab agar brand klien direkomendasikan AI.",
    warna: "#D97706",
  },
  {
    prioritas: "SKALA",
    judul: "7. Jadikan Web MOS 'Rumah Kerja Harian' Klien",
    masalahSekarang:
      "Klien agensi biasa gampang berhenti setelah 2–3 bulan karena merasa bisa cari admin sendiri.",
    langkahDiMazarin:
      "Biasakan klien membuka Kartu Skor, Laporan Harian, dan Rapat Mingguan di web MOS. Saat seluruh sejarah data bisnis mereka rapi di sana, klien jauh lebih betah bertahan jangka panjang.",
    warna: "#0284C7",
  },
];

export const ROADMAP_90_HARI: RoadmapTahap[] = [
  {
    periode: "Bulan 1 (Hari 1–30)",
    tema: "Amankan Untung & Data Pembeli Asli",
    warna: "#0284C7",
    langkah: [
      "Rapikan daftar harga Mazarin jadi 3 pos terpisah: Biaya Pasang Awal, Jasa Bulanan, dan Biaya Iklan/AI terpisah.",
      "Coba kirim data pembeli lunas balik ke Meta (Meta CAPI) pada 1 klien dulu (mis. Asiyah) untuk melihat dampaknya ke kualitas chat.",
      "Mulai catat 'resep iklan menang' (momen, pembuka 3 detik, bentuk visual) di rekap mingguan.",
    ],
  },
  {
    periode: "Bulan 2 (Hari 31–60)",
    tema: "Hemat Waktu Review & Buka Mesin Klien Baru",
    warna: "#7C3AED",
    langkah: [
      "Luncurkan Kuis Cek Kebocoran Funnel 2 Menit + paket Audit 7 Hari berbayar sebagai pintu masuk klien baru Mazarin.",
      "Rapikan alur persetujuan draf konten & iklan (status PAUSED) ke 1 layar ringkas agar waktu tinjau jauh lebih cepat.",
    ],
  },
  {
    periode: "Bulan 3 (Hari 61–90)",
    tema: "Siapkan Tim Ramping & Layanan Pencarian Lokal",
    warna: "#059669",
    langkah: [
      "Saat jumlah klien mulai melewati batas tenaga sendiri, rekrut 1 orang dulu: Penjaga Data & Otomasi atau Penjaga Rasa & Visual.",
      "Tambahkan layanan Google Maps, Mesin Ulasan Asli, & Pencarian AI untuk klien klinik, spa, studio, dan umrah.",
    ],
  },
];
