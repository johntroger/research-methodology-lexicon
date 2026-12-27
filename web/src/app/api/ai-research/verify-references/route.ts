import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

export interface VerifiedReferenceItem {
  raw: string;
  extractedDoi: string | null;
  extractedYear: string | null;
  status: "verified" | "mismatch" | "hallucinated";
  source: "crossref" | "openalex" | "none";
  matchedTitle: string | null;
  matchedAuthors: string | null;
  matchedYear: number | null;
  matchedJournal: string | null;
  matchedDoiUrl: string | null;
  reasonVi: string;
  reasonEn: string;
  reasonZh: string;
}

const DOI_REGEX = /\b(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)\b/i;
const YEAR_REGEX = /\b(19\d{2}|20[0-2]\d)\b/;

function cleanDoi(raw: string): string {
  return raw.replace(/[.,;)\]]+$/, "").trim();
}

function normalizeWords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4)
  );
}

function overlapRatio(a: string, b: string): number {
  const sa = normalizeWords(a);
  const sb = normalizeWords(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let hits = 0;
  for (const w of sb) {
    if (sa.has(w)) hits++;
  }
  return hits / Math.min(sa.size, sb.size);
}

function extractQueryTitle(raw: string): string {
  // Remove DOI and URLs
  let s = raw
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(DOI_REGEX, " ")
    .replace(/\s+/g, " ")
    .trim();
  // Try text after (YYYY).
  const afterYear = s.match(/\((?:19|20)\d{2}[a-z]?\)\.\s*([^.]{12,220})/i);
  if (afterYear?.[1]) return afterYear[1].trim();
  return s.slice(0, 180);
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 6000) {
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

async function verifySingleCitation(raw: string): Promise<VerifiedReferenceItem> {
  const doiMatch = raw.match(DOI_REGEX);
  const extractedDoi = doiMatch ? cleanDoi(doiMatch[1]) : null;
  const yearMatch = raw.match(YEAR_REGEX);
  const extractedYear = yearMatch ? yearMatch[1] : null;

  // 1. Direct DOI lookup on Crossref
  if (extractedDoi) {
    const cr = await fetchJsonWithTimeout(
      `https://api.crossref.org/works/${encodeURIComponent(extractedDoi)}`
    );
    const msg = cr?.message;
    if (msg?.title?.[0]) {
      const matchedTitle = String(msg.title[0]);
      const matchedYear: number | null =
        msg.published?.["date-parts"]?.[0]?.[0] ??
        msg["published-print"]?.["date-parts"]?.[0]?.[0] ??
        msg["published-online"]?.["date-parts"]?.[0]?.[0] ??
        null;
      const matchedJournal = msg["container-title"]?.[0] ? String(msg["container-title"][0]) : null;
      const authors = Array.isArray(msg.author)
        ? msg.author
            .slice(0, 3)
            .map((a: { family?: string; given?: string }) =>
              [a.family, a.given ? `${a.given[0]}.` : ""].filter(Boolean).join(", ")
            )
            .join("; ")
        : null;
      const titleScore = overlapRatio(raw, matchedTitle);
      const yearMismatch =
        Boolean(extractedYear) &&
        matchedYear !== null &&
        Math.abs(Number(extractedYear) - matchedYear) > 1;

      if (titleScore >= 0.35 && !yearMismatch) {
        return {
          raw,
          extractedDoi,
          extractedYear,
          status: "verified",
          source: "crossref",
          matchedTitle,
          matchedAuthors: authors,
          matchedYear,
          matchedJournal,
          matchedDoiUrl: `https://doi.org/${extractedDoi}`,
          reasonVi: "DOI tồn tại thật trên Crossref và khớp tiêu đề / năm xuất bản.",
          reasonEn: "DOI verified on Crossref with matching title and publication year.",
          reasonZh: "DOI 在 Crossref 验证真实存在，且标题与出版年份一致。",
        };
      }

      return {
        raw,
        extractedDoi,
        extractedYear,
        status: "mismatch",
        source: "crossref",
        matchedTitle,
        matchedAuthors: authors,
        matchedYear,
        matchedJournal,
        matchedDoiUrl: `https://doi.org/${extractedDoi}`,
        reasonVi: yearMismatch
          ? `DOI thuộc bài thật nhưng lệch năm xuất bản (bạn nhập ${extractedYear}, Crossref ghi ${matchedYear}) hoặc sai tiêu đề — rất dễ do AI ghép nhầm DOI.`
          : "DOI tồn tại trên Crossref nhưng tiêu đề không khớp với trích dẫn bạn dán (dấu hiệu AI ghép nhầm DOI).",
        reasonEn: yearMismatch
          ? `DOI resolves to a real paper, but year (${extractedYear} vs ${matchedYear}) or title mismatches—a common LLM citation-blending error.`
          : "DOI resolves on Crossref, but the title does not match your citation (likely LLM DOI mismatch).",
        reasonZh: yearMismatch
          ? `该 DOI 指向真实文献，但年份（${extractedYear} 与 ${matchedYear}）或标题不符，疑似 AI 错配 DOI。`
          : "该 DOI 在 Crossref 存在，但标题与所粘贴引文不匹配（疑似 AI 错配）。",
      };
    }
  }

  // 2. Fallback: Title/Bibliographic Search on OpenAlex
  const queryTitle = extractQueryTitle(raw);
  if (queryTitle.length >= 10) {
    const oa = await fetchJsonWithTimeout(
      `https://api.openalex.org/works?search=${encodeURIComponent(queryTitle)}&per-page=3`
    );
    const candidates = Array.isArray(oa?.results) ? oa.results : [];
    for (const c of candidates) {
      const cTitle = typeof c.title === "string" ? c.title : "";
      if (!cTitle) continue;
      const score = overlapRatio(raw, cTitle);
      if (score >= 0.45) {
        const matchedYear: number | null = typeof c.publication_year === "number" ? c.publication_year : null;
        const matchedDoiUrl = typeof c.doi === "string" ? c.doi : null;
        const matchedJournal = c.primary_location?.source?.display_name ?? null;
        const matchedAuthors = Array.isArray(c.authorships)
          ? c.authorships
              .slice(0, 3)
              .map((a: { author?: { display_name?: string } }) => a.author?.display_name)
              .filter(Boolean)
              .join("; ")
          : null;

        const doiWasWrong = Boolean(extractedDoi);
        const yearMismatch =
          Boolean(extractedYear) &&
          matchedYear !== null &&
          Math.abs(Number(extractedYear) - matchedYear) > 1;

        if (!doiWasWrong && !yearMismatch) {
          return {
            raw,
            extractedDoi,
            extractedYear,
            status: "verified",
            source: "openalex",
            matchedTitle: cTitle,
            matchedAuthors,
            matchedYear,
            matchedJournal,
            matchedDoiUrl,
            reasonVi: "Khớp bài báo có thật trên OpenAlex (250M+ công trình).",
            reasonEn: "Matched a real publication in OpenAlex (250M+ scholarly works).",
            reasonZh: "在 OpenAlex（2.5 亿+ 文献库）中匹配到真实文献。",
          };
        }

        return {
          raw,
          extractedDoi,
          extractedYear,
          status: "mismatch",
          source: "openalex",
          matchedTitle: cTitle,
          matchedAuthors,
          matchedYear,
          matchedJournal,
          matchedDoiUrl,
          reasonVi: doiWasWrong
            ? "Tìm thấy bài báo tương tự trên OpenAlex nhưng mã DOI bạn dán không tồn tại trên Crossref (AI bịa DOI)."
            : `Tìm thấy bài báo trên OpenAlex nhưng lệch năm (${extractedYear} vs ${matchedYear}).`,
          reasonEn: doiWasWrong
            ? "Found matching paper on OpenAlex, but the provided DOI does not resolve on Crossref (fabricated DOI)."
            : `Found matching paper on OpenAlex, but publication year differs (${extractedYear} vs ${matchedYear}).`,
          reasonZh: doiWasWrong
            ? "在 OpenAlex 找到相似文献，但您提供的 DOI 在 Crossref 无法解析（疑似 AI 虚构 DOI）。"
            : `在 OpenAlex 找到匹配文献，但出版年份不一致（${extractedYear} 与 ${matchedYear}）。`,
        };
      }
    }
  }

  return {
    raw,
    extractedDoi,
    extractedYear,
    status: "hallucinated",
    source: "none",
    matchedTitle: null,
    matchedAuthors: null,
    matchedYear: null,
    matchedJournal: null,
    matchedDoiUrl: null,
    reasonVi:
      "Không tìm thấy trên cả Crossref lẫn OpenAlex — CẢNH BÁO CAO: có thể là trích dẫn ma (AI Hallucination) hoặc lỗi chính tả nặng.",
    reasonEn:
      "Not found on Crossref or OpenAlex—HIGH ALERT: likely an AI-hallucinated / phantom citation or severely corrupted metadata.",
    reasonZh:
      "在 Crossref 与 OpenAlex 均未检索到——高危预警：疑似 AI 虚构引文（幻觉）或元数据严重有误。",
  };
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-ai-research-verify-refs",
    limit: 25,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await req.json();
    const rawText = typeof body?.text === "string" ? body.text : "";
    const lines = rawText
      .split(/\r?\n+/)
      .map((l: string) => l.replace(/^\s*(?:\[\d+\]|\d+[.)]|[-•*])\s*/, "").trim())
      .filter((l: string) => l.length >= 15)
      .slice(0, 15);

    if (lines.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one reference line (15+ characters)." },
        { status: 400 }
      );
    }

    const results = await Promise.all(lines.map((line: string) => verifySingleCitation(line)));
    const summary = {
      total: results.length,
      verified: results.filter((r) => r.status === "verified").length,
      mismatch: results.filter((r) => r.status === "mismatch").length,
      hallucinated: results.filter((r) => r.status === "hallucinated").length,
    };

    return NextResponse.json({ summary, results });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
