import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import { currentUser } from "@/lib/auth";

export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  const daftarKlien = user.allowedTenants ?? [];
  return (
    <>
      <Topbar user={user} active="account" />
      <main className="wrap">
        <h1>Akun saya</h1>
        <p className="muted">
          {user.email}
          {user.role ? ` \u00B7 ${user.role}` : ""}
          {user.activeTenant ? ` \u00B7 Ruang kerja aktif: ${user.activeTenant.name}` : ""}
        </p>
        {user.userType === "MAZARIN" && daftarKlien.length > 0 && (
          <div className="card narrow" style={{ marginTop: 16 }}>
            <h2>Penugasan Ruang Kerja PIC</h2>
            <p className="muted" style={{ margin: "6px 0 10px" }}>
              Akun Tim Mazarin ini diizinkan membuka {daftarKlien.length} ruang kerja berikut:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {daftarKlien.map((t) => (
                <span key={t.code} className={`chip ${t.code === user.activeTenant?.code ? "ok" : "na"}`}>
                  {t.name} ({t.code})
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="card narrow" style={{ marginTop: 16 }}>
          <h2>Ganti kata sandi</h2>
          <ChangePasswordForm />
        </div>
      </main>
    </>
  );
}
