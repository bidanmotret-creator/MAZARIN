// Memindai TEKS YANG BENAR-BENAR TAMPIL di tiap halaman (bukan kode sumber).
// Pakai: DEV_MOCK=1 npx next dev -p 3111   (terminal lain)   lalu   node tools/cek-render.mjs [http://localhost:3111]
// Gagal (exit 1) bila istilah asli muncul di teks tampil. Pesan galat mode demo ("Aksi tidak dikenal: ...") dilaporkan terpisah.
const BASE = process.argv[2] || "http://localhost:3111";
const HALAMAN = ["", "kartu-skor", "kartu-skor/isi", "rocks", "issues", "to-do", "level-10", "vto", "accountability-chart", "laporan-harian", "akun", "login"];
const TERLARANG = /\bEOS\b|Scorecard|\bRocks?\b|Level 10|\bIssues?\b|\bIDS\b|To-Do|V\/TO|Accountability|\bSegue\b|\bHeadlines\b|\bConclude\b|\bGWC\b|\bVisionary\b|\bIntegrator\b|Core (Values|Focus)|Quarterly|Annual/i;
const dekode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
let total = 0, galat = 0;
for (const p of HALAMAN) {
  const r = await fetch(`${BASE}/${p}`);
  if (r.status !== 200) { console.log(`${r.status} /${p}  (dilewati)`); continue; }
  let h = await r.text();
  h = h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, "");
  const attr = [...h.matchAll(/(?:title|placeholder|aria-label|alt)="([^"]+)"/g)].map((m) => m[1]);
  const teks = dekode(h.replace(/<[^>]+>/g, "\n")).split("\n").map((l) => l.trim()).filter(Boolean).concat(attr);
  for (const l of teks) {
    if (/^Aksi tidak dikenal:/.test(l)) { galat++; continue; }
    if (TERLARANG.test(l)) { total++; console.log(`  /${p}: ${l.slice(0, 100)}`); }
  }
}
console.log(total ? `\nGAGAL: ${total} teks tampil memuat istilah asli.` : `\nLOLOS: tidak ada istilah asli di teks tampil${galat ? ` (${galat} pesan galat mode demo diabaikan)` : ""}.`);
process.exit(total ? 1 : 0);
