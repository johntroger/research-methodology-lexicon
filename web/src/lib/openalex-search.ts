import type { JournalItemResult } from "./journal-search";

const HEADERS = {
  "User-Agent": "VNResearchDictionary/1.0 (https://vnresearch-dictionary.vercel.app; mailto:research@vnresearch-dictionary.vercel.app)"
};

/** Tạp chí có ít nhất một dấu vết trong CSDL kiểm định cục bộ (Scopus, ABDC, HĐGSNN, VN, danh sách cảnh báo...) */
export function hasLocalEvidence(item: JournalItemResult): boolean {
  return Boolean(
    item.status !== "active" ||
      item.scopus ||
      item.abdc ||
      item.hdgsnn ||
      item.vietnamNational ||
      item.aci ||
      item.nafosted ||
      item.beallInfo ||
      (item.retraction && item.retraction.count > 0)
  );
}

function formatIssn(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const clean = raw.replace(/[^0-9Xx]/g, "").toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : raw;
}

export async function searchOpenAlexJournals(query: string, limit = 5): Promise<JournalItemResult[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const issnLike = /^\d{4}-?\d{3}[\dXx]$/.test(q);
  const base = "https://api.openalex.org/sources";
  const select = "id,display_name,issn_l,issn,host_organization_name,country_code,is_oa,is_in_doaj,apc_usd,summary_stats,works_count,homepage_url,type";
  const url = issnLike
    ? `${base}?filter=issn:${encodeURIComponent(formatIssn(q) || q)}&per-page=${limit}&select=${select}`
    : `${base}?search=${encodeURIComponent(q)}&filter=type:journal&per-page=${limit}&select=${select}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch(url, { headers: HEADERS, signal: controller.signal, next: { revalidate: 43200 } });
    if (!res.ok) return [];
    const json = await res.json();
    const results: any[] = Array.isArray(json?.results) ? json.results : [];

    return results.map((s) => {
      const shortId = String(s.id || "").replace("https://openalex.org/", "");
      return {
        id: `oa-${shortId}`,
        title: s.display_name || "Untitled",
        issn: formatIssn(s.issn_l || (Array.isArray(s.issn) ? s.issn[0] : undefined)) || "N/A",
        eissn: Array.isArray(s.issn) && s.issn.length > 1 ? formatIssn(s.issn.find((i: string) => formatIssn(i) !== formatIssn(s.issn_l))) : undefined,
        publisher: s.host_organization_name || undefined,
        country: s.country_code || undefined,
        status: "neutral" as const,
        statusBadge: {
          label: "CHƯA KIỂM ĐỊNH",
          variant: "neutral" as const,
          detail: "Chỉ có dữ liệu mở OpenAlex"
        },
        openalexOnly: {
          id: shortId,
          homepageUrl: s.homepage_url || undefined,
          isOa: Boolean(s.is_oa),
          isInDoaj: Boolean(s.is_in_doaj),
          apcUsd: typeof s.apc_usd === "number" ? s.apc_usd : null,
          twoYearMeanCitedness:
            typeof s.summary_stats?.["2yr_mean_citedness"] === "number"
              ? Math.round(s.summary_stats["2yr_mean_citedness"] * 100) / 100
              : null,
          hIndex: typeof s.summary_stats?.h_index === "number" ? s.summary_stats.h_index : null,
          worksCount: typeof s.works_count === "number" ? s.works_count : null,
          sourceType: s.type
        }
      } satisfies JournalItemResult;
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}
