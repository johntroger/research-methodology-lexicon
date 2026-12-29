import type { SupportedLanguage } from "@/lib/i18n";
import type { ExpTriText } from "@/lib/social-experiment-presets";
import type { FieldingSimResult } from "@/lib/social-experiment-engine";

export interface FieldingCrisisPreset {
  id: string;
  label: ExpTriText;
  preScreenPct: number;
  dropoutControlPct: number;
  dropoutTreatPct: number;
  mcFailControlPct: number;
  mcFailTreatPct: number;
  dropMcFailures: boolean;
}

export const FIELDING_CRISIS_PRESETS: FieldingCrisisPreset[] = [
  {
    id: "clean-q1",
    label: {
      vi: "1. Mẫu Chuẩn Q1 (Prolific sạch)",
      en: "1. Clean Q1 Trial (Balanced)",
      zh: "1. 洁净 Q1 实验（均衡无偏）",
    },
    preScreenPct: 8,
    dropoutControlPct: 4,
    dropoutTreatPct: 5,
    mcFailControlPct: 5,
    mcFailTreatPct: 7,
    dropMcFailures: false,
  },
  {
    id: "zhou-fishbach",
    label: {
      vi: "2. Bẫy Zhou & Fishbach (2016): Bỏ cuộc lệch 4% vs. 26%",
      en: "2. Zhou & Fishbach (2016): Selective Dropout (4% vs. 26%)",
      zh: "2. Zhou & Fishbach 差异流失陷阱（4% vs. 26%）",
    },
    preScreenPct: 6,
    dropoutControlPct: 4,
    dropoutTreatPct: 26,
    mcFailControlPct: 6,
    mcFailTreatPct: 8,
    dropMcFailures: false,
  },
  {
    id: "aronow-mc-trap",
    label: {
      vi: "3. Bẫy Aronow (2019): Xóa người trượt Manipulation Check",
      en: "3. Aronow (2019) Trap: Dropping MC Failures Post-Treatment",
      zh: "3. Aronow (2019) 陷阱：事后删去操纵检验失败者",
    },
    preScreenPct: 5,
    dropoutControlPct: 5,
    dropoutTreatPct: 7,
    mcFailControlPct: 6,
    mcFailTreatPct: 28,
    dropMcFailures: true,
  },
  {
    id: "weak-compliance-cace",
    label: {
      vi: "4. Tuân thủ thấp (Cần ước lượng 2SLS CACE / LATE)",
      en: "4. Low Compliance (Requires 2SLS CACE / LATE)",
      zh: "4. 低依从率场景（需 2SLS CACE / LATE 估计）",
    },
    preScreenPct: 10,
    dropoutControlPct: 5,
    dropoutTreatPct: 6,
    mcFailControlPct: 4,
    mcFailTreatPct: 32,
    dropMcFailures: false,
  },
];

export interface EstimatorComparisonResult {
  trueD: number;
  ittD: number;
  ittCiLow: number;
  ittCiHigh: number;
  caceLateD: number;
  complianceRate: number;
  naiveBiasedD: number;
  leeLowD: number;
  leeHighD: number;
  leeExcludesZero: boolean;
}

export function computeEstimatorComparison(params: {
  fielding: FieldingSimResult;
  trueEffectD: number;
  mcFailTreatPct: number;
}): EstimatorComparisonResult {
  const { fielding, trueEffectD, mcFailTreatPct } = params;
  const seItt = Math.sqrt(
    1 / Math.max(fielding.completedControlN, 10) +
      1 / Math.max(fielding.completedTreatN, 10),
  );
  const complianceRate = Math.max(0.45, 1 - mcFailTreatPct / 100);
  const caceLateD = fielding.ittEstimateD / complianceRate;

  const leeExcludesZero =
    (fielding.leeBoundsLowerD > 0 && fielding.leeBoundsUpperD > 0) ||
    (fielding.leeBoundsLowerD < 0 && fielding.leeBoundsUpperD < 0);

  return {
    trueD: trueEffectD,
    ittD: fielding.ittEstimateD,
    ittCiLow: fielding.ittEstimateD - 1.96 * seItt,
    ittCiHigh: fielding.ittEstimateD + 1.96 * seItt,
    caceLateD,
    complianceRate,
    naiveBiasedD: fielding.naiveBiasedEstimateD,
    leeLowD: fielding.leeBoundsLowerD,
    leeHighD: fielding.leeBoundsUpperD,
    leeExcludesZero,
  };
}

export interface ConsortChecklistItem {
  id: string;
  label: ExpTriText;
  passed: boolean;
}

export function evaluateConsortSpiChecklist(params: {
  fielding: FieldingSimResult;
  dropMcFailures: boolean;
  preScreenPct: number;
}): ConsortChecklistItem[] {
  const { fielding, dropMcFailures, preScreenPct } = params;
  const overallDropoutPct =
    ((fielding.lostControlN + fielding.lostTreatN) /
      Math.max(fielding.randomizedN, 1)) *
    100;

  return [
    {
      id: "pre-screen",
      label: {
        vi: "Sàng lọc điều kiện & IMC thực hiện TRƯỚC bước phân bổ ngẫu nhiên",
        en: "Eligibility screening & IMCs administered BEFORE random assignment",
        zh: "资格筛选与注意力检验（IMC）在随机分组前完成",
      },
      passed: preScreenPct >= 0,
    },
    {
      id: "overall-attrition",
      label: {
        vi: `Tổng tỷ lệ bỏ cuộc sau ngẫu nhiên hóa < 10% (Hiện tại: ${overallDropoutPct.toFixed(1)}%)`,
        en: `Overall post-randomization attrition < 10% (Current: ${overallDropoutPct.toFixed(1)}%)`,
        zh: `随机分配后总体样本流失率 < 10%（当前：${overallDropoutPct.toFixed(1)}%）`,
      },
      passed: overallDropoutPct < 10,
    },
    {
      id: "diff-attrition",
      label: {
        vi: `Không có hao hụt chọn lọc giữa các nhánh (Chi2 = ${fielding.attritionChiSquare.toFixed(2)}, p > .10)`,
        en: `No differential attrition across arms (Chi2 = ${fielding.attritionChiSquare.toFixed(2)}, p > .10)`,
        zh: `各实验组间无显著差异化流失（Chi2 = ${fielding.attritionChiSquare.toFixed(2)}, p > .10）`,
      },
      passed: !fielding.hasDifferentialAttritionWarning,
    },
    {
      id: "itt-preserved",
      label: {
        vi: "Bảo toàn ước lượng chính Intention-to-Treat (không xóa hậu nghiệm người trượt MC)",
        en: "Primary Intention-to-Treat (ITT) preserved (no post-treatment MC exclusions)",
        zh: "主模型严格保留意向性分析（ITT），未事后剔除操纵检验失败者",
      },
      passed: !dropMcFailures,
    },
    {
      id: "lee-bounds",
      label: {
        vi: `Cận biên không tham số Lee (2009) Bounds không chứa 0 ([${fielding.leeBoundsLowerD.toFixed(2)}, ${fielding.leeBoundsUpperD.toFixed(2)}])`,
        en: `Lee (2009) nonparametric trimming bounds exclude zero ([${fielding.leeBoundsLowerD.toFixed(2)}, ${fielding.leeBoundsUpperD.toFixed(2)}])`,
        zh: `Lee (2009) 非参数修剪边界未跨过零点（[${fielding.leeBoundsLowerD.toFixed(2)}, ${fielding.leeBoundsUpperD.toFixed(2)}]）`,
      },
      passed:
        fielding.leeBoundsLowerD > 0 || fielding.leeBoundsUpperD < 0,
    },
  ];
}

export function buildAttritionReportParagraph(params: {
  lang: SupportedLanguage;
  fielding: FieldingSimResult;
  est: EstimatorComparisonResult;
}): string {
  const { lang, fielding, est } = params;
  const totalDropPct = (
    ((fielding.lostControlN + fielding.lostTreatN) /
      Math.max(fielding.randomizedN, 1)) *
    100
  ).toFixed(1);

  if (lang === "en") {
    return `CONSORT-SPI 2018 Attrition & Compliance Audit: Of ${fielding.assessedN} screened individuals, ${fielding.excludedPreRandomN} failed pre-randomization eligibility/IMC checks and ${fielding.randomizedN} were randomly assigned (Control n = ${fielding.allocatedControlN}; Treatment n = ${fielding.allocatedTreatN}). Overall post-randomization attrition was ${totalDropPct}% (Control: ${fielding.lostControlN}; Treatment: ${fielding.lostTreatN}; differential attrition chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}). Preserving randomization via Intention-to-Treat yielded d = ${est.ittD.toFixed(2)}, 95% CI [${est.ittCiLow.toFixed(2)}, ${est.ittCiHigh.toFixed(2)}], with 2SLS Complier LATE = ${est.caceLateD.toFixed(2)} and Lee (2009) bounds [${est.leeLowD.toFixed(2)}, ${est.leeHighD.toFixed(2)}].`;
  }
  if (lang === "zh") {
    return `CONSORT-SPI 2018 样本流失与依从性审计：在初筛的 ${fielding.assessedN} 名受试者中，${fielding.excludedPreRandomN} 人在随机化前被 IMC 筛除，共 ${fielding.randomizedN} 人进入随机分配（对照组 n = ${fielding.allocatedControlN}；干预组 n = ${fielding.allocatedTreatN}）。随机化后总流失率为 ${totalDropPct}%（组间卡方 Chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}）。主意向性估计（ITT）为 d = ${est.ittD.toFixed(2)}（95% CI [${est.ittCiLow.toFixed(2)}, ${est.ittCiHigh.toFixed(2)}]），2SLS 依从者局部因果效应 CACE/LATE = ${est.caceLateD.toFixed(2)}，Lee (2009) 边界为 [${est.leeLowD.toFixed(2)}, ${est.leeHighD.toFixed(2)}]。`;
  }
  return `Kiểm toán Hao hụt & Tuân thủ Chuẩn CONSORT-SPI 2018: Trong ${fielding.assessedN} người sàng lọc ban đầu, ${fielding.excludedPreRandomN} người bị loại ở bước IMC trước khi phân ngẫu nhiên và ${fielding.randomizedN} người được phân bổ ngẫu nhiên (Đối chứng n = ${fielding.allocatedControlN}; Can thiệp n = ${fielding.allocatedTreatN}). Tổng tỷ lệ bỏ cuộc sau ngẫu nhiên hóa là ${totalDropPct}% (Kiểm định chênh lệch giữa 2 nhánh Chi2(1) = ${fielding.attritionChiSquare.toFixed(2)}). Ước lượng bảo toàn ngẫu nhiên Intention-to-Treat (ITT) đạt d = ${est.ittD.toFixed(2)}, 95% CI [${est.ittCiLow.toFixed(2)}, ${est.ittCiHigh.toFixed(2)}], 2SLS CACE/LATE = ${est.caceLateD.toFixed(2)} và cận biên Lee (2009) Bounds = [${est.leeLowD.toFixed(2)}, ${est.leeHighD.toFixed(2)}].`;
}
