export type FunnelStage = "TOFU" | "MOFU" | "BOFU" | "REPEAT";
export type CampaignRole = "TRAFFIC" | "PROFIT";
export type PosisiMazarin = "ARSITEK_MANAGER" | "SUPERVISOR_MENTOR" | "EKSEKUTOR_SPESIALIS";

export type MentorTourStep = {
  no: number;
  judul: string;
  pesanMentor: string;
  aksi: string;
  targetTab: "flowchart" | "klien" | "matriks" | "role" | "diagnosa";
  targetId: string;
  tombolLabel: string;
};

export type PerbaikanItem = {
  no: number;
  temuan: string;
  perbaikan: string;
  dampak: string;
};

export type PosisiTier = {
  id: PosisiMazarin;
  kode: string;
  judul: string;
  peranLabel: string;
  warna: "navy" | "amber" | "emerald";
  fokus: string;
  ruangLingkup: string[];
  bukanTugasKami: string;
  alasanBernilaiTinggi: string;
};

export type KlienFramework = {
  kode: string;
  nama: string;
  sektor: string;
  kota: string;
  warna: "emerald" | "amber" | "navy" | "purple";
  audience: {
    who: string;
    whereChannel: string;
    whereLocation: string;
    whenMomentum: string;
  };
  product: {
    benefit: string;
    fitur: string;
    value: string;
    price: string;
  };
  posisiPesan: {
    bagi: string;
    daripada: string;
    mendingan: string;
  };
  campaignMap: {
    stage: FunnelStage;
    peran: CampaignRole;
    kuadran: "Quick Win" | "Big Bet";
    aksi: string;
    pemicu: string;
  }[];
  journey: {
    cold: string;
    warm: string;
    hot: string;
    newOrder: string;
    repeat: string;
    recommended: string;
  };
  pagarKhusus: string;
  gambarAsli?: { src: string; caption: string }[];
};

export type MatrixIdea = {
  id: string;
  judul: string;
  stage: FunnelStage;
  peran: CampaignRole;
  effort: number; // 1 (rendah) - 5 (tinggi)
  value: number; // 1 (rendah) - 5 (tinggi)
  format: string;
  catatan: string;
};

export type RoleSpec = {
  id: string;
  pilar: "Pengendali Utama" | "Marketing" | "Sales" | "AI & IT" | "Product Development";
  nama: string;
  ringkas: string;
  posisiMazarin: PosisiMazarin;
  posisiLabel: string;
  warna: "navy" | "emerald" | "amber" | "purple" | "teal";
  checklist: string[];
  kartuSkor: { metrik: string; target: string; batasMerah: string }[];
};

export const MENTOR_TOUR_STEPS: MentorTourStep[] = [
  {
    no: 1,
    judul: "Halo! Selamat Datang di Formula Winning Marketing Mazarin",
    pesanMentor:
      "Sebagai Mentor Mazarin, satu prinsip utama yang selalu kita pegang: jangan pernah mulai dari 'mau bikin konten atau iklan apa', melainkan mulai dari urutan 5W+1H — siapa pembelinya, kapan momentumnya, apa rumus posisinya, baru pilih campaign dan mesin eksekusinya.",
    aksi: "Lihat alur 5 lapis di tab Flowchart terlebih dahulu.",
    targetTab: "flowchart",
    targetId: "fw-sec-flowchart",
    tombolLabel: "Lihat Flowchart 5 Lapis ↓",
  },
  {
    no: 2,
    judul: "Kunci Mahal & Valuable: 3 Posisi Mazarin",
    pesanMentor:
      "Agensi murah biasanya mau mengerjakan semuanya sendiri sampai jadi admin serabutan. Mazarin berbeda: kita memegang kendali sebagai Arsitek & Manager, melatih tim klien sebagai Supervisor & Mentor, dan HANYA turun sebagai Eksekutor Spesialis di titik berdampak tinggi (Ads, AI/IT, & Arsitektur Campaign).",
    aksi: "Pelajari blok 3 Posisi Mazarin agar klien paham nilai strategis kita.",
    targetTab: "flowchart",
    targetId: "fw-sec-posisi",
    tombolLabel: "Lihat 3 Posisi Mazarin ↓",
  },
  {
    no: 3,
    judul: "Rumus Tajam: BAGI → DARIPADA → MENDINGAN",
    pesanMentor:
      "Banyak iklan gagal bukan karena setting teknisnya, tapi karena pesannya datar. Rumus BAGI–DARIPADA–MENDINGAN dari coretan Anda memaksa penawaran langsung membandingkan masalah lama dengan solusi nyata kita dalam satu napas.",
    aksi: "Buka tab Contoh Klien Asli untuk melihat rumus ini pada 4 klien aktif Mazarin.",
    targetTab: "klien",
    targetId: "fw-sec-bdm",
    tombolLabel: "Buka Rumus 4 Klien ↓",
  },
  {
    no: 4,
    judul: "Saklar Momentum: Kalender Event + Kondisi Ideal Pelanggan",
    pesanMentor:
      "Fase momentum bukan hanya soal tanggal kalender atau event musiman, tetapi juga kondisi ideal dari info pelanggan tervalidasi di CRM — mis. Aqiqah yang mendekati HPL lebih prioritas Panen, Newborn usia 4–15 hari, tiap layanan Baby Spa sesuai fase umurnya, hingga Bento for Kids mulai usia 1 tahun. Yang belum masuk fase idealnya dirawat di Isi Kolam (TOFU+MOFU), yang sudah masuk fase ideal langsung diprioritaskan Panen (BOFU+Repeat).",
    aksi: "Coba ubah Saklar Momentum & cek tabel kondisi ideal pelanggan di tab Matriks Campaign.",
    targetTab: "matriks",
    targetId: "fw-sec-momentum",
    tombolLabel: "Buka Saklar Momentum ↓",
  },
  {
    no: 5,
    judul: "Pilih Quick Wins Dulu, Matikan Money Pits",
    pesanMentor:
      "Di setiap level funnel, habiskan dulu kuadran Low Cost / High Value (Quick Wins). Baru masuk ke Big Bets setelah ada bukti data di kasir. Semua ide High Cost / Low Value wajib ditolak sejak awal.",
    aksi: "Tambah ide campaign Anda sendiri dan lihat posisinya otomatis di 4 kuadran.",
    targetTab: "matriks",
    targetId: "fw-sec-kuadran",
    tombolLabel: "Buka Matriks 4 Kuadran ↓",
  },
  {
    no: 6,
    judul: "Customer Journey = Peta Follow-Up CRM",
    pesanMentor:
      "Ingat alur WHICH: Leads bergerak dari Cold → Warm → Hot, lalu Customer bergerak dari New Order → Repeat → Recommended. Biaya iklan terbesar ada di Cold; profit bersih terbesar justru ada di Repeat dan Recommended!",
    aksi: "Cek pemetaan perjalanan tiap klien di tab Contoh Klien Asli.",
    targetTab: "klien",
    targetId: "fw-sec-journey",
    tombolLabel: "Lihat Customer Journey ↓",
  },
  {
    no: 7,
    judul: "Eksekusi Tanpa Kartu Skor = Tebakan",
    pesanMentor:
      "Setiap role di 4 pilar (Marketing, Sales, AI & IT, Product Dev) wajib punya checklist kerja harian/mingguan dan angka Kartu Skor yang jelas. Centang progresnya setiap minggu bersama klien.",
    aksi: "Buka tab Role, Checklist & Kartu Skor untuk mengaudit kesiapan tim.",
    targetTab: "role",
    targetId: "fw-sec-role",
    tombolLabel: "Buka Checklist 8 Role ↓",
  },
  {
    no: 8,
    judul: "Gunakan Simulator JIKA → MAKA Saat Rapat Evaluasi",
    pesanMentor:
      "Saat angka melenceng, jangan panik atau langsung menyalahkan iklan. Gunakan tab Diagnosa JIKA → MAKA untuk menguji 5 syarat bisnis dan melihat keputusan standar yang objektif.",
    aksi: "Coba ubah 5 saklar kondisi bisnis di tab Diagnosa Jika → Maka.",
    targetTab: "diagnosa",
    targetId: "fw-sec-diagnosa",
    tombolLabel: "Buka Simulator Jika → Maka ↓",
  },
];

export const PERBAIKAN_CORETAN: PerbaikanItem[] = [
  {
    no: 1,
    temuan: "Di awal disebut 3 posisi Mazarin, namun rinciannya menyebut 5 label peran (Pengarah, Manager, Supervisor, Eksekutor, Mentor/Trainer).",
    perbaikan:
      "Dirapikan menjadi 3 Tingkat Nilai Strategis: (1) Arsitek & Manager, (2) Supervisor & Mentor/Trainer, dan (3) Eksekutor Spesialis (selektif hanya di Ads, AI/IT, & Strategi Campaign).",
    dampak: "Positioning Mazarin jauh lebih tegas, mahal, mudah dipahami klien, dan tidak terjebak pekerjaan operasional murah.",
  },
  {
    no: 2,
    temuan: "Urutan visual di coretan menempatkan HOW (Peta Peran) di paling atas, WHAT di kiri, PRODUCT di tengah, AUDIENCE di kanan, dan WHICH di bawah.",
    perbaikan:
      "Disusun ulang menjadi alur berurutan 5 gerbang hulu-ke-hilir: Audience → Product + Bagi/Daripada/Mendingan → Campaign (Traffic/Profit & 4 Kuadran) → Customer Journey → Mesin Eksekusi (Role & Kartu Skor).",
    dampak: "Tim dan klien tidak pernah loncat langsung ke teknis iklan/konten sebelum audiens dan penawaran selesai.",
  },
  {
    no: 3,
    temuan: "WHEN (waktu/momentum) di Audience belum tersambung ke porsi TOFU–MOFU–BOFU–Repeat dan baru dilihat dari sisi kalender.",
    perbaikan:
      "Ditambahkan Saklar Momentum 2 Dimensi ('Fase Isi Kolam' vs 'Fase Panen') berbasis (a) Kalender/Event eksternal DAN (b) Kondisi Ideal Pelanggan Tervalidasi di CRM (HPL, usia bayi 4–15 hr, fase umur layanan, anak ≥ 1 th).",
    dampak: "Tim tahu kapan mengisi kolam dan kapan memprioritaskan follow-up/panen pada prospek yang sedang berada di jendela kebutuhan paling siap beli.",
  },
  {
    no: 4,
    temuan: "Detail checklist kerja di coretan baru tertulis pada CS Sales dan CRM; peran lain (Ads, Content, Data, AI & IT, Product Dev) belum punya checklist & angka Kartu Skor.",
    perbaikan:
      "Seluruh 8 role dilengkapi badge Posisi Mazarin, checklist operasional interaktif, serta tabel target & batas merah Kartu Skor.",
    dampak: "Setiap kursi punya standar kerja yang bisa diaudit dalam rapat mingguan tanpa perdebatan perasaan.",
  },
];

export const POSISI_MAZARIN_TIERS: PosisiTier[] = [
  {
    id: "ARSITEK_MANAGER",
    kode: "POSISI 1 · STRATEGIS",
    judul: "Arsitek Sistem & Manager",
    peranLabel: "Pengarah Utama · Manager Pemasaran & Sistem",
    warna: "navy",
    fokus: "Merancang peta besar, menjaga target profit, dan memimpin ritme evaluasi mingguan lintas divisi.",
    ruangLingkup: [
      "Menyusun 4 Dokumen Fondasi, Peta Peran, dan Kartu Skor bisnis.",
      "Menentukan fase momentum (Isi Kolam vs Panen) & alokasi anggaran uji.",
      "Memimpin Rapat Mingguan 90 Menit dan membaca rekonsiliasi data sampai kasir.",
      "Menjaga keputusan tetap berbasis angka, bukan panik saat tren berubah.",
    ],
    bukanTugasKami: "Mengambil keputusan harga final atau menyalakan budget iklan tanpa persetujuan pemilik bisnis.",
    alasanBernilaiTinggi: "Pemilik bisnis membeli kejelasan arah dan sistem yang bisa diwariskan — bukan sekadar jasa posting.",
  },
  {
    id: "SUPERVISOR_MENTOR",
    kode: "POSISI 2 · PENGAWASAN & KAPASITAS",
    judul: "Supervisor Mutu & Mentor / Trainer",
    peranLabel: "Supervisor · Mentor · Trainer Tim Klien",
    warna: "amber",
    fokus: "Mengawasi standar kerja tim operasional klien dan melatih mereka agar semakin terampil dan mandiri.",
    ruangLingkup: [
      "Audit kualitas balasan CS Sales (kecepatan respons, qualifying chat, skrip lembut).",
      "Supervisi disiplin CRM (follow-up sesuai tahap Cold/Warm/Hot & kelengkapan data).",
      "Mentoring & pelatihan tim lokal klien dalam mengambil raw footage & pencatatan kasir.",
      "Memberi umpan balik terukur mingguan bila angka Kartu Skor menyentuh merah.",
    ],
    bukanTugasKami: "Menjadi admin jaga chat 24 jam, memotret produk harian di lokasi, atau menginput transaksi kasir manual.",
    alasanBernilaiTinggi: "Mazarin menaikkan kualitas SDM internal klien sehingga bisnis tidak rapuh dan konversi CS naik permanen.",
  },
  {
    id: "EKSEKUTOR_SPESIALIS",
    kode: "POSISI 3 · EKSEKUSI SELEKTIF",
    judul: "Eksekutor Spesialis (Titik Leverage Tinggi)",
    peranLabel: "Hanya Turun Tangan di Area Teknis Berdampak Besar",
    warna: "emerald",
    fokus: "Eksekusi langsung hanya pada mesin teknis yang paling menentukan biaya akuisisi, pelacakan, dan skalabilitas.",
    ruangLingkup: [
      "Ads Engine: riset sudut, micro-testing hemat biaya, cut-loss disiplin, & scaling pemenang.",
      "AI & IT: membangun otomasi, Comment-to-DM, webhook CRM, dan tracking Kode Leads sampai kasir.",
      "Arsitektur Campaign & Arahan Kreatif: merancang sudut pesan, hook 3 detik, dan kalender distribusi.",
    ],
    bukanTugasKami: "Pekerjaan repetitif bernilai rendah yang seharusnya dikerjakan tim operasional klien atau otomasi.",
    alasanBernilaiTinggi: "Fokus tenaga spesialis Mazarin langsung menyentuh tuas omzet dan efisiensi — membuat biaya kerja sama sangat sepadan.",
  },
];

export const KLIEN_NYATA: KlienFramework[] = [
  {
    kode: "BFK",
    nama: "Bento for Kids",
    sektor: "Lauk Frozen & Bekal Anak (Ritel + Kemitraan)",
    kota: "Bandar Lampung",
    warna: "emerald",
    audience: {
      who: "Bunda sibuk (ibu bekerja / rumah tangga) dengan anak usia sekolah/balita + calon mitra (Reseller/Agen/Affiliate).",
      whereChannel: "Online: Instagram (@bento.forkids), Threads, grup WA wali murid & komunitas parenting, rujukan sesama orang tua.",
      whereLocation: "Offline: Lingkungan sekolah TK/PAUD/SD, komite kelas, pengajian/arisan ibu muda, & komunitas reseller/usaha rumahan di Bandar Lampung.",
      whenMomentum: "Kondisi ideal pelanggan: anak mulai usia 1 tahun (transisi makanan keluarga, PAUD–TK–SD, fase GTM). Kalender/event: hari sekolah aktif, awal bulan, masuk sekolah (Juli & Januari), & malam hari saat Bunda bingung menu besok.",
    },
    product: {
      benefit: "Anak lahap makan tanpa drama GTM, Bunda hemat waktu masak pagi di bawah 10 menit.",
      fitur: "Lauk frozen rumahan siap goreng/kukus; jalur ritel + jalur mitra (Reseller min 50 pcs, Agen 300 pcs, Maklon 500 pcs, Affiliate gratis).",
      value: "Praktis, porsi ramah anak, bonus Kremes Hati Ayam 55 gr untuk pembelian pertama min Rp150.000.",
      price: "Paket utama belanja min Rp150.000 (ritel) · Potongan bertingkat Rp5.000–Rp7.000/pcs untuk mitra.",
    },
    posisiPesan: {
      bagi: "Bunda sibuk di Bandar Lampung yang sering pusing menyiapkan bekal anak pagi-pagi",
      daripada: "Repot masak subuh, anak tetap bosan/GTM, atau terpaksa beli jajanan luar yang kurang tenang",
      mendingan: "Stok lauk frozen rumahan Bento for Kids — tinggal hangatkan 10 menit, anak lahap, belanja min Rp150rb bonus Kremes Hati Ayam",
    },
    campaignMap: [
      { stage: "TOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Video pendek proses masak pagi & cerita nyata atasi anak susah makan (raw footage)", pemicu: "Social SEO: lauk frozen bekal anak" },
      { stage: "MOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Konten Comment-to-DM katalog & promo pertama min Rp150rb bonus kremes", pemicu: "Komen 'MAU PAKET' (Kode: IG-BFK-RITEL)" },
      { stage: "BOFU", peran: "PROFIT", kuadran: "Quick Win", aksi: "Iklan lokal Bandar Lampung berfilter + skrip WA cepat & rekap kasir Luna POS", pemicu: "WA berkode sumber + tombol cepat" },
      { stage: "REPEAT", peran: "PROFIT", kuadran: "Big Bet", aksi: "Pengingat stok habis berkala + rekrutmen Reseller/Agen/Affiliate dari pelanggan puas", pemicu: "Komen 'AGEN' (Kode: IG-BFK-MITRA)" },
    ],
    journey: {
      cold: "Non-follower melihat Reels/Threads keluhan 'bingung bekal anak & gak sempat masak pagi'.",
      warm: "Engage rutin, komen 'MAU PAKET', menerima DM otomatis menuju WA berkode sumber.",
      hot: "Chat CS tanya varian menu, ongkir lokal, dan slot pengiriman hari ini.",
      newOrder: "Belanja paket utama min Rp150.000 + dapat bonus Kremes Hati Ayam.",
      repeat: "Diingatkan ulang saat stok di freezer menipis (siklus 1–2 minggu).",
      recommended: "Ajak teman sekolah atau daftar Affiliate/Reseller tanpa ribet.",
    },
    pagarKhusus: "Dilarang menulis istilah terlarang (Non-3P / Tanpa Pewarna Buatan) di materi promosi; harga paket hemat/downsell tetap privat di CS.",
    gambarAsli: [
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_01.png", caption: "Bukti asli Threads Bento for Kids (22 Des 2026): utas utama + balasan 2/2." },
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_02.png", caption: "Bukti asli pola interaksi & CTA berkode sumber di Threads BFK." },
    ],
  },
  {
    kode: "ASY",
    nama: "Asiyah Mom & Baby Care",
    sektor: "Layanan Lokal & Homecare Ibu–Bayi",
    kota: "Rajabasa, Bandar Lampung",
    warna: "amber",
    audience: {
      who: "Bunda hamil, ibu menyusui, dan ibu dengan bayi baru lahir/balita yang butuh kenyamanan & keamanan.",
      whereChannel: "Online: Instagram, Threads, grup WA ibu hamil/newborn, pencarian Google Maps seputar perawatan ibu & bayi.",
      whereLocation: "Offline: RSIA & klinik bersalin, praktik bidan & dokter anak, posyandu, kelas senam hamil/laktasi, & perumahan keluarga muda.",
      whenMomentum: "Kondisi ideal per fase layanan: ibu hamil trimester 2–3 (prenatal/kelas persalinan), bayi newborn usia 4–15 hari (prioritas Paket Newborn 3 Hari), ibu nifas/awal menyusui (laktasi), bayi 1–12 bln (pijat/baby spa), anak > 1 th (kids spa/bapil). Kalender: isi slot Sen–Kam & awal bulan.",
    },
    product: {
      benefit: "Ibu lebih rileks, tubuh lega, bayi tidur lebih nyenyak tanpa repot antre lama.",
      fitur: "Pijat bayi, baby spa, pijat ibu hamil, pijat laktasi, perawatan newborn (outlet & homecare ke rumah).",
      value: "Suara hangat & empatik, ditangani terapis terlatih, pilihan layanan datang ke rumah.",
      price: "Paket Utama High AOV: Paket Newborn 3 Hari (Rp350.000) · Pilihan lain dikonfirmasi lewat admin.",
    },
    posisiPesan: {
      bagi: "Bunda baru melahirkan atau ibu menyusui di Bandar Lampung yang kelelahan & khawatir bawa bayi keluar rumah",
      daripada: "Menahan pegal, bingung menghadapi bayi rewel/ASI seret sendirian, atau antre lama di luar",
      mendingan: "Ambil Paket Newborn 3 Hari atau homecare Asiyah Mom & Baby Care — terapis datang rapi, Bunda & si kecil lebih tenang",
    },
    campaignMap: [
      { stage: "TOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Konten empatik seputar bayi rewel, ibu hamil pegal, & persiapan menyusui (non-medis)", pemicu: "Social SEO: pijat bayi & baby spa homecare Bandar Lampung" },
      { stage: "MOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Uji iklan HVabo sudut payung 'All Treatment' + 3 tombol icebreaker WA", pemicu: "Komen 'BOOKING' (Kode: IG-ASY-BOOKING)" },
      { stage: "BOFU", peran: "PROFIT", kuadran: "Quick Win", aksi: "Balasan CS WA hangat <10 menit + pengisian slot hari kerja Senin–Kamis", pemicu: "Promo kuota slot riil + follow-up H+4" },
      { stage: "REPEAT", peran: "PROFIT", kuadran: "Quick Win", aksi: "Pengingat jadwal pijat bulanan & paket lanjutan (hamil → newborn → laktasi → anak)", pemicu: "CRM follow-up H+20 sesuai usia bayi" },
    ],
    journey: {
      cold: "Bunda menemukan konten edukasi/empati tentang lelah hamil, bayi rewel, atau ASI seret.",
      warm: "Simpan/komen 'BOOKING' atau klik iklan 'All Treatment' untuk lihat layanan outlet/homecare.",
      hot: "Chat admin tanya jadwal kosong Rajabasa atau ketersediaan terapis homecare.",
      newOrder: "Reservasi Paket Newborn 3 Hari (Rp350.000) atau sesi perawatan terjadwal.",
      repeat: "Kembali rutin tiap bulan mengikuti tumbuh kembang bayi.",
      recommended: "Rekomendasi alami ke sesama Bunda di grup ibu hamil/melahirkan.",
    },
    pagarKhusus: "GUARDRAIL MEDIS KETAT: Dilarang memberi diagnosis, dosis/obat, atau klaim medis saat sakit/demam. Harga alternatif/downsell hanya privat di WA CS.",
  },
  {
    kode: "ELF",
    nama: "Elfatih Farm",
    sektor: "Layanan Aqiqah (Kandang & Dapur Sendiri)",
    kota: "Sukarame, Bandar Lampung",
    warna: "navy",
    audience: {
      who: "Ayah/Bunda yang sedang menanti kelahiran (HPL ≤ 45 hari) atau baru memiliki bayi dan ingin aqiqah syari tanpa ribet.",
      whereChannel: "Online: Instagram, Threads, Website Quiz & Undangan Digital, grup WA persiapan lahiran/parenting Islami.",
      whereLocation: "Offline: RSIA/klinik kandungan & bidan (ibu hamil trimester 3), majelis taklim keluarga muda, perumahan Muslim, & lingkungan keluarga besar.",
      whenMomentum: "Kondisi ideal pelanggan: prioritas Panen saat HPL makin dekat (H-45 s/d H+7 lahiran → Free Test Food & booking) dan pasca-lahiran H+7 s/d H+40; hamil muda / HPL jauh → Isi Kolam (Undangan Digital & Tabungan Aqiqah).",
    },
    product: {
      benefit: "Ibadah aqiqah tenang & syari, masakan gurih tidak bau prengus, seluruh urusan beres sampai nasi kotak siap bagi.",
      fitur: "Hewan Saja, Paket Masak, Paket Aqiqah Nasi Kotak, Tabungan & Cicil Aqiqah, Free Test Food, Undangan Digital.",
      value: "Kandang & dapur sendiri (transparan), Free Test Food Malbi & Gulai (kuota 5 keluarga/minggu), Tabungan mulai Rp200rb/minggu tanpa bunga.",
      price: "Menyesuaikan paket & jumlah porsi; Tabungan Aqiqah mulai Rp200.000/minggu (harga terkunci sejak setoran pertama).",
    },
    posisiPesan: {
      bagi: "Ayah/Bunda di Bandar Lampung yang sedang menyiapkan aqiqah si kecil tapi khawatir soal rasa & biaya sekaligus",
      daripada: "Ragu masakan bau prengus, proses sembelih kurang jelas, atau berat menyiapkan dana mendadak",
      mendingan: "Coba dulu Free Test Food & Undangan Digital Gratis dari Elfatih Farm (kandang & dapur sendiri) — bisa direncanakan lewat Tabungan Aqiqah tanpa bunga",
    },
    campaignMap: [
      { stage: "TOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Lead magnet Undangan Aqiqah Digital Gratis (undangan.elfatihfarm.com) + edukasi aqiqah syari", pemicu: "Komen 'UNDANGAN' (Kode: IG-ELF-UNDANGAN)" },
      { stage: "MOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Free Test Food sample box Malbi & Gulai (kuota 5 keluarga/minggu, HPL ≤ 45 hari) & Quiz", pemicu: "Komen 'TESTER' / 'TABUNGAN' (?src=thr_*)" },
      { stage: "BOFU", peran: "PROFIT", kuadran: "Quick Win", aksi: "Konsultasi paket aqiqah nasi kotak + bukti dapur/kandang & testimoni asli", pemicu: "Komen 'AQIQAH' (Kode: IG-ELF-AQIQAH)" },
      { stage: "REPEAT", peran: "PROFIT", kuadran: "Big Bet", aksi: "Pengingat lanjutan untuk anak berikutnya, kurban tahunan, & rujukan keluarga besar", pemicu: "CRM catat tanggal lahir & HPL pelanggan" },
    ],
    journey: {
      cold: "Ayah/Bunda melihat utas edukasi persiapan aqiqah atau memakai Undangan Digital Gratis.",
      warm: "Mengisi kuis/tanya jadwal Free Test Food Malbi & Gulai atau simulasi Tabungan Aqiqah.",
      hot: "Konsultasi pilihan paket nasi kotak, dokumentasi sembelih, dan jadwal antar dengan mimin.",
      newOrder: "Transaksi paket aqiqah lunas atau mulai setoran Tabungan Aqiqah.",
      repeat: "Kembali saat momen kurban atau aqiqah adik berikutnya.",
      recommended: "Tamu undangan yang mencicipi nasi kotak & melihat undangan digital ikut bertanya ke Elfatih.",
    },
    pagarKhusus: "Sapaan wajib 'Ayah/Bunda' (mimin); DILARANG memakai kata 'kamu'. Di Threads: post utama tanpa link, CTA berkode (?src=thr_*) ditaruh di balasan 2/2.",
    gambarAsli: [
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_elf_1.png", caption: "Bukti asli profil & utas Elfatih Farm (22 Des 2026): post utama edukasi tanpa link." },
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_elf_2.png", caption: "Bukti asli balasan 2/2 Elfatih Farm dengan tautan berkode pelacakan." },
    ],
  },
  {
    kode: "ARU",
    nama: "Arutara Studio & Self Photo",
    sektor: "Studio Foto & Self Photo (Konsep Syariah)",
    kota: "Sukarame, Bandar Lampung",
    warna: "purple",
    audience: {
      who: "Keluarga, pasangan suami-istri (halal), ibu-anak, sahabat/bestie sesama jenis, ibu hamil (maternity), & grup komunitas/sekolah.",
      whereChannel: "Online: Instagram (@arutarastudio & @selfphotostudio.lpg), TikTok, Threads, grup WA kelas/angkatan/komunitas, Google Maps.",
      whereLocation: "Offline: Sekolah SMA/SMP & kampus, komunitas geng sahabat/ekskul, klinik kandungan (maternity), pengajian & perumahan keluarga muda.",
      whenMomentum: "Kondisi ideal pelanggan: ibu hamil trimester 3 (maternity), ulang tahun anak, kumpul keluarga/sahabat, & wisuda. Kalender: liburan sekolah, akhir pekan, serta pengisian slot hari kerja (Senin–Kamis).",
    },
    product: {
      benefit: "Abadikan momen hangat keluarga/sahabat secara privat, nyaman, bebas canggung, dan hasil foto rapi.",
      fitur: "Self Photo Studio (hingga 14 orang), Studio Utama Foto Grup/Family/Maternity (hingga 30 orang).",
      value: "Ruang privat ramah keluarga berkonsep Syariah, lokasi strategis Sukarame, jam operasional 10.00–18.00 WIB.",
      price: "Target pendapatan BARU Rp20.000.000 / 30 hari di luar foto wisuda (daftar harga sesuai persetujuan pemilik).",
    },
    posisiPesan: {
      bagi: "Keluarga, ibu-anak, dan sahabat di Bandar Lampung yang ingin foto bareng tanpa canggung & ruangnya nyaman",
      daripada: "Foto seadanya pakai kamera HP yang buram atau canggung difoto orang asing di ruang ramai",
      mendingan: "Booking Self Photo atau Studio Keluarga Arutara (konsep Syariah, muat sampai 14–30 orang) — tinggal klik bebas, hasil rapi",
    },
    campaignMap: [
      { stage: "TOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Reels behind-the-scenes keseruan Self Photo & foto keluarga dari 19 video mentah + Threads", pemicu: "Social SEO: self photo studio & foto keluarga Bandar Lampung" },
      { stage: "MOFU", peran: "TRAFFIC", kuadran: "Quick Win", aksi: "Giveaway / utas pemantik komentar per segmen halal + pamer hasil foto grup & maternity", pemicu: "Komen kata pemicu DM (Kode: IG-SELF)" },
      { stage: "BOFU", peran: "PROFIT", kuadran: "Big Bet", aksi: "Blueprint iklan ABO Bid Cap BOFU lokal Sukarame/Bandar Lampung + paket pengisi hari kerja", pemicu: "Klik WA booking slot + Google Maps" },
      { stage: "REPEAT", peran: "PROFIT", kuadran: "Quick Win", aksi: "Pengingat momen berikutnya (maternity → newborn/family → liburan sekolah) & program bawa teman", pemicu: "CRM catat jenis sesi & momen pelanggan" },
    ],
    journey: {
      cold: "Audiens lokal melihat keseruan Self Photo atau ide pose foto keluarga di Reels/TikTok/Threads.",
      warm: "Cek lokasi di Google Maps, simpan inspirasi pose, atau komen pemicu untuk lihat paket.",
      hot: "Chat WA menanyakan jam kosong hari ini/akhir pekan & kapasitas jumlah orang.",
      newOrder: "Booking sesi Self Photo, Family, Grup, atau Maternity di studio Sukarame.",
      repeat: "Datang kembali untuk momen keluarga berikutnya atau upgrade ke paket cetak/bingkai.",
      recommended: "Unggah hasil foto ke Story & tag @arutarastudio / @selfphotostudio.lpg sehingga teman ikut booking.",
    },
    pagarKhusus: "KONSEP SYARIAH WAJIB: Dilarang promosi couple pacaran/prewedding & dilarang tema perayaan agama selain Islam (untuk akhir tahun pakai tema netral keluarga/liburan sekolah, mis. Promo CEMARA).",
    gambarAsli: [
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_self_1.png", caption: "Bukti asli profil @selfphotostudio.lpg (22 Des 2026)." },
      { src: "/api/dokumen-internal/ss_threads_20261222/ss_self_2.png", caption: "Bukti asli pola interaksi & bahan evaluasi Threads Self Photo Studio." },
    ],
  },
];

export const INITIAL_MATRIX_IDEAS: MatrixIdea[] = [
  {
    id: "m1",
    judul: "Video 30–60 dtk raw footage proses nyata + hook masalah",
    stage: "TOFU",
    peran: "TRAFFIC",
    effort: 2,
    value: 5,
    format: "Reels / TikTok / Shorts",
    catatan: "Jangkau non-followers lewat perilaku sehari-hari, tanpa hard-selling.",
  },
  {
    id: "m2",
    judul: "Utas Threads pemantik diskusi + CTA berkode di balasan 2/2",
    stage: "TOFU",
    peran: "TRAFFIC",
    effort: 1,
    value: 4,
    format: "Threads",
    catatan: "Post utama fokus nilai/cerita; link berkode ditaruh di balasan kedua.",
  },
  {
    id: "m3",
    judul: "Lead magnet ringan (Undangan Digital / Checklist / Kalkulator)",
    stage: "TOFU",
    peran: "TRAFFIC",
    effort: 4,
    value: 5,
    format: "Micro-tool / Halaman",
    catatan: "Effort awal lebih tinggi (Big Bet), tapi mengisi kolam organik jangka panjang.",
  },
  {
    id: "m4",
    judul: "Boost post massal tanpa filter audiens & tanpa pelacakan",
    stage: "TOFU",
    peran: "TRAFFIC",
    effort: 4,
    value: 1,
    format: "Iklan Boost",
    catatan: "Money Pit: cepat habis budget dan tidak jelas kualitas lead-nya.",
  },
  {
    id: "m5",
    judul: "Comment-to-DM kata pemicu → link WA berkode sumber",
    stage: "MOFU",
    peran: "TRAFFIC",
    effort: 2,
    value: 5,
    format: "Automasi IG + WA",
    catatan: "Quick Win: langsung menyaring audiens hangat yang benar-benar tertarik.",
  },
  {
    id: "m6",
    judul: "Micro-testing iklan Rp40rb/hari + 3 tombol pertanyaan awal WA",
    stage: "MOFU",
    peran: "TRAFFIC",
    effort: 2,
    value: 5,
    format: "Meta Ads HVabo",
    catatan: "Validasi sudut pesan & filter kualitas chat sebelum menaikkan budget.",
  },
  {
    id: "m7",
    judul: "Program Free Test Food / Kuis Interaktif berbatas kuota riil",
    stage: "MOFU",
    peran: "TRAFFIC",
    effort: 3,
    value: 5,
    format: "Sample / Quiz",
    catatan: "Big Bet: sangat efektif untuk produk bernominal besar yang butuh rasa percaya.",
  },
  {
    id: "m8",
    judul: "Iklan diskon besar langsung ke audiens dingin",
    stage: "MOFU",
    peran: "PROFIT",
    effort: 4,
    value: 2,
    format: "Iklan Promo Dingin",
    catatan: "Money Pit: menarik pemburu murah & menggerus margin kotor.",
  },
  {
    id: "m9",
    judul: "Skrip CS respons <10 menit + qualifying chat + follow-up H+1/H+4",
    stage: "BOFU",
    peran: "PROFIT",
    effort: 2,
    value: 5,
    format: "WhatsApp CS & CRM",
    catatan: "Quick Win paling cepat menaikkan omzet tanpa menambah biaya iklan Rp 1 pun.",
  },
  {
    id: "m10",
    judul: "Konten Proof Library (ulasan asli, harga jelas, FAQ keberatan)",
    stage: "BOFU",
    peran: "PROFIT",
    effort: 2,
    value: 4,
    format: "Carousel / Reels / Highlight",
    catatan: "Menangkap audiens yang sudah berkali-kali melihat agar mantap transfer.",
  },
  {
    id: "m11",
    judul: "Scale-up iklan pemenang berbasis rekonsiliasi kasir + promo weekday",
    stage: "BOFU",
    peran: "PROFIT",
    effort: 4,
    value: 5,
    format: "Meta Ads Scale",
    catatan: "Big Bet: naik bertahap 15–25% hanya setelah lulus gerbang margin & kapasitas.",
  },
  {
    id: "m12",
    judul: "Pengingat ramah WA H+20/30 saat stok habis / jadwal kunjungan ulang",
    stage: "REPEAT",
    peran: "PROFIT",
    effort: 1,
    value: 5,
    format: "CRM WhatsApp",
    catatan: "Quick Win Profit Tertinggi (Cash Cow): biaya iklan Rp 0, margin utuh.",
  },
  {
    id: "m13",
    judul: "Program Mitra / Affiliate / Rujukan dari pelanggan puas",
    stage: "REPEAT",
    peran: "PROFIT",
    effort: 4,
    value: 5,
    format: "Kemitraan & Referral",
    catatan: "Big Bet: mengubah pelanggan puas menjadi pasukan penjualan baru.",
  },
  {
    id: "m14",
    judul: "Broadcast massal generik tanpa pilah riwayat pembelian",
    stage: "REPEAT",
    peran: "PROFIT",
    effort: 2,
    value: 2,
    format: "Broadcast WA",
    catatan: "Fill-In lemah: berisiko dianggap spam kalau tidak relevan dengan riwayat beli.",
  },
];

export const ROLE_SPECS: RoleSpec[] = [
  {
    id: "pengarah",
    pilar: "Pengendali Utama",
    nama: "Koordinator Utama & Manager Sistem",
    ringkas: "Menjaga seluruh pilar berjalan selaras menuju target Kartu Skor & profit bersih.",
    posisiMazarin: "ARSITEK_MANAGER",
    posisiLabel: "Arsitek & Manager (Mazarin)",
    warna: "navy",
    checklist: [
      "Pastikan 4 Dokumen Fondasi & Pagar Aturan klien sudah disetujui pemilik.",
      "Tentukan fokus momentum periode ini: Fase Isi Kolam atau Fase Panen.",
      "Kirim Laporan Harian 1 Layar sebelum 09.00 WIB ke pemilik bisnis.",
      "Pimpin Rapat Mingguan 90 Menit: baca Kartu Skor, selesaikan 3 masalah utama, kunci Tugas 7 Hari.",
      "Pastikan tidak ada kenaikan budget iklan tanpa persetujuan tertulis pemilik.",
    ],
    kartuSkor: [
      { metrik: "Kepatuhan Rapat Mingguan & Tugas 7 Hari selesai", target: "≥ 80% selesai", batasMerah: "< 65% dua minggu berturut" },
      { metrik: "Kelengkapan data Kartu Skor mingguan", target: "100% terisi", batasMerah: "> 2 angka inti kosong" },
      { metrik: "Kesesuaian omzet/profit terhadap target bersyarat", target: "Sesuai jalur", batasMerah: "Di bawah target 2 pekan tanpa perbaikan" },
    ],
  },
  {
    id: "ads",
    pilar: "Marketing",
    nama: "Ads (Monitor → Testing → Scaling)",
    ringkas: "Menguji sudut pesan dengan modal kecil, mematikan yang boros, dan membesarkan pemenang.",
    posisiMazarin: "EKSEKUTOR_SPESIALIS",
    posisiLabel: "Eksekutor Spesialis (Mazarin)",
    warna: "emerald",
    checklist: [
      "Cek penamaan kampanye, audiens, & 3 tombol pertanyaan awal WA sebelum tayang.",
      "Monitor belanja & biaya per chat harian (disiplin cut-loss 24–72 jam).",
      "Jalankan micro-testing 1 variabel per uji (penawaran / sudut pesan / filter).",
      "Cocokkan laporan Ads Manager dengan data chat masuk CRM dan order lunas kasir.",
      "Ajukan usulan scale-up (+15–25%) hanya bila kapasitas harian & margin masih aman.",
    ],
    kartuSkor: [
      { metrik: "Biaya per Chat (CPL) & Biaya Chat Berkualitas (CPQL)", target: "Sesuai target klien", batasMerah: "Lewat batas 3 hari berturut" },
      { metrik: "Volume chat masuk dari iklan per minggu", target: "≥ 100 chat/minggu (akun stabil)", batasMerah: "Turun > 30% minggu-ke-minggu" },
      { metrik: "ROAS berdasarkan rekonsiliasi kasir", target: "Margin kotor positif", batasMerah: "Di bawah titik impas" },
    ],
  },
  {
    id: "content",
    pilar: "Marketing",
    nama: "Content (Riset → Editing → Posting)",
    ringkas: "Mengisi kolam audiens organik lewat 3 lapis kata kunci & bahan mentah asli dari lapangan.",
    posisiMazarin: "SUPERVISOR_MENTOR",
    posisiLabel: "Arahan & Editing (Mazarin) · Bahan Mentah (Tim Klien)",
    warna: "teal",
    checklist: [
      "Riset mingguan: kumpulkan pertanyaan nyata dari CRM, komentar, & radar permintaan.",
      "Susun rasio konten sesuai momentum (Isi Kolam: dominan TOFU/MOFU; Panen: naikkan BOFU).",
      "Tanam 3 lapis kata kunci (Pemicu DM, Social SEO 3 detik awal, Radar Permintaan).",
      "Lolos pemeriksaan pagar aturan (tanpa klaim terlarang, tanpa harga downsell).",
      "Jadwalkan batch mingguan secara aman (cek ulang agar tidak dobel tayang).",
    ],
    kartuSkor: [
      { metrik: "Stok & konsistensi konten tayang (IG/FB/TikTok)", target: "15–20 konten/minggu", batasMerah: "< 7 konten/minggu" },
      { metrik: "Jadwal Threads terpublikasi", target: "3–5 utas/hari", batasMerah: "Kosong > 2 hari" },
      { metrik: "Chat masuk dari konten organik (Comment-to-DM)", target: "Bertumbuh tiap pekan", batasMerah: "0 chat organik dalam 7 hari" },
    ],
  },
  {
    id: "cs-sales",
    pilar: "Sales",
    nama: "CS Sales (Respon · Qualifying · Rekap Order)",
    ringkas: "Mengubah chat hangat menjadi pesanan lunas lewat balasan cepat, ramah, dan menggali kebutuhan.",
    posisiMazarin: "SUPERVISOR_MENTOR",
    posisiLabel: "Supervisor & Trainer (Mazarin) · Eksekusi (CS Klien)",
    warna: "amber",
    checklist: [
      "Balas setiap chat masuk sesuai standar kecepatan pada jam operasional.",
      "Sapa sesuai konteks, jawab pertanyaan dulu, lalu ajukan pertanyaan kualifikasi bertahap.",
      "Tawarkan Paket Utama terlebih dahulu; opsi hemat/downsell hanya bila prospek benar-benar keberatan harga.",
      "Rekap setiap order lunas lengkap dengan nominal dan Kode Sumber chat-nya.",
      "Laporkan 3 keberatan pelanggan paling sering minggu ini ke tim Marketing.",
    ],
    kartuSkor: [
      { metrik: "Kecepatan balas rata-rata (SLA)", target: "< 5–10 menit", batasMerah: "> 20 menit di jam kerja" },
      { metrik: "Rasio chat berkualitas (HQL / Qualified)", target: "≥ 40–50%", batasMerah: "< 25%" },
      { metrik: "Tingkat closing (Order Lunas ÷ Chat)", target: "Sesuai benchmark klien", batasMerah: "Turun > 25% dari rata-rata" },
    ],
  },
  {
    id: "crm",
    pilar: "Sales",
    nama: "CRM (Follow-Up Tahapan & Kelengkapan Data)",
    ringkas: "Menjaga tidak ada prospek terbuang dan mengaktifkan pembelian ulang berbiaya iklan Rp 0.",
    posisiMazarin: "SUPERVISOR_MENTOR",
    posisiLabel: "Supervisor & Sistem (Mazarin) · Operasional (Tim Klien)",
    warna: "amber",
    checklist: [
      "Tandai setiap kontak sesuai tahapan Customer Journey (Cold / Warm / Hot / New / Repeat).",
      "Lengkapi data kualifikasi penting (kebutuhan, lokasi, tanggal acara/HPL, keberatan).",
      "Jalankan follow-up lembut terstruktur (H+1, H+4 untuk lead menggantung; H+20/30 untuk repeat).",
      "Kirim sapaan pasca-beli untuk memastikan kepuasan & meminta ulasan asli secara sopan.",
      "Catat pelanggan puas yang potensial masuk jalur rujukan/mitra.",
    ],
    kartuSkor: [
      { metrik: "Jumlah lead menggantung tanpa tindak lanjut", target: "< 10% total chat", batasMerah: "> 25% dibiarkan dingin" },
      { metrik: "Kelengkapan data profil qualified di CRM", target: "≥ 90% lengkap", batasMerah: "< 70%" },
      { metrik: "Jumlah pembelian ulang (Repeat Order) & Rujukan", target: "Naik tiap bulan", batasMerah: "0 tindak lanjut repeat" },
    ],
  },
  {
    id: "data",
    pilar: "Sales",
    nama: "Data & Rekonsiliasi Kasir",
    ringkas: "Menutup lingkaran dari klik iklan/konten sampai uang nyata masuk di kasir.",
    posisiMazarin: "SUPERVISOR_MENTOR",
    posisiLabel: "Audit & Rekonsiliasi (Mazarin) · Input Kasir (Admin Klien)",
    warna: "navy",
    checklist: [
      "Pastikan ekspor data kasir / POS diunggah rutin sesuai jadwal tugas mingguan.",
      "Cocokkan Kode Leads di chat WA dengan daftar transaksi lunas di kasir.",
      "Tandai angka yang datanya belum lengkap sebagai 'Belum terisi' (jangan dikarang).",
      "Hitung nilai rata-rata pesanan (AOV) dan margin kotor aktual bulanan.",
    ],
    kartuSkor: [
      { metrik: "Keterlacakan order (punya Kode Sumber)", target: "≥ 85% order terlacak", batasMerah: "< 60% tidak jelas sumbernya" },
      { metrik: "Ketepatan waktu unggah laporan kasir", target: "100% tepat jadwal", batasMerah: "Telat > 2 hari dari jadwal rapat" },
    ],
  },
  {
    id: "ai-it",
    pilar: "AI & IT",
    nama: "AI & IT (Automation · Builder · Tracking)",
    ringkas: "Membangun infrastruktur otomasi, webhook, pelacakan, dan alat bantu agar tim kerja lebih cepat.",
    posisiMazarin: "EKSEKUTOR_SPESIALIS",
    posisiLabel: "Eksekutor Spesialis (Mazarin)",
    warna: "purple",
    checklist: [
      "Uji jalur end-to-end (Komentar → DM → WA berkode → Webhook → Sheets) sebelum kampanye tayang.",
      "Pastikan webhook proxy berjalan 200 OK tanpa error redirect.",
      "Jaga pagar keamanan bot AI (Human Mode aktif, anti-halusinasi, tanpa bocor harga downsell).",
      "Siapkan cadangan & dry-run sebelum menjalankan otomasi penjadwalan baru.",
      "Jaga isolasi penuh: 1 klien = 1 ruang kerja, 1 rahasia, tanpa campur data.",
    ],
    kartuSkor: [
      { metrik: "Keberhasilan pelacakan & webhook masuk", target: "≥ 99% tersimpan", batasMerah: "Gagal masuk > 2% / mati" },
      { metrik: "Insiden salah kirim / kebocoran pagar aturan", target: "0 insiden", batasMerah: "≥ 1 insiden" },
    ],
  },
  {
    id: "prod-dev",
    pilar: "Product Development",
    nama: "Product Development (Penawaran & Mutu Produk)",
    ringkas: "Menjaga produk tetap relevan, paket bernilai tinggi, dan margin tetap sehat untuk dibesarkan.",
    posisiMazarin: "ARSITEK_MANAGER",
    posisiLabel: "Co-Strategist & Mentor (Mazarin) · Pemilik Produk (Klien)",
    warna: "teal",
    checklist: [
      "Evaluasi keberatan & keluhan nyata dari CRM setiap bulan untuk perbaikan produk/paket.",
      "Rancang tangga produk lengkap: produk pintu masuk → paket utama → paket repeat/bundling.",
      "Verifikasi ulang HPP, biaya kemasan, ongkir, dan batas diskon agar margin tetap sehat.",
      "Uji ide produk/paket baru dengan daftar tunggu atau pra-penjualan kecil sebelum produksi besar.",
    ],
    kartuSkor: [
      { metrik: "Margin kotor per pesanan (sebelum biaya iklan)", target: "Positif & sehat", batasMerah: "Menipis / negatif" },
      { metrik: "Tingkat kepuasan / keluhan produk nyata", target: "Ulasan positif naik", batasMerah: "Keluhan berulang pada produk sama" },
    ],
  },
];
