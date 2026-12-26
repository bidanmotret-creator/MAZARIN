import type { IdIstilah } from "@/lib/glossary";

export type MenuKey =
  | "home" | "scorecard" | "input" | "daily" | "meeting" | "rocks"
  | "vto" | "issues" | "todo" | "roles" | "framework" | "teori" | "kit" | "dokumen" | "account";

export type MenuItem = {
  key: MenuKey;
  href: string;
  label: string; // teks di navbar
  istilah?: IdIstilah; // judul kartu dan halaman memakai istilah + arti pendukung
  emoji?: string;
  text?: string;
  soon?: boolean; // halaman belum jadi
  kartu?: boolean; // tampil sebagai kartu di Beranda
};

// Satu-satunya daftar menu. Navbar dan Beranda dibuat dari sini.
export const MENU: MenuItem[] = [
  { key: "home", href: "/", label: "Beranda" },
  { key: "scorecard", href: "/kartu-skor", label: "Kartu Skor", istilah: "scorecard", emoji: "\u{1F4CA}", text: "Angka mingguan: mana yang sesuai jalur, mana yang perlu dibahas.", kartu: true },
  { key: "input", href: "/kartu-skor/isi", label: "Isi Kartu Skor", emoji: "\u270F\uFE0F", text: "Isi angka minggu ini dalam beberapa menit.", kartu: true },
  { key: "daily", href: "/laporan-harian", label: "Laporan Harian", emoji: "\u{1F4DD}", text: "Kondisi marketing terkini & pesan WA Pendamping Mazarin ke owner.", kartu: true },
  { key: "meeting", href: "/level-10", label: "Rapat Mingguan", istilah: "level10", emoji: "\u{1F91D}", text: "Agenda 90 menit, tersimpan rapi.", kartu: true },
  { key: "rocks", href: "/rocks", label: "Fokus 90 Hari", istilah: "rocks", emoji: "\u{1F3AF}", text: "Prioritas 90 hari dan progresnya.", kartu: true },
  { key: "vto", href: "/vto", label: "Lembar Arah", istilah: "vto", emoji: "\u{1F9ED}", text: "Tujuan, target, dan janji utama dalam satu halaman.", kartu: true },
  { key: "issues", href: "/issues", label: "Daftar Masalah", istilah: "issues", emoji: "\u{1F4CC}", text: "Daftar masalah yang perlu dibereskan, dengan cara Angkat, Bahas, Selesaikan.", kartu: true },
  { key: "todo", href: "/to-do", label: "Tugas 7 Hari", istilah: "todo", emoji: "\u2705", text: "Tugas 7 hari, lengkap dengan penanggung jawab dan tenggat.", kartu: true },
  { key: "roles", href: "/accountability-chart", label: "Peta Peran", istilah: "accountabilityChart", emoji: "\u{1F465}", text: "Siapa memegang peran apa, satu peran satu penanggung jawab.", kartu: true },
  { key: "framework", href: "/framework", label: "Framework", emoji: "\u{1F9E9}", text: "Formula Winning Marketing 5W+1H, 3 Posisi Mazarin, contoh 4 klien, & matriks 2×2.", kartu: true },
  { key: "teori", href: "/pustaka-teori", label: "Pustaka Teori", emoji: "\u{1F4DA}", text: "33 hukum empiris jurnal marketing, 15 grafik warna, & kisah studi kasus bisnis aktif.", kartu: true },
  { key: "kit", href: "/kit-klien", label: "Kit Klien", emoji: "\u{1F4CB}", text: "4 dokumen fondasi, marketing plan, dan pitch deck (ramah HP).", kartu: true },
  { key: "dokumen", href: "/dokumen-internal", label: "Dokumen", emoji: "\u{1F4C2}", text: "Kumpulan panduan SOP, kartu skor, & alur lead internal (21–22 Des).", kartu: true },
  { key: "account", href: "/akun", label: "Akun" },
];