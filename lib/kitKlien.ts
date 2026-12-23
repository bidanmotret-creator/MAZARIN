export type StatusBukti = "Terlihat" | "Dugaan" | "Belum ada" | "";

export type SlidePitch = {
  no: number;
  judul: string;
  subjudul: string;
  poin: string[];
  catatan?: string;
  opsi?: { nama: string; cocok: string; hasil: string }[];
};

export const STATUS_BUKTI_OPSI: StatusBukti[] = ["Terlihat", "Dugaan", "Belum ada"];

export const KPI_AWAL = [
  { id: "k1", kategori: "Trafik & Konten", nama: "Jumlah konten tayang", satuan: "konten" },
  { id: "k2", kategori: "Trafik & Konten", nama: "Chat masuk dari konten organik", satuan: "chat" },
  { id: "k3", kategori: "Iklan", nama: "Total belanja iklan", satuan: "Rp" },
  { id: "k4", kategori: "Iklan", nama: "Chat masuk dari iklan", satuan: "chat" },
  { id: "k5", kategori: "Iklan", nama: "Biaya per chat", satuan: "Rp" },
  { id: "k6", kategori: "Kualitas Lead", nama: "Jumlah chat berkualitas", satuan: "chat" },
  { id: "k7", kategori: "Kualitas Lead", nama: "Biaya per chat berkualitas", satuan: "Rp" },
  { id: "k8", kategori: "CS & Tindak Lanjut", nama: "Kecepatan balas rata-rata", satuan: "menit" },
  { id: "k9", kategori: "CS & Tindak Lanjut", nama: "Lead menggantung (belum ditindaklanjuti)", satuan: "chat" },
  { id: "k10", kategori: "Penjualan", nama: "Jumlah order lunas (iklan + organik)", satuan: "order" },
  { id: "k11", kategori: "Penjualan", nama: "Tingkat closing", satuan: "%" },
  { id: "k12", kategori: "Penjualan", nama: "Nilai rata-rata pesanan", satuan: "Rp" },
  { id: "k13", kategori: "Profit & Ulang", nama: "Omzet terlacak / total omzet", satuan: "Rp" },
  { id: "k14", kategori: "Profit & Ulang", nama: "Jumlah pembelian ulang (repeat order)", satuan: "order" },
  { id: "k15", kategori: "Profit & Ulang", nama: "ROAS berdasarkan kasir (bila data siap)", satuan: "x" },
];

export const KLAIM_TERLARANG = [
  "Janji hasil pasti 100% atau waktu instan tanpa bukti.",
  "Klaim kesehatan/BPOM/Halal tanpa dasar izin resmi.",
  "Kelangkaan atau hitung mundur palsu (kuota tidak riil).",
  "Perbandingan menjatuhkan pesaing secara tidak etis.",
  "Menampilkan harga paket downsell secara terbuka di iklan/caption.",
];

export const CHECKLIST_PRA_TAYANG = [
  "Tautan dan kode sumber diuji dengan akun pribadi sampai masuk CRM/Sheets.",
  "Admin/CS siap membalas sesuai skrip dan target waktu respons.",
  "Materi bebas klaim terlarang dan tidak membocorkan harga downsell.",
];

export const PITCH_SLIDES: SlidePitch[] = [
  {
    no: 1,
    judul: "Menghubungkan Konten, Iklan, dan Chat Menjadi Penjualan Terukur",
    subjudul: "Pendekatan Mazarin Digital untuk Bisnis Baru",
    poin: [
      "Kami tidak datang menjual sekadar jumlah posting atau traffic.",
      "Kami membantu merapikan jalur dari orang mengenal brand sampai uang masuk di kasir.",
      "Semua keputusan berbasis data nyata, bukan tebakan atau perasaan.",
    ],
    catatan: "Buka dengan santai: fokus pada tujuan bisnis klien, bukan pamer jargon.",
  },
  {
    no: 2,
    judul: "4 Masalah yang Paling Sering Menguras Waktu & Uang",
    subjudul: "Cermin Masalah Pemilik Bisnis",
    poin: [
      "Konten jalan rutin, tetapi tidak jelas mana yang mendatangkan pembeli.",
      "Iklan ramai chat, tetapi tingkat closing rendah atau belum balik modal.",
      "CS kewalahan atau lambat balas, tindak lanjut tercecer di WhatsApp.",
      "Laporan ramai grafik, tetapi tidak nyambung ke data kasir nyata.",
    ],
    catatan: "Tanyakan: 'Dari 4 titik ini, mana yang paling terasa sekarang di bisnis Bapak/Ibu?'",
  },
  {
    no: 3,
    judul: "Perbedaan Kami: Satu Sistem Terpadu",
    subjudul: "Penawaran → Konten & Iklan → CRM/CS → Kasir & Kartu Skor",
    poin: [
      "Iklan terbaik pun tetap bocor bila penawarannya kurang tajam atau CS lambat balas.",
      "Kami menyatukan 4 jalur yang biasanya berjalan sendiri-sendiri.",
      "Setiap minggu dibaca bersama lewat Kartu Skor agar mudah tahu titik perbaikannya.",
    ],
  },
  {
    no: 4,
    judul: "Cara Kerja 4 Gerbang (Tanpa Langsung Bakar Budget)",
    subjudul: "Bertahap Sesuai Kesiapan Bisnis",
    poin: [
      "Tahap 1 — Fondasi & Arah: cek kecocokan produk-pembeli, margin bersih, kapasitas harian, Kanvas Penawaran, & Lembar Arah.",
      "Tahap 2 — Pipa Konten & Pelacakan: siapkan konten rutin + tautan berkode sumber sampai masuk CRM/Sheets.",
      "Tahap 3 — Uji Kecil (Micro-Testing): uji sudut pesan dan penawaran dengan anggaran kecil yang aman.",
      "Tahap 4 — Konsolidasi & Scale-Up: perbesar anggaran bertahap hanya pada materi yang terbukti menghasilkan penjualan.",
    ],
  },
  {
    no: 5,
    judul: "4 Dokumen Fondasi yang Kita Isi Bersama",
    subjudul: "Sumber Kebenaran Bersama",
    poin: [
      "1. Borang Kecocokan Produk & Pembeli",
      "2. Kanvas Penawaran (9 Kotak) & Batas Promo",
      "3. Lembar Arah & Fokus 90 Hari",
      "4. Kartu Skor & Kesepakatan Aturan Main",
    ],
    catatan: "Dengan 4 dokumen ini, kita tidak lagi berdebat berdasarkan perasaan.",
  },
  {
    no: 6,
    judul: "Transparansi & Pembagian Peran yang Jelas",
    subjudul: "Kendali Penuh Tetap di Pemilik Bisnis",
    poin: [
      "Akun, data, harga, promo, dan persetujuan pengaktifan/kenaikan anggaran iklan tetap di tangan pemilik.",
      "Peran Mazarin: strategi, arahan/produksi konten, uji iklan, pelacakan, dan evaluasi mingguan.",
      "Peran Klien: bahan mentah produk/proses, kualitas produk, stok, pencatatan kasir, dan kecepatan balas CS.",
    ],
  },
  {
    no: 7,
    judul: "3 Opsi Kerja Sama (Sesuai Kesiapan Bisnis)",
    subjudul: "Pilih Tahap yang Paling Masuk Akal Sekarang",
    poin: [],
    opsi: [
      {
        nama: "1. Diagnosa & Pemetaan (Pintu Masuk)",
        cocok: "Data masih tercecer / belum yakin siap iklan",
        hasil: "Pengisian 4 dokumen fondasi + rekomendasi prioritas",
      },
      {
        nama: "2. Sistem Konten, CRM & Otomasi Dasar",
        cocok: "Ingin trafik organik & penangkapan chat rapi dulu",
        hasil: "Kalender konten, tautan berkode sumber, alur CS & Kartu Skor",
      },
      {
        nama: "3. Full-Funnel Performance Marketing",
        cocok: "Unit ekonomi sehat, bukti produk ada, kapasitas siap",
        hasil: "Konten + iklan berbayar + eksperimen kreatif + rekonsiliasi kasir + rapat mingguan",
      },
    ],
    catatan: "Nilai investasi disesuaikan dengan skala dan kebutuhan resmi klien.",
  },
  {
    no: 8,
    judul: "3 Hal yang Sengaja Tidak Kami Janjikan",
    subjudul: "Kejujuran Profesional Sejak Awal",
    poin: [
      "Tidak menjanjikan omzet atau ROAS pasti tanpa data margin, bukti produk, dan kesiapan CS (kami memakai target bersyarat).",
      "Tidak mengaktifkan atau menaikkan anggaran iklan tanpa persetujuan eksplisit pemilik bisnis.",
      "Tidak memakai testimoni rekayasa, akun palsu, atau klaim berlebihan yang berisiko bagi reputasi brand.",
    ],
  },
  {
    no: 9,
    judul: "Satu Langkah Berikutnya yang Aman",
    subjudul: "Mulai dari Pemetaan, Bukan Tebakan",
    poin: [
      "Jadwalkan 1 sesi singkat untuk mengisi bersama 4 Dokumen Fondasi.",
      "Cek kecocokan produk, hitungan untung per pesanan, dan kapasitas CS terlebih dahulu.",
      "Dari sana akan terlihat jelas apakah bisnis siap langsung uji iklan atau perlu dirapikan dulu.",
    ],
    catatan: "Tutup ringan: 'Kapan waktu paling nyaman minggu ini untuk kita isi bareng 4 dokumen awalnya?'",
  },
];

export const GLOSARIUM_MARKETING = [
  { istilah: "PMF (Product-Market Fit)", arti: "Kondisi saat produk benar-benar memecahkan masalah pasar dan pembeli mau membayar berulang." },
  { istilah: "ICP (Ideal Customer Profile)", arti: "Profil satu kelompok pembeli utama yang paling cepat beli dan paling menguntungkan." },
  { istilah: "COGS (HPP)", arti: "Biaya pokok barang atau produksi per unit/pesanan." },
  { istilah: "AOV (Average Order Value)", arti: "Nilai rata-rata setiap transaksi/pesanan." },
  { istilah: "Contribution Margin", arti: "AOV − COGS − Biaya Pemasaran (sisa uang riil per pesanan sebelum biaya tetap)." },
  { istilah: "TOFU / MOFU / BOFU", arti: "Kenalkan (Top) → Yakinkan (Middle) → Tuai (Bottom) dalam perjalanan pembeli." },
  { istilah: "CPL / CPQL", arti: "Biaya per chat/lead (CPL) dan biaya per chat yang benar-benar berkualitas (CPQL)." },
  { istilah: "CAC & LTV", arti: "Biaya mendapatkan 1 pelanggan baru (CAC) vs total nilai keuntungan pelanggan tersebut (LTV). Ideal LTV:CAC ≥ 3:1." },
  { istilah: "Payback Period", arti: "Berapa lama modal akuisisi/iklan kembali menjadi kas bersih." },
  { istilah: "CVR (Conversion Rate)", arti: "Persentase perpindahan tahap di funnel (Klik → Chat → Closing → Repeat)." },
  { istilah: "ROAS", arti: "Perbandingan omzet yang masuk terhadap belanja iklan (lebih akurat dihitung dari kasir)." },
  { istilah: "SLA (Response Time)", arti: "Standar batas waktu maksimal CS membalas chat pelanggan yang masuk." },
  { istilah: "Kill Rules / Stop-Loss", arti: "Kriteria jelas kapan iklan/promo wajib dihentikan atau direvisi." },
  { istilah: "Post-Mortem", arti: "Evaluasi setelah kampanye selesai untuk mencatat apa yang berhasil dan gagal." },
];
