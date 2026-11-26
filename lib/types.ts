export type Status = { text: string; icon: string };
export type HistoryPoint = {
  dateLabel: string;
  dateFull: string;
  hasData: boolean;
  actual: number | null;
  target: number | null;
  status: Status | null;
};
export type KpiRow = {
  department: string;
  kpiName: string;
  owner: string;
  linkedRock: string;
  source: string;
  target: number;
  actual: number;
  status: Status;
  trend: unknown;
  consecutiveOffTrack: number;
  isStale: boolean;
  hitRate: { hit: number; total: number };
  history: HistoryPoint[];
};
export type ScorecardData = {
  week: string;
  updatedAt: string;
  summary: { total: number; onTrack: number; warning: number; offTrack: number; health: number };
  alertMessage: string | null;
  ruleWarning: string | null;
  company: KpiRow[];
  departments: Record<string, KpiRow[]>;
};
export type WeeklyKpi = {
  key: string;
  department: string;
  kpiName: string;
  target: number;
  owner: string;
  linkedRock: string;
  currentActual: number | null;
};
export type WeeklyList = {
  weekLabel: string;
  weekRange: string;
  weekDateStr: string;
  kpis: WeeklyKpi[];
};
export type TenantOption = {
  code: string;
  name: string;
  ownerWa?: string;
  mazarinWa?: string;
};
export type SessionUser = {
  email: string;
  name: string;
  role: string;
  userType?: "MAZARIN" | "CLIENT";
  homeTenant?: string;
  activeTenant?: TenantOption;
  allowedTenants?: TenantOption[];
  presentationLock?: boolean;
};

export type RockRow = {
  id: string;
  name: string;
  quarter: string;
  department: string;
  target: string;
  owner: string;
  start: string;
  due: string;
  progress: number;
  status: "Open" | "Done";
  auto?: boolean;
};
export type RocksData = { rocks: RockRow[]; owners: string[] };

export type IssueRow = {
  id: string; rockId: string; rockLabel: string; title: string; description: string;
  priority: string; owner: string; due: string; progress: number; status: "Open" | "Done"; rootCause: string;
};
export type TodoRow = {
  id: string; issueId: string; issueLabel: string; rockLabel: string; task: string; description: string;
  department: string; owner: string; due: string; status: "Open" | "Done"; completed: string;
};
export type WorkData = {
  issues: IssueRow[]; todos: TodoRow[]; rocks: { id: string; label: string; done: boolean; progress?: number; owner?: string; due?: string; quarter?: string }[]; owners: string[];
};

export type MeetingRow = {
  id: string; week: number; year: number; quarter: string; date: string; facilitator: string; status: string;
  segue: string; customerHeadlines: string; employeeHeadlines: string; notes: string; decision: string; cascading: string; rating: number;
};
export type MeetingHist = { id: string; week: number; year: number; date: string; rating: number; issues: number; todos: number };
export type MeetingData = {
  meeting: MeetingRow;
  scorecard: { onTrack: number; warning: number; offTrack: number; total: number };
  recap: { issues: number; todos: number };
  history: MeetingHist[];
  work: WorkData;
};

export type VtoForm = {
  orgName: string;
  coreValues: string[];
  purpose: string;
  niche: string;
  tenYear: string[];
  targetMarket: string;
  threeUniques: string[];
  provenProcess: string;
  guarantee: string;
  ty_date: string;
  ty_revenue: string;
  ty_profit: string;
  ty_measurables: string;
  ty_look: string[];
  oy_date: string;
  oy_revenue: string;
  oy_profit: string;
  oy_measurables: string;
  oy_goals: string[];
};

export type VtoData = {
  vto: VtoForm;
  rocks: {
    total: number;
    onTrack: number;
    offTrack: number;
    avgProgress: number;
    items: { id: string; name: string; owner: string; quarter: string; progress: number; dueDisplay: string; overdue: boolean }[];
  };
  issues: {
    total: number;
    open: number;
    solved: number;
    overdue: number;
    items: { id: string; title: string; owner: string; priority: string; rockLabel: string; dueDisplay: string; overdue: boolean }[];
  };
};

export type SeatNode = {
  id: string;
  name: string;
  owner: string;
  isVacant: boolean;
  department: string;
  roles: string[];
  gwc: { get: boolean; want: boolean; capacity: boolean; getSet: boolean; wantSet: boolean; capacitySet: boolean };
  hasIssue: boolean;
  notes: string;
  raw: {
    Owner: string;
    Department: string;
    Role_1: string;
    Role_2: string;
    Role_3: string;
    Role_4: string;
    Role_5: string;
    GWC_Get: string;
    GWC_Want: string;
    GWC_Capacity: string;
    Notes: string;
  };
  children: SeatNode[];
};

export type RolesData = {
  chart: {
    error: boolean;
    empty?: boolean;
    message?: string;
    tree: SeatNode[];
    stats: { total: number; gwcIssue: number; vacant: number };
  };
  options: {
    users: { value: string; label: string }[];
    departments: string[];
  };
};