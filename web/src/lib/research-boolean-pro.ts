import { DatabaseSyntax } from "@/lib/marketing-lab-data";
import { BooleanLintResult } from "@/lib/marketing-lab-algorithms";
import { translateBooleanToSixDatabases } from "@/lib/research-lab-algorithms";
import { ResearchDomainId } from "@/lib/research-lab-domains";

/* ==========================================================================
 * 1. 1-CLICK BOOLEAN AUTO-FIXER
 * ========================================================================== */

export interface AutoFixResult {
  fixedQuery: string;
  changesVi: string[];
  changesEn: string[];
  changesZh: string[];
}

export function autoFixBooleanQuery(
  rawQuery: string,
  targetDb: DatabaseSyntax
): AutoFixResult {
  let q = rawQuery.trim();
  const changesVi: string[] = [];
  const changesEn: string[] = [];
  const changesZh: string[] = [];

  if (!q) return { fixedQuery: "", changesVi, changesEn, changesZh };

  // 1. Replace smart/curly quotes from Word/Google Docs
  if (/[“”‘’]/.test(q)) {
    q = q.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    changesVi.push("Đã chuẩn hóa dấu ngoặc kép cong (“...”) sang dấu thẳng (\"...\").");
    changesEn.push('Normalized smart curly quotes (“...”) to straight quotes ("...").');
    changesZh.push('已将弯引号（“...”）规范化为直引号（"..."）。');
  }

  // 2. Uppercase lowercase boolean operators surrounded by whitespace/parens
  const beforeOp = q;
  q = q.replace(/(^|[\s(])(and|or|not)(?=[\s)]|$)/gi, (_, p1, op) => `${p1}${op.toUpperCase()}`);
  if (q !== beforeOp) {
    changesVi.push("Đã viết hoa toàn bộ toán tử AND / OR / NOT.");
    changesEn.push("Uppercased all AND / OR / NOT Boolean operators.");
    changesZh.push("已将全部 AND / OR / NOT 布尔算符转为大写。");
  }

  // 3. Fix cross-DB proximity operators & wrapper
  if (targetDb === "scopus" && (/\bNEAR\/\d+/i.test(q) || /^TS\s*=/i.test(q))) {
    q = q.replace(/\bNEAR\/(\d+)/gi, "W/$1").replace(/^TS\s*=\s*\(/i, "TITLE-ABS-KEY(");
    changesVi.push("Đã chuyển cú pháp WoS (TS=, NEAR/n) sang Scopus (TITLE-ABS-KEY, W/n).");
    changesEn.push("Converted WoS syntax (TS=, NEAR/n) to Scopus (TITLE-ABS-KEY, W/n).");
    changesZh.push("已将 WoS 语法（TS=、NEAR/n）转换为 Scopus（TITLE-ABS-KEY、W/n）。");
  } else if (targetDb === "wos" && (/\bW\/\d+/i.test(q) || /^TITLE-ABS-KEY/i.test(q))) {
    q = q.replace(/\bW\/(\d+)/gi, "NEAR/$1").replace(/^TITLE-ABS-KEY\s*\(/i, "TS=(");
    changesVi.push("Đã chuyển cú pháp Scopus (TITLE-ABS-KEY, W/n) sang WoS (TS=, NEAR/n).");
    changesEn.push("Converted Scopus syntax (TITLE-ABS-KEY, W/n) to WoS (TS=, NEAR/n).");
    changesZh.push("已将 Scopus 语法（TITLE-ABS-KEY、W/n）转换为 WoS（TS=、NEAR/n）。");
  }

  // 4. Close unclosed quote if odd number of double quotes
  const quoteCount = (q.match(/"/g) || []).length;
  if (quoteCount % 2 === 1) {
    q = `${q}"`;
    changesVi.push('Đã tự động đóng dấu ngoặc kép (") bị thiếu.');
    changesEn.push('Closed an unclosed double quotation mark (").');
    changesZh.push('已自动补全缺失的英文双引号（"）。');
  }

  // 5. Balance unmatched parentheses
  let depth = 0;
  let extraClose = 0;
  for (const ch of q) {
    if (ch === "(") depth++;
    else if (ch === ")") {
      if (depth > 0) depth--;
      else extraClose++;
    }
  }
  if (depth > 0) {
    q = `${q}${")".repeat(depth)}`;
    changesVi.push(`Đã bổ sung ${depth} dấu ngoặc đóng ")" còn thiếu.`);
    changesEn.push(`Appended ${depth} missing closing parenthesis ")".`);
    changesZh.push(`已补全 ${depth} 个缺失的右括号 ")"。`);
  }
  if (extraClose > 0) {
    q = `${"(".repeat(extraClose)}${q}`;
    changesVi.push(`Đã bổ sung ${extraClose} dấu ngoặc mở "(" để cân bằng.`);
    changesEn.push(`Prepended ${extraClose} opening parenthesis "(" to balance nesting.`);
    changesZh.push(`已补全 ${extraClose} 个左括号 "(" 以平衡嵌套。`);
  }

  // 6. Collapse duplicate whitespace
  q = q.replace(/\s+/g, " ").trim();

  if (changesVi.length === 0) {
    changesVi.push("Chuỗi Boolean đã sạch lỗi cú pháp cơ bản!");
    changesEn.push("Query is already clean of basic syntax issues!");
    changesZh.push("检索式已符合基础语法规范，无需修复！");
  }

  return { fixedQuery: q, changesVi, changesEn, changesZh };
}

/* ==========================================================================
 * 2. UK / US SPELLING & HYPHENATION VARIANT DETECTOR
 * ========================================================================== */

export interface SpellingVariantSuggestion {
  found: string;
  missingVariant: string;
  category: "uk-us" | "hyphen";
}

const VARIANT_PAIRS: [string, string, "uk-us" | "hyphen"][] = [
  ["behavior", "behaviour", "uk-us"],
  ["behavioral", "behavioural", "uk-us"],
  ["organization", "organisation", "uk-us"],
  ["organizational", "organisational", "uk-us"],
  ["digitalization", "digitalisation", "uk-us"],
  ["personalization", "personalisation", "uk-us"],
  ["globalization", "globalisation", "uk-us"],
  ["internationalization", "internationalisation", "uk-us"],
  ["decarbonization", "decarbonisation", "uk-us"],
  ["optimization", "optimisation", "uk-us"],
  ["standardization", "standardisation", "uk-us"],
  ["modeling", "modelling", "uk-us"],
  ["labeling", "labelling", "uk-us"],
  ["analyze", "analyse", "uk-us"],
  ["analyzing", "analysing", "uk-us"],
  ["labor", "labour", "uk-us"],
  ["center", "centre", "uk-us"],
  ["color", "colour", "uk-us"],
  ["favor", "favour", "uk-us"],
  ["e-commerce", "ecommerce", "hyphen"],
  ["live-streaming", "livestreaming", "hyphen"],
  ["decision-making", "decision making", "hyphen"],
  ["co-creation", "cocreation", "hyphen"],
  ["well-being", "wellbeing", "hyphen"],
  ["omni-channel", "omnichannel", "hyphen"],
  ["micro-influencer", "microinfluencer", "hyphen"],
];

export function detectUkUsAndMorphVariants(query: string): SpellingVariantSuggestion[] {
  const lower = query.toLowerCase();
  const suggestions: SpellingVariantSuggestion[] = [];
  for (const [a, b, category] of VARIANT_PAIRS) {
    const hasA = lower.includes(a);
    const hasB = lower.includes(b);
    if (hasA && !hasB) {
      suggestions.push({ found: a, missingVariant: b, category });
    } else if (hasB && !hasA) {
      suggestions.push({ found: b, missingVariant: a, category });
    }
  }
  return suggestions;
}

/* ==========================================================================
 * 3. PRESS 2015 AUTOMATED PEER-REVIEW SCORECARD
 * ========================================================================== */

export interface Press2015Item {
  id: string;
  pillarVi: string;
  pillarEn: string;
  pillarZh: string;
  status: "pass" | "warn" | "fail";
  noteVi: string;
  noteEn: string;
  noteZh: string;
}

export function evaluatePress2015Checklist(
  query: string,
  lint: BooleanLintResult,
  missingVariantsCount: number,
  yearFrom: number,
  yearTo: number
): { score: number; items: Press2015Item[] } {
  const hasErrors = lint.diagnostics.some((d) => d.severity === "error");
  const hasMixedAndOr = lint.diagnostics.some((d) => d.code === "MIXED_AND_OR");
  const hasCurlyQuotes = /[“”‘’]/.test(query);
  const hasAnd = /\bAND\b/i.test(query);
  const hasOr = /\bOR\b/i.test(query);

  const items: Press2015Item[] = [
    {
      id: "press-1",
      pillarVi: "1. Chuyển dịch Câu hỏi Nghiên cứu",
      pillarEn: "1. Translation of Research Question",
      pillarZh: "1. 研究问题转化",
      status: hasAnd && lint.stats.groupCount >= 2 ? "pass" : query.trim() ? "warn" : "fail",
      noteVi:
        hasAnd && lint.stats.groupCount >= 2
          ? `Đã tách ${lint.stats.groupCount} cụm khái niệm nối bằng AND.`
          : "Nên tách ít nhất 2–3 trụ cột khái niệm (VD: P AND C AND C).",
      noteEn:
        hasAnd && lint.stats.groupCount >= 2
          ? `Structured into ${lint.stats.groupCount} concept blocks joined by AND.`
          : "Split into at least 2–3 conceptual pillars joined by AND.",
      noteZh:
        hasAnd && lint.stats.groupCount >= 2
          ? `已拆分为 ${lint.stats.groupCount} 个由 AND 连接的概念组。`
          : "建议至少拆分为 2–3 个由 AND 连接的核心概念组。",
    },
    {
      id: "press-2",
      pillarVi: "2. Toán tử Boolean & Tiệm cận",
      pillarEn: "2. Boolean & Proximity Operators",
      pillarZh: "2. 布尔与邻近算符",
      status: !hasMixedAndOr && !hasErrors && query.trim() ? "pass" : hasMixedAndOr ? "fail" : "warn",
      noteVi: hasMixedAndOr
        ? "Lỗi nghiêm trọng: trộn AND và OR ở cùng cấp ngoặc."
        : hasErrors
          ? "Còn lỗi ngoặc hoặc cú pháp trong AST Linter."
          : "Cấu trúc ngoặc và thứ tự ưu tiên AND/OR chuẩn xác.",
      noteEn: hasMixedAndOr
        ? "Critical: mixed AND/OR at the same parenthesis level."
        : hasErrors
          ? "Syntax errors detected in AST linter."
          : "Balanced parentheses and valid AND/OR precedence.",
      noteZh: hasMixedAndOr
        ? "严重错误：同一括号层级混用 AND 与 OR。"
        : hasErrors
          ? "AST 检查发现语法或括号错误。"
          : "括号配对平衡，AND/OR 优先级规范。",
    },
    {
      id: "press-3",
      pillarVi: "3. Cụm từ Chuyên ngành (Phrase Search)",
      pillarEn: "3. Phrase & Controlled Terminology",
      pillarZh: "3. 专业短语与受控词",
      status: lint.stats.phraseCount >= 2 ? "pass" : lint.stats.phraseCount === 1 ? "warn" : "fail",
      noteVi:
        lint.stats.phraseCount >= 2
          ? `Sử dụng ${lint.stats.phraseCount} cụm từ trong ngoặc kép để khóa nghĩa học thuật.`
          : 'Đặt các cụm 2–3 từ trong ngoặc kép (VD: "brand trust") để tránh nhiễu.',
      noteEn:
        lint.stats.phraseCount >= 2
          ? `Uses ${lint.stats.phraseCount} quoted exact phrases to preserve construct precision.`
          : 'Wrap multi-word constructs in quotes (e.g., "brand trust") to curb noise.',
      noteZh:
        lint.stats.phraseCount >= 2
          ? `已使用 ${lint.stats.phraseCount} 个双引号精确短语锁定构念含义。`
          : '建议将多词学术构念置于双引号内（如 "brand trust"）。',
    },
    {
      id: "press-4",
      pillarVi: "4. Từ đồng nghĩa & Biến thể Anh–Mỹ",
      pillarEn: "4. Synonyms, Truncation & UK/US Spelling",
      pillarZh: "4. 同义词、截词与英美拼写",
      status:
        hasOr && missingVariantsCount === 0
          ? "pass"
          : missingVariantsCount > 0
            ? "warn"
            : "fail",
      noteVi:
        missingVariantsCount > 0
          ? `Phát hiện ${missingVariantsCount} biến thể Anh–Mỹ / gạch nối bị thiếu (bấm thêm ở bên dưới).`
          : hasOr
            ? "Đã có mở rộng đồng nghĩa OR và không sót biến thể Anh–Mỹ phổ biến."
            : "Chưa thấy nhóm từ đồng nghĩa OR — dễ bỏ sót bài cùng chủ đề.",
      noteEn:
        missingVariantsCount > 0
          ? `${missingVariantsCount} missing UK/US or hyphenation variant(s) detected below.`
          : hasOr
            ? "Includes OR synonyms with no missing common UK/US variants."
            : "No OR synonym expansion detected — risks low recall.",
      noteZh:
        missingVariantsCount > 0
          ? `检测到缺失 ${missingVariantsCount} 个英美拼写/连字符变体（可在下方一键补全）。`
          : hasOr
            ? "已包含 OR 同义扩展且未漏常见英美拼写变体。"
            : "未检测到 OR 同义词扩展，可能降低查全率。",
    },
    {
      id: "press-5",
      pillarVi: "5. Chính tả, Ngoặc thẳng & Cú pháp CSDL",
      pillarEn: "5. Spelling, Straight Quotes & DB Syntax",
      pillarZh: "5. 拼写、直引号与数据库语法",
      status: !hasCurlyQuotes && !hasErrors && query.trim() ? "pass" : "warn",
      noteVi: hasCurlyQuotes
        ? "Phát hiện dấu ngoặc kép cong từ Word — dùng Auto-Fix để sửa ngay."
        : "Không có lỗi ký tự ẩn hoặc ngoặc cong.",
      noteEn: hasCurlyQuotes
        ? "Smart curly quotes detected — click Auto-Fix to normalize."
        : "Clean ASCII quotes and database syntax.",
      noteZh: hasCurlyQuotes
        ? "检测到 Word 弯引号 — 请点击一键修复。"
        : "引号格式与数据库语法规范。",
    },
    {
      id: "press-6",
      pillarVi: "6. Bộ lọc Năm & Tính minh bạch PRISMA-S",
      pillarEn: "6. Date Limits & PRISMA-S Transparency",
      pillarZh: "6. 年份限定与 PRISMA-S 透明性",
      status: yearFrom >= 1990 && yearTo >= yearFrom ? "pass" : "warn",
      noteVi: `Đã khóa khung thời gian ${yearFrom}–${yearTo}, sẵn sàng xuất bảng PRISMA-S 6 CSDL.`,
      noteEn: `Bounded ${yearFrom}–${yearTo} window; ready to export 6-DB PRISMA-S table.`,
      noteZh: `已限定 ${yearFrom}–${yearTo} 年时间窗，可一键导出 6 库 PRISMA-S 表格。`,
    },
  ];

  const points = items.reduce(
    (acc, it) => acc + (it.status === "pass" ? 100 : it.status === "warn" ? 55 : 15),
    0
  );
  return { score: Math.round(points / items.length), items };
}

/* ==========================================================================
 * 4. PRISMA-S 6-DATABASE EXPORT TABLES (MARKDOWN & LATEX)
 * ========================================================================== */

export function buildPrismaSearchTableMarkdown(
  rawQuery: string,
  yearFrom: number,
  yearTo: number,
  openAlexHits: number | null
): string {
  const six = translateBooleanToSixDatabases(rawQuery);
  const today = new Date().toISOString().slice(0, 10);
  const esc = (v: string) => (v || "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
  const rows = [
    ["Scopus", today, `${yearFrom}–${yearTo}`, esc(six.scopus), "Pending"],
    ["Web of Science Core Collection", today, `${yearFrom}–${yearTo}`, esc(six.wos), "Pending"],
    ["PubMed", today, `${yearFrom}–${yearTo}`, esc(six.pubmed), "Pending"],
    ["EBSCO / Business Source Complete", today, `${yearFrom}–${yearTo}`, esc(six.ebsco), "Pending"],
    ["OpenAlex / Dimensions", today, `${yearFrom}–${yearTo}`, esc(six.dimensions), openAlexHits !== null ? String(openAlexHits) : "Pending"],
    ["Google Scholar (≤256 chars)", today, `${yearFrom}–${yearTo}`, esc(six.googleScholar), "Pending"],
  ];

  return [
    "# PRISMA-S Multi-Database Search Strategy Table",
    "",
    "| Database | Date Run | Limits | Exact Search String | Hits (n) |",
    "| :--- | :---: | :---: | :--- | :---: |",
    ...rows.map((r) => `| **${r[0]}** | ${r[1]} | ${r[2]} | \`${r[3]}\` | ${r[4]} |`),
  ].join("\n");
}

export function buildPrismaSearchTableLatex(
  rawQuery: string,
  yearFrom: number,
  yearTo: number
): string {
  const six = translateBooleanToSixDatabases(rawQuery);
  const today = new Date().toISOString().slice(0, 10);
  const esc = (v: string) => (v || "---").replace(/([%&#_$])/g, "\\$1");
  return [
    "\\begin{table}[htbp]",
    "\\centering",
    "\\caption{PRISMA-S Multi-Database Boolean Search Strings}",
    "\\begin{tabular}{p{3cm}cp{8.5cm}}",
    "\\toprule",
    "Database & Date / Limits & Exact Search Query \\\\",
    "\\midrule",
    `Scopus & ${today} (${yearFrom}--${yearTo}) & \\texttt{${esc(six.scopus)}} \\\\`,
    `Web of Science & ${today} (${yearFrom}--${yearTo}) & \\texttt{${esc(six.wos)}} \\\\`,
    `EBSCO / BSC & ${today} (${yearFrom}--${yearTo}) & \\texttt{${esc(six.ebsco)}} \\\\`,
    `OpenAlex & ${today} (${yearFrom}--${yearTo}) & \\texttt{${esc(six.dimensions)}} \\\\`,
    "\\bottomrule",
    "\\end{tabular}",
    "\\end{table}",
  ].join("\n");
}

/* ==========================================================================
 * 5. 7-DOMAIN BOOLEAN PRESET LIBRARY
 * ========================================================================== */

export const DOMAIN_BOOLEAN_PRESETS: Record<
  ResearchDomainId,
  { labelVi: string; labelEn: string; labelZh: string; query: string }
> = {
  marketing: {
    labelVi: "Marketing · Live Commerce & Impulse Buying",
    labelEn: "Marketing · Live Commerce & Impulse Buying",
    labelZh: "市场营销 · 直播电商与冲动购买",
    query:
      'TITLE-ABS-KEY(("live commerce" OR "live-streaming commerce" OR "livestreaming") AND ("impulse buy*" OR "impulsive buying") AND ("consumer*" OR "Gen Z"))',
  },
  finance: {
    labelVi: "Tài chính · ESG Disclosure & Cost of Capital",
    labelEn: "Finance · ESG Disclosure & Cost of Capital",
    labelZh: "金融学 · ESG 信息披露与资本成本",
    query:
      'TITLE-ABS-KEY(("ESG disclosure*" OR "ESG performance" OR "sustainability reporting") AND ("cost of capital" OR "crash risk") AND ("listed firm*" OR "emerging market*"))',
  },
  economics: {
    labelVi: "Kinh tế · Carbon Pricing & Green Innovation",
    labelEn: "Economics · Carbon Pricing & Green Innovation",
    labelZh: "经济学 · 碳定价与绿色技术创新",
    query:
      'TITLE-ABS-KEY(("carbon pric*" OR "carbon tax*" OR "emissions trading") AND ("green innovation" OR "total factor productivity") AND ("manufacturing firm*" OR "industrial enterprise*"))',
  },
  management: {
    labelVi: "Quản trị · Hybrid Work & Psychological Safety",
    labelEn: "Management · Hybrid Work & Psychological Safety",
    labelZh: "管理学 · 混合办公与心理安全感",
    query:
      'TITLE-ABS-KEY(("hybrid work*" OR "remote work*") AND ("psychological safety" OR "transformational leadership") AND ("employee engagement" OR "knowledge worker*"))',
  },
  scm: {
    labelVi: "Chuỗi cung ứng · AI & Supply Chain Resilience",
    labelEn: "Supply Chain · AI & Supply Chain Resilience",
    labelZh: "供应链 · 人工智能与供应链韧性",
    query:
      'TITLE-ABS-KEY(("artificial intelligence" OR "big data analytics") AND ("supply chain resilien*" OR "disruption recovery") AND ("global supply chain*" OR "logistics"))',
  },
  "mis-ai": {
    labelVi: "MIS & AI · Human–GenAI Collaboration & Trust",
    labelEn: "MIS & AI · Human–GenAI Collaboration & Trust",
    labelZh: "信息系统 · 人机协同与生成式 AI 信任",
    query:
      'TITLE-ABS-KEY(("generative AI" OR "large language model*") AND ("human-AI collaboration" OR "algorithmic trust") AND ("decision-making" OR "enterprise"))',
  },
  "social-edu": {
    labelVi: "Giáo dục · Generative AI & Academic Integrity",
    labelEn: "Education · Generative AI & Academic Integrity",
    labelZh: "教育学 · 生成式 AI 与学术诚信",
    query:
      'TITLE-ABS-KEY(("generative AI" OR "ChatGPT") AND ("academic integrity" OR "critical thinking") AND ("higher education" OR "university student*"))',
  },
};
