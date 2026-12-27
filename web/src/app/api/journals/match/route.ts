import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";
import { searchJournals, JournalItemResult } from "@/lib/journal-search";

export interface MatchedPaperEvidence {
  title: string;
  year: number | null;
  doi: string;
  citedByCount: number;
}

export interface JournalMatchCandidate {
  openalexId: string;
  title: string;
  issn: string;
  matchScore: number; // 0..100
  matchedPaperCount: number;
  oa: {
    isOa: boolean;
    isInDoaj: boolean;
    apcUsd: number | null;
  };
  twoYearMeanCitedness: number | null;
  hIndex: number | null;
  samplePapers: MatchedPaperEvidence[];
  verification: JournalItemResult | null;
  riskLevel: "safe" | "warning" | "danger";
}

export interface JournalMatchResponse {
  queryUsed: string;
  totalWorksAnalyzed: number;
  totalCandidates: number;
  flaggedCount: number;
  matches: JournalMatchCandidate[];
}

const STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "are", "was", "were", "have", "has", "had",
  "not", "but", "what", "all", "can", "into", "more", "than", "then", "also", "been", "such",
  "their", "there", "these", "those", "which", "while", "when", "where", "who", "whom", "will",
  "would", "could", "should", "about", "above", "after", "again", "against", "among", "between",
  "during", "each", "over", "under", "through", "using", "used", "based", "study", "paper",
  "research", "results", "findings", "analysis", "data", "model", "effect", "effects", "impact",
  "impacts", "examine", "examines", "investigate", "investigates", "explore", "explores",
  "cua", "cac", "trong", "nhung", "duoc", "cho", "voi", "mot", "nghiencuu", "phan", "tich"
]);

const HEADERS = {
  "User-Agent": "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)"
};

function buildOpenAlexSearchQuery(title: string, abstract: string): string {
  const cleanTitle = title.replace(/[^\p{L}\p{N}\s-]/gu, " ").trim();
  const titleWords = cleanTitle
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w.toLowerCase()));

  const absClean = abstract.replace(/[^\p{L}\p{N}\s-]/gu, " ").trim();
  const freq = new Map<string, number>();
  for (const w of absClean.split(/\s+/)) {
    const low = w.toLowerCase();
    if (low.length < 4 || STOPWORDS.has(low) || /^\d+$/.test(low)) continue;
    freq.set(low, (freq.get(low) || 0) + 1);
  }

  const topAbsWords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);

  const combined: string[] = [];
  const seen = new Set<string>();
  for (const w of [...titleWords.slice(0, 10), ...topAbsWords]) {
    const low = w.toLowerCase();
    if (seen.has(low)) continue;
    seen.add(low);
    combined.push(w);
    if (combined.length >= 16) break;
  }

  return combined.join(" ");
}

function classifyRisk(item: JournalItemResult | null): "safe" | "warning" | "danger" {
  if (!item) return "safe";
  if (item.status === "discontinued" || item.status === "wos_delisted" || item.status === "hijacked") {
    return "danger";
  }
  if (item.status === "predatory" || (item.retraction && item.retraction.count >= 5)) {
    return "warning";
  }
  return "safe";
}

function normalizeIssn(raw?: string): string {
  if (!raw) return "";
  const clean = raw.replace(/[^0-9Xx]/g, "").toUpperCase();
  if (clean.length === 8) return `${clean.slice(0, 4)}-${clean.slice(4)}`;
  return "";
}

async function fetchJsonSafe(url: string, timeoutMs = 10000): Promise<any | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: HEADERS,
      signal: controller.signal
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest) {
  const limited = checkRateLimit(request, {
    namespace: "api-journals-match",
    limit: 20,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await request.json().catch(() => ({}));
    const title = String(body?.title || "").trim().slice(0, 500);
    const abstract = String(body?.abstract || "").trim().slice(0, 2500);
    const hideFlagged = Boolean(body?.hideFlagged);

    if (title.length < 5 && abstract.length < 20) {
      return NextResponse.json(
        { error: "Vui lòng nhập tiêu đề (≥ 5 ký tự) hoặc tóm tắt bản thảo (≥ 20 ký tự)." },
        { status: 400 }
      );
    }

    const searchQuery = buildOpenAlexSearchQuery(title, abstract);
    if (!searchQuery) {
      return NextResponse.json(
        { error: "Không trích xuất được từ khóa học thuật phù hợp từ bản thảo." },
        { status: 400 }
      );
    }

    // 1. Truy vấn OpenAlex works tương đồng chủ đề
    const worksUrl = `https://api.openalex.org/works?search=${encodeURIComponent(
      searchQuery
    )}&filter=type:article,primary_location.source.type:journal&per-page=50&select=title,publication_year,doi,cited_by_count,primary_location`;

    const worksJson = await fetchJsonSafe(worksUrl, 10000);
    const works: any[] = Array.isArray(worksJson?.results) ? worksJson.results : [];

    if (works.length === 0) {
      return NextResponse.json({
        queryUsed: searchQuery,
        totalWorksAnalyzed: 0,
        totalCandidates: 0,
        flaggedCount: 0,
        matches: []
      } satisfies JournalMatchResponse);
    }

    // 2. Gom nhóm theo tạp chí (primary_location.source)
    interface Bucket {
      id: string;
      title: string;
      issn: string;
      score: number;
      count: number;
      papers: MatchedPaperEvidence[];
    }

    const buckets = new Map<string, Bucket>();
    works.forEach((w, idx) => {
      const src = w?.primary_location?.source;
      if (!src?.id || !src?.display_name) return;
      const shortId = String(src.id).replace("https://openalex.org/", "");
      const issnRaw = src.issn_l || (Array.isArray(src.issn) ? src.issn[0] : "") || "";
      const issn = normalizeIssn(issnRaw);
      const rankWeight = Math.max(0.25, 1 - idx / (works.length * 1.25));

      let bucket = buckets.get(shortId);
      if (!bucket) {
        bucket = {
          id: shortId,
          title: src.display_name,
          issn,
          score: 0,
          count: 0,
          papers: []
        };
        buckets.set(shortId, bucket);
      }

      bucket.score += rankWeight;
      bucket.count += 1;
      if (!bucket.issn && issn) bucket.issn = issn;

      if (bucket.papers.length < 3) {
        bucket.papers.push({
          title: w.title || "Untitled",
          year: typeof w.publication_year === "number" ? w.publication_year : null,
          doi: w.doi ? String(w.doi) : "",
          citedByCount: Number(w.cited_by_count || 0)
        });
      }
    });

    const rankedBuckets = Array.from(buckets.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 18);

    const maxScore = rankedBuckets[0]?.score || 1;

    // 3. Lấy thêm metadata APC / OA / citedness bằng 1 request gộp OpenAlex /sources
    const sourceIds = rankedBuckets.map((b) => b.id).join("|");
    const sourcesJson = sourceIds
      ? await fetchJsonSafe(
          `https://api.openalex.org/sources?filter=openalex:${encodeURIComponent(
            sourceIds
          )}&per-page=25&select=id,issn_l,is_oa,is_in_doaj,apc_usd,summary_stats`,
          9000
        )
      : null;

    const sourceMap = new Map<string, any>();
    if (Array.isArray(sourcesJson?.results)) {
      for (const s of sourcesJson.results) {
        if (s?.id) {
          sourceMap.set(String(s.id).replace("https://openalex.org/", ""), s);
        }
      }
    }

    // 4. Đối chiếu chéo từng tạp chí với CSDL Liêm chính & HĐGSNN cục bộ
    let flaggedCount = 0;
    const allCandidates: JournalMatchCandidate[] = [];

    for (const b of rankedBuckets) {
      const srcMeta = sourceMap.get(b.id);
      const issn = b.issn || normalizeIssn(srcMeta?.issn_l);

      let verified: JournalItemResult | null = null;
      try {
        const lookupKey = issn || b.title;
        if (lookupKey) {
          const sr = searchJournals(lookupKey);
          if (sr.results.length > 0) {
            verified = sr.results[0];
          }
        }
      } catch {
        verified = null;
      }

      const riskLevel = classifyRisk(verified);
      if (riskLevel === "danger" || riskLevel === "warning") flaggedCount += 1;

      allCandidates.push({
        openalexId: b.id,
        title: b.title,
        issn: issn || verified?.issn || "",
        matchScore: Math.min(99, Math.max(18, Math.round((b.score / maxScore) * 96))),
        matchedPaperCount: b.count,
        oa: {
          isOa: Boolean(srcMeta?.is_oa),
          isInDoaj: Boolean(srcMeta?.is_in_doaj),
          apcUsd: typeof srcMeta?.apc_usd === "number" ? srcMeta.apc_usd : null
        },
        twoYearMeanCitedness:
          typeof srcMeta?.summary_stats?.["2yr_mean_citedness"] === "number"
            ? Math.round(srcMeta.summary_stats["2yr_mean_citedness"] * 100) / 100
            : null,
        hIndex: typeof srcMeta?.summary_stats?.h_index === "number" ? srcMeta.summary_stats.h_index : null,
        samplePapers: b.papers,
        verification: verified,
        riskLevel
      });
    }

    const filteredMatches = hideFlagged
      ? allCandidates.filter((c) => c.riskLevel !== "danger")
      : allCandidates;

    return NextResponse.json(
      {
        queryUsed: searchQuery,
        totalWorksAnalyzed: works.length,
        totalCandidates: allCandidates.length,
        flaggedCount,
        matches: filteredMatches.slice(0, 12)
      } satisfies JournalMatchResponse,
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err: unknown) {
    console.error("Error in /api/journals/match:", err);
    return NextResponse.json(
      { error: "Lỗi hệ thống khi gợi ý tạp chí từ bản thảo." },
      { status: 500 }
    );
  }
}
