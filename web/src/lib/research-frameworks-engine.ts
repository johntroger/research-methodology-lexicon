import { SupportedLanguage } from "@/lib/i18n";
import {
  QuestionFrameworkId,
  QuestionFrameworkSpec,
  ResearchDomainConfig,
  ResearchDomainId,
  RESEARCH_DOMAINS,
  getQuestionFramework,
  getResearchDomain,
} from "@/lib/research-lab-domains";

/* ==========================================================================
 * 1. FRAMEWORK DECISION WIZARD
 * ========================================================================== */

export type ReviewGoalId =
  | "map-field"
  | "causal-intervention"
  | "observational-shock"
  | "management-mechanism"
  | "qualitative-experience"
  | "domain-gaps"
  | "conceptual-chain";

export interface WizardRecommendation {
  frameworkId: QuestionFrameworkId;
  reasonVi: string;
  reasonEn: string;
  reasonZh: string;
  reviewTypeVi: string;
  reviewTypeEn: string;
  reviewTypeZh: string;
}

export function recommendFrameworkFromGoal(goal: ReviewGoalId): WizardRecommendation {
  switch (goal) {
    case "map-field":
      return {
        frameworkId: "pcc",
        reviewTypeVi: "Scoping Review / Trắc lượng Thư mục (Bibliometrics)",
        reviewTypeEn: "Scoping Review / Bibliometric Analysis",
        reviewTypeZh: "范围综述 / 文献计量分析",
        reasonVi:
          "PCC (JBI) không ép buộc có nhóm đối chứng (Comparator) nên lý tưởng để lập bản đồ độ rộng khái niệm và cấu trúc tri thức toàn ngành.",
        reasonEn:
          "JBI PCC avoids rigid comparator requirements, making it ideal for mapping conceptual breadth and bibliometric structures.",
        reasonZh:
          "JBI PCC 不强制要求对照组，非常适合绘制学科知识图谱与范围综述。",
      };
    case "causal-intervention":
      return {
        frameworkId: "pico",
        reviewTypeVi: "Systematic Review Thực nghiệm / Meta-Analysis",
        reviewTypeEn: "Interventional Systematic Review / Meta-Analysis",
        reviewTypeZh: "干预性系统综述 / 元分析（Meta-Analysis）",
        reasonVi:
          "PICO định nghĩa rõ can thiệp (I), đối chứng (C) và kết quả (O), là chuẩn vàng khi gộp kích thước tác động (Effect Size) từ thực nghiệm/RCT.",
        reasonEn:
          "PICO sharply isolates Intervention, Comparator, and Outcome—essential for experimental reviews and quantitative meta-analysis.",
        reasonZh:
          "PICO 清晰界定干预、对照与结果，是实验研究综述与定量元分析的黄金标准。",
      };
    case "observational-shock":
      return {
        frameworkId: "peco",
        reviewTypeVi: "SLR Kinh tế lượng / Nghiên cứu Quan sát (DID, RDD, IV)",
        reviewTypeEn: "Observational & Quasi-Experimental SLR (DID, RDD, IV)",
        reviewTypeZh: "观察性研究与准自然实验系统综述",
        reasonVi:
          "PECO thay 'Intervention' bằng 'Exposure' (cú sốc chính sách/phơi nhiễm tự nhiên), khớp chính xác với dữ liệu bảng kinh tế – tài chính.",
        reasonEn:
          "PECO replaces active Intervention with natural Exposure/Policy Shock, matching archival economics, finance, and policy studies.",
        reasonZh:
          "PECO 用自然暴露或政策冲击替代主动干预，高度契合经管档案数据与准自然实验。",
      };
    case "management-mechanism":
      return {
        frameworkId: "cimo",
        reviewTypeVi: "Evidence-Based Management SLR (BJM / AMR)",
        reviewTypeEn: "Evidence-Based Management Review (Denyer et al.)",
        reviewTypeZh: "循证管理学系统综述（CIMO 逻辑）",
        reasonVi:
          "CIMO bổ sung trục Cơ chế (Mechanism — 'tại sao và bằng cách nào'), rất được các tạp chí Quản trị & Chiến lược Q1 ưa chuộng.",
        reasonEn:
          "CIMO explicitly surfaces the causal Mechanism ('how and why it works'), preferred by top management and strategy journals.",
        reasonZh:
          "CIMO 强调作用机制（为何以及如何生效），深受管理学与战略顶刊青睐。",
      };
    case "qualitative-experience":
      return {
        frameworkId: "spider",
        reviewTypeVi: "Tổng hợp Định tính (Qualitative / Mixed-Methods Synthesis)",
        reviewTypeEn: "Qualitative & Mixed-Methods Evidence Synthesis",
        reviewTypeZh: "质性研究与混合方法证据合成",
        reasonVi:
          "SPIDER được thiết kế riêng cho các nghiên cứu phỏng vấn sâu, case study và trải nghiệm chủ quan khi không có biến đo lường định lượng đồng nhất.",
        reasonEn:
          "SPIDER is tailored for interview, ethnographic, and case-study evidence focusing on lived experiences and perceptions.",
        reasonZh:
          "SPIDER 专为访谈、案例与扎根理论等质性及混合方法综述设计，聚焦感知与体验。",
      };
    case "domain-gaps":
      return {
        frameworkId: "tccm",
        reviewTypeVi: "Domain-Based SLR chuẩn Q1 (Paul & Rosado-Serrano)",
        reviewTypeEn: "Domain-Based Structured SLR (TCCM)",
        reviewTypeZh: "领域型结构化系统综述（TCCM）",
        reasonVi:
          "TCCM giúp cấu trúc bài tổng quan theo 4 trục Lý thuyết – Bối cảnh – Biến số – Phương pháp để chỉ ra khoảng trống nghiên cứu sắc nét.",
        reasonEn:
          "TCCM organizes the review across Theory, Context, Characteristics, and Methodology to pinpoint actionable future research gaps.",
        reasonZh:
          "TCCM 从理论、情境、特征与方法四个维度系统揭示研究空白并提出未来议程。",
      };
    case "conceptual-chain":
      return {
        frameworkId: "ado",
        reviewTypeVi: "Theory / Framework-Based SLR (ADO / ADO-TCCM)",
        reviewTypeEn: "Conceptual Chain SLR (Antecedents–Decisions–Outcomes)",
        reviewTypeZh: "概念链系统综述（前因–决策–结果）",
        reasonVi:
          "ADO xâu chuỗi toàn bộ biến độc lập (A), quyết định/hành vi trung tâm (D) và hệ quả (O) thành một mô hình khái niệm tích hợp.",
        reasonEn:
          "ADO integrates drivers (Antecedents), focal actions (Decisions), and consequences (Outcomes) into a cohesive nomological model.",
        reasonZh:
          "ADO 将驱动前因、核心行为决策与最终结果串联为整合概念模型。",
      };
  }
}

/* ==========================================================================
 * 2. SMART MULTI-DOMAIN TOPIC AUTO-EXTRACTOR
 * ========================================================================== */

export interface SmartTopicExtraction {
  detectedDomainId: ResearchDomainId;
  recommendedFrameworkId: QuestionFrameworkId;
  slots: Record<string, string>;
  termsBySlot: Record<string, string[]>;
  confidence: number;
}

const DOMAIN_HINTS: { id: ResearchDomainId; regex: RegExp }[] = [
  { id: "finance", regex: /\b(esg|fintech|bank|stock|crash risk|capital|credit|dividend|green bond|tài chính|ngân hàng|cổ phiếu|vốn|金融|银行|股价|资本)\b/i },
  { id: "economics", regex: /\b(carbon|tax|fdi|tfp|productivity|gdp|trade|inflation|policy|kinh tế|thuế|năng suất|chính sách|经济|碳税|生产率|政策)\b/i },
  { id: "management", regex: /\b(leadership|hybrid work|hrm|employee|psychological safety|dynamic capabilit|sme|lãnh đạo|nhân viên|nhân sự|quản trị|领导力|员工|混合办公|动态能力)\b/i },
  { id: "scm", regex: /\b(supply chain|logistics|blockchain|resilience|inventory|supplier|chuỗi cung ứng|vận hành|供应链|物流|韧性)\b/i },
  { id: "mis-ai", regex: /\b(generative ai|llm|chatgpt|xai|explainable ai|algorithmic|digital transformation|chuyển đổi số|ai tạo sinh|trí tuệ nhân tạo|生成式|大模型|数字化转型|信息系统)\b/i },
  { id: "social-edu", regex: /\b(higher education|university|student|academic integrity|tourism|hospitality|giáo dục|sinh viên|du lịch|khách sạn|高等教育|大学生|学术诚信|旅游)\b/i },
  { id: "marketing", regex: /\b(livestream|live commerce|impulse|brand|greenwash|consumer|gen z|tiktok|marketing|thương hiệu|mua sắm|người tiêu dùng|直播|品牌|冲动购买|消费者)\b/i },
];

export function smartExtractTopicAcrossDomains(
  rawTopic: string,
  fallbackDomainId: ResearchDomainId
): SmartTopicExtraction {
  const text = rawTopic.trim();
  let detectedDomainId: ResearchDomainId = fallbackDomainId;
  for (const h of DOMAIN_HINTS) {
    if (h.regex.test(text)) {
      detectedDomainId = h.id;
      break;
    }
  }

  // Infer best framework from phrasing
  let recommendedFrameworkId: QuestionFrameworkId = "pcc";
  if (/\b(causal|did|rdd|shock|tax|mandate|nhân quả|cú sốc|thuế|因果|冲击)\b/i.test(text)) {
    recommendedFrameworkId = "peco";
  } else if (/\b(experiment|rct|intervention|compare|so với|thực nghiệm|can thiệp|实验|干预|对照)\b/i.test(text)) {
    recommendedFrameworkId = "pico";
  } else if (/\b(mechanism|how|why|cơ chế|như thế nào|机制|如何)\b/i.test(text) && (detectedDomainId === "management" || detectedDomainId === "scm")) {
    recommendedFrameworkId = "cimo";
  } else if (/\b(interview|qualitative|perception|lived experience|định tính|phỏng vấn|trải nghiệm|质性|访谈|体验)\b/i.test(text)) {
    recommendedFrameworkId = "spider";
  } else if (/\b(tccm|gap|agenda|khoảng trống|研究空白)\b/i.test(text)) {
    recommendedFrameworkId = "tccm";
  } else if (/\b(antecedent|driver|determinant|outcome|tiền tố|nhân tố ảnh hưởng|前因|影响因素)\b/i.test(text)) {
    recommendedFrameworkId = "ado";
  }

  const domain = getResearchDomain(detectedDomainId);
  const fw = getQuestionFramework(recommendedFrameworkId);
  const lower = text.toLowerCase();

  // Match quickConcepts / quickPopulations / quickContexts from detected domain
  const matchedConcepts = domain.quickConcepts.filter(
    (c) =>
      lower.includes(c.labelEn.toLowerCase()) ||
      lower.includes(c.labelVi.toLowerCase()) ||
      lower.includes(c.labelZh.toLowerCase()) ||
      c.terms.some((t) => lower.includes(t.replace(/["*]/g, "").toLowerCase()))
  );
  const matchedPops = domain.quickPopulations.filter(
    (p) =>
      lower.includes(p.labelEn.toLowerCase()) ||
      lower.includes(p.labelVi.toLowerCase()) ||
      lower.includes(p.labelZh.toLowerCase()) ||
      p.terms.some((t) => lower.includes(t.replace(/["*]/g, "").toLowerCase()))
  );
  const matchedCtx = domain.quickContexts.filter(
    (c) =>
      lower.includes(c.labelEn.toLowerCase()) ||
      lower.includes(c.labelVi.toLowerCase()) ||
      lower.includes(c.labelZh.toLowerCase()) ||
      c.terms.some((t) => lower.includes(t.replace(/["*]/g, "").toLowerCase()))
  );

  const primaryPop = matchedPops[0] || domain.quickPopulations[0];
  const primaryConcept = matchedConcepts[0] || domain.quickConcepts[0];
  const primaryCtx = matchedCtx[0] || domain.quickContexts[0];

  const slots: Record<string, string> = {};
  const termsBySlot: Record<string, string[]> = {};

  fw.slots.forEach((slot, idx) => {
    if (idx === 0 && primaryPop) {
      slots[slot.key] = primaryPop.labelEn;
      termsBySlot[slot.key] = [...primaryPop.terms];
    } else if (idx === 1 && primaryConcept) {
      slots[slot.key] = primaryConcept.labelEn;
      termsBySlot[slot.key] = [...primaryConcept.terms];
    } else if (idx === 2 && primaryCtx) {
      slots[slot.key] = primaryCtx.labelEn;
      termsBySlot[slot.key] = [...primaryCtx.terms];
    } else {
      slots[slot.key] = "";
      termsBySlot[slot.key] = [];
    }
  });

  const matchHits =
    (matchedConcepts.length > 0 ? 1 : 0) +
    (matchedPops.length > 0 ? 1 : 0) +
    (matchedCtx.length > 0 ? 1 : 0);
  const confidence = Math.min(96, 52 + matchHits * 15);

  return {
    detectedDomainId,
    recommendedFrameworkId,
    slots,
    termsBySlot,
    confidence,
  };
}

/* ==========================================================================
 * 3. SUB-RESEARCH QUESTIONS (SUB-RQS) GENERATOR
 * ========================================================================== */

export function generateSubResearchQuestions(
  framework: QuestionFrameworkSpec,
  slots: Record<string, string>,
  lang: SupportedLanguage
): string[] {
  const filledVals = framework.slots
    .map((s) => (slots[s.key] || "").trim())
    .filter(Boolean);
  const core = filledVals[1] || filledVals[0] || (lang === "vi" ? "chủ đề nghiên cứu" : lang === "zh" ? "核心主题" : "the focal phenomenon");
  const setting = filledVals[2] || filledVals[0] || (lang === "vi" ? "bối cảnh mục tiêu" : lang === "zh" ? "目标情境" : "the target context");

  if (lang === "vi") {
    return [
      `RQ1 (Cấu trúc & Xu hướng): Quá trình phát triển theo thời gian, các tạp chí/tác giả lõi và các cụm chủ đề chính xoay quanh ${core} diễn biến như thế nào?`,
      `RQ2 (Cơ chế & Điều kiện biên): Những lý thuyết nền tảng, biến trung gian và biến điều tiết nào giải thích mối liên hệ của ${core} trong ${setting}?`,
      `RQ3 (Khoảng trống & Chương trình nghị sự): Đâu là các hạn chế phương pháp luận hiện tại và các hướng nghiên cứu ưu tiên cho tương lai theo khung ${framework.code}?`,
    ];
  }
  if (lang === "zh") {
    return [
      `RQ1（演进与格局）：围绕 ${core} 的年度发文趋势、核心期刊与主要研究聚类如何演变？`,
      `RQ2（机制与边界）：哪些基础理论、中介变量与调节变量解释了 ${setting} 情境下 ${core} 的作用机制？`,
      `RQ3（空白与未来议程）：基于 ${framework.code} 框架，现有研究存在哪些方法论局限及亟待探索的未来议题？`,
    ];
  }
  return [
    `RQ1 (Evolution & Structure): How have publication trends, core outlets, and thematic clusters around ${core} evolved over time?`,
    `RQ2 (Mechanisms & Contingencies): Which theoretical lenses, mediators, and moderators explain the dynamics of ${core} in ${setting}?`,
    `RQ3 (Gaps & Future Agenda): What methodological limitations persist, and what priority research directions emerge under the ${framework.code} framework?`,
  ];
}

/* ==========================================================================
 * 4. PRISMA / JBI INCLUSION & EXCLUSION CRITERIA BUILDER + EXPORTERS
 * ========================================================================== */

export interface EligibilityCriterionRow {
  id: string;
  dimension: string;
  inclusion: string;
  exclusion: string;
}

export function buildDefaultEligibilityCriteria(
  framework: QuestionFrameworkSpec,
  slots: Record<string, string>,
  domain: ResearchDomainConfig,
  lang: SupportedLanguage
): EligibilityCriterionRow[] {
  const filledSummary = framework.slots
    .map((s) => `${s.badge}: ${(slots[s.key] || "—").trim()}`)
    .join(" | ");

  if (lang === "vi") {
    return [
      {
        id: "crit-scope",
        dimension: `Phạm vi ${framework.code}`,
        inclusion: `Nghiên cứu trực tiếp giải quyết ${filledSummary}`,
        exclusion: "Chỉ nhắc thoáng qua từ khóa, không phân tích thực chất mối quan hệ trọng tâm",
      },
      {
        id: "crit-years",
        dimension: "Giai đoạn xuất bản",
        inclusion: "2015 – 2026 (phản ánh đầy đủ giai đoạn tăng trưởng hiện đại)",
        exclusion: "Công bố trước năm 2015 (trừ bài nền tảng dùng cho lập luận lý thuyết)",
      },
      {
        id: "crit-type",
        dimension: "Loại ấn phẩm",
        inclusion: "Bài báo khoa học bình duyệt toàn văn (Peer-reviewed Journal Articles)",
        exclusion: "Kỷ yếu hội thảo ngắn, chương sách, bài xã luận (Editorial), ghi chú, bài bị rút (Retracted)",
      },
      {
        id: "crit-lang",
        dimension: "Ngôn ngữ",
        inclusion: "Tiếng Anh (chuẩn hóa dữ liệu Scopus / Web of Science)",
        exclusion: "Ngôn ngữ khác không có bản dịch toàn văn được thẩm định",
      },
      {
        id: "crit-quality",
        dimension: "Chuẩn tạp chí",
        inclusion: `Tạp chí thuộc ${domain.journalBenchmarks.slice(0, 3).join(", ")}`,
        exclusion: "Tạp chí không qua bình duyệt độc lập hoặc nằm trong danh sách cảnh báo săn mồi",
      },
    ];
  }

  if (lang === "zh") {
    return [
      {
        id: "crit-scope",
        dimension: `${framework.code} 范围界定`,
        inclusion: `直接聚焦于 ${filledSummary} 的实证或理论研究`,
        exclusion: "仅在背景中顺带提及关键词、未实质探讨核心关系的文献",
      },
      {
        id: "crit-years",
        dimension: "发表时间窗口",
        inclusion: "2015 – 2026 年（涵盖最新发展周期）",
        exclusion: "2015 年之前发表的文献（奠基性理论文献除外）",
      },
      {
        id: "crit-type",
        dimension: "文献类型",
        inclusion: "同行评审期刊全文研究论文（Peer-reviewed Journal Articles）",
        exclusion: "会议摘要、书评、社论（Editorial）、勘误及撤稿文献（Retracted）",
      },
      {
        id: "crit-lang",
        dimension: "发表语言",
        inclusion: "英文（便于 Scopus / WoS 元数据统一计量）",
        exclusion: "无英文全文的非英文文献",
      },
      {
        id: "crit-quality",
        dimension: "期刊质量基准",
        inclusion: `收录于 ${domain.journalBenchmarks.slice(0, 3).join(" / ")}`,
        exclusion: "未经严格同行评审的期刊或疑似掠夺性期刊",
      },
    ];
  }

  return [
    {
      id: "crit-scope",
      dimension: `${framework.code} Scope`,
      inclusion: `Empirical or conceptual studies directly examining ${filledSummary}`,
      exclusion: "Studies mentioning keywords peripherally without analyzing core relationships",
    },
    {
      id: "crit-years",
      dimension: "Publication Window",
      inclusion: "2015 – 2026 (captures contemporary empirical trajectory)",
      exclusion: "Published prior to 2015 (except seminal works cited for framing)",
    },
    {
      id: "crit-type",
      dimension: "Document Type",
      inclusion: "Peer-reviewed full-length journal articles",
      exclusion: "Conference abstracts, book chapters, editorials, errata, and retracted papers",
    },
    {
      id: "crit-lang",
      dimension: "Language",
      inclusion: "English (ensuring consistent metadata across Scopus / WoS)",
      exclusion: "Non-English articles without verified full-text translation",
    },
    {
      id: "crit-quality",
      dimension: "Outlet Benchmark",
      inclusion: `Indexed in ${domain.journalBenchmarks.slice(0, 3).join(", ")}`,
      exclusion: "Non-peer-reviewed outlets or suspected predatory journals",
    },
  ];
}

export function buildEligibilityMarkdown(rows: EligibilityCriterionRow[]): string {
  const esc = (v: string) => (v || "—").replace(/\|/g, "\\|");
  return [
    "| Criterion | Inclusion Criteria | Exclusion Criteria |",
    "| :--- | :--- | :--- |",
    ...rows.map((r) => `| **${esc(r.dimension)}** | ${esc(r.inclusion)} | ${esc(r.exclusion)} |`),
  ].join("\n");
}

export function buildEligibilityLatex(rows: EligibilityCriterionRow[]): string {
  const esc = (v: string) => (v || "---").replace(/([%&#_$])/g, "\\$1");
  return [
    "\\begin{table}[htbp]",
    "\\centering",
    "\\caption{Inclusion and Exclusion Criteria (PRISMA 2020)}",
    "\\begin{tabular}{p{3cm}p{5.5cm}p{5.5cm}}",
    "\\toprule",
    "Criterion & Inclusion Criteria & Exclusion Criteria \\\\",
    "\\midrule",
    ...rows.map((r) => `\\textbf{${esc(r.dimension)}} & ${esc(r.inclusion)} & ${esc(r.exclusion)} \\\\`),
    "\\bottomrule",
    "\\end{tabular}",
    "\\end{table}",
  ].join("\n");
}

export function buildBooleanPreviewFromTerms(
  framework: QuestionFrameworkSpec,
  slots: Record<string, string>,
  termsBySlot: Record<string, string[]>
): string {
  const groups: string[] = [];
  for (const s of framework.slots) {
    const terms = (termsBySlot[s.key] || []).filter((t) => t.trim().length > 0);
    if (terms.length > 0) {
      groups.push(`(${terms.join(" OR ")})`);
    } else if ((slots[s.key] || "").trim()) {
      const val = slots[s.key].trim();
      groups.push(`(${val.includes(" ") ? `"${val}"` : val})`);
    }
  }
  if (groups.length === 0) return "";
  return `TITLE-ABS-KEY(${groups.join(" AND ")})`;
}

export function buildFramingBriefMarkdown(params: {
  domain: ResearchDomainConfig;
  framework: QuestionFrameworkSpec;
  slots: Record<string, string>;
  termsBySlot: Record<string, string[]>;
  mainQuestion: string;
  subQuestions: string[];
  finerScore: number;
  booleanPreview: string;
  criteria: EligibilityCriterionRow[];
}): string {
  const {
    domain,
    framework,
    slots,
    termsBySlot,
    mainQuestion,
    subQuestions,
    finerScore,
    booleanPreview,
    criteria,
  } = params;

  const slotLines = framework.slots.map((s) => {
    const kws = (termsBySlot[s.key] || []).join(", ") || "—";
    return `- **${s.badge} (${s.labelEn})**: ${slots[s.key] || "—"}  \n  *Keywords*: \`${kws}\``;
  });

  return [
    `# Research Framing & Protocol Brief (${framework.code})`,
    `- **Domain**: ${domain.nameEn}`,
    `- **Framework**: ${framework.nameEn} (${framework.citation})`,
    `- **FINER Quality Score**: ${finerScore}/100`,
    `- **Recommended Databases**: ${domain.recommendedDatabases.join(", ")}`,
    `- **Target Journal Benchmarks**: ${domain.journalBenchmarks.join(", ")}`,
    "",
    "## 1. Framework Pillars & Academic Keywords",
    ...slotLines,
    "",
    "## 2. Main Research Question & Sub-Questions",
    `**Main RQ**: ${mainQuestion}`,
    "",
    ...subQuestions.map((q) => `- ${q}`),
    "",
    "## 3. Draft Boolean Search String (Scopus Syntax)",
    "```text",
    booleanPreview || "(Pending keywords)",
    "```",
    "",
    "## 4. Inclusion & Exclusion Criteria (PRISMA / JBI)",
    buildEligibilityMarkdown(criteria),
    "",
    `> Generated by VNResearch Research Lab (/research-lab/frameworks) on ${new Date().toISOString().slice(0, 10)}.`,
  ].join("\n");
}

export function getAllDomainLibraryExamples(): {
  domainId: ResearchDomainId;
  domainShortVi: string;
  domainShortEn: string;
  domainShortZh: string;
  id: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  textVi: string;
  textEn: string;
  textZh: string;
  defaultSlots: Record<string, string>;
}[] {
  return RESEARCH_DOMAINS.flatMap((d) =>
    d.samplePrompts.map((p) => ({
      domainId: d.id,
      domainShortVi: d.shortVi,
      domainShortEn: d.shortEn,
      domainShortZh: d.shortZh,
      ...p,
    }))
  );
}
