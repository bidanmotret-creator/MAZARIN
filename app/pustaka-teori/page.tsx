import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import TeoriClient from "@/components/TeoriClient";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Pustaka Teori & Jurnal Marketing — Mazarin",
  description:
    "33 hukum empiris jurnal peer-reviewed untuk Ads, Konten, Sosmed, Strategi Alternatif Leads, dan Promo/Event lengkap dengan grafik visual dan studi kasus storytelling bisnis aktif.",
};

export default async function PustakaTeoriPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  if (user.userType !== "MAZARIN") {
    return (
      <>
        <Topbar user={user} active="teori" />
        <main className="wrap">
          <div className="hero">
            <div className="kicker">Akses Terbatas</div>
            <h1>Pustaka Teori &amp; Riset (Internal Mazarin)</h1>
            <p className="muted">
              Halaman ini memuat studi kasus lintas bisnis klien aktif sehingga khusus
              dapat dibuka oleh akun tim internal Mazarin.
            </p>
          </div>
          <Link className="btn" href="/kit-klien">
            Buka Kit Klien (Versi Publik)
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Topbar user={user} active="teori" />
      <main className="wrap">
        <TeoriClient />
      </main>
    </>
  );
}
