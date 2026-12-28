/**
 * Browser-local MCDA Weighted Tool Ranker & Personal AI Stack Coverage Engine
 * for /ai-nghien-cuu/cong-cu.
 */

import type { SupportedLanguage } from "@/lib/i18n";
import {
  AI_TOOLS,
  WORKFLOW_STAGES,
  type AiToolItem,
  type StageId,
} from "@/lib/ai-research-data";

export interface ToolMcdaWeights {
  citation: number; // 1-10
  privacy: number; // 1-10
  cost: number; // 1-10
  coverage: number; // 1-10
  requireDoiGrounded: boolean;
  requireIrbSafe: boolean;
}

export const DEFAULT_TOOL_MCDA_WEIGHTS: ToolMcdaWeights = {
  citation: 9,
  privacy: 8,
  cost: 7,
  coverage: 6,
  requireDoiGrounded: false,
  requireIrbSafe: false,
};

export interface ToolScoredItem {
  tool: AiToolItem;
  totalScore: number; // 0-100
  citationScore: number;
  privacyScore: number;
  costScore: number;
  coverageScore: number;
  estimatedMonthlyUsd: number;
  isIrbSafe: boolean;
}

export interface StackCoverageReport {
  selectedTools: ToolScoredItem[];
  coveredStages: StageId[];
  missingStages: StageId[];
  coveragePct: number;
  estimatedMonthlyProUsd: number;
  unverifiedCitationTools: string[];
  nonIrbTools: string[];
}

function estimateToolSubScores(tool: AiToolItem): {
  citationScore: number;
  privacyScore: number;
  costScore: number;
  coverageScore: number;
  estimatedMonthlyUsd: number;
  isIrbSafe: boolean;
} {
  const citationScore =
    tool.citationReliability === "verified-doi"
      ? 96
      : tool.citationReliability === "grounded-source"
        ? 84
        : 45;

  const privHay = `${tool.dataPrivacyEn} ${tool.dataPrivacyVi}`.toLowerCase();
  const isIrbSafe =
    tool.pricing === "free" && /\b(local|open[- ]source|offline|no training|zero|not used for training|không dùng.*huấn luyện)\b/i.test(privHay)
      ? true
      : /\b(local|offline|enterprise|api|not train|no training|zotero|asreview|notebooklm)\b/i.test(
          `${tool.id} ${privHay}`
        );

  const privacyScore = isIrbSafe ? 92 : /\b(opt-out|paid|team|pro)\b/i.test(privHay) ? 68 : 48;

  const costScore = tool.pricing === "free" ? 100 : tool.pricing === "freemium" ? 76 : 45;
  const estimatedMonthlyUsd = tool.pricing === "free" ? 0 : tool.pricing === "freemium" ? 15 : 20;

  const coverageScore = Math.min(100, Math.round((tool.stageIds.length / 4) * 100));

  return {
    citationScore,
    privacyScore,
    costScore,
    coverageScore,
    estimatedMonthlyUsd,
    isIrbSafe,
  };
}

export function scoreAllToolsMcda(weights: ToolMcdaWeights): ToolScoredItem[] {
  const wSum = Math.max(
    1,
    weights.citation + weights.privacy + weights.cost + weights.coverage
  );

  return AI_TOOLS.map((tool) => {
    const sub = estimateToolSubScores(tool);
    const totalScore = Math.round(
      (sub.citationScore * weights.citation +
        sub.privacyScore * weights.privacy +
        sub.costScore * weights.cost +
        sub.coverageScore * weights.coverage) /
        wSum
    );
    return {
      tool,
      totalScore,
      ...sub,
    };
  })
    .filter((item) => {
      if (weights.requireDoiGrounded && item.tool.citationReliability !== "verified-doi") {
        return false;
      }
      if (weights.requireIrbSafe && !item.isIrbSafe) {
        return false;
      }
      return true;
    })
    .sort((a, b) => b.totalScore - a.totalScore);
}

export function analyzePersonalStack(
  selectedIds: string[],
  scoredAll: ToolScoredItem[]
): StackCoverageReport {
  const map = new Map(scoredAll.map((s) => [s.tool.id, s]));
  const selectedTools: ToolScoredItem[] = [];
  for (const id of selectedIds) {
    const found = map.get(id);
    if (found) selectedTools.push(found);
    else {
      const rawTool = AI_TOOLS.find((t) => t.id === id);
      if (rawTool) {
        const sub = estimateToolSubScores(rawTool);
        selectedTools.push({
          tool: rawTool,
          totalScore: Math.round((sub.citationScore + sub.privacyScore + sub.costScore + sub.coverageScore) / 4),
          ...sub,
        });
      }
    }
  }

  const coveredSet = new Set<StageId>();
  for (const st of selectedTools) {
    for (const sid of st.tool.stageIds) coveredSet.add(sid);
  }

  const coveredStages = WORKFLOW_STAGES.map((s) => s.id).filter((id) => coveredSet.has(id));
  const missingStages = WORKFLOW_STAGES.map((s) => s.id).filter((id) => !coveredSet.has(id));
  const coveragePct = Math.round((coveredStages.length / WORKFLOW_STAGES.length) * 100);
  const estimatedMonthlyProUsd = selectedTools.reduce(
    (sum, item) => sum + item.estimatedMonthlyUsd,
    0
  );
  const unverifiedCitationTools = selectedTools
    .filter(
      (s) =>
        s.tool.citationReliability !== "verified-doi" &&
        s.tool.citationReliability !== "grounded-source"
    )
    .map((s) => s.tool.name);
  const nonIrbTools = selectedTools
    .filter((s) => !s.isIrbSafe)
    .map((s) => s.tool.name);

  return {
    selectedTools,
    coveredStages,
    missingStages,
    coveragePct,
    estimatedMonthlyProUsd,
    unverifiedCitationTools,
    nonIrbTools,
  };
}

export function buildToolStackProtocolMarkdown(
  report: StackCoverageReport,
  weights: ToolMcdaWeights,
  lang: SupportedLanguage
): string {
  const title =
    lang === "vi"
      ? "# Hồ sơ Bộ Công cụ AI Nghiên cứu Cá nhân (MCDA Stack Protocol)"
      : lang === "zh"
        ? "# 个人科研 AI 工具组合评估方案 (MCDA Stack Protocol)"
        : "# Personal AI Research Tool Stack Protocol (MCDA)";

  return [
    title,
    `- **Generated:** ${new Date().toISOString().slice(0, 10)}`,
    `- **MCDA Weights:** Citation=${weights.citation}/10 · Privacy=${weights.privacy}/10 · Cost=${weights.cost}/10 · Coverage=${weights.coverage}/10`,
    `- **6-Stage Coverage:** ${report.coveredStages.length}/6 stages (${report.coveragePct}%)`,
    `- **Estimated Pro Budget:** $${report.estimatedMonthlyProUsd}/month (Free tiers available for most tools)`,
    "",
    "## Selected AI Tool Stack",
    "| Tool | MCDA Score | Citation | Privacy | Est. Cost | Covered Stages |",
    "|---|---|---|---|---|---|",
    ...report.selectedTools.map(
      (s) =>
        `| ${s.tool.name} | ${s.totalScore}/100 | ${s.tool.citationReliability} | ${s.isIrbSafe ? "IRB-Safer" : "Public/Opt-out"} | $${s.estimatedMonthlyUsd}/mo | ${s.tool.stageIds.join(", ")} |`
    ),
    "",
    report.missingStages.length > 0
      ? `- **Uncovered Stages:** ${report.missingStages.join(", ")}`
      : "- **Coverage Status:** Full 6-stage coverage achieved!",
    report.unverifiedCitationTools.length > 0
      ? `- **Citation Audit Gate Required For:** ${report.unverifiedCitationTools.join(", ")}`
      : "- **Citation Risk:** Low (all selected tools are DOI/Source grounded).",
    "",
    "---",
    "_Generated locally via Research Methodology Ecosystem · https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/cong-cu_",
  ].join("\n");
}
