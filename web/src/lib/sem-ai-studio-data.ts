import type { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * 1. CB-SEM vs. PLS-SEM DECISION ENGINE & SYNTAX SCAFFOLDER
 * ========================================================================== */

export interface SemDecisionInput {
  goal: "confirm-theory" | "predict-explore" | "both";
  hasFormative: boolean;
  nonNormal: boolean;
  sampleSize: number;
  complexModel: boolean; // >= 6 constructs or higher-order
}

export interface SemDecisionOutput {
  engine: "CB-SEM" | "PLS-SEM" | "PLS-SEM + NCA/fsQCA";
  rationaleVi: string;
  rationaleEn: string;
  rationaleZh: string;
  softwareVi: string;
  softwareEn: string;
  softwareZh: string;
}

export function recommendSemEngine(inp: SemDecisionInput): SemDecisionOutput {
  let plsScore = 0;
  if (inp.goal === "predict-explore") plsScore += 3;
  if (inp.goal === "both") plsScore += 1;
  if (inp.hasFormative) plsScore += 3;
  if (inp.nonNormal) plsScore += 2;
  if (inp.sampleSize < 250) plsScore += 2;
  if (inp.complexModel) plsScore += 2;

  if (plsScore >= 4) {
    const isHybrid = inp.goal === "predict-explore" || inp.complexModel;
    return {
      engine: isHybrid ? "PLS-SEM + NCA/fsQCA" : "PLS-SEM",
      rationaleVi: `Nên chọn **${isHybrid ? "PLS-SEM kết hợp NCA/fsQCA" : "PLS-SEM"}** (Hair et al., 2022; Sarstedt et al., 2022) vì mô hình hướng tới dự báo/khám phá hoặc có biến cấu thành (formative)/phức tạp hoặc dữ liệu lệch chuẩn (n = ${inp.sampleSize}). Nên chạy đầy đủ HTMT 95% CI, PLSpredict/CVPAT và Gaussian Copula.`,
      rationaleEn: `Choose **${isHybrid ? "PLS-SEM + NCA/fsQCA" : "PLS-SEM"}** (Hair et al., 2022; Sarstedt et al., 2022) given your predictive/complex specification, formative constructs, non-normality, or sample size (n = ${inp.sampleSize}). Pair with HTMT 95% CIs, PLSpredict/CVPAT, and Gaussian Copula checks.`,
      rationaleZh: `推荐采用 **${isHybrid ? "PLS-SEM 联合 NCA/fsQCA" : "PLS-SEM"}**（Hair et al., 2022），契合您的预测导向、复杂/形成型构念设定、非正态分布或样本规模（n = ${inp.sampleSize}），务必配套 HTMT 95% CI、PLSpredict/CVPAT 与高斯 Copula 检验。`,
      softwareVi: "R (`seminr`, `cSEM`, `NCA`) hoặc SmartPLS 4",
      softwareEn: "R (`seminr`, `cSEM`, `NCA`) or SmartPLS 4",
      softwareZh: "R（`seminr`、`cSEM`、`NCA`）或 SmartPLS 4",
    };
  }

  return {
    engine: "CB-SEM",
    rationaleVi: `Nên chọn **CB-SEM** (Kline, 2023) vì mục tiêu cốt lõi là kiểm định khẳng định lý thuyết nền đã chín muồi với toàn bộ biến phản ánh (reflective), phân phối ổn định và cỡ mẫu đủ lớn (n = ${inp.sampleSize}). Báo cáo đầy đủ CFI, TLI, RMSEA (90% CI), SRMR và kiểm định bất biến đo lường CFA.`,
    rationaleEn: `Choose **CB-SEM** (Kline, 2023) for confirmatory testing of an established theory with purely reflective constructs and sufficient sample size (n = ${inp.sampleSize}). Report robust MLR CFI, TLI, RMSEA (90% CI), SRMR, and multigroup CFA invariance.`,
    rationaleZh: `推荐采用 **CB-SEM**（Kline, 2023），适合成熟理论的验证性检验、纯反映型构念及充足样本量（n = ${inp.sampleSize}），建议使用稳健 MLR 估计并汇报 CFI、TLI、RMSEA（90% CI）与 SRMR。`,
    softwareVi: "R (`lavaan` với estimator = 'MLR'), Mplus hoặc AMOS",
    softwareEn: "R (`lavaan` with estimator = 'MLR'), Mplus, or AMOS",
    softwareZh: "R（`lavaan` MLR 稳健估计）、Mplus 或 AMOS",
  };
}

export function buildSemSyntax(params: {
  xName: string;
  mName: string;
  yName: string;
  itemsPerConstruct: number;
  target: "seminr" | "lavaan" | "mplus";
}): string {
  const x = params.xName.trim().replace(/[^A-Za-z0-9_]/g, "") || "Trust";
  const m = params.mName.trim().replace(/[^A-Za-z0-9_]/g, "") || "Value";
  const y = params.yName.trim().replace(/[^A-Za-z0-9_]/g, "") || "Loyalty";
  const k = Math.max(3, Math.min(8, params.itemsPerConstruct));
  const seq = (prefix: string) =>
    Array.from({ length: k }, (_, i) => `${prefix}${i + 1}`).join(" + ");

  if (params.target === "seminr") {
    return `# Auto-Scaffolded PLS-SEM Pipeline in R (SEMinR)
library(seminr)
df <- read.csv("survey_sem.csv")

mm <- constructs(
  composite("${x}", multi_items("${x.slice(0, 2).toUpperCase()}", 1:${k})),
  composite("${m}", multi_items("${m.slice(0, 2).toUpperCase()}", 1:${k})),
  composite("${y}", multi_items("${y.slice(0, 2).toUpperCase()}", 1:${k}))
)

sm <- relationships(
  paths(from = "${x}", to = c("${m}", "${y}")),
  paths(from = "${m}", to = "${y}")
)

pls_mod <- estimate_pls(data = df, measurement_model = mm, structural_model = sm)
boot_mod <- bootstrap_model(pls_mod, nboot = 10000, cores = 4, seed = 42)

# Q1 Outer & Inner Benchmarks
summary(pls_mod)$reliability
summary(pls_mod)$validity$htmt
summary(pls_mod)$vif_antecedents
summary(boot_mod)$bootstrapped_paths
summary(boot_mod)$bootstrapped_HTMT

# Out-of-Sample Prediction (PLSpredict, 10-fold, 10 reps)
pred <- predict_pls(pls_mod, technique = predict_DA, noFolds = 10, reps = 10)
summary(pred)`;
  }

  if (params.target === "lavaan") {
    const px = x.slice(0, 2).toUpperCase();
    const pm = m.slice(0, 2).toUpperCase();
    const py = y.slice(0, 2).toUpperCase();
    return `# Auto-Scaffolded CB-SEM with Robust MLR & Mediation in R (lavaan)
library(lavaan); library(semTools)
df <- read.csv("survey_sem.csv")

model <- '
  # Measurement model (CFA)
  ${x} =~ ${seq(px)}
  ${m} =~ ${seq(pm)}
  ${y} =~ ${seq(py)}

  # Structural mediation paths
  ${m} ~ a*${x}
  ${y} ~ c_prime*${x} + b*${m}

  # Indirect & total effects
  indirect := a*b
  total := c_prime + (a*b)
'

fit <- sem(model, data = df, estimator = "MLR", missing = "fiml")
fitMeasures(fit, c("chisq.scaled", "df", "cfi.robust", "tli.robust", "rmsea.robust", "srmr"))
semTools::compRelSEM(fit); semTools::AVE(fit); semTools::htmt(model, data = df)
parameterEstimates(fit, standardized = TRUE, ci = TRUE)`;
  }

  const px = x.slice(0, 2).toUpperCase();
  const pm = m.slice(0, 2).toUpperCase();
  const py = y.slice(0, 2).toUpperCase();
  return `! Auto-Scaffolded CB-SEM Mediation Syntax (Mplus)
TITLE: CB-SEM ${x} -> ${m} -> ${y};
DATA: FILE = survey_sem.dat;
VARIABLE: NAMES = ${px}1-${px}${k} ${pm}1-${pm}${k} ${py}1-${py}${k};
ANALYSIS: ESTIMATOR = ML; BOOTSTRAP = 10000;
MODEL:
  ${x} BY ${px}1-${px}${k};
  ${m} BY ${pm}1-${pm}${k};
  ${y} BY ${py}1-${py}${k};
  ${m} ON ${x} (a);
  ${y} ON ${x} (cp) ${m} (b);
MODEL INDIRECT:
  ${y} IND ${x};
OUTPUT: STANDARDIZED CINTERVAL(BCBOOTSTRAP) MODINDICES(10);`;
}

/* ==========================================================================
 * 2. LIVE SEM OUTPUT AUDITOR (Q1 BENCHMARK CHECKER)
 * ========================================================================== */

export interface SemMetricInput {
  minLoading: number;
  minCr: number;
  maxCr: number;
  minAve: number;
  maxHtmt: number;
  maxVif: number;
  srmr: number;
  cfi: number;
  rmsea: number;
  q2Predict: number;
}

export interface SemAuditItem {
  id: string;
  metric: string;
  value: string;
  status: "pass" | "borderline" | "fail";
  benchmark: string;
  noteVi: string;
  noteEn: string;
  noteZh: string;
  dictSlug: string;
}

export const DEFAULT_SEM_METRICS: SemMetricInput = {
  minLoading: 0.72,
  minCr: 0.84,
  maxCr: 0.92,
  minAve: 0.62,
  maxHtmt: 0.81,
  maxVif: 2.65,
  srmr: 0.062,
  cfi: 0.955,
  rmsea: 0.054,
  q2Predict: 0.28,
};

export function auditSemOutputs(m: SemMetricInput): SemAuditItem[] {
  return [
    {
      id: "loading",
      metric: "Min Outer Loading",
      value: m.minLoading.toFixed(3),
      status: m.minLoading >= 0.708 ? "pass" : m.minLoading >= 0.5 ? "borderline" : "fail",
      benchmark: "≥ 0.708 (0.50–0.70 chỉ giữ nếu AVE ≥ 0.50)",
      noteVi:
        m.minLoading >= 0.708
          ? "Đạt chuẩn độ tin cậy biến quan sát (Hair et al., 2022)."
          : m.minLoading >= 0.5
            ? "Mức ranh giới: chỉ giữ lại nếu việc loại bỏ không giúp tăng CR/AVE và có lý do giá trị nội dung."
            : "KHÔNG ĐẠT: Nên loại biến quan sát < 0.40–0.50 và kiểm tra lại độ giá trị hội tụ.",
      noteEn:
        m.minLoading >= 0.708
          ? "Meets Hair et al. (2022) indicator reliability benchmark."
          : m.minLoading >= 0.5
            ? "Borderline: retain only if AVE ≥ 0.50 and item is essential for content validity."
            : "FAIL: Consider removing indicator < 0.50 and re-checking convergent validity.",
      noteZh:
        m.minLoading >= 0.708
          ? "符合 Hair 等（2022）指标信度标准。"
          : m.minLoading >= 0.5
            ? "临界区间：仅在 AVE ≥ 0.50 且具有内容效度必要性时保留。"
            : "不达标：建议剔除低于 0.50 的题项并重估收敛效度。",
      dictSlug: "construct-validity",
    },
    {
      id: "cr",
      metric: "Composite Reliability (CR)",
      value: `${m.minCr.toFixed(2)} – ${m.maxCr.toFixed(2)}`,
      status:
        m.minCr >= 0.7 && m.maxCr <= 0.95
          ? "pass"
          : m.minCr >= 0.65 && m.maxCr <= 0.97
            ? "borderline"
            : "fail",
      benchmark: "0.70 – 0.95 (CR > 0.95 cảnh báo trùng lặp câu hỏi)",
      noteVi:
        m.maxCr > 0.95
          ? "Cảnh báo: CR > 0.95 cho thấy các câu hỏi quá giống nghĩa nhau (semantic redundancy; Hair et al., 2022)."
          : m.minCr >= 0.7
            ? "Đạt chuẩn độ tin cậy tổng hợp lý tưởng."
            : "KHÔNG ĐẠT: Độ tin cậy nội tại < 0.70.",
      noteEn:
        m.maxCr > 0.95
          ? "Warning: CR > 0.95 flags semantic indicator redundancy (Hair et al., 2022)."
          : m.minCr >= 0.7
            ? "Optimal internal consistency reliability."
            : "FAIL: Internal consistency below 0.70.",
      noteZh:
        m.maxCr > 0.95
          ? "预警：CR > 0.95 提示题项语义高度冗余（Hair et al., 2022）。"
          : m.minCr >= 0.7
            ? "组合信度处于理想区间。"
            : "不达标：内部一致性低于 0.70。",
      dictSlug: "composite-reliability-cr",
    },
    {
      id: "ave",
      metric: "Min AVE",
      value: m.minAve.toFixed(3),
      status: m.minAve >= 0.5 ? "pass" : "fail",
      benchmark: "≥ 0.50",
      noteVi:
        m.minAve >= 0.5
          ? "Đạt độ giá trị hội tụ (biến tiềm ẩn giải thích ≥ 50% phương sai biến quan sát)."
          : "KHÔNG ĐẠT: AVE < 0.50 — cần kiểm tra lại biến có loading thấp.",
      noteEn:
        m.minAve >= 0.5
          ? "Convergent validity established (≥ 50% variance captured)."
          : "FAIL: AVE < 0.50 — inspect and prune weak-loading indicators.",
      noteZh:
        m.minAve >= 0.5
          ? "收敛效度达标（潜变量解释 ≥ 50% 指标方差）。"
          : "不达标：AVE < 0.50，须排查低载荷题项。",
      dictSlug: "convergent-validity-ave",
    },
    {
      id: "htmt",
      metric: "Max HTMT Ratio",
      value: m.maxHtmt.toFixed(3),
      status: m.maxHtmt < 0.85 ? "pass" : m.maxHtmt < 0.9 ? "borderline" : "fail",
      benchmark: "< 0.85 (chặt) / < 0.90 (khái niệm gần) + 95% CI_upper < ngưỡng",
      noteVi:
        m.maxHtmt < 0.85
          ? "Đạt chuẩn phân biệt nghiêm ngặt (Henseler et al., 2015). Nhớ báo cáo kèm 95% Bootstrap CI."
          : m.maxHtmt < 0.9
            ? "Chấp nhận được cho khái niệm gần nghĩa nếu 95% CI_upper < 0.90."
            : "KHÔNG ĐẠT: Vi phạm độ giá trị phân biệt — cân nhắc gộp khái niệm hoặc xử lý cross-loading.",
      noteEn:
        m.maxHtmt < 0.85
          ? "Passes strict discriminant validity (Henseler et al., 2015). Pair with 95% bootstrap CIs."
          : m.maxHtmt < 0.9
            ? "Acceptable for conceptually similar constructs if 95% CI upper bound < 0.90."
            : "FAIL: Discriminant validity violated—check cross-loadings or merge overlapping constructs.",
      noteZh:
        m.maxHtmt < 0.85
          ? "通过严格判别效度标准（Henseler et al., 2015），请同步报告 95% CI。"
          : m.maxHtmt < 0.9
            ? "邻近概念下可接受，但须确保 95% CI 上限 < 0.90。"
            : "不达标：判别效度受破坏，须检查交叉载荷或合并重叠构念。",
      dictSlug: "discriminant-validity-htmt",
    },
    {
      id: "vif",
      metric: "Max Inner VIF",
      value: m.maxVif.toFixed(2),
      status: m.maxVif < 3.3 ? "pass" : m.maxVif < 5 ? "borderline" : "fail",
      benchmark: "< 3.3 (nghiêm ngặt & CMB) / < 5.0 (tối đa)",
      noteVi:
        m.maxVif < 3.3
          ? "Không có đa cộng tuyến cấu trúc và đạt chuẩn kiểm soát CMB của Kock (2015)."
          : m.maxVif < 5
            ? "Mức chấp nhận được nhưng cần báo cáo thêm kiểm định CMB riêng (Marker Variable)."
            : "KHÔNG ĐẠT: Đa cộng tuyến nghiêm trọng làm sai lệch dấu và sai số chuẩn của β.",
      noteEn:
        m.maxVif < 3.3
          ? "No collinearity and satisfies Kock's (2015) full-collinearity CMB threshold."
          : m.maxVif < 5
            ? "Acceptable collinearity, but add a separate Marker Variable CMB check."
            : "FAIL: Severe structural multicollinearity distorting path signs and SEs.",
      noteZh:
        m.maxVif < 3.3
          ? "无共线性风险，且满足 Kock (2015) 全共线性 CMB 检验标准。"
          : m.maxVif < 5
            ? "共线性尚可接受，但建议增补独立标记变量检验 CMB。"
            : "不达标：存在严重多重共线性，扭曲路径系数与标准误。",
      dictSlug: "multicollinearity-vif",
    },
    {
      id: "fit",
      metric: "Model Fit (SRMR / CFI / RMSEA)",
      value: `SRMR ${m.srmr.toFixed(3)} · CFI ${m.cfi.toFixed(3)} · RMSEA ${m.rmsea.toFixed(3)}`,
      status:
        m.srmr <= 0.08 && m.cfi >= 0.95 && m.rmsea <= 0.06
          ? "pass"
          : m.srmr <= 0.08 && m.cfi >= 0.9 && m.rmsea <= 0.08
            ? "borderline"
            : "fail",
      benchmark: "SRMR ≤ 0.08 · CFI ≥ 0.95 (≥ 0.90) · RMSEA ≤ 0.06 (≤ 0.08)",
      noteVi:
        m.srmr <= 0.08 && m.cfi >= 0.95 && m.rmsea <= 0.06
          ? "Độ khớp mô hình tuyệt vời chuẩn Hu & Bentler (1999) / Kline (2023)."
          : m.srmr <= 0.08 && m.cfi >= 0.9 && m.rmsea <= 0.08
            ? "Độ khớp ở mức chấp nhận được — kiểm tra Modification Indices có cơ sở lý thuyết (không nối sai số tùy tiện)."
            : "KHÔNG ĐẠT: Mô hình chưa khớp dữ liệu — rà soát lại đặc tả đo lường CFA.",
      noteEn:
        m.srmr <= 0.08 && m.cfi >= 0.95 && m.rmsea <= 0.06
          ? "Excellent global fit per Hu & Bentler (1999) and Kline (2023)."
          : m.srmr <= 0.08 && m.cfi >= 0.9 && m.rmsea <= 0.08
            ? "Acceptable fit—inspect theoretically justified modification indices only."
            : "FAIL: Poor global fit—re-evaluate CFA measurement specification.",
      noteZh:
        m.srmr <= 0.08 && m.cfi >= 0.95 && m.rmsea <= 0.06
          ? "整体模型拟合优良（Hu & Bentler, 1999；Kline, 2023）。"
          : m.srmr <= 0.08 && m.cfi >= 0.9 && m.rmsea <= 0.08
            ? "拟合度可接受，仅在有理论依据时参考修正指数。"
            : "不达标：模型拟合欠佳，请复查 CFA 测量模型设定。",
      dictSlug: "standardized-root-mean-square-residual-srmr",
    },
    {
      id: "predict",
      metric: "PLSpredict Q²_predict",
      value: m.q2Predict.toFixed(2),
      status: m.q2Predict > 0 ? "pass" : "fail",
      benchmark: "Q²_predict > 0 & PLS RMSE < LM RMSE ở đa số biến quan sát",
      noteVi:
        m.q2Predict > 0
          ? "Mô hình có năng lực dự báo ngoài mẫu dương (Shmueli et al., 2019). Đối chiếu thêm RMSE với LM benchmark và CVPAT."
          : "KHÔNG ĐẠT: Q²_predict ≤ 0 cho thấy mô hình không vượt trội dự báo trung bình ngây thơ.",
      noteEn:
        m.q2Predict > 0
          ? "Positive out-of-sample predictive power (Shmueli et al., 2019). Compare PLS RMSE vs. LM benchmark and run CVPAT."
          : "FAIL: Q²_predict ≤ 0 indicates lack of out-of-sample predictive relevance.",
      noteZh:
        m.q2Predict > 0
          ? "具备正向样本外预测力（Shmueli et al., 2019），建议补充与 LM 基准的 RMSE 对比及 CVPAT。"
          : "不达标：Q²_predict ≤ 0，说明模型缺乏样本外预测相关性。",
      dictSlug: "pls-predict",
    },
  ];
}

/* ==========================================================================
 * 3. MANDATORY R&R ROBUSTNESS CHECKLIST + AI GOVERNANCE MATRIX FOR SEM
 * ========================================================================== */

export interface SemRobustnessItem {
  id: string;
  nameVi: string;
  nameEn: string;
  nameZh: string;
  whyVi: string;
  whyEn: string;
  whyZh: string;
  dictSlug: string;
}

export const SEM_ROBUSTNESS_ITEMS: SemRobustnessItem[] = [
  {
    id: "rob-copula",
    nameVi: "1. Gaussian Copula (Kiểm định Nội sinh — Park & Gupta, 2012)",
    nameEn: "1. Gaussian Copula Endogeneity Test (Park & Gupta, 2012)",
    nameZh: "1. 高斯 Copula 内生性检验（Park & Gupta, 2012）",
    whyVi: "Xác nhận các biến ngoại sinh không tương quan với phần dư cấu trúc (p_copula > 0.05) sau khi kiểm tra tính phi chuẩn của biến giải thích.",
    whyEn: "Tests whether structural paths suffer from omitted-variable endogeneity (copula terms p > 0.05) on non-normal predictors.",
    whyZh: "在验证解释变量非正态性后，检验核心结构路径是否受遗漏变量内生性干扰（Copula 项 p > 0.05）。",
    dictSlug: "gaussian-copula",
  },
  {
    id: "rob-nonlinear",
    nameVi: "2. Kiểm định Quan hệ Phi tuyến Bậc hai (Quadratic Effect / Ramsey RESET)",
    nameEn: "2. Quadratic Nonlinearity Check (Ramsey RESET / Interaction²)",
    nameZh: "2. 二次非线性效应检验（Ramsey RESET）",
    whyVi: "Chứng minh giả định đường dẫn tuyến tính là phù hợp hoặc phát hiện hiệu ứng giảm dần biên (diminishing returns).",
    whyEn: "Confirms linearity of structural paths or uncovers diminishing-return quadratic effects.",
    whyZh: "检验结构路径线性假设是否成立，或揭示边际递减效应。",
    dictSlug: "partial-least-squares-sem-pls-sem",
  },
  {
    id: "rob-fimix",
    nameVi: "3. FIMIX-PLS (Bất đồng nhất Ẩn — Unobserved Heterogeneity)",
    nameEn: "3. FIMIX-PLS (Unobserved Heterogeneity Audit)",
    nameZh: "3. FIMIX-PLS 未观测异质性审计",
    whyVi: "Kiểm tra xem dữ liệu có bị phân tách thành 2–3 phân khúc ẩn có dấu đường dẫn trái ngược nhau hay không (AIC3, CAIC, Entropy).",
    whyEn: "Audits whether pooled estimates mask distinct hidden segments with divergent path coefficients (AIC3, CAIC, Entropy).",
    whyZh: "核查总体路径是否掩盖了路径方向相反的隐藏细分群体（依据 AIC3、CAIC 与 Entropy）。",
    dictSlug: "fimix-pls",
  },
  {
    id: "rob-micom",
    nameVi: "4. MICOM 3 Bước (Bắt buộc trước khi chạy PLS-MGA)",
    nameEn: "4. 3-Step MICOM Invariance (Mandatory Before PLS-MGA)",
    nameZh: "4. MICOM 三步测量不变性（PLS-MGA 前置必做）",
    whyVi: "Phải đạt tối thiểu Bước 2 (Compositional Invariance, p > 0.05) trước khi so sánh hệ số đường dẫn giữa các nhóm.",
    whyEn: "Must pass at least Step 2 Compositional Invariance (p > 0.05) prior to multigroup path comparisons.",
    whyZh: "跨群组比较路径系数前必须至少通过第 2 步成分不变性（p > 0.05）。",
    dictSlug: "micom-measurement-invariance-composite-models",
  },
  {
    id: "rob-cvpat",
    nameVi: "5. PLSpredict & CVPAT (Dự báo Ngoài mẫu — Sharma et al., 2023)",
    nameEn: "5. PLSpredict & CVPAT Out-of-Sample Model Comparison",
    nameZh: "5. PLSpredict 与 CVPAT 样本外预测比较",
    whyVi: "Chứng minh mô hình đề xuất dự báo tốt hơn chuẩn trung bình (IA) và chuẩn hồi quy tuyến tính (LM) với p < 0.05.",
    whyEn: "Demonstrates lower out-of-sample prediction loss than Indicator Average (IA) and Linear Model (LM) benchmarks.",
    whyZh: "证实理论模型的样本外预测误差显著低于均值基准（IA）与线性基准（LM）。",
    dictSlug: "cvpat",
  },
  {
    id: "rob-nca",
    nameVi: "6. Kết hợp PLS-SEM + NCA / fsQCA (Richter et al., 2020)",
    nameEn: "6. Combined PLS-SEM + NCA / fsQCA Multi-Method Extension",
    nameZh: "6. PLS-SEM + NCA / fsQCA 多方法进阶拓展",
    whyVi: "Tạo điểm nhấn học thuật vượt trội khi bổ sung điều kiện cần (must-have bottlenecks) hoặc tổ hợp bất đối xứng từ chính latent scores.",
    whyEn: "Elevates theoretical contribution by pairing net-effect paths with must-have bottlenecks (NCA) or asymmetric recipes (fsQCA).",
    whyZh: "利用潜变量得分延伸分析必备瓶颈条件（NCA）或非对称组态（fsQCA），显著提升论文理论贡献。",
    dictSlug: "necessary-condition-analysis",
  },
];

export const SEM_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Sinh script R (`seminr`/`lavaan`), Mplus & tự động xuất bảng APA/LaTeX",
    taskEn: "Scaffolding reproducible `seminr`/`lavaan`/Mplus scripts & APA/LaTeX tables",
    taskZh: "编写可复现的 seminr / lavaan / Mplus 脚本与 APA/LaTeX 制表代码",
    ruleVi: "Khuyến khích tối đa — giúp tái lập 100% các kiểm định Q1 phức tạp (HTMT CI, PLSpredict, Gaussian Copula, MICOM).",
    ruleEn: "Strongly encouraged—accelerates reproducible execution of advanced Q1 checks without manual transcription errors.",
    ruleZh: "强烈推荐——大幅降低高级稳健性检验脚本编写门槛并消除手工抄表误差。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Dùng AI hỗ trợ viết nháp diễn giải kết quả Trung gian / Điều tiết (Simple Slopes)",
    taskEn: "Drafting interpretations of mediation/moderation & simple slopes with AI",
    taskZh: "利用 AI 辅助起草中介/调节效应与简单斜率图解读段落",
    ruleVi: "Chỉ hợp lệ khi nhà nghiên cứu đối chiếu thủ công 100% con số β, SE, t, p, CI từ bảng output gốc.",
    ruleEn: "Valid only after line-by-line human verification of every β, SE, t, p, and CI against raw software output.",
    ruleZh: "仅在研究者逐一核对原始输出表中的所有 β、SE、t、p 与置信区间后方可使用。",
  },
  {
    zone: "red" as const,
    taskVi: "Dùng AI dò cắt/thêm mũi tên hoặc nối sai số (MI) để 'ép' p < 0.05 (HARKing)",
    taskEn: "Using AI to iteratively prune/add paths or correlate errors solely to chase p < 0.05",
    taskZh: "借助 AI 依据 p 值或修正指数反复增删路径以“凑出”显著性（HARKing）",
    ruleVi: "CẤM TUYỆT ĐỐI — vi phạm nghiêm trọng tính toàn vẹn khoa học; mọi điều chỉnh mô hình phải có nền tảng lý thuyết rõ ràng.",
    ruleEn: "STRICTLY PROHIBITED—constitutes HARKing/p-hacking; every model respecification requires theoretical justification.",
    ruleZh: "严禁使用——属于严重 HARKing / p-hacking 学术不端，任何模型修正必须具备明确理论依据。",
  },
];

/* ==========================================================================
 * 4. 6-STAGE AI PROMPT KIT FOR SEM & AI DISCLOSURE
 * ========================================================================== */

export const SEM_AI_PROMPT_KIT = [
  {
    id: "sem-p1",
    stepVi: "1. Lập luận CB-SEM vs. PLS-SEM",
    stepEn: "1. Justify CB-SEM vs. PLS-SEM",
    stepZh: "1. 论证 CB-SEM 与 PLS-SEM 选择",
    promptVi: `Bạn là chuyên gia phương pháp luận SEM theo Hair et al. (2022) và Kline (2023). Đề tài: [TOPIC].
Hãy viết 1 đoạn lập luận học thuật (150–200 từ) giải thích vì sao mô hình của tôi (gồm biến tiềm ẩn phản ánh/cấu thành, mục tiêu dự báo và kiểm định cấu trúc phức tạp) phù hợp với PLS-SEM (hoặc CB-SEM), kèm danh sách kiểm định bắt buộc phải báo cáo. KHÔNG bịa trích dẫn mới.`,
    promptEn: `Act as an SEM methodologist following Hair et al. (2022) and Kline (2023). Topic: [TOPIC].
Draft a 150–200 word academic justification explaining why PLS-SEM (or CB-SEM) fits my study's research objective, measurement specification, and sample characteristics, plus the required reporting sequence. Do NOT fabricate citations.`,
    promptZh: `请以遵循 Hair et al. (2022) 与 Kline (2023) 的 SEM 方法学家身份，针对课题“[TOPIC]”撰写一段 150–200 字的学术论证，说明采用 PLS-SEM（或 CB-SEM）的充分理由及必须汇报的检验序列。严禁虚构文献。`,
  },
  {
    id: "sem-p2",
    stepVi: "2. Script R (seminr / lavaan) Đầy đủ",
    stepEn: "2. Full R (seminr / lavaan) Script",
    stepZh: "2. 完整 R（seminr / lavaan）脚本",
    promptVi: `Viết script R tái lập hoàn toàn bằng gói seminr (hoặc lavaan với estimator = "MLR") cho đề tài: [TOPIC].
Chỉ sử dụng tên biến tôi cung cấp, bao gồm: (1) Outer loadings, CR (rhoC, rhoA), AVE, HTMT + 95% Bootstrap CI; (2) Inner VIF & Bootstrapping 10.000 mẫu; (3) Kiểm định trung gian (indirect effects) và PLSpredict 10-fold.`,
    promptEn: `Write a complete reproducible R script using seminr (or lavaan with estimator="MLR") for [TOPIC] using my variable schema only: (1) outer loadings, CR (rhoC, rhoA), AVE, HTMT with 95% bootstrap CIs; (2) inner VIF & 10,000 bootstraps; (3) mediation indirect effects and 10-fold PLSpredict.`,
    promptZh: `请针对课题“[TOPIC]”使用 R（seminr 或 lavaan MLR）编写完整可复现脚本，仅基于我提供的变量名输出：（1）外部载荷、CR、AVE、HTMT 及 95% CI；（2）内部 VIF 与 10,000 次 Bootstrap；（3）中介间接效应与 10 折 PLSpredict。`,
  },
  {
    id: "sem-p3",
    stepVi: "3. Bộ Độ bền: Gaussian Copula, FIMIX & MICOM",
    stepEn: "3. Robustness: Copula, FIMIX & MICOM",
    stepZh: "3. 稳健性套件：Copula、FIMIX 与 MICOM",
    promptVi: `Tôi cần vượt vòng phản biện R&R tạp chí Q1 cho bài PLS-SEM về đề tài: [TOPIC].
Hãy viết mã R hướng dẫn thực hiện lần lượt: (1) Kiểm định tính phi chuẩn (Shapiro-Wilk / KS) trước khi chạy Gaussian Copula kiểm tra nội sinh; (2) Kiểm tra hiệu ứng bậc hai phi tuyến; (3) Cấu trúc bảng báo cáo MICOM 3 bước trước khi chạy PLS-MGA.`,
    promptEn: `Help me address Q1 R&R robustness requests for a PLS-SEM study on [TOPIC]. Provide R code and reporting table structures for: (1) non-normality verification + Gaussian Copula endogeneity tests; (2) quadratic nonlinearity checks; and (3) 3-step MICOM invariance prior to PLS-MGA.`,
    promptZh: `为通过 Q1 期刊 R&R 审稿，请针对课题“[TOPIC]”的 PLS-SEM 模型提供 R 代码与结果表模板：（1）非正态检验与高斯 Copula 内生性检验；（2）二次非线性项检验；（3）MGA 前置 MICOM 三步测量不变性表。`,
  },
  {
    id: "sem-p4",
    stepVi: "4. Kết hợp PLS-SEM + NCA / fsQCA",
    stepEn: "4. Hybrid PLS-SEM + NCA / fsQCA",
    stepZh: "4. PLS-SEM 联合 NCA / fsQCA",
    promptVi: `Tôi muốn nâng tầm đóng góp cho bài PLS-SEM về đề tài [TOPIC] bằng cách kết hợp Necessary Condition Analysis (NCA) và fsQCA.
Hãy viết mã R trích xuất standardized latent variable scores từ mô hình seminr, đưa vào gói NCA (CE-FDH, CR-FDH, 10.000 permutations + Bottleneck Table) và gợi ý khung diễn giải ma trận 4 ô của Richter et al. (2020).`,
    promptEn: `Elevate my PLS-SEM paper on [TOPIC] by combining Necessary Condition Analysis (NCA). Write R code extracting standardized latent scores from seminr into the NCA package (CE-FDH, CR-FDH, 10,000 permutations, Bottleneck Table) and outline Richter et al.'s (2020) 4-quadrant interpretation.`,
    promptZh: `我计划将课题“[TOPIC]”的 PLS-SEM 拓展为 PLS-SEM + NCA 复合研究。请编写 R 代码从 seminr 提取标准化潜变量得分并接入 NCA 包（CE-FDH/CR-FDH、10,000 次置换与瓶颈表），并列出 Richter 等（2020）四象限解读框架。`,
  },
  {
    id: "sem-p5",
    stepVi: "5. Diễn giải Trung gian & Điều tiết (APA 7)",
    stepEn: "5. Mediation & Moderation Reporting (APA 7)",
    stepZh: "5. 中介与调节效应 APA 7 规范写作",
    promptVi: `Dưới đây là bảng hệ số đường dẫn gốc từ SmartPLS/lavaan của tôi cho đề tài [TOPIC] (tôi sẽ dán số liệu thật).
Hãy giúp tôi viết đoạn trình bày kết quả chuẩn APA 7 cho: (1) Hiệu ứng trực tiếp, gián tiếp và phân loại trung gian (complementary / competitive / indirect-only theo Zhao et al., 2010); (2) Diễn giải tương tác điều tiết. TUYỆT ĐỐI giữ nguyên 100% con số tôi cung cấp, không suy diễn nhân quả vượt quá thiết kế cắt ngang.`,
    promptEn: `Below are my exact raw path outputs from SmartPLS/lavaan for [TOPIC]. Draft concise APA 7 results prose classifying mediation (complementary/competitive/indirect-only per Zhao et al., 2010) and moderation effects. Preserve 100% of my exact numbers verbatim and avoid overclaiming causality.`,
    promptZh: `以下是我从 SmartPLS/lavaan 导出的“[TOPIC]”原始路径结果。请撰写严谨的 APA 7 结果报告，依据 Zhao 等（2010）判定中介类型并解读调节交互效应。必须 100% 忠实于我提供的原始数字，严禁夸大因果推断。`,
  },
  {
    id: "sem-p6",
    stepVi: "6. Mẫu Khai báo AI (COPE / Elsevier)",
    stepEn: "6. COPE / Elsevier AI Disclosure",
    stepZh: "6. COPE / Elsevier 合规 AI 披露声明",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO NGHIÊN CỨU SEM — Đề tài: [TOPIC]
"Toàn bộ việc đặc tả mô hình lý thuyết, ước lượng tham số CB-SEM/PLS-SEM (trên [SmartPLS 4 / R seminr / lavaan phiên bản ...]) và kiểm định độ bền đều do nhóm tác giả thực hiện trực tiếp trên dữ liệu thực nghiệm gốc. Nhóm tác giả chỉ sử dụng [Tên mô hình AI, phiên bản, tháng/năm] ở mức hỗ trợ viết khung mã lệnh R tái lập và định dạng bảng kết quả; không dùng AI để chọn mô hình theo p-value (HARKing) hay sinh dữ liệu. Mọi hệ số, khoảng tin cậy và diễn giải học thuật đều được đối chiếu thủ công với bảng output gốc."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR SEM STUDIES — Topic: [TOPIC]
"All theoretical model specification, CB-SEM/PLS-SEM estimation ([SmartPLS 4 / R seminr / lavaan v...]), and robustness diagnostics were executed directly by the authors on primary empirical data. [Model Name, Version, Month/Year] was used strictly to scaffold reproducible R code and format publication tables; AI was never used for p-value-driven model modification (HARKing) or data generation. All reported coefficients, bootstrap CIs, and interpretations were manually verified against raw software outputs."`,
    promptZh: `SEM 研究人工智能使用披露声明模板 — 课题：[TOPIC]
“本研究全部理论模型设定、CB-SEM/PLS-SEM 参数估计（[SmartPLS 4 / R seminr / lavaan 版本号]）及稳健性检验均由作者基于原始实证数据直接完成。作者仅在可复现 R 脚本辅助编写与表格排版环节有限使用 [AI 模型名称、版本号、年月]，严禁利用 AI 进行 p 值导向的模型修改（HARKing）或数据生成。全部路径系数、Bootstrap 置信区间及学术解读均经人工逐项核对原始软件输出。”`,
  },
];
