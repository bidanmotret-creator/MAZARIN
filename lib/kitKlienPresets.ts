import type { StatusBukti } from "@/lib/kitKlien";

export type TabUtama = "dokumen" | "plan" | "pitch" | "panduan";
export type DocId = "d1" | "d2" | "d3" | "d4";

export type KitState = {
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

export const DEFAULT_STATE: KitState = {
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

export type TourStep = {
  no: number;
  judul: string;
  ringkas: string;
  detail: string;
  tab: TabUtama;
  doc?: DocId;
};

export const TOUR_STEPS: TourStep[] = [
  {
    no: 1,
    judul: "Mulai dari Identitas & Contoh Simulasi",
    ringkas: "Kenali cara kerja form tanpa takut salah isi.",
    detail:
      "Isi nama bisnis dan tanggal dulu. Kalau masih bingung cara mengisi kolomnya, klik salah satu tombol 'Isi Contoh Simulasi (Anonim)' untuk melihat contoh terisi yang realistis (bukan data asli klien).",
    tab: "dokumen",
    doc: "d1",
  },
  {
    no: 2,
    judul: "Dokumen 1: Cek Kecocokan Produk & Margin",
    ringkas: "Pastikan bisnis siap sebelum keluar anggaran iklan.",
    detail:
      "Isi masalah nyata versi pembeli, bukti yang dimiliki, dan tabel angka untung per pesanan. Sistem menghitung sisa margin kotor otomatis. Tandai tiap bukti sebagai Terlihat, Dugaan, atau Belum ada.",
    tab: "dokumen",
    doc: "d1",
  },
  {
    no: 3,
    judul: "Dokumen 2: Kanvas Penawaran & Pagar Promo",
    ringkas: "Sepakati apa yang dijual dan apa yang tidak boleh dijanjikan.",
    detail:
      "Lengkapi 9 kotak penawaran, batas maksimal diskon, dan kuota sesuai kapasitas riil. Pastikan checklist larangan promosi dicentang agar iklan aman dan margin tidak tergerus.",
    tab: "dokumen",
    doc: "d2",
  },
  {
    no: 4,
    judul: "Dokumen 3: Lembar Arah & Fokus 90 Hari",
    ringkas: "Satukan tujuan bisnis & prioritas tiga bulan ke depan.",
    detail:
      "Petakan strategi Kenalkan → Yakinkan → Tuai, tulis maksimal 3 Fokus 90 Hari yang terhubung ke angka penjualan/profit, dan catat 3 masalah utama yang harus dibereskan bersama.",
    tab: "dokumen",
    doc: "d3",
  },
  {
    no: 5,
    judul: "Dokumen 4: Kartu Skor & Aturan Main",
    ringkas: "Kunci definisi berhasil dan batas berhenti secara objektif.",
    detail:
      "Tentukan anggaran uji awal, batas berhenti (cut-loss), jadwal rapat mingguan, serta target untuk 15 angka kunci lengkap dengan siapa pemilik angkanya.",
    tab: "dokumen",
    doc: "d4",
  },
  {
    no: 6,
    judul: "Marketing Plan & Pitch Deck",
    ringkas: "Ubah fondasi menjadi rencana kampanye dan presentasi.",
    detail:
      "Setelah 4 dokumen selesai, tuangkan strategi kampanye di tab Marketing Plan (lengkap istilah ID/EN + glosarium). Untuk presentasi klien baru, buka tab Pitch Deck (9 Slide). Simpan hasil dengan tombol Salin, Kirim WA, atau Cetak/PDF.",
    tab: "plan",
  },
];

export type SimulasiPreset = {
  id: string;
  label: string;
  sublabel: string;
  data: Partial<KitState>;
};

// Semua contoh di bawah adalah simulasi anonim berbasis pola arketipe umum (bukan data asli klien).
export const SIMULASI_PRESETS: SimulasiPreset[] = [
  {
    id: "fnb",
    label: "Katering / F&B Harian",
    sublabel: "Simulasi pesanan terjadwal & repeat order",
    data: {
      namaBisnis: "Contoh: Dapur Bekal Sehat (Simulasi)",
      tanggal: "2026-12-23",
      namaOwner: "Ibu Rina (Simulasi)",
      namaPendamping: "Tim Mazarin",
      d1Produk: "Paket katering makan siang mingguan (5 hari kerja) untuk anak & keluarga.",
      d1ProdukSt: "Terlihat",
      d1Masalah: "Bingung menyiapkan menu bergizi setiap pagi karena waktu terbatas sebelum berangkat kerja.",
      d1MasalahSt: "Terlihat",
      d1Pasar: "Tinggi di hari kerja sekolah & awal bulan saat orang tua menyusun jadwal rumah.",
      d1PasarSt: "Dugaan",
      d1Hasil: "Menu siap santap tepat waktu, porsi pas, anak mau makan habis tanpa repot masak pagi.",
      d1HasilSt: "Terlihat",
      d1Bukti: "Video dapur bersih, foto porsi harian, dan tangkapan layar ulasan orang tua (anonim).",
      d1BuktiSt: "Terlihat",
      d1Tawaran: "Paket uji coba 3 hari atau langganan mingguan dengan menu berganti setiap pekan.",
      d1TawaranSt: "Terlihat",
      d1Pesanan30: "90 paket (contoh simulasi)",
      d1Repeat: "Sekitar 35% lanjut pesan minggu berikutnya",
      d1HargaJual: "175000",
      d1Hpp: "78000",
      d1Kemasan: "15000",
      d1Ongkir: "12000",
      d1Komisi: "0",
      d1Icp: "Ibu bekerja usia 28–40 tahun, area jangkauan kurir lokal maksimal 10 km.",
      d1BukanTarget: "Pembeli di luar area kirim lokal atau pencari nasi kotak harga sangat murah tanpa kurasi menu.",
      d1Kanal: "Instagram Reels, Threads, WhatsApp, grup sekolah lokal",
      d1Sosok: "Pemilik dapur yang rutin menampilkan proses masak pagi secara jujur",
      d1KontenYakin: "Video di balik layar kebersihan dapur, jadwal menu mingguan, dan cerita pelanggan lama",
      d1Jalur: "WhatsApp CS & form pemesanan sederhana",
      d1KapChat: "50",
      d1KapOrder: "35",
      d1TitikRawan: "Proses pengemasan dan kurir jam 06.30–07.30 WIB bila pesanan naik mendadak.",
      d1Kesimpulan1: "Cukup kuat",
      d1Kesimpulan2: "Pembeli & jalur jelas",
      d1Keputusan: "Lanjut ke Kanvas Penawaran",
      d2Segmen: "Orang tua sibuk area lokal yang butuh makan siang praktis & rapi.",
      d2Masalah: "Tidak sempat belanja/masak pagi dan khawatir anak jajan sembarangan.",
      d2Janji: "Makanan segar dimasak pagi hari, jadwal menu jelas, dan diantar tepat waktu sesuai rute.",
      d2Utama: "Paket Langganan 5 Hari Kerja (menu berbeda setiap hari).",
      d2PintuMasuk: "Paket Coba 3 Hari untuk pelanggan baru.",
      d2Ulang: "Perpanjangan otomatis tiap Jumat + penawaran paket keluarga akhir pekan.",
      d2Bukti: "Video dapur bersih setiap pagi, daftar menu terukur, dan ulasan pelanggan asli.",
      d2Keberatan: "Takut anak tidak cocok rasa, ongkos kirim, atau jam antar terlambat.",
      d2Pembeda: "Menu disusun mingguan dengan porsi ramah anak dan rute kirim terjadwal.",
      d2HargaReguler: "Rp 175.000 / paket 5 hari (simulasi)",
      d2MaksDiskon: "Maks 10% untuk pelanggan baru di minggu pertama",
      d2Bonus: "Gratis kartu menu mingguan / pilihan rasa buah (biaya kecil)",
      d2Kuota: "Maks 35 paket/hari sesuai kapasitas dapur",
      d2AturanKirim: "Rute kirim lokal pagi; transfer lunas H-1 sebelum masak.",
      d2KlaimCek: [0, 1, 2, 3, 4],
      d3Periode: "Kuartal 1 2027 (Simulasi)",
      d3Nilai: "Bersih, tepat waktu, jujur bahan, ramah keluarga.",
      d3FokusUtama: "Menjadi solusi makan siang harian terjadwal untuk keluarga lokal.",
      d3TargetOmzet: "Rp 35.000.000 / bulan (simulasi bersyarat)",
      d3TargetProfit: "Margin bersih minimal 20% setelah biaya kirim & iklan",
      d3TargetOrder: "200 paket / bulan",
      d3SlaCs: "< 10 menit pada jam 07.00–20.00 WIB",
      d3Kenalkan: "Konten video pendek rutinitas masak pagi & ide menu keluarga (20 konten/minggu).",
      d3Yakinkan: "Uji iklan lokal berfilter radius + bukti ulasan asli & jadwal menu.",
      d3Tuai: "Pengingat perpanjangan tiap Kamis sore di WhatsApp + tindak lanjut chat menggantung.",
      d3Fokus1: "Rapikan kode sumber chat agar tahu pesanan datang dari konten atau iklan (target 100% terlacak).",
      d3Fokus2: "Jaga waktu balas CS di bawah 10 menit pada jam ramai.",
      d3Fokus3: "Naikkan rasio perpanjangan minggu ke-2 lewat pengingat WhatsApp terjadwal.",
      d3Masalah1: "Sebagian pelanggan chat di malam hari namun baru dibalas esok siang.",
      d3Masalah2: "Jadwal pengingat perpanjangan mingguan masih manual.",
      d3Masalah3: "Belum ada pemisahan pencatatan pelanggan baru vs langganan di kasir.",
      d4HariRapat: "Selasa",
      d4JamRapat: "10.00 WIB",
      d4BudgetUji: "Rp 40.000 / hari (uji 7 hari)",
      d4BatasCutLoss: "Biaya per chat > Rp 15.000 selama 3 hari berturut-turut atau kuota 35/hari penuh",
      d4KpiTarget: {
        k1: "20",
        k2: "25",
        k3: "280000",
        k4: "25",
        k5: "11000",
        k6: "15",
        k8: "< 10",
        k10: "45",
        k11: "25",
        k12: "175000",
        k14: "18",
      },
      d4KpiPemilik: {
        k1: "Tim Konten",
        k3: "Tim Iklan",
        k8: "Admin CS",
        k10: "Admin Kasir",
      },
      mpPeriode: "Kampanye Awal Tahun — Simulasi",
      mpTujuan: "45 paket lunas per minggu (gabungan baru & perpanjangan)",
      mpBaseline: "22 paket/minggu (data simulasi)",
      mpTarget: "45 paket/minggu dengan syarat stok, kurir, dan CS siap",
      mpIcp: "Ibu bekerja usia 28–40 tahun radius 10 km.",
      mpPain: "Tidak sempat masak pagi dan khawatir kualitas makanan luar.",
      mpObjection: "Takut anak tidak suka rasa & biaya ongkir.",
      mpUvp: "Menu berganti tiap minggu, masak segar pagi, antar terjadwal.",
      mpTofu: "Video proses dapur pagi & tips bekal praktis.",
      mpMofu: "Iklan lokal + bukti ulasan pelanggan + jadwal menu minggu ini.",
      mpBofu: "Balasan CS ramah, penawaran paket coba, & pengingat perpanjangan.",
      mpPilar: "Proses masak, edukasi gizi sederhana, cerita pelanggan, promo berkuota.",
      mpKeyword1: "MENU",
      mpKeyword2: "katering anak harian, menu bekal praktis lokal",
      mpKeyword3: "susah masak pagi, ide bekal anak",
      mpKodeLead: "ADS-MENU-Q1",
      mpPraTayang: [0, 1, 2],
      mpBudgetUji: "Rp 40.000/hari",
      mpBudgetScale: "Naik bertahap 15–20% bila lolos uji & kapasitas cukup",
      mpKillRule: "Berhenti bila biaya chat > Rp 15.000 selama 3 hari berturut-turut.",
    },
  },
  {
    id: "layanan",
    label: "Layanan Lokal / Klinik",
    sublabel: "Simulasi reservasi slot & chat WA",
    data: {
      namaBisnis: "Contoh: Rumah Perawatan Keluarga (Simulasi)",
      tanggal: "2026-12-23",
      namaOwner: "Bapak/Ibu Nanda (Simulasi)",
      namaPendamping: "Tim Mazarin",
      d1Produk: "Layanan perawatan terjadwal per sesi (durasi 60 menit) dengan tenaga terlatih.",
      d1ProdukSt: "Terlihat",
      d1Masalah: "Sulit mencari tempat layanan yang nyaman, bersih, dan jadwalnya pasti tanpa antre lama.",
      d1MasalahSt: "Terlihat",
      d1Pasar: "Stabil sepanjang bulan, naik di akhir pekan.",
      d1PasarSt: "Terlihat",
      d1Hasil: "Pelanggan merasa tenang, nyaman, dan mendapatkan jadwal tepat waktu.",
      d1HasilSt: "Terlihat",
      d1Bukti: "Foto ruangan bersih, sertifikasi tenaga terlatih, dan ulasan pelanggan asli.",
      d1BuktiSt: "Terlihat",
      d1Tawaran: "Paket layanan tunggal atau paket hemat 3 kunjungan terjadwal.",
      d1TawaranSt: "Terlihat",
      d1Pesanan30: "120 kunjungan (simulasi)",
      d1Repeat: "Sekitar 40% kembali dalam 60 hari",
      d1HargaJual: "220000",
      d1Hpp: "45000",
      d1Kemasan: "15000",
      d1Ongkir: "0",
      d1Komisi: "35000",
      d1Icp: "Keluarga muda area kota radius 8 km yang mengutamakan kenyamanan dan kebersihan.",
      d1BukanTarget: "Pelanggan di luar kota atau yang mencari layanan tanpa reservasi jadwal.",
      d1Kanal: "Instagram, Google Maps, WhatsApp, Threads",
      d1Sosok: "Praktisi/terapis berpengalaman yang menjelaskan prosedur dengan bahasa sederhana",
      d1KontenYakin: "Tur ruangan, penjelasan alur layanan, dan tanya-jawab keberatan umum",
      d1Jalur: "WhatsApp CS (reservasi slot harian)",
      d1KapChat: "60",
      d1KapOrder: "14",
      d1TitikRawan: "Slot hari Sabtu–Minggu cepat penuh sementara hari kerja masih kosong.",
      d1Kesimpulan1: "Cukup kuat",
      d1Kesimpulan2: "Pembeli & jalur jelas",
      d1Keputusan: "Lanjut ke Kanvas Penawaran",
      d2Segmen: "Keluarga muda lokal yang butuh layanan nyaman & terjadwal.",
      d2Masalah: "Takut antre, bingung memilih layanan yang cocok, ragu soal kebersihan.",
      d2Janji: "Reservasi jelas tanpa antre, ruangan disterilkan tiap sesi, ditangani staf terlatih.",
      d2Utama: "Paket 3 Sesi Perawatan Terjadwal (bisa dipakai 60 hari).",
      d2PintuMasuk: "Sesi Pertama + konsultasi kebutuhan singkat.",
      d2Ulang: "Pengingat jadwal kunjungan berikutnya 30 hari setelah sesi terakhir.",
      d2Bukti: "Sertifikasi resmi staf, ulasan Maps asli, dan video suasana ruang.",
      d2Keberatan: "Jarak lokasi, kecocokan jadwal, dan ragu apakah benar-benar nyaman.",
      d2Pembeda: "Satu slot satu pelanggan tanpa menunggu lama dan konsultasi sebelum tindakan.",
      d2HargaReguler: "Rp 220.000 / sesi (simulasi)",
      d2MaksDiskon: "Promo khusus hanya untuk mengisi slot hari kerja Senin–Kamis",
      d2Bonus: "Konsultasi awal & panduan perawatan ringan di rumah",
      d2Kuota: "14 slot/hari (sesuai ruang & tenaga kerja)",
      d2AturanKirim: "Reservasi melalui WA; konfirmasi ulang H-1.",
      d2KlaimCek: [0, 1, 2, 3, 4],
      d3Periode: "Kuartal 1 2027 (Simulasi)",
      d3Nilai: "Ramah, higienis, tepat waktu, tanpa klaim berlebihan.",
      d3FokusUtama: "Meratakan keterisian slot hari kerja (Senin–Kamis) selain akhir pekan.",
      d3TargetOmzet: "Rp 60.000.000 / bulan (simulasi bersyarat)",
      d3TargetProfit: "Margin bersih minimal 25%",
      d3TargetOrder: "270 sesi / bulan",
      d3SlaCs: "< 5 menit saat jam operasional",
      d3Kenalkan: "Konten edukasi & suasana layanan agar audiens lokal merasa akrab.",
      d3Yakinkan: "Iklan khusus hari kerja dengan kuota slot riil dan ulasan Google Maps.",
      d3Tuai: "Tindak lanjut chat yang belum jadi booking & pengingat kunjungan ulang.",
      d3Fokus1: "Naikkan keterisian slot Senin–Kamis dari 40% menjadi 70%.",
      d3Fokus2: "Pastikan setiap chat reservasi tercatat sumbernya sampai kasir.",
      d3Fokus3: "Standarkan skrip CS untuk tanya kebutuhan sebelum menyebut harga.",
      d3Masalah1: "Akhir pekan sering penuh sehingga banyak chat tertolak.",
      d3Masalah2: "Hari kerja masih sepi dan belum ada penawaran pengisi jadwal.",
      d3Masalah3: "Sebagian chat bertanya harga lalu berhenti tanpa ditindaklanjuti.",
      d4HariRapat: "Rabu",
      d4JamRapat: "13.00 WIB",
      d4BudgetUji: "Rp 50.000 / hari (uji slot hari kerja)",
      d4BatasCutLoss: "Biaya per chat > Rp 18.000 selama 3 hari atau slot hari kerja sudah penuh",
      d4KpiTarget: {
        k1: "15",
        k2: "30",
        k3: "350000",
        k4: "30",
        k5: "12000",
        k6: "18",
        k8: "< 5",
        k10: "65",
        k11: "30",
        k12: "220000",
        k14: "22",
      },
      d4KpiPemilik: {
        k1: "Tim Konten",
        k3: "Tim Iklan",
        k8: "Admin Resepsionis",
        k10: "Admin Kasir",
      },
      mpPeriode: "Pengisian Slot Hari Kerja — Simulasi",
      mpTujuan: "Tambah 20 booking Senin–Kamis per minggu",
      mpBaseline: "25 booking Senin–Kamis/minggu (simulasi)",
      mpTarget: "45 booking Senin–Kamis/minggu (terbatas ruang & terapis)",
      mpIcp: "Keluarga muda radius 8 km.",
      mpPain: "Sulit dapat jadwal tanpa antre & butuh tempat tepercaya.",
      mpObjection: "Takut lokasi jauh atau jam tidak cocok.",
      mpUvp: "Jadwal pasti tanpa antre, higienis, ditangani staf terlatih.",
      mpTofu: "Video suasana ruang & edukasi ringan.",
      mpMofu: "Iklan khusus slot Senin–Kamis + ulasan pelanggan asli.",
      mpBofu: "Pesan pengingat H-1 & tindak lanjut ramah di WhatsApp.",
      mpPilar: "Suasana ruang, edukasi, tanya-jawab, cerita pelanggan.",
      mpKeyword1: "SLOT",
      mpKeyword2: "layanan keluarga terdekat, reservasi perawatan lokal",
      mpKeyword3: "susah cari jadwal, layanan bersih nyaman",
      mpKodeLead: "ADS-WEEKDAY-01",
      mpPraTayang: [0, 1, 2],
      mpBudgetUji: "Rp 50.000/hari",
      mpBudgetScale: "Naik bertahap 15–20% bila slot terisi & margin sehat",
      mpKillRule: "Berhenti bila biaya chat > Rp 18.000 selama 3 hari berturut-turut.",
    },
  },
  {
    id: "musiman",
    label: "Produk Musiman / Pre-Order",
    sublabel: "Simulasi paket keluarga & bukti proses",
    data: {
      namaBisnis: "Contoh: Paket Keluarga Berkah (Simulasi)",
      tanggal: "2026-12-23",
      namaOwner: "Bapak Hadi (Simulasi)",
      namaPendamping: "Tim Mazarin",
      d1Produk: "Paket produk musiman/acara keluarga dengan layanan siap antar & dokumentasi transparan.",
      d1ProdukSt: "Terlihat",
      d1Masalah: "Khawatir kualitas tidak sesuai foto, proses tidak transparan, atau kirim telat saat hari acara.",
      d1MasalahSt: "Terlihat",
      d1Pasar: "Meningkat tajam di musim acara keluarga, awal tahun, dan menjelang hari besar.",
      d1PasarSt: "Terlihat",
      d1Hasil: "Acara berjalan tenang karena pengiriman tepat waktu dan dokumentasi dikirim jelas.",
      d1HasilSt: "Terlihat",
      d1Bukti: "Foto/video proses asli, testimoni pelanggan (dengan izin), dan rekam pengiriman.",
      d1BuktiSt: "Terlihat",
      d1Tawaran: "Paket keluarga lengkap dengan pilihan jadwal antar & bukti dokumentasi.",
      d1TawaranSt: "Terlihat",
      d1Pesanan30: "45 paket (simulasi)",
      d1Repeat: "Sekitar 25% merekomendasikan ke kerabat",
      d1HargaJual: "1450000",
      d1Hpp: "860000",
      d1Kemasan: "85000",
      d1Ongkir: "75000",
      d1Komisi: "60000",
      d1Icp: "Keluarga usia 27–45 tahun yang sedang merencanakan acara penting dalam 1–2 bulan ke depan.",
      d1BukanTarget: "Pencari harga termurah tanpa memperhatikan standar kualitas & dokumentasi.",
      d1Kanal: "Instagram, Facebook, Threads, WhatsApp, rujukan keluarga",
      d1Sosok: "Pemilik & tim operasional yang tampil terbuka di lokasi produksi",
      d1KontenYakin: "Video proses nyata, penjelasan pilihan paket, dan testimoni pelanggan asli",
      d1Jalur: "WhatsApp CS (konsultasi kebutuhan & jadwal)",
      d1KapChat: "40",
      d1KapOrder: "8",
      d1TitikRawan: "Produksi dan pengiriman saat tanggal ramai bersamaan.",
      d1Kesimpulan1: "Cukup kuat",
      d1Kesimpulan2: "Pembeli & jalur jelas",
      d1Keputusan: "Lanjut ke Kanvas Penawaran",
      d2Segmen: "Keluarga yang merencanakan acara 2–8 minggu ke depan.",
      d2Masalah: "Takut salah pilih vendor, khawatir hasil tidak sesuai harapan.",
      d2Janji: "Proses terbuka, dokumentasi jelas, pengiriman sesuai jadwal yang disepakati.",
      d2Utama: "Paket Lengkap Siap Antar (prioritas nilai transaksi sehat).",
      d2PintuMasuk: "Konsultasi pemilihan paket & cek ketersediaan tanggal via WA.",
      d2Ulang: "Program rujukan ramah keluarga (dengan apresiasi transparan).",
      d2Bukti: "Dokumentasi produksi & pengiriman asli dari pesanan sebelumnya.",
      d2Keberatan: "Nominal cukup besar, takut transfer ke vendor baru, bingung memilih paket.",
      d2Pembeda: "Transparansi proses langkah demi langkah & kuota harian dibatasi agar mutu terjaga.",
      d2HargaReguler: "Rp 1.450.000 / paket (simulasi)",
      d2MaksDiskon: "Tidak memotong harga besar; utamakan bonus nilai tambah yang terukur",
      d2Bonus: "Dokumentasi foto/video pengiriman & kartu ucapan",
      d2Kuota: "Maks 8 pesanan/hari untuk menjaga ketepatan waktu",
      d2AturanKirim: "Booking tanggal dengan DP; pelunasan sebelum pengiriman.",
      d2KlaimCek: [0, 1, 2, 3, 4],
      d3Periode: "Kuartal 1 2027 (Simulasi)",
      d3Nilai: "Amanah, transparan, tepat waktu, sopan.",
      d3FokusUtama: "Menjaga kepercayaan calon pembeli sejak chat pertama sampai dokumentasi diterima.",
      d3TargetOmzet: "Rp 75.000.000 / bulan (simulasi bersyarat)",
      d3TargetProfit: "Margin bersih minimal 20%",
      d3TargetOrder: "52 paket / bulan",
      d3SlaCs: "< 10 menit jam kerja",
      d3Kenalkan: "Cerita di balik proses produksi, checklist persiapan acara, & edukasi pembeli.",
      d3Yakinkan: "Bukti pengiriman nyata & penjelasan terbuka cara memilih paket.",
      d3Tuai: "Pendampingan konsultasi bertahap di WA + tindak lanjut jadwal acara.",
      d3Fokus1: "Rapikan galeri bukti proses & FAQ agar calon pembeli cepat yakin.",
      d3Fokus2: "Catat tanggal rencana acara setiap lead agar tindak lanjut tepat waktu.",
      d3Fokus3: "Disiplin kuota 8 order/hari agar pengiriman tidak pernah telat.",
      d3Masalah1: "Banyak calon pembeli masih bertanya lalu menunda sampai mendekati hari H.",
      d3Masalah2: "Belum ada pencatatan tanggal acara di CRM/Sheets.",
      d3Masalah3: "Video bukti proses masih tersebar di HP tim.",
      d4HariRapat: "Kamis",
      d4JamRapat: "09.30 WIB",
      d4BudgetUji: "Rp 60.000 / hari",
      d4BatasCutLoss: "Biaya per chat berkualitas melewati Rp 35.000 selama 4 hari berturut-turut",
      d4KpiTarget: {
        k1: "16",
        k2: "20",
        k3: "420000",
        k4: "22",
        k5: "19000",
        k6: "12",
        k8: "< 10",
        k10: "13",
        k11: "25",
        k12: "1450000",
        k14: "3",
      },
      d4KpiPemilik: {
        k1: "Tim Konten",
        k3: "Tim Iklan",
        k8: "Admin Konsultasi",
        k10: "Admin Kasir",
      },
      mpPeriode: "Kampanye Musiman Awal Tahun — Simulasi",
      mpTujuan: "13 paket lunas per minggu dengan mutu pengiriman terjaga",
      mpBaseline: "9 paket/minggu (simulasi)",
      mpTarget: "13 paket/minggu (batas kuota 8 paket/hari)",
      mpIcp: "Keluarga usia 27–45 tahun merencanakan acara dalam 1–2 bulan.",
      mpPain: "Takut salah pilih vendor & kirim terlambat.",
      mpObjection: "Nominal besar, butuh kepastian proses & bukti nyata.",
      mpUvp: "Proses terbuka, dokumentasi jelas, pengiriman tepat waktu.",
      mpTofu: "Checklist persiapan acara & video proses jujur.",
      mpMofu: "Iklan edukasi + bukti pengiriman asli & panduan pilih paket.",
      mpBofu: "Konsultasi WA bertahap & tindak lanjut sesuai tanggal acara.",
      mpPilar: "Transparansi proses, edukasi persiapan, testimoni asli, FAQ.",
      mpKeyword1: "PAKET",
      mpKeyword2: "rekomendasi paket keluarga, cara pilih vendor amanah",
      mpKeyword3: "takut salah pilih vendor, checklist acara keluarga",
      mpKodeLead: "ADS-PO-Q1",
      mpPraTayang: [0, 1, 2],
      mpBudgetUji: "Rp 60.000/hari",
      mpBudgetScale: "Naik bertahap 15% selama kuota tanggal masih kosong",
      mpKillRule: "Berhenti bila biaya chat berkualitas > Rp 35.000 selama 4 hari.",
    },
  },
];
