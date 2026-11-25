import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import Istilah from "@/components/Istilah";
import VtoBoard from "@/components/VtoBoard";
import { Hero } from "@/components/Visual";
import { currentUser } from "@/lib/auth";
import { callApi } from "@/lib/api";
import { pesanGalat } from "@/lib/galat";
import type { VtoData } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function VtoPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  let data: VtoData | null = null;
  let error = "";
  try {
    data = await callApi<VtoData>("vto.get", user.email, {});
  } catch (e: any) {
    error = pesanGalat(e);
  }

  return (
    <>
      <Topbar user={user} active="vto" />
      <main className="wrap">
        <Hero kicker="Mazarin Operational System · Satu Halaman Arah Bisnis" teks="Tujuan, Nilai Inti, Strategi Pemasaran, Target 3 Tahun, Rencana 1 Tahun, serta keterkaitannya ke Fokus 90 Hari.">
          <Istilah id="vto" ukuran="judul" />
        </Hero>
        {error && <p className="banner alert" role="alert">Data belum bisa dimuat: {error}</p>}
        {data && <VtoBoard data={data} />}
      </main>
    </>
  );
}
