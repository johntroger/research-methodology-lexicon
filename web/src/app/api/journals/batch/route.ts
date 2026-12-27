import { NextRequest, NextResponse } from "next/server";
import { batchVerifyJournals, JournalItemResult } from "@/lib/journal-search";
import { hasLocalEvidence, searchOpenAlexJournals } from "@/lib/openalex-search";
import { checkRateLimit } from "@/lib/api-security";

export type BatchRowStatus = "safe" | "warning" | "danger" | "unverified" | "not_found";

export interface BatchVerifyRow {
  input: string;
  status: BatchRowStatus;
  item: JournalItemResult | null;
}

export interface BatchVerifyResponse {
  total: number;
  safeCount: number;
  warningCount: number;
  dangerCount: number;
  unverifiedCount: number;
  notFoundCount: number;
  rows: BatchVerifyRow[];
}

function classifyBatchStatus(item: JournalItemResult | null): BatchRowStatus {
  if (!item) return "not_found";
  if (item.openalexOnly) return "unverified";
  if (item.status === "discontinued" || item.status === "wos_delisted" || item.status === "hijacked") {
    return "danger";
  }
  if (item.status === "predatory" || (item.retraction && item.retraction.count >= 5)) {
    return "warning";
  }
  return "safe";
}

export async function POST(request: NextRequest) {
  const limited = checkRateLimit(request, {
    namespace: "api-journals-batch",
    limit: 12,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await request.json().catch(() => ({}));
    const rawItems: unknown = body?.items;
    if (!Array.isArray(rawItems)) {
      return NextResponse.json(
        { error: "Trường 'items' phải là danh sách tên tạp chí hoặc mã ISSN." },
        { status: 400 }
      );
    }

    const seen = new Set<string>();
    const cleanItems: string[] = [];
    for (const entry of rawItems) {
      const s = String(entry ?? "").trim().slice(0, 200);
      if (s.length < 2) continue;
      const key = s.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      cleanItems.push(s);
      if (cleanItems.length >= 25) break;
    }

    if (cleanItems.length === 0) {
      return NextResponse.json(
        { error: "Vui lòng nhập ít nhất 1 mã ISSN hoặc tên tạp chí hợp lệ." },
        { status: 400 }
      );
    }

    const localResults = batchVerifyJournals(cleanItems);
    const MAX_OA_LOOKUPS = 10;
    const OA_CONCURRENCY = 3;
    const DEADLINE_MS = Date.now() + 18_000;

    // Select indices that need OpenAlex fallback (capped at MAX_OA_LOOKUPS)
    const oaQueue: number[] = [];
    for (let i = 0; i < localResults.length; i++) {
      const item = localResults[i].item;
      if ((!item || !hasLocalEvidence(item)) && oaQueue.length < MAX_OA_LOOKUPS) {
        oaQueue.push(i);
      }
    }

    const resolvedItems: Array<JournalItemResult | null> = localResults.map((e) => e.item);

    // Bounded concurrent OpenAlex lookups within overall time budget
    let cursor = 0;
    const worker = async () => {
      while (cursor < oaQueue.length && Date.now() < DEADLINE_MS) {
        const idx = oaQueue[cursor++];
        try {
          const oa = await searchOpenAlexJournals(localResults[idx].input, 1);
          resolvedItems[idx] = oa.length > 0 ? oa[0] : null;
        } catch {
          resolvedItems[idx] = null;
        }
      }
    };

    if (oaQueue.length > 0) {
      await Promise.all(
        Array.from({ length: Math.min(OA_CONCURRENCY, oaQueue.length) }, () => worker())
      );
    }

    const rows: BatchVerifyRow[] = [];
    let safeCount = 0;
    let warningCount = 0;
    let dangerCount = 0;
    let unverifiedCount = 0;
    let notFoundCount = 0;

    for (let i = 0; i < localResults.length; i++) {
      const item = resolvedItems[i];
      const status = classifyBatchStatus(item);
      if (status === "safe") safeCount += 1;
      else if (status === "warning") warningCount += 1;
      else if (status === "danger") dangerCount += 1;
      else if (status === "unverified") unverifiedCount += 1;
      else notFoundCount += 1;

      rows.push({
        input: localResults[i].input,
        status,
        item,
      });
    }

    const payload: BatchVerifyResponse = {
      total: rows.length,
      safeCount,
      warningCount,
      dangerCount,
      unverifiedCount,
      notFoundCount,
      rows,
    };

    return NextResponse.json(payload);
  } catch (error: unknown) {
    console.error("Error in /api/journals/batch:", error);
    return NextResponse.json(
      { error: "Lỗi hệ thống khi thẩm định hàng loạt." },
      { status: 500 }
    );
  }
}
