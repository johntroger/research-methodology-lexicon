/**
 * BỘ CHUẨN HÓA KÝ TỰ TIẾNG VIỆT & TỪ KHÓA TÌM KIẾM
 * Đảm bảo tìm kiếm tiếng Việt có dấu, không dấu, Telex, VNI và xử lý dấu gạch nối
 */

export function removeVietnameseTones(str: string): string {
  if (!str) return "";
  let result = str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  result = result.replace(/[đĐ]/g, (m) => (m === "đ" ? "d" : "D"));
  return result;
}

export function normalizeQuery(query: string): string {
  if (!query) return "";
  // 1. Chuẩn hóa NFC
  let normalized = query.normalize("NFC").trim();
  // 2. Chuyển chữ thường
  normalized = normalized.toLowerCase();
  // 3. Chuẩn hóa khoảng trắng thừa
  normalized = normalized.replace(/\s+/g, " ");
  return normalized;
}

/**
 * Tạo các biến thể tìm kiếm cho từ khóa (bao gồm cả dạng không dấu và thay thế gạch nối)
 */
export function expandQueryVariants(query: string): string[] {
  const clean = normalizeQuery(query);
  if (!clean) return [];

  const variants = new Set<string>();
  variants.add(clean);

  // Biến thể không dấu
  const toneFree = removeVietnameseTones(clean);
  variants.add(toneFree);

  // Biến thể xử lý dấu gạch nối
  if (clean.includes("-")) {
    variants.add(clean.replace(/-/g, " "));
    variants.add(toneFree.replace(/-/g, " "));
  } else if (clean.includes(" ")) {
    variants.add(clean.replace(/\s+/g, "-"));
    variants.add(toneFree.replace(/\s+/g, "-"));
  }

  return Array.from(variants);
}

const CJK_CHAR_RE = /[\u4e00-\u9fff]/;
const CJK_SEQ_RE = /[\u4e00-\u9fff]+/g;

let zhSegmenter: Intl.Segmenter | null = null;
function getZhSegmenter(): Intl.Segmenter | null {
  if (zhSegmenter !== null) return zhSegmenter;
  try {
    if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
      zhSegmenter = new Intl.Segmenter("zh", { granularity: "word" });
      return zhSegmenter;
    }
  } catch {
    // Fallback to CJK bigrams below
  }
  return null;
}

function emitCjkTokens(segment: string, tokens: Set<string>): void {
  const segmenter = getZhSegmenter();
  if (segmenter) {
    for (const part of segmenter.segment(segment)) {
      if (part.isWordLike) {
        const w = part.segment.trim();
        if (w.length > 0) tokens.add(w);
      }
    }
  }
  // Emit CJK bigrams (and single char for 1-char queries) for reliable substring matching
  const chars = Array.from(segment);
  if (chars.length === 1) {
    tokens.add(chars[0]);
  } else {
    for (let i = 0; i < chars.length - 1; i++) {
      tokens.add(chars[i] + chars[i + 1]);
    }
  }
}

/**
 * Hàm phân tách từ (Tokenizer) tích hợp vào MiniSearch
 * Hỗ trợ đầy đủ Tiếng Việt (có dấu/không dấu), Tiếng Anh và Tiếng Trung (CJK Intl.Segmenter + bigram)
 */
export function customTokenizer(text: string): string[] {
  if (!text) return [];
  const normalized = text.normalize("NFC").toLowerCase();

  // Tách theo khoảng trắng, dấu câu ASCII và dấu câu CJK
  const rawTokens = normalized.split(/[\s\-_\/(),;:.+*&，。、；：！？（）【】《》“”‘’]+/);
  const tokens = new Set<string>();

  for (const token of rawTokens) {
    const trimmed = token.trim();
    if (trimmed.length === 0) continue;

    tokens.add(trimmed);

    if (CJK_CHAR_RE.test(trimmed)) {
      const cjkRuns = trimmed.match(CJK_SEQ_RE);
      if (cjkRuns) {
        for (const run of cjkRuns) {
          emitCjkTokens(run, tokens);
        }
      }
      // Also emit any non-CJK alphanumeric parts attached to CJK (e.g. "PLS-SEM模型")
      const latinParts = trimmed.replace(CJK_SEQ_RE, " ").trim().split(/\s+/);
      for (const lp of latinParts) {
        if (lp.length > 0) tokens.add(lp);
      }
    } else {
      // Thêm token tiếng Việt không dấu vào chỉ mục
      const toneFree = removeVietnameseTones(trimmed);
      if (toneFree !== trimmed) {
        tokens.add(toneFree);
      }
    }
  }

  return Array.from(tokens);
}
