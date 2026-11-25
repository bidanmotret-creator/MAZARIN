import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import Istilah from "@/components/Istilah";
import RolesBoard from "@/components/RolesBoard";
import { Hero } from "@/components/Visual";
import { currentUser } from "@/lib/auth";
import { callApi } from "@/lib/api";
import { pesanGalat } from "@/lib/galat";
import type { RolesData } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function RolesPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  let data: RolesData | null = null;
  let error = "";
  try {
    data = await callApi<RolesData>("roles.get", user.email, {});
  } catch (e: any) {
    error = pesanGalat(e);
  }

  return (
    <>
      <Topbar user={user} active="roles" />
      <main className="wrap">
        <Hero kicker="Mazarin Operational System · Satu Peran Satu Penanggung Jawab" teks="Memastikan setiap fungsi inti (Arah, Performa, Ekosistem, dan Konversi) punya pemilik yang paham, mau, dan punya kapasitas.">
          <Istilah id="accountabilityChart" ukuran="judul" />
        </Hero>
        {error && <p className="banner alert" role="alert">Data belum bisa dimuat: {error}</p>}
        {data && <RolesBoard data={data} />}
      </main>
    </>
  );
}
