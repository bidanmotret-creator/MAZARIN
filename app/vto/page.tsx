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
      <main className="wrap vto-lebar">
        <div className="no-print">
          <Hero kicker="Mazarin Operational System · Satu Halaman Arah Bisnis" teks="Visi di kiri, eksekusi di kanan: dari nilai inti sampai Fokus 90 Hari, semuanya dalam satu halaman.">
            <Istilah id="vto" ukuran="judul" />
          </Hero>
        </div>
        {error && <p className="banner alert" role="alert">Data belum bisa dimuat: {error}</p>}
        {data && <VtoBoard data={data} />}
      </main>
    </>
  );
}
