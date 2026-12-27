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

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-research-retraction-check",
    limit: 25,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json().catch(() => ({}));
    const rawDois = Array.isArray(body?.dois) ? body.dois : [];
    const dois = Array.from(
      new Set(
        rawDois
          .filter((d: unknown): d is string => typeof d === "string")
          .map(normalizeDoi)
          .filter((d: string) => d.startsWith("10.") && d.includes("/"))
      )
    ).slice(0, 50);

    if (dois.length === 0) {
      return NextResponse.json(
        { success: false, error: "No valid DOIs provided." },
        { status: 400 }
      );
    }

    const filter = `doi:${dois.map((d) => `https://doi.org/${d}`).join("|")}`;
    const url = `https://api.openalex.org/works?filter=${encodeURIComponent(
      filter
    )}&per-page=50&select=doi,is_retracted,type,cited_by_count,display_name`;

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
      const results = Array.isArray(data?.results) ? data.results : [];
      const flags: Record<
        string,
        { isRetracted: boolean; type: string; citedBy: number }
      > = {};

      for (const w of results) {
        if (!w?.doi) continue;
        const norm = normalizeDoi(String(w.doi));
        flags[norm] = {
          isRetracted: Boolean(w.is_retracted),
          type: String(w.type || "article"),
          citedBy: Number(w.cited_by_count || 0),
        };
      }

      return NextResponse.json({
        success: true,
        checkedCount: dois.length,
        resolvedCount: Object.keys(flags).length,
        retractedCount: Object.values(flags).filter((f) => f.isRetracted).length,
        flags,
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Retraction check failed." },
      { status: 500 }
    );
  }
}
