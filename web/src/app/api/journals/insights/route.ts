import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, sanitizeHttpUrl } from "@/lib/api-security";

export interface JournalYearlyWork {
  year: number;
  worksCount: number;
  citedByCount: number;
  isPartial: boolean;
}

export interface JournalCountryShare {
  code: string;
  name: string;
  count: number;
  pct: number;
}

export interface JournalReviewSample {
  title: string;
  doi: string;
  receivedDate: string;
  acceptedDate: string;
  days: number;
}

export interface JournalInsightsResponse {
  issn: string;
  title: string;
  openalex: {
    found: boolean;
    id?: string;
    displayName?: string;
    homepageUrl?: string;
    oaModel: "diamond" | "gold" | "hybrid" | "subscription" | "unknown";
    oaModelLabel: string;
    isOa: boolean;
    isInDoaj: boolean;
    apcUsd: number | null;
    twoYearMeanCitedness: number | null;
    hIndex: number | null;
    worksCount: number | null;
    citedByCount: number | null;
  };
  yearlyWorks: JournalYearlyWork[];
  volumeSpikeWarning: string | null;
  countries: JournalCountryShare[];
  countryConcentrationWarning: string | null;
  reviewSpeed: {
    sampleCount: number;
    medianDays: number | null;
    p25Days: number | null;
    p75Days: number | null;
    minDays: number | null;
    maxDays: number | null;
    histogram: Array<{ label: string; count: number }>;
    samples: JournalReviewSample[];
    note: string;
  };
  fetchedAt: string;
}

const CACHE_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 300;
const insightsCache = new Map<string, { expiresAt: number; data: JournalInsightsResponse }>();

function setInsightsCache(key: string, data: JournalInsightsResponse) {
  const now = Date.now();
  if (insightsCache.size >= MAX_CACHE_ENTRIES) {
    for (const [k, v] of insightsCache.entries()) {
      if (v.expiresAt <= now) insightsCache.delete(k);
    }
    while (insightsCache.size >= MAX_CACHE_ENTRIES) {
      const oldest = insightsCache.keys().next().value;
      if (!oldest) break;
      insightsCache.delete(oldest);
    }
  }
  insightsCache.set(key, { expiresAt: now + CACHE_TTL_MS, data });
}

const COUNTRY_NAMES: Record<string, string> = {
  US: "Hoa Kỳ",
  CN: "Trung Quốc",
  GB: "Anh",
  DE: "Đức",
  AU: "Úc",
  IN: "Ấn Độ",
  VN: "Việt Nam",
  FR: "Pháp",
  CA: "Canada",
  IT: "Ý",
  ES: "Tây Ban Nha",
  JP: "Nhật Bản",
  KR: "Hàn Quốc",
  NL: "Hà Lan",
  BR: "Brazil",
  MY: "Malaysia",
  ID: "Indonesia",
  TH: "Thái Lan",
  TW: "Đài Loan",
  SG: "Singapore",
  RU: "Nga",
  TR: "Thổ Nhĩ Kỳ",
  IR: "Iran",
  PK: "Pakistan",
  PL: "Ba Lan",
  SE: "Thụy Điển",
  CH: "Thụy Sĩ",
  SA: "Ả Rập Xê Út",
  ZA: "Nam Phi",
  EG: "Ai Cập",
  PT: "Bồ Đào Nha",
  NO: "Na Uy",
  FI: "Phần Lan",
  DK: "Đan Mạch",
  BE: "Bỉ",
  AT: "Áo",
  NZ: "New Zealand",
  MX: "Mexico",
  HK: "Hồng Kông"
};

function normalizeIssn(raw: string): string {
  const clean = raw.replace(/[^0-9Xx]/g, "").toUpperCase();
  if (clean.length === 8) return `${clean.slice(0, 4)}-${clean.slice(4)}`;
  return "";
}

function getCountryDisplay(code: string): string {
  const upper = code.toUpperCase();
  if (COUNTRY_NAMES[upper]) return COUNTRY_NAMES[upper];
  try {
    const regionNames = new Intl.DisplayNames(["vi", "en"], { type: "region" });
    return regionNames.of(upper) || upper;
  } catch {
    return upper;
  }
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (p / 100) * (sorted.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return Math.round(sorted[lo]);
  return Math.round(sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo));
}

function parseDateValue(raw?: string | null): Date | null {
  if (!raw) return null;
  const d = new Date(raw);
  if (isNaN(d.getTime())) return null;
  return d;
}

function extractReceivedAcceptedFromCrossref(item: any): { received: Date | null; accepted: Date | null } {
  let received: Date | null = null;
  let accepted: Date | null = null;

  // Crossref assertion array (publisher-provided dates)
  if (Array.isArray(item.assertion)) {
    for (const a of item.assertion) {
      const name = String(a?.name || a?.label || "").toLowerCase();
      const val = String(a?.value || "").trim();
      if (!val) continue;
      if (!received && (name.includes("received") || name.includes("submitted"))) {
        received = parseDateValue(val);
      } else if (!accepted && name.includes("accepted")) {
        accepted = parseDateValue(val);
      }
    }
  }

  // Fallback top-level accepted date-parts if present
  if (!accepted && item.accepted?.["date-parts"]?.[0]) {
    const parts = item.accepted["date-parts"][0];
    if (parts[0]) {
      accepted = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1));
    }
  }

  return { received, accepted };
}

function formatDateIso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

const HEADERS = {
  "User-Agent": "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)"
};

async function fetchJsonSafe(url: string, timeoutMs = 8000): Promise<any | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: HEADERS,
      signal: controller.signal,
      next: { revalidate: 43200 }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  const limited = checkRateLimit(request, {
    namespace: "api-journals-insights",
    limit: 30,
    windowMs: 60_000,
  });
  if (limited) return limited;

  const { searchParams } = new URL(request.url);
  const rawIssn = (searchParams.get("issn") || "").slice(0, 32);
  const title = (searchParams.get("title") || "").trim().slice(0, 200);
  const issn = normalizeIssn(rawIssn);

  if (!issn && title.length < 3) {
    return NextResponse.json(
      { error: "Cần cung cấp mã ISSN hợp lệ hoặc tên tạp chí để phân tích sâu." },
      { status: 400 }
    );
  }

  const cacheKey = issn || `title:${title.toLowerCase()}`;
  const cached = insightsCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json(cached.data);
  }

  const currentYear = new Date().getFullYear();

  // 1. Fetch OpenAlex Source info
  const sourceUrl = issn
    ? `https://api.openalex.org/sources?filter=issn:${encodeURIComponent(issn)}&per-page=1`
    : `https://api.openalex.org/sources?search=${encodeURIComponent(title)}&per-page=1`;

  const [sourceJson, crossrefJson] = await Promise.all([
    fetchJsonSafe(sourceUrl, 8000),
    issn
      ? fetchJsonSafe(
          `https://api.crossref.org/journals/${encodeURIComponent(issn)}/works?rows=40&sort=published&order=desc&select=title,DOI,assertion,accepted,published`,
          8500
        )
      : Promise.resolve(null)
  ]);

  const source = sourceJson?.results?.[0] || null;
  const openalexId: string | undefined = source?.id ? String(source.id).replace("https://openalex.org/", "") : undefined;

  // OA model & APC
  const isOa = Boolean(source?.is_oa);
  const isInDoaj = Boolean(source?.is_in_doaj);
  const apcUsd: number | null = typeof source?.apc_usd === "number" ? source.apc_usd : null;

  let oaModel: JournalInsightsResponse["openalex"]["oaModel"] = "unknown";
  let oaModelLabel = "Chưa có dữ liệu mô hình OA";
  if (source) {
    if (isOa && (apcUsd === 0 || (isInDoaj && apcUsd === null))) {
      oaModel = apcUsd === 0 ? "diamond" : "gold";
      oaModelLabel = apcUsd === 0 ? "Diamond OA (Miễn phí APC)" : "Gold Open Access";
    } else if (isOa) {
      oaModel = "gold";
      oaModelLabel = "Open Access";
    } else if (apcUsd !== null && apcUsd > 0) {
      oaModel = "hybrid";
      oaModelLabel = "Hybrid / Tùy chọn OA";
    } else {
      oaModel = "subscription";
      oaModelLabel = "Truyền thống (Subscription / Chưa rõ phí OA)";
    }
  }

  // Yearly works from OpenAlex counts_by_year
  const rawCounts: any[] = Array.isArray(source?.counts_by_year) ? source.counts_by_year : [];
  const yearlyWorks: JournalYearlyWork[] = rawCounts
    .filter((r) => typeof r?.year === "number" && r.year >= currentYear - 9 && r.year <= currentYear)
    .map((r) => ({
      year: r.year,
      worksCount: Number(r.works_count || 0),
      citedByCount: Number(r.cited_by_count || 0),
      isPartial: r.year === currentYear
    }))
    .sort((a, b) => a.year - b.year);

  // Detect volume spike anomaly on full completed years
  let volumeSpikeWarning: string | null = null;
  const fullYears = yearlyWorks.filter((y) => !y.isPartial && y.worksCount > 0);
  if (fullYears.length >= 3) {
    const latest = fullYears[fullYears.length - 1];
    const prev = fullYears[fullYears.length - 2];
    const earlier = fullYears.slice(Math.max(0, fullYears.length - 4), fullYears.length - 1);
    const avgEarlier = earlier.reduce((s, x) => s + x.worksCount, 0) / earlier.length;
    if (prev.worksCount >= 30 && latest.worksCount / prev.worksCount >= 1.8) {
      const pct = Math.round(((latest.worksCount - prev.worksCount) / prev.worksCount) * 100);
      volumeSpikeWarning = `Sản lượng bài năm ${latest.year} tăng đột biến +${pct}% so với năm ${prev.year} (${prev.worksCount.toLocaleString()} → ${latest.worksCount.toLocaleString()} bài). Nên kiểm tra kỹ nguy cơ Special Issue ồ ạt.`;
    } else if (avgEarlier >= 30 && latest.worksCount / avgEarlier >= 2.2) {
      volumeSpikeWarning = `Sản lượng năm ${latest.year} (${latest.worksCount.toLocaleString()} bài) cao gấp ${(latest.worksCount / avgEarlier).toFixed(1)} lần trung bình 3 năm trước (${Math.round(avgEarlier).toLocaleString()} bài).`;
    }
  }

  // 2. Fetch author countries breakdown from OpenAlex (recent 3 full/current years)
  let countries: JournalCountryShare[] = [];
  let countryConcentrationWarning: string | null = null;
  if (openalexId) {
    const fromYear = currentYear - 2;
    const countryUrl = `https://api.openalex.org/works?filter=primary_location.source.id:${encodeURIComponent(openalexId)},publication_year:>${fromYear - 1}&group_by=authorships.countries&per-page=12`;
    const countryJson = await fetchJsonSafe(countryUrl, 8000);
    const groups: any[] = Array.isArray(countryJson?.group_by) ? countryJson.group_by : [];
    const totalCount = groups.reduce((s, g) => s + Number(g?.count || 0), 0);
    if (totalCount > 0) {
      countries = groups
        .filter((g) => g?.key && g.key !== "unknown")
        .slice(0, 8)
        .map((g) => {
          const rawKey = String(g.key).replace("https://openalex.org/countries/", "").toUpperCase();
          const cnt = Number(g.count || 0);
          return {
            code: rawKey,
            name: getCountryDisplay(rawKey),
            count: cnt,
            pct: Math.round((cnt / totalCount) * 1000) / 10
          };
        });

      const top = countries[0];
      if (top && top.pct >= 55 && totalCount >= 30) {
        countryConcentrationWarning = `Mức độ tập trung địa lý cao: Tác giả từ ${top.name} chiếm ${top.pct}% tổng bài gần đây. Nên cân nhắc nếu bạn tìm kiếm tạp chí đa dạng quốc tế.`;
      }
    }
  }

  // 3. Process Crossref submission -> acceptance timing
  const crossrefItems: any[] = Array.isArray(crossrefJson?.message?.items) ? crossrefJson.message.items : [];
  const durations: number[] = [];
  const samples: JournalReviewSample[] = [];

  for (const it of crossrefItems) {
    const { received, accepted } = extractReceivedAcceptedFromCrossref(it);
    if (!received || !accepted) continue;
    const diffDays = Math.round((accepted.getTime() - received.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0 || diffDays > 1200) continue;

    durations.push(diffDays);
    if (samples.length < 6) {
      samples.push({
        title: Array.isArray(it.title) ? it.title[0] : it.title || "Untitled",
        doi: it.DOI ? `https://doi.org/${it.DOI}` : "",
        receivedDate: formatDateIso(received),
        acceptedDate: formatDateIso(accepted),
        days: diffDays
      });
    }
  }

  durations.sort((a, b) => a - b);

  // Build histogram bins (0-30, 31-60, 61-90, 91-120, 121-180, 181-270, 271-365, 365+)
  const bins = [
    { label: "≤30d", min: 0, max: 30, count: 0 },
    { label: "31-60", min: 31, max: 60, count: 0 },
    { label: "61-90", min: 61, max: 90, count: 0 },
    { label: "91-120", min: 91, max: 120, count: 0 },
    { label: "121-180", min: 121, max: 180, count: 0 },
    { label: "181-270", min: 181, max: 270, count: 0 },
    { label: "271-365", min: 271, max: 365, count: 0 },
    { label: ">365d", min: 366, max: Infinity, count: 0 }
  ];
  for (const d of durations) {
    const b = bins.find((x) => d >= x.min && d <= x.max);
    if (b) b.count += 1;
  }

  const responseData: JournalInsightsResponse = {
    issn: issn || rawIssn,
    title: title || source?.display_name || "",
    openalex: {
      found: Boolean(source),
      id: openalexId,
      displayName: source?.display_name,
      homepageUrl: sanitizeHttpUrl(source?.homepage_url) || undefined,
      oaModel,
      oaModelLabel,
      isOa,
      isInDoaj,
      apcUsd,
      twoYearMeanCitedness:
        typeof source?.summary_stats?.["2yr_mean_citedness"] === "number"
          ? Math.round(source.summary_stats["2yr_mean_citedness"] * 100) / 100
          : null,
      hIndex: typeof source?.summary_stats?.h_index === "number" ? source.summary_stats.h_index : null,
      worksCount: typeof source?.works_count === "number" ? source.works_count : null,
      citedByCount: typeof source?.cited_by_count === "number" ? source.cited_by_count : null
    },
    yearlyWorks,
    volumeSpikeWarning,
    countries,
    countryConcentrationWarning,
    reviewSpeed: {
      sampleCount: durations.length,
      medianDays: durations.length > 0 ? percentile(durations, 50) : null,
      p25Days: durations.length > 0 ? percentile(durations, 25) : null,
      p75Days: durations.length > 0 ? percentile(durations, 75) : null,
      minDays: durations.length > 0 ? durations[0] : null,
      maxDays: durations.length > 0 ? durations[durations.length - 1] : null,
      histogram: bins.map(({ label, count }) => ({ label, count })),
      samples,
      note:
        durations.length > 0
          ? `Tính từ ${durations.length} bài báo được chấp nhận gần nhất có công khai ngày Received → Accepted trên Crossref (không gồm bài bị từ chối hoặc thời gian phản hồi vòng 1).`
          : "Nhà xuất bản chưa cung cấp mốc ngày Received / Accepted trong dữ liệu mở Crossref cho các bài mới nhất của tạp chí này."
    },
    fetchedAt: new Date().toISOString()
  };

  setInsightsCache(cacheKey, responseData);

  return NextResponse.json(responseData, {
    headers: {
      "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
    },
  });
}
