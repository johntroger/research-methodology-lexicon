import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

const HEADERS = {
  "User-Agent":
    "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)",
};

function normalizeDoi(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .trim()
    .toLowerCase();
}

function reconstructAbstract(
  invertedIndex: Record<string, number[]> | null | undefined,
  maxWords = 120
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
  return pairs.map((p) => p.word).join(" ");
}

function extractQueryClauses(rawQuery: string): string[][] {
  const cleaned = rawQuery
    .replace(/TITLE-ABS-KEY\s*\(/gi, "(")
    .replace(/TITLE\s*\(/gi, "(")
    .replace(/TS\s*=\s*\(/gi, "(")
    .replace(/TI\s*=\s*\(/gi, "(")
    .replace(/\b(?:W|NEAR|PRE)\/\d+\b/gi, "AND")
    .trim();

  // Split top-level AND groups if parenthesized, otherwise split by AND
  const groups = cleaned
    .split(/\bAND\b/i)
    .map((part) => {
      const stripped = part.replace(/^[(\s]+|[)\s]+$/g, "");
      return stripped
        .split(/\bOR\b/i)
        .map((t) => t.replace(/^["'(\s]+|["')\s]+$/g, "").trim().toLowerCase())
        .filter((t) => t.length >= 2);
    })
    .filter((g) => g.length > 0);

  return groups;
}

function matchesTerm(haystack: string, term: string): boolean {
  if (term.includes("*")) {
    const escaped = term
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/\*/g, "[a-z0-9-]*");
    try {
      return new RegExp(`\\b${escaped}`, "i").test(haystack);
    } catch {
      return haystack.includes(term.replace(/\*/g, ""));
    }
  }
  return haystack.includes(term);
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-research-seed-check",
    limit: 25,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json().catch(() => ({}));
    const query = typeof body?.query === "string" ? body.query.trim().slice(0, 1800) : "";
    const rawDois = Array.isArray(body?.dois) ? body.dois : [];
    const dois: string[] = Array.from(
      new Set<string>(
        rawDois
          .filter((d: unknown): d is string => typeof d === "string")
          .map(normalizeDoi)
          .filter((d: string) => d.startsWith("10.") && d.includes("/"))
      )
    ).slice(0, 12);

    if (!query || dois.length === 0) {
      return NextResponse.json(
        { success: false, error: "Provide a Boolean query and at least one valid DOI (10.xxxx/...)." },
        { status: 400 }
      );
    }

    const filter = `doi:${dois.map((d) => `https://doi.org/${d}`).join("|")}`;
    const url = `https://api.openalex.org/works?filter=${encodeURIComponent(
      filter
    )}&per-page=15&select=id,doi,display_name,publication_year,cited_by_count,primary_location,abstract_inverted_index,concepts,keywords`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    try {
      const res = await fetch(url, { headers: HEADERS, signal: controller.signal });
      if (!res.ok) {
        return NextResponse.json(
          { success: false, error: `OpenAlex returned HTTP ${res.status}.` },
          { status: 502 }
        );
      }

      const data = await res.json();
      const works = Array.isArray(data?.results) ? data.results : [];
      const workByDoi = new Map<string, any>();
      for (const w of works) {
        if (w?.doi) {
          workByDoi.set(normalizeDoi(String(w.doi)), w);
        }
      }

      const clauses = extractQueryClauses(query);
      const results = dois.map((doi) => {
        const work = workByDoi.get(doi);
        if (!work) {
          return {
            doi,
            foundInOpenAlex: false,
            matched: false,
            title: "Not found in OpenAlex",
            year: null,
            journal: "",
            missingGroups: [] as string[][],
            suggestedKeywords: [] as string[],
          };
        }

        const title = String(work.display_name || "");
        const abstract = reconstructAbstract(work.abstract_inverted_index, 180);
        const concepts: string[] = [
          ...(Array.isArray(work.keywords) ? work.keywords.map((k: any) => k?.display_name).filter(Boolean) : []),
          ...(Array.isArray(work.concepts) ? work.concepts.slice(0, 6).map((c: any) => c?.display_name).filter(Boolean) : []),
        ];
        const haystack = `${title} ${abstract} ${concepts.join(" ")}`.toLowerCase();

        const missingGroups: string[][] = [];
        for (const group of clauses) {
          const hit = group.some((term) => matchesTerm(haystack, term));
          if (!hit) missingGroups.push(group);
        }

        const matched = clauses.length > 0 && missingGroups.length === 0;
        const suggestedKeywords = Array.from(new Set(concepts)).slice(0, 6);

        return {
          doi,
          foundInOpenAlex: true,
          matched,
          title,
          year: work.publication_year ?? null,
          journal: work.primary_location?.source?.display_name || "Unknown Journal",
          missingGroups,
          suggestedKeywords,
        };
      });

      const resolvedCount = results.filter((r) => r.foundInOpenAlex).length;
      const matchedCount = results.filter((r) => r.matched).length;
      const recallPercent =
        resolvedCount > 0 ? Math.round((matchedCount / resolvedCount) * 100) : 0;

      return NextResponse.json({
        success: true,
        totalSubmitted: dois.length,
        resolvedCount,
        matchedCount,
        recallPercent,
        results,
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Seed check failed." },
      { status: 500 }
    );
  }
}
