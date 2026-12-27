import { NextRequest, NextResponse } from "next/server";
import { getAllTerms, getAllAcronyms } from "@/lib/data-loader";
import { getSearchEngine } from "@/lib/search-engine";
import { checkRateLimit } from "@/lib/api-security";

export async function GET(request: NextRequest) {
  const limited = checkRateLimit(request, {
    namespace: "api-search",
    limit: 60,
    windowMs: 60_000,
  });
  if (limited) return limited;

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().slice(0, 200);
  const limitParam = searchParams.get("limit");
  const parsedLimit = limitParam ? parseInt(limitParam, 10) : 15;
  const limit = Number.isFinite(parsedLimit)
    ? Math.min(50, Math.max(1, parsedLimit))
    : 15;

  const engine = getSearchEngine();

  // Khởi tạo chỉ mục nếu chưa có
  if (engine.getCount() === 0) {
    const terms = getAllTerms();
    const acronyms = getAllAcronyms();
    engine.indexData(terms, acronyms);
  }

  const results = engine.search(q, limit);

  return NextResponse.json(
    {
      query: q,
      total_results: results.length,
      results,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
