/**
 * Interactive AI Research Planner & Governance Engine (/ai-nghien-cuu/hoach-dinh)
 * 100% browser-local deterministic algorithms:
 *  1. Real-Time Topic Signal & IRB Trigger Detector (VI / EN / ZH)
 *  2. 4-Axis AI Readiness & Risk Scorer
 *  3. 6-Stage AI Delegation Matrix, Sprint Timeline (Gantt) & Hours-Saved Estimator
 *  4. Q1 Integrity & Compliance Score (0-100) + Mandatory Verification Gates
 *  5. Full AI Governance & Sprint Blueprint (.md) Exporter
 */

import type { SupportedLanguage } from "@/lib/i18n";
import {
  WORKFLOW_STAGES,
  type ResearchProjectContext,
  type StageId,
} from "@/lib/ai-research-data";

export type DelegationLevel = "human-only" | "hitl-assist" | "heavy-ai";

export type DelegationMap = Record<StageId, DelegationLevel>;

export const DEFAULT_DELEGATION_MAP: DelegationMap = {
  ideation: "hitl-assist",
  literature: "hitl-assist",
  methods: "hitl-assist",
  writing: "hitl-assist",
  review: "human-only",
  ethics: "human-only",
};

export interface TopicSignalReport {
  detectedMethodCues: { labelVi: string; labelEn: string; labelZh: string; href: string }[];
  irbTriggerKeywords: string[];
  irbAutoAlert: boolean;
  wordCount: number;
  automationPotential: number; // 0-100
  hallucinationRisk: number; // 0-100
  privacySensitivity: number; // 0-100
  verificationLoad: number; // 0-100
  smartNextLinks: { labelVi: string; labelEn: string; labelZh: string; href: string }[];
}

export interface StageSprintRow {
  stageId: StageId;
  number: string;
  startWeek: number;
  endWeek: number;
  durationWeeks: number;
  traditionalHours: number;
  aiAssistedHours: number;
  savedHours: number;
  delegation: DelegationLevel;
  riskFlag: "safe" | "caution" | "high-risk";
  gateVi: string;
  gateEn: string;
  gateZh: string;
}

export interface GovernanceSimulation {
  totalWeeks: number;
  totalTraditionalHours: number;
  totalAiHours: number;
  totalSavedHours: number;
  timeSavedPct: number;
  integrityScore: number; // 0-100
  integrityGrade: "A" | "B" | "C" | "D";
  highRiskStages: StageId[];
  sprints: StageSprintRow[];
}

const IRB_SENSITIVE_PATTERNS: { re: RegExp; label: string }[] = [
  { re: /\b(interview|phỏng vấn|访谈|transcript)\b/i, label: "Interview / Transcript" },
  { re: /\b(patient|clinical|medical|hospital|bệnh nhân|lâm sàng|y tế|患者|医院)\b/i, label: "Clinical / Patient Data" },
  { re: /\b(employee|nhân viên|ngân hàng|bank|corporate|doanh nghiệp|员工|银行)\b/i, label: "Employee / Corporate Data" },
  { re: /\b(student|child|minor|sinh viên|học sinh|trẻ em|学生|未成年)\b/i, label: "Student / Vulnerable Group" },
  { re: /\b(survey|khảo sát|bảng hỏi|问卷)\b/i, label: "Human Survey Data" },
];

export function analyzeTopicSignals(
  ctx: ResearchProjectContext
): TopicSignalReport {
  const topic = ctx.topic.trim();
  const wordCount = topic ? topic.split(/\s+/).filter(Boolean).length : 0;

  const detectedMethodCues: TopicSignalReport["detectedMethodCues"] = [];
  if (/\b(sem|pls|cb-sem|mediation|moderation|trung gian|điều tiết|niềm tin|trust|ý định|intention|中介|调节)\b/i.test(topic) || ctx.researchType === "quantitative") {
    detectedMethodCues.push({
      labelVi: "Tính cỡ mẫu PLS-SEM / CB-SEM",
      labelEn: "PLS-SEM / CB-SEM Power Suite",
      labelZh: "PLS-SEM / CB-SEM 样本量计算",
      href: "/phuong-phap-nghien-cuu/tinh-co-mau",
    });
  }
  if (/\b(causal|did|rdd|policy|chính sách|nhân quả|thí nghiệm|rct|esg|因果|政策|实验)\b/i.test(topic)) {
    detectedMethodCues.push({
      labelVi: "Kiểm định Sơ đồ Nhân quả DAG",
      labelEn: "Causal DAG Bad-Control Lab",
      labelZh: "因果图 DAG 控制变量检测",
      href: "/phuong-phap-nghien-cuu/so-do-dag",
    });
  }
  if (/\b(prisma|slr|scoping|bibliometric|tổng quan|trích dẫn|综述|计量)\b/i.test(topic) || ctx.researchType === "slr") {
    detectedMethodCues.push({
      labelVi: "Xưởng PCC, Boolean & PRISMA",
      labelEn: "PCC, Boolean & PRISMA Lab",
      labelZh: "PCC、Boolean 与 PRISMA 实验室",
      href: "/marketing-lab/boolean",
    });
  }
  if (/\b(gioia|grounded|case study|thematic|phỏng vấn|định tính|扎根|案例|访谈)\b/i.test(topic) || ctx.researchType === "qualitative") {
    detectedMethodCues.push({
      labelVi: "Ẩn danh biên bản IRB cục bộ",
      labelEn: "Local IRB PII Transcript Redactor",
      labelZh: "本地 IRB 访谈逐字稿脱敏",
      href: "/ai-nghien-cuu/khai-bao",
    });
  }

  const irbTriggerKeywords = IRB_SENSITIVE_PATTERNS.filter((p) => p.re.test(topic)).map(
    (p) => p.label
  );
  const irbAutoAlert =
    ctx.privacyLevel === "sensitive" ||
    (ctx.privacyLevel === "public" && irbTriggerKeywords.length >= 1);

  // 4-Axis Readiness & Risk Scores
  const automationPotential =
    ctx.researchType === "slr"
      ? 86
      : ctx.researchType === "quantitative"
        ? 78
        : ctx.researchType === "mixed"
          ? 74
          : 64;

  const hallucinationRisk =
    ctx.stageId === "literature" || ctx.stageId === "writing"
      ? 82
      : ctx.stageId === "ideation"
        ? 68
        : ctx.outputGoal === "q1"
          ? 76
          : 62;

  const privacySensitivity =
    ctx.privacyLevel === "sensitive"
      ? 95
      : ctx.privacyLevel === "deidentified"
        ? 55
        : irbTriggerKeywords.length > 0
          ? 72
          : 25;

  const verificationLoad = Math.round(
    (hallucinationRisk * 0.5 + privacySensitivity * 0.35 + (ctx.outputGoal === "q1" ? 90 : 65) * 0.15)
  );

  const smartNextLinks: TopicSignalReport["smartNextLinks"] = [
    {
      labelVi: "Chấm điểm & Gia cố Prompt Q1",
      labelEn: "6-Axis Q1 Prompt Linter",
      labelZh: "6 维 Q1 Prompt 评分加固",
      href: "/ai-nghien-cuu/prompt",
    },
    {
      labelVi: "Kiểm chứng DOI thật & Statcheck",
      labelEn: "Live DOI & Statcheck Auditor",
      labelZh: "真实 DOI 与 Statcheck 审计",
      href: "/ai-nghien-cuu/cam-nang",
    },
    {
      labelVi: "Ước lượng chi phí Token / Batch",
      labelEn: "LLM Token & Batch Simulator",
      labelZh: "LLM Token 与批处理成本模拟",
      href: "/ai-nghien-cuu/cong-cu",
    },
  ];

  return {
    detectedMethodCues: detectedMethodCues.slice(0, 3),
    irbTriggerKeywords,
    irbAutoAlert,
    wordCount,
    automationPotential,
    hallucinationRisk,
    privacySensitivity,
    verificationLoad,
    smartNextLinks,
  };
}

const STAGE_WEIGHTS_BY_TYPE: Record<ResearchProjectContext["researchType"], Record<StageId, number>> = {
  quantitative: { ideation: 0.12, literature: 0.2, methods: 0.3, writing: 0.2, review: 0.1, ethics: 0.08 },
  qualitative: { ideation: 0.12, literature: 0.18, methods: 0.34, writing: 0.2, review: 0.08, ethics: 0.08 },
  mixed: { ideation: 0.1, literature: 0.18, methods: 0.36, writing: 0.18, review: 0.1, ethics: 0.08 },
  slr: { ideation: 0.1, literature: 0.36, methods: 0.2, writing: 0.18, review: 0.08, ethics: 0.08 },
};

const STAGE_GATES: Record<StageId, { vi: string; en: string; zh: string }> = {
  ideation: {
    vi: "Kiểm tra khoảng trống thực bằng Scopus/OpenAlex + Khóa giả thuyết trước (Preregistration)",
    en: "Verify research gap on Scopus/OpenAlex + Lock hypotheses via OSF Preregistration",
    zh: "通过 Scopus/OpenAlex 核实研究空白并完成 OSF 预注册",
  },
  literature: {
    vi: "Đối chiếu 100% DOI trên Crossref/OpenAlex + Đọc toàn văn bài nền tảng (Chống Misattribution)",
    en: "100% Crossref/OpenAlex DOI audit + Full-text check on core claims (Anti-Misattribution)",
    zh: "100% Crossref/OpenAlex DOI 核验 + 核心引文全文忠实度核对",
  },
  methods: {
    vi: "Ẩn danh cục bộ PII (IRB) + Chạy độc lập code R/Python + Đo Cohen's κ / Krippendorff's α ≥ 0.70",
    en: "Local IRB PII redaction + Independent R/Python execution + Cohen's κ / Krippendorff's α ≥ 0.70",
    zh: "本地 IRB PII 脱敏 + 独立运行 R/Python 脚本 + 人机编码 κ / α ≥ 0.70",
  },
  writing: {
    vi: "Chạy Statcheck APA 7th + Kiểm tra Burstiness & xóa sáo ngữ AI + Biên tập giọng học thuật",
    en: "Run APA 7th Statcheck + Burstiness heatmap check + Remove AI cliches & overclaiming",
    zh: "运行 APA 7th Statcheck + 文体突发度热力图检查 + 清除 AI 套话",
  },
  review: {
    vi: "Tuyệt đối KHÔNG tải bản thảo mật của người khác lên AI công cộng + Lập bảng Rebuttal minh bạch",
    en: "NEVER upload confidential peer-review manuscripts to public AI + Build transparent Rebuttal Matrix",
    zh: "严禁将保密审稿稿件上传至公开 AI + 编制透明逐点回复矩阵",
  },
  ethics: {
    vi: "Xuất AI Disclosure theo nhà xuất bản (COPE/ICMJE) + Lưu Prompt Log & Codebook lên OSF",
    en: "Generate publisher AI Disclosure (COPE/ICMJE) + Archive Prompt Log & Codebook on OSF",
    zh: "生成符合出版商规范的 AI 披露声明 + 将 Prompt 日志与编码簿存档于 OSF",
  },
};

export function simulateGovernancePlan(
  ctx: ResearchProjectContext,
  totalWeeks: number,
  delegationMap: DelegationMap
): GovernanceSimulation {
  const weeks = Math.max(4, Math.min(52, Math.round(totalWeeks)));
  const baseHoursPerWeek = ctx.outputGoal === "q1" ? 16 : ctx.outputGoal === "thesis" ? 18 : 12;
  const totalBaseHours = weeks * baseHoursPerWeek;
  const weights = STAGE_WEIGHTS_BY_TYPE[ctx.researchType];

  let cursorWeek = 1;
  let totalTraditionalHours = 0;
  let totalAiHours = 0;
  let integrityPenalty = 0;
  const highRiskStages: StageId[] = [];

  const sprints: StageSprintRow[] = WORKFLOW_STAGES.map((st, idx) => {
    const w = weights[st.id];
    const durationWeeks =
      idx === WORKFLOW_STAGES.length - 1
        ? Math.max(1, weeks - cursorWeek + 1)
        : Math.max(1, Math.round(weeks * w));
    const startWeek = Math.min(weeks, cursorWeek);
    const endWeek = Math.min(weeks, startWeek + durationWeeks - 1);
    cursorWeek = endWeek + 1;

    const delegation = delegationMap[st.id];
    const traditionalHours = Math.max(4, Math.round(totalBaseHours * w));

    // Realistic time-saving multipliers (includes HITL audit overhead!)
    const multiplier =
      delegation === "human-only"
        ? 1.0
        : delegation === "hitl-assist"
          ? st.id === "literature" || st.id === "writing"
            ? 0.72
            : 0.8
          : st.id === "literature" || st.id === "writing"
            ? 0.62
            : 0.75;

    const aiAssistedHours = Math.max(3, Math.round(traditionalHours * multiplier));
    const savedHours = Math.max(0, traditionalHours - aiAssistedHours);
    totalTraditionalHours += traditionalHours;
    totalAiHours += aiAssistedHours;

    // Risk & Integrity Scoring
    let riskFlag: StageSprintRow["riskFlag"] = "safe";
    if (delegation === "heavy-ai") {
      if (st.id === "review" || st.id === "ethics" || (st.id === "methods" && ctx.privacyLevel === "sensitive")) {
        riskFlag = "high-risk";
        integrityPenalty += 22;
        highRiskStages.push(st.id);
      } else {
        riskFlag = "caution";
        integrityPenalty += 10;
      }
    } else if (delegation === "hitl-assist" && st.id === "review") {
      riskFlag = "caution";
      integrityPenalty += 6;
    }

    const gate = STAGE_GATES[st.id];
    return {
      stageId: st.id,
      number: st.number,
      startWeek,
      endWeek,
      durationWeeks: Math.max(1, endWeek - startWeek + 1),
      traditionalHours,
      aiAssistedHours,
      savedHours,
      delegation,
      riskFlag,
      gateVi: gate.vi,
      gateEn: gate.en,
      gateZh: gate.zh,
    };
  });

  const totalSavedHours = Math.max(0, totalTraditionalHours - totalAiHours);
  const timeSavedPct =
    totalTraditionalHours > 0
      ? Math.round((totalSavedHours / totalTraditionalHours) * 100)
      : 0;

  const integrityScore = Math.max(20, Math.min(100, 100 - integrityPenalty));
  const integrityGrade: GovernanceSimulation["integrityGrade"] =
    integrityScore >= 88 ? "A" : integrityScore >= 72 ? "B" : integrityScore >= 55 ? "C" : "D";

  return {
    totalWeeks: weeks,
    totalTraditionalHours,
    totalAiHours,
    totalSavedHours,
    timeSavedPct,
    integrityScore,
    integrityGrade,
    highRiskStages,
    sprints,
  };
}

export function buildGovernanceBlueprintMarkdown(
  ctx: ResearchProjectContext,
  sim: GovernanceSimulation,
  signals: TopicSignalReport,
  checkedStageIds: StageId[],
  lang: SupportedLanguage
): string {
  const title =
    lang === "vi"
      ? "# Bản Thiết kế Quản trị & Lộ trình AI Nghiên cứu (AI Governance Blueprint)"
      : lang === "zh"
        ? "# 科研 AI 治理与全流程排期蓝图 (AI Governance Blueprint)"
        : "# AI Research Governance & Sprint Blueprint";

  return [
    title,
    `- **Date:** ${new Date().toISOString().slice(0, 10)}`,
    `- **Working Topic:** ${ctx.topic || "(Untitled study)"}`,
    `- **Research Type:** ${ctx.researchType} | **Output Goal:** ${ctx.outputGoal} | **Privacy Tier:** ${ctx.privacyLevel}`,
    `- **Project Horizon:** ${sim.totalWeeks} weeks (${sim.totalTraditionalHours}h traditional → ${sim.totalAiHours}h AI-assisted; **${sim.timeSavedPct}% net time saved**)`,
    `- **Q1 Integrity & Compliance Score:** **${sim.integrityScore}/100 (Grade ${sim.integrityGrade})**`,
    `- **IRB Auto-Signals:** ${signals.irbTriggerKeywords.length > 0 ? signals.irbTriggerKeywords.join(", ") : "None detected"}`,
    `- **Completed Verification Gates:** ${checkedStageIds.length}/6 stages`,
    "",
    "## 6-Stage AI Delegation Matrix & Verification Gates",
    "| Stage | Weeks | Delegation | Est. Hours (Trad → AI) | Risk | Mandatory Q1 Verification Gate | Status |",
    "|---|---|---|---|---|---|---|",
    ...sim.sprints.map((s) => {
      const done = checkedStageIds.includes(s.stageId) ? "Done" : "Pending";
      const gate = lang === "vi" ? s.gateVi : lang === "zh" ? s.gateZh : s.gateEn;
      return `| ${s.number}. ${s.stageId} | W${s.startWeek}–W${s.endWeek} | ${s.delegation} | ${s.traditionalHours}h → ${s.aiAssistedHours}h | ${s.riskFlag} | ${gate} | ${done} |`;
    }),
    "",
    "---",
    "_Generated locally via Research Methodology Ecosystem · https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/hoach-dinh_",
  ].join("\n");
}
