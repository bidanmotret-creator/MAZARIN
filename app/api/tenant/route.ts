import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { COOKIE_ACTIVE_CLIENT, COOKIE_PRESENT_LOCK } from "@/lib/tenants";

const MAX_AGE = 60 * 60 * 12;

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ ok: false, message: "Silakan masuk lagi." }, { status: 401 });
  }

  let body: { clientCode?: unknown; presentationLock?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Data tidak terbaca." }, { status: 400 });
  }

  const allowedCodes = (user.allowedTenants ?? []).map((t) => t.code);
  const res = NextResponse.json({ ok: true });
  const cookieOpts = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  };

  if (typeof body.clientCode === "string" && body.clientCode.trim()) {
    const requested = body.clientCode.trim().toUpperCase();
    if (!allowedCodes.includes(requested)) {
      return NextResponse.json(
        { ok: false, message: "Akun Anda tidak ditugaskan pada ruang kerja klien tersebut." },
        { status: 403 }
      );
    }
    res.cookies.set(COOKIE_ACTIVE_CLIENT, requested, cookieOpts);
  }

  if (typeof body.presentationLock === "boolean") {
    res.cookies.set(COOKIE_PRESENT_LOCK, body.presentationLock ? "1" : "0", cookieOpts);
  }

  return res;
}
