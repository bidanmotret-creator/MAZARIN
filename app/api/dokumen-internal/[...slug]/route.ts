import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";

const BASE_DIR = path.join(process.cwd(), "data", "dokumen-internal");

const ALLOWED_EXT: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

export async function GET(
  _req: Request,
  context: { params: { slug: string[] } }
) {
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }
  if (user.userType !== "MAZARIN") {
    return NextResponse.json(
      { error: "Dokumen ini khusus internal tim Mazarin." },
      { status: 403 }
    );
  }

  const parts = context.params.slug || [];
  if (parts.length === 0 || parts.some((p) => p.includes("..") || p.includes("\\") || p.includes("\0"))) {
    return NextResponse.json({ error: "Jalur tidak valid." }, { status: 400 });
  }

  const resolved = path.resolve(BASE_DIR, ...parts);
  if (!resolved.startsWith(BASE_DIR + path.sep)) {
    return NextResponse.json({ error: "Jalur tidak diizinkan." }, { status: 403 });
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = ALLOWED_EXT[ext];
  if (!contentType) {
    return NextResponse.json({ error: "Jenis berkas tidak didukung." }, { status: 404 });
  }

  try {
    const data = await readFile(resolved);
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Berkas tidak ditemukan." }, { status: 404 });
  }
}
