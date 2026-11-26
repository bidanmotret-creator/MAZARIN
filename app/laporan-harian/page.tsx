import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import DailyIntegratorBoard from "@/components/DailyIntegratorBoard";
import { Hero } from "@/components/Visual";
import { currentUser } from "@/lib/auth";
import { callApi } from "@/lib/api";
import { pesanGalat } from "@/lib/galat";
import { L } from "@/lib/labels";
import type { ScorecardData, WorkData } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function DailyReportPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  let scorecard: ScorecardData | null = null;
  let work: WorkData | null = null;
  let error = "";
  try {
    const [sc, wk] = await Promise.all([
      callApi<ScorecardData>("scorecard.get", user.email, {}),
      callApi<WorkData>("work.list", user.email, {}),
    ]);
    scorecard = sc;
    work = wk;
  } catch (e: any) {
    error = pesanGalat(e);
  }

  const namaKlien = user.activeTenant?.name || L.client;
  const waOwner = user.activeTenant?.ownerWa || L.ownerWa;
  const waMazarin = user.activeTenant?.mazarinWa || L.mazarinWa;

  return (
    <>
      <Topbar user={user} active="daily" />
      <main className="wrap">
        <Hero
          kicker={`Mazarin Operational System${namaKlien ? ` \u00B7 ${namaKlien}` : ""} \u00B7 Jalur WA Pendamping Mazarin`}
          teks="Ringkasan kondisi & analisis marketing terkini dalam 1 layar, siap dikirim dari Nomor WA Resmi Mazarin ke Owner Klien untuk koordinasi dan pengambilan keputusan."
        >
          Laporan Harian &amp; Koordinasi Owner
        </Hero>
        {error && <p className="banner alert" role="alert">Data belum bisa dimuat: {error}</p>}
        {scorecard && work && (
          <DailyIntegratorBoard
            key={user.activeTenant?.code || "default"}
            scorecard={scorecard}
            work={work}
            clientName={namaKlien}
            defaultOwnerWa={waOwner}
            mazarinWa={waMazarin}
          />
        )}
      </main>
    </>
  );
}
