import { NextRequest, NextResponse } from "next/server";
import { searchJournals, JournalSearchFilters } from "@/lib/journal-search";
import { hasLocalEvidence, searchOpenAlexJournals } from "@/lib/openalex-search";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "";
    const mode = searchParams.get("mode") || undefined;

    const quartileParam = searchParams.get("quartile");
    const abdcParam = searchParams.get("abdc");
    const councilParam = searchParams.get("council");
    const minHdgsParam = searchParams.get("minHdgs");
    const statusParam = searchParams.get("status");
    const sortParam = searchParams.get("sort");
    const limitParam = searchParams.get("limit");
    const issnsParam = searchParams.get("issns");

    const filters: JournalSearchFilters = {
      quartile: (quartileParam as JournalSearchFilters["quartile"]) || undefined,
      abdc: (abdcParam as JournalSearchFilters["abdc"]) || undefined,
      council: councilParam || undefined,
      minHdgsPoints: minHdgsParam ? parseFloat(minHdgsParam) : undefined,
      status: (statusParam as JournalSearchFilters["status"]) || undefined,
      sort: (sortParam as JournalSearchFilters["sort"]) || undefined,
      limit: limitParam ? parseInt(limitParam, 10) : undefined
    };

    const issns = issnsParam
      ? issnsParam
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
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

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in /api/journals/search:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error?.message || "Failed to search journals"
      },
      { status: 500 }
    );
  }
}
