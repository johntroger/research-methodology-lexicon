import { NextRequest, NextResponse } from "next/server";
import { getTermById } from "@/lib/data-loader";
import { checkRateLimit } from "@/lib/api-security";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const limited = checkRateLimit(request, {
    namespace: "api-term-detail",
    limit: 120,
    windowMs: 60_000,
  });
  if (limited) return limited;

  const { id } = await context.params;
  const cleanId = decodeURIComponent(id || "").trim().slice(0, 160);
  if (!cleanId) {
    return NextResponse.json({ error: "Missing term ID" }, { status: 400 });
  }

  const term = getTermById(cleanId);
  if (!term) {
    return NextResponse.json({ error: "Term not found" }, { status: 404 });
  }

  return NextResponse.json(
    { term },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
