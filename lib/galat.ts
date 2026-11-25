// Pesan galat yang aman dilihat klien. Detail teknis hanya ke log server (dan ke layar saat pengembangan).
export function pesanGalat(e: unknown): string {
  const raw = e instanceof Error ? e.message : String(e);
  console.error("[MOS] galat memuat data:", raw);
  if (process.env.NODE_ENV !== "production") return raw;
  if (/belum diisi/i.test(raw)) return "Sambungan data belum diatur. Hubungi tim Mazarin.";
  if (/FORBIDDEN|tidak terdaftar|nonaktif/i.test(raw)) return "Akun Anda belum punya akses ke data ini. Hubungi tim Mazarin.";
  return "Coba muat ulang halaman. Bila berulang, hubungi tim Mazarin.";
}
