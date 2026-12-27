import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

const HEADERS = {
  "User-Agent":
    "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)",
};

export interface LiveWorkItem {
  id: string;
  title: string;
  year: number | null;
  journal: string;
  citedBy: number;
  doi: string | null;
  abstractSnippet: string;
  authors: string;
  keywords: string[];
}

function reconstructAbstract(
  invertedIndex: Record<string, number[]> | null | undefined,
  maxWords = 75
): string {
  if (!invertedIndex || typeof invertedIndex !== "object") return "";
  const pairs: { pos: number; word: string }[] = [];
  for (const [word, positions] of Object.entries(invertedIndex)) {
    if (!Array.isArray(positions)) continue;
    for (const pos of positions) {
      if (pos < maxWords) pairs.push({ pos, word });
    }
  }
  pairs.sort((a, b) => a.pos - b.pos);
  const text = pairs.map((p) => p.word).join(" ");
  return pairs.length >= maxWords ? `${text}...` : text;
}

function sanitizeForOpenAlex(raw: string): string {
  // Strip Scopus/WoS field wrappers and proximity operators into clean OpenAlex search terms
  let q = raw
    .replace(/TITLE-ABS-KEY\s*\(/gi, "(")
    .replace(/TITLE\s*\(/gi, "(")
    .replace(/TS\s*=\s*\(/gi, "(")
    .replace(/TI\s*=\s*\(/gi, "(")
    .replace(/\bW\/\d+\b/gi, "AND")
    .replace(/\bNEAR\/\d+\b/gi, "AND")
    .replace(/\bPRE\/\d+\b/gi, "AND")
    .replace(/\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // Keep length reasonable for URL query string
  if (q.length > 350) {
    // Extract quoted phrases or core tokens
    const phrases = q.match(/"[^"]+"/g);
    if (phrases && phrases.length > 0) {
      q = phrases.slice(0, 6).join(" ");
    } else {
      q = q.slice(0, 350);
    }
  }
  return q;
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-marketing-live-search",
    limit: 30,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json().catch(() => ({}));
    const rawQuery = typeof body?.query === "string" ? body.query.trim().slice(0, 1200) : "";
    const maxAllowedYear = new Date().getFullYear() + 1;
    const rawYearFrom = Number(body?.yearFrom);
    const rawYearTo = Number(body?.yearTo);
    const yearFrom = Number.isFinite(rawYearFrom)
      ? Math.min(maxAllowedYear, Math.max(1900, Math.floor(rawYearFrom)))
      : 2015;
    const yearToRaw = Number.isFinite(rawYearTo)
      ? Math.min(maxAllowedYear, Math.max(1900, Math.floor(rawYearTo)))
      : maxAllowedYear;
    const yearTo = Math.max(yearFrom, yearToRaw);
    const perPage = Math.min(25, Math.max(5, Number(body?.perPage) || 12));

    if (!rawQuery || rawQuery.length < 2) {
      return NextResponse.json(
        { success: false, error: "Query must be at least 2 characters." },
        { status: 400 }
      );
    }

    const cleanSearch = sanitizeForOpenAlex(rawQuery);
    const filter = `from_publication_date:${yearFrom}-01-01,to_publication_date:${yearTo}-12-31,type:article`;

    const worksUrl = `https://api.openalex.org/works?search=${encodeURIComponent(
      cleanSearch
    )}&filter=${encodeURIComponent(filter)}&sort=cited_by_count:desc&per-page=${perPage}&select=id,display_name,publication_year,cited_by_count,doi,primary_location,authorships,abstract_inverted_index,concepts`;

    const trendUrl = `https://api.openalex.org/works?search=${encodeURIComponent(
      cleanSearch
    )}&filter=${encodeURIComponent(filter)}&group_by=publication_year`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    try {
      const [worksRes, trendRes] = await Promise.all([
        fetch(worksUrl, { headers: HEADERS, signal: controller.signal }),
        fetch(trendUrl, { headers: HEADERS, signal: controller.signal }),
      ]);

      if (!worksRes.ok) {
        return NextResponse.json(
          {
            success: false,
            error: `OpenAlex returned HTTP ${worksRes.status}. Try simplifying the query.`,
          },
          { status: 502 }
        );
      }

      const worksJson = await worksRes.json();
      const trendJson = trendRes.ok ? await trendRes.json() : { group_by: [] };

      const totalHits: number = Number(worksJson?.meta?.count) || 0;
      const rawResults: any[] = Array.isArray(worksJson?.results)
        ? worksJson.results
        : [];

      const sampleWorks: LiveWorkItem[] = rawResults.map((w) => {
        const authorsArr = Array.isArray(w.authorships)
          ? w.authorships
              .slice(0, 3)
              .map((a: any) => a?.author?.display_name)
              .filter(Boolean)
          : [];
        const authors =
          authorsArr.length > 0
            ? authorsArr.join(", ") +
              (Array.isArray(w.authorships) && w.authorships.length > 3
                ? " et al."
                : "")
            : "Unknown authors";

        const keywords = Array.isArray(w.concepts)
          ? w.concepts
              .slice(0, 5)
              .map((c: any) => c?.display_name)
              .filter(Boolean)
          : [];

        return {
          id: String(w.id || "").replace("https://openalex.org/", ""),
          title: String(w.display_name || "Untitled"),
          year: typeof w.publication_year === "number" ? w.publication_year : null,
          journal:
            w?.primary_location?.source?.display_name || "Academic Source",
          citedBy: Number(w.cited_by_count) || 0,
          doi: typeof w.doi === "string" ? w.doi : null,
          abstractSnippet: reconstructAbstract(w.abstract_inverted_index),
          authors,
          keywords,
        };
      });

      const yearMap = new Map<number, number>();
      if (Array.isArray(trendJson?.group_by)) {
        for (const g of trendJson.group_by) {
          const yr = Number(g?.key);
          const cnt = Number(g?.count) || 0;
          if (yr >= yearFrom && yr <= yearTo) {
            yearMap.set(yr, cnt);
          }
        }
      }

      const yearTrend: { year: number; count: number }[] = [];
      for (let y = yearFrom; y <= yearTo; y++) {
        yearTrend.push({ year: y, count: yearMap.get(y) || 0 });
      }

      const hitVerdict: "too-narrow" | "optimal" | "too-broad" =
        totalHits < 30
          ? "too-narrow"
          : totalHits > 5000
            ? "too-broad"
            : "optimal";

      return NextResponse.json({
        success: true,
        result: {
          executedQuery: cleanSearch,
          totalHits,
          hitVerdict,
          yearTrend,
          sampleWorks,
        },
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    console.error("[marketing-lab/live-search] Error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to reach OpenAlex API right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
