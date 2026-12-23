import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import FrameworkClient from "@/components/FrameworkClient";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Formula Winning Marketing (Framework 5W+1H) — Mazarin",
  description:
    "Master Framework 5W+1H Mazarin: Flowchart, 3 Posisi Mazarin, 4 Contoh Klien Aktif, Matriks Campaign 2x2, serta Checklist & Kartu Skor 8 Role.",
};

export default async function FrameworkPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  if (user.userType !== "MAZARIN") {
    return (
      <>
        <Topbar user={user} />
        <main className="wrap">
          <div className="hero">
            <div className="kicker">Akses Terbatas</div>
            <h1>Formula Winning Marketing (Internal Mazarin)</h1>
            <p className="muted">
              Halaman ini berisi contoh lintas klien aktif sehingga khusus dapat
              dibuka oleh akun tim internal Mazarin.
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
      <Topbar user={user} />
      <main className="wrap">
        <FrameworkClient />
      </main>
    </>
  );
}
