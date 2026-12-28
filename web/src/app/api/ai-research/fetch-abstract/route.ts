import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

const DOI_REGEX = /\b(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)\b/i;

function reconstructOpenAlexAbstract(inverted: Record<string, number[]> | null | undefined): string {
  if (!inverted || typeof inverted !== "object") return "";
  const words: string[] = [];
  for (const [word, positions] of Object.entries(inverted)) {
    if (!Array.isArray(positions)) continue;
    for (const pos of positions) {
      words[pos] = word;
    }
  }
  return words.filter(Boolean).join(" ").trim();
}

function stripXml(s: string): string {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchJson(url: string, timeoutMs = 6000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "ResearchMethodologyEcosystem/1.0 (mailto:research@vneconomics.vn)",
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-ai-research-fetch-abstract",
    limit: 30,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json();
    const query = typeof body?.query === "string" ? body.query.trim().slice(0, 260) : "";
    if (query.length < 5) {
      return NextResponse.json({ error: "Please enter a DOI or paper title." }, { status: 400 });
    }

    const doiMatch = query.match(DOI_REGEX);
    const doi = doiMatch ? doiMatch[1].replace(/[.,;)\]]+$/, "") : null;

    // 1. Try OpenAlex by DOI or title search (great abstract coverage)
    const oaUrl = doi
      ? `https://api.openalex.org/works/https://doi.org/${encodeURIComponent(doi)}`
      : `https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=1`;

    const oa = await fetchJson(oaUrl);
    const work = doi ? oa : oa?.results?.[0];
    if (work?.title) {
      const abs = reconstructOpenAlexAbstract(work.abstract_inverted_index);
      if (abs.length >= 30) {
        return NextResponse.json({
          found: true,
          source: "openalex",
          title: work.title,
          year: work.publication_year ?? null,
          doiUrl: work.doi ?? (doi ? `https://doi.org/${doi}` : null),
          abstract: abs,
        });
      }
    }

    // 2. Fallback to Crossref for DOI abstract
    if (doi) {
      const cr = await fetchJson(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
      const msg = cr?.message;
      if (msg?.abstract) {
        return NextResponse.json({
          found: true,
          source: "crossref",
          title: msg.title?.[0] ?? doi,
          year: msg.published?.["date-parts"]?.[0]?.[0] ?? null,
          doiUrl: `https://doi.org/${doi}`,
          abstract: stripXml(String(msg.abstract)),
        });
      }
    }

    return NextResponse.json({
      found: false,
      error: "No open abstract found for this DOI/title on OpenAlex or Crossref. You can paste the source excerpt manually.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
