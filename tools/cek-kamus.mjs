// Pemindai kamus klien: gagal (exit 1) bila istilah terlarang ada di teks tampil.
// Jalankan: node tools/cek-kamus.mjs   (tambah --ringkas untuk hitungan per berkas)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const TERLARANG = [
  /\bEOS\b/, /\bScorecard\b/, /\bRocks?\b/, /\bLevel 10\b/, /\bIssues?\b/, /\bIDS\b/,
  /Identify,\s*Discuss,\s*Solve/i, /To-Do/, /\bV\/TO\b/, /Accountability/, /\bSegue\b/,
  /\bHeadlines\b/, /\bConclude\b/, /\bGWC\b/, /\bVisionary\b/, /\bIntegrator\b/,
  /Cascading message/i,
];
const FOLDER = ["app", "components", "lib"];
const lewati = (p) => /\.(bak|sblm)|sblm-|\.bak/.test(p) || /(mock|types)\.ts$/.test(p);
const ringkas = process.argv.includes("--ringkas");

function* berkas(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) yield* berkas(p);
    else if (/\.(tsx?|css)$/.test(n) && !lewati(p)) yield p;
  }
}
// Tangkap semua literal string/template (tanpa geser kutip pada string pendek) + teks JSX sebaris/multibaris.
function teksTampil(baris) {
  const b = baris.trim();
  if (b.startsWith("//") || b.startsWith("import ") || b.startsWith("*") || b.startsWith("/*")) return [];
  const hasil = [];
  for (const m of baris.matchAll(/"([^"\n]*)"|`([^`\n]*)`|>([^<>\n]+)|}([^<>"{}()\n]+)</g)) {
    const s = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? "").trim();
    if (s.length >= 3) hasil.push(s);
  }
  return hasil.filter((t) => /\s/.test(t) || /[A-Z]/.test(t)).filter((t) => !/^[a-z]+(\.[a-z]+)+$/.test(t));
}
let total = 0;
for (const d of FOLDER) for (const f of berkas(d)) {
  let n = 0;
  readFileSync(f, "utf8").split(/\r?\n/).forEach((baris, i) => {
    for (const t of teksTampil(baris)) if (TERLARANG.some((r) => r.test(t))) { n++; if (!ringkas) console.log(`${f}:${i + 1}  ${t.slice(0, 90)}`); }
  });
  if (n && ringkas) console.log(String(n).padStart(4), f);
  total += n;
}
console.log(total ? `\nGAGAL: ${total} teks tampil memuat istilah terlarang.` : "\nLOLOS: tidak ada istilah terlarang di teks tampil.");
process.exit(total ? 1 : 0);
