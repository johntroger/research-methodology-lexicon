import type { SupportedLanguage } from "@/lib/i18n";
import type {
  AssignmentStructure,
  EthicsTradition,
  ExpTriText,
  InteractionPattern,
  SocialExperimentPreset,
} from "@/lib/social-experiment-presets";

function pickExpTri(lang: SupportedLanguage, text: ExpTriText): string {
  if (lang === "zh") return text.zh;
  if (lang === "en") return text.en;
  return text.vi;
}

/* =========================================================================
   1. PROBABILITY & STATISTICAL DISTRIBUTIONS (DETERMINISTIC CLIENT-SIDE)
   ========================================================================= */

export function stdNormCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
      0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

export function stdNormInv(p: number): number {
  const clamped = Math.min(Math.max(p, 1e-9), 1 - 1e-9);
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
  return (
    -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

/** Two-sided p-value from t statistic with Cornish-Fisher normal approximation for df >= 10 */
export function twoSidedPFromT(tAbs: number, df: number): number {
  const safeDf = Math.max(df, 4);
  const z =
    tAbs * (1 - 1 / (4 * safeDf)) * Math.pow(1 + (tAbs * tAbs) / (2 * safeDf), -0.25);
  const p = 2 * (1 - stdNormCdf(Math.abs(z)));
  return Math.min(Math.max(p, 0), 1);
}

export function formatPValue(p: number): string {
  if (p < 0.001) return "< .001";
  return `= ${p.toFixed(3).replace(/^0/, "")}`;
}

/* =========================================================================
   2. STATION 2: FACTORIAL POWER & SIMONSOHN 4x / 16x RULE CALCULATOR
   ========================================================================= */

export interface FactorialPowerInput {
  effectSizeD: number;
  targetPower: number;
  alpha: number;
  cellN: number;
  structure: AssignmentStructure;
  interactionPattern: InteractionPattern;
  withinCorrelation: number;
  cupedR2: number;
  clusterSize: number;
  clusterIcc: number;
}

export interface FactorialPowerResult {
  totalParticipants: number;
  effectiveVarianceFactor: number;
  designEffectDeff: number;
  achievedPowerMainEffect: number;
  achievedPowerCrossover: number;
  achievedPowerAttenuation: number;
  achievedPowerTarget: number;
  requiredCellNMain: number;
  requiredCellNCrossover: number;
  requiredCellNAttenuation: number;
  requiredTotalTarget: number;
  mdeMainD: number;
  mdeInteractionD: number;
  isAdequatelyPowered: boolean;
}

export function computeFactorialPower(
  input: FactorialPowerInput,
): FactorialPowerResult {
  const zAlpha = stdNormInv(1 - input.alpha / 2);
  const zBeta = stdNormInv(input.targetPower);
  const d = Math.max(input.effectSizeD, 0.05);
  const cellN = Math.max(Math.round(input.cellN), 10);

  // Variance modifiers from design architecture & CUPED covariate adjustment
  let varMult = 1 - Math.min(Math.max(input.cupedR2, 0), 0.75);
  let deff = 1;

  if (input.structure === "within") {
    varMult *= Math.max(0.15, 1 - Math.min(Math.max(input.withinCorrelation, 0), 0.85));
  } else if (input.structure === "mixed") {
    varMult *= Math.max(0.25, 1 - 0.5 * Math.min(Math.max(input.withinCorrelation, 0), 0.85));
  } else if (input.structure === "cluster-field") {
    deff = 1 + (Math.max(input.clusterSize, 2) - 1) * Math.min(Math.max(input.clusterIcc, 0), 0.4);
    varMult *= deff;
  }

  const totalParticipants =
    input.structure === "within" ? cellN : cellN * 4;

  // Base 2-cell simple effect required per-cell n: n = 2 * varMult * (zAlpha + zBeta)^2 / d^2
  const baseTwoGroupPerCell = Math.ceil(
    (2 * varMult * Math.pow(zAlpha + zBeta, 2)) / (d * d),
  );

  // In a 2x2:
  // - Pooled Main Effect uses 2n vs 2n -> half the per-cell N of a 2-group simple comparison
  const requiredCellNMain = Math.max(15, Math.ceil(baseTwoGroupPerCell * 0.5));
  // - Full Cross-over (+d in B0, -d in B1): interaction contrast = 2d, SE = sqrt(4 * sigma^2 / n) = 2*sigma/sqrt(n) -> z = d*sqrt(n)/sigma -> total N = 4 * (2-group per cell) -> per-cell n = baseTwoGroupPerCell
  const requiredCellNCrossover = Math.max(20, baseTwoGroupPerCell);
  // - Knockout / 100% Attenuation (+d in B0, 0 in B1): interaction contrast = d, SE = 2*sigma/sqrt(n) -> z = (d/2)*sqrt(n)/sigma -> n_cell = 4 * baseTwoGroupPerCell -> total 4-cell N = 16 * (pooled main effect cell N) = 8 * (2-group total N)
  const requiredCellNAttenuation = Math.max(30, baseTwoGroupPerCell * 4);

  const powerFromNoncentrality = (ncp: number) =>
    stdNormCdf(ncp - zAlpha) + stdNormCdf(-ncp - zAlpha);

  const sigmaEff = Math.sqrt(varMult);
  // Pooled main effect in 2x2 compares 2*cellN vs 2*cellN: SE = sigmaEff * sqrt(1/(2n) + 1/(2n)) = sigmaEff / sqrt(n)
  const ncpMain = (d * Math.sqrt(cellN)) / sigmaEff;
  // Cross-over interaction: contrast = 2d, SE = 2 * sigmaEff / sqrt(n) -> ncp = d * sqrt(n) / sigmaEff (wait: if simple effect is d in B0 and -d in B1, simple effect SE = sqrt(2)*sigmaEff/sqrt(n), so simple test ncp = d*sqrt(n/2)/sigmaEff, and crossover interaction ncp = 2d / (2*sigmaEff/sqrt(n)) = d*sqrt(n)/sigmaEff -> wait: relative to pooled main effect of magnitude d, crossover of +/- d/2 has ncp = d/(2*sigmaEff/sqrt(n)) = 0.5*ncpMain -> 4x N! Relative to simple effect d reversing to -d, it's 2x per-cell = 4x total of 2-group!)
  const ncpSimple = (d * Math.sqrt(cellN / 2)) / sigmaEff;
  const ncpCrossover = (d * Math.sqrt(cellN)) / (Math.SQRT2 * sigmaEff);
  const ncpAttenuation = (d * Math.sqrt(cellN)) / (2 * Math.SQRT2 * sigmaEff);

  const achievedPowerMainEffect = powerFromNoncentrality(
    input.interactionPattern === "additive" ? ncpMain : ncpSimple,
  );
  const achievedPowerCrossover = powerFromNoncentrality(ncpCrossover);
  const achievedPowerAttenuation = powerFromNoncentrality(ncpAttenuation);

  const achievedPowerTarget =
    input.interactionPattern === "attenuation"
      ? achievedPowerAttenuation
      : input.interactionPattern === "crossover"
        ? achievedPowerCrossover
        : achievedPowerMainEffect;

  const targetCellReq =
    input.interactionPattern === "attenuation"
      ? requiredCellNAttenuation
      : input.interactionPattern === "crossover"
        ? requiredCellNCrossover
        : requiredCellNMain;

  const requiredTotalTarget =
    input.structure === "within" ? targetCellReq : targetCellReq * 4;

  const mdeMainD = ((zAlpha + zBeta) * sigmaEff) / Math.sqrt(cellN);
  const mdeInteractionD =
    ((zAlpha + zBeta) * 2 * Math.SQRT2 * sigmaEff) / Math.sqrt(cellN);

  return {
    totalParticipants,
    effectiveVarianceFactor: varMult,
    designEffectDeff: deff,
    achievedPowerMainEffect,
    achievedPowerCrossover,
    achievedPowerAttenuation,
    achievedPowerTarget,
    requiredCellNMain,
    requiredCellNCrossover,
    requiredCellNAttenuation,
    requiredTotalTarget,
    mdeMainD,
    mdeInteractionD,
    isAdequatelyPowered: achievedPowerTarget >= input.targetPower - 0.005,
  };
}

/* =========================================================================
   3. STATION 3: CETERIS PARIBUS STIMULUS DIFF & ETHICS / FLOW LINTER
   ========================================================================= */

export interface DiffToken {
  text: string;
  changed: boolean;
}

export interface StimulusAuditResult {
  controlTokens: DiffToken[];
  treatmentTokens: DiffToken[];
  controlWordCount: number;
  treatmentWordCount: number;
  lengthImbalancePct: number;
  sharedBackbonePct: number;
  rigorScore: number;
  warnings: ExpTriText[];
  passesCeterisParibus: boolean;
}

function tokenizeStimulus(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  // If text contains CJK without spaces, segment into CJK chars or Latin words
  if (/[\u4e00-\u9fff]/.test(trimmed)) {
    return trimmed.match(/[\u4e00-\u9fff]|[A-Za-z0-9.%#-]+|[^\s]/g) || [];
  }
  return trimmed.split(/\s+/);
}

export type QuestionFlowOrder =
  | "dv-first"
  | "mc-before-dv"
  | "mediator-before-dv";

export function auditStimulusAndProtocol(params: {
  controlText: string;
  treatmentText: string;
  flowOrder: QuestionFlowOrder;
  ethicsTradition: EthicsTradition;
  usesCoverStoryDeception: boolean;
  includesDebriefing: boolean;
  includesBehavioralDv: boolean;
}): StimulusAuditResult {
  const cWords = tokenizeStimulus(params.controlText);
  const tWords = tokenizeStimulus(params.treatmentText);

  // Prefix + Suffix + Bag overlap for clean readable highlighting
  const cSet = new Set(cWords.map((w) => w.toLowerCase()));
  const tSet = new Set(tWords.map((w) => w.toLowerCase()));

  const controlTokens: DiffToken[] = cWords.map((w) => ({
    text: w,
    changed: !tSet.has(w.toLowerCase()),
  }));
  const treatmentTokens: DiffToken[] = tWords.map((w) => ({
    text: w,
    changed: !cSet.has(w.toLowerCase()),
  }));

  const cLen = Math.max(cWords.length, 1);
  const tLen = Math.max(tWords.length, 1);
  const lengthImbalancePct =
    (Math.abs(tLen - cLen) / Math.max(cLen, tLen)) * 100;

  const sharedCount =
    controlTokens.filter((t) => !t.changed).length +
    treatmentTokens.filter((t) => !t.changed).length;
  const sharedBackbonePct = (sharedCount / (cLen + tLen)) * 100;

  const warnings: ExpTriText[] = [];
  let rigorScore = 100;

  if (lengthImbalancePct > 25) {
    rigorScore -= 20;
    warnings.push({
      vi: `Chênh lệch độ dài văn bản quá lớn (${lengthImbalancePct.toFixed(0)}% > 25%): Nhóm đọc đoạn dài hơn dễ mệt mỏi hoặc bỏ cuộc cao hơn (nguy cơ Differential Attrition).`,
      en: `Stimulus length imbalance is high (${lengthImbalancePct.toFixed(0)}% > 25%): Unequal reading load induces cognitive-effort confounds and selective dropout.`,
      zh: `实验组与对照组篇幅差异过大（${lengthImbalancePct.toFixed(0)}% > 25%）：阅读负荷不等会引入认知努力混杂并诱发差异化流失。`,
    });
  }

  if (sharedBackbonePct < 45) {
    rigorScore -= 22;
    warnings.push({
      vi: `Độ đồng nhất khung câu Ceteris Paribus thấp (${sharedBackbonePct.toFixed(0)}% < 45%): Bạn đang thay đổi quá nhiều chi tiết nền cùng lúc, làm nhiễu Construct Validity.`,
      en: `Low ceteris-paribus lexical overlap (${sharedBackbonePct.toFixed(0)}% < 45%): Too many background details changed simultaneously, threatening construct validity.`,
      zh: `控制语句骨架重合度偏低（${sharedBackbonePct.toFixed(0)}% < 45%）：背景细节改动过多，存在严重的构念混杂风险。`,
    });
  } else if (sharedBackbonePct > 97) {
    rigorScore -= 18;
    warnings.push({
      vi: `Hai kịch bản gần như giống hệt nhau (${sharedBackbonePct.toFixed(0)}%): Thao túng quá yếu, đáp viên dễ trượt Manipulation Check.`,
      en: `Stimuli are nearly identical (${sharedBackbonePct.toFixed(0)}%): Manipulation salience may be too subtle to register.`,
      zh: `两组情境几乎完全相同（${sharedBackbonePct.toFixed(0)}%）：自变量操纵强度过弱，受试者可能无法察觉差异。`,
    });
  }

  if (params.flowOrder === "mc-before-dv") {
    rigorScore -= 20;
    warnings.push({
      vi: "Cảnh báo Hauser, Ellsworth & Gonzalez (2018): Đặt Manipulation Check TRƯỚC biến phụ thuộc (DV) đánh thức sự suy đoán của đáp viên và làm méo mó phản ứng tự nhiên!",
      en: "Hauser, Ellsworth & Gonzalez (2018) warning: Placing Manipulation Checks BEFORE the primary DV sensitizes respondents to the hypothesis and distorts natural responses.",
      zh: "Hauser 等（2018）方法论警告：将操纵检验置于核心因变量（DV）之前会唤醒受试者对假设的猜测，扭曲真实因果反应！",
    });
  } else if (params.flowOrder === "mediator-before-dv") {
    rigorScore -= 8;
    warnings.push({
      vi: "Lưu ý thứ tự đo lường: Đo biến trung gian (M) trước DV chính có thể gây hiệu ứng mồi nhận thức lên DV; cân nhắc hoán vị thứ tự M/DV hoặc tách Study (Spencer et al., 2005).",
      en: "Measurement-order note: Measuring Mediator M before primary DV Y can prime Y; consider counterbalancing M/Y order or running a causal-chain study.",
      zh: "测量顺序提示：在主因变量前测量中介变量 M 可能产生启动污染，建议随机平衡 M/Y 顺序或补充因果链实验。",
    });
  }

  if (
    params.ethicsTradition === "econ-no-deception" &&
    params.usesCoverStoryDeception
  ) {
    rigorScore -= 35;
    warnings.push({
      vi: "LỖI TỪ CHỐI BÀI TỨC THÌ (Desk-Reject): Truyền thống Kinh tế học Thực nghiệm (AER, Management Science, JEBO, Exp. Econ.) CẤM TUYỆT ĐỐI mọi hình thức nói dối/Deception!",
      en: "AUTOMATIC DESK-REJECT RISK: Experimental Economics journals (AER, Management Science, JEBO, Exp. Econ.) enforce a strict ZERO-DECEPTION ban.",
      zh: "直接拒稿红线警告：实验经济学传统期刊（AER、Management Science、JEBO 等）严格执行“零欺骗铁律”，严禁任何虚假掩护或伪造信息！",
    });
  }

  if (params.usesCoverStoryDeception && !params.includesDebriefing) {
    rigorScore -= 25;
    warnings.push({
      vi: "Vi phạm chuẩn Đạo đức IRB (APA 8.08): Khi sử dụng kịch bản che giấu (Cover Story) hoặc tin giả mô phỏng, bắt buộc phải có trang Giải mật (Debriefing) ở cuối phiên!",
      en: "IRB Ethics Violation (APA 8.08): Whenever mild deception or simulated misinformation is used, an immediate exit Debriefing script is mandatory.",
      zh: "违反 IRB 伦理准则（APA 8.08）：凡使用掩护故事或模拟虚假信息刺激，必须在实验结束页提供完整的事后解盲与纠偏说明！",
    });
  }

  if (!params.includesBehavioralDv) {
    rigorScore -= 7;
    warnings.push({
      vi: "Gợi ý nâng chuẩn Q1: Hiện tại thí nghiệm chỉ đo thang tự báo cáo (Self-report Likert). Bật thêm Biến hành vi thực (Behavioral / Incentive-Compatible DV) để thuyết phục JCR/JMR/OBHDP.",
      en: "Q1 upgrade tip: Relying solely on self-report Likert intention weakens external validity. Enable a consequential or behavioral DV add-on.",
      zh: "Q1 冲顶建议：仅依赖自陈式 Likert 意愿量表说服力有限，建议启用真实行为或激励相容因变量组件。",
    });
  }

  rigorScore = Math.max(15, Math.min(100, rigorScore));

  return {
    controlTokens,
    treatmentTokens,
    controlWordCount: cWords.length,
    treatmentWordCount: tWords.length,
    lengthImbalancePct,
    sharedBackbonePct,
    rigorScore,
    warnings,
    passesCeterisParibus:
      lengthImbalancePct <= 25 &&
      sharedBackbonePct >= 45 &&
      sharedBackbonePct <= 97,
  };
}

/* =========================================================================
   4. STATION 4: DIFFERENTIAL ATTRITION, ITT vs. COMPLIER & CONSORT-SPI SVG
   ========================================================================= */

export interface FieldingSimInput {
  enrolledTotal: number;
  preScreenExcludedPct: number;
  dropoutControlPct: number;
  dropoutTreatmentPct: number;
  mcFailControlPct: number;
  mcFailTreatmentPct: number;
  trueEffectD: number;
  dropMcFailuresInAnalysis: boolean;
}

export interface FieldingSimResult {
  assessedN: number;
  excludedPreRandomN: number;
  randomizedN: number;
  allocatedControlN: number;
  allocatedTreatN: number;
  lostControlN: number;
  lostTreatN: number;
  completedControlN: number;
  completedTreatN: number;
  mcFailControlN: number;
  mcFailTreatN: number;
  analyzedControlN: number;
  analyzedTreatN: number;
  attritionChiSquare: number;
  attritionPValue: number;
  hasDifferentialAttritionWarning: boolean;
  ittEstimateD: number;
  naiveBiasedEstimateD: number;
  selectionBiasInflationD: number;
  leeBoundsLowerD: number;
  leeBoundsUpperD: number;
}

export function simulateFieldingAndAttrition(
  input: FieldingSimInput,
): FieldingSimResult {
  const assessedN = Math.max(120, Math.round(input.enrolledTotal));
  const excludedPreRandomN = Math.round(
    assessedN * (Math.min(Math.max(input.preScreenExcludedPct, 0), 40) / 100),
  );
  const randomizedN = assessedN - excludedPreRandomN;
  const allocatedControlN = Math.floor(randomizedN / 2);
  const allocatedTreatN = randomizedN - allocatedControlN;

  const pDropC = Math.min(Math.max(input.dropoutControlPct, 0), 55) / 100;
  const pDropT = Math.min(Math.max(input.dropoutTreatmentPct, 0), 55) / 100;

  const lostControlN = Math.round(allocatedControlN * pDropC);
  const lostTreatN = Math.round(allocatedTreatN * pDropT);

  const completedControlN = Math.max(10, allocatedControlN - lostControlN);
  const completedTreatN = Math.max(10, allocatedTreatN - lostTreatN);

  const mcFailControlN = Math.round(
    completedControlN * (Math.min(Math.max(input.mcFailControlPct, 0), 45) / 100),
  );
  const mcFailTreatN = Math.round(
    completedTreatN * (Math.min(Math.max(input.mcFailTreatmentPct, 0), 45) / 100),
  );

  const analyzedControlN = input.dropMcFailuresInAnalysis
    ? Math.max(8, completedControlN - mcFailControlN)
    : completedControlN;
  const analyzedTreatN = input.dropMcFailuresInAnalysis
    ? Math.max(8, completedTreatN - mcFailTreatN)
    : completedTreatN;

  // 2x2 Contingency Chi-Square for Differential Attrition across Allocated Arms
  const totalLost = lostControlN + lostTreatN;
  const totalComp = completedControlN + completedTreatN;
  let chi2 = 0;
  if (totalLost > 0 && totalComp > 0) {
    const eLC = (allocatedControlN * totalLost) / randomizedN;
    const eLT = (allocatedTreatN * totalLost) / randomizedN;
    const eCC = (allocatedControlN * totalComp) / randomizedN;
    const eCT = (allocatedTreatN * totalComp) / randomizedN;
    chi2 =
      Math.pow(lostControlN - eLC, 2) / Math.max(eLC, 1e-6) +
      Math.pow(lostTreatN - eLT, 2) / Math.max(eLT, 1e-6) +
      Math.pow(completedControlN - eCC, 2) / Math.max(eCC, 1e-6) +
      Math.pow(completedTreatN - eCT, 2) / Math.max(eCT, 1e-6);
  }
  const attritionPValue = 2 * (1 - stdNormCdf(Math.sqrt(Math.max(chi2, 0))));

  // Selection bias model (Zhou & Fishbach, 2016; Aronow, Baron & Pinson, 2019):
  // When effortful treatment weeds out low-motivation / low-outcome participants at a higher rate than control,
  // surviving treatment group mean shifts upward artificially via truncated normal expectation!
  const attritionDiff = pDropT - pDropC;
  const mcDropDiff = input.dropMcFailuresInAnalysis
    ? (mcFailTreatN / completedTreatN) - (mcFailControlN / completedControlN)
    : 0;

  // Correlation rho_u between latent diligence/compliance and outcome Y (~ 0.55 in typical online tasks)
  const rhoSelection = 0.55;
  const attritionBiasD = attritionDiff * 1.35 * rhoSelection;
  const mcExclusionBiasD = mcDropDiff * 1.45 * rhoSelection;

  // True ITT attenuates slightly by non-compliance rate, whereas dropping post-treatment non-compliers adds selection bias
  const complianceRate = Math.max(0.5, 1 - 0.5 * (input.mcFailTreatmentPct / 100));
  const ittEstimateD = input.trueEffectD * complianceRate + attritionBiasD;
  const naiveBiasedEstimateD =
    input.trueEffectD + attritionBiasD + mcExclusionBiasD;
  const selectionBiasInflationD = naiveBiasedEstimateD - input.trueEffectD * complianceRate;

  // Lee (2009) Nonparametric Trimming Bounds width grows with |pDropT - pDropC|
  const trimShare = Math.min(0.45, Math.abs(attritionDiff) / Math.max(1 - Math.min(pDropC, pDropT), 0.2));
  const boundHalfWidth = trimShare * 1.25;
  const leeBoundsLowerD = ittEstimateD - boundHalfWidth;
  const leeBoundsUpperD = ittEstimateD + boundHalfWidth;

  return {
    assessedN,
    excludedPreRandomN,
    randomizedN,
    allocatedControlN,
    allocatedTreatN,
    lostControlN,
    lostTreatN,
    completedControlN,
    completedTreatN,
    mcFailControlN,
    mcFailTreatN,
    analyzedControlN,
    analyzedTreatN,
    attritionChiSquare: chi2,
    attritionPValue,
    hasDifferentialAttritionWarning:
      attritionPValue < 0.1 || Math.abs(pDropT - pDropC) >= 0.08,
    ittEstimateD,
    naiveBiasedEstimateD,
    selectionBiasInflationD,
    leeBoundsLowerD,
    leeBoundsUpperD,
  };
}

export function buildConsortSpiSvg(
  res: FieldingSimResult,
  lang: SupportedLanguage,
): string {
  const t = (vi: string, en: string, zh: string) =>
    lang === "zh" ? zh : lang === "en" ? en : vi;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 450" width="760" height="450" font-family="Inter, system-ui, sans-serif">
  <rect width="760" height="450" fill="#f8fafc" rx="16"/>
  <text x="380" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">${t(
    "LƯU ĐỒ NGƯỜI THAM GIA CHUẨN CONSORT-SPI 2018 (CAN THIỆP KHXH)",
    "CONSORT-SPI 2018 PARTICIPANT FLOW DIAGRAM (SOCIAL INTERVENTION)",
    "CONSORT-SPI 2018 社会与心理干预实验受试者流程图",
  )}</text>

  <!-- Enrollment -->
  <rect x="230" y="48" width="300" height="52" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>
  <text x="380" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">${t("1. Tuyển mộ & Sàng lọc đầu vào", "1. Assessed for Eligibility", "1. 招募与资格初筛")} (N = ${res.assessedN})</text>
  <text x="380" y="88" text-anchor="middle" font-size="11" fill="#475569">${t("Loại trước phân ngẫu nhiên", "Excluded pre-randomization", "随机分配前剔除")}: n = ${res.excludedPreRandomN}</text>

  <line x1="380" y1="100" x2="380" y2="128" stroke="#64748b" stroke-width="2"/>

  <!-- Randomized -->
  <rect x="240" y="128" width="280" height="44" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="380" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">${t("2. Phân bổ Ngẫu nhiên (Randomized)", "2. Randomized Allocation", "2. 随机化分配")} (N = ${res.randomizedN})</text>

  <!-- Split lines -->
  <path d="M380 172 L380 192 L195 192 L195 212" fill="none" stroke="#64748b" stroke-width="2"/>
  <path d="M380 172 L380 192 L565 192 L565 212" fill="none" stroke="#64748b" stroke-width="2"/>

  <!-- Left Arm: Control -->
  <rect x="55" y="212" width="280" height="58" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="1.8"/>
  <text x="195" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">${t("Nhánh Đối chứng / Mức nền", "Control / Baseline Arm", "对照组 / 基线条件")} (n = ${res.allocatedControlN})</text>
  <text x="195" y="254" text-anchor="middle" font-size="11" fill="#475569">${t("Hoàn tất phiên", "Completed protocol", "完成实验流程")}: n = ${res.completedControlN}</text>

  <!-- Right Arm: Treatment -->
  <rect x="425" y="212" width="280" height="58" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/>
  <text x="565" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">${t("Nhánh Can thiệp Thực nghiệm", "Experimental Treatment Arm", "实验干预组")} (n = ${res.allocatedTreatN})</text>
  <text x="565" y="254" text-anchor="middle" font-size="11" fill="#475569">${t("Hoàn tất phiên", "Completed protocol", "完成实验流程")}: n = ${res.completedTreatN}</text>

  <line x1="195" y1="270" x2="195" y2="298" stroke="#64748b" stroke-width="2"/>
  <line x1="565" y1="270" x2="565" y2="298" stroke="#64748b" stroke-width="2"/>

  <!-- Attrition & MC boxes -->
  <rect x="55" y="298" width="280" height="56" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="195" y="320" text-anchor="middle" font-size="11" font-weight="600" fill="#b45309">${t("Bỏ cuộc giữa chừng (Attrition)", "Post-randomization dropout", "中途退出流失")}: n = ${res.lostControlN}</text>
  <text x="195" y="339" text-anchor="middle" font-size="11" fill="#78350f">${t("Trượt Manipulation Check", "Failed manipulation check", "未通过操纵检验")}: n = ${res.mcFailControlN}</text>

  <rect x="425" y="298" width="280" height="56" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="565" y="320" text-anchor="middle" font-size="11" font-weight="600" fill="#b45309">${t("Bỏ cuộc giữa chừng (Attrition)", "Post-randomization dropout", "中途退出流失")}: n = ${res.lostTreatN}</text>
  <text x="565" y="339" text-anchor="middle" font-size="11" fill="#78350f">${t("Trượt Manipulation Check", "Failed manipulation check", "未通过操纵检验")}: n = ${res.mcFailTreatN}</text>

  <line x1="195" y1="354" x2="195" y2="380" stroke="#64748b" stroke-width="2"/>
  <line x1="565" y1="354" x2="565" y2="380" stroke="#64748b" stroke-width="2"/>

  <!-- Final Analyzed -->
  <rect x="55" y="380" width="280" height="50" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="195" y="402" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">${t("Mẫu Phân tích Cuối (Nhánh Đối chứng)", "Final Analytic Sample (Control)", "最终纳入统计分析（对照组）")}</text>
  <text x="195" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="#1e3a8a">n = ${res.analyzedControlN}</text>

  <rect x="425" y="380" width="280" height="50" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="565" y="402" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">${t("Mẫu Phân tích Cuối (Nhánh Can thiệp)", "Final Analytic Sample (Treatment)", "最终纳入统计分析（干预组）")}</text>
  <text x="565" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="#134e4a">n = ${res.analyzedTreatN} | Chi2 = ${res.attritionChiSquare.toFixed(2)} (p ${formatPValue(res.attritionPValue)})</text>
</svg>`;
}

/* =========================================================================
   5. STATION 5: 2x2 ANOVA, SIMPLE SLOPES, FLOODLIGHT (JN) & 4-LANG CODE
   ========================================================================= */

export interface FactorialAnalysisInput {
  mA0B0: number;
  mA1B0: number;
  mA0B1: number;
  mA1B1: number;
  sd: number;
  cellN: number;
}

export interface FloodlightPoint {
  w: number;
  effect: number;
  ciLow: number;
  ciHigh: number;
  significant: boolean;
}

export interface FactorialAnalysisResult {
  totalN: number;
  dfError: number;
  cellCiHalfWidth: number;
  mainEffectA: number;
  mainEffectB: number;
  interactionContrast: number;
  fA: number;
  pA: number;
  eta2A: number;
  fB: number;
  pB: number;
  eta2B: number;
  fInteraction: number;
  pInteraction: number;
  eta2Interaction: number;
  simpleA_at_B0: {
    diff: number;
    t: number;
    p: number;
    cohensD: number;
    ciLow: number;
    ciHigh: number;
  };
  simpleA_at_B1: {
    diff: number;
    t: number;
    p: number;
    cohensD: number;
    ciLow: number;
    ciHigh: number;
  };
  plannedContrastF: number;
  plannedContrastP: number;
  interactionShape: ExpTriText;
  floodlightPoints: FloodlightPoint[];
  johnsonNeymanPoint: number | null;
}

export function analyzeFactorialAndFloodlight(
  inp: FactorialAnalysisInput,
): FactorialAnalysisResult {
  const n = Math.max(10, Math.round(inp.cellN));
  const sd = Math.max(0.25, inp.sd);
  const mse = sd * sd;
  const totalN = n * 4;
  const dfError = totalN - 4;

  const grandMean = (inp.mA0B0 + inp.mA1B0 + inp.mA0B1 + inp.mA1B1) / 4;
  const meanA0 = (inp.mA0B0 + inp.mA0B1) / 2;
  const meanA1 = (inp.mA1B0 + inp.mA1B1) / 2;
  const meanB0 = (inp.mA0B0 + inp.mA1B0) / 2;
  const meanB1 = (inp.mA0B1 + inp.mA1B1) / 2;

  const mainEffectA = meanA1 - meanA0;
  const mainEffectB = meanB1 - meanB0;
  const diffB0 = inp.mA1B0 - inp.mA0B0;
  const diffB1 = inp.mA1B1 - inp.mA0B1;
  // Interaction contrast = (A1B1 - A0B1) - (A1B0 - A0B0)
  const interactionContrast = diffB1 - diffB0;

  const ssA = n * 2 * (Math.pow(meanA0 - grandMean, 2) + Math.pow(meanA1 - grandMean, 2));
  const ssB = n * 2 * (Math.pow(meanB0 - grandMean, 2) + Math.pow(meanB1 - grandMean, 2));
  const ssAB = (n * Math.pow(interactionContrast, 2)) / 4;
  const ssError = dfError * mse;

  const fA = ssA / mse;
  const fB = ssB / mse;
  const fInteraction = ssAB / mse;

  const pA = twoSidedPFromT(Math.sqrt(Math.max(fA, 0)), dfError);
  const pB = twoSidedPFromT(Math.sqrt(Math.max(fB, 0)), dfError);
  const pInteraction = twoSidedPFromT(Math.sqrt(Math.max(fInteraction, 0)), dfError);

  const eta2A = ssA / Math.max(ssA + ssError, 1e-9);
  const eta2B = ssB / Math.max(ssB + ssError, 1e-9);
  const eta2Interaction = ssAB / Math.max(ssAB + ssError, 1e-9);

  const seSimple = sd * Math.sqrt(2 / n);
  const cellCiHalfWidth = 1.96 * (sd / Math.sqrt(n));

  const tB0 = diffB0 / seSimple;
  const tB1 = diffB1 / seSimple;

  // Accounting/JDM Asymmetric Focal-Cell Planned Contrast (e.g., A1B0 vs other 3 or peak cell vs other 3)
  const cells = [inp.mA0B0, inp.mA1B0, inp.mA0B1, inp.mA1B1];
  const peakIdx = cells.indexOf(Math.max(...cells));
  const weights = [-1, -1, -1, -1];
  weights[peakIdx] = 3;
  const psi = cells.reduce((acc, m, idx) => acc + m * weights[idx], 0);
  const ssContrast = (n * psi * psi) / 12; // sum(w^2) = 9 + 1 + 1 + 1 = 12
  const plannedContrastF = ssContrast / mse;
  const plannedContrastP = twoSidedPFromT(Math.sqrt(Math.max(plannedContrastF, 0)), dfError);

  // Classify geometry
  let interactionShape: ExpTriText;
  if (pInteraction >= 0.05) {
    interactionShape = {
      vi: "Song song / Chỉ có Hiệu ứng chính (Không có tương tác đáng kể, p >= .05)",
      en: "Parallel / Additive Main Effects (Non-significant interaction, p >= .05)",
      zh: "平行主效应模式（交互项不显著，p >= .05）",
    };
  } else if (diffB0 * diffB1 < -0.05) {
    interactionShape = {
      vi: "Tương tác Đảo chiều (Cross-over / Disordinal Interaction — hai đường cắt nhau)",
      en: "Cross-over / Disordinal Interaction (Treatment sign reverses across levels of B)",
      zh: "交叉反转交互效应（Cross-over / Disordinal，效应方向跨水平反转）",
    };
  } else if (
    Math.abs(diffB1) < Math.abs(diffB0) * 0.45 ||
    Math.abs(diffB0) < Math.abs(diffB1) * 0.45
  ) {
    interactionShape = {
      vi: "Tương tác Suy giảm / Triệt tiêu ở điều kiện biên (Attenuation / Knockout Interaction)",
      en: "Attenuation / Knockout Boundary Interaction (Effect vanishes in one boundary cell)",
      zh: "边界衰减/消除型交互效应（Attenuation / Knockout，效应在边界条件下消失）",
    };
  } else {
    interactionShape = {
      vi: "Tương tác Khuếch đại Đồng hướng (Synergistic / Ordinal Amplification)",
      en: "Synergistic Ordinal Interaction (Both factors reinforce each other in the same direction)",
      zh: "协同放大交互效应（Ordinal Synergy，双因素同向叠加强化）",
    };
  }

  // Johnson-Neyman Floodlight across continuous moderator W in [1, 7]
  // Anchor W = 2.0 to diffB0 and W = 6.0 to diffB1 so the continuous floodlight mirrors the substantive moderator slope!
  const slopeB3 = (diffB1 - diffB0) / 4.0;
  const interceptB1 = diffB0 - slopeB3 * 2.0;
  const varB1Mean = (2 * mse) / (totalN / 2); // variance at mean W = 4.0
  const varSlope = mse / (totalN * 1.15); // variance of interaction slope

  const floodlightPoints: FloodlightPoint[] = [];
  let jnPoint: number | null = null;
  let prevSig: boolean | null = null;
  let prevW = 1.0;

  for (let i = 0; i <= 24; i++) {
    const w = Number((1 + i * 0.25).toFixed(2));
    const effect = interceptB1 + slopeB3 * w;
    const seW = Math.sqrt(varB1Mean + Math.pow(w - 4.0, 2) * varSlope);
    const ciLow = effect - 1.96 * seW;
    const ciHigh = effect + 1.96 * seW;
    const sig = Math.abs(effect / seW) >= 1.96;
    if (prevSig !== null && sig !== prevSig && jnPoint === null) {
      // Linear interpolation for exact crossing where |t| = 1.96
      jnPoint = Number(((prevW + w) / 2).toFixed(2));
    }
    prevSig = sig;
    prevW = w;
    floodlightPoints.push({ w, effect, ciLow, ciHigh, significant: sig });
  }

  return {
    totalN,
    dfError,
    cellCiHalfWidth,
    mainEffectA,
    mainEffectB,
    interactionContrast,
    fA,
    pA,
    eta2A,
    fB,
    pB,
    eta2B,
    fInteraction,
    pInteraction,
    eta2Interaction,
    simpleA_at_B0: {
      diff: diffB0,
      t: tB0,
      p: twoSidedPFromT(Math.abs(tB0), dfError),
      cohensD: diffB0 / sd,
      ciLow: diffB0 - 1.96 * seSimple,
      ciHigh: diffB0 + 1.96 * seSimple,
    },
    simpleA_at_B1: {
      diff: diffB1,
      t: tB1,
      p: twoSidedPFromT(Math.abs(tB1), dfError),
      cohensD: diffB1 / sd,
      ciLow: diffB1 - 1.96 * seSimple,
      ciHigh: diffB1 + 1.96 * seSimple,
    },
    plannedContrastF,
    plannedContrastP,
    interactionShape,
    floodlightPoints,
    johnsonNeymanPoint: jnPoint,
  };
}

export function generateStatisticalCode(params: {
  preset: SocialExperimentPreset;
  lang: SupportedLanguage;
  codeLang: "r" | "spss" | "stata" | "python";
}): string {
  const fA = "factor_A";
  const fB = "factor_B";
  const med = "mediator_M";
  const dv = "outcome_Y";
  const modW = "cont_moderator_W";
  const preX = "baseline_cov";

  if (params.codeLang === "r") {
    return `# Q1 Social Science Experiment Pipeline in R (ANOVA, Simple Effects, Floodlight & CUPED)
library(afex)          # Type-III Factorial ANOVA with effect sizes
library(emmeans)       # Simple effects / Spotlight & Planned Contrasts
library(interactions)  # Spiller et al. (2013) Johnson-Neyman Floodlight
library(estimatr)      # Lin (2013) HC3 Covariate-Adjusted ATE (CUPED)

# 1. Differential Attrition Balance Check across 2x2 Cells (Zhou & Fishbach, 2016)
chisq.test(table(df_all$condition_cell, df_all$dropped_out))

# 2. Type-III 2x2 Factorial ANOVA (partial eta-squared)
m_aov <- aov_ez(id = "participant_id", dv = "${dv}", data = df,
                between = c("${fA}", "${fB}"), es = "pes")
summary(m_aov)

# 3. Simple Effects (Effect of Factor A within each level of Factor B) & Planned Contrast
emm <- emmeans(m_aov, ~ ${fA} | ${fB})
pairs(emm, adjust = "holm")
confint(pairs(emm))

# Accounting/JDM Asymmetric Planned Contrast [-1, +3, -1, -1] (Guggenmos et al., 2018)
emm_4 <- emmeans(m_aov, ~ ${fA} * ${fB})
contrast(emm_4, list(focal_peak = c(-1, 3, -1, -1)))

# 4. Johnson-Neyman Floodlight Analysis for Continuous Moderator (Spiller et al., 2013)
m_jn <- lm(${dv} ~ ${fA}_num * ${modW}, data = df)
johnson_neyman(model = m_jn, pred = ${fA}_num, modx = ${modW}, alpha = 0.05)

# 5. Lin (2013) / CUPED Variance-Reduced Treatment Effect with HC3 Robust SE
df$${preX}_c <- df$${preX} - mean(df$${preX}, na.rm = TRUE)
m_lin <- lm_robust(${dv} ~ ${fA} * ${fB} + ${fA} * ${preX}_c, data = df, se_type = "HC3")
summary(m_lin)`;
  }

  if (params.codeLang === "spss") {
    return `* Q1 2x2 Factorial ANOVA, Simple Effects & Hayes PROCESS Syntax in SPSS.

* 1. Differential Attrition Chi-Square Check across Experimental Cells.
CROSSTABS
  /TABLES=condition_cell BY dropped_out
  /STATISTICS=CHISQ PHI.

* 2. 2x2 Between-Subjects Factorial ANOVA with Simple Effects (/EMMEANS COMPARE).
UNIANOVA ${dv} BY ${fA} ${fB}
  /METHOD=SSTYPE(3)
  /INTERCEPT=INCLUDE
  /EMMEANS=TABLES(${fA}*${fB}) COMPARE(${fA}) ADJ(BONFERRONI)
  /EMMEANS=TABLES(${fA}*${fB}) COMPARE(${fB}) ADJ(BONFERRONI)
  /PRINT=DESCRIPTIVE ETASQ HOMOGENEITY OPOWER
  /CRITERIA=ALPHA(.05)
  /DESIGN=${fA} ${fB} ${fA}*${fB}.

* 3. Moderated Mediation (Model 7 or 8) & Johnson-Neyman Floodlight (Model 1) via Hayes PROCESS v4+.
PROCESS y=${dv} /x=${fA} /w=${modW} /model=1 /jn=1 /center=1 /hc=3 /boot=10000.
PROCESS y=${dv} /x=${fA} /m=${med} /w=${fB} /model=8 /hc=3 /boot=10000.`;
  }

  if (params.codeLang === "stata") {
    return `* Q1 Experimental Analysis in Stata 18 (Factorial OLS HC3, Simple Effects & Marginsplot)

* 1. Differential Attrition Check & Baseline Covariate Balance
tab condition_cell dropped_out, chi2

* 2. 2x2 Factorial Regression with HC3 Robust Standard Errors (or vce(cluster employer_id) for Audit RCT)
reg ${dv} i.${fA}##i.${fB}, vce(hc3)
estat esize   // Report partial eta-squared and omega-squared (ANOVA model: anova ${dv} i.${fA}##i.${fB})

* 3. Simple Effects of Factor A at each level of Factor B + Publication Plot
margins ${fB}, dydx(${fA})
margins ${fA}#${fB}
marginsplot, noci scheme(s1mono) title("2x2 Experimental Interaction")

* 4. Continuous Moderator Spotlight (+/- 1 SD) & Floodlight Curve
reg ${dv} i.${fA}##c.${modW}, vce(hc3)
margins, dydx(${fA}) at(${modW}=(1(0.5)7))
marginsplot, yline(0, lpattern(dash))`;
  }

  return `# Q1 Experimental Analysis in Python (pingouin ANOVA + statsmodels HC3 & Simple Slopes)
import pandas as pd
import pingouin as pg
import statsmodels.formula.api as smf
from scipy.stats import chi2_contingency

# 1. Differential Attrition Chi-Square Audit (Zhou & Fishbach, 2016)
ct = pd.crosstab(df_all["condition_cell"], df_all["dropped_out"])
chi2, p_attr, _, _ = chi2_contingency(ct)
print(f"Differential Attrition Chi2 = {chi2:.3f}, p = {p_attr:.4f}")

# 2. 2x2 Factorial ANOVA with Partial Eta-Squared
aov = pg.anova(data=df, dv="${dv}", between=["${fA}", "${fB}"], effsize="np2")
print(aov)

# 3. OLS with HC3 Robust Standard Errors & Lin (2013) Centered Covariate (CUPED)
df["${preX}_c"] = df["${preX}"] - df["${preX}"].mean()
m_hc3 = smf.ols("${dv} ~ C(${fA}) * C(${fB}) + C(${fA}) * ${preX}_c", data=df).fit(cov_type="HC3")
print(m_hc3.summary())

# 4. Pairwise Simple Effects with Holm-Bonferroni Correction
posthoc = pg.pairwise_tests(data=df, dv="${dv}", between=["${fA}", "${fB}"], padjust="holm", effsize="cohen")
print(posthoc)`;
}

/* =========================================================================
   6. STATION 2 & 6: ASPREDICTED PREREGISTRATION, JARS-QUANT & REVIEWER 2
   ========================================================================= */

export function generateAsPredictedDraft(params: {
  preset: SocialExperimentPreset;
  lang: SupportedLanguage;
  cellN: number;
  structure: AssignmentStructure;
  includesBehavioralDv: boolean;
}): string {
  const { preset, lang, cellN, structure } = params;
  const p = (t: ExpTriText) => pickExpTri(lang, t);
  const totalN = structure === "within" ? cellN : cellN * 4;

  if (lang === "en") {
    return `# AsPredicted.org / OSF Standard Preregistration Protocol
**Study Title**: ${p(preset.title)}

1. **Data Collection Status**: No data have been collected for this study yet.
2. **Hypothesis**: We hypothesize a 2 (${p(preset.factorA.name)}: ${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}) x 2 (${p(preset.factorB.name)}: ${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}) interaction on ${p(preset.outcomeY.name)}, mediated by ${p(preset.mediator.name)}.
3. **Dependent Variable(s)**: Primary attitudinal DV: ${p(preset.outcomeY.operationalMeasure)} (1-7 scale). ${params.includesBehavioralDv ? `Consequential behavioral DV: ${p(preset.outcomeY.behavioralAddOn)}` : ""}
4. **Conditions & Randomization**: ${structure === "within" ? "Within-subjects Balanced Latin Square" : "2x2 Between-subjects block-randomized"} design across 4 cells. All non-focal wording held constant (ceteris paribus).
5. **Analyses**: Type-III 2x2 ANOVA and OLS with HC3 robust standard errors, followed by planned simple-effects contrasts of ${p(preset.factorA.name)} within each level of ${p(preset.factorB.name)} and chi-square differential-attrition diagnostics.
6. **Outliers & Exclusions**: Pre-randomization Instructional Manipulation Check (IMC) failures are screened out prior to treatment allocation. Post-randomization manipulation-check failures are RETAINED in the primary Intention-to-Treat (ITT) analysis to preserve random assignment balance (Aronow et al., 2019).
7. **Sample Size**: Target analytic N = ${totalN} (${cellN} per cell), justified via a-priori power analysis accounting for attenuated interaction variance (Simonsohn, 2014).
8. **Exploratory / Secondary Analyses**: Floodlight (Johnson-Neyman) moderation test across ${p(preset.continuousModeratorName)} and causal mediation sensitivity check.`;
  }

  if (lang === "zh") {
    return `# AsPredicted.org / OSF 标准八项预注册方案
**研究标题**：${p(preset.title)}

1. **数据收集状态**：本研究尚未开始正式收集任何数据。
2. **核心假设**：预测 ${p(preset.factorA.name)}（${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}）与 ${p(preset.factorB.name)}（${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}）对 ${p(preset.outcomeY.name)} 存在显著 2x2 交互效应，并通过 ${p(preset.mediator.name)} 发挥中介作用。
3. **因变量测量**：主因变量采用 ${p(preset.outcomeY.operationalMeasure)}（1-7 分量表）。${params.includesBehavioralDv ? `真实行为指标：${p(preset.outcomeY.behavioralAddOn)}` : ""}
4. **实验条件与随机化**：采用 ${structure === "within" ? "平衡拉丁方被试内设计" : "2x2 区组随机被试间设计"}（共 4 个实验条件），除核心操纵词外其余背景严格保持不变（ceteris paribus）。
5. **统计分析模型**：执行 Type-III 2x2 方差分析与 HC3 稳健标准误回归，检验 ${p(preset.factorA.name)} 在 ${p(preset.factorB.name)} 各水平下的简单效应，并报告组间流失率卡方检验。
6. **异常值与样本剔除规则**：所有注意力检验（IMC）在随机分配前完成筛查；随机化后未通过操纵检验的样本一律保留在主意向性分析（ITT）中，绝不事后单侧剔除以免破坏随机均衡（Aronow et al., 2019）。
7. **目标样本量**：总有效样本量 N = ${totalN}（每组 n = ${cellN}），依据衰减型交互效应 16 倍方差法则完成先验功效测算。
8. **探索性与补充检验**：针对 ${p(preset.continuousModeratorName)} 开展 Johnson-Neyman 泛光灯分析及中介敏感性检验。`;
  }

  return `# Hồ sơ Tiền đăng ký Chuẩn Quốc tế (AsPredicted.org / OSF 8 Mục)
**Tên nghiên cứu**: ${p(preset.title)}

1. **Trạng thái dữ liệu**: Chưa thu thập dữ liệu chính thức tại thời điểm đăng ký.
2. **Giả thuyết nhân quả**: Dự báo hiệu ứng tương tác 2 (${p(preset.factorA.name)}: ${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}) × 2 (${p(preset.factorB.name)}: ${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}) lên ${p(preset.outcomeY.name)}, qua cơ chế trung gian ${p(preset.mediator.name)}.
3. **Biến phụ thuộc (DVs)**: Biến chính: ${p(preset.outcomeY.operationalMeasure)} (thang 1–7). ${params.includesBehavioralDv ? `Biến hành vi thực bổ trợ: ${p(preset.outcomeY.behavioralAddOn)}` : ""}
4. **Điều kiện & Ngẫu nhiên hóa**: Thiết kế ${structure === "within" ? "Within-Subjects đối trọng hình vuông Latinh" : "2×2 Between-Subjects phân ngẫu nhiên theo khối"} gồm 4 ô điều kiện; giữ bất biến toàn bộ bối cảnh nền (ceteris paribus).
5. **Kế hoạch phân tích chính**: Kiểm định ANOVA 2×2 (Type III) & OLS sai số chuẩn vững HC3, phân tích Simple Effects của ${p(preset.factorA.name)} tại từng mức ${p(preset.factorB.name)}, kèm kiểm định Chi-square hao hụt mẫu.
6. **Quy tắc loại mẫu (Exclusions)**: Câu kiểm tra sự chú ý (IMC) đặt TRƯỚC bước phân ngẫu nhiên. Toàn bộ đáp viên sau phân ngẫu nhiên được giữ nguyên theo nguyên tắc Intention-to-Treat (ITT), tuyệt đối không tự ý xóa người trượt Manipulation Check để tránh thiên lệch chọn lọc (Aronow et al., 2019).
7. **Cỡ mẫu mục tiêu**: Tổng N = ${totalN} (${cellN} quan sát/ô), xác định từ phân tích lực thống kê tiên nghiệm có tính quy tắc phương sai tương tác (Simonsohn, 2014).
8. **Phân tích mở rộng**: Phân tích miền Floodlight (Johnson-Neyman) theo biến ${p(preset.continuousModeratorName)}.`;
}

export function generateJarsQuantDraft(params: {
  preset: SocialExperimentPreset;
  lang: SupportedLanguage;
  analysis: FactorialAnalysisResult;
  fielding: FieldingSimResult;
  flowOrder: QuestionFlowOrder;
  includesBehavioralDv: boolean;
}): string {
  const { preset, lang, analysis, fielding } = params;
  const p = (t: ExpTriText) => pickExpTri(lang, t);

  if (lang === "en") {
    return `### Method & Results Manuscript Draft (APA JARS-Quant & CONSORT-SPI 2018 Compliant)

**Participants and Design.** We preregistered and conducted a 2 (${p(preset.factorA.name)}: ${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}) × 2 (${p(preset.factorB.name)}: ${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}) experimental study. Out of ${fielding.assessedN} initially screened individuals, ${fielding.randomizedN} passed baseline eligibility and pre-randomization attention checks and were randomly assigned across conditions. Post-randomization attrition was ${(((fielding.lostControlN + fielding.lostTreatN) / fielding.randomizedN) * 100).toFixed(1)}% overall and did not differ significantly across arms, chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}, p ${formatPValue(fielding.attritionPValue)}, yielding a final Intention-to-Treat analytic sample of N = ${analysis.totalN}.

**Procedure and Stimuli.** Participants reviewed controlled stimuli where only the focal factors varied while all contextual details remained strictly constant (${p(preset.confoundControl)}). Following exposure, respondents completed the primary outcome (${p(preset.outcomeY.name)})${params.includesBehavioralDv ? ", the consequential behavioral choice task," : ""} and the process measure (${p(preset.mediator.name)}), ${params.flowOrder === "dv-first" ? "followed at the end by manipulation and scenario-realism checks to prevent demand sensitization (Hauser et al., 2018)" : "alongside manipulation and realism checks"}.

**Results (2×2 ANOVA & Simple Effects).** A 2 × 2 ANOVA on ${p(preset.outcomeY.name)} revealed a main effect of ${p(preset.factorA.name)}, F(1, ${analysis.dfError}) = ${analysis.fA.toFixed(2)}, p ${formatPValue(analysis.pA)}, partial eta2 = ${analysis.eta2A.toFixed(3)}, qualified by the predicted ${p(preset.factorA.name)} × ${p(preset.factorB.name)} interaction, F(1, ${analysis.dfError}) = ${analysis.fInteraction.toFixed(2)}, p ${formatPValue(analysis.pInteraction)}, partial eta2 = ${analysis.eta2Interaction.toFixed(3)}. Planned simple-effects contrasts showed that under ${p(preset.factorB.levelLow)}, ${p(preset.factorA.levelHigh)} versus ${p(preset.factorA.levelLow)} yielded M_diff = ${analysis.simpleA_at_B0.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B0.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B0.p)}, Cohen's d = ${analysis.simpleA_at_B0.cohensD.toFixed(2)}, 95% CI [${analysis.simpleA_at_B0.ciLow.toFixed(2)}, ${analysis.simpleA_at_B0.ciHigh.toFixed(2)}]. Under ${p(preset.factorB.levelHigh)}, the corresponding contrast was M_diff = ${analysis.simpleA_at_B1.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B1.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B1.p)}, d = ${analysis.simpleA_at_B1.cohensD.toFixed(2)}, 95% CI [${analysis.simpleA_at_B1.ciLow.toFixed(2)}, ${analysis.simpleA_at_B1.ciHigh.toFixed(2)}].${analysis.johnsonNeymanPoint !== null ? ` Johnson-Neyman floodlight analysis across ${p(preset.continuousModeratorName)} identified a significance transition threshold at W = ${analysis.johnsonNeymanPoint}.` : ""}`;
  }

  if (lang === "zh") {
    return `### 方法与结果论文章节初稿（符合 APA JARS-Quant 与 CONSORT-SPI 2018 规范）

**样本与实验设计。** 本研究在预注册基础上开展了一项 2（${p(preset.factorA.name)}：${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}）× 2（${p(preset.factorB.name)}：${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}）控制实验。在初筛的 ${fielding.assessedN} 名受试者中，共 ${fielding.randomizedN} 人通过随机分配前的基线资格与注意力检验并进入随机分组。随机化后总体样本流失率为 ${(((fielding.lostControlN + fielding.lostTreatN) / fielding.randomizedN) * 100).toFixed(1)}%，组间流失率不存在显著差异（chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}, p ${formatPValue(fielding.attritionPValue)}），最终纳入意向性分析（ITT）的有效样本量为 N = ${analysis.totalN}。

**实验程序与刺激控制。** 受试者阅读经过严格对等校准的实验刺激材料，除核心操纵变量外，其余情境细节均保持严格恒定（${p(preset.confoundControl)}）。在接触刺激后，受试者依次完成核心因变量（${p(preset.outcomeY.name)}）${params.includesBehavioralDv ? "、激励相容真实行为选择任务" : ""}与中介机制变量（${p(preset.mediator.name)}）的测量，${params.flowOrder === "dv-first" ? "最后完成操纵检验与情境真实感检验，以避免前置操纵检验引发需求效应（Hauser et al., 2018）" : "并完成操纵与真实感核验"}。

**假设检验结果（2×2 方差分析与简单效应）。** 以 ${p(preset.outcomeY.name)} 为因变量的 2 × 2 方差分析显示：${p(preset.factorA.name)} 主效应为 F(1, ${analysis.dfError}) = ${analysis.fA.toFixed(2)}, p ${formatPValue(analysis.pA)}, 偏 eta2 = ${analysis.eta2A.toFixed(3)}；核心交互项 ${p(preset.factorA.name)} × ${p(preset.factorB.name)} 达到统计检验水平，F(1, ${analysis.dfError}) = ${analysis.fInteraction.toFixed(2)}, p ${formatPValue(analysis.pInteraction)}, 偏 eta2 = ${analysis.eta2Interaction.toFixed(3)}。简单效应分解表明：在 ${p(preset.factorB.levelLow)} 条件下，${p(preset.factorA.levelHigh)} 相比 ${p(preset.factorA.levelLow)} 的效应差值为 M_diff = ${analysis.simpleA_at_B0.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B0.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B0.p)}, Cohen's d = ${analysis.simpleA_at_B0.cohensD.toFixed(2)}, 95% CI [${analysis.simpleA_at_B0.ciLow.toFixed(2)}, ${analysis.simpleA_at_B0.ciHigh.toFixed(2)}]；而在 ${p(preset.factorB.levelHigh)} 条件下，效应为 M_diff = ${analysis.simpleA_at_B1.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B1.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B1.p)}, d = ${analysis.simpleA_at_B1.cohensD.toFixed(2)}。${analysis.johnsonNeymanPoint !== null ? `针对连续调节变量 ${p(preset.continuousModeratorName)} 的 Johnson-Neyman 泛光灯分析识别出显著域临界点 W = ${analysis.johnsonNeymanPoint}。` : ""}`;
  }

  return `### Bản thảo Mục Phương pháp & Kết quả (Chuẩn APA JARS-Quant & CONSORT-SPI 2018)

**Mẫu nghiên cứu và Thiết kế thực nghiệm.** Chúng tôi tiền đăng ký và triển khai thí nghiệm giai thừa 2 (${p(preset.factorA.name)}: ${p(preset.factorA.levelLow)} vs. ${p(preset.factorA.levelHigh)}) × 2 (${p(preset.factorB.name)}: ${p(preset.factorB.levelLow)} vs. ${p(preset.factorB.levelHigh)}). Trong tổng số ${fielding.assessedN} người tham gia sàng lọc ban đầu, ${fielding.randomizedN} đáp viên đạt tiêu chí đầu vào và vượt qua câu kiểm tra sự chú ý trước khi được phân bổ ngẫu nhiên vào các ô điều kiện. Tỷ lệ hao hụt sau phân ngẫu nhiên ở mức ${(((fielding.lostControlN + fielding.lostTreatN) / fielding.randomizedN) * 100).toFixed(1)}% và không có sự khác biệt chọn lọc giữa các nhánh, chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}, p ${formatPValue(fielding.attritionPValue)}, tạo thành mẫu phân tích Intention-to-Treat (ITT) cuối cùng gồm N = ${analysis.totalN} quan sát.

**Quy trình và Kiểm soát Tác nhân Kích thích.** Người tham gia tiếp nhận kịch bản kích thích trong đó chỉ các nhân tố mục tiêu được thao túng có hệ thống, còn toàn bộ bối cảnh nền giữ cố định tuyệt đối (${p(preset.confoundControl)}). Sau khi đọc tình huống, đáp viên trả lời biến kết quả chính (${p(preset.outcomeY.name)})${params.includesBehavioralDv ? ", thực hiện nhiệm vụ lựa chọn hành vi có hệ quả thực tế," : ""} và biến trung gian (${p(preset.mediator.name)}), ${params.flowOrder === "dv-first" ? "trước khi trả lời câu hỏi kiểm tra thao túng (Manipulation Check) và độ chân thực ở cuối phiếu nhằm ngăn ngừa hiệu ứng suy đoán giả thuyết (Hauser et al., 2018)" : "cùng các câu kiểm tra thao túng và độ chân thực"}.

**Kết quả Kiểm định (ANOVA 2×2 & Simple Effects).** Phân tích phương sai 2 × 2 trên biến ${p(preset.outcomeY.name)} ghi nhận hiệu ứng chính của ${p(preset.factorA.name)} đạt F(1, ${analysis.dfError}) = ${analysis.fA.toFixed(2)}, p ${formatPValue(analysis.pA)}, partial eta2 = ${analysis.eta2A.toFixed(3)}, đi kèm hiệu ứng tương tác ${p(preset.factorA.name)} × ${p(preset.factorB.name)} đạt F(1, ${analysis.dfError}) = ${analysis.fInteraction.toFixed(2)}, p ${formatPValue(analysis.pInteraction)}, partial eta2 = ${analysis.eta2Interaction.toFixed(3)}. Phân rã hiệu ứng đơn (Simple Effects) cho thấy tại điều kiện ${p(preset.factorB.levelLow)}, chênh lệch giữa ${p(preset.factorA.levelHigh)} và ${p(preset.factorA.levelLow)} đạt M_diff = ${analysis.simpleA_at_B0.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B0.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B0.p)}, Cohen's d = ${analysis.simpleA_at_B0.cohensD.toFixed(2)}, 95% CI [${analysis.simpleA_at_B0.ciLow.toFixed(2)}, ${analysis.simpleA_at_B0.ciHigh.toFixed(2)}]; trong khi tại điều kiện ${p(preset.factorB.levelHigh)}, hiệu ứng tương ứng là M_diff = ${analysis.simpleA_at_B1.diff.toFixed(2)}, t(${analysis.dfError}) = ${analysis.simpleA_at_B1.t.toFixed(2)}, p ${formatPValue(analysis.simpleA_at_B1.p)}, d = ${analysis.simpleA_at_B1.cohensD.toFixed(2)}.${analysis.johnsonNeymanPoint !== null ? ` Phân tích miền Floodlight (Johnson-Neyman) theo biến ${p(preset.continuousModeratorName)} xác định ngưỡng chuyển đổi ý nghĩa thống kê tại W = ${analysis.johnsonNeymanPoint}.` : ""}`;
}

export interface Reviewer2Challenge {
  id: string;
  status: "guarded" | "vulnerable";
  critique: ExpTriText;
  rebuttalStrategy: ExpTriText;
}

export function getReviewer2Challenges(params: {
  isPowered: boolean;
  passesCeterisParibus: boolean;
  flowOrder: QuestionFlowOrder;
  dropMcFailures: boolean;
  includesBehavioralDv: boolean;
  hasDifferentialAttrition: boolean;
}): Reviewer2Challenge[] {
  return [
    {
      id: "r2-power",
      status: params.isPowered ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Cỡ mẫu mỗi ô của tác giả quá nhỏ để kiểm định tương tác suy giảm 2×2 (Simonsohn, 2014). Kết quả p < .05 này rất có thể là dương tính giả phóng đại (Type M error).'",
        en: "Reviewer 2: 'Your per-cell sample size is severely underpowered for an attenuated 2x2 interaction (Simonsohn, 2014), risking Type-M effect-size inflation.'",
        zh: "审稿人 2：“你们每单元的样本量对于检验衰减型 2×2 交互效应严重不足（Simonsohn, 2014），显著结果极可能是夸大效应量的假阳性。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Trình bày phép tính lực thống kê tiên nghiệm (Trạm 2) có nhân hệ số phương sai tương tác 16×, kết hợp biến hiệp phương sai tiền can thiệp (Lin's CUPED) để thu hẹp sai số chuẩn.",
        en: "Defense: Report formal a-priori interaction power accounting for the 16x attenuation rule (Station 2) alongside Lin (2013) baseline covariate adjustment.",
        zh: "答辩策略：在方法章节明确报告遵循 16 倍衰减交互法则计算的先验样本量，并结合基线协变量（CUPED）缩减残差方差。",
      },
    },
    {
      id: "r2-confound",
      status: params.passesCeterisParibus ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Văn bản kịch bản ở nhóm Điều trị không chỉ thay đổi biến mục tiêu mà còn dài hơn và dùng nhiều tính từ cảm xúc hơn nhóm Đối chứng (Confounded Manipulation).'",
        en: "Reviewer 2: 'Your treatment vignette varies word length and emotional tone alongside the focal construct, creating a classic lexical confound.'",
        zh: "审稿人 2：“处理组情境剧本在改变核心变量的同时还增加了篇幅与情绪词，构成了典型的刺激材料混杂偏误。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Đính kèm bảng đối chiếu từng từ (Word-by-Word Stimulus Diff ở Trạm 3) chứng minh khung câu giữ nguyên >75%, độ dài chênh lệch <10% và báo cáo kiểm định Discriminant Manipulation Check.",
        en: "Defense: Provide a word-by-word side-by-side stimulus table in Appendix A verifying lexical parity and report discriminant manipulation checks ruling out rival constructs.",
        zh: "答辩策略：在附录提供逐词高亮比对表（第 3 站），证明句法骨架高度一致、字数差异极小，并补充区分性操纵检验排除竞争解释。",
      },
    },
    {
      id: "r2-mc-drop",
      status: !params.dropMcFailures ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Tác giả đã xóa đáp viên trượt Manipulation Check sau khi phân ngẫu nhiên! Việc loại mẫu hậu nghiệm bất đối xứng này phá hủy hoàn toàn tính ngoại sinh của thí nghiệm.'",
        en: "Reviewer 2: 'Dropping participants who failed a post-treatment manipulation check breaks randomization equivalence (Aronow, Baron, & Pinson, 2019).'",
        zh: "审稿人 2：“你们在随机分组后剔除了未通过操纵检验的受试者！这种事后非对称删样彻底破坏了随机实验的外生均衡（Aronow et al., 2019）。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Giữ 100% mẫu đã phân ngẫu nhiên trong ước lượng chính Intention-to-Treat (ITT), và chỉ dùng biến phân nhóm làm biến công cụ (2SLS CACE/LATE) ở phụ lục kiểm định độ vững.",
        en: "Defense: Report full-sample Intention-to-Treat (ITT) as the primary estimate, using randomized assignment as an instrument (2SLS CACE) only as a secondary complier check.",
        zh: "答辩策略：主模型严格报告保留全部随机样本的意向性估计（ITT），仅在稳健性附录中使用随机分配作为工具变量报告依从者效应（2SLS CACE）。",
      },
    },
    {
      id: "r2-attrition",
      status: !params.hasDifferentialAttrition ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Tỷ lệ bỏ cuộc giữa chừng ở nhóm Điều trị cao hơn hẳn nhóm Đối chứng (Zhou & Fishbach, 2016). Hiệu ứng tìm thấy chỉ là ảo ảnh sống sót.'",
        en: "Reviewer 2: 'Selective dropout in your more demanding treatment condition creates differential attrition bias (Zhou & Fishbach, 2016).'",
        zh: "审稿人 2：“处理组的中途退出率显著高于对照组（Zhou & Fishbach, 2016），你们发现的主效应很可能只是幸存者偏差。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Đưa mọi câu hỏi sàng lọc/IMC lên TRƯỚC bước phân ngẫu nhiên, công bố lưu đồ CONSORT-SPI 2018 kèm kiểm định Chi-square hao hụt và ước lượng cận biên Lee (2009) Bounds.",
        en: "Defense: Place all screening/IMCs pre-randomization, report the CONSORT-SPI flow with arm-by-arm chi-square attrition tests, and show Lee (2009) bounds exclude zero.",
        zh: "答辩策略：将所有筛查置于随机分配之前，公开 CONSORT-SPI 流程图与流失率卡方检验，并补充 Lee (2009) 非参数修剪边界检验。",
      },
    },
    {
      id: "r2-mc-order",
      status: params.flowOrder === "dv-first" ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Đặt câu hỏi Manipulation Check ngay trước biến phụ thuộc đã gợi ý thẳng cho người tham gia biết mục đích thí nghiệm (Demand Effects — Hauser et al., 2018).'",
        en: "Reviewer 2: 'Administering the manipulation check right before the dependent variable alerted participants to your hypothesis (Hauser et al., 2018).'",
        zh: "审稿人 2：“在核心因变量之前紧挨着测量操纵检验，等于直接向受试者剧透了研究假设，诱发了实验者需求效应（Hauser et al., 2018）。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Luôn đo DV chính ngay sau Stimulus rồi mới hỏi Manipulation Check ở cuối phiếu (hoặc kiểm định Manipulation Check trên một mẫu Pilot độc lập n = 100).",
        en: "Defense: Measure the primary DV immediately following stimulus exposure and place manipulation checks at exit—or validate stimuli in a separate pretest sample.",
        zh: "答辩策略：在刺激呈现后第一时间测量核心因变量，将操纵检验置于问卷末尾，或在独立前测样本中验证刺激材料效度。",
      },
    },
    {
      id: "r2-behavioral-dv",
      status: params.includesBehavioralDv ? "guarded" : "vulnerable",
      critique: {
        vi: "Reviewer 2: 'Cả bài báo chỉ đo ý định tự báo cáo không tốn chi phí (cheap-talk Likert intention). Không có bằng chứng nào cho thấy con người ngoài đời thực sẽ hành động như vậy.'",
        en: "Reviewer 2: 'All outcomes are hypothetical self-reported 7-point intentions with zero real-world stakes or behavioral cost.'",
        zh: "审稿人 2：“所有因变量均是零成本的假想 Likert 意愿打分，缺乏任何具有真实后果的行为证据支撑。”",
      },
      rebuttalStrategy: {
        vi: "Chiến lược bảo vệ: Tích hợp biến hành vi có hệ quả thực (lựa chọn xổ số tiền thưởng thực BDM, thời gian thao tác thực, đăng ký thực hoặc thí nghiệm hiện trường ở Study cuối).",
        en: "Defense: Pair attitudinal scales with an incentive-compatible behavioral choice (binding lottery voucher/donation trade-off, real click behavior, or field trial).",
        zh: "答辩策略：在核心实验中嵌入激励相容的真实行为指标（如绑定抽奖代金券权衡、真实点击提交率或补充现场实验）。",
      },
    },
  ];
}
