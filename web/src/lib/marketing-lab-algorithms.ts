import { removeVietnameseTones } from "@/lib/vietnamese-normalizer";
import {
  MKT_CONCEPTS,
  MKT_POPULATIONS,
  MKT_CONTEXTS,
  TermEntry,
  DatabaseSyntax,
} from "@/lib/marketing-lab-data";

/* ==========================================================================
 * 1. BOOLEAN LEXER -> AST PARSER -> LINTER & 2-WAY TRANSLATOR
 * ========================================================================== */

export type BooleanTokenType =
  | "FIELD"
  | "LPAREN"
  | "RPAREN"
  | "AND"
  | "OR"
  | "NOT"
  | "PROX"
  | "PHRASE"
  | "TERM";

export interface BooleanToken {
  type: BooleanTokenType;
  value: string;
  index: number;
}

export interface LintDiagnostic {
  severity: "error" | "warning" | "info";
  code: string;
  messageVi: string;
  messageEn: string;
  fixHintVi?: string;
  fixHintEn?: string;
}

export interface VisualQueryBranch {
  operator: "AND" | "NOT";
  terms: string[];
}

export interface BooleanLintResult {
  tokens: BooleanToken[];
  healthScore: number;
  diagnostics: LintDiagnostic[];
  stats: {
    groupCount: number;
    phraseCount: number;
    wildcardCount: number;
    operatorCount: number;
  };
  visualTree: VisualQueryBranch[];
  scopusQuery: string;
  wosQuery: string;
  openAlexQuery: string;
}

export function tokenizeBooleanQuery(raw: string): {
  tokens: BooleanToken[];
  hasUnclosedQuote: boolean;
} {
  const tokens: BooleanToken[] = [];
  let i = 0;
  let hasUnclosedQuote = false;
  const s = raw.trim();

  while (i < s.length) {
    if (/\s/.test(s[i])) {
      i++;
      continue;
    }

    // Field prefixes: TITLE-ABS-KEY, TITLE, ABS, KEY, TS=, TI=, AB=
    const rest = s.slice(i);
    const fieldMatch = rest.match(
      /^(TITLE-ABS-KEY|TITLE-ABS|TITLE|AUTHKEY|KEY|ABS|TS=|TI=|AB=|AK=)/i
    );
    if (fieldMatch) {
      tokens.push({ type: "FIELD", value: fieldMatch[0], index: i });
      i += fieldMatch[0].length;
      continue;
    }

    if (s[i] === "(") {
      tokens.push({ type: "LPAREN", value: "(", index: i });
      i++;
      continue;
    }
    if (s[i] === ")") {
      tokens.push({ type: "RPAREN", value: ")", index: i });
      i++;
      continue;
    }

    // Quoted phrase
    if (s[i] === '"') {
      const start = i;
      i++;
      while (i < s.length && s[i] !== '"') i++;
      if (i >= s.length) {
        hasUnclosedQuote = true;
        tokens.push({ type: "PHRASE", value: s.slice(start), index: start });
      } else {
        i++;
        tokens.push({ type: "PHRASE", value: s.slice(start, i), index: start });
      }
      continue;
    }

    // Proximity operators W/n, NEAR/n, PRE/n
    const proxMatch = rest.match(/^(W\/\d+|NEAR\/\d+|PRE\/\d+)/i);
    if (proxMatch) {
      tokens.push({
        type: "PROX",
        value: proxMatch[0].toUpperCase(),
        index: i,
      });
      i += proxMatch[0].length;
      continue;
    }

    // Words & operators
    const wordStart = i;
    while (i < s.length && !/[\s()"]/.test(s[i])) i++;
    const word = s.slice(wordStart, i);
    const upper = word.toUpperCase();
    if (upper === "AND" || upper === "OR" || upper === "NOT") {
      tokens.push({ type: upper, value: upper, index: wordStart });
    } else if (word) {
      tokens.push({ type: "TERM", value: word, index: wordStart });
    }
  }

  return { tokens, hasUnclosedQuote };
}

export function lintAndTranslateBooleanQuery(
  rawQuery: string,
  targetDb: DatabaseSyntax
): BooleanLintResult {
  const trimmed = rawQuery.trim();
  const { tokens, hasUnclosedQuote } = tokenizeBooleanQuery(trimmed);
  const diagnostics: LintDiagnostic[] = [];

  if (!trimmed) {
    return {
      tokens: [],
      healthScore: 0,
      diagnostics: [
        {
          severity: "info",
          code: "EMPTY",
          messageVi: "Dán chuỗi Boolean vào ô trên để phân tích cú pháp.",
          messageEn: "Paste a Boolean query above to analyze its syntax.",
        },
      ],
      stats: { groupCount: 0, phraseCount: 0, wildcardCount: 0, operatorCount: 0 },
      visualTree: [],
      scopusQuery: "",
      wosQuery: "",
      openAlexQuery: "",
    };
  }

  // 1. Check quotes
  if (hasUnclosedQuote) {
    diagnostics.push({
      severity: "error",
      code: "UNCLOSED_QUOTE",
      messageVi: "Thiếu dấu ngoặc kép đóng (\") cho cụm từ.",
      messageEn: "Unclosed quotation mark (\") detected.",
      fixHintVi: "Kiểm tra lại các cặp dấu \"...\" để mọi cụm từ đều được đóng mở đủ.",
      fixHintEn: "Ensure every opening quote has a matching closing quote.",
    });
  }

  // 2. Check parentheses balance & mixed AND/OR at same depth
  let depth = 0;
  let minDepth = 0;
  const opsPerDepth = new Map<number, Set<string>>();
  let groupCount = 0;
  let phraseCount = 0;
  let wildcardCount = 0;
  let operatorCount = 0;
  let adjacentTermPairs = 0;

  for (let idx = 0; idx < tokens.length; idx++) {
    const tk = tokens[idx];
    const prev = idx > 0 ? tokens[idx - 1] : null;

    if (tk.type === "LPAREN") {
      depth++;
      groupCount++;
    } else if (tk.type === "RPAREN") {
      depth--;
      if (depth < minDepth) minDepth = depth;
    } else if (tk.type === "AND" || tk.type === "OR" || tk.type === "NOT") {
      operatorCount++;
      if (!opsPerDepth.has(depth)) opsPerDepth.set(depth, new Set());
      opsPerDepth.get(depth)!.add(tk.type);
    } else if (tk.type === "PROX") {
      operatorCount++;
    } else if (tk.type === "PHRASE") {
      phraseCount++;
      if (tk.value.includes("*")) wildcardCount++;
    } else if (tk.type === "TERM") {
      if (tk.value.includes("*")) {
        wildcardCount++;
        const stem = tk.value.replace(/\*.*$/, "");
        if (stem.length > 0 && stem.length <= 2) {
          diagnostics.push({
            severity: "warning",
            code: "SHORT_WILDCARD",
            messageVi: `Wildcard quá ngắn "${tk.value}" (chỉ ${stem.length} ký tự trước dấu *) sẽ sinh cực nhiều nhiễu.`,
            messageEn: `Over-short wildcard "${tk.value}" (${stem.length} chars before *) will pull heavy noise.`,
            fixHintVi: "Nên có ít nhất 4 ký tự gốc trước dấu * (ví dụ: market* thay vì ma*).",
            fixHintEn: "Use at least 4 stem characters before * (e.g., market*).",
          });
        }
      }
      if (prev && (prev.type === "TERM" || prev.type === "PHRASE")) {
        adjacentTermPairs++;
      }
    }
  }

  if (depth !== 0 || minDepth < 0) {
    diagnostics.push({
      severity: "error",
      code: "UNBALANCED_PARENS",
      messageVi:
        depth > 0
          ? `Thiếu ${depth} dấu ngoặc đóng ")".`
          : `Thừa ${Math.abs(depth || minDepth)} dấu ngoặc đóng ")".`,
      messageEn:
        depth > 0
          ? `Missing ${depth} closing parenthesis ")".`
          : `Extra ${Math.abs(depth || minDepth)} closing parenthesis ")".`,
      fixHintVi: "Mỗi nhóm từ đồng nghĩa OR phải nằm gọn trong một cặp ngoặc (...).",
      fixHintEn: "Wrap every OR synonym block in balanced parentheses (...).",
    });
  }

  if (adjacentTermPairs > 0) {
    diagnostics.push({
      severity: "warning",
      code: "UNQUOTED_PHRASE",
      messageVi: `Phát hiện ${adjacentTermPairs} cặp từ đứng liền nhau không có ngoặc kép hoặc toán tử AND/OR.`,
      messageEn: `Detected ${adjacentTermPairs} adjacent word pair(s) without quotes or Boolean operators.`,
      fixHintVi: 'Đặt cụm từ ghép trong ngoặc kép (VD: "impulse buying") hoặc nối bằng AND/OR.',
      fixHintEn: 'Wrap multi-word phrases in quotes (e.g., "impulse buying") or insert AND/OR.',
    });
  }

  for (const [, set] of opsPerDepth.entries()) {
    if (set.has("AND") && set.has("OR")) {
      diagnostics.push({
        severity: "error",
        code: "MIXED_AND_OR",
        messageVi:
          "Trộn lẫn toán tử AND và OR ở cùng một cấp ngoặc — dễ gây sai thứ tự ưu tiên trên Scopus/WoS.",
        messageEn:
          "Mixed AND and OR at the same parenthesis level — causes precedence bugs in Scopus/WoS.",
        fixHintVi: "Tách rõ nhóm OR bằng ngoặc: (A OR B) AND C.",
        fixHintEn: "Explicitly group OR synonyms: (A OR B) AND C.",
      });
      break;
    }
  }

  // Cross-DB syntax warnings
  if (targetDb === "scopus" && (/\bNEAR\/\d+/i.test(trimmed) || /\bTS\s*=/i.test(trimmed))) {
    diagnostics.push({
      severity: "warning",
      code: "WOS_IN_SCOPUS",
      messageVi: "Phát hiện cú pháp Web of Science (TS= hoặc NEAR/n) trong chế độ Scopus.",
      messageEn: "Web of Science syntax (TS= or NEAR/n) detected in Scopus mode.",
      fixHintVi: "Dùng bản dịch Scopus bên dưới (TITLE-ABS-KEY và W/n).",
      fixHintEn: "Use the auto-translated Scopus query below (TITLE-ABS-KEY and W/n).",
    });
  }
  if (targetDb === "wos" && (/\bW\/\d+/i.test(trimmed) || /TITLE-ABS-KEY/i.test(trimmed))) {
    diagnostics.push({
      severity: "warning",
      code: "SCOPUS_IN_WOS",
      messageVi: "Phát hiện cú pháp Scopus (TITLE-ABS-KEY hoặc W/n) trong chế độ Web of Science.",
      messageEn: "Scopus syntax (TITLE-ABS-KEY or W/n) detected in Web of Science mode.",
      fixHintVi: "Dùng bản dịch Web of Science bên dưới (TS= và NEAR/n).",
      fixHintEn: "Use the auto-translated Web of Science query below (TS= and NEAR/n).",
    });
  }

  // Build 2-way translations
  let innerCore = trimmed
    .replace(/^TITLE-ABS-KEY\s*\(([\s\S]*)\)$/i, "$1")
    .replace(/^TS\s*=\s*\(([\s\S]*)\)$/i, "$1")
    .trim();
  if (!innerCore) innerCore = trimmed;

  const scopusCore = innerCore
    .replace(/\bNEAR\/(\d+)\b/gi, "W/$1")
    .replace(/\bTS\s*=\s*/gi, "TITLE-ABS-KEY");
  const wosCore = innerCore
    .replace(/\bW\/(\d+)\b/gi, "NEAR/$1")
    .replace(/\bTITLE-ABS-KEY\s*/gi, "TS=");

  const scopusQuery = /^TITLE-ABS-KEY/i.test(scopusCore)
    ? scopusCore
    : `TITLE-ABS-KEY(${scopusCore})`;
  const wosQuery = /^TS\s*=/i.test(wosCore) ? wosCore : `TS=(${wosCore})`;
  const openAlexQuery = innerCore
    .replace(/\b(W|NEAR|PRE)\/\d+\b/gi, "AND")
    .replace(/\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // Build Visual Query Tree (split top-level AND / NOT branches)
  const visualTree: VisualQueryBranch[] = [];
  let curTerms: string[] = [];
  let curOp: "AND" | "NOT" = "AND";
  let d = 0;

  for (const tk of tokens) {
    if (tk.type === "FIELD") continue;
    if (tk.type === "LPAREN") {
      d++;
      continue;
    }
    if (tk.type === "RPAREN") {
      d = Math.max(0, d - 1);
      continue;
    }
    if ((tk.type === "AND" || tk.type === "NOT") && d <= 1) {
      if (curTerms.length > 0) {
        visualTree.push({ operator: curOp, terms: curTerms });
        curTerms = [];
      }
      curOp = tk.type;
    } else if (tk.type === "PHRASE" || tk.type === "TERM") {
      curTerms.push(tk.value);
    }
  }
  if (curTerms.length > 0) {
    visualTree.push({ operator: curOp, terms: curTerms });
  }

  // Health Score
  const errors = diagnostics.filter((x) => x.severity === "error").length;
  const warns = diagnostics.filter((x) => x.severity === "warning").length;
  const healthScore = Math.max(15, 100 - errors * 28 - warns * 12);

  return {
    tokens,
    healthScore,
    diagnostics,
    stats: { groupCount, phraseCount, wildcardCount, operatorCount },
    visualTree,
    scopusQuery,
    wosQuery,
    openAlexQuery,
  };
}

/* ==========================================================================
 * 2. PRECISION@10 & NOISE KEYWORD EXTRACTOR
 * ========================================================================== */

const EN_STOPWORDS = new Set([
  "the", "and", "for", "with", "from", "that", "this", "into", "their", "among",
  "using", "based", "study", "analysis", "research", "effect", "effects", "impact",
  "role", "model", "data", "results", "paper", "review", "between", "through",
  "across", "during", "under", "about", "which", "these", "those", "have", "been",
  "were", "also", "more", "than", "such", "does", "evidence", "empirical", "new",
]);

export interface RelevanceFeedbackAnalysis {
  judgedCount: number;
  relevantCount: number;
  noiseCount: number;
  precisionPct: number;
  suggestedNoiseTerms: string[];
  suggestedNotClause: string;
}

export function analyzeRelevanceFeedback(
  works: { id: string; title: string; abstractSnippet: string }[],
  verdicts: Record<string, "relevant" | "noise">
): RelevanceFeedbackAnalysis {
  let relevantCount = 0;
  let noiseCount = 0;
  const noiseFreq = new Map<string, number>();
  const relFreq = new Map<string, number>();

  for (const w of works) {
    const v = verdicts[w.id];
    if (!v) continue;
    const words = `${w.title} ${w.abstractSnippet}`
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 4 && !EN_STOPWORDS.has(t));

    const unique = new Set(words);
    if (v === "relevant") {
      relevantCount++;
      unique.forEach((t) => relFreq.set(t, (relFreq.get(t) || 0) + 1));
    } else {
      noiseCount++;
      unique.forEach((t) => noiseFreq.set(t, (noiseFreq.get(t) || 0) + 1));
    }
  }

  const judgedCount = relevantCount + noiseCount;
  const precisionPct =
    judgedCount === 0 ? 0 : Math.round((relevantCount / judgedCount) * 100);

  const suggestedNoiseTerms = Array.from(noiseFreq.entries())
    .map(([term, nCount]) => ({
      term,
      score: nCount * 2 - (relFreq.get(term) || 0) * 3,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.term);

  const suggestedNotClause =
    suggestedNoiseTerms.length > 0
      ? `AND NOT (${suggestedNoiseTerms.map((t) => `"${t}"`).join(" OR ")})`
      : "";

  return {
    judgedCount,
    relevantCount,
    noiseCount,
    precisionPct,
    suggestedNoiseTerms,
    suggestedNotClause,
  };
}

/* ==========================================================================
 * 3. BILINGUAL PCC AUTO-EXTRACTOR & CLARITY SCORER
 * ========================================================================== */

export interface PccExtractionResult {
  matchedPopulation: TermEntry | null;
  matchedConcept: TermEntry | null;
  matchedContext: TermEntry | null;
  clarityScore: number;
  diagnosticsVi: string[];
  diagnosticsEn: string[];
  suggestedQuestionsVi: string[];
  suggestedQuestionsEn: string[];
}

function bestMatchEntry(normInput: string, list: TermEntry[]): TermEntry | null {
  let best: TermEntry | null = null;
  let bestScore = 0;

  for (const entry of list) {
    let score = 0;
    const candidates = [
      entry.vi,
      entry.en,
      ...(entry.synonyms || []),
      ...entry.terms.map((t) => t.term.replace(/["*]/g, "")),
    ];

    for (const c of candidates) {
      const normC = removeVietnameseTones(c).toLowerCase().trim();
      if (normC.length < 3) continue;
      if (normInput.includes(normC)) {
        score += normC.length >= 8 ? 10 : 6;
      } else {
        const parts = normC.split(/\s+/).filter((p) => p.length >= 4);
        const hits = parts.filter((p) => normInput.includes(p)).length;
        if (parts.length > 0 && hits / parts.length >= 0.6) {
          score += hits * 3;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 5 ? best : null;
}

export function extractPccFromText(rawText: string): PccExtractionResult {
  const norm = removeVietnameseTones(rawText).toLowerCase().trim();
  const matchedPopulation = bestMatchEntry(norm, MKT_POPULATIONS);
  const matchedConcept = bestMatchEntry(norm, MKT_CONCEPTS);
  const matchedContext = bestMatchEntry(norm, MKT_CONTEXTS);

  let score = 25;
  const diagnosticsVi: string[] = [];
  const diagnosticsEn: string[] = [];

  if (matchedPopulation) {
    score += 25;
  } else {
    diagnosticsVi.push("Chưa rõ Đối tượng (Population) — nên chỉ rõ nhóm người tiêu dùng/doanh nghiệp cụ thể (VD: Gen Z, SMEs, người xem livestream).");
    diagnosticsEn.push("Population unclear — specify a concrete target group (e.g., Gen Z shoppers, SMEs, livestream viewers).");
  }

  if (matchedConcept) {
    score += 25;
  } else {
    diagnosticsVi.push("Chưa rõ Khái niệm trọng tâm (Concept) — cần nêu rõ hiện tượng/biến cốt lõi (VD: mua sắm bốc đồng, greenwashing, cá nhân hóa AI).");
    diagnosticsEn.push("Core Concept unclear — name a sharp focal phenomenon (e.g., impulse buying, greenwashing, AI personalization).");
  }

  if (matchedContext) {
    score += 20;
  } else {
    diagnosticsVi.push("Chưa rõ Bối cảnh (Context) — thêm nền tảng, kênh hoặc ngành cụ thể (VD: TikTok Shop, thương mại điện tử, ngân hàng số).");
    diagnosticsEn.push("Context unclear — add a channel, platform, or industry boundary (e.g., live commerce, digital banking).");
  }

  if (rawText.trim().split(/\s+/).length >= 8) {
    score += 5;
  } else {
    diagnosticsVi.push("Câu mô tả còn quá ngắn — mở rộng thêm bối cảnh thời gian hoặc phạm vi địa lý.");
    diagnosticsEn.push("Description is brief — consider adding a time window or geographic boundary.");
  }

  const pVi = matchedPopulation?.vi || "người tiêu dùng mục tiêu";
  const cVi = matchedConcept?.vi || "khái niệm nghiên cứu trọng tâm";
  const ctxVi = matchedContext?.vi || "bối cảnh thị trường số";

  const pEn = matchedPopulation?.en || "target consumers";
  const cEn = matchedConcept?.en || "the focal marketing concept";
  const ctxEn = matchedContext?.en || "digital commerce contexts";

  return {
    matchedPopulation,
    matchedConcept,
    matchedContext,
    clarityScore: Math.min(100, score),
    diagnosticsVi,
    diagnosticsEn,
    suggestedQuestionsVi: [
      `Các nghiên cứu hiện có khám phá ${cVi} ở ${pVi} trong ${ctxVi} thông qua những lý thuyết và phương pháp nào?`,
      `Những yếu tố tiền đề và cơ chế trung gian nào định hình ${cVi} của ${pVi} trong ${ctxVi}?`,
      `Cấu trúc tri thức và xu hướng phát triển nghiên cứu về ${cVi} trong ${ctxVi} giai đoạn 2015–2026 thay đổi ra sao?`,
    ],
    suggestedQuestionsEn: [
      `How has prior research conceptualized and measured ${cEn} among ${pEn} in ${ctxEn}?`,
      `What antecedents, mediators, and boundary conditions shape ${cEn} among ${pEn} within ${ctxEn}?`,
      `How has the intellectual structure of ${cEn} research in ${ctxEn} evolved from 2015 to 2026?`,
    ],
  };
}

/* ==========================================================================
 * 4. CLIENT-SIDE SCOPUS/WOS PARSER, DEDUPLICATION, THESAURUS & PRISMA ENGINE
 * ========================================================================== */

export interface ParsedBibRecord {
  id: string;
  sourceFile: string;
  title: string;
  authors: string;
  year: string;
  journal: string;
  doi: string;
  abstract: string;
  keywords: string;
  references: string;
  citedBy: string;
}

export interface DuplicatePair {
  kept: ParsedBibRecord;
  removed: ParsedBibRecord;
  reason: "exact-doi" | "fuzzy-title";
  similarity: number;
}

export interface ThesaurusPair {
  label: string;
  replaceBy: string;
  reason: string;
}

export interface DeduplicationAuditResult {
  identifiedTotal: number;
  sourceBreakdown: { source: string; count: number }[];
  duplicatesRemoved: number;
  uniqueRecords: ParsedBibRecord[];
  duplicatePairs: DuplicatePair[];
  completeness: {
    doiPct: number;
    abstractPct: number;
    keywordsPct: number;
    referencesPct: number;
    yearPct: number;
  };
  thesaurusPairs: ThesaurusPair[];
}

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\n") {
        row.push(field.trim());
        if (row.some((c) => c !== "")) rows.push(row);
        row = [];
        field = "";
      } else if (ch !== "\r") {
        field += ch;
      }
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    if (row.some((c) => c !== "")) rows.push(row);
  }
  return rows;
}

export function parseBibOrCsvFile(
  filename: string,
  content: string
): ParsedBibRecord[] {
  const lower = filename.toLowerCase();
  const records: ParsedBibRecord[] = [];

  if (lower.endsWith(".bib")) {
    const entries = content.split(/@\w+\s*\{/).slice(1);
    entries.forEach((entry, idx) => {
      const getField = (name: string) => {
        const m = entry.match(
          new RegExp(`\\b${name}\\s*=\\s*[{\\"]([\\s\\S]*?)[}\\"]\\s*[,}]`, "i")
        );
        return m ? m[1].replace(/\s+/g, " ").trim() : "";
      };
      const title = getField("title");
      if (!title) return;
      records.push({
        id: `${filename}-${idx}`,
        sourceFile: filename,
        title,
        authors: getField("author"),
        year: getField("year"),
        journal: getField("journal") || getField("booktitle"),
        doi: getField("doi"),
        abstract: getField("abstract"),
        keywords: getField("keywords") || getField("author_keywords"),
        references: getField("references"),
        citedBy: getField("cited_by") || "",
      });
    });
    return records;
  }

  if (lower.endsWith(".ris")) {
    const blocks = content.split(/\nER\s*-\s*/);
    blocks.forEach((block, idx) => {
      const lines = block.split(/\r?\n/);
      const getTag = (tags: string[]) =>
        lines
          .filter((l) => tags.some((t) => l.startsWith(`${t}  - `)))
          .map((l) => l.slice(6).trim())
          .join("; ");
      const title = getTag(["TI", "T1"]);
      if (!title) return;
      records.push({
        id: `${filename}-${idx}`,
        sourceFile: filename,
        title,
        authors: getTag(["AU", "A1"]),
        year: getTag(["PY", "Y1"]).slice(0, 4),
        journal: getTag(["JO", "JF", "T2"]),
        doi: getTag(["DO"]),
        abstract: getTag(["AB", "N2"]),
        keywords: getTag(["KW"]),
        references: "",
        citedBy: "",
      });
    });
    return records;
  }

  // Default CSV (Scopus / WoS)
  const rows = parseCsvRows(content);
  if (rows.length < 2) return [];
  const header = rows[0].map((h) => h.replace(/^\uFEFF/, "").toLowerCase().trim());

  const findCol = (names: string[]) =>
    header.findIndex((h) => names.some((n) => h === n || h.includes(n)));

  const iTitle = findCol(["title", "ti", "article title"]);
  const iAuthors = findCol(["authors", "au", "author"]);
  const iYear = findCol(["year", "py", "publication year"]);
  const iJournal = findCol(["source title", "so", "journal"]);
  const iDoi = findCol(["doi", "di"]);
  const iAbs = findCol(["abstract", "ab"]);
  const iKw = findCol(["author keywords", "de", "keywords"]);
  const iRef = findCol(["references", "cr", "cited references"]);
  const iCite = findCol(["cited by", "tc", "times cited"]);

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    const title = iTitle >= 0 ? cols[iTitle] || "" : "";
    if (!title) continue;
    records.push({
      id: `${filename}-${r}`,
      sourceFile: filename,
      title,
      authors: iAuthors >= 0 ? cols[iAuthors] || "" : "",
      year: iYear >= 0 ? cols[iYear] || "" : "",
      journal: iJournal >= 0 ? cols[iJournal] || "" : "",
      doi: iDoi >= 0 ? cols[iDoi] || "" : "",
      abstract: iAbs >= 0 ? cols[iAbs] || "" : "",
      keywords: iKw >= 0 ? cols[iKw] || "" : "",
      references: iRef >= 0 ? cols[iRef] || "" : "",
      citedBy: iCite >= 0 ? cols[iCite] || "" : "",
    });
  }

  return records;
}

function normalizeDoi(doi: string): string {
  return doi
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, "")
    .trim();
}

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function diceSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const bigramsA = new Map<string, number>();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    bigramsA.set(bg, (bigramsA.get(bg) || 0) + 1);
  }
  let matches = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = bigramsA.get(bg) || 0;
    if (count > 0) {
      bigramsA.set(bg, count - 1);
      matches++;
    }
  }
  return (2 * matches) / (a.length - 1 + (b.length - 1));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      dp[j] =
        a[i - 1] === b[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = temp;
    }
  }
  return dp[n];
}

function richnessScore(r: ParsedBibRecord): number {
  return (
    (r.doi ? 3 : 0) +
    (r.abstract ? 3 : 0) +
    (r.keywords ? 2 : 0) +
    (r.references ? 2 : 0) +
    (r.journal ? 1 : 0)
  );
}

export function deduplicateAndAuditRecords(
  records: ParsedBibRecord[]
): DeduplicationAuditResult {
  const sourceCounts = new Map<string, number>();
  records.forEach((r) =>
    sourceCounts.set(r.sourceFile, (sourceCounts.get(r.sourceFile) || 0) + 1)
  );

  const uniqueRecords: ParsedBibRecord[] = [];
  const duplicatePairs: DuplicatePair[] = [];
  const doiIndex = new Map<string, number>();
  const normTitles: string[] = [];

  for (const rec of records) {
    const nDoi = normalizeDoi(rec.doi);
    const nTitle = normalizeTitle(rec.title);

    // Tier 1: Exact DOI
    if (nDoi && doiIndex.has(nDoi)) {
      const existingIdx = doiIndex.get(nDoi)!;
      const existing = uniqueRecords[existingIdx];
      if (richnessScore(rec) > richnessScore(existing)) {
        duplicatePairs.push({
          kept: rec,
          removed: existing,
          reason: "exact-doi",
          similarity: 1,
        });
        uniqueRecords[existingIdx] = rec;
        normTitles[existingIdx] = nTitle;
      } else {
        duplicatePairs.push({
          kept: existing,
          removed: rec,
          reason: "exact-doi",
          similarity: 1,
        });
      }
      continue;
    }

    // Tier 2: Fuzzy Title Dice Similarity >= 0.90
    let fuzzyIdx = -1;
    let bestSim = 0;
    for (let i = 0; i < normTitles.length; i++) {
      const sim = diceSimilarity(nTitle, normTitles[i]);
      if (sim >= 0.9 && sim > bestSim) {
        const y1 = Number(rec.year);
        const y2 = Number(uniqueRecords[i].year);
        if (!y1 || !y2 || Math.abs(y1 - y2) <= 1) {
          bestSim = sim;
          fuzzyIdx = i;
        }
      }
    }

    if (fuzzyIdx >= 0) {
      const existing = uniqueRecords[fuzzyIdx];
      if (richnessScore(rec) > richnessScore(existing)) {
        duplicatePairs.push({
          kept: rec,
          removed: existing,
          reason: "fuzzy-title",
          similarity: bestSim,
        });
        uniqueRecords[fuzzyIdx] = rec;
        normTitles[fuzzyIdx] = nTitle;
        if (nDoi) doiIndex.set(nDoi, fuzzyIdx);
      } else {
        duplicatePairs.push({
          kept: existing,
          removed: rec,
          reason: "fuzzy-title",
          similarity: bestSim,
        });
      }
      continue;
    }

    const newIdx = uniqueRecords.length;
    uniqueRecords.push(rec);
    normTitles.push(nTitle);
    if (nDoi) doiIndex.set(nDoi, newIdx);
  }

  // Metadata Completeness
  const totalU = uniqueRecords.length || 1;
  const pct = (fn: (r: ParsedBibRecord) => boolean) =>
    Math.round((uniqueRecords.filter(fn).length / totalU) * 100);

  // VOSviewer Thesaurus Auto-Clustering
  const kwFreq = new Map<string, number>();
  for (const r of uniqueRecords) {
    r.keywords
      .split(/[;,]/)
      .map((k) => k.trim().toLowerCase())
      .filter((k) => k.length >= 3)
      .forEach((k) => kwFreq.set(k, (kwFreq.get(k) || 0) + 1));
  }

  const sortedKws = Array.from(kwFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);

  const thesaurusPairs: ThesaurusPair[] = [];
  const used = new Set<string>();

  for (let i = 0; i < sortedKws.length; i++) {
    const canonical = sortedKws[i];
    if (used.has(canonical)) continue;
    const canonClean = canonical.replace(/[-\s]/g, "");

    for (let j = i + 1; j < sortedKws.length; j++) {
      const variant = sortedKws[j];
      if (used.has(variant)) continue;
      const varClean = variant.replace(/[-\s]/g, "");

      if (canonClean === varClean) {
        thesaurusPairs.push({
          label: variant,
          replaceBy: canonical,
          reason: "Hyphen / spacing variant",
        });
        used.add(variant);
      } else if (
        canonical.length >= 6 &&
        variant.length >= 6 &&
        levenshtein(canonical, variant) <= 2 &&
        (variant === `${canonical}s` ||
          canonical === `${variant}s` ||
          variant === `${canonical}es` ||
          Math.abs(canonical.length - variant.length) <= 1)
      ) {
        thesaurusPairs.push({
          label: variant,
          replaceBy: canonical,
          reason: "Plural / spelling variant",
        });
        used.add(variant);
      }
    }
  }

  return {
    identifiedTotal: records.length,
    sourceBreakdown: Array.from(sourceCounts.entries()).map(([source, count]) => ({
      source,
      count,
    })),
    duplicatesRemoved: duplicatePairs.length,
    uniqueRecords,
    duplicatePairs,
    completeness: {
      doiPct: pct((r) => Boolean(r.doi)),
      abstractPct: pct((r) => r.abstract.length > 20),
      keywordsPct: pct((r) => Boolean(r.keywords)),
      referencesPct: pct((r) => Boolean(r.references)),
      yearPct: pct((r) => Boolean(r.year)),
    },
    thesaurusPairs: thesaurusPairs.slice(0, 30),
  };
}

export function buildCleanCsv(records: ParsedBibRecord[]): string {
  const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
  const header = [
    "Authors",
    "Title",
    "Year",
    "Source title",
    "DOI",
    "Author Keywords",
    "Abstract",
    "Cited by",
    "Source File",
  ].join(",");
  const rows = records.map((r) =>
    [
      esc(r.authors),
      esc(r.title),
      esc(r.year),
      esc(r.journal),
      esc(r.doi),
      esc(r.keywords),
      esc(r.abstract),
      esc(r.citedBy),
      esc(r.sourceFile),
    ].join(",")
  );
  return "\uFEFF" + [header, ...rows].join("\n");
}

export function buildVosviewerThesaurusTxt(pairs: ThesaurusPair[]): string {
  return [
    "label\treplace by",
    ...pairs.map((p) => `${p.label}\t${p.replaceBy}`),
  ].join("\n");
}

/* ==========================================================================
 * 5. CLIENT-SIDE ACTIVE-LEARNING SCREENING ENGINE (TF-IDF + COSINE)
 * ========================================================================== */

export interface ScreeningDoc {
  id: string;
  title: string;
  year: string;
  journal: string;
  abstract: string;
  keywords: string;
  doi?: string;
}

export interface ScreeningRankResult {
  rankedUndecided: (ScreeningDoc & { relevanceScore: number })[];
  includedCount: number;
  excludedCount: number;
  undecidedCount: number;
  consecutiveExcludes: number;
  recallCurve: { screened: number; included: number }[];
}

function docTokens(d: ScreeningDoc): string[] {
  return `${d.title} ${d.title} ${d.keywords} ${d.abstract}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !EN_STOPWORDS.has(w));
}

export function rankScreeningPool(
  docs: ScreeningDoc[],
  decisions: Record<string, "include" | "exclude">,
  decisionOrder: string[]
): ScreeningRankResult {
  const N = docs.length || 1;
  const df = new Map<string, number>();
  const tokenLists = new Map<string, string[]>();

  for (const d of docs) {
    const toks = docTokens(d);
    tokenLists.set(d.id, toks);
    const uniq = new Set(toks);
    uniq.forEach((t) => df.set(t, (df.get(t) || 0) + 1));
  }

  // Build normalized TF-IDF vectors
  const vectors = new Map<string, Map<string, number>>();
  for (const d of docs) {
    const toks = tokenLists.get(d.id) || [];
    const tf = new Map<string, number>();
    toks.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));

    const vec = new Map<string, number>();
    let normSq = 0;
    tf.forEach((count, term) => {
      const idf = Math.log((N + 1) / ((df.get(term) || 1) + 1)) + 1;
      const w = (count / Math.max(1, toks.length)) * idf;
      vec.set(term, w);
      normSq += w * w;
    });

    const norm = Math.sqrt(normSq) || 1;
    vec.forEach((val, term) => vec.set(term, val / norm));
    vectors.set(d.id, vec);
  }

  // Build preference centroid: +1.0 * mean(included) - 0.45 * mean(excluded)
  const incIds = docs.filter((d) => decisions[d.id] === "include").map((d) => d.id);
  const excIds = docs.filter((d) => decisions[d.id] === "exclude").map((d) => d.id);
  const centroid = new Map<string, number>();

  for (const id of incIds) {
    vectors.get(id)?.forEach((w, term) => {
      centroid.set(term, (centroid.get(term) || 0) + w / Math.max(1, incIds.length));
    });
  }
  for (const id of excIds) {
    vectors.get(id)?.forEach((w, term) => {
      centroid.set(
        term,
        (centroid.get(term) || 0) - (0.45 * w) / Math.max(1, excIds.length)
      );
    });
  }

  let cNormSq = 0;
  centroid.forEach((v) => {
    cNormSq += v * v;
  });
  const cNorm = Math.sqrt(cNormSq) || 1;

  const undecided = docs.filter((d) => !decisions[d.id]);
  const rankedUndecided = undecided
    .map((d) => {
      if (incIds.length === 0 && excIds.length === 0) {
        return { ...d, relevanceScore: 50 };
      }
      let dot = 0;
      vectors.get(d.id)?.forEach((w, term) => {
        const cw = centroid.get(term);
        if (cw) dot += w * (cw / cNorm);
      });
      // Map cosine [-0.5, 0.8] -> [5, 99]
      const pct = Math.round(Math.max(5, Math.min(99, 50 + dot * 85)));
      return { ...d, relevanceScore: pct };
    })
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  // Recall curve + consecutive excludes
  const recallCurve: { screened: number; included: number }[] = [];
  let cumInc = 0;
  let consecutiveExcludes = 0;
  decisionOrder.forEach((id, i) => {
    const dec = decisions[id];
    if (dec === "include") {
      cumInc++;
      consecutiveExcludes = 0;
    } else if (dec === "exclude") {
      consecutiveExcludes++;
    }
    recallCurve.push({ screened: i + 1, included: cumInc });
  });

  return {
    rankedUndecided,
    includedCount: incIds.length,
    excludedCount: excIds.length,
    undecidedCount: undecided.length,
    consecutiveExcludes,
    recallCurve,
  };
}

/* ==========================================================================
 * 6. REALISTIC BUILT-IN DEMO DATASETS (1-CLICK TRY WITHOUT UPLOADING)
 * ========================================================================== */

// Invented records for practice. 10.5555 is the DOI prefix reserved for examples, so none of these
// can point to a real article.
export const SAMPLE_SCOPUS_WOS_RECORDS: ParsedBibRecord[] = [
  {
    id: "s1",
    sourceFile: "scopus_export.csv",
    title: "Live-streaming commerce and impulse buying: The role of parasocial interaction and scarcity cues",
    authors: "Author, A. B.; Sample, C. D.; Example, E. F.",
    year: "2022",
    journal: "Journal of Business Research (demo)",
    doi: "10.5555/demo.2022.001",
    abstract: "This study investigates how parasocial relationships and time scarcity during live-streaming commerce trigger affective urgency and impulse buying among Gen Z shoppers.",
    keywords: "live-streaming commerce; impulse buying; parasocial interaction; e-commerce",
    references: "Henseler et al. 2015; Hair et al. 2022",
    citedBy: "184",
  },
  {
    id: "w1",
    sourceFile: "wos_export.csv",
    title: "Live-streaming commerce and impulse buying: The role of parasocial interaction and scarcity cues",
    authors: "Author, AB; Sample, CD; Example, EF",
    year: "2022",
    journal: "JOURNAL OF BUSINESS RESEARCH (DEMO)",
    doi: "https://doi.org/10.5555/demo.2022.001",
    abstract: "",
    keywords: "live streaming commerce; impulse buying; ecommerce",
    references: "",
    citedBy: "179",
  },
  {
    id: "s2",
    sourceFile: "scopus_export.csv",
    title: "How AI personalization shapes brand trust and repurchase intention in mobile shopping apps",
    authors: "Chen, L.; Wang, M.; Nguyen, T.",
    year: "2024",
    journal: "Journal of Retailing and Consumer Services (demo)",
    doi: "10.5555/demo.2024.002",
    abstract: "Using PLS-SEM and fsQCA on 412 mobile shoppers, we examine how perceived AI personalization enhances utilitarian value and brand trust while privacy concerns moderate loyalty.",
    keywords: "AI personalization; brand trust; mobile shopping; e-commerce",
    references: "Hair et al. 2022; Pappas & Woodside 2021",
    citedBy: "62",
  },
  {
    id: "w2",
    sourceFile: "wos_export.csv",
    title: "How AI personalization shapes brand trust and repurchase intention in mobile shopping apps!",
    authors: "Chen, L; Wang, M; Nguyen, T",
    year: "2024",
    journal: "Journal of Retailing and Consumer Services (demo)",
    doi: "",
    abstract: "Using PLS-SEM and fsQCA on 412 mobile shoppers, we examine how perceived AI personalization enhances utilitarian value and brand trust.",
    keywords: "ai personalization; brand trust; ecommerce",
    references: "",
    citedBy: "60",
  },
  {
    id: "s3",
    sourceFile: "scopus_export.csv",
    title: "Greenwashing skepticism and Gen Z eco-brand avoidance on social media",
    authors: "Tran, H. M.; Le, Q. A.",
    year: "2025",
    journal: "Journal of Cleaner Production (demo)",
    doi: "10.5555/demo.2025.003",
    abstract: "Examines how perceived greenwashing on TikTok triggers consumer skepticism, negative electronic word-of-mouth, and brand avoidance among Gen Z consumers.",
    keywords: "greenwashing; social media; gen z consumers; brand avoidance",
    references: "Delmas & Burbano 2011",
    citedBy: "29",
  },
  {
    id: "s4",
    sourceFile: "scopus_export.csv",
    title: "Influencer authenticity and parasocial bonding in live commerce platforms",
    authors: "Park, J.; Kim, S.",
    year: "2023",
    journal: "Computers in Human Behavior (demo)",
    doi: "10.5555/demo.2023.004",
    abstract: "Explores how influencer authenticity strengthens parasocial bonding and impulsive purchase intentions during interactive live-streaming sessions.",
    keywords: "influencer marketing; parasocial interaction; live-streaming commerce; social-media",
    references: "Horton & Wohl 1956",
    citedBy: "95",
  },
  {
    id: "w3",
    sourceFile: "wos_export.csv",
    title: "Supply chain carbon accounting in heavy steel manufacturing plants",
    authors: "Miller, R.; Schmidt, K.",
    year: "2023",
    journal: "Resources Conservation and Recycling (demo)",
    doi: "10.5555/demo.2023.005",
    abstract: "Evaluates thermodynamic efficiency and scope-1 carbon emissions in European blast-furnace steel production facilities.",
    keywords: "steel manufacturing; carbon accounting; industrial engineering",
    references: "IPCC 2021",
    citedBy: "41",
  },
  {
    id: "w4",
    sourceFile: "wos_export.csv",
    title: "Algorithmic pricing and consumer fairness perceptions in online travel booking",
    authors: "Garcia, M.; Patel, R.",
    year: "2024",
    journal: "Tourism Management (demo)",
    doi: "10.5555/demo.2024.006",
    abstract: "Tests how dynamic algorithmic pricing transparency affects perceived price fairness and booking abandonment in hospitality platforms.",
    keywords: "algorithmic pricing; price fairness; online booking; consumer behavior",
    references: "Kahneman et al. 1986",
    citedBy: "38",
  },
  {
    id: "s5",
    sourceFile: "scopus_export.csv",
    title: "Urge to buy impulsively in TikTok live commerce: A stimulus-organism-response perspective",
    authors: "Zhang, Y.; Liu, X.",
    year: "2024",
    journal: "Electronic Commerce Research and Applications (demo)",
    doi: "10.5555/demo.2024.007",
    abstract: "Applies the S-O-R model to show how host interactivity, bullet-screen comments, and flash discounts drive urge to buy impulsively on TikTok Shop.",
    keywords: "live-streaming commerce; impulse buying; tiktok shop; consumers",
    references: "Mehrabian & Russell 1974",
    citedBy: "77",
  },
  {
    id: "w5",
    sourceFile: "wos_export.csv",
    title: "Clinical telemetry streaming protocols for remote ICU cardiac monitoring",
    authors: "Adams, B.; Gomez, D.",
    year: "2023",
    journal: "IEEE Journal of Biomedical Informatics (demo)",
    doi: "10.5555/demo.2023.008",
    abstract: "Proposes a low-latency packet streaming architecture for continuous hospital ECG telemetry.",
    keywords: "live streaming; cardiac telemetry; clinical protocols",
    references: "",
    citedBy: "19",
  },
];

/* ==========================================================================
 * 7. PRISMA-S PROTOCOL PACK EXPORTER & PROJECT WORKSPACE TYPES
 * ========================================================================== */

export interface SavedLabProject {
  id: string;
  name: string;
  updatedAt: string;
  pccTopicText: string;
  booleanQuery: string;
  lastLiveHits: number | null;
  prismaIdentified: number;
  prismaDuplicates: number;
  screeningIncluded: number;
  screeningExcluded: number;
}

export function buildPrismaProtocolMarkdown(
  project: SavedLabProject,
  lang: "vi" | "en"
): string {
  const isEn = lang === "en";
  const lint = lintAndTranslateBooleanQuery(project.booleanQuery || "", "scopus");
  const today = new Date().toISOString().slice(0, 10);

  const lines = isEn
    ? [
        "# PRISMA-S Research Search & Screening Protocol Pack",
        `- **Project:** ${project.name}`,
        `- **Date Generated:** ${today}`,
        "- **Platform:** Research Methodology Ecosystem · Marketing Lab",
        "",
        "## 1. Research Topic / PCC Framing",
        project.pccTopicText || "_Not yet specified_",
        "",
        "## 2. Validated Boolean Queries",
        `- **Query Health Score:** ${lint.healthScore}/100`,
        "- **Scopus (TITLE-ABS-KEY):**",
        "```",
        lint.scopusQuery || "(not set)",
        "```",
        "- **Web of Science (TS=):**",
        "```",
        lint.wosQuery || "(not set)",
        "```",
        "",
        "## 3. Live OpenAlex Pilot Check",
        `- **Estimated Total Hits (OpenAlex):** ${
          project.lastLiveHits !== null
            ? project.lastLiveHits.toLocaleString("en-US")
            : "Not run yet"
        }`,
        "",
        "## 4. PRISMA 2020 Deduplication & Screening Summary",
        `- **Records Identified:** ${project.prismaIdentified}`,
        `- **Duplicates Removed:** ${project.prismaDuplicates}`,
        `- **Unique Records for Screening:** ${Math.max(
          0,
          project.prismaIdentified - project.prismaDuplicates
        )}`,
        `- **Active Screening Decisions:** ${project.screeningIncluded} Included / ${project.screeningExcluded} Excluded`,
      ]
    : [
        "# Hồ sơ Quy trình Tìm kiếm & Sàng lọc Chuẩn PRISMA-S",
        `- **Dự án:** ${project.name}`,
        `- **Ngày xuất:** ${today}`,
        "- **Nền tảng:** Hệ sinh thái Phương pháp Nghiên cứu · Marketing Lab",
        "",
        "## 1. Đề tài / Khung PCC",
        project.pccTopicText || "_Chưa nhập đề tài_",
        "",
        "## 2. Chuỗi tìm kiếm Boolean đã kiểm lỗi",
        `- **Điểm sức khỏe chuỗi (Health Score):** ${lint.healthScore}/100`,
        "- **Scopus (TITLE-ABS-KEY):**",
        "```",
        lint.scopusQuery || "(chưa có)",
        "```",
        "- **Web of Science (TS=):**",
        "```",
        lint.wosQuery || "(chưa có)",
        "```",
        "",
        "## 3. Kết quả Chạy thử Bài báo Thật (OpenAlex Pilot)",
        `- **Tổng số bài khớp (OpenAlex):** ${
          project.lastLiveHits !== null
            ? project.lastLiveHits.toLocaleString("vi-VN")
            : "Chưa chạy thử"
        }`,
        "",
        "## 4. Số liệu Khử trùng lặp & Sàng lọc (PRISMA 2020)",
        `- **Tổng bản ghi thu thập (Identification):** ${project.prismaIdentified}`,
        `- **Bản ghi trùng đã loại (Duplicates Removed):** ${project.prismaDuplicates}`,
        `- **Bản ghi duy nhất đưa vào sàng lọc:** ${Math.max(
          0,
          project.prismaIdentified - project.prismaDuplicates
        )}`,
        `- **Kết quả sàng lọc học máy (TF-IDF):** ${project.screeningIncluded} Chọn (Include) / ${project.screeningExcluded} Loại (Exclude)`,
      ];

  return lines.join("\n");
}
