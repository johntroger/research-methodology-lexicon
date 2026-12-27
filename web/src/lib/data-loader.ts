import fs from "fs";
import path from "path";
import { MethodologyTerm, AcademicAcronym, SearchItem } from "./types";
import { MethodologyTermSchema } from "./schema";

// Đường dẫn ưu tiên: public/data/ trong web, hoặc fallback về ../data/
function getDataPath(fileName: string): string {
  const localPublicPath = path.join(process.cwd(), "public", "data", fileName);
  if (fs.existsSync(localPublicPath)) {
    return localPublicPath;
  }
  const rootDataPath = path.join(process.cwd(), "..", "data", fileName);
  if (fs.existsSync(rootDataPath)) {
    return rootDataPath;
  }
  return localPublicPath;
}

let cachedTerms: MethodologyTerm[] | null = null;
let cachedTermsMap: Map<string, MethodologyTerm> | null = null;
let cachedAcronyms: Record<string, AcademicAcronym> | null = null;
let cachedSearchIndex: SearchItem[] | null = null;
let cachedStats: { termsCount: number; acronymsCount: number; totalCount: number } | null = null;

/**
 * Đọc toàn bộ danh sách thuật ngữ phương pháp (Flagship Methodology Terms)
 * Có cache ở cấp module để tránh đọc & parse lại file 9.48 MB ở mỗi lần gọi.
 */
export function getAllTerms(): MethodologyTerm[] {
  if (cachedTerms) return cachedTerms;
  try {
    const filePath = getDataPath("methodology_terms.json");
    if (!fs.existsSync(filePath)) {
      console.warn(`[data-loader] File not found: ${filePath}`);
      return [];
    }
    const rawData = fs.readFileSync(filePath, "utf-8");
    const json = JSON.parse(rawData);
    const terms = json.terms || [];

    // Parse và gán an toàn qua Zod Schema
    const normalized: MethodologyTerm[] = terms.map((item: any) => {
      const parsed = MethodologyTermSchema.safeParse(item);
      if (parsed.success) {
        return parsed.data as MethodologyTerm;
      } else {
        const normalizeText = (val: unknown): string => {
          if (Array.isArray(val)) {
            return val
              .map((s) => (String(s).trim().startsWith("•") ? String(s).trim() : `• ${String(s).trim()}`))
              .join("\n");
          }
          return typeof val === "string" ? val : "";
        };
        // Fallback tự động nếu data đang làm sạch thiếu trường, giữ nguyên đầy đủ các trường tiếng Anh & thẩm định
        return {
          ...item,
          id: item.id || `term-${Math.random().toString(36).substring(2, 9)}`,
          term: item.term || "Thuật ngữ chưa đặt tên",
          ipa: item.ipa || "",
          part_of_speech: item.part_of_speech || "Noun",
          vietnamese: item.vietnamese || "Chưa có bản dịch",
          vietnamese_variants: item.vietnamese_variants || [],
          domain_tags: item.domain_tags || ["Phương pháp Nghiên cứu"],
          category: item.category || "",
          core_definition: item.core_definition || "Nội dung đang được cập nhật...",
          operational_mechanism: item.operational_mechanism || "",
          paradigm_debates: item.paradigm_debates || "",
          benchmarks: normalizeText(item.benchmarks),
          pitfalls: normalizeText(item.pitfalls),
          academic_example: item.academic_example || "",
          syntactic_patterns: item.syntactic_patterns || "",
          apa_reporting_rules: item.apa_reporting_rules || "",
          reporting_tips: item.reporting_tips || "",
          vietnam_contextual_note: item.vietnam_contextual_note || "",
          seminal_citation: item.seminal_citation || "",
          apa_intext: item.apa_intext || "",
          apa_reference: item.apa_reference || "",
          corpus_variants: item.corpus_variants || [],
          related_terms: item.related_terms || [],
          tier: item.tier || (item.apa_reference ? "flagship" : "textbook"),
          is_flagship: item.is_flagship ?? Boolean(item.apa_reference && item.apa_reference.trim().length > 0),
          core_definition_en: item.core_definition_en,
          operational_mechanism_en: item.operational_mechanism_en,
          benchmarks_en: normalizeText(item.benchmarks_en) || undefined,
          pitfalls_en: normalizeText(item.pitfalls_en) || undefined,
          paradigm_debates_en: item.paradigm_debates_en,
          domain_tags_en: item.domain_tags_en,
          expert_status: item.expert_status,
          expert_notes: item.expert_notes,
          expert_checks: item.expert_checks,
        } as MethodologyTerm;
      }
    });

    cachedTerms = normalized;
    cachedTermsMap = new Map(normalized.map((t) => [t.id, t]));
    return normalized;
  } catch (error) {
    console.error("[data-loader] Lỗi khi đọc methodology_terms.json:", error);
    return [];
  }
}

/**
 * Lấy chi tiết một thuật ngữ theo Slug ID (O(1) qua Map)
 */
export function getTermById(id: string): MethodologyTerm | undefined {
  if (!cachedTermsMap) {
    getAllTerms();
  }
  return cachedTermsMap?.get(id);
}

/**
 * Đọc toàn bộ danh sách thuật ngữ viết tắt (Acronyms)
 */
export function getAllAcronyms(): Record<string, AcademicAcronym> {
  if (cachedAcronyms) return cachedAcronyms;
  try {
    const filePath = getDataPath("acronyms.json");
    if (!fs.existsSync(filePath)) {
      return {};
    }
    const rawData = fs.readFileSync(filePath, "utf-8");
    const json = JSON.parse(rawData);
    cachedAcronyms = json.acronyms || {};
    return cachedAcronyms!;
  } catch (error) {
    console.error("[data-loader] Lỗi khi đọc acronyms.json:", error);
    return {};
  }
}

/**
 * Lấy danh sách tổng hợp siêu nhẹ để làm Search Index
 */
export function getSearchIndex(): SearchItem[] {
  if (cachedSearchIndex) return cachedSearchIndex;
  const terms = getAllTerms();
  const acronyms = getAllAcronyms();

  const termItems: SearchItem[] = terms.map((t) => ({
    id: t.id,
    term: t.term,
    vietnamese: t.vietnamese,
    vietnamese_variants: t.vietnamese_variants,
    type: "term",
    domain: t.category || t.domain_tags[0] || "Phương pháp",
    snippet: t.core_definition.slice(0, 160) + "..."
  }));

  const acronymItems: SearchItem[] = Object.entries(acronyms).map(([key, val]) => ({
    id: `acronym-${key.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
    term: key,
    vietnamese: `${val.full_name} (${val.vietnamese})`,
    type: "acronym",
    domain: "Từ viết tắt",
    snippet: val.purpose.slice(0, 160) + "...",
    acronym_key: key
  }));

  cachedSearchIndex = [...termItems, ...acronymItems];
  return cachedSearchIndex;
}

/**
 * Lấy số lượng thống kê động (ưu tiên đọc metadata.json 0.6 KB thay vì parse 9.48 MB)
 */
export function getLexiconStats() {
  if (cachedStats) return cachedStats;
  try {
    const metaPath = getDataPath("metadata.json");
    if (fs.existsSync(metaPath)) {
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
      const termsCount = Number(meta?.counts?.terms ?? meta?.total_terms);
      const acronymsCount = Number(meta?.counts?.acronyms ?? meta?.total_acronyms);
      if (Number.isFinite(termsCount) && termsCount > 0 && Number.isFinite(acronymsCount)) {
        cachedStats = {
          termsCount,
          acronymsCount,
          totalCount: termsCount + acronymsCount,
        };
        return cachedStats;
      }
    }
  } catch {
    // fallback to full parse below
  }

  const terms = getAllTerms();
  const acronyms = getAllAcronyms();
  cachedStats = {
    termsCount: terms.length,
    acronymsCount: Object.keys(acronyms).length,
    totalCount: terms.length + Object.keys(acronyms).length
  };
  return cachedStats;
}
