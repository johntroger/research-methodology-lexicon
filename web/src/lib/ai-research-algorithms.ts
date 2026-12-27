/**
 * Browser-local algorithms for the upgraded AI in Scientific Research Hub (/ai-nghien-cuu):
 *  1. Local IRB PII Redactor & Reversible Pseudonymizer (zero server upload)
 *  2. Human–AI Inter-Coder Reliability Calculator (Cohen's κ, Confusion Matrix, Macro-F1)
 *  3. Q1 Academic Prompt Quality Linter (6-axis scoring + auto-hardener)
 *  4. Peer-Review Rebuttal Parser & Response-to-Reviewers Matrix Builder
 *  5. Persistent AI Research Passport & AI-Transparency-Appendix.md exporter
 */

import type { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * 1. LOCAL IRB PII REDACTOR & REVERSIBLE PSEUDONYMIZER
 * ========================================================================== */

export type PiiCategory = "email" | "phone" | "id_number" | "url" | "person" | "org" | "custom";

export interface PiiMappingEntry {
  token: string;
  original: string;
  category: PiiCategory;
  count: number;
}

export interface PiiRedactionResult {
  redactedText: string;
  mappings: PiiMappingEntry[];
  totalReplacements: number;
  byCategory: Record<PiiCategory, number>;
  riskLevel: "clean" | "moderate" | "high";
}

export const SAMPLE_IRB_TRANSCRIPT_VI = `Phỏng vấn viên: Chào anh Nguyễn Minh Tuấn, Trưởng phòng Marketing tại Công ty Cổ phần TechViet Solutions.
Nguyễn Minh Tuấn: Chào bạn, bạn có thể gửi bản ghi về email tuan.nguyen@techviet.vn hoặc gọi số 0912 345 678 nhé.
Phỏng vấn viên: Anh chia sẻ thêm về dự án hợp tác với Ngân hàng Vietcombank và chị Trần Thị Mai Anh ở chi nhánh TP.HCM.
Nguyễn Minh Tuấn: Hồ sơ nội bộ mã 079092004512 lưu trên https://intranet.techviet.vn/project-alpha cho thấy nhóm mình giảm 30% thời gian phân tích.`;

export const SAMPLE_IRB_TRANSCRIPT_EN = `Interviewer: Thank you for joining, Dr. Sarah Jenkins, Head of Analytics at Meridian Retail Corp.
Dr. Sarah Jenkins: Happy to help. Please send the consent copy to sarah.jenkins@meridianretail.com or call +1-415-555-0194.
Interviewer: Could you describe your collaboration with Apex Logistics Inc and Mr. David Chen in Chicago?
Dr. Sarah Jenkins: Internal case ID 984-22-1049 on https://portal.meridianretail.com/q4-study showed faster turnaround.`;

export function redactPiiLocally(
  input: string,
  customTermsRaw = ""
): PiiRedactionResult {
  const byCategory: Record<PiiCategory, number> = {
    email: 0,
    phone: 0,
    id_number: 0,
    url: 0,
    person: 0,
    org: 0,
    custom: 0,
  };
  if (!input.trim()) {
    return {
      redactedText: "",
      mappings: [],
      totalReplacements: 0,
      byCategory,
      riskLevel: "clean",
    };
  }

  const valueToEntry = new Map<string, PiiMappingEntry>();
  const counters: Record<PiiCategory, number> = {
    email: 0,
    phone: 0,
    id_number: 0,
    url: 0,
    person: 0,
    org: 0,
    custom: 0,
  };

  const prefixMap: Record<PiiCategory, string> = {
    email: "EMAIL",
    phone: "PHONE",
    id_number: "ID",
    url: "URL",
    person: "PARTICIPANT",
    org: "ORG",
    custom: "REDACTED",
  };

  const register = (original: string, category: PiiCategory): string => {
    const key = `${category}::${original.trim().toLowerCase()}`;
    const existing = valueToEntry.get(key);
    if (existing) {
      existing.count += 1;
      byCategory[category] += 1;
      return existing.token;
    }
    counters[category] += 1;
    const num = String(counters[category]).padStart(2, "0");
    const token = `[${prefixMap[category]}_${num}]`;
    valueToEntry.set(key, {
      token,
      original: original.trim(),
      category,
      count: 1,
    });
    byCategory[category] += 1;
    return token;
  };

  let text = input;

  // 1. Custom user-supplied sensitive keywords (highest priority)
  const customList = customTermsRaw
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2)
    .sort((a, b) => b.length - a.length);
  for (const term of customList) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(escaped, "gi"), (m) => register(m, "custom"));
  }

  // 2. Emails
  text = text.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    (m) => register(m, "email")
  );

  // 3. URLs
  text = text.replace(/\bhttps?:\/\/[^\s<>()]+/gi, (m) => register(m, "url"));

  // 4. Phone numbers (VN & international)
  text = text.replace(
    /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)\d{3,4}[\s.-]?\d{3,4}\b/g,
    (m) => {
      const digits = m.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 13) return m;
      return register(m, "phone");
    }
  );

  // 5. National IDs / SSN / Employee IDs (9-12 contiguous digits or XXX-XX-XXXX)
  text = text.replace(/\b(?:\d{3}-\d{2}-\d{4}|\d{9,12})\b/g, (m) =>
    register(m, "id_number")
  );

  // 6. Organizations (Vietnamese & English suffixes/prefixes)
  text = text.replace(
    /\b(?:Công ty(?:\s+(?:Cổ phần|TNHH|CP))?|Tập đoàn|Ngân hàng)\s+[A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9&.-]*(?:\s+[A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9&.-]*){0,3}/g,
    (m) => register(m, "org")
  );
  text = text.replace(
    /\b[A-Z][A-Za-z0-9&.-]+(?:\s+[A-Z][A-Za-z0-9&.-]+){0,3}\s+(?:Corp\.?|Inc\.?|LLC|Ltd\.?|GmbH|Bank|University|Hospital|Solutions|Group)\b/g,
    (m) => register(m, "org")
  );

  // 7. Personal names preceded by honorifics (VN & EN)
  text = text.replace(
    /\b(?:anh|chị|ông|bà|cô|chú|TS\.|PGS\.|GS\.|ThS\.|Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+){1,3})/g,
    (full, namePart) => {
      const prefix = full.slice(0, full.length - namePart.length);
      return `${prefix}${register(namePart, "person")}`;
    }
  );

  // Re-apply already detected person/org names elsewhere in the transcript for consistency
  for (const entry of valueToEntry.values()) {
    if (entry.category === "person" || entry.category === "org") {
      const escaped = entry.original.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(escaped, "g");
      text = text.replace(re, () => {
        entry.count += 1;
        byCategory[entry.category] += 1;
        return entry.token;
      });
    }
  }

  const mappings = Array.from(valueToEntry.values());
  const totalReplacements = mappings.reduce((sum, m) => sum + m.count, 0);
  const riskLevel: PiiRedactionResult["riskLevel"] =
    totalReplacements === 0
      ? "clean"
      : totalReplacements >= 4 || byCategory.id_number > 0 || byCategory.email > 0
        ? "high"
        : "moderate";

  return {
    redactedText: text,
    mappings,
    totalReplacements,
    byCategory,
    riskLevel,
  };
}

/* ==========================================================================
 * 2. HUMAN–AI INTER-CODER RELIABILITY (COHEN'S KAPPA & MACRO-F1)
 * ========================================================================== */

export interface CodingPair {
  human: string;
  ai: string;
}

export interface ClassMetrics {
  label: string;
  tp: number;
  fp: number;
  fn: number;
  precision: number;
  recall: number;
  f1: number;
}

export interface InterCoderResult {
  n: number;
  labels: string[];
  percentAgreement: number;
  expectedAgreement: number;
  cohensKappa: number;
  macroF1: number;
  band: "poor" | "fair" | "moderate" | "substantial" | "almost-perfect";
  matrix: number[][];
  classMetrics: ClassMetrics[];
  methodsText: Record<SupportedLanguage, string>;
}

export const SAMPLE_CODING_PAIRS = `Positive,Positive
Positive,Positive
Negative,Negative
Neutral,Positive
Positive,Positive
Negative,Negative
Neutral,Neutral
Positive,Positive
Negative,Neutral
Neutral,Neutral
Positive,Positive
Negative,Negative
Positive,Positive
Neutral,Neutral
Negative,Negative
Positive,Neutral
Negative,Negative
Neutral,Neutral
Positive,Positive
Negative,Negative`;

export function parseCodingPairs(raw: string): CodingPair[] {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const pairs: CodingPair[] = [];
  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split(/[,\t;]+/).map((s) => s.trim());
    if (parts.length < 2) continue;
    // Skip header row if detected
    if (
      i === 0 &&
      /^(human|coder|rater|nguoi)/i.test(parts[0]) &&
      /^(ai|llm|gpt|claude|gemini|model)/i.test(parts[1])
    ) {
      continue;
    }
    if (parts[0] && parts[1]) {
      pairs.push({ human: parts[0], ai: parts[1] });
    }
  }
  return pairs;
}

export function computeHumanAiAgreement(pairs: CodingPair[]): InterCoderResult | null {
  const n = pairs.length;
  if (n < 2) return null;

  const labelSet = new Set<string>();
  for (const p of pairs) {
    labelSet.add(p.human);
    labelSet.add(p.ai);
  }
  const labels = Array.from(labelSet).sort();
  const k = labels.length;
  const idxMap = new Map(labels.map((l, i) => [l, i]));

  const matrix: number[][] = Array.from({ length: k }, () => Array(k).fill(0));
  for (const p of pairs) {
    const r = idxMap.get(p.human)!;
    const c = idxMap.get(p.ai)!;
    matrix[r][c] += 1;
  }

  let diag = 0;
  const rowTotals = Array(k).fill(0);
  const colTotals = Array(k).fill(0);
  for (let i = 0; i < k; i++) {
    diag += matrix[i][i];
    for (let j = 0; j < k; j++) {
      rowTotals[i] += matrix[i][j];
      colTotals[j] += matrix[i][j];
    }
  }

  const po = diag / n;
  let pe = 0;
  for (let i = 0; i < k; i++) {
    pe += (rowTotals[i] / n) * (colTotals[i] / n);
  }
  const kappa = Math.abs(1 - pe) < 1e-9 ? 1 : (po - pe) / (1 - pe);

  const classMetrics: ClassMetrics[] = labels.map((label, i) => {
    const tp = matrix[i][i];
    const fp = colTotals[i] - tp;
    const fn = rowTotals[i] - tp;
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    return { label, tp, fp, fn, precision, recall, f1 };
  });

  const macroF1 =
    classMetrics.reduce((acc, m) => acc + m.f1, 0) / Math.max(1, classMetrics.length);

  const band: InterCoderResult["band"] =
    kappa >= 0.81
      ? "almost-perfect"
      : kappa >= 0.61
        ? "substantial"
        : kappa >= 0.41
          ? "moderate"
          : kappa >= 0.21
            ? "fair"
            : "poor";

  const bandVi =
    band === "almost-perfect"
      ? "gần như tuyệt đối (Almost Perfect)"
      : band === "substantial"
        ? "đáng tin cậy cao (Substantial)"
        : band === "moderate"
          ? "trung bình (Moderate — cần tinh chỉnh prompt)"
          : "thấp (chưa đạt chuẩn Q1)";
  const bandEn =
    band === "almost-perfect"
      ? "almost perfect"
      : band === "substantial"
        ? "substantial"
        : band === "moderate"
          ? "moderate (prompt refinement advised)"
          : "fair/poor (below Q1 threshold)";
  const bandZh =
    band === "almost-perfect"
      ? "近乎完全一致 (Almost Perfect)"
      : band === "substantial"
        ? "高度一致 (Substantial)"
        : band === "moderate"
          ? "中等一致（建议优化 Prompt）"
          : "一致性偏低（未达 Q1 标准）";

  const poPct = (po * 100).toFixed(1);
  const kStr = kappa.toFixed(3);
  const f1Str = macroF1.toFixed(3);

  return {
    n,
    labels,
    percentAgreement: po * 100,
    expectedAgreement: pe * 100,
    cohensKappa: kappa,
    macroF1,
    band,
    matrix,
    classMetrics,
    methodsText: {
      vi: `Để kiểm định độ tin cậy của quy trình mã hóa có hỗ trợ LLM (Bail, 2024), chúng tôi đối chiếu độc lập giữa chuyên gia con người và mô hình AI trên tập kiểm định n = ${n} đơn vị (${labels.length} nhãn phân loại). Kết quả đạt tỷ lệ đồng thuận ${poPct}%, hệ số Cohen's κ = ${kStr} (mức ${bandVi} theo Landis & Koch, 1977) và Macro-F1 = ${f1Str}.`,
      en: `To validate our LLM-assisted coding protocol (Bail, 2024), we benchmarked model classifications against independent human coding on a validation subset of n = ${n} items across ${labels.length} categories. Agreement reached ${poPct}% with Cohen's κ = ${kStr} (${bandEn} per Landis & Koch, 1977) and Macro-F1 = ${f1Str}.`,
      zh: `为验证 LLM 辅助编码方案的信度（Bail, 2024），我们在包含 n = ${n} 条样本（共 ${labels.length} 个编码类别）的验证子集上对人工编码与 AI 编码进行了独立对比。结果显示一致率为 ${poPct}%，Cohen's κ = ${kStr}（依据 Landis & Koch, 1977 属${bandZh}），Macro-F1 = ${f1Str}。`,
    },
  };
}

/* ==========================================================================
 * 3. Q1 ACADEMIC PROMPT QUALITY LINTER (6-AXIS SCORER)
 * ========================================================================== */

export interface PromptAxisCheck {
  id: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  passed: boolean;
  weight: number;
  tipVi: string;
  tipEn: string;
  tipZh: string;
  snippetEn: string;
}

export interface PromptLintResult {
  score: number;
  grade: "A" | "B" | "C" | "D";
  axes: PromptAxisCheck[];
  hardenedPrompt: string;
}

export function lintAcademicPrompt(prompt: string): PromptLintResult {
  const txt = prompt.trim();
  const axes: PromptAxisCheck[] = [
    {
      id: "persona",
      labelVi: "Vai trò chuyên gia (Role / Persona)",
      labelEn: "Domain Persona & Role",
      labelZh: "学术专家角色设定 (Persona)",
      passed: /\b(act as|you are|role:|vai trò|đóng vai|reviewer|methodologist|chuyên gia|扮演|作为)\b/i.test(txt),
      weight: 15,
      tipVi: "Khai báo rõ vai trò phản biện Q1 hoặc chuyên gia phương pháp luận.",
      tipEn: "Specify a Q1 reviewer or methodology specialist persona.",
      tipZh: "明确指定 Q1 期刊审稿人或方法论专家角色。",
      snippetEn: "Role: Act as a rigorous Q1 journal methodologist and peer reviewer.",
    },
    {
      id: "grounding",
      labelVi: "Ràng buộc chống ảo giác (Anti-Hallucination)",
      labelEn: "Grounding & Anti-Hallucination",
      labelZh: "防幻觉与引文约束 (Grounding)",
      passed: /\b(do not fabricate|never invent|only use|provided text|citations?|doi|không bịa|chỉ dựa trên|không tự tạo|严禁编造|仅基于)\b/i.test(txt),
      weight: 25,
      tipVi: "Thêm lệnh cấm tuyệt đối bịa trích dẫn/DOI và chỉ phân tích dựa trên văn bản cung cấp.",
      tipEn: "Add an explicit prohibition against fabricating citations, statistics, or DOIs.",
      tipZh: "添加严禁虚构引文、DOI 与统计数据的硬性约束。",
      snippetEn: "Grounding Rule: Rely ONLY on the provided text/data. Never fabricate citations, DOIs, or statistics; state 'Insufficient evidence' if missing.",
    },
    {
      id: "fewshot",
      labelVi: "Ví dụ mẫu / Tiêu chí chuẩn (Few-Shot / Rubric)",
      labelEn: "Few-Shot Exemplars / Rubric",
      labelZh: "少样本示例或评分细则 (Few-Shot)",
      passed: /\b(example|for instance|ví dụ|codebook|rubric|criteria|tiêu chí|示例|标准)\b/i.test(txt),
      weight: 15,
      tipVi: "Cung cấp 1–2 ví dụ mẫu (Few-Shot) hoặc bảng tiêu chí chấm điểm rõ ràng.",
      tipEn: "Include 1–2 few-shot examples or explicit rubric criteria.",
      tipZh: "提供 1–2 组少样本示例或清晰的编码细则。",
      snippetEn: "Criteria / Exemplar: Apply explicit inclusion criteria and justify each decision with a verbatim quote.",
    },
    {
      id: "schema",
      labelVi: "Định dạng đầu ra có cấu trúc (Output Schema)",
      labelEn: "Structured Output Format",
      labelZh: "结构化输出格式 (Schema)",
      passed: /\b(table|json|markdown|bullet|columns?|bảng|cấu trúc|định dạng|表格|格式)\b/i.test(txt),
      weight: 15,
      tipVi: "Khóa đầu ra dưới dạng Bảng Markdown, JSON hoặc danh sách đánh số để dễ kiểm toán.",
      tipEn: "Require a structured Markdown table, JSON schema, or numbered checklist.",
      tipZh: "限定输出为 Markdown 表格、JSON 或编号清单以便核查。",
      snippetEn: "Output Format: Return a clean Markdown table with columns [Dimension | Assessment | Evidence Quote | Actionable Fix].",
    },
    {
      id: "antisycophancy",
      labelVi: "Chống nịnh hót / Phản biện khách quan",
      labelEn: "Anti-Sycophancy / Critical Critique",
      labelZh: "反迎合与批判性检验",
      passed: /\b(critical|weakness|limitation|counterargument|alternative|steelman|hạn chế|phản biện|điểm yếu|局限|批判|反驳)\b/i.test(txt),
      weight: 15,
      tipVi: "Yêu cầu AI chỉ ra lỗ hổng, giả thuyết đối lập thay vì chỉ khen đồng thuận.",
      tipEn: "Instruct the model to identify weaknesses, confounders, and alternative explanations.",
      tipZh: "要求模型主动指出局限性、混杂因素与替代解释，避免盲目附和。",
      snippetEn: "Critical Guardrail: Do not flatter. Explicitly surface methodological limitations, endogeneity threats, and alternative explanations.",
    },
    {
      id: "reproducibility",
      labelVi: "Yêu cầu lập luận từng bước (CoT / Audit Trail)",
      labelEn: "Step-by-Step Reasoning (CoT)",
      labelZh: "逐步推理与可复现审计 (CoT)",
      passed: /\b(step-by-step|step by step|reasoning|chain of thought|từng bước|lập luận|逐步|推理)\b/i.test(txt),
      weight: 15,
      tipVi: "Yêu cầu giải trình lập luận từng bước trước khi đưa kết luận cuối cùng.",
      tipEn: "Ask for concise step-by-step reasoning before the final verdict.",
      tipZh: "要求在最终结论前展示简明的逐步推理依据。",
      snippetEn: "Audit Trail: Show brief step-by-step reasoning before each final judgment so human researchers can verify every step.",
    },
  ];

  const score = axes.reduce((sum, a) => sum + (a.passed ? a.weight : 0), 0);
  const grade: PromptLintResult["grade"] =
    score >= 85 ? "A" : score >= 65 ? "B" : score >= 45 ? "C" : "D";

  const missingSnippets = axes.filter((a) => !a.passed).map((a) => `- ${a.snippetEn}`);
  const hardenedPrompt =
    missingSnippets.length === 0
      ? txt
      : `${txt}\n\n### Q1 Rigor Guardrails (Auto-Added)\n${missingSnippets.join("\n")}`;

  return { score, grade, axes, hardenedPrompt };
}

/* ==========================================================================
 * 4. PEER-REVIEW REBUTTAL PARSER & MATRIX BUILDER
 * ========================================================================== */

export type RebuttalSeverity = "major-method" | "theory" | "minor";
export type RebuttalDecision = "accepted" | "partial" | "pushback";

export interface RebuttalItem {
  id: string;
  reviewer: string;
  comment: string;
  severity: RebuttalSeverity;
  decision: RebuttalDecision;
  draftResponse: string;
  manuscriptLocation: string;
}

export const SAMPLE_REVIEWER_COMMENTS = `Reviewer 1 - Comment 1: The sample size justification relies on the outdated 10-times rule for PLS-SEM. Please provide a formal statistical power analysis (e.g., Kock & Hadaya 2018) and address potential endogeneity.
Reviewer 1 - Comment 2: The theoretical link between AI trust and perceived transparency in Hypothesis 2 needs clearer grounding in signaling theory.
Reviewer 2 - Comment 1: Table 3 contains minor formatting inconsistencies in p-value decimals and missing AVE values for two constructs.`;

export function classifyReviewerComment(text: string): RebuttalSeverity {
  const lower = text.toLowerCase();
  if (
    /\b(sample size|power|endogeneit|robustness|causal|identification|did|iv|2sls|sem|validity|reliability|bias|cmb|endogenous|cỡ mẫu|nội sinh|vững|kiểm định)\b/i.test(
      lower
    )
  ) {
    return "major-method";
  }
  if (
    /\b(theor|framework|hypothesis|hypotheses|literature|contribution|gap|construct|lý thuyết|giả thuyết|đóng góp|khoảng trống)\b/i.test(
      lower
    )
  ) {
    return "theory";
  }
  return "minor";
}

export function buildDraftResponseTemplate(
  severity: RebuttalSeverity,
  decision: RebuttalDecision,
  lang: SupportedLanguage
): string {
  if (decision === "pushback") {
    return lang === "vi"
      ? "Chúng tôi trân trọng góc nhìn sâu sắc của Phản biện. Tuy nhiên, dựa trên chuẩn mực phương pháp luận [Trích dẫn Q1] và phạm vi dữ liệu hiện có, chúng tôi giữ nguyên thiết kế hiện tại vì [Lý do kỹ thuật]. Để minh bạch hơn, chúng tôi đã bổ sung phân tích thảo luận về hạn chế này tại mục Limitations."
      : lang === "zh"
        ? "非常感谢审稿人提出的宝贵意见。结合主流方法论文献 [引用 Q1 文献] 与本研究的数据边界，我们保留了原设计方案（原因：[技术依据]），并已在 Limitations 部分补充了对此问题的深入讨论。"
        : "We sincerely thank the Reviewer for this thoughtful point. Consistent with established methodological guidance [Cite Q1 Reference] and our data scope, we retained the original specification because [Technical Rationale]. To ensure full transparency, we now explicitly discuss this boundary condition in the Limitations section.";
  }
  if (severity === "major-method") {
    return lang === "vi"
      ? "Cảm ơn Phản biện đã chỉ ra điểm phương pháp luận rất quan trọng này. Chúng tôi đã bổ sung phân tích kiểm định [Tên kiểm định / Power Analysis / Robustness Check] và cập nhật bảng kết quả mới; các phát hiện cốt lõi vẫn giữ nguyên độ vững (xem mục Methods & Results, phần bôi xanh)."
      : lang === "zh"
        ? "衷心感谢审稿人指出这一关键方法论问题。我们已补充执行 [检验名称 / 功效分析 / 稳健性检验] 并更新结果表格，核心结论保持稳健（详见 Methods 与 Results 高亮修订处）。"
        : "We thank the Reviewer for highlighting this critical methodological concern. We have conducted the requested [Power Analysis / Endogeneity / Robustness Test] and added the updated results; our core findings remain substantively unchanged (see revised Methods & Results, highlighted in blue).";
  }
  if (severity === "theory") {
    return lang === "vi"
      ? "Chúng tôi hoàn toàn đồng ý với nhận xét của Phản biện. Chúng tôi đã củng cố mạch lập luận lý thuyết bằng cách tích hợp [Lý thuyết nền] và làm sắc nét cơ chế nhân quả dẫn tới giả thuyết (xem mục Theoretical Background)."
      : lang === "zh"
        ? "非常认同审稿人的建议。我们已在理论背景部分引入 [核心理论框架] 并进一步厘清了假设推导的内在机制（详见 Theoretical Background 高亮处）。"
        : "We fully agree with this insightful suggestion. We have strengthened the theoretical grounding by integrating [Core Theory] and clarifying the causal mechanism linking the focal constructs (see revised Theoretical Background).";
  }
  return lang === "vi"
    ? "Cảm ơn Phản biện đã rà soát kỹ lưỡng. Chúng tôi đã chỉnh sửa toàn bộ lỗi trình bày, chuẩn hóa định dạng bảng biểu và thống nhất ký hiệu thống kê theo chuẩn APA 7th."
    : lang === "zh"
      ? "感谢审稿人的细致审阅。我们已全面修正文中的排版与表格格式，并按照 APA 7th 标准统一了所有统计指标的报告精度。"
      : "Thank you for catching this detail. We have carefully corrected the formatting, standardized all decimal places, and verified every table entry against APA 7th guidelines.";
}

export function parseReviewerComments(
  raw: string,
  lang: SupportedLanguage
): RebuttalItem[] {
  const lines = raw
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 8);

  return lines.map((line, i) => {
    const match = line.match(/^(Reviewer\s*\d+[^:]*|R\d+[^:]*|Phản biện\s*\d+[^:]*):\s*(.+)$/i);
    const reviewer = match ? match[1].trim() : `Reviewer 1 · #${i + 1}`;
    const comment = match ? match[2].trim() : line;
    const severity = classifyReviewerComment(comment);
    const decision: RebuttalDecision = "accepted";
    return {
      id: `reb-${i + 1}`,
      reviewer,
      comment,
      severity,
      decision,
      draftResponse: buildDraftResponseTemplate(severity, decision, lang),
      manuscriptLocation: severity === "major-method" ? "Section 3 (Methods) & Table 4" : severity === "theory" ? "Section 2 (Theory)" : "Tables & Formatting",
    };
  });
}

export function buildRebuttalMarkdown(items: RebuttalItem[]): string {
  const header = [
    "# Response to Reviewers (Point-by-Point Rebuttal Matrix)",
    "",
    "| # | Reviewer | Severity | Decision | Reviewer Comment | Author Response | Location in Manuscript |",
    "|---|---|---|---|---|---|---|",
  ];
  const rows = items.map(
    (it, idx) =>
      `| ${idx + 1} | ${it.reviewer} | ${it.severity} | ${it.decision} | ${it.comment.replace(/\|/g, "/")} | ${it.draftResponse.replace(/\|/g, "/")} | ${it.manuscriptLocation.replace(/\|/g, "/")} |`
  );
  return [...header, ...rows, "", "_Generated locally via Research Methodology Ecosystem (AI Research Hub)._"].join("\n");
}

/* ==========================================================================
 * 5. PERSISTENT AI RESEARCH PASSPORT
 * ========================================================================== */

export interface AiResearchPassport {
  topic: string;
  selectedTools: string[];
  promptScore: number | null;
  irbRedactedCount: number | null;
  cohensKappa: number | null;
  citationsVerifiedSummary: string | null;
  disclosureText: string | null;
}

export const DEFAULT_AI_PASSPORT: AiResearchPassport = {
  topic: "",
  selectedTools: [],
  promptScore: null,
  irbRedactedCount: null,
  cohensKappa: null,
  citationsVerifiedSummary: null,
  disclosureText: null,
};

export function buildAiTransparencyAppendixMarkdown(
  passport: AiResearchPassport,
  lang: SupportedLanguage
): string {
  const title =
    lang === "vi"
      ? "# Hồ sơ Minh bạch Sử dụng AI trong Nghiên cứu (AI Transparency Appendix)"
      : lang === "zh"
        ? "# 科研 AI 使用透明度与可复现附录 (AI Transparency Appendix)"
        : "# AI Research Transparency & Reproducibility Appendix";

  return [
    title,
    `- **Generated:** ${new Date().toISOString().slice(0, 10)}`,
    `- **Study Topic:** ${passport.topic || "(Not specified)"}`,
    `- **Selected AI Tool Stack:** ${passport.selectedTools.length > 0 ? passport.selectedTools.join(", ") : "(Not logged yet)"}`,
    `- **Q1 Prompt Quality Score:** ${passport.promptScore !== null ? `${passport.promptScore}/100` : "(Not audited yet)"}`,
    `- **IRB Local PII Redaction:** ${passport.irbRedactedCount !== null ? `${passport.irbRedactedCount} sensitive entities masked locally before LLM use` : "(Not run yet)"}`,
    `- **Human–AI Inter-Coder Reliability (Cohen's κ):** ${passport.cohensKappa !== null ? passport.cohensKappa.toFixed(3) : "(Not computed yet)"}`,
    `- **Live Reference Verification (Crossref/OpenAlex):** ${passport.citationsVerifiedSummary || "(Not audited yet)"}`,
    "",
    "## AI Disclosure Statement",
    passport.disclosureText ||
      "_Use the Compliance & Disclosure tab to generate and save your publisher-specific AI Disclosure Statement._",
    "",
    "---",
    "_Prepared with Research Methodology Ecosystem · https://vnresearch-dictionary.vercel.app/ai-nghien-cuu_",
  ].join("\n");
}
