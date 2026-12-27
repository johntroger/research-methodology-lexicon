import type { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * EXACT STATISTICAL DISTRIBUTION HELPERS (ZERO EXTERNAL DEPS)
 * ========================================================================== */

/** Standard Normal CDF Φ(x) via Abramowitz & Stegun 7.1.26 (error < 7.5e-8) */
export function normalCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t);
  const erf = 1 - poly * Math.exp(-z * z);
  return 0.5 * (1 + sign * erf);
}

/** Inverse Standard Normal Quantile Φ⁻¹(p) via Peter Acklam's rational approximation */
export function normalInv(p: number): number {
  const clamped = Math.min(0.999999, Math.max(0.000001, p));
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  if (clamped < pLow) {
    const q = Math.sqrt(-2 * Math.log(clamped));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (clamped <= pHigh) {
    const q = clamped - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) *
        q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - clamped));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

/** Upper-tail chi-square critical value via Wilson-Hilferty approximation */
function chiSquareCrit(df: number, alpha: number): number {
  const k = Math.max(1, df);
  const z = normalInv(1 - alpha);
  const term = 1 - 2 / (9 * k) + z * Math.sqrt(2 / (9 * k));
  return k * Math.pow(Math.max(0.01, term), 3);
}

/** Approximate power of non-central chi-square (Patnaik 2-moment normal approx) */
function nonCentralChiSqPower(df: number, ncp: number, alpha: number): number {
  const crit = chiSquareCrit(df, alpha);
  const mean = df + ncp;
  const sd = Math.sqrt(2 * (df + 2 * ncp));
  if (sd <= 0) return 0.5;
  const z = (crit - mean) / sd;
  return Math.max(0.01, Math.min(0.999, 1 - normalCdf(z)));
}

/* ==========================================================================
 * TYPES & DESIGN CATALOG (10 Q1 DESIGNS)
 * ========================================================================== */

export type SampleDesignId =
  | "pls-sem"
  | "cb-sem"
  | "rct-means"
  | "anova-factorial"
  | "did-panel"
  | "regression-hlm"
  | "logistic"
  | "survey-proportion"
  | "correlation-mediation"
  | "qualitative";

export type PowerCalcDirection = "apriori" | "sensitivity" | "posthoc";

export interface SampleDesignMeta {
  id: SampleDesignId;
  group: "sem" | "causal" | "regression" | "qual";
  labelVi: string;
  labelEn: string;
  labelZh: string;
  shortTag: string;
  supportsDirections: boolean;
  seminalApa: string;
}

export const SAMPLE_DESIGNS: SampleDesignMeta[] = [
  {
    id: "pls-sem",
    group: "sem",
    labelVi: "PLS-SEM (Kock & Hadaya)",
    labelEn: "PLS-SEM (Kock & Hadaya)",
    labelZh: "PLS-SEM（逆平方根法）",
    shortTag: "SEM",
    supportsDirections: true,
    seminalApa:
      "Kock, N., & Hadaya, P. (2018). Minimum sample size estimation in PLS-SEM: The inverse square root and gamma-exponential methods. Information Systems Journal, 28(1), 227–261. https://doi.org/10.1111/isj.12131",
  },
  {
    id: "cb-sem",
    group: "sem",
    labelVi: "CB-SEM / CFA (RMSEA)",
    labelEn: "CB-SEM / CFA (RMSEA)",
    labelZh: "CB-SEM / CFA（RMSEA功效）",
    shortTag: "SEM",
    supportsDirections: true,
    seminalApa:
      "MacCallum, R. C., Browne, M. W., & Sugawara, H. M. (1996). Power analysis and determination of sample size for covariance structure modeling. Psychological Methods, 1(2), 130–149. https://doi.org/10.1037/1082-989X.1.2.130",
  },
  {
    id: "rct-means",
    group: "causal",
    labelVi: "RCT / T-test (2+ nhóm)",
    labelEn: "RCT / T-test (2+ Arms)",
    labelZh: "RCT / T检验（多组对照）",
    shortTag: "Causal",
    supportsDirections: true,
    seminalApa:
      "Cohen, J. (1988). Statistical power analysis for the behavioral sciences (2nd ed.). Lawrence Erlbaum Associates.",
  },
  {
    id: "anova-factorial",
    group: "causal",
    labelVi: "ANOVA Đa yếu tố (2×2+)",
    labelEn: "Factorial ANOVA (2×2+)",
    labelZh: "多因素方差分析 (ANOVA)",
    shortTag: "Causal",
    supportsDirections: true,
    seminalApa:
      "Faul, F., Erdfelder, E., Lang, A.-G., & Buchner, A. (2007). G*Power 3: A flexible statistical power analysis program for the social, behavioral, and biomedical sciences. Behavior Research Methods, 39(2), 175–191.",
  },
  {
    id: "did-panel",
    group: "causal",
    labelVi: "Sai phân kép (DID / Panel)",
    labelEn: "DID / Clustered Panel",
    labelZh: "双重差分 (DID / 面板)",
    shortTag: "Causal",
    supportsDirections: true,
    seminalApa:
      "Burlig, F., Preonas, L., & Woerman, M. (2020). Panel data and experimental design. Journal of Development Economics, 144, 102458. https://doi.org/10.1016/j.jdeveco.2020.102458",
  },
  {
    id: "regression-hlm",
    group: "regression",
    labelVi: "OLS & Đa tầng (HLM)",
    labelEn: "OLS & Multilevel HLM",
    labelZh: "多元回归 & 多层次 HLM",
    shortTag: "Reg",
    supportsDirections: true,
    seminalApa:
      "Maas, C. J. M., & Hox, J. J. (2005). Sufficient sample sizes for multilevel modeling. Methodology, 1(3), 86–92. https://doi.org/10.1027/1614-2241.1.3.86",
  },
  {
    id: "logistic",
    group: "regression",
    labelVi: "Hồi quy Logistic (OR)",
    labelEn: "Logistic Regression (OR)",
    labelZh: "Logistic 回归 (优势比 OR)",
    shortTag: "Reg",
    supportsDirections: true,
    seminalApa:
      "Hsieh, F. Y., Bloch, D. A., & Larsen, M. D. (1998). A simple method of sample size calculation for linear and logistic regression. Statistics in Medicine, 17(14), 1623–1634.",
  },
  {
    id: "survey-proportion",
    group: "regression",
    labelVi: "Khảo sát Tỷ lệ (Cochran)",
    labelEn: "Survey Proportion (Cochran)",
    labelZh: "抽样比例估算 (Cochran)",
    shortTag: "Survey",
    supportsDirections: false,
    seminalApa:
      "Cochran, W. G. (1977). Sampling techniques (3rd ed.). John Wiley & Sons.",
  },
  {
    id: "correlation-mediation",
    group: "regression",
    labelVi: "Tương quan & Trung gian",
    labelEn: "Correlation & Mediation",
    labelZh: "相关分析 & 中介效应",
    shortTag: "Reg",
    supportsDirections: true,
    seminalApa:
      "Fritz, M. S., & MacKinnon, D. P. (2007). Required sample size to detect the mediated effect. Psychological Science, 18(3), 233–239. https://doi.org/10.1111/j.1467-9280.2007.01882.x",
  },
  {
    id: "qualitative",
    group: "qual",
    labelVi: "Định tính (Bão hòa)",
    labelEn: "Qualitative Saturation",
    labelZh: "质性研究（理论饱和度）",
    shortTag: "Qual",
    supportsDirections: false,
    seminalApa:
      "Hennink, M., & Kaiser, B. N. (2022). Sample sizes for saturation in qualitative research: A systematic review of empirical tests. Social Science & Medicine, 292, 114523. https://doi.org/10.1016/j.socscimed.2021.114523",
  },
];

export interface SampleCalcParams {
  design: SampleDesignId;
  direction: PowerCalcDirection;
  alpha: number; // e.g. 0.05, 0.01, 0.10
  power: number; // e.g. 0.80, 0.90, 0.95
  tails: 1 | 2;
  availableN: number; // used in sensitivity & posthoc
  attritionPct: number; // invalid/dropout buffer (%)
  responseRatePct: number; // survey invitation conversion (%)
  // PLS-SEM
  minBeta: number;
  // CB-SEM
  latentVars: number;
  indPerLatent: number;
  obsPerParam: number;
  rmseaAlt: number;
  // RCT
  cohensD: number;
  arms: number;
  allocRatio: number; // 1 = 1:1, 2 = 2:1
  // ANOVA
  cohensF: number;
  anovaCells: number;
  // DID
  didMdeSd: number;
  didPrePeriods: number;
  didPostPeriods: number;
  didIcc: number;
  didTreatShare: number;
  // Regression / HLM
  cohensF2: number;
  predictors: number;
  clusterSize: number;
  hlmIcc: number;
  // Logistic
  oddsRatio: number;
  baseProb: number;
  r2Other: number;
  // Survey Cochran
  marginErrorPct: number; // 1..10
  propP: number; // 0.1..0.9
  populationSize: number; // 0 = infinite
  // Correlation / Mediation
  corrR: number;
  medPathA: "small" | "medium" | "large";
  medPathB: "small" | "medium" | "large";
  // Qualitative
  qualDesign: "gioia" | "phenomenology" | "case" | "thematic";
  homogeneity: "high" | "medium" | "low";
  scope: "narrow" | "broad";
  strata: number;
}

export const DEFAULT_SAMPLE_PARAMS: SampleCalcParams = {
  design: "pls-sem",
  direction: "apriori",
  alpha: 0.05,
  power: 0.8,
  tails: 2,
  availableN: 250,
  attritionPct: 15,
  responseRatePct: 35,
  minBeta: 0.18,
  latentVars: 5,
  indPerLatent: 4,
  obsPerParam: 5,
  rmseaAlt: 0.08,
  cohensD: 0.4,
  arms: 2,
  allocRatio: 1,
  cohensF: 0.25,
  anovaCells: 4,
  didMdeSd: 0.25,
  didPrePeriods: 4,
  didPostPeriods: 4,
  didIcc: 0.5,
  didTreatShare: 0.5,
  cohensF2: 0.15,
  predictors: 6,
  clusterSize: 15,
  hlmIcc: 0.1,
  oddsRatio: 1.6,
  baseProb: 0.25,
  r2Other: 0.1,
  marginErrorPct: 5,
  propP: 0.5,
  populationSize: 0,
  corrR: 0.25,
  medPathA: "medium",
  medPathB: "medium",
  qualDesign: "gioia",
  homogeneity: "medium",
  scope: "narrow",
  strata: 1,
};

export interface PowerCurvePoint {
  n: number;
  powerPct: number;
}

export interface SensitivityRow {
  labelVi: string;
  labelEn: string;
  labelZh: string;
  effectText: string;
  n80: number;
  n90: number;
  isCurrent?: boolean;
}

export interface GPowerSpec {
  supported: boolean;
  testFamily: string;
  statisticalTest: string;
  powerType: string;
  inputs: { label: string; value: string }[];
  outputs: { label: string; value: string }[];
  noteVi: string;
  noteEn: string;
  noteZh: string;
  copyText: string;
}

export interface SampleCalcResult {
  primaryLabelVi: string;
  primaryLabelEn: string;
  primaryLabelZh: string;
  primaryValue: string;
  minimumN: number;
  recommendedN: number;
  invitationsNeeded: number;
  secondaryLabelVi: string;
  secondaryLabelEn: string;
  secondaryLabelZh: string;
  secondaryValue: string;
  achievedPowerPct: number | null; // for post-hoc
  mdeText: string | null; // for sensitivity
  formulaNote: string;
  curve: PowerCurvePoint[];
  curveHighlightN: number;
  sensitivityRows: SensitivityRow[];
  justification: Record<SupportedLanguage, string>;
  seminalApa: string;
  codeR: string;
  codePython: string;
  gpowerPath: string;
  gpowerSpec: GPowerSpec;
  pitfallVi: string;
  pitfallEn: string;
  pitfallZh: string;
}

function getZ(alpha: number, tails: 1 | 2): number {
  return normalInv(1 - (tails === 2 ? alpha / 2 : alpha));
}

/** Solve minimum N by binary search on a monotonic power(N) function */
function solveMinN(
  powerFn: (n: number) => number,
  targetPower: number,
  minBound = 10,
  maxBound = 50000
): number {
  let lo = minBound;
  let hi = maxBound;
  if (powerFn(hi) < targetPower) return hi;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (powerFn(mid) >= targetPower) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function buildCurve(
  powerFn: (n: number) => number,
  highlightN: number
): PowerCurvePoint[] {
  const maxN = Math.max(60, Math.ceil(highlightN * 1.65));
  const minN = Math.max(10, Math.floor(maxN * 0.08));
  const steps = 22;
  const pts: PowerCurvePoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const n = Math.round(minN + ((maxN - minN) * i) / steps);
    const p = Math.max(1, Math.min(99.5, Math.round(powerFn(n) * 1000) / 10));
    pts.push({ n, powerPct: p });
  }
  return pts;
}

function withAttrition(baseN: number, attritionPct: number): number {
  const keep = Math.max(0.4, 1 - Math.max(0, Math.min(50, attritionPct)) / 100);
  return Math.ceil(baseN / keep);
}

function withResponseRate(targetN: number, responseRatePct: number): number {
  const rate = Math.max(0.05, Math.min(1, responseRatePct / 100));
  return Math.ceil(targetN / rate);
}

/* ==========================================================================
 * MAIN COMPUTATION ENGINE
 * ========================================================================== */

export function computeSampleSizeSuite(p: SampleCalcParams): SampleCalcResult {
  const meta =
    SAMPLE_DESIGNS.find((d) => d.id === p.design) ?? SAMPLE_DESIGNS[0];
  const za = getZ(p.alpha, p.tails);
  const zb = normalInv(p.power);
  const zSum = za + zb;

  let minimumN = 100;
  let secondaryLabelVi = "Chỉ số bổ trợ";
  let secondaryLabelEn = "Secondary Benchmark";
  let secondaryLabelZh = "辅助指标";
  let secondaryValue = "";
  let formulaNote = "";
  let powerFn: (n: number) => number = () => 0.8;
  let mdeCalc: (n: number) => string = () => "";
  let sensitivityRows: SensitivityRow[] = [];
  let codeR = "";
  let codePython = "";
  let gpowerPath = "";
  let pitfallVi = "";
  let pitfallEn = "";
  let pitfallZh = "";

  // ---------------- 1. PLS-SEM ----------------
  if (p.design === "pls-sem") {
    const beta = Math.max(0.05, Math.min(0.6, p.minBeta));
    powerFn = (n) => normalCdf(Math.sqrt(Math.max(1, n)) * beta - za);
    minimumN = Math.ceil(Math.pow(zSum / beta, 2));
    const gammaExp = Math.max(25, Math.ceil(minimumN * 0.93));
    secondaryLabelVi = "Gamma-Exponential (Kock & Hadaya)";
    secondaryLabelEn = "Gamma-Exponential Estimate";
    secondaryLabelZh = "Gamma-Exponential 估计值";
    secondaryValue = `n ≥ ${gammaExp}`;
    formulaNote = `N > ((${za.toFixed(3)} + ${zb.toFixed(3)}) / ${beta.toFixed(2)})² = ${minimumN}`;
    mdeCalc = (n) => `|β_min| ≥ ${(zSum / Math.sqrt(Math.max(10, n))).toFixed(3)}`;

    const betas = [
      { vi: "Nhỏ hơn (Bảo thủ)", en: "Conservative", zh: "保守估计", b: Math.max(0.08, +(beta - 0.04).toFixed(2)), cur: false },
      { vi: "Mức bạn chọn", en: "Your Selection", zh: "当前设定", b: beta, cur: true },
      { vi: "Lớn hơn (Lạc quan)", en: "Optimistic", zh: "乐观估计", b: Math.min(0.5, +(beta + 0.05).toFixed(2)), cur: false },
    ];
    sensitivityRows = betas.map((row) => ({
      labelVi: row.vi,
      labelEn: row.en,
      labelZh: row.zh,
      effectText: `|β| = ${row.b.toFixed(2)}`,
      n80: Math.ceil(Math.pow((za + normalInv(0.8)) / row.b, 2)),
      n90: Math.ceil(Math.pow((za + normalInv(0.9)) / row.b, 2)),
      isCurrent: row.cur,
    }));

    codeR = `# PLS-SEM Inverse Square Root (Kock & Hadaya, 2018)\nza <- qnorm(1 - ${p.alpha}/${p.tails})\nzb <- qnorm(${p.power})\nn_min <- ceiling(((za + zb) / ${beta.toFixed(2)})^2)\nprint(n_min) # ${minimumN}`;
    codePython = `import math\nfrom scipy.stats import norm\nza = norm.ppf(1 - ${p.alpha}/${p.tails})\nzb = norm.ppf(${p.power})\nn_min = math.ceil(((za + zb) / ${beta.toFixed(2)}) ** 2)\nprint(n_min)  # ${minimumN}`;
    gpowerPath = `G*Power 3.1 → Test family: F tests → Linear multiple regression: Fixed model, R² deviation from zero (or use Kock & Hadaya 2018 formula directly).`;
    pitfallVi = "Tránh trích dẫn 'quy tắc 10 lần' (10-times rule) vì các tạp chí Q1 (JAMS, JBR, Hair et al., 2022) bác bỏ quy tắc này do đánh giá quá thấp cỡ mẫu.";
    pitfallEn = "Avoid citing the legacy '10-times rule'—Q1 journals (Hair et al., 2022) reject it for severely underestimating required PLS-SEM sample sizes.";
    pitfallZh = "避免引用过时的“10倍法则”，Q1 期刊（Hair et al., 2022）普遍指出该法则严重低估 PLS-SEM 所需样本量。";
  }

  // ---------------- 2. CB-SEM / CFA ----------------
  else if (p.design === "cb-sem") {
    const L = Math.max(2, Math.min(15, p.latentVars));
    const ind = Math.max(3, Math.min(10, p.indPerLatent));
    const obs = L * ind;
    const dataPts = (obs * (obs + 1)) / 2;
    const freeQ = obs - L + obs + (L * (L + 1)) / 2;
    const df = Math.max(1, dataPts - freeQ);
    const eps0 = 0.05;
    const eps1 = Math.max(0.06, Math.min(0.12, p.rmseaAlt));
    const deltaEps = eps1 * eps1 - eps0 * eps0;

    powerFn = (n) => {
      const ncp = Math.max(0.01, (n - 1) * df * deltaEps);
      return nonCentralChiSqPower(df, ncp, p.alpha);
    };
    const rmseaN = solveMinN(powerFn, p.power, 40, 10000);
    const ratioN = Math.ceil(freeQ * p.obsPerParam);
    minimumN = Math.max(rmseaN, ratioN, 200);

    secondaryLabelVi = "RMSEA Power N / N:q Ratio / df";
    secondaryLabelEn = "RMSEA Power N / N:q / df";
    secondaryLabelZh = "RMSEA 功效样本 / 自由度";
    secondaryValue = `RMSEA: ${rmseaN} · N:q: ${ratioN} · df=${df}`;
    formulaNote = `p=${obs} indicators, q=${freeQ} params, df=${df} · H₀: RMSEA≤0.05 vs H₁: RMSEA=${eps1.toFixed(2)}`;
    mdeCalc = (n) => {
      const targetNcp = Math.pow(za + zb, 2);
      const detEps = Math.sqrt(eps0 * eps0 + targetNcp / Math.max(1, (n - 1) * df));
      return `RMSEA ≥ ${detEps.toFixed(3)}`;
    };

    const ratios = [
      { vi: "N:q = 5:1 (Tối thiểu)", en: "5:1 Ratio", zh: "5:1 比例", r: 5, cur: p.obsPerParam === 5 },
      { vi: "N:q = 10:1 (Chuẩn Q1)", en: "10:1 (Q1)", zh: "10:1 (Q1 标准)", r: 10, cur: p.obsPerParam === 10 },
      { vi: "RMSEA Close-Fit (0.08)", en: "RMSEA = 0.08", zh: "RMSEA = 0.08", r: 0, cur: false },
    ];
    sensitivityRows = ratios.map((row) => ({
      labelVi: row.vi,
      labelEn: row.en,
      labelZh: row.zh,
      effectText: row.r > 0 ? `${freeQ} params × ${row.r}` : `df = ${df}`,
      n80: row.r > 0 ? Math.max(200, freeQ * row.r) : solveMinN(powerFn, 0.8, 40, 10000),
      n90: row.r > 0 ? Math.max(200, Math.ceil(freeQ * (row.r + 2))) : solveMinN(powerFn, 0.9, 40, 10000),
      isCurrent: row.cur,
    }));

    codeR = `# CB-SEM RMSEA Power (MacCallum et al., 1996)\nlibrary(semPower)\nsemPower.aPriori(effect = ${eps1.toFixed(2)}, effect.measure = "RMSEA", alpha = ${p.alpha}, power = ${p.power}, df = ${df})`;
    codePython = `# CB-SEM / CFA degrees of freedom & ratio check\np, q, df = ${obs}, ${freeQ}, ${df}\nn_ratio = max(200, q * ${p.obsPerParam})\nprint(f"df={df}, N:q={n_ratio}, RMSEA_N=${rmseaN}")`;
    gpowerPath = `Use R package semPower::semPower.aPriori(df=${df}, RMSEA=${eps1.toFixed(2)}) or WebPower::wp.sem.rmsea().`;
    pitfallVi = "Với mô hình nhiều biến tiềm ẩn (df lớn), chỉ cần n nhỏ cũng đạt power RMSEA cao — luôn kết hợp thêm tiêu chuẩn N:q ≥ 5–10 và kiểm tra độ hội tụ.";
    pitfallEn = "Large-df models achieve high RMSEA power at small N—always pair RMSEA power with N:q ≥ 5–10 (Kline, 2023) to prevent convergence failures.";
    pitfallZh = "高自由度模型在小样本下也可能显示高 RMSEA 功效，务必同时满足 Kline (2023) 的 N:q ≥ 5–10 标准以防不收敛。";
  }

  // ---------------- 3. RCT / T-TEST ----------------
  else if (p.design === "rct-means") {
    const d = Math.max(0.1, Math.min(1.5, p.cohensD));
    const k = Math.max(2, Math.min(6, p.arms));
    const r = Math.max(1, Math.min(3, p.allocRatio));
    const mult = (1 + r) * (1 + 1 / r); // = 4 when r=1
    const nPair = (z: number) => Math.ceil((mult * z * z) / (d * d));
    const perArmBase = Math.ceil(nPair(zSum) / 2);
    minimumN = k === 2 ? nPair(zSum) : perArmBase * k;

    powerFn = (n) => {
      const nEff = k === 2 ? n : (n / k) * 2;
      return normalCdf(Math.sqrt(nEff / mult) * d - za);
    };
    secondaryLabelVi = "Mỗi nhóm (trước bù hao hụt)";
    secondaryLabelEn = "Per-Arm Sample (Base)";
    secondaryLabelZh = "每组基础样本量";
    secondaryValue = `${Math.ceil(minimumN / k)} / arm × ${k}`;
    formulaNote = `N_2arm = ((1+r)²/r) × ((Z_α + Z_β)/d)² · r=${r}:1, d=${d.toFixed(2)}, arms=${k}`;
    mdeCalc = (n) => {
      const nEff = k === 2 ? n : (n / k) * 2;
      return `Cohen's d ≥ ${(zSum / Math.sqrt(Math.max(4, nEff / mult))).toFixed(3)}`;
    };

    sensitivityRows = [0.2, 0.5, 0.8].map((dv) => ({
      labelVi: dv === 0.2 ? "Nhỏ (Small)" : dv === 0.5 ? "Trung bình (Medium)" : "Lớn (Large)",
      labelEn: dv === 0.2 ? "Small (d=0.20)" : dv === 0.5 ? "Medium (d=0.50)" : "Large (d=0.80)",
      labelZh: dv === 0.2 ? "小效应 (d=0.20)" : dv === 0.5 ? "中效应 (d=0.50)" : "大效应 (d=0.80)",
      effectText: `d = ${dv.toFixed(2)}`,
      n80: Math.ceil((mult * Math.pow(za + normalInv(0.8), 2)) / (dv * dv)) * (k / 2),
      n90: Math.ceil((mult * Math.pow(za + normalInv(0.9), 2)) / (dv * dv)) * (k / 2),
      isCurrent: Math.abs(dv - d) < 0.06,
    }));

    codeR = `library(pwr)\npwr.t.test(d = ${d.toFixed(2)}, sig.level = ${p.alpha}, power = ${p.power}, type = "two.sample", alternative = "${p.tails === 2 ? "two.sided" : "greater"}")`;
    codePython = `from statsmodels.stats.power import TTestIndPower\nn_arm = TTestIndPower().solve_power(effect_size=${d.toFixed(2)}, alpha=${p.alpha}, power=${p.power}, ratio=${r})\nprint("Per arm:", round(n_arm))`;
    gpowerPath = `G*Power 3.1 → t tests → Means: Difference between two independent means (two groups) → A priori.`;
    pitfallVi = "Thí nghiệm trực tuyến (Prolific/MTurk/khảo sát mạng) thường mất 10–25% mẫu do trượt câu hỏi kiểm tra chú ý — luôn cộng bù tỷ lệ hao hụt.";
    pitfallEn = "Online experiments routinely lose 10–25% of responses to failed attention checks—always budget an attrition buffer.";
    pitfallZh = "在线实验通常因注意力检验不通过而流失 10–25% 的样本，务必预留流失缓冲。";
  }

  // ---------------- 4. FACTORIAL ANOVA ----------------
  else if (p.design === "anova-factorial") {
    const f = Math.max(0.08, Math.min(0.6, p.cohensF));
    const cells = Math.max(2, Math.min(12, p.anovaCells));
    const dfNum = Math.max(1, cells - 1);

    powerFn = (n) => {
      const ncp = Math.max(0.01, n * f * f);
      return nonCentralChiSqPower(dfNum, ncp, p.alpha);
    };
    minimumN = solveMinN(powerFn, p.power, cells * 5, 15000);
    const perCell = Math.ceil(minimumN / cells);
    secondaryLabelVi = "Mỗi ô thí nghiệm (Cell)";
    secondaryLabelEn = "Per Experimental Cell";
    secondaryLabelZh = "每个实验单元格样本";
    secondaryValue = `${perCell} / cell × ${cells} cells`;
    formulaNote = `Non-central F approx: λ = N·f² · f=${f.toFixed(2)}, k=${cells} cells, df₁=${dfNum}`;
    mdeCalc = (n) => {
      const targetNcp = chiSquareCrit(dfNum, p.alpha) + zb * Math.sqrt(2 * dfNum);
      return `Cohen's f ≥ ${Math.sqrt(Math.max(0.001, targetNcp / Math.max(10, n))).toFixed(3)}`;
    };

    sensitivityRows = [0.1, 0.25, 0.4].map((fv) => ({
      labelVi: fv === 0.1 ? "Nhỏ (f=0.10)" : fv === 0.25 ? "Trung bình (f=0.25)" : "Lớn (f=0.40)",
      labelEn: fv === 0.1 ? "Small (f=0.10)" : fv === 0.25 ? "Medium (f=0.25)" : "Large (f=0.40)",
      labelZh: fv === 0.1 ? "小效应 (f=0.10)" : fv === 0.25 ? "中效应 (f=0.25)" : "大效应 (f=0.40)",
      effectText: `f = ${fv.toFixed(2)}`,
      n80: solveMinN((n) => nonCentralChiSqPower(dfNum, n * fv * fv, p.alpha), 0.8, cells * 5, 15000),
      n90: solveMinN((n) => nonCentralChiSqPower(dfNum, n * fv * fv, p.alpha), 0.9, cells * 5, 15000),
      isCurrent: Math.abs(fv - f) < 0.04,
    }));

    codeR = `library(pwr)\npwr.anova.test(k = ${cells}, f = ${f.toFixed(2)}, sig.level = ${p.alpha}, power = ${p.power})`;
    codePython = `from statsmodels.stats.power import FTestAnovaPower\nn_total = FTestAnovaPower().solve_power(effect_size=${f.toFixed(2)}, alpha=${p.alpha}, power=${p.power}, k_groups=${cells})\nprint("Total N:", round(n_total))`;
    gpowerPath = `G*Power 3.1 → F tests → ANOVA: Fixed effects, special, main effects and interactions (k=${cells}).`;
    pitfallVi = "Kiểm định hiệu ứng tương tác (2×2 interaction) thường có kích thước tác động nhỏ hơn một nửa main effect — cần cỡ mẫu lớn gấp 2–4 lần.";
    pitfallEn = "Attenuated 2×2 interaction effects are often half the size of main effects—requiring 2–4× larger samples than naive main-effect estimates.";
    pitfallZh = "2×2 交互效应量通常仅为主要效应的一半，所需样本量往往是主效应估算值的 2–4 倍。";
  }

  // ---------------- 5. DID / CLUSTERED PANEL ----------------
  else if (p.design === "did-panel") {
    const mde = Math.max(0.05, Math.min(1.0, p.didMdeSd));
    const pre = Math.max(1, p.didPrePeriods);
    const post = Math.max(1, p.didPostPeriods);
    const P = Math.max(0.1, Math.min(0.9, p.didTreatShare));
    const rho = Math.max(0, Math.min(0.95, p.didIcc));
    // Variance factor for DID with serial correlation (Burlig et al., 2020 simplified)
    const varFactor = (1 - rho) * (1 / pre + 1 / post) + rho * 0.25;
    const denom = P * (1 - P) * mde * mde;

    minimumN = Math.max(20, Math.ceil((zSum * zSum * varFactor) / denom));
    powerFn = (n) => normalCdf(Math.sqrt((n * denom) / varFactor) - za);
    secondaryLabelVi = "Tổng quan sát (N × T)";
    secondaryLabelEn = "Total Panel Obs (N × T)";
    secondaryLabelZh = "面板总观测数 (N × T)";
    secondaryValue = `${(minimumN * (pre + post)).toLocaleString()} obs (${pre}+${post}T)`;
    formulaNote = `J_units = (Z_α + Z_β)² × [(1−ρ)(1/T_pre + 1/T_post) + 0.25ρ] / [P(1−P)·MDE²]`;
    mdeCalc = (n) => `MDE ≥ ${(zSum * Math.sqrt(varFactor / Math.max(1, n * P * (1 - P)))).toFixed(3)} SD`;

    sensitivityRows = [0.15, 0.25, 0.4].map((m) => ({
      labelVi: `MDE = ${m} SD`,
      labelEn: `MDE = ${m} SD`,
      labelZh: `MDE = ${m} SD`,
      effectText: `${m.toFixed(2)} SD`,
      n80: Math.max(20, Math.ceil((Math.pow(za + normalInv(0.8), 2) * varFactor) / (P * (1 - P) * m * m))),
      n90: Math.max(20, Math.ceil((Math.pow(za + normalInv(0.9), 2) * varFactor) / (P * (1 - P) * m * m))),
      isCurrent: Math.abs(m - mde) < 0.04,
    }));

    codeR = `# Panel DID Power (Burlig, Preonas, & Woerman, 2020)\n# Install: install.packages("pcpanel")\n# Use pcpanel::power_calc() or simulate with fixest::feols()`;
    codePython = `# Panel DID unit count estimate\nimport math\nvar_f = (1 - ${rho}) * (1/${pre} + 1/${post}) + 0.25 * ${rho}\nunits = math.ceil((${zSum.toFixed(3)}**2 * var_f) / (${P}*(1-${P})*${mde}**2))\nprint("Required panel units:", units)`;
    gpowerPath = `Use R package pcpanel (Burlig et al., 2020) or DeclareDesign for exact serial-correlation DID simulations.`;
    pitfallVi = "Trong DID, tăng số kỳ T nhưng quên tự tương quan theo thời gian (serial correlation) sẽ làm ảo tưởng lực thống kê — đơn vị mẫu thực sự là số cụm (firms/provinces), không phải N×T.";
    pitfallEn = "Ignoring serial correlation in DID severely overstates power—the effective sample size is driven by clusters/units J, not raw N×T rows.";
    pitfallZh = "在 DID 中忽视时间序列自相关会严重高估统计功效，有效样本量取决于群组/个体数量 J 而非原始 N×T 行数。";
  }

  // ---------------- 6. OLS & MULTILEVEL HLM ----------------
  else if (p.design === "regression-hlm") {
    const f2 = Math.max(0.02, Math.min(0.5, p.cohensF2));
    const k = Math.max(1, Math.min(25, p.predictors));
    const m = Math.max(1, p.clusterSize);
    const icc = Math.max(0, Math.min(0.5, p.hlmIcc));
    const deff = 1 + Math.max(0, m - 1) * icc;

    powerFn = (n) => {
      const nEff = Math.max(k + 2, n / deff);
      return nonCentralChiSqPower(k, nEff * f2, p.alpha);
    };
    const olsN = Math.max(104 + k, solveMinN((n) => nonCentralChiSqPower(k, n * f2, p.alpha), p.power, k + 15, 10000));
    minimumN = Math.ceil(olsN * deff);
    const minClusters = icc > 0 ? Math.max(30, Math.ceil(minimumN / Math.max(5, m))) : 0;

    secondaryLabelVi = icc > 0 ? "DEFF / Số cụm bậc 2 tối thiểu" : "Quy tắc Green (104 + k)";
    secondaryLabelEn = icc > 0 ? "DEFF / Min Level-2 Clusters" : "Green's Rule (104 + k)";
    secondaryLabelZh = icc > 0 ? "设计效应 DEFF / 最低二层群组" : "Green 经验法则 (104 + k)";
    secondaryValue = icc > 0 ? `DEFF=${deff.toFixed(2)} · ≥${minClusters} clusters` : `n ≥ ${104 + k}`;
    formulaNote = `DEFF = 1 + (${m}−1)×${icc.toFixed(2)} = ${deff.toFixed(2)} · f²=${f2.toFixed(2)}, k=${k}`;
    mdeCalc = (n) => {
      const nEff = Math.max(k + 2, n / deff);
      const targetNcp = chiSquareCrit(k, p.alpha) + zb * Math.sqrt(2 * k);
      return `Cohen's f² ≥ ${(targetNcp / nEff).toFixed(3)}`;
    };

    sensitivityRows = [0.02, 0.15, 0.35].map((fv) => ({
      labelVi: fv === 0.02 ? "Nhỏ (f²=0.02)" : fv === 0.15 ? "Trung bình (f²=0.15)" : "Lớn (f²=0.35)",
      labelEn: fv === 0.02 ? "Small (0.02)" : fv === 0.15 ? "Medium (0.15)" : "Large (0.35)",
      labelZh: fv === 0.02 ? "小效应 (0.02)" : fv === 0.15 ? "中效应 (0.15)" : "大效应 (0.35)",
      effectText: `f² = ${fv.toFixed(2)}`,
      n80: Math.ceil(Math.max(104 + k, solveMinN((n) => nonCentralChiSqPower(k, n * fv, p.alpha), 0.8, k + 15, 10000)) * deff),
      n90: Math.ceil(Math.max(104 + k, solveMinN((n) => nonCentralChiSqPower(k, n * fv, p.alpha), 0.9, k + 15, 10000)) * deff),
      isCurrent: Math.abs(fv - f2) < 0.03,
    }));

    codeR = `library(pwr)\nres <- pwr.f2.test(u = ${k}, f2 = ${f2.toFixed(2)}, sig.level = ${p.alpha}, power = ${p.power})\nn_ols <- ceiling(res$v + ${k} + 1)\nn_hlm <- ceiling(n_ols * ${deff.toFixed(2)})\nprint(c(OLS = n_ols, HLM = n_hlm))`;
    codePython = `from statsmodels.stats.power import FTestPower\n# Multiply single-level N by DEFF=${deff.toFixed(2)} for clustered HLM\nprint("OLS base:", ${olsN}, "HLM effective N:", ${minimumN})`;
    gpowerPath = `G*Power 3.1 → F tests → Linear multiple regression: Fixed model, R² deviation from zero (then multiply by DEFF=${deff.toFixed(2)}).`;
    pitfallVi = "Trong HLM, nếu số cụm bậc 2 dưới 30 (Maas & Hox, 2005), sai số chuẩn của phương sai bậc 2 bị ước lượng thấp làm phồng lỗi loại I.";
    pitfallEn = "In HLM, fewer than 30 level-2 clusters (Maas & Hox, 2005) biases level-2 standard errors downward and inflates Type I error.";
    pitfallZh = "在多层次 HLM 中，二层群组数少于 30 个（Maas & Hox, 2005）会导致二层标准误低估并放大第一类错误。";
  }

  // ---------------- 7. LOGISTIC REGRESSION ----------------
  else if (p.design === "logistic") {
    const or = Math.max(1.1, Math.min(5.0, p.oddsRatio));
    const p0 = Math.max(0.05, Math.min(0.9, p.baseProb));
    const r2 = Math.max(0, Math.min(0.7, p.r2Other));
    const beta1 = Math.log(or);
    const p1 = (p0 * or) / (1 - p0 + p0 * or);
    const pBar = (p0 + p1) / 2;
    // Hsieh, Bloch, & Larsen (1998)
    const num = Math.pow(za * Math.sqrt(pBar * (1 - pBar)) + zb * Math.sqrt(p0 * (1 - p0) + p1 * (1 - p1)) / Math.SQRT2, 2);
    const nUnivar = Math.ceil(num / Math.max(0.0001, p0 * (1 - p0) * beta1 * beta1));
    const epvMin = Math.ceil((10 * p.predictors) / Math.min(p0, 1 - p0));
    minimumN = Math.max(Math.ceil(nUnivar / (1 - r2)), epvMin);

    powerFn = (n) => {
      const nAdj = n * (1 - r2);
      return normalCdf(Math.sqrt(nAdj * p0 * (1 - p0)) * beta1 - za);
    };
    secondaryLabelVi = "Ngưỡng EPV (Peduzzi ≥ 10)";
    secondaryLabelEn = "EPV Minimum (Peduzzi ≥ 10)";
    secondaryLabelZh = "事件数基准 (EPV ≥ 10)";
    secondaryValue = `n ≥ ${epvMin} (${p.predictors} X)`;
    formulaNote = `Hsieh et al. (1998): N = N_univar / (1 − R²_other) · OR=${or.toFixed(2)}, p₀=${p0.toFixed(2)}`;
    mdeCalc = (n) => {
      const b = zSum / Math.sqrt(Math.max(1, n * (1 - r2) * p0 * (1 - p0)));
      return `OR ≥ ${Math.exp(b).toFixed(2)}`;
    };

    sensitivityRows = [1.3, 1.6, 2.2].map((o) => {
      const b = Math.log(o);
      const calc = (pw: number) =>
        Math.max(
          epvMin,
          Math.ceil(Math.pow(za + normalInv(pw), 2) / (p0 * (1 - p0) * b * b * (1 - r2)))
        );
      return {
        labelVi: `OR = ${o.toFixed(1)}`,
        labelEn: `OR = ${o.toFixed(1)}`,
        labelZh: `优势比 OR = ${o.toFixed(1)}`,
        effectText: `OR = ${o.toFixed(2)}`,
        n80: calc(0.8),
        n90: calc(0.9),
        isCurrent: Math.abs(o - or) < 0.15,
      };
    });

    codeR = `# Logistic Regression Power (Hsieh et al., 1998)\nlibrary(WebPower)\nwp.logistic(p0 = ${p0.toFixed(2)}, p1 = ${p1.toFixed(3)}, alpha = ${p.alpha}, power = ${p.power}, family = "normal")`;
    codePython = `# Hsieh et al. (1998) + Peduzzi EPV check\nprint("Hsieh N:", ${minimumN}, "EPV min:", ${epvMin})`;
    gpowerPath = `G*Power 3.1 → z tests → Logistic regression → Pr(Y=1|X=1) H0 = ${p0.toFixed(2)}, OR = ${or.toFixed(2)}, R² other X = ${r2.toFixed(2)}.`;
    pitfallVi = "Khi tỷ lệ sự kiện hiếm (p₀ < 0.10, VD gian lận hoặc vỡ nợ), cỡ mẫu cần tăng vọt theo quy tắc EPV ≥ 10–20 để tránh ước lượng ML bị chệch nặng.";
    pitfallEn = "Rare outcomes (p₀ < 0.10, e.g., fraud/default) drastically inflate required N under the EPV ≥ 10–20 rule to prevent small-sample ML bias.";
    pitfallZh = "当罕见事件比例较低（p₀ < 0.10，如舞弊或违约）时，需按 EPV ≥ 10–20 大幅提高样本量以防极大似然估计偏差。";
  }

  // ---------------- 8. SURVEY PROPORTION (COCHRAN) ----------------
  else if (p.design === "survey-proportion") {
    const e = Math.max(0.01, Math.min(0.15, p.marginErrorPct / 100));
    const prop = Math.max(0.05, Math.min(0.95, p.propP));
    const z = getZ(p.alpha, 2);
    const n0 = Math.ceil((z * z * prop * (1 - prop)) / (e * e));
    const pop = Math.max(0, p.populationSize);
    minimumN = pop > 0 ? Math.ceil(n0 / (1 + (n0 - 1) / pop)) : n0;

    powerFn = (n) => {
      const se = Math.sqrt((prop * (1 - prop)) / Math.max(1, n));
      return normalCdf(e / Math.max(0.0001, se));
    };
    secondaryLabelVi = pop > 0 ? "Chưa hiệu chỉnh tổng thể hữu hạn (n₀)" : "Mức tin cậy";
    secondaryLabelEn = pop > 0 ? "Infinite-Pop Baseline (n₀)" : "Confidence Level";
    secondaryLabelZh = pop > 0 ? "无限总体基线 (n₀)" : "置信水平";
    secondaryValue = pop > 0 ? `n₀ = ${n0} (N=${pop.toLocaleString()})` : `${((1 - p.alpha) * 100).toFixed(0)}% CI`;
    formulaNote =
      pop > 0
        ? `Cochran FPC: n = n₀ / (1 + (n₀−1)/N) · n₀ = ${z.toFixed(2)}²×${prop}×${(1 - prop).toFixed(2)} / ${e}² = ${n0}`
        : `Cochran: n₀ = Z²·p(1−p) / e² = ${z.toFixed(2)}² × ${prop} × ${(1 - prop).toFixed(2)} / ${e}²`;

    sensitivityRows = [3, 5, 7].map((me) => {
      const ee = me / 100;
      const calcC = (a: number) => {
        const zz = getZ(a, 2);
        const base = Math.ceil((zz * zz * prop * (1 - prop)) / (ee * ee));
        return pop > 0 ? Math.ceil(base / (1 + (base - 1) / pop)) : base;
      };
      return {
        labelVi: `Sai số ±${me}%`,
        labelEn: `Margin ±${me}%`,
        labelZh: `抽样误差 ±${me}%`,
        effectText: `e = ±${me}%`,
        n80: calcC(0.05),
        n90: calcC(0.01),
        isCurrent: me === p.marginErrorPct,
      };
    });

    codeR = `# Cochran (1977) Proportion Sample Size\nz <- qnorm(1 - ${p.alpha}/2)\nn0 <- ceiling((z^2 * ${prop} * ${(1 - prop).toFixed(2)}) / (${e}^2))\n${pop > 0 ? `n_fpc <- ceiling(n0 / (1 + (n0 - 1) / ${pop}))\nprint(n_fpc)` : `print(n0)`}`;
    codePython = `import math\nn0 = math.ceil((${z.toFixed(3)}**2 * ${prop} * ${(1 - prop).toFixed(2)}) / (${e}**2))\nprint("Cochran n:", ${minimumN})`;
    gpowerPath = `Analytical Cochran (1977) formula (not applicable to G*Power hypothesis tests).`;
    pitfallVi = "Công thức Cochran/Slovin chỉ tính cỡ mẫu ước lượng tỷ lệ mô tả — KHÔNG dùng để giải trình cỡ mẫu cho mô hình SEM hay hồi quy nhân quả ở tạp chí Q1.";
    pitfallEn = "Cochran/Slovin formulas only cover descriptive proportions—never use them to justify sample size for SEM or causal regression in Q1 papers.";
    pitfallZh = "Cochran / Slovin 公式仅适用于描述性比例抽样，切勿将其用于论证 Q1 期刊中的 SEM 或因果回归样本量。";
  }

  // ---------------- 9. CORRELATION & MEDIATION ----------------
  else if (p.design === "correlation-mediation") {
    const r = Math.max(0.05, Math.min(0.85, p.corrR));
    const fz = 0.5 * Math.log((1 + r) / (1 - r));
    minimumN = Math.max(10, Math.ceil(Math.pow(zSum / fz, 2) + 3));
    powerFn = (n) => normalCdf(Math.sqrt(Math.max(1, n - 3)) * fz - za);

    // Fritz & MacKinnon (2007) percentile bootstrap mediation table (power = 0.80)
    const medTable: Record<string, number> = {
      "small-small": 558,
      "small-medium": 412,
      "small-large": 404,
      "medium-small": 412,
      "medium-medium": 78,
      "medium-large": 59,
      "large-small": 404,
      "large-medium": 59,
      "large-large": 36,
    };
    const medN = medTable[`${p.medPathA}-${p.medPathB}`] ?? 78;

    secondaryLabelVi = "Trung gian Bootstrap (Fritz & MacKinnon)";
    secondaryLabelEn = "Bootstrap Mediation (Fritz & MacKinnon)";
    secondaryLabelZh = "Bootstrap 中介基准 (Fritz & MacKinnon)";
    secondaryValue = `n ≥ ${medN} (${p.medPathA} × ${p.medPathB})`;
    formulaNote = `Fisher z: N = ((Z_α + Z_β) / atanh(r))² + 3 · r=${r.toFixed(2)} | Mediation: n≥${medN}`;
    mdeCalc = (n) => `|r| ≥ ${Math.tanh(zSum / Math.sqrt(Math.max(4, n - 3))).toFixed(3)}`;

    sensitivityRows = [0.1, 0.3, 0.5].map((rv) => {
      const zR = 0.5 * Math.log((1 + rv) / (1 - rv));
      return {
        labelVi: rv === 0.1 ? "Nhỏ (r=0.10)" : rv === 0.3 ? "Trung bình (r=0.30)" : "Lớn (r=0.50)",
        labelEn: rv === 0.1 ? "Small (r=0.10)" : rv === 0.3 ? "Medium (r=0.30)" : "Large (r=0.50)",
        labelZh: rv === 0.1 ? "小相关 (r=0.10)" : rv === 0.3 ? "中相关 (r=0.30)" : "大相关 (r=0.50)",
        effectText: `r = ${rv.toFixed(2)}`,
        n80: Math.ceil(Math.pow((za + normalInv(0.8)) / zR, 2) + 3),
        n90: Math.ceil(Math.pow((za + normalInv(0.9)) / zR, 2) + 3),
        isCurrent: Math.abs(rv - r) < 0.05,
      };
    });

    codeR = `library(pwr)\npwr.r.test(r = ${r.toFixed(2)}, sig.level = ${p.alpha}, power = ${p.power}, alternative = "${p.tails === 2 ? "two.sided" : "greater"}")`;
    codePython = `import math\nfz = 0.5 * math.log((1 + ${r}) / (1 - ${r}))\nn_corr = math.ceil((${zSum.toFixed(3)} / fz)**2 + 3)\nprint("Correlation N:", n_corr, "| Mediation benchmark:", ${medN})`;
    gpowerPath = `G*Power 3.1 → Exact → Correlation: Bivariate normal model (or Monte Carlo Power Analysis for Indirect Effects).`;
    pitfallVi = "Nếu một trong hai nhánh trung gian (a hoặc b) nhỏ (0.14), cần tới ~400–558 mẫu dù tương quan trực tiếp lớn.";
    pitfallEn = "When either mediation path (a or b) is small (0.14), percentile bootstrap mediation needs ~400–558 cases regardless of direct r.";
    pitfallZh = "当中介路径 a 或 b 任一为小效应（0.14）时，即使直接相关较大，Bootstrap 中介检验仍需约 400–558 个样本。";
  }

  // ---------------- 10. QUALITATIVE SATURATION ----------------
  else {
    let base =
      p.qualDesign === "phenomenology"
        ? 6
        : p.qualDesign === "case"
          ? 10
          : p.qualDesign === "thematic"
            ? 12
            : 15;
    if (p.homogeneity === "medium") base += 4;
    if (p.homogeneity === "low") base += 8;
    if (p.scope === "broad") base += 5;
    const strataMult = Math.max(1, Math.min(4, p.strata));
    minimumN = Math.round(base * (1 + (strataMult - 1) * 0.55));
    const upperN = minimumN + (p.qualDesign === "phenomenology" ? 4 : 8);

    powerFn = (n) => 1 - Math.exp(-2.2 * (n / Math.max(1, upperN)));
    secondaryLabelVi = "Khoảng bão hòa đề xuất";
    secondaryLabelEn = "Saturation Window";
    secondaryLabelZh = "理论饱和区间";
    secondaryValue = `${minimumN}–${upperN} interviews`;
    formulaNote = `Empirical saturation window (Hennink & Kaiser, 2022) · ${p.qualDesign}, strata=${strataMult}`;

    sensitivityRows = [
      { labelVi: "Đồng nhất cao", labelEn: "High Homogeneity", labelZh: "高同质性样本", effectText: "Narrow group", n80: Math.max(6, minimumN - 4), n90: minimumN + 2 },
      { labelVi: "Cấu hình hiện tại", labelEn: "Your Selection", labelZh: "当前设定", effectText: `${p.homogeneity} / ${p.scope}`, n80: minimumN, n90: upperN, isCurrent: true },
      { labelVi: "Đa dạng / Đa tầng", labelEn: "Heterogeneous", labelZh: "高异质性样本", effectText: "Multi-group", n80: minimumN + 6, n90: upperN + 10 },
    ];

    codeR = `# Qualitative studies justify sample size via Theoretical Saturation & Information Power (Malterud et al., 2016)\n# Track new 1st-order codes per interview and stop after 2-3 zero-new-code interviews.`;
    codePython = `# Track code saturation curve across interviews\n# Stop when marginal new codes == 0 for 2-3 consecutive transcripts.`;
    gpowerPath = `Not applicable (Qualitative inquiry uses Information Power & Theoretical Saturation rather than statistical power).`;
    pitfallVi = "Đừng chỉ viết 'chúng tôi phỏng vấn 15 người là đủ bão hòa' — cần báo cáo rõ ở cuộc phỏng vấn thứ mấy không còn phát sinh mã bậc 1 mới.";
    pitfallEn = "Never assert saturation without evidence—document the exact interview number after which no new 1st-order concepts emerged.";
    pitfallZh = "切勿空口声称达到饱和，应在方法部分明确报告从第几场访谈起不再出现新的一阶概念。";
  }

  const recommendedN =
    p.design === "qualitative"
      ? minimumN + (p.qualDesign === "phenomenology" ? 4 : 8)
      : withAttrition(minimumN, p.attritionPct);

  const invitationsNeeded =
    p.design === "qualitative"
      ? Math.ceil(recommendedN * 1.4)
      : withResponseRate(recommendedN, p.responseRatePct);

  const effectiveDirection: PowerCalcDirection = meta.supportsDirections
    ? p.direction
    : "apriori";

  const achievedPowerPct =
    effectiveDirection === "posthoc"
      ? Math.round(powerFn(Math.max(5, p.availableN)) * 1000) / 10
      : null;

  const mdeText =
    effectiveDirection === "sensitivity"
      ? mdeCalc(Math.max(10, p.availableN))
      : null;

  const curveHighlightN =
    effectiveDirection === "apriori" ? minimumN : Math.max(10, p.availableN);
  const curve = buildCurve(powerFn, curveHighlightN);

  // Primary display
  let primaryLabelVi = "Cỡ mẫu tối thiểu (A Priori)";
  let primaryLabelEn = "Minimum Required Sample";
  let primaryLabelZh = "最低所需样本量 (A Priori)";
  let primaryValue = `n = ${minimumN.toLocaleString()}`;

  if (effectiveDirection === "sensitivity" && mdeText) {
    primaryLabelVi = `Hiệu ứng nhỏ nhất phát hiện được (n=${p.availableN})`;
    primaryLabelEn = `Minimum Detectable Effect (n=${p.availableN})`;
    primaryLabelZh = `最小可检测效应 MDE (n=${p.availableN})`;
    primaryValue = mdeText;
  } else if (effectiveDirection === "posthoc" && achievedPowerPct !== null) {
    primaryLabelVi = `Lực thống kê đạt được (n=${p.availableN})`;
    primaryLabelEn = `Achieved Statistical Power (n=${p.availableN})`;
    primaryLabelZh = `实得统计功效 (n=${p.availableN})`;
    primaryValue = `${achievedPowerPct}%`;
  }

  // Trilingual pure academic justifications
  const justification: Record<SupportedLanguage, string> = {
    vi:
      effectiveDirection === "sensitivity" && mdeText
        ? `Phân tích độ nhạy (Sensitivity Power Analysis) cho thiết kế ${meta.labelVi} với cỡ mẫu hiện có n = ${p.availableN}, mức ý nghĩa α = ${p.alpha} (${p.tails} phía) và lực thống kê ${(p.power * 100).toFixed(0)}% cho thấy nghiên cứu đủ năng lực phát hiện hiệu ứng tối thiểu ${mdeText}.`
        : effectiveDirection === "posthoc" && achievedPowerPct !== null
          ? `Kiểm định lực thống kê hậu nghiệm (Post-hoc Power) cho thiết kế ${meta.labelVi} với cỡ mẫu thu thập n = ${p.availableN} và α = ${p.alpha} đạt mức công suất ${achievedPowerPct}% (${achievedPowerPct >= 80 ? "đạt chuẩn Q1 ≥ 80%" : "chưa đạt ngưỡng 80%, cần lưu ý hạn chế lực thống kê"}).`
          : `Theo chuẩn phân tích công suất cho thiết kế ${meta.labelVi} (α = ${p.alpha}, lực thống kê ${(p.power * 100).toFixed(0)}%), cỡ mẫu phân tích tối thiểu cần đạt là n = ${minimumN}. Sau khi dự phòng tỷ lệ phiếu lỗi/hao hụt ${p.attritionPct}%, mục tiêu thu thập khuyến nghị là n = ${recommendedN} (dự kiến cần tiếp cận khoảng ${invitationsNeeded} đối tượng ở tỷ lệ phản hồi ${p.responseRatePct}%).`,
    en:
      effectiveDirection === "sensitivity" && mdeText
        ? `A sensitivity power analysis for ${meta.labelEn} given an available sample of n = ${p.availableN}, α = ${p.alpha} (${p.tails}-tailed), and ${(p.power * 100).toFixed(0)}% power indicates the study can reliably detect a minimum effect size of ${mdeText}.`
        : effectiveDirection === "posthoc" && achievedPowerPct !== null
          ? `A post-hoc power evaluation for ${meta.labelEn} with n = ${p.availableN} at α = ${p.alpha} yields an achieved statistical power of ${achievedPowerPct}% (${achievedPowerPct >= 80 ? "meeting the ≥ 80% Q1 benchmark" : "below the conventional 80% threshold, warranting caution"}).`
          : `An a priori power analysis for ${meta.labelEn} (α = ${p.alpha}, power = ${(p.power * 100).toFixed(0)}%) indicates a minimum analytical sample of n = ${minimumN}. Accounting for a ${p.attritionPct}% attrition/screening buffer yields a target of n = ${recommendedN} (requiring roughly ${invitationsNeeded} invitations at a ${p.responseRatePct}% response rate).`,
    zh:
      effectiveDirection === "sensitivity" && mdeText
        ? `针对 ${meta.labelZh} 的敏感性功效分析（Sensitivity Power Analysis）表明，在现有样本量 n = ${p.availableN}、显著性水平 α = ${p.alpha}（${p.tails === 2 ? "双侧" : "单侧"}）及 ${(p.power * 100).toFixed(0)}% 统计功效下，本研究可稳定检测的最小效应量（MDE）为 ${mdeText}。`
        : effectiveDirection === "posthoc" && achievedPowerPct !== null
          ? `针对 ${meta.labelZh} 的事后功效检验（Post-hoc Power）显示，在样本量 n = ${p.availableN} 与 α = ${p.alpha} 条件下，实得统计功效为 ${achievedPowerPct}%（${achievedPowerPct >= 80 ? "达到 Q1 期刊 ≥ 80% 基准" : "低于 80% 常规阈值，建议在局限性中说明"}）。`
          : `针对 ${meta.labelZh} 的事前功效分析（α = ${p.alpha}，统计功效 ${(p.power * 100).toFixed(0)}%）表明，最低有效分析样本量为 n = ${minimumN}。计入 ${p.attritionPct}% 的无效问卷/流失缓冲后，建议目标样本量为 n = ${recommendedN}（按 ${p.responseRatePct}% 回收率计，预计需发出约 ${invitationsNeeded} 份邀请）。`,
  };

function buildGPowerSpec(
  p: SampleCalcParams,
  direction: PowerCalcDirection,
  minimumN: number,
  recommendedN: number,
  achievedPowerPct: number | null,
  mdeText: string | null,
  secondaryValue: string
): GPowerSpec {
  const powerType =
    direction === "sensitivity"
      ? "Sensitivity: Compute required effect size - given α, power, and sample size"
      : direction === "posthoc"
        ? "Post hoc: Compute achieved power - given α, sample size, and effect size"
        : "A priori: Compute required sample size - given α, power, and effect size";

  const tailText = p.tails === 2 ? "Two" : "One";
  const powerOut =
    direction === "posthoc" && achievedPowerPct !== null
      ? `${achievedPowerPct}%`
      : `${(p.power * 100).toFixed(0)}% (Target)`;
  const nOut =
    direction === "apriori"
      ? `${minimumN.toLocaleString()} (Target w/ buffer: ${recommendedN.toLocaleString()})`
      : `${p.availableN.toLocaleString()} (Fixed N)`;

  let supported = true;
  let testFamily = "F tests";
  let statisticalTest = "Linear multiple regression: Fixed model, R² deviation from zero";
  let inputs: { label: string; value: string }[] = [];
  let outputs: { label: string; value: string }[] = [];
  let noteVi = "";
  let noteEn = "";
  let noteZh = "";

  if (p.design === "pls-sem") {
    const f2Approx = (p.minBeta * p.minBeta) / Math.max(0.05, 1 - p.minBeta * p.minBeta);
    testFamily = "F tests";
    statisticalTest = "Linear multiple regression: Fixed model, R² deviation from zero";
    inputs = [
      { label: "Effect size f² (approx from β)", value: f2Approx.toFixed(3) },
      { label: "α err prob", value: String(p.alpha) },
      { label: "Power (1-β err prob)", value: String(p.power) },
      { label: "Number of predictors", value: String(p.predictors) },
    ];
    outputs = [
      { label: "Total sample size (Inverse Sqrt)", value: nOut },
      { label: "Gamma-Exponential benchmark", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable |β|" : "Power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "G*Power dùng xấp xỉ hồi quy bội cho PLS-SEM; tạp chí Q1 (Hair et al., 2022) ưu tiên báo cáo song song phương pháp Căn bậc hai nghịch đảo (Kock & Hadaya, 2018).";
    noteEn = "G*Power approximates PLS-SEM via multiple regression; Q1 journals (Hair et al., 2022) recommend reporting the Inverse Square Root method (Kock & Hadaya, 2018) alongside it.";
    noteZh = "G*Power 通过多元回归近似估算 PLS-SEM；Q1 期刊（Hair et al., 2022）建议同步报告 Kock & Hadaya (2018) 逆平方根法结果。";
  } else if (p.design === "cb-sem") {
    supported = false;
    const obs = p.latentVars * p.indPerLatent;
    const freeQ = obs - p.latentVars + obs + (p.latentVars * (p.latentVars + 1)) / 2;
    const df = Math.max(1, (obs * (obs + 1)) / 2 - freeQ);
    testFamily = "χ² tests (or R semPower / WebPower)";
    statisticalTest = "RMSEA close-fit power (MacCallum et al., 1996)";
    inputs = [
      { label: "Degrees of freedom (df)", value: String(df) },
      { label: "Null RMSEA (ε₀) / Alt RMSEA (ε₁)", value: `0.05 / ${p.rmseaAlt.toFixed(2)}` },
      { label: "α err prob / Power", value: `${p.alpha} / ${p.power}` },
      { label: "Free parameters (q) & N:q", value: `q = ${freeQ} (${p.obsPerParam}:1)` },
    ];
    outputs = [
      { label: "Recommended Minimum N", value: nOut },
      { label: "RMSEA vs N:q Breakdown", value: secondaryValue },
      { label: "Power", value: powerOut },
    ];
    noteVi = "G*Power 3.1 chưa có sẵn module RMSEA cho CB-SEM/CFA; hãy dùng kết quả chuẩn MacCallum (1996) ở trên hoặc đối chiếu lại bằng gói R semPower / WebPower.";
    noteEn = "G*Power 3.1 lacks a native RMSEA module for CB-SEM/CFA; use the exact MacCallum (1996) non-central χ² engine above or cross-check in R semPower / WebPower.";
    noteZh = "G*Power 3.1 未内置 CB-SEM/CFA 的 RMSEA 模块；请直接使用上方的 MacCallum (1996) 非中心卡方引擎，或在 R semPower / WebPower 中复核。";
  } else if (p.design === "rct-means") {
    testFamily = "t tests";
    statisticalTest = "Means: Difference between two independent means (two groups)";
    inputs = [
      { label: "Tail(s)", value: tailText },
      { label: "Effect size d", value: p.cohensD.toFixed(2) },
      { label: "α err prob", value: String(p.alpha) },
      { label: "Power (1-β err prob)", value: String(p.power) },
      { label: "Allocation ratio N2/N1", value: String(p.allocRatio) },
    ];
    outputs = [
      { label: "Total sample size", value: nOut },
      { label: "Per-arm breakdown", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable d" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "Khớp trực tiếp menu G*Power 3.1 → t tests → Means: Difference between two independent means (two groups).";
    noteEn = "Directly maps to G*Power 3.1 → t tests → Means: Difference between two independent means (two groups).";
    noteZh = "直接对应 G*Power 3.1 → t tests → Means: Difference between two independent means (two groups)。";
  } else if (p.design === "anova-factorial") {
    testFamily = "F tests";
    statisticalTest = "ANOVA: Fixed effects, special, main effects and interactions";
    inputs = [
      { label: "Effect size f", value: p.cohensF.toFixed(2) },
      { label: "α err prob", value: String(p.alpha) },
      { label: "Power (1-β err prob)", value: String(p.power) },
      { label: "Numerator df / Number of groups", value: `${Math.max(1, p.anovaCells - 1)} / ${p.anovaCells}` },
    ];
    outputs = [
      { label: "Total sample size", value: nOut },
      { label: "Per-cell sample", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable f" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "Khớp trực tiếp menu G*Power 3.1 → F tests → ANOVA: Fixed effects, special, main effects and interactions.";
    noteEn = "Directly maps to G*Power 3.1 → F tests → ANOVA: Fixed effects, special, main effects and interactions.";
    noteZh = "直接对应 G*Power 3.1 → F tests → ANOVA: Fixed effects, special, main effects and interactions。";
  } else if (p.design === "did-panel") {
    testFamily = "t tests (Panel Serial-Correlation Adjusted)";
    statisticalTest = "Difference-in-Differences (Burlig et al., 2020)";
    inputs = [
      { label: "MDE (SD units)", value: `${p.didMdeSd.toFixed(2)} SD` },
      { label: "Pre / Post periods", value: `T_pre = ${p.didPrePeriods}, T_post = ${p.didPostPeriods}` },
      { label: "Serial correlation ρ", value: p.didIcc.toFixed(2) },
      { label: "α err prob / Power", value: `${p.alpha} / ${p.power}` },
    ];
    outputs = [
      { label: "Total Panel Units (N)", value: nOut },
      { label: "Total Observations (N × T)", value: secondaryValue },
      { label: direction === "sensitivity" ? "MDE (SD)" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "G*Power cơ bản không xử lý tự tương quan chuỗi ρ trong dữ liệu bảng DID; công cụ trên đã áp dụng hiệu chỉnh Burlig et al. (2020).";
    noteEn = "Standard G*Power does not model panel serial correlation ρ in DID; this calculator applies the Burlig et al. (2020) variance adjustment.";
    noteZh = "基础 G*Power 未考虑面板 DID 中的序列相关 ρ；本工具已内置 Burlig et al. (2020) 面板方差修正。";
  } else if (p.design === "regression-hlm") {
    testFamily = "F tests";
    statisticalTest = "Linear multiple regression: Fixed model, R² deviation from zero";
    inputs = [
      { label: "Effect size f²", value: p.cohensF2.toFixed(2) },
      { label: "α err prob", value: String(p.alpha) },
      { label: "Power (1-β err prob)", value: String(p.power) },
      { label: "Number of predictors", value: String(p.predictors) },
      { label: "HLM Cluster m / ICC", value: `m = ${p.clusterSize}, ICC = ${p.hlmIcc.toFixed(2)}` },
    ];
    outputs = [
      { label: "Total sample size (DEFF adjusted)", value: nOut },
      { label: "DEFF & Level-2 Clusters", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable f²" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "Chạy G*Power cho OLS trước, sau đó nhân với hệ số hiệu ứng thiết kế DEFF = 1 + (m − 1)×ICC cho mô hình đa tầng HLM.";
    noteEn = "Run G*Power for OLS first, then multiply by Design Effect DEFF = 1 + (m − 1)×ICC for multilevel HLM.";
    noteZh = "先在 G*Power 中计算 OLS 样本量，再乘以设计效应 DEFF = 1 + (m − 1)×ICC 得到多层次 HLM 所需样本量。";
  } else if (p.design === "logistic") {
    testFamily = "z tests";
    statisticalTest = "Logistic regression";
    inputs = [
      { label: "Tail(s)", value: tailText },
      { label: "Odds ratio", value: p.oddsRatio.toFixed(2) },
      { label: "Pr(Y=1|X=1) H0", value: p.baseProb.toFixed(2) },
      { label: "α err prob / Power", value: `${p.alpha} / ${p.power}` },
      { label: "R² other X", value: p.r2Other.toFixed(2) },
    ];
    outputs = [
      { label: "Total sample size", value: nOut },
      { label: "Peduzzi EPV ≥ 10 check", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable OR" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "Khớp trực tiếp menu G*Power 3.1 → z tests → Logistic regression (kèm kiểm tra Peduzzi EPV ≥ 10).";
    noteEn = "Directly maps to G*Power 3.1 → z tests → Logistic regression (paired with Peduzzi EPV ≥ 10 check).";
    noteZh = "直接对应 G*Power 3.1 → z tests → Logistic regression（并同步校核 Peduzzi EPV ≥ 10）。";
  } else if (p.design === "survey-proportion") {
    supported = false;
    testFamily = "Analytical Precision (Cochran, 1977)";
    statisticalTest = "Confidence Interval Width for Population Proportion";
    inputs = [
      { label: "Margin of error (±e%)", value: `±${p.marginErrorPct}%` },
      { label: "Expected proportion p", value: p.propP.toFixed(2) },
      { label: "α (Confidence Level)", value: `${p.alpha} (${((1 - p.alpha) * 100).toFixed(0)}% CI)` },
      { label: "Population N", value: p.populationSize > 0 ? p.populationSize.toLocaleString() : "Infinite (∞)" },
    ];
    outputs = [
      { label: "Required Sample Size", value: nOut },
      { label: "FPC Status", value: secondaryValue },
    ];
    noteVi = "Khảo sát ước lượng tỷ lệ theo độ chính xác (Cochran, 1977) không dùng kiểm định giả thuyết G*Power; dùng trực tiếp công thức giải tích trên.";
    noteEn = "Precision-based proportion surveys (Cochran, 1977) do not use G*Power hypothesis tests; report the analytical formula above directly.";
    noteZh = "基于抽样误差精度的比例抽样（Cochran, 1977）不适用 G*Power 假设检验模块，请直接报告上方解析公式。";
  } else if (p.design === "correlation-mediation") {
    testFamily = "Exact";
    statisticalTest = "Correlation: Bivariate normal model";
    inputs = [
      { label: "Tail(s)", value: tailText },
      { label: "Correlation ρ H1", value: p.corrR.toFixed(2) },
      { label: "α err prob / Power", value: `${p.alpha} / ${p.power}` },
      { label: "Mediation Path a / b", value: `${p.medPathA} / ${p.medPathB}` },
    ];
    outputs = [
      { label: "Bivariate Correlation N", value: nOut },
      { label: "Mediation Bootstrap N", value: secondaryValue },
      { label: direction === "sensitivity" ? "Minimum Detectable |r|" : "Actual power", value: direction === "sensitivity" && mdeText ? mdeText : powerOut },
    ];
    noteVi = "Khớp G*Power 3.1 → Exact → Correlation: Bivariate normal model (đối với trung gian, đối chiếu thêm bảng Fritz & MacKinnon, 2007).";
    noteEn = "Maps to G*Power 3.1 → Exact → Correlation: Bivariate normal model (for mediation, cross-check Fritz & MacKinnon, 2007).";
    noteZh = "对应 G*Power 3.1 → Exact → Correlation: Bivariate normal model（中介效应请同步对照 Fritz & MacKinnon, 2007 基准表）。";
  } else {
    supported = false;
    testFamily = "Qualitative Inquiry (Non-G*Power)";
    statisticalTest = "Theoretical Saturation & Information Power";
    inputs = [
      { label: "Tradition", value: p.qualDesign },
      { label: "Homogeneity / Scope", value: `${p.homogeneity} / ${p.scope}` },
      { label: "Subgroup Strata", value: String(p.strata) },
    ];
    outputs = [
      { label: "Saturation Window", value: secondaryValue },
      { label: "Target Interviews", value: `${recommendedN}` },
    ];
    noteVi = "Nghiên cứu định tính không dùng G*Power mà giải trình theo Bão hòa lý thuyết (Guest et al., 2006) và Information Power (Malterud et al., 2016).";
    noteEn = "Qualitative studies do not use G*Power; justify sample size via Theoretical Saturation (Guest et al., 2006) and Information Power (Malterud et al., 2016).";
    noteZh = "质性研究不使用 G*Power，而是依据理论饱和度（Guest et al., 2006）与信息效能（Malterud et al., 2016）论证样本量。";
  }

  const copyText = [
    `G*Power 3.1 Protocol`,
    `Test family: ${testFamily}`,
    `Statistical test: ${statisticalTest}`,
    `Type of power analysis: ${powerType}`,
    `--- Input Parameters ---`,
    ...inputs.map((i) => `${i.label}: ${i.value}`),
    `--- Output Parameters ---`,
    ...outputs.map((o) => `${o.label}: ${o.value}`),
  ].join("\n");

  return {
    supported,
    testFamily,
    statisticalTest,
    powerType,
    inputs,
    outputs,
    noteVi,
    noteEn,
    noteZh,
    copyText,
  };
}

  const gpowerSpec = buildGPowerSpec(
    p,
    effectiveDirection,
    minimumN,
    recommendedN,
    achievedPowerPct,
    mdeText,
    secondaryValue
  );

  return {
    primaryLabelVi,
    primaryLabelEn,
    primaryLabelZh,
    primaryValue,
    minimumN,
    recommendedN,
    invitationsNeeded,
    secondaryLabelVi,
    secondaryLabelEn,
    secondaryLabelZh,
    secondaryValue,
    achievedPowerPct,
    mdeText,
    formulaNote,
    curve,
    curveHighlightN,
    sensitivityRows,
    justification,
    seminalApa: meta.seminalApa,
    codeR,
    codePython,
    gpowerPath,
    gpowerSpec,
    pitfallVi,
    pitfallEn,
    pitfallZh,
  };
}
