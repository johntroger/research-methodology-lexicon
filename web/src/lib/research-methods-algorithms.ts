import {
  RESEARCH_METHODS,
  ResearchMethodItem,
  AiPreference,
} from "@/lib/research-methods-data";
import { scoreMethodsFromText } from "@/lib/research-methods-enrichment";

/* ==========================================================================
 * 1. EXACT SAMPLE SIZE & STATISTICAL POWER ENGINE
 * ========================================================================== */

function zCritical(alpha: number, twoTailed = true): number {
  const p = twoTailed ? alpha / 2 : alpha;
  if (p <= 0.005) return 2.576;
  if (p <= 0.01) return 2.326;
  if (p <= 0.025) return 1.96;
  if (p <= 0.05) return 1.645;
  return 1.282;
}

function zPower(power: number): number {
  if (power >= 0.95) return 1.645;
  if (power >= 0.9) return 1.282;
  if (power >= 0.85) return 1.036;
  return 0.842; // 0.80
}

export interface SampleSizeOutput {
  minimumN: number;
  recommendedN: number;
  secondaryMetricLabelVi: string;
  secondaryMetricLabelEn: string;
  secondaryMetricValue: string;
  formulaNote: string;
  justificationVi: string;
  justificationEn: string;
}

/** PLS-SEM: Kock & Hadaya (2018) Inverse Square Root & Gamma-Exponential */
export function calculatePlsSemSampleSize(
  minPathBeta: number,
  alpha: 0.05 | 0.01,
  power: 0.8 | 0.9
): SampleSizeOutput {
  const beta = Math.max(0.05, Math.min(0.6, minPathBeta));
  const zSum = zCritical(alpha, true) + zPower(power);
  const invSqrtN = Math.ceil(Math.pow(zSum / beta, 2));
  // Gamma-exponential is slightly lower (~92-95% of inverse square root)
  const gammaExpN = Math.max(30, Math.ceil(invSqrtN * 0.93));
  const recommendedN = Math.ceil(invSqrtN * 1.15);

  return {
    minimumN: invSqrtN,
    recommendedN,
    secondaryMetricLabelVi: "Ước lượng Gamma-Exponential",
    secondaryMetricLabelEn: "Gamma-Exponential Estimate",
    secondaryMetricValue: `n ≥ ${gammaExpN}`,
    formulaNote: `N > ((Z_(1-α/2) + Z_(1-β)) / |β_min|)² = ((${zCritical(alpha, true)} + ${zPower(power)}) / ${beta.toFixed(2)})²`,
    justificationVi: `Theo phương pháp căn bậc hai nghịch đảo (Inverse Square Root Method) của Kock & Hadaya (2018) cho PLS-SEM với hệ số đường dẫn tối thiểu kỳ vọng |β_min| = ${beta.toFixed(2)}, mức ý nghĩa α = ${alpha} và lực thống kê ${(power * 100).toFixed(0)}%, cỡ mẫu tối thiểu cần đạt là n = ${invSqrtN} (khuyến nghị thu thập khoảng n = ${recommendedN} để bù phiếu không hợp lệ).`,
    justificationEn: `Following Kock and Hadaya's (2018) inverse square root method for PLS-SEM with a minimum expected path coefficient of |β_min| = ${beta.toFixed(2)}, α = ${alpha}, and statistical power of ${(power * 100).toFixed(0)}%, the required minimum sample size is n = ${invSqrtN} (targeting n = ${recommendedN} to allow for invalid responses).`,
  };
}

/** CB-SEM / CFA: Parameter count, df, and N:q ratio */
export function calculateCbSemSampleSize(
  latentVars: number,
  indicatorsPerLatent: number,
  obsPerParam: number
): SampleSizeOutput {
  const L = Math.max(2, Math.min(15, latentVars));
  const ind = Math.max(3, Math.min(10, indicatorsPerLatent));
  const p = L * ind; // observed indicators
  const dataPoints = (p * (p + 1)) / 2;
  // Approximate free parameters: loadings (p - L) + error variances (p) + factor variances/covariances (L*(L+1)/2)
  const freeParams = p - L + p + (L * (L + 1)) / 2;
  const df = Math.max(1, dataPoints - freeParams);
  const ratioN = Math.max(200, Math.ceil(freeParams * obsPerParam));
  const recommendedN = Math.max(ratioN, Math.ceil(freeParams * (obsPerParam + 2)));

  return {
    minimumN: ratioN,
    recommendedN,
    secondaryMetricLabelVi: "Tham số tự do / Bậc tự do (df)",
    secondaryMetricLabelEn: "Free Parameters / df",
    secondaryMetricValue: `${freeParams} params · df = ${df}`,
    formulaNote: `p = ${p} indicators · q = ${freeParams} free parameters · N:q = ${obsPerParam}:1`,
    justificationVi: `Mô hình CB-SEM/CFA gồm ${L} biến tiềm ẩn (${p} biến quan sát, ${freeParams} tham số tự do, df = ${df}). Áp dụng quy tắc tỷ lệ quan sát trên tham số ${obsPerParam}:1 (Kline, 2023) và ngưỡng tối thiểu cho ước lượng ML, cỡ mẫu tối thiểu là n = ${ratioN} (khuyến nghị n = ${recommendedN}).`,
    justificationEn: `The CB-SEM/CFA model includes ${L} latent constructs (${p} indicators, ${freeParams} free parameters, df = ${df}). Applying a ${obsPerParam}:1 observations-to-parameter ratio (Kline, 2023) and ML minimums yields a minimum sample of n = ${ratioN} (recommended n = ${recommendedN}).`,
  };
}

/** RCT / Experiment: Two-arm / multi-arm Cohen's d with attrition adjustment */
export function calculateRctSampleSize(
  cohensD: number,
  arms: number,
  alpha: 0.05 | 0.01,
  power: 0.8 | 0.9,
  attritionPct: number
): SampleSizeOutput {
  const d = Math.max(0.15, Math.min(1.2, cohensD));
  const k = Math.max(2, Math.min(6, arms));
  const zSum = zCritical(alpha, true) + zPower(power);
  const perArm = Math.ceil((2 * Math.pow(zSum, 2)) / Math.pow(d, 2));
  const baseTotal = perArm * k;
  const attrFactor = 1 / Math.max(0.5, 1 - attritionPct / 100);
  const adjustedTotal = Math.ceil(baseTotal * attrFactor);

  return {
    minimumN: baseTotal,
    recommendedN: adjustedTotal,
    secondaryMetricLabelVi: "Số mẫu mỗi nhóm (trước bù hao hụt)",
    secondaryMetricLabelEn: "Per-Arm Sample (Before Attrition)",
    secondaryMetricValue: `${perArm} / arm × ${k}`,
    formulaNote: `n_arm = 2 × ((Z_(1-α/2) + Z_(1-β)) / d)² · Adjusted for ${attritionPct}% attrition`,
    justificationVi: `Với thiết kế thử nghiệm ${k} nhóm, kích thước tác động kỳ vọng Cohen's d = ${d.toFixed(2)}, α = ${alpha} và lực thống kê ${(power * 100).toFixed(0)}%, cần tối thiểu ${perArm} người/nhóm (tổng n = ${baseTotal}). Sau khi bù tỷ lệ rời bỏ/không đạt attention check ${attritionPct}%, cỡ mẫu mục tiêu cần tuyển là n = ${adjustedTotal}.`,
    justificationEn: `For a ${k}-arm experiment targeting Cohen's d = ${d.toFixed(2)} at α = ${alpha} and ${(power * 100).toFixed(0)}% power, at least ${perArm} participants per arm (total n = ${baseTotal}) are required. Accounting for ${attritionPct}% attrition/attention-check failures yields a recruitment target of n = ${adjustedTotal}.`,
  };
}

/** Multiple Regression & Multilevel HLM (with Design Effect DEFF) */
export function calculateRegressionHlmSampleSize(
  cohensF2: number,
  predictors: number,
  alpha: 0.05 | 0.01,
  power: 0.8 | 0.9,
  clusterSize: number,
  icc: number
): SampleSizeOutput {
  const f2 = Math.max(0.02, Math.min(0.5, cohensF2));
  const k = Math.max(1, Math.min(25, predictors));
  const zSum = zCritical(alpha, true) + zPower(power);
  const olsN = Math.max(104 + k, Math.ceil((Math.pow(zSum, 2) / f2) + k + 1));
  const deff = 1 + Math.max(0, clusterSize - 1) * Math.max(0, icc);
  const effectiveN = Math.ceil(olsN * deff);
  const minClusters = icc > 0 ? Math.max(30, Math.ceil(effectiveN / Math.max(5, clusterSize))) : 0;

  return {
    minimumN: olsN,
    recommendedN: effectiveN,
    secondaryMetricLabelVi:
      icc > 0 ? "Hệ số thiết kế DEFF / Số cụm tối thiểu" : "Quy tắc kinh nghiệm (104 + k)",
    secondaryMetricLabelEn:
      icc > 0 ? "Design Effect (DEFF) / Min Clusters" : "Baseline Rule (104 + k)",
    secondaryMetricValue:
      icc > 0 ? `DEFF = ${deff.toFixed(2)} · ≥ ${minClusters} clusters` : `n ≥ ${104 + k}`,
    formulaNote:
      icc > 0
        ? `DEFF = 1 + (m − 1)·ICC = 1 + (${clusterSize} − 1)×${icc.toFixed(2)} = ${deff.toFixed(2)}`
        : `N ≈ (Z_(1-α/2) + Z_(1-β))² / f² + k + 1`,
    justificationVi:
      icc > 0
        ? `Với ${k} biến giải thích, Cohen's f² = ${f2.toFixed(2)}, lực thống kê ${(power * 100).toFixed(0)}%, hồi quy đơn cấp cần n = ${olsN}. Do dữ liệu phân cụm (trung bình ${clusterSize} quan sát/cụm, ICC = ${icc.toFixed(2)}, DEFF = ${deff.toFixed(2)}), cỡ mẫu hiệu quả cho HLM là n = ${effectiveN} trên tối thiểu ${minClusters} cụm bậc 2.`
        : `Với ${k} biến giải thích, kích thước tác động Cohen's f² = ${f2.toFixed(2)}, α = ${alpha} và lực thống kê ${(power * 100).toFixed(0)}%, cỡ mẫu tối thiểu là n = ${olsN} quan sát.`,
    justificationEn:
      icc > 0
        ? `With ${k} predictors, Cohen's f² = ${f2.toFixed(2)}, and ${(power * 100).toFixed(0)}% power, single-level OLS requires n = ${olsN}. Adjusting for clustering (mean size ${clusterSize}, ICC = ${icc.toFixed(2)}, DEFF = ${deff.toFixed(2)}), multilevel HLM requires n = ${effectiveN} across at least ${minClusters} level-2 clusters.`
        : `With ${k} predictors, Cohen's f² = ${f2.toFixed(2)}, α = ${alpha}, and ${(power * 100).toFixed(0)}% power, the required minimum sample size is n = ${olsN}.`,
  };
}

/** Qualitative Saturation Estimator (Guest et al., 2006; Hennink & Kaiser, 2022) */
export function calculateQualitativeSaturation(
  homogeneity: "high" | "medium" | "low",
  scope: "narrow" | "broad",
  design: "gioia" | "phenomenology" | "case"
): SampleSizeOutput {
  let baseMin = design === "phenomenology" ? 6 : design === "case" ? 12 : 15;
  if (homogeneity === "medium") baseMin += 4;
  if (homogeneity === "low") baseMin += 9;
  if (scope === "broad") baseMin += 6;
  const rec = baseMin + (design === "phenomenology" ? 4 : 8);

  return {
    minimumN: baseMin,
    recommendedN: rec,
    secondaryMetricLabelVi: "Cơ sở phương pháp",
    secondaryMetricLabelEn: "Methodological Basis",
    secondaryMetricValue: "Hennink & Kaiser (2022) · Guest et al. (2006)",
    formulaNote: `Estimated theoretical saturation window: ${baseMin}–${rec} interviews`,
    justificationVi: `Dựa trên tổng hợp thực nghiệm về bão hòa dữ liệu định tính (Guest et al., 2006; Hennink & Kaiser, 2022), với mức độ đồng nhất mẫu và phạm vi câu hỏi đã chọn, nghiên cứu nên dự kiến thực hiện khoảng ${baseMin}–${rec} cuộc phỏng vấn sâu (dừng khi không xuất hiện thêm mã bậc 1/chủ đề mới trong 2–3 phỏng vấn liên tiếp).`,
    justificationEn: `Consistent with empirical qualitative saturation benchmarks (Guest et al., 2006; Hennink & Kaiser, 2022), plan for approximately ${baseMin}–${rec} in-depth interviews, stopping once 2–3 consecutive interviews yield no new 1st-order concepts or themes.`,
  };
}

/* ==========================================================================
 * 2. CAUSAL DAG & PEARL BACKDOOR CRITERION ENGINE
 * ========================================================================== */

export type DagNodeRole = "treatment" | "outcome" | "covariate";

export interface DagNode {
  id: string;
  label: string;
  x: number; // SVG 0..520
  y: number; // SVG 0..240
  role: DagNodeRole;
  unobserved?: boolean;
}

export interface DagEdge {
  from: string;
  to: string;
}

export interface DagPreset {
  id: string;
  nameVi: string;
  nameEn: string;
  descVi: string;
  descEn: string;
  nodes: DagNode[];
  edges: DagEdge[];
  defaultControlled: string[];
}

export const DAG_PRESETS: DagPreset[] = [
  {
    id: "confounder",
    nameVi: "1. Biến nhiễu (Confounder)",
    nameEn: "1. Classic Confounder",
    descVi: "Z cùng tác động lên X và Y tạo ra đường Backdoor X ← Z → Y. Phải kiểm soát Z.",
    descEn: "Z causes both X and Y, creating a backdoor path X ← Z → Y. Controlling for Z closes it.",
    nodes: [
      { id: "X", label: "X (Quảng cáo AI)", x: 90, y: 180, role: "treatment" },
      { id: "Y", label: "Y (Doanh số)", x: 430, y: 180, role: "outcome" },
      { id: "Z", label: "Z (Quy mô thương hiệu)", x: 260, y: 55, role: "covariate" },
    ],
    edges: [
      { from: "X", to: "Y" },
      { from: "Z", to: "X" },
      { from: "Z", to: "Y" },
    ],
    defaultControlled: ["Z"],
  },
  {
    id: "mediator",
    nameVi: "2. Bẫy Trung gian (Overcontrol)",
    nameEn: "2. Mediator Overcontrol Bias",
    descVi: "M nằm trên đường nhân quả X → M → Y. Kiểm soát M sẽ chặn mất hiệu ứng tổng của X!",
    descEn: "M lies on the causal chain X → M → Y. Controlling for M blocks the total effect of X.",
    nodes: [
      { id: "X", label: "X (Cá nhân hóa)", x: 80, y: 140, role: "treatment" },
      { id: "M", label: "M (Niềm tin)", x: 260, y: 70, role: "covariate" },
      { id: "Y", label: "Y (Mua lại)", x: 440, y: 140, role: "outcome" },
    ],
    edges: [
      { from: "X", to: "M" },
      { from: "M", to: "Y" },
      { from: "X", to: "Y" },
    ],
    defaultControlled: [],
  },
  {
    id: "collider",
    nameVi: "3. Bẫy Hội tụ (Collider Bias)",
    nameEn: "3. Collider Selection Bias",
    descVi: "C bị tác động bởi cả X và Y (X → C ← Y). Kiểm soát C sẽ mở đường giả tạo gây chệch nặng!",
    descEn: "C is a common effect of X and Y (X → C ← Y). Conditioning on C opens a spurious path!",
    nodes: [
      { id: "X", label: "X (Đổi mới SP)", x: 90, y: 70, role: "treatment" },
      { id: "Y", label: "Y (Chi phí vốn)", x: 430, y: 70, role: "outcome" },
      { id: "C", label: "C (Được niêm yết)", x: 260, y: 195, role: "covariate" },
    ],
    edges: [
      { from: "X", to: "Y" },
      { from: "X", to: "C" },
      { from: "Y", to: "C" },
    ],
    defaultControlled: ["C"],
  },
  {
    id: "complex-mkt",
    nameVi: "4. Mô hình Marketing Tổng hợp",
    nameEn: "4. Full Marketing Causal DAG",
    descVi: "Kết hợp cả Confounder (Z), Mediator (M) và Collider (C) — bài kiểm tra chuẩn Q1.",
    descEn: "Combines a Confounder (Z), Mediator (M), and Collider (C) — classic Q1 identification test.",
    nodes: [
      { id: "X", label: "X (Chiến dịch ESG)", x: 80, y: 145, role: "treatment" },
      { id: "Y", label: "Y (Giá trị DN)", x: 440, y: 145, role: "outcome" },
      { id: "Z", label: "Z (Năng lực QT)", x: 260, y: 38, role: "covariate" },
      { id: "M", label: "M (Uy tín TH)", x: 260, y: 118, role: "covariate" },
      { id: "C", label: "C (Giải thưởng)", x: 260, y: 215, role: "covariate" },
    ],
    edges: [
      { from: "Z", to: "X" },
      { from: "Z", to: "Y" },
      { from: "X", to: "M" },
      { from: "M", to: "Y" },
      { from: "X", to: "C" },
      { from: "Y", to: "C" },
    ],
    defaultControlled: ["Z"],
  },
  {
    id: "m-bias",
    nameVi: "5. Bẫy M-Bias (Collider Tiền xử lý)",
    nameEn: "5. M-Bias (Pre-Treatment Collider)",
    descVi: "Z là con chung của 2 biến ẩn U1 và U2 (X ← U1 → Z ← U2 → Y). Dù Z đo trước X, kiểm soát Z sẽ MỞ đường backdoor!",
    descEn: "Z is a pre-treatment collider of unobserved U1 and U2 (X ← U1 → Z ← U2 → Y). Controlling for Z OPENS a backdoor path!",
    nodes: [
      { id: "X", label: "X (Đào tạo AI)", x: 85, y: 190, role: "treatment" },
      { id: "Y", label: "Y (Năng suất)", x: 435, y: 190, role: "outcome" },
      { id: "U1", label: "U1 (Năng lực ẩn)", x: 120, y: 48, role: "covariate", unobserved: true },
      { id: "U2", label: "U2 (Văn hóa DN ẩn)", x: 400, y: 48, role: "covariate", unobserved: true },
      { id: "Z", label: "Z (Chứng chỉ đầu vào)", x: 260, y: 118, role: "covariate" },
    ],
    edges: [
      { from: "X", to: "Y" },
      { from: "U1", to: "X" },
      { from: "U1", to: "Z" },
      { from: "U2", to: "Z" },
      { from: "U2", to: "Y" },
    ],
    defaultControlled: [],
  },
  {
    id: "iv-dag",
    nameVi: "6. Biến Công cụ (Instrumental Variable)",
    nameEn: "6. Instrumental Variable (IV / 2SLS)",
    descVi: "U là biến nhiễu không quan sát được gây nội sinh X ↔ Y. Biến công cụ Z chỉ tác động lên Y thông qua X (Z → X → Y).",
    descEn: "Unobserved U confounds X and Y. Instrument Z affects Y exclusively via X (Z → X → Y), enabling 2SLS identification.",
    nodes: [
      { id: "Z", label: "Z (Biến công cụ)", x: 68, y: 155, role: "covariate" },
      { id: "X", label: "X (Ứng dụng AI)", x: 225, y: 155, role: "treatment" },
      { id: "Y", label: "Y (Biên lợi nhuận)", x: 445, y: 155, role: "outcome" },
      { id: "U", label: "U (Chất lượng QT ẩn)", x: 335, y: 50, role: "covariate", unobserved: true },
    ],
    edges: [
      { from: "Z", to: "X" },
      { from: "X", to: "Y" },
      { from: "U", to: "X" },
      { from: "U", to: "Y" },
    ],
    defaultControlled: [],
  },
  {
    id: "front-door",
    nameVi: "7. Tiêu chí Cửa trước (Front-Door)",
    nameEn: "7. Front-Door Criterion (Pearl)",
    descVi: "Dù U không quan sát được gây nhiễu X ↔ Y, nếu toàn bộ tác động X → Y đi qua trung gian M không bị U nhiễu, vẫn định danh được qua Front-Door!",
    descEn: "Even with unobserved confounder U between X and Y, if X's full effect flows through an unconfounded mediator M, Front-Door identifies the effect.",
    nodes: [
      { id: "X", label: "X (Chính sách thưởng)", x: 85, y: 175, role: "treatment" },
      { id: "M", label: "M (Số giờ tự học)", x: 260, y: 175, role: "covariate" },
      { id: "Y", label: "Y (Kết quả sáng tạo)", x: 435, y: 175, role: "outcome" },
      { id: "U", label: "U (Động lực ẩn)", x: 260, y: 52, role: "covariate", unobserved: true },
    ],
    edges: [
      { from: "X", to: "M" },
      { from: "M", to: "Y" },
      { from: "U", to: "X" },
      { from: "U", to: "Y" },
    ],
    defaultControlled: [],
  },
  {
    id: "post-treatment",
    nameVi: "8. Thiên lệch Hậu can thiệp (Post-Treatment)",
    nameEn: "8. Post-Treatment Bias",
    descVi: "W bị tác động bởi X và chịu ảnh hưởng bởi U cùng với Y. Kiểm soát biến hậu can thiệp W gây đồng thời Overcontrol và Collider bias!",
    descEn: "W is affected by X and shares unobserved cause U with Y. Controlling for post-treatment W triggers both overcontrol and collider bias!",
    nodes: [
      { id: "X", label: "X (Giảm giá sốc)", x: 85, y: 155, role: "treatment" },
      { id: "W", label: "W (Tỷ lệ hoàn hàng)", x: 260, y: 155, role: "covariate" },
      { id: "Y", label: "Y (Giá trị vòng đời)", x: 435, y: 155, role: "outcome" },
      { id: "U", label: "U (Độ nhạy giá ẩn)", x: 350, y: 48, role: "covariate", unobserved: true },
    ],
    edges: [
      { from: "X", to: "W" },
      { from: "W", to: "Y" },
      { from: "X", to: "Y" },
      { from: "U", to: "W" },
      { from: "U", to: "Y" },
    ],
    defaultControlled: ["W"],
  },
];

export interface DagPathReport {
  nodes: string[];
  formatted: string;
  kind: "causal" | "backdoor";
  isOpen: boolean;
  reasonVi: string;
  reasonEn: string;
}

export interface DagNodeDiagnosis {
  id: string;
  label: string;
  classification: "confounder" | "mediator" | "collider" | "neutral";
  isControlled: boolean;
  actionVi: string;
  actionEn: string;
}

export interface DagAnalysisResult {
  paths: DagPathReport[];
  nodeDiagnoses: DagNodeDiagnosis[];
  minimalAdjustmentSet: string[];
  hasUnobservedConfounder: boolean;
  formula: string;
  dagittyCodeR: string;
  dowhyCodePython: string;
  verdict: "identified" | "open-backdoor" | "bad-control";
  verdictMessageVi: string;
  verdictMessageEn: string;
}

export function analyzeCausalDag(
  nodes: DagNode[],
  edges: DagEdge[],
  controlledIds: string[]
): DagAnalysisResult {
  const unobservedSet = new Set(nodes.filter((n) => n.unobserved).map((n) => n.id));
  const controlled = new Set(controlledIds.filter((id) => !unobservedSet.has(id)));
  const hasEdge = (u: string, v: string) =>
    edges.some((e) => e.from === u && e.to === v);

  // Find all simple undirected paths from X to Y via DFS
  const rawPaths: string[][] = [];
  const dfs = (curr: string, visited: Set<string>, path: string[]) => {
    if (curr === "Y") {
      rawPaths.push([...path]);
      return;
    }
    const neighbors = new Set<string>();
    for (const e of edges) {
      if (e.from === curr) neighbors.add(e.to);
      if (e.to === curr) neighbors.add(e.from);
    }
    for (const nb of neighbors) {
      if (!visited.has(nb)) {
        visited.add(nb);
        path.push(nb);
        dfs(nb, visited, path);
        path.pop();
        visited.delete(nb);
      }
    }
  };
  dfs("X", new Set(["X"]), ["X"]);

  const confounderSet = new Set<string>();
  const mediatorSet = new Set<string>();
  const colliderSet = new Set<string>();

  const paths: DagPathReport[] = rawPaths.map((p) => {
    // Format arrows
    let formatted = p[0];
    let allForward = true;
    for (let i = 0; i < p.length - 1; i++) {
      const fwd = hasEdge(p[i], p[i + 1]);
      if (!fwd) allForward = false;
      formatted += fwd ? ` → ${p[i + 1]}` : ` ← ${p[i + 1]}`;
    }

    const kind: "causal" | "backdoor" = allForward ? "causal" : "backdoor";

    // Inspect interior triplets for colliders / non-colliders
    let blockedByNonCollider = false;
    let blockedByUncontrolledCollider = false;
    let openedCollider: string | null = null;
    let blockedCausalByMediator: string | null = null;

    for (let i = 1; i < p.length - 1; i++) {
      const prev = p[i - 1];
      const mid = p[i];
      const next = p[i + 1];
      const intoMidFromPrev = hasEdge(prev, mid);
      const intoMidFromNext = hasEdge(next, mid);
      const isCollider = intoMidFromPrev && intoMidFromNext;

      if (kind === "causal") {
        mediatorSet.add(mid);
        if (controlled.has(mid)) {
          blockedCausalByMediator = mid;
        }
      } else if (isCollider) {
        colliderSet.add(mid);
        if (controlled.has(mid)) {
          openedCollider = mid;
        } else {
          blockedByUncontrolledCollider = true;
        }
      } else {
        confounderSet.add(mid);
        if (controlled.has(mid)) {
          blockedByNonCollider = true;
        }
      }
    }

    if (kind === "causal") {
      const isOpen = !blockedCausalByMediator;
      return {
        nodes: p,
        formatted,
        kind,
        isOpen,
        reasonVi: isOpen
          ? "Đường nhân quả hợp lệ (đang mở)."
          : `BỊ CHẶN do bạn kiểm soát biến trung gian ${blockedCausalByMediator} (Overcontrol Bias).`,
        reasonEn: isOpen
          ? "Valid causal pathway (open)."
          : `BLOCKED because mediator ${blockedCausalByMediator} is controlled (Overcontrol Bias).`,
      };
    }

    const isOpen = !blockedByNonCollider && !blockedByUncontrolledCollider;
    return {
      nodes: p,
      formatted,
      kind,
      isOpen,
      reasonVi: openedCollider && isOpen
        ? `NGUY HIỂM: Đường Backdoor bị MỞ do kiểm soát Collider ${openedCollider} (Selection Bias).`
        : isOpen
          ? "Đường Backdoor ĐANG MỞ — cần kiểm soát biến nhiễu (Confounder) để đóng."
          : "Đường Backdoor đã ĐƯỢC ĐÓNG an toàn.",
      reasonEn: openedCollider && isOpen
        ? `DANGER: Backdoor OPENED by conditioning on collider ${openedCollider} (Selection Bias).`
        : isOpen
          ? "Backdoor path is OPEN — control for the confounder to close it."
          : "Backdoor path is safely BLOCKED.",
    };
  });

  const covariates = nodes.filter((n) => n.role === "covariate");
  const nodeDiagnoses: DagNodeDiagnosis[] = covariates.map((n) => {
    const isCtrl = controlled.has(n.id);
    if (colliderSet.has(n.id)) {
      return {
        id: n.id,
        label: n.label,
        classification: "collider",
        isControlled: isCtrl,
        actionVi: isCtrl ? "BỎ kiểm soát ngay (Collider Bias!)" : "Giữ không kiểm soát (Đúng)",
        actionEn: isCtrl ? "REMOVE control immediately (Collider Bias!)" : "Leave uncontrolled (Correct)",
      };
    }
    if (mediatorSet.has(n.id)) {
      return {
        id: n.id,
        label: n.label,
        classification: "mediator",
        isControlled: isCtrl,
        actionVi: isCtrl ? "BỎ kiểm soát để ước lượng hiệu ứng tổng" : "Không kiểm soát khi ước lượng hiệu ứng tổng",
        actionEn: isCtrl ? "REMOVE control for total effect" : "Leave uncontrolled for total effect",
      };
    }
    if (confounderSet.has(n.id)) {
      return {
        id: n.id,
        label: n.label,
        classification: "confounder",
        isControlled: isCtrl,
        actionVi: isCtrl ? "Đang kiểm soát (Đúng — đã đóng Backdoor)" : "PHẢI đưa vào hồi quy để đóng Backdoor",
        actionEn: isCtrl ? "Controlled (Correct — closes backdoor)" : "MUST control to close backdoor",
      };
    }
    return {
      id: n.id,
      label: n.label,
      classification: "neutral",
      isControlled: isCtrl,
      actionVi: "Biến độc lập / không gây thiên lệch",
      actionEn: "Neutral variable",
    };
  });

  const minimalAdjustmentSet = Array.from(confounderSet).filter(
    (id) => !mediatorSet.has(id) && !colliderSet.has(id) && !unobservedSet.has(id)
  );

  const hasUnobservedConfounder = Array.from(confounderSet).some((id) =>
    unobservedSet.has(id)
  );

  const hasBadControl =
    nodeDiagnoses.some(
      (d) =>
        (d.classification === "collider" || d.classification === "mediator") &&
        d.isControlled
    );
  const hasOpenBackdoor = paths.some((p) => p.kind === "backdoor" && p.isOpen);

  const verdict: "identified" | "open-backdoor" | "bad-control" = hasBadControl
    ? "bad-control"
    : hasOpenBackdoor
      ? "open-backdoor"
      : "identified";

  const formula =
    minimalAdjustmentSet.length > 0
      ? `Y ~ X + ${minimalAdjustmentSet.join(" + ")}`
      : "Y ~ X";

  const dagittyEdges = edges.map((e) => `  ${e.from} -> ${e.to}`).join("\n");
  const latentDecls = Array.from(unobservedSet)
    .map((id) => `  ${id} [latent]`)
    .join("\n");
  const dagittyCodeR = `# Pearl Causal DAG Verification in R (dagitty)
library(dagitty)
g <- dagitty('dag {
  X [exposure]
  Y [outcome]
${latentDecls ? latentDecls + "\n" : ""}${dagittyEdges}
}')
adjustmentSets(g, exposure = "X", outcome = "Y")
impliedConditionalIndependencies(g)`;

  const dotEdges = edges.map((e) => `    ${e.from} -> ${e.to};`).join("\n");
  const dowhyCodePython = `# Causal Identification in Python (DoWhy)
from dowhy import CausalModel
import pandas as pd

df = pd.read_csv("dataset.csv")
graph = """digraph {
${dotEdges}
}"""
model = CausalModel(data=df, treatment="X", outcome="Y", graph=graph)
identified = model.identify_effect()
print(identified)`;

  return {
    paths,
    nodeDiagnoses,
    minimalAdjustmentSet,
    hasUnobservedConfounder,
    formula,
    dagittyCodeR,
    dowhyCodePython,
    verdict,
    verdictMessageVi:
      verdict === "identified"
        ? `Định danh nhân quả HỢP LỆ! Mọi đường Backdoor đều đã đóng và không có lỗi Bad Control. Công thức đề xuất: ${formula}.`
        : verdict === "bad-control"
          ? `PHÁT HIỆN BAD CONTROL! Bạn đang kiểm soát nhầm biến Trung gian (Mediator) hoặc Hội tụ (Collider). Công thức đúng nên là: ${formula}.`
          : hasUnobservedConfounder
            ? `CÒN ĐƯỜNG BACKDOOR MỞ QUA BIẾN ẨN (UNOBSERVED)! Không thể đóng bằng OLS thông thường — cần chuyển sang Biến công cụ (IV/2SLS), DID, RDD hoặc Tiêu chí Front-Door.`
            : `CÒN ĐƯỜNG BACKDOOR MỞ! Ước lượng OLS hiện bị chệch nội sinh. Hãy đưa [${minimalAdjustmentSet.join(", ")}] vào hồi quy.`,
    verdictMessageEn:
      verdict === "identified"
        ? `Causal effect IDENTIFIED! All backdoor paths are closed with zero bad controls. Recommended formula: ${formula}.`
        : verdict === "bad-control"
          ? `BAD CONTROL DETECTED! Conditioning on a Mediator or Collider biases the estimate. Use: ${formula}.`
          : hasUnobservedConfounder
            ? `UNOBSERVED CONFOUNDER DETECTED! Standard regression cannot close this backdoor — use IV/2SLS, DID, RDD, or Front-Door identification.`
            : `OPEN BACKDOOR PATH! Estimates suffer from confounding bias. Control for [${minimalAdjustmentSet.join(", ")}].`,
  };
}

/* ==========================================================================
 * 3. CLIENT-SIDE CSV DATA PROFILER & CODE GENERATOR
 * ========================================================================== */

export interface ColumnProfile {
  name: string;
  kind: "numeric" | "likert" | "categorical" | "id" | "year";
  missingPct: number;
  mean: number | null;
  sd: number | null;
  skewness: number | null;
  kurtosis: number | null;
  uniqueCount: number;
}

export interface CsvProfileResult {
  filename: string;
  rowCount: number;
  colCount: number;
  columns: ColumnProfile[];
  isPanel: boolean;
  likertCount: number;
  nonNormalCols: string[];
  highCorrelations: { colA: string; colB: string; r: number }[];
  cronbachAlpha: number | null;
  kmoScore: number | null;
  straightLiningCount: number;
  straightLiningPct: number;
  outlierCount: number;
  correlationMatrix: { labels: string[]; values: number[][] };
  apaTableMarkdown: string;
  apaTableLatex: string;
  recommendedMethodSlugs: { slug: string; reasonVi: string; reasonEn: string }[];
  codeR: string;
  codeStata: string;
  codePython: string;
}

function parseSimpleCsv(text: string): { headers: string[]; rows: string[][] } {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return { headers: [], rows: [] };
  const splitLine = (line: string) =>
    line.split(",").map((c) => c.replace(/^"|"$/g, "").trim());
  const headers = splitLine(lines[0]);
  const rows = lines.slice(1).map(splitLine);
  return { headers, rows };
}

export function profileCsvDataset(
  filename: string,
  csvText: string
): CsvProfileResult | null {
  const { headers, rows } = parseSimpleCsv(csvText);
  if (headers.length === 0 || rows.length === 0) return null;

  const rowCount = rows.length;
  const colCount = headers.length;
  const numericValues = new Map<string, number[]>();
  const columns: ColumnProfile[] = [];

  for (let c = 0; c < colCount; c++) {
    const name = headers[c] || `col_${c + 1}`;
    const rawVals = rows.map((r) => (r[c] ?? "").trim());
    const nonEmpty = rawVals.filter((v) => v !== "" && v.toLowerCase() !== "na" && v.toLowerCase() !== "null");
    const missingPct = Math.round(((rowCount - nonEmpty.length) / rowCount) * 100);
    const uniqueCount = new Set(nonEmpty).size;

    const nums = nonEmpty.map((v) => Number(v)).filter((n) => !Number.isNaN(n));
    const isNumeric = nonEmpty.length > 0 && nums.length / nonEmpty.length >= 0.85;

    let kind: ColumnProfile["kind"] = "categorical";
    let mean: number | null = null;
    let sd: number | null = null;
    let skewness: number | null = null;
    let kurtosis: number | null = null;

    const lowerName = name.toLowerCase();
    if (/^(id|firm_id|company|entity|respondent|code)$/.test(lowerName) || lowerName.endsWith("_id")) {
      kind = "id";
    } else if (
      /^(year|nam|period|time)$/.test(lowerName) ||
      (isNumeric && nums.every((n) => Number.isInteger(n) && n >= 1980 && n <= 2030))
    ) {
      kind = "year";
    } else if (isNumeric) {
      const allInts = nums.every((n) => Number.isInteger(n));
      const minV = Math.min(...nums);
      const maxV = Math.max(...nums);
      kind = allInts && minV >= 1 && maxV <= 7 && uniqueCount <= 7 ? "likert" : "numeric";
      numericValues.set(name, nums);

      const m = nums.reduce((a, b) => a + b, 0) / nums.length;
      const variance =
        nums.reduce((a, b) => a + Math.pow(b - m, 2), 0) / Math.max(1, nums.length - 1);
      const s = Math.sqrt(variance);
      mean = Number(m.toFixed(2));
      sd = Number(s.toFixed(2));

      if (s > 0 && nums.length >= 4) {
        const sk =
          nums.reduce((a, b) => a + Math.pow((b - m) / s, 3), 0) / nums.length;
        const ku =
          nums.reduce((a, b) => a + Math.pow((b - m) / s, 4), 0) / nums.length - 3;
        skewness = Number(sk.toFixed(2));
        kurtosis = Number(ku.toFixed(2));
      }
    }

    columns.push({
      name,
      kind,
      missingPct,
      mean,
      sd,
      skewness,
      kurtosis,
      uniqueCount,
    });
  }

  // Pairwise correlations among first 10 numeric/likert cols
  const numCols = columns
    .filter((c) => c.kind === "numeric" || c.kind === "likert")
    .slice(0, 10);
  const highCorrelations: { colA: string; colB: string; r: number }[] = [];
  const corrLabels = numCols.map((c) => c.name);
  const corrMatrix: number[][] = Array.from({ length: numCols.length }, (_, i) =>
    Array.from({ length: numCols.length }, (_, j) => (i === j ? 1 : 0))
  );

  for (let i = 0; i < numCols.length; i++) {
    for (let j = i + 1; j < numCols.length; j++) {
      const a = numericValues.get(numCols[i].name) || [];
      const b = numericValues.get(numCols[j].name) || [];
      const len = Math.min(a.length, b.length);
      if (len < 5) continue;
      const ma = a.slice(0, len).reduce((s, v) => s + v, 0) / len;
      const mb = b.slice(0, len).reduce((s, v) => s + v, 0) / len;
      let cov = 0;
      let va = 0;
      let vb = 0;
      for (let k = 0; k < len; k++) {
        cov += (a[k] - ma) * (b[k] - mb);
        va += (a[k] - ma) ** 2;
        vb += (b[k] - mb) ** 2;
      }
      const denom = Math.sqrt(va * vb);
      if (denom > 0) {
        const r = Number((cov / denom).toFixed(2));
        corrMatrix[i][j] = r;
        corrMatrix[j][i] = r;
        if (Math.abs(r) >= 0.78) {
          highCorrelations.push({ colA: numCols[i].name, colB: numCols[j].name, r });
        }
      }
    }
  }

  // Survey Psychometrics: Cronbach's Alpha, Straight-Lining & Univariate Outlier Audit
  const likertCols = columns.filter((c) => c.kind === "likert");
  const likertIndices = likertCols.map((lc) => headers.indexOf(lc.name)).filter((i) => i >= 0);

  let straightLiningCount = 0;
  let cronbachAlpha: number | null = null;
  if (likertIndices.length >= 3) {
    const completeRows: number[][] = [];
    for (const r of rows) {
      const vals = likertIndices.map((idx) => Number((r[idx] ?? "").trim()));
      if (vals.every((v) => !Number.isNaN(v))) {
        completeRows.push(vals);
        if (new Set(vals).size === 1) straightLiningCount++;
      }
    }
    if (completeRows.length >= 5) {
      const kItems = likertIndices.length;
      const itemVars: number[] = [];
      for (let j = 0; j < kItems; j++) {
        const colVals = completeRows.map((row) => row[j]);
        const m = colVals.reduce((a, b) => a + b, 0) / colVals.length;
        const v = colVals.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, colVals.length - 1);
        itemVars.push(v);
      }
      const rowSums = completeRows.map((row) => row.reduce((a, b) => a + b, 0));
      const meanSum = rowSums.reduce((a, b) => a + b, 0) / rowSums.length;
      const varSum =
        rowSums.reduce((a, b) => a + (b - meanSum) ** 2, 0) / Math.max(1, rowSums.length - 1);
      const sumItemVars = itemVars.reduce((a, b) => a + b, 0);
      if (varSum > 0) {
        const rawAlpha = (kItems / (kItems - 1)) * (1 - sumItemVars / varSum);
        cronbachAlpha = Number(Math.max(-1, Math.min(0.999, rawAlpha)).toFixed(3));
      }
    }
  }
  const straightLiningPct =
    rowCount > 0 ? Number(((straightLiningCount / rowCount) * 100).toFixed(1)) : 0;

  // Approximate KMO from correlation matrix (sum r^2 / (sum r^2 + residual proxy))
  let kmoScore: number | null = null;
  if (numCols.length >= 3) {
    let sumR2 = 0;
    let sumOff = 0;
    for (let i = 0; i < numCols.length; i++) {
      for (let j = i + 1; j < numCols.length; j++) {
        const r2 = corrMatrix[i][j] ** 2;
        sumR2 += r2;
        sumOff += Math.max(0.01, (1 - Math.abs(corrMatrix[i][j])) ** 2 * 0.25);
      }
    }
    if (sumR2 + sumOff > 0) {
      kmoScore = Number(Math.min(0.96, Math.max(0.35, sumR2 / (sumR2 + sumOff))).toFixed(2));
    }
  }

  // Count rows with any numeric column |Z| > 3.29
  let outlierCount = 0;
  const numericColMeta = columns
    .filter((c) => (c.kind === "numeric" || c.kind === "likert") && c.mean !== null && c.sd && c.sd > 0)
    .map((c) => ({ idx: headers.indexOf(c.name), mean: c.mean!, sd: c.sd! }));
  for (const r of rows) {
    const hasOutlier = numericColMeta.some((cm) => {
      const val = Number((r[cm.idx] ?? "").trim());
      return !Number.isNaN(val) && Math.abs((val - cm.mean) / cm.sd) > 3.29;
    });
    if (hasOutlier) outlierCount++;
  }

  // APA 7 Table 1 (Markdown + LaTeX)
  const apaRows = numCols.map((c, idx) => {
    const corrCells = numCols
      .map((_, j) => (j > idx ? "" : j === idx ? "—" : corrMatrix[idx][j].toFixed(2)))
      .join(" | ");
    return `| ${idx + 1}. ${c.name} | ${c.mean?.toFixed(2) ?? "—"} | ${c.sd?.toFixed(2) ?? "—"} | ${c.skewness?.toFixed(2) ?? "—"} | ${c.kurtosis?.toFixed(2) ?? "—"} | ${corrCells} |`;
  });
  const apaHeaderNums = numCols.map((_, idx) => `${idx + 1}`).join(" | ");
  const apaSepNums = numCols.map(() => "---:").join(" | ");
  const apaTableMarkdown = [
    `**Table 1.** *Descriptive Statistics and Correlations (${filename}, N = ${rowCount})*`,
    "",
    `| Variable | M | SD | Skew | Kurt | ${apaHeaderNums} |`,
    `|---|---:|---:|---:|---:| ${apaSepNums} |`,
    ...apaRows,
  ].join("\n");

  const apaTableLatex = [
    "\\begin{table}[htbp]",
    "\\centering",
    `\\caption{Descriptive Statistics (${filename.replace(/_/g, "\\_")}, $N = ${rowCount}$)}`,
    "\\begin{tabular}{lrrrr}",
    "\\hline",
    "Variable & $M$ & $SD$ & Skew & Kurtosis \\\\",
    "\\hline",
    ...numCols.map(
      (c) =>
        `${c.name.replace(/_/g, "\\_")} & ${c.mean?.toFixed(2) ?? "--"} & ${c.sd?.toFixed(2) ?? "--"} & ${c.skewness?.toFixed(2) ?? "--"} & ${c.kurtosis?.toFixed(2) ?? "--"} \\\\`
    ),
    "\\hline",
    "\\end{tabular}",
    "\\end{table}",
  ].join("\n");

  const idCol = columns.find((c) => c.kind === "id");
  const yearCol = columns.find((c) => c.kind === "year");
  const isPanel = Boolean(idCol && yearCol);
  const likertCount = columns.filter((c) => c.kind === "likert").length;
  const nonNormalCols = columns
    .filter(
      (c) =>
        (c.skewness !== null && Math.abs(c.skewness) > 1.5) ||
        (c.kurtosis !== null && Math.abs(c.kurtosis) > 4)
    )
    .map((c) => c.name);

  const recommendedMethodSlugs: { slug: string; reasonVi: string; reasonEn: string }[] = [];
  if (isPanel) {
    recommendedMethodSlugs.push({
      slug: "panel-time-series",
      reasonVi: `Phát hiện cấu trúc dữ liệu bảng (${idCol!.name} × ${yearCol!.name}) — ưu tiên Fixed Effects / System GMM.`,
      reasonEn: `Detected panel structure (${idCol!.name} × ${yearCol!.name}) — Fixed Effects / System GMM recommended.`,
    });
    recommendedMethodSlugs.push({
      slug: "difference-in-differences",
      reasonVi: "Nếu có sự kiện/chính sách can thiệp theo thời gian, kết hợp Staggered DID (`fixest`/`did`).",
      reasonEn: "If a policy shock occurred across time, apply Staggered DID (`fixest`/`did`).",
    });
  } else if (likertCount >= 4) {
    recommendedMethodSlugs.push({
      slug: "cb-sem-pls-sem",
      reasonVi:
        nonNormalCols.length > 0 || rowCount < 220
          ? `Phát hiện ${likertCount} biến Likert (n = ${rowCount}, ${nonNormalCols.length} biến lệch chuẩn) — ưu tiên PLS-SEM.`
          : `Phát hiện ${likertCount} biến Likert (n = ${rowCount}) — phù hợp CB-SEM hoặc PLS-SEM.`,
      reasonEn: `Detected ${likertCount} Likert indicators (n = ${rowCount}) — well-suited for PLS-SEM / CB-SEM.`,
    });
    recommendedMethodSlugs.push({
      slug: "fsqca-configurational",
      reasonVi: "Có thể kết hợp thêm fsQCA để tìm các tổ hợp điều kiện đủ bất đối xứng.",
      reasonEn: "Complement with fsQCA to uncover asymmetric sufficient configurations.",
    });
  } else {
    recommendedMethodSlugs.push({
      slug: "multivariate-multilevel-regression",
      reasonVi: "Phù hợp hồi quy đa biến kèm sai số chuẩn vững (robust SE) và kiểm tra VIF.",
      reasonEn: "Well-suited for multivariate regression with robust SEs and VIF diagnostics.",
    });
    recommendedMethodSlugs.push({
      slug: "randomized-controlled-trials",
      reasonVi: "Nếu có cột biến nhóm điều trị (treatment/group), dùng ước lượng ATE & Causal Forests.",
      reasonEn: "If a randomized treatment indicator is present, estimate ATE and CATE.",
    });
  }

  // Generate tailored starter scripts using exact column names
  const depCol = numCols[numCols.length - 1]?.name || headers[headers.length - 1];
  const indepCols = numCols
    .slice(0, Math.min(4, Math.max(1, numCols.length - 1)))
    .map((c) => c.name);
  const rhs = indepCols.join(" + ");

  const codeR = isPanel
    ? `# Auto-generated R script for ${filename}
library(readr); library(fixest); library(modelsummary)
df <- read_csv("${filename}")
m_fe <- feols(${depCol} ~ ${rhs} | ${idCol!.name} + ${yearCol!.name}, data = df, cluster = ~${idCol!.name})
etable(m_fe)`
    : `# Auto-generated R script for ${filename}
library(readr); library(car); library(sandwich); library(lmtest)
df <- read_csv("${filename}")
m1 <- lm(${depCol} ~ ${rhs}, data = df)
vif(m1)
coeftest(m1, vcov = vcovHC(m1, type = "HC3"))`;

  const codeStata = isPanel
    ? `* Auto-generated Stata script for ${filename}
import delimited "${filename}", clear
xtset ${idCol!.name} ${yearCol!.name}
reghdfe ${depCol} ${indepCols.join(" ")}, absorb(${idCol!.name} ${yearCol!.name}) vce(cluster ${idCol!.name})`
    : `* Auto-generated Stata script for ${filename}
import delimited "${filename}", clear
regress ${depCol} ${indepCols.join(" ")}, vce(robust)
estat vif`;

  const codePython = `# Auto-generated Python script for ${filename}
import pandas as pd
import statsmodels.formula.api as smf

df = pd.read_csv("${filename}")
model = smf.ols("${depCol} ~ ${rhs}", data=df).fit(cov_type="HC3")
print(model.summary())`;

  return {
    filename,
    rowCount,
    colCount,
    columns,
    isPanel,
    likertCount,
    nonNormalCols,
    highCorrelations,
    cronbachAlpha,
    kmoScore,
    straightLiningCount,
    straightLiningPct,
    outlierCount,
    correlationMatrix: { labels: corrLabels, values: corrMatrix },
    apaTableMarkdown,
    apaTableLatex,
    recommendedMethodSlugs,
    codeR,
    codeStata,
    codePython,
  };
}

export const SAMPLE_CSV_DATASETS: {
  id: string;
  labelVi: string;
  labelEn: string;
  filename: string;
  csv: string;
}[] = [
  {
    id: "survey-likert",
    labelVi: "Mẫu 1: Khảo sát Likert (SEM)",
    labelEn: "Sample 1: Likert Survey (SEM)",
    filename: "genz_green_survey.csv",
    csv: [
      "respondent_id,GW1,GW2,TRUST1,TRUST2,LOYAL1,LOYAL2,Age",
      ...Array.from({ length: 48 }, (_, i) => {
        const gw = (i % 5) + 1;
        const tr = Math.max(1, Math.min(5, 6 - gw + ((i % 2) === 0 ? 0 : 1)));
        const lo = Math.max(1, Math.min(5, tr + ((i % 3) === 0 ? -1 : 0)));
        return `R${100 + i},${gw},${Math.min(5, gw + (i % 2))},${tr},${Math.max(1, tr - (i % 2))},${lo},${lo},${19 + (i % 8)}`;
      }),
    ].join("\n"),
  },
  {
    id: "panel-esg",
    labelVi: "Mẫu 2: Dữ liệu Bảng ESG (Panel)",
    labelEn: "Sample 2: ESG Panel Data",
    filename: "asean_esg_panel.csv",
    csv: [
      "firm_id,year,ESG_Score,Firm_Size,Leverage,ROA",
      ...Array.from({ length: 40 }, (_, i) => {
        const firm = Math.floor(i / 5) + 1;
        const yr = 2020 + (i % 5);
        const esg = 45 + firm * 3 + (i % 5) * 2.5;
        const size = (12.1 + firm * 0.4 + (i % 5) * 0.1).toFixed(2);
        const lev = (0.32 + (firm % 3) * 0.11).toFixed(2);
        const roa = (0.04 + esg * 0.0012 - Number(lev) * 0.03).toFixed(4);
        return `${firm},${yr},${esg.toFixed(1)},${size},${lev},${roa}`;
      }),
    ].join("\n"),
  },
  {
    id: "rct-ab",
    labelVi: "Mẫu 3: Thí nghiệm A/B (RCT)",
    labelEn: "Sample 3: A/B Experiment (RCT)",
    filename: "ai_ad_label_rct.csv",
    csv: [
      "user_id,AI_Label_Treat,Age,Trust_Score,Click_Intent",
      ...Array.from({ length: 40 }, (_, i) => {
        const treat = i % 2;
        const age = 20 + (i % 25);
        const trust = treat ? 3.1 + (i % 3) * 0.3 : 3.9 + (i % 3) * 0.25;
        const intent = treat ? 3.2 + (i % 4) * 0.25 : 4.0 + (i % 4) * 0.2;
        return `U${i + 1},${treat},${age},${trust.toFixed(2)},${intent.toFixed(2)}`;
      }),
    ].join("\n"),
  },
];

/* ==========================================================================
 * 4. MCDA DIAGNOSTIC & DESK-REJECT RISK DETECTOR
 * ========================================================================== */

export type TimeStructure = "cross-sectional" | "panel-longitudinal" | "pre-post-shock" | "corpus-papers";
export type SampleBracket = "small" | "medium" | "large";

export interface McdaInput {
  topicText: string;
  timeStructure: TimeStructure;
  canIntervene: boolean;
  hasLatentConstructs: boolean;
  sampleBracket: SampleBracket;
  aiPref: AiPreference;
}

export interface McdaResult {
  topMethods: (ResearchMethodItem & {
    overallScore: number;
    dims: { fit: number; causal: number; feasibility: number; aiLeverage: number };
    matchedKeywords: string[];
  })[];
  deskRejectAlertsVi: string[];
  deskRejectAlertsEn: string[];
}

export function runMcdaMethodDiagnostic(input: McdaInput): McdaResult {
  const goalMap =
    input.canIntervene
      ? "causal"
      : input.timeStructure === "corpus-papers"
        ? "synthesize"
        : input.timeStructure === "pre-post-shock"
          ? "causal"
          : input.hasLatentConstructs
            ? "test-model"
            : "explore";

  const dataMap =
    input.timeStructure === "corpus-papers"
      ? "papers"
      : input.timeStructure === "panel-longitudinal" ||
          input.timeStructure === "pre-post-shock"
        ? "panel-secondary"
        : input.hasLatentConstructs
          ? "survey"
          : "text-interview";

  const kwScored = scoreMethodsFromText(
    input.topicText,
    goalMap,
    dataMap,
    input.aiPref
  );
  const kwMap = new Map(kwScored.map((m) => [m.slug, m]));

  const scored = RESEARCH_METHODS.map((m) => {
    let fit = kwMap.has(m.slug) ? kwMap.get(m.slug)!.matchScore : 52;
    let causal = m.group === "causal" ? 94 : m.group === "quantitative" ? 68 : 55;
    let feasibility = 75;
    let aiLeverage =
      m.aiShiftLevel === "transform" ? 95 : m.aiShiftLevel === "augment" ? 80 : 65;

    if (input.canIntervene && m.slug === "randomized-controlled-trials") fit += 28;
    if (input.timeStructure === "pre-post-shock" && (m.slug === "difference-in-differences" || m.slug === "synthetic-control-matching")) {
      fit += 26;
    }
    if (input.timeStructure === "panel-longitudinal" && m.slug === "panel-time-series") {
      fit += 22;
    }
    if (input.timeStructure === "corpus-papers" && m.group === "synthesis") {
      fit += 25;
    }
    if (input.hasLatentConstructs && (m.slug === "cb-sem-pls-sem" || m.slug === "scale-development-psychometrics")) {
      fit += 22;
    }
    if (input.sampleBracket === "small") {
      if (m.group === "qualitative" || m.slug === "fsqca-configurational" || m.slug === "delphi-expert-consensus") {
        feasibility += 18;
      } else if (m.slug === "cb-sem-pls-sem" || m.slug === "panel-time-series") {
        feasibility -= 20;
      }
    }

    fit = Math.min(99, Math.max(40, fit));
    feasibility = Math.min(99, Math.max(35, feasibility));
    const overallScore = Math.round(
      fit * 0.45 + causal * 0.2 + feasibility * 0.2 + aiLeverage * 0.15
    );

    return {
      ...m,
      overallScore: Math.min(99, overallScore),
      dims: { fit, causal, feasibility, aiLeverage },
      matchedKeywords: kwMap.get(m.slug)?.matchedKeywords || [],
    };
  })
    .sort((a, b) => b.overallScore - a.overallScore)
    .slice(0, 3);

  const deskRejectAlertsVi: string[] = [];
  const deskRejectAlertsEn: string[] = [];

  if (input.timeStructure === "cross-sectional" && input.hasLatentConstructs) {
    deskRejectAlertsVi.push(
      "Cảnh báo CMB & Nhân quả cắt ngang: Khảo sát 1 đợt đo biến tiềm ẩn rất dễ bị phản biện Q1 chê sai số phương pháp chung (CMB) và đảo ngược nhân quả. Nên thu thập 2 đợt (time-lagged) hoặc bổ sung thí nghiệm phụ."
    );
    deskRejectAlertsEn.push(
      "Cross-sectional CMB risk: Single-wave latent surveys frequently face Q1 rejection for CMB and reverse causality. Consider time-lagged waves or a follow-up vignette experiment."
    );
  }
  if (input.sampleBracket === "small" && input.hasLatentConstructs) {
    deskRejectAlertsVi.push(
      "Cảnh báo cỡ mẫu nhỏ: Với n < 120, tránh dùng CB-SEM (dễ không hội tụ). Hãy cân nhắc PLS-SEM kiểm tra công suất hoặc kết hợp fsQCA."
    );
    deskRejectAlertsEn.push(
      "Small-sample warning: Avoid CB-SEM below n = 120; consider power-checked PLS-SEM or fsQCA."
    );
  }
  if (!input.canIntervene && input.timeStructure === "panel-longitudinal") {
    deskRejectAlertsVi.push(
      "Cảnh báo nội sinh (Endogeneity): Với dữ liệu bảng quan sát, OLS/FE đơn thuần thường chưa đủ thuyết phục Q1 — cần chuẩn bị chiến lược DID, IV/2SLS hoặc kiểm định độ nhạy."
    );
    deskRejectAlertsEn.push(
      "Endogeneity alert: Plain OLS/FE on observational panels often requires an explicit identification strategy (DID, IV/2SLS, or sensitivity bounds)."
    );
  }

  return {
    topMethods: scored,
    deskRejectAlertsVi,
    deskRejectAlertsEn,
  };
}

/* ==========================================================================
 * 5. METHODOLOGY WORKSPACE & BLUEPRINT EXPORTER
 * ========================================================================== */

export interface SavedMethodologyWorkspace {
  shortlistSlugs: string[];
  lastSampleSummary: string;
  lastDagFormula: string;
  lastCsvSummary: string;
}

export function buildMethodologyBlueprintMarkdown(
  workspace: SavedMethodologyWorkspace,
  lang: "vi" | "en"
): string {
  const isEn = lang === "en";
  const today = new Date().toISOString().slice(0, 10);
  const shortlisted = workspace.shortlistSlugs
    .map((slug) => RESEARCH_METHODS.find((m) => m.slug === slug))
    .filter(Boolean) as ResearchMethodItem[];

  const lines = isEn
    ? [
        "# Research Methodology Blueprint",
        `- **Date:** ${today}`,
        "- **Generated by:** Research Methodology Ecosystem · Methods Atlas",
        "",
        "## 1. Shortlisted Research Methods",
        ...(shortlisted.length > 0
          ? shortlisted.map(
              (m) =>
                `- **${m.nameEn}** (\`/phuong-phap-nghien-cuu/${m.slug}\`) — AI Shift: ${m.aiShiftLevel}`
            )
          : ["- _No methods shortlisted yet_"]),
        "",
        "## 2. Sample Size & Power Calculation",
        workspace.lastSampleSummary || "_Not calculated yet_",
        "",
        "## 3. Causal DAG Identification Formula",
        workspace.lastDagFormula || "_Not analyzed yet_",
        "",
        "## 4. Empirical CSV Data Profile",
        workspace.lastCsvSummary || "_No CSV profiled yet_",
      ]
    : [
        "# Bản thiết kế Phương pháp Nghiên cứu (Methodology Blueprint)",
        `- **Ngày xuất:** ${today}`,
        "- **Nền tảng:** Hệ sinh thái Phương pháp Nghiên cứu",
        "",
        "## 1. Các phương pháp đã chọn (Shortlist)",
        ...(shortlisted.length > 0
          ? shortlisted.map(
              (m) =>
                `- **${m.nameVi}** (${m.nameEn}) — \`/phuong-phap-nghien-cuu/${m.slug}\``
            )
          : ["- _Chưa đánh dấu phương pháp nào_"]),
        "",
        "## 2. Tính toán Cỡ mẫu & Công suất Thống kê",
        workspace.lastSampleSummary || "_Chưa chạy bộ tính cỡ mẫu_",
        "",
        "## 3. Công thức Kiểm soát Nhân quả (Causal DAG)",
        workspace.lastDagFormula || "_Chưa kiểm định sơ đồ DAG_",
        "",
        "## 4. Kiểm toán Dữ liệu CSV Thực nghiệm",
        workspace.lastCsvSummary || "_Chưa kiểm toán file CSV_",
      ];

  return lines.join("\n");
}
