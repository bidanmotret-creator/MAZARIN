import Link from "next/link";
import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import { currentUser } from "@/lib/auth";

const DOKUMEN_INTERNAL = [
  {
    judul: "Flowchart 1 Lembar (PDF Siap Cetak A4 Landscape) — Master Framework Mazarin",
    desk: "Berkas PDF 1 halaman penuh A4 Landscape siap langsung cetak atau kirim ke WhatsApp (sudah diperbarui definisi WHERE = tempat audiens berkumpul).",
    href: "/api/dokumen-internal/flowchart-framework-1lembar.pdf",
    tag: "PDF Siap Cetak",
  },
  {
    judul: "Workbook Framework Isi Bersama (PDF 8 Hal. A4 Portrait) — Bahasa Bisnis Baku + Indonesia",
    desk: "Buku kerja siap cetak per bagian (1 bagian = 1 halaman) untuk diisi bersama pemilik bisnis saat onboarding/rapat strategi.",
    href: "/api/dokumen-internal/workbook-framework-isi-bersama.pdf",
    tag: "PDF Siap Cetak Baru",
  },
  {
    judul: "Pitch Deck Aljannah Tour (@aljannahtour) — PDF 11 Slide Siap Cetak A4 Landscape",
    desk: "Audit mendalam IG + Threads (@aljannahtour) lengkap ilustrasi SVG, strategi Master Framework 5W+1H, 6 utas Threads, & roadmap 90 hari.",
    href: "/api/dokumen-internal/pitch-deck-aljannah-tour.pdf",
    tag: "PDF Pitch Deck Baru",
  },
  {
    judul: "Master Kartu Skor Staf — Spreadsheet Evaluatif Padat (Kolom Tanggal + Sparkline + Hit Rate)",
    desk: "43 metrik TOFU → FONDASI dalam format tabel spreadsheet padat, pewarnaan sel otomatis, mini grafik tren, hit rate, & filter status merah/kuning/hijau.",
    href: "/api/dokumen-internal/master-scorecard-staf.html",
    tag: "Spreadsheet Evaluatif",
  },
  {
    judul: "Flowchart 1 Lembar (Versi HTML Web) — Master Framework Winning Marketing Mazarin",
    desk: "Diagram alur visual utuh dalam 1 lembar (siap cetak PDF A4 Landscape): 5W+1H, Gerbang Margin, Matriks 2×2, Customer Journey, 3 Posisi Mazarin, Kartu Skor, & Loop Jika → Maka.",
    href: "/api/dokumen-internal/flowchart-framework-1lembar.html",
    tag: "Diagram 1 Lembar",
  },
  {
    judul: "People, Data & Kartu Skor Mazarin (22 Des)",
    desk: "Dasbor lintas klien khusus internal Mazarin: kesehatan akun, kebutuhan data, dan daftar masalah per klien.",
    href: "/api/dokumen-internal/people-data-scorecard.html",
    tag: "HTML Interaktif",
  },
  {
    judul: "Panduan SOP Gambar: Salah vs Benar (22 Des)",
    desk: "Perbandingan visual contoh thread & konten lengkap dengan tangkapan layar publik.",
    href: "/api/dokumen-internal/panduan-sop-gambar.html",
    tag: "HTML + Gambar",
  },
  {
    judul: "Flowchart Leads Mazarin (21 Des)",
    desk: "Diagram alur pergerakan lead dari konten dan iklan sampai ke CRM & kasir.",
    href: "/api/dokumen-internal/flowchart-leads.html",
    tag: "HTML Interaktif",
  },
  {
    judul: "Catatan Hasil Gagal Tanpa Dampak (22 Des)",
    desk: "Arsip catatan evaluasi dan temuan teknis 22 Desember 2026.",
    href: "/api/dokumen-internal/catatan-hasil-gagal-20261222.md",
    tag: "Catatan Teks",
  },
];

export default async function DokumenInternalPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  if (user.userType !== "MAZARIN") {
    return (
      <>
        <Topbar user={user} />
        <main className="wrap">
          <div className="hero">
            <div className="kicker">Akses Terbatas</div>
            <h1>Dokumen Internal Mazarin</h1>
            <p className="muted">
              Halaman ini khusus tim internal Mazarin karena berisi rangkuman
              lintas klien.
            </p>
          </div>
          <Link className="btn" href="/kit-klien">
            Buka Kit Klien (Siap Pakai)
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Topbar user={user} />
      <main className="wrap">
        <div className="hero">
          <div className="kicker">Khusus Internal Mazarin · Login Diperlukan</div>
          <h1>Pusat Dokumen &amp; Panduan HP</h1>
          <p className="muted">
            Semua berkas penting tanggal 21–22 Desember 2026 dan Kit Klien baru
            dalam satu tautan yang nyaman dibuka dari HP.
          </p>
        </div>

        <div className="kit-stack">
          <Link className="card kit-card fw-accent emerald" href="/framework">
            <div className="kit-step-kicker">Formula Winning Marketing · Interaktif</div>
            <h2>Master Framework 5W+1H, 3 Posisi Mazarin &amp; Contoh 4 Klien Aktif</h2>
            <p className="muted kit-desc">
              Flowchart interaktif, Tur Mentor Mazarin, Matriks Campaign 2×2 (Traffic vs Profit), serta Checklist &amp; Kartu Skor 8 Role.
            </p>
          </Link>

          <a className="card kit-card" href="/kit-klien">
            <div className="kit-step-kicker">Tautan Publik (Tanpa Login)</div>
            <h2>Kit Klien &amp; Pemasaran (4 Dokumen, Marketing Plan, Pitch Deck)</h2>
            <p className="muted kit-desc">
              Aman dibagikan langsung ke calon klien atau klien baru lewat WhatsApp.
            </p>
          </a>

          {DOKUMEN_INTERNAL.map((d) => (
            <a
              key={d.href}
              className="card kit-card"
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="kit-step-kicker">{d.tag} · Internal</div>
              <h2>{d.judul}</h2>
              <p className="muted kit-desc">{d.desk}</p>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}
