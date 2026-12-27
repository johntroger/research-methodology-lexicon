import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

const HEADERS = {
  "User-Agent":
    "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)",
};

function reconstructAbstract(
  invertedIndex: Record<string, number[]> | null | undefined,
  maxWords = 70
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

function mapWork(w: any) {
  return {
    id: String(w.id || ""),
    title: String(w.display_name || "Untitled"),
    year: w.publication_year ?? null,
    journal: w.primary_location?.source?.display_name || "Unknown Journal",
    citedBy: Number(w.cited_by_count || 0),
    doi: w.doi ? String(w.doi) : null,
    abstract: reconstructAbstract(w.abstract_inverted_index, 80),
    keywords: Array.isArray(w.concepts)
      ? w.concepts.slice(0, 5).map((c: any) => c?.display_name).filter(Boolean).join("; ")
      : "",
  };
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-research-snowball",
    limit: 25,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json().catch(() => ({}));
    const rawId = typeof body?.workId === "string" ? body.workId.trim() : "";
    const rawDoi = typeof body?.doi === "string" ? body.doi.trim() : "";

    if (!rawId && !rawDoi) {
      return NextResponse.json(
        { success: false, error: "Provide workId or doi." },
        { status: 400 }
      );
    }

    const identifier = rawId
      ? rawId.replace(/^https?:\/\/openalex\.org\//i, "")
      : `https://doi.org/${rawDoi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9500);

    try {
      const workRes = await fetch(
        `https://api.openalex.org/works/${encodeURIComponent(identifier)}?select=id,display_name,referenced_works,cited_by_count`,
        { headers: HEADERS, signal: controller.signal }
      );
      if (!workRes.ok) {
        return NextResponse.json(
          { success: false, error: `Could not resolve work (${workRes.status}).` },
          { status: 404 }
        );
      }

      const seedWork = await workRes.json();
      const shortOpenAlexId = String(seedWork.id || "").replace(/^https?:\/\/openalex\.org\//i, "");
      const refIds: string[] = Array.isArray(seedWork.referenced_works)
        ? seedWork.referenced_works
            .slice(0, 12)
            .map((r: string) => r.replace(/^https?:\/\/openalex\.org\//i, ""))
        : [];

      const selectFields =
        "id,display_name,publication_year,cited_by_count,doi,primary_location,abstract_inverted_index,concepts";

      const forwardUrl = `https://api.openalex.org/works?filter=cites:${encodeURIComponent(
        shortOpenAlexId
      )}&sort=cited_by_count:desc&per-page=10&select=${selectFields}`;

      const backwardPromise =
        refIds.length > 0
          ? fetch(
              `https://api.openalex.org/works?filter=openalex:${encodeURIComponent(
                refIds.join("|")
              )}&sort=cited_by_count:desc&per-page=10&select=${selectFields}`,
              { headers: HEADERS, signal: controller.signal }
            ).then((r) => (r.ok ? r.json() : { results: [] }))
          : Promise.resolve({ results: [] });

      const forwardPromise = fetch(forwardUrl, {
        headers: HEADERS,
        signal: controller.signal,
      }).then((r) => (r.ok ? r.json() : { results: [] }));

      const [backwardData, forwardData] = await Promise.all([
        backwardPromise,
        forwardPromise,
      ]);

      return NextResponse.json({
        success: true,
        seedTitle: seedWork.display_name || "",
        backward: Array.isArray(backwardData?.results)
          ? backwardData.results.map(mapWork)
          : [],
        forward: Array.isArray(forwardData?.results)
          ? forwardData.results.map(mapWork)
          : [],
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Snowballing failed." },
      { status: 500 }
    );
  }
}
