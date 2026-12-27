import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import TeoriClient, { type ModeBaca } from "@/components/TeoriClient";
import { currentUser } from "@/lib/auth";
import { BISNIS_MAP, PILAR_MAP, type BisnisKey, type PilarKey } from "@/lib/teoriData";

export const metadata: Metadata = {
  title: "Pustaka Teori & Jurnal Marketing — Mazarin",
  description:
    "33 hukum empiris jurnal peer-reviewed untuk Ads, Konten, Sosmed, Strategi Alternatif Leads, dan Promo/Event lengkap dengan grafik visual dan studi kasus storytelling bisnis aktif.",
};

const VALID_MODES: ModeBaca[] = ["kartu", "galeri", "ringkas", "agency"];

export default async function PustakaTeoriPage({
  searchParams,
}: {
  searchParams?: { pilar?: string; mode?: string; bisnis?: string };
}) {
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

  const rawPilar = String(searchParams?.pilar || "").toUpperCase();
  const rawMode = String(searchParams?.mode || "").toLowerCase();
  const rawBisnis = String(searchParams?.bisnis || "").toUpperCase();

  const initialPilar: PilarKey | "ALL" =
    rawPilar in PILAR_MAP ? (rawPilar as PilarKey) : "ALL";
  const initialMode: ModeBaca = VALID_MODES.includes(rawMode as ModeBaca)
    ? (rawMode as ModeBaca)
    : "kartu";
  const initialBisnis: BisnisKey | "ALL" =
    rawBisnis in BISNIS_MAP ? (rawBisnis as BisnisKey) : "ALL";

  return (
    <>
      <Topbar user={user} active="teori" />
      <main className="wrap">
        <TeoriClient
          initialPilar={initialPilar}
          initialMode={initialMode}
          initialBisnis={initialBisnis}
        />
      </main>
    </>
  );
}
