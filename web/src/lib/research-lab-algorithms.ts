import { ParsedBibRecord, ScreeningDoc } from "@/lib/marketing-lab-algorithms";
import { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * 1. MULTI-DATABASE BOOLEAN TRANSLATOR (6 DATABASES)
 * ========================================================================== */

export interface SixDbTranslations {
  scopus: string;
  wos: string;
  pubmed: string;
  ebsco: string;
  dimensions: string;
  googleScholar: string;
  googleScholarTruncated: boolean;
}

export function translateBooleanToSixDatabases(rawQuery: string): SixDbTranslations {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return {
      scopus: "",
      wos: "",
      pubmed: "",
      ebsco: "",
      dimensions: "",
      googleScholar: "",
      googleScholarTruncated: false,
    };
  }

  const core = trimmed
    .replace(/^TITLE-ABS-KEY\s*\(([\s\S]*)\)$/i, "$1")
    .replace(/^TS\s*=\s*\(([\s\S]*)\)$/i, "$1")
    .trim();

  const scopus = `TITLE-ABS-KEY(${core.replace(/\bNEAR\/(\d+)\b/gi, "W/$1")})`;
  const wos = `TS=(${core.replace(/\bW\/(\d+)\b/gi, "NEAR/$1")})`;

  // PubMed: replace proximity with AND, append [tiab] to quoted phrases/standalone terms
  const pubmedCore = core
    .replace(/\b(?:W|NEAR|PRE)\/\d+\b/gi, "AND")
    .replace(/"([^"]+)"/g, '"$1"[tiab]');
  const pubmed = pubmedCore;

  // EBSCO / Business Source Complete: proximity uses Nn
  const ebsco = core
    .replace(/\b(?:W|NEAR)\/(\d+)\b/gi, "N$1")
    .replace(/\bPRE\/(\d+)\b/gi, "W$1");

  // Dimensions / OpenAlex: clean boolean without proximity
  const dimensions = core.replace(/\b(?:W|NEAR|PRE)\/\d+\b/gi, "AND");

  // Google Scholar: strip wildcards (*), strip proximity, enforce 256-char hard limit
  const gsClean = core
    .replace(/\b(?:W|NEAR|PRE)\/\d+\b/gi, "AND")
    .replace(/\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  let googleScholar = gsClean;
  let googleScholarTruncated = false;
  if (gsClean.length > 256) {
    googleScholarTruncated = true;
    const phrases = gsClean.match(/"[^"]+"/g) || [];
    if (phrases.length > 0) {
      let acc = "";
      for (const p of phrases) {
        const next = acc ? `${acc} ${p}` : p;
        if (next.length <= 252) acc = next;
        else break;
      }
      googleScholar = acc || gsClean.slice(0, 252);
    } else {
      googleScholar = gsClean.slice(0, 252);
    }
  }

  return {
    scopus,
    wos,
    pubmed,
    ebsco,
    dimensions,
    googleScholar,
    googleScholarTruncated,
  };
}

/* ==========================================================================
 * 2. WOS PLAIN TEXT (.TXT / .CIW) PARSER + BIBTEX / RIS EXPORTERS
 * ========================================================================== */

export function parseWosPlainText(rawText: string): ParsedBibRecord[] {
  const blocks = rawText
    .split(/\r?\nER\s*(?:\r?\n|$)/)
    .map((b) => b.trim())
    .filter((b) => /\bTI\s/.test(b) || /\bAU\s/.test(b));

  const out: ParsedBibRecord[] = [];
  blocks.forEach((block, idx) => {
    const fields: Record<string, string[]> = {};
    let currentTag = "";
    for (const line of block.split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9]{2})\s+(.*)$/);
      if (m) {
        currentTag = m[1];
        if (!fields[currentTag]) fields[currentTag] = [];
        fields[currentTag].push(m[2].trim());
      } else if (currentTag && /^\s{2,}/.test(line)) {
        fields[currentTag].push(line.trim());
      }
    }
    const title = (fields["TI"] || []).join(" ").trim();
    if (!title) return;
    out.push({
      id: `wos-txt-${idx + 1}`,
      sourceFile: "wos_export.txt",
      title,
      authors: (fields["AU"] || fields["AF"] || []).join("; "),
      year: (fields["PY"] || [""])[0],
      journal: (fields["SO"] || []).join(" "),
      doi: (fields["DI"] || [""])[0].toLowerCase().trim(),
      abstract: (fields["AB"] || []).join(" "),
      keywords: [...(fields["DE"] || []), ...(fields["ID"] || [])].join("; "),
      references: (fields["CR"] || []).join("; "),
      citedBy: String((fields["TC"] || ["0"])[0] || "0"),
    });
  });
  return out;
}

export function buildCleanBibtex(records: ParsedBibRecord[]): string {
  return records
    .map((r, i) => {
      const firstAuthor = (r.authors.split(/[;,]/)[0] || "Author")
        .replace(/[^a-zA-Z0-9]/g, "")
        .slice(0, 14);
      const citeKey = `${firstAuthor || "Ref"}${r.year || "nd"}_${i + 1}`;
      const esc = (v: string) => (v || "").replace(/[{}]/g, "");
      return [
        `@article{${citeKey},`,
        `  title = {${esc(r.title)}},`,
        `  author = {${esc(r.authors)}},`,
        `  journal = {${esc(r.journal)}},`,
        `  year = {${esc(r.year)}},`,
        r.doi ? `  doi = {${esc(r.doi)}},` : null,
        r.keywords ? `  keywords = {${esc(r.keywords)}},` : null,
        r.abstract ? `  abstract = {${esc(r.abstract)}},` : null,
        `}`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");
}

export function buildCleanRis(records: ParsedBibRecord[]): string {
  return records
    .map((r) => {
      const authors = r.authors
        .split(";")
        .map((a) => a.trim())
        .filter(Boolean)
        .map((a) => `AU  - ${a}`);
      const kws = r.keywords
        .split(/[;,]/)
        .map((k) => k.trim())
        .filter(Boolean)
        .map((k) => `KW  - ${k}`);
      return [
        "TY  - JOUR",
        `TI  - ${r.title}`,
        ...authors,
        r.year ? `PY  - ${r.year}` : null,
        r.journal ? `JO  - ${r.journal}` : null,
        r.doi ? `DO  - ${r.doi}` : null,
        r.abstract ? `AB  - ${r.abstract}` : null,
        ...kws,
        "ER  - ",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");
}

/* ==========================================================================
 * 3. PRISMA 2020 & SPAR-4-SLR DIAGRAM GENERATORS (SVG / MERMAID / TIKZ)
 * ========================================================================== */

export interface PrismaFlowState {
  template: "prisma2020" | "spar4slr";
  dbIdentified: number;
  otherIdentified: number;
  duplicatesRemoved: number;
  automationIneligible: number;
  retractedRemoved: number;
  recordsScreened: number;
  recordsExcludedTitleAbs: number;
  reportsNotRetrieved: number;
  reportsAssessedFullText: number;
  exclusionReasons: { reason: string; count: number }[];
  studiesIncluded: number;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildPrisma2020Svg(
  state: PrismaFlowState,
  lang: SupportedLanguage = "en"
): string {
  const isVi = lang === "vi";
  const isZh = lang === "zh";
  const L = (vi: string, en: string, zh: string) =>
    isVi ? vi : isZh ? zh : en;

  const totalExcludedFt = state.exclusionReasons.reduce((s, r) => s + r.count, 0);
  const reasonsLines = state.exclusionReasons
    .filter((r) => r.count > 0)
    .slice(0, 5)
    .map(
      (r, idx) =>
        `<text x="530" y="${436 + idx * 17}" font-size="11.5" fill="#475569">• ${escapeXml(r.reason)} (n = ${r.count})</text>`
    )
    .join("\n");

  const titleText =
    state.template === "spar4slr"
      ? L(
          "Sơ đồ Quy trình SPAR-4-SLR (Paul et al., 2021)",
          "SPAR-4-SLR Protocol Flow Diagram (Paul et al., 2021)",
          "SPAR-4-SLR 系统综述流程图（Paul et al., 2021）"
        )
      : L(
          "Sơ đồ Quy trình PRISMA 2020 (Page et al., 2021)",
          "PRISMA 2020 Flow Diagram (Page et al., 2021)",
          "PRISMA 2020 系统综述流程图（Page et al., 2021）"
        );

  const stage1 = state.template === "spar4slr" ? "ASSEMBLING" : L("NHẬN DIỆN", "IDENTIFICATION", "文献识别");
  const stage2 = state.template === "spar4slr" ? "ARRANGING" : L("SÀNG LỌC", "SCREENING", "文献筛选");
  const stage3 = state.template === "spar4slr" ? "ASSESSING" : L("TUYỂN CHỌN", "INCLUDED", "最终纳入");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 650" width="880" height="650" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect width="880" height="650" fill="#ffffff"/>
  <rect x="20" y="16" width="840" height="44" rx="10" fill="#0f172a"/>
  <text x="440" y="44" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">${escapeXml(titleText)}</text>

  <!-- Stage Sidebars -->
  <rect x="20" y="80" width="38" height="142" rx="8" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="39" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8" transform="rotate(-90 39 151)">${escapeXml(stage1)}</text>

  <rect x="20" y="242" width="38" height="278" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="39" y="381" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" transform="rotate(-90 39 381)">${escapeXml(stage2)}</text>

  <rect x="20" y="540" width="38" height="86" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="39" y="583" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d" transform="rotate(-90 39 583)">${escapeXml(stage3)}</text>

  <!-- Identification Left Box -->
  <rect x="78" y="80" width="375" height="142" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="96" y="106" font-size="13" font-weight="700" fill="#0f172a">${escapeXml(L("Bản ghi thu thập ban đầu:", "Records identified from:", "初始检索获取记录："))}</text>
  <text x="96" y="132" font-size="12.5" fill="#334155">• ${escapeXml(L("Cơ sở dữ liệu (Scopus, WoS, OpenAlex...)", "Databases (Scopus, WoS, OpenAlex...)", "核心数据库（Scopus/WoS 等）"))}: n = ${state.dbIdentified}</text>
  <text x="96" y="156" font-size="12.5" fill="#334155">• ${escapeXml(L("Nguồn khác (Snowballing, Tài liệu xám)", "Other methods (Snowballing, Grey lit.)", "其他途径（引文追踪、灰色文献）"))}: n = ${state.otherIdentified}</text>
  <text x="96" y="188" font-size="12.5" font-weight="700" fill="#1d4ed8">${escapeXml(L("Tổng nhận diện", "Total identified", "总识别记录"))}: n = ${state.dbIdentified + state.otherIdentified}</text>

  <!-- Identification Right Box (Removed before screening) -->
  <rect x="510" y="80" width="350" height="142" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="528" y="106" font-size="13" font-weight="700" fill="#9a3412">${escapeXml(L("Loại bỏ trước khi sàng lọc:", "Records removed before screening:", "筛选前剔除记录："))}</text>
  <text x="528" y="132" font-size="12.5" fill="#431407">• ${escapeXml(L("Bản ghi trùng lặp (Duplicates)", "Duplicate records removed", "重复文献去重"))}: n = ${state.duplicatesRemoved}</text>
  <text x="528" y="156" font-size="12.5" fill="#431407">• ${escapeXml(L("Tự động loại (Ngoài phạm vi/Loại ấn phẩm)", "Marked ineligible by automation", "自动化规则排除"))}: n = ${state.automationIneligible}</text>
  <text x="528" y="180" font-size="12.5" fill="#b91c1c">• ${escapeXml(L("Bài bị rút khỏi tạp chí (Retracted)", "Retracted papers flagged & removed", "撤稿文献核查剔除"))}: n = ${state.retractedRemoved}</text>

  <line x1="453" y1="150" x2="508" y2="150" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <line x1="265" y1="222" x2="265" y2="242" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>

  <!-- Screening Box 1 -->
  <rect x="78" y="244" width="375" height="96" rx="10" fill="#f8fafc" stroke="#0d9488" stroke-width="1.5"/>
  <text x="96" y="274" font-size="13" font-weight="700" fill="#0f172a">${escapeXml(L("Bản ghi sàng lọc Tiêu đề & Tóm tắt", "Records screened (Title & Abstract)", "标题与摘要筛选记录"))}</text>
  <text x="96" y="304" font-size="14" font-weight="700" fill="#0f766e">n = ${state.recordsScreened}</text>

  <!-- Screening Excluded 1 -->
  <rect x="510" y="244" width="350" height="96" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="528" y="274" font-size="13" font-weight="700" fill="#991b1b">${escapeXml(L("Loại ở vòng Tiêu đề & Tóm tắt", "Records excluded (Title & Abstract)", "标题与摘要阶段排除"))}</text>
  <text x="528" y="304" font-size="14" font-weight="700" fill="#dc2626">n = ${state.recordsExcludedTitleAbs}</text>

  <line x1="453" y1="292" x2="508" y2="292" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <line x1="265" y1="340" x2="265" y2="372" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>

  <!-- Full-text assessed -->
  <rect x="78" y="374" width="375" height="146" rx="10" fill="#f8fafc" stroke="#0d9488" stroke-width="1.5"/>
  <text x="96" y="404" font-size="13" font-weight="700" fill="#0f172a">${escapeXml(L("Bài toàn văn đánh giá đủ điều kiện", "Reports assessed for eligibility (Full-text)", "全文资格评估文献"))}</text>
  <text x="96" y="434" font-size="14" font-weight="700" fill="#0f766e">n = ${state.reportsAssessedFullText}</text>
  <text x="96" y="468" font-size="12" fill="#475569">${escapeXml(L("Không truy cập được toàn văn", "Reports not retrieved", "无法获取全文"))}: n = ${state.reportsNotRetrieved}</text>

  <!-- Full-text excluded with reasons -->
  <rect x="510" y="374" width="350" height="146" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="528" y="400" font-size="13" font-weight="700" fill="#991b1b">${escapeXml(L("Loại ở vòng Toàn văn kèm lý do", "Reports excluded with reasons", "全文排除及具体理由"))} (n = ${totalExcludedFt})</text>
  ${reasonsLines || `<text x="530" y="436" font-size="12" fill="#64748b">—</text>`}

  <line x1="453" y1="446" x2="508" y2="446" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>
  <line x1="265" y1="520" x2="265" y2="540" stroke="#334155" stroke-width="1.5" marker-end="url(#arrow)"/>

  <!-- Included Box -->
  <rect x="78" y="542" width="375" height="84" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="96" y="572" font-size="13.5" font-weight="700" fill="#14532d">${escapeXml(L("Nghiên cứu chính thức đưa vào Tổng quan", "Studies included in final review", "最终纳入系统综述研究"))}</text>
  <text x="96" y="604" font-size="17" font-weight="800" fill="#15803d">n = ${state.studiesIncluded}</text>
</svg>`;
}

export function buildPrisma2020Mermaid(state: PrismaFlowState): string {
  const reasonsStr = state.exclusionReasons
    .filter((r) => r.count > 0)
    .map((r) => `${r.reason}: n=${r.count}`)
    .join("<br/>");
  return [
    "flowchart TD",
    `  A["Identification<br/>Databases: n=${state.dbIdentified}<br/>Other methods: n=${state.otherIdentified}"] --> B["Removed before screening<br/>Duplicates: n=${state.duplicatesRemoved}<br/>Automation: n=${state.automationIneligible}<br/>Retracted: n=${state.retractedRemoved}"]`,
    `  A --> C["Records screened (Title & Abstract)<br/>n=${state.recordsScreened}"]`,
    `  C --> D["Excluded (Title & Abstract)<br/>n=${state.recordsExcludedTitleAbs}"]`,
    `  C --> E["Reports assessed for eligibility<br/>n=${state.reportsAssessedFullText}<br/>(Not retrieved: n=${state.reportsNotRetrieved})"]`,
    `  E --> F["Reports excluded with reasons<br/>${reasonsStr || "None"}"]`,
    `  E --> G["Studies included in review<br/>n=${state.studiesIncluded}"]`,
  ].join("\n");
}

export function buildPrisma2020Tikz(state: PrismaFlowState): string {
  return `% Requires \\usepackage{tikz} and \\usetikzlibrary{positioning,shapes.geometric}
\\begin{tikzpicture}[node distance=1.4cm, box/.style={rectangle, draw, rounded corners, text width=6.5cm, align=left, font=\\small, inner sep=8pt}]
  \\node[box] (id) {\\textbf{Identification}\\\\ Databases: $n = ${state.dbIdentified}$\\\\ Other methods: $n = ${state.otherIdentified}$};
  \\node[box, right=1.5cm of id] (rem) {\\textbf{Removed before screening}\\\\ Duplicates: $n = ${state.duplicatesRemoved}$\\\\ Retracted: $n = ${state.retractedRemoved}$};
  \\node[box, below=of id] (scr) {\\textbf{Records screened}\\\\ $n = ${state.recordsScreened}$};
  \\node[box, right=1.5cm of scr] (exc1) {\\textbf{Records excluded}\\\\ $n = ${state.recordsExcludedTitleAbs}$};
  \\node[box, below=of scr] (ft) {\\textbf{Reports assessed for eligibility}\\\\ $n = ${state.reportsAssessedFullText}$};
  \\node[box, below=of ft, fill=green!8] (inc) {\\textbf{Studies included in review}\\\\ $n = ${state.studiesIncluded}$};
  \\draw[->] (id) -- (rem);
  \\draw[->] (id) -- (scr);
  \\draw[->] (scr) -- (exc1);
  \\draw[->] (scr) -- (ft);
  \\draw[->] (ft) -- (inc);
\\end{tikzpicture}`;
}

/* ==========================================================================
 * 4. DUAL-REVIEWER COHEN'S KAPPA (κ) & CONFLICT RESOLVER
 * ========================================================================== */

export type ScreeningDecisionValue = "include" | "exclude" | "maybe";

export interface KappaAnalysisResult {
  overlapCount: number;
  bothInclude: number;
  bothExclude: number;
  aOnlyInclude: number;
  bOnlyInclude: number;
  observedAgreement: number;
  expectedAgreement: number;
  kappa: number;
  bandVi: string;
  bandEn: string;
  bandZh: string;
  conflicts: {
    id: string;
    title: string;
    reviewerA: ScreeningDecisionValue;
    reviewerB: ScreeningDecisionValue;
  }[];
}

export function computeCohensKappa(
  reviewerA: Record<string, ScreeningDecisionValue>,
  reviewerB: Record<string, ScreeningDecisionValue>,
  docs: ScreeningDoc[]
): KappaAnalysisResult {
  const docMap = new Map(docs.map((d) => [d.id, d]));
  const sharedIds = Object.keys(reviewerA).filter(
    (id) =>
      (reviewerA[id] === "include" || reviewerA[id] === "exclude") &&
      (reviewerB[id] === "include" || reviewerB[id] === "exclude")
  );

  let bothInclude = 0;
  let bothExclude = 0;
  let aOnlyInclude = 0;
  let bOnlyInclude = 0;
  const conflicts: KappaAnalysisResult["conflicts"] = [];

  for (const id of sharedIds) {
    const a = reviewerA[id];
    const b = reviewerB[id];
    if (a === "include" && b === "include") bothInclude++;
    else if (a === "exclude" && b === "exclude") bothExclude++;
    else if (a === "include" && b === "exclude") {
      aOnlyInclude++;
      conflicts.push({ id, title: docMap.get(id)?.title || id, reviewerA: a, reviewerB: b });
    } else if (a === "exclude" && b === "include") {
      bOnlyInclude++;
      conflicts.push({ id, title: docMap.get(id)?.title || id, reviewerA: a, reviewerB: b });
    }
  }

  const n = sharedIds.length;
  if (n === 0) {
    return {
      overlapCount: 0,
      bothInclude: 0,
      bothExclude: 0,
      aOnlyInclude: 0,
      bOnlyInclude: 0,
      observedAgreement: 0,
      expectedAgreement: 0,
      kappa: 0,
      bandVi: "Chưa đủ dữ liệu chồng khớp",
      bandEn: "No overlapping decisions",
      bandZh: "无重叠筛选记录",
      conflicts: [],
    };
  }

  const po = (bothInclude + bothExclude) / n;
  const pYesA = (bothInclude + aOnlyInclude) / n;
  const pYesB = (bothInclude + bOnlyInclude) / n;
  const pNoA = (bothExclude + bOnlyInclude) / n;
  const pNoB = (bothExclude + aOnlyInclude) / n;
  const pe = pYesA * pYesB + pNoA * pNoB;
  const kappa = pe === 1 ? 1 : Number(((po - pe) / (1 - pe)).toFixed(3));

  let bandVi = "Kém (Poor)";
  let bandEn = "Poor / Slight";
  let bandZh = "一致性较差";
  if (kappa >= 0.81) {
    bandVi = "Gần như hoàn hảo (Almost Perfect — Chuẩn Q1)";
    bandEn = "Almost Perfect (Q1 Gold Standard)";
    bandZh = "几乎完全一致（Q1 黄金标准）";
  } else if (kappa >= 0.61) {
    bandVi = "Đáng tin cậy cao (Substantial — Đạt chuẩn SLR)";
    bandEn = "Substantial (Acceptable for Q1 SLR)";
    bandZh = "高度一致（符合系统综述标准）";
  } else if (kappa >= 0.41) {
    bandVi = "Trung bình (Moderate — Cần hiệu chuẩn tiêu chí)";
    bandEn = "Moderate (Recalibrate criteria)";
    bandZh = "中等一致（建议重新校准标准）";
  } else if (kappa >= 0.21) {
    bandVi = "Thấp (Fair — Cần họp thống nhất lại)";
    bandEn = "Fair (Resolve disagreements)";
    bandZh = "一致性偏低（需讨论统一标准）";
  }

  return {
    overlapCount: n,
    bothInclude,
    bothExclude,
    aOnlyInclude,
    bOnlyInclude,
    observedAgreement: Number((po * 100).toFixed(1)),
    expectedAgreement: Number((pe * 100).toFixed(1)),
    kappa,
    bandVi,
    bandEn,
    bandZh,
    conflicts,
  };
}

/* ==========================================================================
 * 5. INSTANT BIBLIOMETRICS ENGINE (PHASE 3)
 * ========================================================================== */

export interface BibliometricsSummary {
  totalPapers: number;
  totalCitations: number;
  avgCitations: number;
  yearSpan: string;
  cagrPercent: number | null;
  annualTrend: { year: number; count: number; citations: number }[];
  bradfordZones: {
    zone: 1 | 2 | 3;
    journals: { journal: string; count: number; citations: number }[];
  }[];
  topAuthors: { author: string; count: number }[];
  topKeywords: { keyword: string; count: number }[];
  coOccurrencePairs: { a: string; b: string; weight: number }[];
  topCited: { title: string; year: string; journal: string; citedBy: number; doi: string }[];
}

export function computeBibliometrics(records: ParsedBibRecord[]): BibliometricsSummary {
  const totalPapers = records.length;
  const totalCitations = records.reduce((s, r) => s + (Number(r.citedBy) || 0), 0);
  const avgCitations = totalPapers > 0 ? Number((totalCitations / totalPapers).toFixed(1)) : 0;

  // Annual trend
  const yearMap = new Map<number, { count: number; citations: number }>();
  for (const r of records) {
    const y = Number(r.year);
    if (Number.isFinite(y) && y >= 1950 && y <= 2030) {
      const prev = yearMap.get(y) || { count: 0, citations: 0 };
      yearMap.set(y, { count: prev.count + 1, citations: prev.citations + (Number(r.citedBy) || 0) });
    }
  }
  const annualTrend = Array.from(yearMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([year, v]) => ({ year, ...v }));

  let yearSpan = "n.d.";
  let cagrPercent: number | null = null;
  if (annualTrend.length >= 2) {
    const first = annualTrend[0];
    const last = annualTrend[annualTrend.length - 1];
    yearSpan = `${first.year}–${last.year}`;
    const span = last.year - first.year;
    if (span > 0 && first.count > 0 && last.count > 0) {
      cagrPercent = Number(((Math.pow(last.count / first.count, 1 / span) - 1) * 100).toFixed(1));
    }
  } else if (annualTrend.length === 1) {
    yearSpan = String(annualTrend[0].year);
  }

  // Bradford's Law (partition journals into 3 roughly equal article-count zones)
  const journalMap = new Map<string, { count: number; citations: number }>();
  for (const r of records) {
    const j = (r.journal || "Unknown Journal").trim();
    const prev = journalMap.get(j) || { count: 0, citations: 0 };
    journalMap.set(j, { count: prev.count + 1, citations: prev.citations + (Number(r.citedBy) || 0) });
  }
  const sortedJournals = Array.from(journalMap.entries())
    .map(([journal, v]) => ({ journal, ...v }))
    .sort((a, b) => b.count - a.count || b.citations - a.citations);

  const third = Math.max(1, totalPapers / 3);
  const z1: typeof sortedJournals = [];
  const z2: typeof sortedJournals = [];
  const z3: typeof sortedJournals = [];
  let running = 0;
  for (const item of sortedJournals) {
    if (running < third) z1.push(item);
    else if (running < third * 2) z2.push(item);
    else z3.push(item);
    running += item.count;
  }

  // Lotka's Law (top authors)
  const authorMap = new Map<string, number>();
  for (const r of records) {
    const parts = (r.authors || "")
      .split(";")
      .map((a) => a.trim())
      .filter((a) => a.length >= 2);
    for (const a of parts) {
      authorMap.set(a, (authorMap.get(a) || 0) + 1);
    }
  }
  const topAuthors = Array.from(authorMap.entries())
    .map(([author, count]) => ({ author, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  // Keywords & Co-occurrence
  const kwMap = new Map<string, number>();
  const pairMap = new Map<string, number>();
  for (const r of records) {
    const kws = Array.from(
      new Set(
        (r.keywords || "")
          .split(/[;,]/)
          .map((k) => k.trim().toLowerCase())
          .filter((k) => k.length >= 2)
      )
    );
    for (const k of kws) kwMap.set(k, (kwMap.get(k) || 0) + 1);
    for (let i = 0; i < kws.length; i++) {
      for (let j = i + 1; j < kws.length; j++) {
        const [a, b] = kws[i] < kws[j] ? [kws[i], kws[j]] : [kws[j], kws[i]];
        const key = `${a}|||${b}`;
        pairMap.set(key, (pairMap.get(key) || 0) + 1);
      }
    }
  }

  const topKeywords = Array.from(kwMap.entries())
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 18);

  const coOccurrencePairs = Array.from(pairMap.entries())
    .map(([key, weight]) => {
      const [a, b] = key.split("|||");
      return { a, b, weight };
    })
    .sort((x, y) => y.weight - x.weight)
    .slice(0, 12);

  const topCited = [...records]
    .sort((a, b) => (Number(b.citedBy) || 0) - (Number(a.citedBy) || 0))
    .slice(0, 8)
    .map((r) => ({
      title: r.title,
      year: r.year || "n.d.",
      journal: r.journal || "Unknown",
      citedBy: Number(r.citedBy) || 0,
      doi: r.doi || "",
    }));

  return {
    totalPapers,
    totalCitations,
    avgCitations,
    yearSpan,
    cagrPercent,
    annualTrend,
    bradfordZones: [
      { zone: 1, journals: z1 },
      { zone: 2, journals: z2 },
      { zone: 3, journals: z3 },
    ],
    topAuthors,
    topKeywords,
    coOccurrencePairs,
    topCited,
  };
}

export function buildBibliometrixRScript(filename = "clean_deduplicated_records.csv"): string {
  return `# Auto-generated by VNResearch Research Lab (/research-lab/synthesis)
# Requires: install.packages("bibliometrix")
library(bibliometrix)

# 1. Load cleaned dataset exported from Step 03 / Step 04
M <- convert2df(file = "${filename}", dbsource = "scopus", format = "csv")

# 2. Descriptive summary & annual scientific production
results <- biblioAnalysis(M, sep = ";")
summary(object = results, k = 10, pause = FALSE)

# 3. Bradford's Law (Core Journals) & Lotka's Law (Author Productivity)
bradford <- bradford(M)
lotka <- lotka(results)

# 4. Keyword Co-occurrence Network & Thematic Map
NetMatrix <- biblioNetwork(M, analysis = "co-occurrences", network = "author_keywords", sep = ";")
networkPlot(NetMatrix, normalize = "association", n = 30, Title = "Keyword Co-occurrence", type = "fruchterman", size = TRUE)
thematicMap(M, field = "DE", n = 250, minfreq = 3, stemming = FALSE, size = 0.5)

# 5. Optional: Launch interactive Biblioshiny UI
# biblioshiny()
`;
}

/* ==========================================================================
 * 6. EVIDENCE MATRIX (TCCM / ADO / PICO) EXPORTERS
 * ========================================================================== */

export type MatrixSchemaId = "tccm" | "ado" | "pico";

export interface EvidenceMatrixRow {
  id: string;
  study: string;
  year: string;
  col1: string; // Theory | Antecedents | Population
  col2: string; // Context | Decisions | Intervention
  col3: string; // Characteristics | Outcomes | Comparator/Outcome
  col4: string; // Methodology | Findings | Effect Direction
}

export function getMatrixHeaders(schema: MatrixSchemaId): [string, string, string, string] {
  if (schema === "ado") {
    return ["Antecedents", "Decisions", "Outcomes", "Method & Key Findings"];
  }
  if (schema === "pico") {
    return ["Population", "Intervention", "Comparator & Outcome", "Effect Direction & Rigor"];
  }
  return ["Theory", "Context (Country/Sector)", "Characteristics (Variables)", "Methodology & Sample"];
}

export function buildMatrixCsv(schema: MatrixSchemaId, rows: EvidenceMatrixRow[]): string {
  const [h1, h2, h3, h4] = getMatrixHeaders(schema);
  const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
  return (
    "\uFEFF" +
    [
      ["Study", "Year", h1, h2, h3, h4].map(esc).join(","),
      ...rows.map((r) => [r.study, r.year, r.col1, r.col2, r.col3, r.col4].map(esc).join(",")),
    ].join("\n")
  );
}

export function buildMatrixMarkdown(schema: MatrixSchemaId, rows: EvidenceMatrixRow[]): string {
  const [h1, h2, h3, h4] = getMatrixHeaders(schema);
  const clean = (v: string) => (v || "—").replace(/\|/g, "\\|").replace(/\n/g, " ");
  return [
    `| Study | Year | ${h1} | ${h2} | ${h3} | ${h4} |`,
    `| :--- | :---: | :--- | :--- | :--- | :--- |`,
    ...rows.map(
      (r) =>
        `| ${clean(r.study)} | ${clean(r.year)} | ${clean(r.col1)} | ${clean(r.col2)} | ${clean(r.col3)} | ${clean(r.col4)} |`
    ),
  ].join("\n");
}

export function buildMatrixLatex(schema: MatrixSchemaId, rows: EvidenceMatrixRow[]): string {
  const [h1, h2, h3, h4] = getMatrixHeaders(schema);
  const esc = (v: string) => (v || "---").replace(/([%&#_$])/g, "\\$1");
  return [
    "\\begin{table}[htbp]",
    "\\centering",
    `\\caption{Evidence Synthesis Matrix (${schema.toUpperCase()})}`,
    "\\begin{tabular}{p{3cm}cp{2.6cm}p{2.6cm}p{2.8cm}p{2.8cm}}",
    "\\toprule",
    `Study & Year & ${esc(h1)} & ${esc(h2)} & ${esc(h3)} & ${esc(h4)} \\\\`,
    "\\midrule",
    ...rows.map(
      (r) =>
        `${esc(r.study)} & ${esc(r.year)} & ${esc(r.col1)} & ${esc(r.col2)} & ${esc(r.col3)} & ${esc(r.col4)} \\\\`
    ),
    "\\bottomrule",
    "\\end{tabular}",
    "\\end{table}",
  ].join("\n");
}

/* ==========================================================================
 * 7. QUALITY APPRAISAL TRAFFIC-LIGHT SVG (PHASE 3)
 * ========================================================================== */

export type AppraisalRating = "yes" | "cant_tell" | "no";

export interface AppraisalRow {
  id: string;
  study: string;
  ratings: AppraisalRating[];
}

export function buildTrafficLightSvg(
  toolName: string,
  criteriaShort: string[],
  rows: AppraisalRow[]
): string {
  const rowH = 40;
  const colW = 92;
  const scoreColW = 72;
  const leftW = 216;
  const padX = 20;
  const headerTop = 44;
  const headerH = 46;
  const tableTop = headerTop + headerH;
  const width = padX * 2 + leftW + criteriaShort.length * colW + scoreColW;
  const tableH = Math.max(1, rows.length) * rowH;
  const height = tableTop + tableH + 54;

  const colorMap: Record<AppraisalRating, { fill: string; ring: string; symbol: string }> = {
    yes: { fill: "#16a34a", ring: "#dcfce7", symbol: "+" },
    cant_tell: { fill: "#d97706", ring: "#fef3c7", symbol: "?" },
    no: { fill: "#dc2626", ring: "#fee2e2", symbol: "−" },
  };

  const headers = criteriaShort
    .map((c, i) => {
      const cx = padX + leftW + i * colW + colW / 2;
      const dotIdx = c.indexOf(".");
      const code = dotIdx > 0 ? c.slice(0, dotIdx) : `D${i + 1}`;
      const sub = dotIdx > 0 ? c.slice(dotIdx + 1) : c;
      return `<text x="${cx}" y="${headerTop + 18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${escapeXml(code)}</text>
  <text x="${cx}" y="${headerTop + 34}" text-anchor="middle" font-size="10.5" font-weight="500" fill="#64748b">${escapeXml(sub)}</text>`;
    })
    .join("\n  ");

  const scoreHeaderX = padX + leftW + criteriaShort.length * colW + scoreColW / 2;

  const body = rows
    .map((r, rIdx) => {
      const y = tableTop + rIdx * rowH;
      const label = r.study.length > 28 ? `${r.study.slice(0, 26)}…` : r.study;
      const pct = Math.round(
        (r.ratings.filter((x) => x === "yes").length / Math.max(1, r.ratings.length)) * 100
      );
      const pctColor = pct >= 80 ? "#15803d" : pct >= 60 ? "#b45309" : "#b91c1c";

      const circles = r.ratings
        .map((val, cIdx) => {
          const cx = padX + leftW + cIdx * colW + colW / 2;
          const cy = y + rowH / 2;
          const style = colorMap[val] || colorMap.cant_tell;
          return `<circle cx="${cx}" cy="${cy}" r="14" fill="${style.ring}"/><circle cx="${cx}" cy="${cy}" r="10.5" fill="${style.fill}"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">${style.symbol}</text>`;
        })
        .join("");

      return `<rect x="${padX}" y="${y}" width="${width - padX * 2}" height="${rowH}" fill="${rIdx % 2 === 0 ? "#ffffff" : "#f8fafc"}"/>
  <line x1="${padX}" y1="${y + rowH}" x2="${width - padX}" y2="${y + rowH}" stroke="#e2e8f0" stroke-width="1"/>
  <text x="${padX + 12}" y="${y + 24}" font-size="12" font-weight="600" fill="#0f172a">${escapeXml(label)}</text>
  ${circles}
  <text x="${scoreHeaderX}" y="${y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${pctColor}">${pct}%</text>`;
    })
    .join("\n  ");

  const legendY = tableTop + tableH + 30;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px;height:auto;display:block" font-family="Inter, system-ui, -apple-system, Arial, sans-serif">
  <rect width="${width}" height="${height}" rx="12" fill="#ffffff"/>
  <text x="${padX}" y="27" font-size="13.5" font-weight="800" fill="#0f172a">${escapeXml(toolName)}</text>
  <rect x="${padX}" y="${headerTop}" width="${width - padX * 2}" height="${headerH}" rx="8" fill="#f1f5f9"/>
  <text x="${padX + 12}" y="${headerTop + 27}" font-size="11.5" font-weight="700" fill="#334155">Study</text>
  ${headers}
  <text x="${scoreHeaderX}" y="${headerTop + 27}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Score</text>
  <rect x="${padX}" y="${tableTop}" width="${width - padX * 2}" height="${tableH}" fill="none" stroke="#e2e8f0" stroke-width="1"/>
  ${body}
  <circle cx="${padX + 10}" cy="${legendY}" r="7" fill="#16a34a"/><text x="${padX + 23}" y="${legendY + 4}" font-size="11" font-weight="600" fill="#334155">Low Risk / Yes (+)</text>
  <circle cx="${padX + 158}" cy="${legendY}" r="7" fill="#d97706"/><text x="${padX + 171}" y="${legendY + 4}" font-size="11" font-weight="600" fill="#334155">Some Concerns / Can't Tell (?)</text>
  <circle cx="${padX + 372}" cy="${legendY}" r="7" fill="#dc2626"/><text x="${padX + 385}" y="${legendY + 4}" font-size="11" font-weight="600" fill="#334155">High Risk / No (−)</text>
</svg>`;
}

/* ==========================================================================
 * 8. BIBLIOMETRICS SVG GENERATORS (CO-OCCURRENCE NETWORK & ANNUAL CHART)
 * ========================================================================== */

export function buildCoOccurrenceNetworkSvg(
  topKeywords: { keyword: string; count: number }[],
  pairs: { a: string; b: string; weight: number }[]
): string {
  const nodes = topKeywords.slice(0, 12);
  const w = 680;
  const h = 380;
  const cx = w / 2;
  const cy = h / 2 + 10;
  const rx = 225;
  const ry = 128;
  const palette = ["#4f46e5", "#0891b2", "#059669", "#d97706", "#9333ea", "#e11d48"];

  const maxCount = Math.max(1, ...nodes.map((n) => n.count));
  const pos = new Map<string, { x: number; y: number; r: number; color: string }>();

  nodes.forEach((n, idx) => {
    const angle = (2 * Math.PI * idx) / Math.max(1, nodes.length) - Math.PI / 2;
    const x = Math.round(cx + rx * Math.cos(angle));
    const y = Math.round(cy + ry * Math.sin(angle));
    const r = Math.round(12 + (n.count / maxCount) * 16);
    pos.set(n.keyword, { x, y, r, color: palette[idx % palette.length] });
  });

  const maxW = Math.max(1, ...pairs.map((p) => p.weight));
  const edgeSvg = pairs
    .filter((p) => pos.has(p.a) && pos.has(p.b))
    .map((p) => {
      const p1 = pos.get(p.a)!;
      const p2 = pos.get(p.b)!;
      const strokeW = (1 + (p.weight / maxW) * 3.5).toFixed(1);
      return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#94a3b8" stroke-opacity="0.55" stroke-width="${strokeW}"/>`;
    })
    .join("\n  ");

  const nodeSvg = nodes
    .map((n) => {
      const p = pos.get(n.keyword)!;
      const label = n.keyword.length > 20 ? `${n.keyword.slice(0, 18)}…` : n.keyword;
      return `<g>
    <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${p.color}" fill-opacity="0.88" stroke="#ffffff" stroke-width="2"/>
    <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${n.count}</text>
    <text x="${p.x}" y="${p.y + p.r + 13}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${escapeXml(label)}</text>
  </g>`;
    })
    .join("\n  ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Inter, Arial, sans-serif">
  <rect width="${w}" height="${h}" fill="#ffffff"/>
  <text x="20" y="26" font-size="14" font-weight="700" fill="#0f172a">Keyword Co-Occurrence Network (Top ${nodes.length} Author Keywords)</text>
  ${edgeSvg}
  ${nodeSvg}
</svg>`;
}

export function buildAnnualProductionSvg(
  annualTrend: { year: number; count: number; citations: number }[]
): string {
  const w = 680;
  const h = 300;
  const padL = 48;
  const padR = 28;
  const padT = 46;
  const padB = 42;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const maxC = Math.max(1, ...annualTrend.map((d) => d.count));
  const barSlot = annualTrend.length > 0 ? chartW / annualTrend.length : chartW;
  const barW = Math.min(36, Math.max(12, barSlot * 0.6));

  const bars = annualTrend
    .map((d, idx) => {
      const x = Math.round(padL + idx * barSlot + (barSlot - barW) / 2);
      const bh = Math.round((d.count / maxC) * chartH);
      const y = padT + chartH - bh;
      return `<rect x="${x}" y="${y}" width="${Math.round(barW)}" height="${bh}" rx="4" fill="#4f46e5"/>
  <text x="${Math.round(x + barW / 2)}" y="${y - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">${d.count}</text>
  <text x="${Math.round(x + barW / 2)}" y="${h - 18}" text-anchor="middle" font-size="10.5" fill="#475569">${d.year}</text>`;
    })
    .join("\n  ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Inter, Arial, sans-serif">
  <rect width="${w}" height="${h}" fill="#ffffff"/>
  <text x="20" y="26" font-size="14" font-weight="700" fill="#0f172a">Annual Scientific Production (${annualTrend[0]?.year || ""}–${annualTrend[annualTrend.length - 1]?.year || ""})</text>
  <line x1="${padL}" y1="${padT + chartH}" x2="${w - padR}" y2="${padT + chartH}" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + chartH}" stroke="#94a3b8" stroke-width="1.2"/>
  ${bars}
</svg>`;
}

export function buildSynthesisReportMarkdown(
  biblio: BibliometricsSummary,
  schema: MatrixSchemaId,
  rows: EvidenceMatrixRow[],
  gapAgendaText: string
): string {
  return [
    "# Bibliometric & Evidence Synthesis Report",
    `- **Total Articles**: ${biblio.totalPapers}`,
    `- **Total Citations**: ${biblio.totalCitations} (Avg: ${biblio.avgCitations} cites/paper)`,
    `- **Time Span**: ${biblio.yearSpan}${biblio.cagrPercent !== null ? ` (CAGR: ${biblio.cagrPercent}%)` : ""}`,
    "",
    "## 1. Core Journals (Bradford's Law — Zone 1)",
    ...(biblio.bradfordZones[0]?.journals.map(
      (j) => `- **${j.journal}**: ${j.count} docs (${j.citations} citations)`
    ) || ["- —"]),
    "",
    "## 2. Top Productive Authors (Lotka's Law)",
    ...(biblio.topAuthors.slice(0, 8).map((a) => `- ${a.author} (${a.count} papers)`) || ["- —"]),
    "",
    `## 3. Evidence Extraction Matrix (${schema.toUpperCase()})`,
    buildMatrixMarkdown(schema, rows),
    "",
    "## 4. Synthesized Research Gaps & Future Research Agenda",
    gapAgendaText,
  ].join("\n");
}
