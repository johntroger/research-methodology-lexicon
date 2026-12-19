import { JournalItemResult } from "./journal-search";

export type SubmissionStatus =
  | "interested"
  | "drafting"
  | "submitted"
  | "revising"
  | "accepted"
  | "rejected";

export const SUBMISSION_STATUS_META: Record<
  SubmissionStatus,
  { labelVi: string; labelEn: string; badgeClass: string }
> = {
  interested: {
    labelVi: "Quan tâm",
    labelEn: "Interested",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
  },
  drafting: {
    labelVi: "Đang viết",
    labelEn: "Drafting",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800"
  },
  submitted: {
    labelVi: "Đã nộp",
    labelEn: "Submitted",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800"
  },
  revising: {
    labelVi: "Chỉnh sửa (R&R)",
    labelEn: "Revising",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
  },
  accepted: {
    labelVi: "Chấp nhận",
    labelEn: "Accepted",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
  },
  rejected: {
    labelVi: "Từ chối",
    labelEn: "Rejected",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
  }
};

export interface SavedJournalEntry {
  key: string; // normalized ISSN or id
  item: JournalItemResult;
  submissionStatus: SubmissionStatus;
  submittedDate?: string;
  decisionDate?: string;
  notes?: string;
  savedAt: string;
  updatedAt: string;
}

export type CriteriaPreset =
  | "none"
  | "phd_vn"
  | "hdgs_1"
  | "scopus_q1q2_safe"
  | "abdc_a_star_a"
  | "custom";

export interface JournalCriteria {
  preset: CriteriaPreset;
  minQuartile: "" | "Q1" | "Q2" | "Q3" | "Q4";
  minAbdc: "" | "A*" | "A" | "B" | "C";
  minHdgsPoints: number | null;
  requireSafe: boolean;
  maxRetractions: number | null;
}

export const DEFAULT_CRITERIA: JournalCriteria = {
  preset: "none",
  minQuartile: "",
  minAbdc: "",
  minHdgsPoints: null,
  requireSafe: false,
  maxRetractions: null
};

export const CRITERIA_PRESETS: Array<{
  id: Exclude<CriteriaPreset, "custom">;
  labelVi: string;
  descVi: string;
  criteria: Omit<JournalCriteria, "preset">;
}> = [
  {
    id: "none",
    labelVi: "Không áp dụng",
    descVi: "Tắt chấm điểm tiêu chí",
    criteria: { minQuartile: "", minAbdc: "", minHdgsPoints: null, requireSafe: false, maxRetractions: null }
  },
  {
    id: "phd_vn",
    labelVi: "Chuẩn đầu ra Tiến sĩ",
    descVi: "Scopus Q1–Q3, An toàn (không bị loại/giả mạo), ≤ 5 bài rút",
    criteria: { minQuartile: "Q3", minAbdc: "", minHdgsPoints: null, requireSafe: true, maxRetractions: 5 }
  },
  {
    id: "scopus_q1q2_safe",
    labelVi: "Scopus Q1–Q2 & An toàn",
    descVi: "Phân vị Q1 hoặc Q2, không có cảnh báo liêm chính",
    criteria: { minQuartile: "Q2", minAbdc: "", minHdgsPoints: null, requireSafe: true, maxRetractions: null }
  },
  {
    id: "hdgs_1",
    labelVi: "HĐGSNN ≥ 1,0 điểm",
    descVi: "Tối thiểu 1,0 điểm theo khung HĐGSNN & An toàn",
    criteria: { minQuartile: "", minAbdc: "", minHdgsPoints: 1.0, requireSafe: true, maxRetractions: null }
  },
  {
    id: "abdc_a_star_a",
    labelVi: "ABDC A* / A",
    descVi: "Xếp hạng ABDC từ A trở lên & An toàn",
    criteria: { minQuartile: "", minAbdc: "A", minHdgsPoints: null, requireSafe: true, maxRetractions: null }
  }
];

const SAVED_KEY = "rv_saved_journals_v1";
const CRITERIA_KEY = "rv_journal_criteria_v1";
const COMPARE_KEY = "rv_compare_journals_v1";

export function getJournalKey(item: JournalItemResult): string {
  const cleanIssn = (item.issn || "").replace(/[^0-9Xx]/g, "").toUpperCase();
  if (cleanIssn.length === 8) return cleanIssn;
  return item.id || item.title.toLowerCase().trim();
}

export function normalizeIssnForLink(issn?: string): string {
  if (!issn) return "";
  const clean = issn.replace(/[^0-9Xx]/g, "").toUpperCase();
  if (clean.length === 8) return `${clean.slice(0, 4)}-${clean.slice(4)}`;
  return "";
}

export function loadSavedJournals(): SavedJournalEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedJournals(entries: SavedJournalEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(entries));
  } catch {
    // ignore quota errors
  }
}

export function loadJournalCriteria(): JournalCriteria {
  if (typeof window === "undefined") return DEFAULT_CRITERIA;
  try {
    const raw = localStorage.getItem(CRITERIA_KEY);
    if (!raw) return DEFAULT_CRITERIA;
    return { ...DEFAULT_CRITERIA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CRITERIA;
  }
}

export function saveJournalCriteria(criteria: JournalCriteria): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CRITERIA_KEY, JSON.stringify(criteria));
  } catch {
    // ignore
  }
}

export function loadCompareJournals(): JournalItemResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 4) : [];
  } catch {
    return [];
  }
}

export function saveCompareJournals(items: JournalItemResult[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(COMPARE_KEY, JSON.stringify(items.slice(0, 4)));
  } catch {
    // ignore
  }
}

const QUARTILE_RANK: Record<string, number> = { Q1: 4, Q2: 3, Q3: 2, Q4: 1 };
const ABDC_RANK: Record<string, number> = { "A*": 4, A: 3, B: 2, C: 1 };

export function evaluateJournalCriteria(
  item: JournalItemResult,
  criteria: JournalCriteria
): { active: boolean; pass: boolean; failures: string[] } {
  const active = Boolean(
    criteria.minQuartile ||
      criteria.minAbdc ||
      (criteria.minHdgsPoints !== null && criteria.minHdgsPoints > 0) ||
      criteria.requireSafe ||
      criteria.maxRetractions !== null
  );
  if (!active) return { active: false, pass: true, failures: [] };

  const failures: string[] = [];

  if (criteria.requireSafe && item.openalexOnly) {
    failures.push("Chưa được kiểm định (không có trong CSDL liêm chính)");
  }

  if (criteria.requireSafe) {
    if (
      item.status === "discontinued" ||
      item.status === "wos_delisted" ||
      item.status === "hijacked" ||
      item.status === "predatory"
    ) {
      const label =
        item.status === "discontinued"
          ? "Bị loại khỏi Scopus"
          : item.status === "wos_delisted"
          ? "Bị loại khỏi WoS"
          : item.status === "hijacked"
          ? "Tạp chí giả mạo (Hijacked)"
          : "Cảnh báo Beall's List";
      failures.push(`Không an toàn (${label})`);
    }
  }

  if (criteria.minQuartile) {
    const q = item.scopus?.quartile;
    const req = QUARTILE_RANK[criteria.minQuartile] || 0;
    const cur = q ? QUARTILE_RANK[q] || 0 : 0;
    if (cur < req) {
      failures.push(`Scopus ${q || "không có"} (cần ≥ ${criteria.minQuartile})`);
    }
  }

  if (criteria.minAbdc) {
    const r = item.abdc?.rating;
    const req = ABDC_RANK[criteria.minAbdc] || 0;
    const cur = r ? ABDC_RANK[r] || 0 : 0;
    if (cur < req) {
      failures.push(`ABDC ${r || "không có"} (cần ≥ ${criteria.minAbdc})`);
    }
  }

  if (criteria.minHdgsPoints !== null && criteria.minHdgsPoints > 0) {
    const rawMax = item.hdgsnn?.maxPoints;
    const num =
      typeof rawMax === "number"
        ? rawMax
        : parseFloat(String(rawMax || "").replace(",", "."));
    if (isNaN(num) || num < criteria.minHdgsPoints) {
      failures.push(
        `HĐGSNN ${!isNaN(num) ? num : "không có"} (cần ≥ ${criteria.minHdgsPoints})`
      );
    }
  }

  if (criteria.maxRetractions !== null && criteria.maxRetractions >= 0) {
    const count = item.retraction?.count ?? 0;
    if (count > criteria.maxRetractions) {
      failures.push(`Retraction ${count} bài (tối đa ${criteria.maxRetractions})`);
    }
  }

  return { active: true, pass: failures.length === 0, failures };
}

export interface ExternalLinkItem {
  label: string;
  url: string;
  title: string;
}

export function buildExternalVerificationLinks(item: JournalItemResult): ExternalLinkItem[] {
  const formattedIssn = normalizeIssnForLink(item.issn);
  const rawIssn = formattedIssn.replace("-", "");
  const encodedTitle = encodeURIComponent(item.title || "");

  if (formattedIssn) {
    return [
      {
        label: "SCImago",
        url: `https://www.scimagojr.com/journalsearch.php?q=${rawIssn}`,
        title: `Kiểm tra chỉ số SJR / Q1–Q4 của ${formattedIssn} trên SCImago`
      },
      {
        label: "Scopus",
        url: `https://www.scopus.com/sources.uri?display=issn&value=${rawIssn}`,
        title: `Mở trang nguồn Scopus cho ISSN ${formattedIssn}`
      },
      {
        label: "WoS MJL",
        url: `https://mjl.clarivate.com/search-results?issn=${formattedIssn}`,
        title: `Tra cứu trên Clarivate Master Journal List`
      },
      {
        label: "ISSN Portal",
        url: `https://portal.issn.org/resource/ISSN/${formattedIssn}`,
        title: `Xác thực mã ISSN chính thức trên ISSN Portal`
      },
      {
        label: "OpenAlex",
        url: `https://openalex.org/sources?filter=issn:${formattedIssn}`,
        title: `Xem dữ liệu mở OpenAlex theo ISSN ${formattedIssn}`
      }
    ];
  }

  return [
    {
      label: "SCImago",
      url: `https://www.scimagojr.com/journalsearch.php?q=${encodedTitle}`,
      title: `Tìm tạp chí trên SCImago`
    },
    {
      label: "WoS MJL",
      url: `https://mjl.clarivate.com/home`,
      title: `Tra cứu trên Clarivate Master Journal List`
    },
    {
      label: "OpenAlex",
      url: `https://openalex.org/sources?search=${encodedTitle}`,
      title: `Tìm tạp chí trên OpenAlex`
    }
  ];
}

function escapeCsvCell(val: string | number | undefined | null): string {
  const s = val === undefined || val === null ? "" : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportJournalsToCsv(items: JournalItemResult[], filename = "vnresearch-tap-chi.csv"): void {
  if (!items.length || typeof window === "undefined") return;

  const headers = [
    "Ten tap chi",
    "ISSN",
    "e-ISSN",
    "NXB / Co quan",
    "Quoc gia",
    "Trang thai",
    "Scopus Quartile",
    "SJR",
    "ABDC",
    "HDGSNN Max",
    "Hoi dong HDGSNN",
    "NAFOSTED",
    "ACI",
    "Retraction Count",
    "Ket luan"
  ];

  const rows = items.map((it) => [
    it.title,
    it.issn || "",
    it.eissn || "",
    it.publisher || "",
    it.country || "",
    it.status,
    it.scopus?.quartile || "",
    it.scopus?.sjr ?? "",
    it.abdc?.rating || "",
    it.hdgsnn?.maxPoints ?? "",
    (it.hdgsnn?.councils || []).map((c) => `${c.council}: ${c.points}`).join("; "),
    it.nafosted ? "Co" : "Khong",
    it.aci ? "Co" : "Khong",
    it.retraction?.count ?? 0,
    it.report?.verdictTitle || it.statusBadge.label
  ]);

  // UTF-8 BOM để Microsoft Excel mở tiếng Việt đúng font
  const csvContent =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
