// Satu-satunya tempat istilah tampilan. Ubah di sini, seluruh layar ikut berubah.
const clientName = (process.env.NEXT_PUBLIC_CLIENT_NAME || "").trim();
const ownerWa = (process.env.NEXT_PUBLIC_OWNER_WA || "").trim();
const mazarinWa = (process.env.NEXT_PUBLIC_MAZARIN_WA || "").trim();

export const L = {
  app: "Mazarin Operational System",
  client: clientName,
  ownerWa,
  mazarinWa,
  appWithClient: clientName ? `Mazarin Operational System · ${clientName}` : "Mazarin Operational System",
  direction: "Lembar Arah",
  focus: "Fokus 90 Hari",
  scorecard: "Kartu Skor",
  scorecardInput: "Isi Kartu Skor Mingguan",
  meeting: "Rapat Mingguan 90 Menit",
  issues: "Daftar Masalah",
  todos: "Tugas 7 Hari",
  roles: "Peta Peran",
  daily: "Laporan Harian",
  status: {
    "ON TRACK": "Sesuai jalur",
    WARNING: "Perlu perhatian",
    "OFF TRACK": "Melenceng",
    "N/A": "Belum ada data",
  } as Record<string, string>,
};

