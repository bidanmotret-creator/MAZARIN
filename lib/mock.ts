import type { KpiRow, MeetingData, RocksData, RolesData, ScorecardData, VtoData, WeeklyList, WorkData } from "./types";

const st = (t: string) => ({ text: t, icon: "" });
const mk = (dept: string, name: string, owner: string, target: number, vals: (number | null)[]): KpiRow => {
  const last = [...vals].reverse().find((v) => v !== null) ?? 0;
  const pct = target ? (last / target) * 100 : 0;
  const status = st(pct >= 100 ? "ON TRACK" : pct >= 80 ? "WARNING" : "OFF TRACK");
  return {
    department: dept, kpiName: name, owner, linkedRock: "", source: "MANUAL", target, actual: last, status,
    trend: null, consecutiveOffTrack: 0, isStale: false,
    hitRate: { hit: vals.filter((v) => v !== null && v >= target).length, total: vals.filter((v) => v !== null).length },
    history: vals.map((v, i) => ({
      dateLabel: `${String(i + 3).padStart(2, "0")}/08`, dateFull: `${i + 3} Agu 2026`, hasData: v !== null,
      actual: v, target, status: v === null ? null : st(v >= target ? "ON TRACK" : v >= target * 0.8 ? "WARNING" : "OFF TRACK"),
    })),
  };
};

const company = [
  mk("COMPANY", "Lead masuk", "Karvien", 120, [90, 100, null, 110, 125, 118, 130, 121, 119, 140, 128, 135]),
  mk("COMPANY", "Closing rate (%)", "Admin Order", 25, [18, 20, 19, 22, 21, 24, 23, 26, 22, 20, 19, 18]),
  mk("COMPANY", "ROAS", "Marketing", 4, [3.1, 3.4, 3.9, 4.2, 4.4, 4.1, 3.8, 3.5, 3.2, 2.9, 3.0, 2.7]),
];
const departments = {
  "Penjualan/CS": [mk("Penjualan/CS", "SLA balas chat (menit)", "CS", 10, [12, 11, 9, 8, 9, 10, 8, 7, 9, 11, 10, 9])],
  Marketing: [mk("Marketing", "Biaya per lead (Rp ribu)", "Marketing", 15, [14, 16, 15, 17, 18, 16, 15, 14, 19, 20, 17, 16])],
};
const all = [...company, ...Object.values(departments).flat()];
const count = (t: string) => all.filter((k) => k.status.text === t).length;

export const mockScorecard: ScorecardData = {
  week: "Minggu 44 2026",
  updatedAt: "30 Okt 2026, 14:00",
  summary: {
    total: all.length, onTrack: count("ON TRACK"), warning: count("WARNING"), offTrack: count("OFF TRACK"),
    health: Math.round((count("ON TRACK") / all.length) * 100),
  },
  alertMessage: "2 angka melenceng 3+ minggu berturut-turut dan otomatis masuk Daftar Masalah untuk dibahas minggu ini.",
  ruleWarning: null,
  company,
  departments,
};

export const mockWeekly: WeeklyList = {
  weekLabel: "Minggu 44 2026",
  weekRange: "26 Okt – 01 Nov 2026",
  weekDateStr: "2026-10-30",
  kpis: all.map((k) => ({
    key: `${k.department}||${k.kpiName}`, department: k.department, kpiName: k.kpiName,
    target: k.target, owner: k.owner, linkedRock: "", currentActual: null,
  })),
};

const owners = ["Karvien", "Admin CS", "Marketing"];

export const mockRocks: RocksData = {
  owners,
  rocks: [
    { id: "R-01", name: "Pelacakan Kode Leads tersambung sampai kasir", quarter: "Q4 2026", department: "Data & Tracking", target: "100% transaksi terlacak sumbernya di Kartu Skor", owner: "Karvien", start: "2026-10-01", due: "2026-12-31", progress: 75, status: "Open" },
    { id: "R-02", name: "SLA balas chat WhatsApp di bawah 5 menit", quarter: "Q4 2026", department: "Penjualan/CS", target: "Minimal 90% chat dibalas < 5 menit pada jam operasional", owner: "Admin CS", start: "2026-10-01", due: "2026-12-31", progress: 60, status: "Open" },
    { id: "R-03", name: "20 konten terjadwal otomatis setiap minggu", quarter: "Q4 2026", department: "Konten", target: "Antrean konten tervalidasi pagar aturan dan terbit rutin", owner: "Marketing", start: "2026-10-01", due: "2026-12-31", progress: 100, status: "Done" },
  ],
};

export const mockWork: WorkData = {
  owners,
  rocks: mockRocks.rocks.map((r) => ({ id: r.id, label: r.name, done: r.status === "Done", progress: r.progress, owner: r.owner, due: r.due, quarter: r.quarter })),
  issues: [
    { id: "I-01", rockId: "R-01", rockLabel: "Pelacakan Kode Leads tersambung sampai kasir", title: "Unggahan ekspor kasir sering terlambat di akhir pekan", description: "5 angka omzet belum terisi saat rapat Senin pagi", priority: "High", owner: "Karvien", due: "2026-11-28", progress: 50, status: "Open", rootCause: "Belum ada penanggung jawab dan jam tetap unggah ekspor kasir" },
    { id: "I-02", rockId: "R-02", rockLabel: "SLA balas chat WhatsApp di bawah 5 menit", title: "Prospek malam hari belum ter-follow-up keesokan pagi", description: "Chat di luar jam admin belum masuk antrean prioritas pagi", priority: "Medium", owner: "Admin CS", due: "2026-11-30", progress: 0, status: "Open", rootCause: "Jadwal pengingat h4 dan h20 belum diaktifkan" },
  ],
  todos: [
    { id: "T-01", issueId: "I-01", issueLabel: "Unggahan ekspor kasir sering terlambat di akhir pekan", rockLabel: "Pelacakan Kode Leads tersambung sampai kasir", task: "Tetapkan jadwal unggah ekspor kasir setiap Minggu pukul 20.00 WIB", description: "", department: "Data & Tracking", owner: "Karvien", due: "2026-11-27", status: "Open", completed: "" },
    { id: "T-02", issueId: "I-02", issueLabel: "Prospek malam hari belum ter-follow-up keesokan pagi", rockLabel: "SLA balas chat WhatsApp di bawah 5 menit", task: "Pasang dan uji balasan komentar ke DM dari akun pribadi", description: "", department: "Penjualan/CS", owner: "Admin CS", due: "2026-11-26", status: "Open", completed: "" },
  ],
};

export const mockMeeting: MeetingData = {
  meeting: {
    id: "M-2026-48", week: 48, year: 2026, quarter: "Q4 2026", date: "2026-11-25", facilitator: "Karvien", status: "Open",
    segue: "", customerHeadlines: "", employeeHeadlines: "", notes: "", decision: "", cascading: "", rating: 0,
  },
  scorecard: { onTrack: mockScorecard.summary.onTrack, warning: mockScorecard.summary.warning, offTrack: mockScorecard.summary.offTrack, total: mockScorecard.summary.total },
  recap: { issues: mockWork.issues.length, todos: mockWork.todos.length },
  history: [
    { id: "M-2026-46", week: 46, year: 2026, date: "2026-11-11", rating: 8, issues: 2, todos: 3 },
    { id: "M-2026-47", week: 47, year: 2026, date: "2026-11-18", rating: 9, issues: 1, todos: 2 },
  ],
  work: mockWork,
};

export const mockVto: VtoData = {
  vto: {
    orgName: "Mazarin Digital & Mitra Klien",
    coreValues: ["Jujur pada data", "Cepat tanggap melayani", "Tuntas sampai kasir", "Sederhana dan rapi", "Tumbuh bersama klien"],
    purpose: "Membantu bisnis lokal tumbuh penjualan dan profitnya lewat pemasaran terukur dan otomasi yang manusiawi",
    niche: "Sistem pertumbuhan Kenalkan - Yakinkan - Tuai yang terhubung dari iklan sampai kasir",
    tenYear: ["100 bisnis lokal tumbuh sehat dengan sistem operasional dan pemasaran yang mandiri", "Menjadi mitra pertumbuhan utama UMKM di Indonesia"],
    targetMarket: "Pemilik bisnis lokal harian (F&B, layanan ibu & anak, aqiqah, ritel, dan kemitraan) dengan tim CS WhatsApp",
    threeUniques: ["Pelacakan Kode Leads tertutup dari konten/iklan sampai buku kasir", "Pabrik 20 konten/minggu dengan 3 lapis kata kunci dan pagar aturan ketat", "Pendampingan irama mingguan berbasis Kartu Skor dan Daftar Masalah"],
    provenProcess: "4 Gerbang Onboarding: Diagnosa & Lembar Arah -> Pipa Konten & Pelacakan -> Uji Kreatif 3 Tahap -> Akselerasi & Irama Rapat",
    guarantee: "Semua angka transparan, draf iklan hanya jalan atas persetujuan owner, dan sistem milik klien penuh",
    ty_date: "2029-12-31",
    ty_revenue: "[ISI]",
    ty_profit: "[ISI]",
    ty_measurables: "Seluruh klien aktif memiliki Kartu Skor otomatis dan rapat mingguan rutin",
    ty_look: ["3 kursi inti berjalan mandiri dengan runbook jelas", "Rekonsiliasi iklan ke kasir berjalan otomatis setiap pagi", "Saluran WA Pendamping Mazarin terhubung rapi ke seluruh owner klien", "", ""],
    oy_date: "2027-12-31",
    oy_revenue: "[ISI]",
    oy_profit: "[ISI]",
    oy_measurables: "Minimal 3 klien kunci stabil dengan Kartu Skor terisi 100% dan studi kasus nyata",
    oy_goals: [
      "Pelacakan Kode Leads tersambung sampai kasir di 3 klien utama",
      "SLA balas chat WhatsApp di bawah 5 menit dengan dukungan Agen CS",
      "20 konten terjadwal otomatis setiap minggu lolos pagar aturan",
      "Rapat Mingguan 90 Menit berjalan konsisten minimal 3 minggu berturut-turut",
      "Jalur WA Pendamping Mazarin aktif melapor kondisi dan meminta keputusan owner",
      "",
      "",
    ],
  },
  rocks: {
    total: mockRocks.rocks.filter((r) => r.status !== "Done").length,
    onTrack: mockRocks.rocks.filter((r) => r.status !== "Done").length,
    offTrack: 0,
    avgProgress: 68,
    items: mockRocks.rocks.filter((r) => r.status !== "Done").map((r) => ({
      id: r.id, name: r.name, owner: r.owner, quarter: r.quarter, progress: r.progress, dueDisplay: "31 Des 2026", overdue: false,
    })),
  },
  issues: {
    total: mockWork.issues.length,
    open: mockWork.issues.filter((i) => i.status === "Open").length,
    solved: mockWork.issues.filter((i) => i.status === "Done").length,
    overdue: 0,
    items: mockWork.issues.map((i) => ({
      id: i.id, title: i.title, owner: i.owner, priority: i.priority, rockLabel: i.rockLabel, dueDisplay: i.due, overdue: false,
    })),
  },
};

export const mockRoles: RolesData = {
  options: {
    users: owners.map((o) => ({ value: o, label: o })),
    departments: ["Manajemen", "Marketing", "Penjualan/CS", "Operasional & Ekosistem", "Keuangan & Admin"],
  },
  chart: {
    error: false,
    empty: false,
    stats: { total: 4, gwcIssue: 0, vacant: 0 },
    tree: [
      {
        id: "S-VIS",
        name: "Pemimpin Arah",
        owner: "Karvien",
        isVacant: false,
        department: "Manajemen",
        roles: ["Menjaga arah, penawaran, dan keputusan strategis", "Membangun sistem MOS dan kemitraan kunci", "Menyetujui anggaran iklan dan eksperimen baru"],
        gwc: { get: true, want: true, capacity: true, getSet: true, wantSet: true, capacitySet: true },
        hasIssue: false,
        notes: "Kursi 1",
        raw: { Owner: "Karvien", Department: "Manajemen", Role_1: "Menjaga arah, penawaran, dan keputusan strategis", Role_2: "Membangun sistem MOS dan kemitraan kunci", Role_3: "Menyetujui anggaran iklan dan eksperimen baru", Role_4: "", Role_5: "", GWC_Get: "Yes", GWC_Want: "Yes", GWC_Capacity: "Yes", Notes: "Kursi 1" },
        children: [
          {
            id: "S-INT",
            name: "Pelaksana Harian & Penjaga Performa",
            owner: "Karvien",
            isVacant: false,
            department: "Marketing",
            roles: ["Memimpin Rapat Mingguan 90 Menit dan menagih Tugas 7 Hari", "Mengaudit performa iklan, ROAS, dan konversi WA", "Melapor kondisi terkini & meminta keputusan owner lewat WA Pendamping"],
            gwc: { get: true, want: true, capacity: true, getSet: true, wantSet: true, capacitySet: true },
            hasIssue: false,
            notes: "Kursi 2",
            raw: { Owner: "Karvien", Department: "Marketing", Role_1: "Memimpin Rapat Mingguan 90 Menit dan menagih Tugas 7 Hari", Role_2: "Mengaudit performa iklan, ROAS, dan konversi WA", Role_3: "Melapor kondisi terkini & meminta keputusan owner lewat WA Pendamping", Role_4: "", Role_5: "", GWC_Get: "Yes", GWC_Want: "Yes", GWC_Capacity: "Yes", Notes: "Kursi 2" },
            children: [
              {
                id: "S-EKO",
                name: "Penjaga Ekosistem & Konten",
                owner: "Marketing",
                isVacant: false,
                department: "Operasional & Ekosistem",
                roles: ["Memastikan kelengkapan data kasir, iklan, dan CRM sebelum rapat", "Memproduksi dan menjadwalkan 20 konten/minggu lolos pagar aturan", "Memantau antrean Repliz dan kesehatan trigger otomasi"],
                gwc: { get: true, want: true, capacity: true, getSet: true, wantSet: true, capacitySet: true },
                hasIssue: false,
                notes: "Kursi 3",
                raw: { Owner: "Marketing", Department: "Operasional & Ekosistem", Role_1: "Memastikan kelengkapan data kasir, iklan, dan CRM sebelum rapat", Role_2: "Memproduksi dan menjadwalkan 20 konten/minggu lolos pagar aturan", Role_3: "Memantau antrean Repliz dan kesehatan trigger otomasi", Role_4: "", Role_5: "", GWC_Get: "Yes", GWC_Want: "Yes", GWC_Capacity: "Yes", Notes: "Kursi 3" },
                children: [],
              },
              {
                id: "S-CS",
                name: "Admin CS & Konversi WA",
                owner: "Admin CS",
                isVacant: false,
                department: "Penjualan/CS",
                roles: ["Membalas chat pelanggan < 5 menit pada jam operasional", "Menjalankan follow-up h4, h20, dan mencatat Kode Leads sampai kasir", "Menangani eskalasi dari Agen CS"],
                gwc: { get: true, want: true, capacity: true, getSet: true, wantSet: true, capacitySet: true },
                hasIssue: false,
                notes: "Tim Klien / CS",
                raw: { Owner: "Admin CS", Department: "Penjualan/CS", Role_1: "Membalas chat pelanggan < 5 menit pada jam operasional", Role_2: "Menjalankan follow-up h4, h20, dan mencatat Kode Leads sampai kasir", Role_3: "Menangani eskalasi dari Agen CS", Role_4: "", Role_5: "", GWC_Get: "Yes", GWC_Want: "Yes", GWC_Capacity: "Yes", Notes: "Tim Klien / CS" },
                children: [],
              },
            ],
          },
        ],
      },
    ],
  },
};

/** Variasi data simulasi per klien untuk uji lokal DEV_MOCK=1 agar isolasi antarklien terlihat jelas. */
export function getMockScorecardByTenant(tenantCode: string): ScorecardData {
  if (tenantCode === "BFK") {
    const c = [
      mk("COMPANY", "Chat WA Masuk (Bento)", "Admin CS Bento", 180, [150, 160, 172, 185, 190, 178, 195, 202, 188, 192, 205, 210]),
      mk("COMPANY", "Order Katering Lunas", "Kasir Bento", 65, [52, 58, 60, 66, 68, 64, 70, 72, 67, 63, 66, 69]),
      mk("COMPANY", "Repeat Order Mingguan (%)", "Admin CS Bento", 35, [28, 30, 31, 34, 36, 35, 37, 36, 33, 34, 36, 38]),
    ];
    return {
      ...mockScorecard,
      summary: { total: 3, onTrack: 3, warning: 0, offTrack: 0, health: 100 },
      alertMessage: null,
      company: c,
      departments: {},
    };
  }
  if (tenantCode === "ASY") {
    const c = [
      mk("COMPANY", "Reservasi Baby Spa Masuk", "CS Asiyah", 140, [110, 118, 125, 132, 142, 138, 145, 149, 136, 130, 128, 134]),
      mk("COMPANY", "Kunjungan Terlaksana di Cabang", "Admin Cabang", 95, [80, 84, 88, 92, 96, 94, 98, 97, 91, 89, 90, 96]),
    ];
    return {
      ...mockScorecard,
      summary: { total: 2, onTrack: 1, warning: 1, offTrack: 0, health: 50 },
      alertMessage: null,
      company: c,
      departments: {},
    };
  }
  return mockScorecard;
}

export function getMockVtoByTenant(tenantCode: string, tenantName: string): VtoData {
  if (tenantCode === "MAZ") return mockVto;
  return {
    ...mockVto,
    vto: {
      ...mockVto.vto,
      orgName: tenantName,
    },
  };
}
