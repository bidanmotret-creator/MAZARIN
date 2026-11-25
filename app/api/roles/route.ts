import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { callApi } from "@/lib/api";

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, message: "Sesi habis, silakan masuk kembali." }, { status: 401 });
  try {
    const body = await req.json();
    const act = body?.action === "seed" ? "roles.seed" : "roles.save";
    const data = await callApi(act, user.email, body);
    return NextResponse.json({ ok: true, data });
  } catch (e: any) {
    return NextResponse.json({ ok: false, message: e?.message || "Gagal memperbarui Peta Peran." }, { status: 400 });
  }
}
