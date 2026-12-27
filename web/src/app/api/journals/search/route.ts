import { NextRequest, NextResponse } from "next/server";
import { searchJournals, JournalSearchFilters } from "@/lib/journal-search";
import { hasLocalEvidence, searchOpenAlexJournals } from "@/lib/openalex-search";
import { checkRateLimit } from "@/lib/api-security";

export async function GET(request: NextRequest) {
  const limited = checkRateLimit(request, {
    namespace: "api-journals-search",
    limit: 60,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").slice(0, 200);
    const mode = searchParams.get("mode") || undefined;

    const quartileParam = searchParams.get("quartile");
    const abdcParam = searchParams.get("abdc");
    const councilParam = searchParams.get("council");
    const minHdgsParam = searchParams.get("minHdgs");
    const statusParam = searchParams.get("status");
    const sortParam = searchParams.get("sort");
    const limitParam = searchParams.get("limit");
    const issnsParam = searchParams.get("issns");

    const parsedLimit = limitParam ? parseInt(limitParam, 10) : undefined;
    const safeLimit =
      parsedLimit !== undefined && Number.isFinite(parsedLimit)
        ? Math.min(100, Math.max(1, parsedLimit))
        : undefined;

    const parsedMinHdgs = minHdgsParam ? parseFloat(minHdgsParam) : undefined;
    const safeMinHdgs =
      parsedMinHdgs !== undefined && Number.isFinite(parsedMinHdgs)
        ? Math.min(5, Math.max(0, parsedMinHdgs))
        : undefined;

    const filters: JournalSearchFilters = {
      quartile: (quartileParam as JournalSearchFilters["quartile"]) || undefined,
      abdc: (abdcParam as JournalSearchFilters["abdc"]) || undefined,
      council: councilParam ? councilParam.slice(0, 120) : undefined,
      minHdgsPoints: safeMinHdgs,
      status: (statusParam as JournalSearchFilters["status"]) || undefined,
      sort: (sortParam as JournalSearchFilters["sort"]) || undefined,
      limit: safeLimit,
    };

    const issns = issnsParam
      ? issnsParam
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 30)
      : undefined;

    const data = searchJournals(query, mode, filters, issns);

    // Dự phòng OpenAlex: khi CSDL kiểm định cục bộ không có dấu vết nào của tạp chí
    const trimmedQuery = query.trim();
    if (!mode && trimmedQuery.length >= 2) {
      const first = data.results[0];
      if (!first || !hasLocalEvidence(first)) {
        const oaResults = await searchOpenAlexJournals(trimmedQuery);
        data.results = oaResults;
        data.totalFound = oaResults.length;
      }
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  } catch (error: unknown) {
    console.error("Error in /api/journals/search:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: "Failed to search journals",
      },
      { status: 500 }
    );
  }
}
