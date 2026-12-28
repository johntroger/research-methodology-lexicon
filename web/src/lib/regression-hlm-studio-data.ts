/* ==========================================================================
 * 1. MODEL SELECTOR, ICC/DEFF CALCULATOR & MULTI-LANGUAGE SYNTAX SCAFFOLDER
 * ========================================================================== */

export type RegDvKind = "continuous" | "binary" | "count";

export interface HlmNestingInput {
  dvKind: RegDvKind;
  isClustered: boolean;
  icc: number; // 0 .. 0.60
  clustersJ: number; // level-2 units
  clusterSizeM: number; // avg level-1 per cluster
  hasCrossLevelInteraction: boolean;
}

export interface HlmNestingOutput {
  deff: number;
  totalN: number;
  effectiveN: number;
  recommendedModelVi: string;
  recommendedModelEn: string;
  recommendedModelZh: string;
  centeringRuleVi: string;
  centeringRuleEn: string;
  centeringRuleZh: string;
  seRuleVi: string;
  seRuleEn: string;
  seRuleZh: string;
}

export function evaluateRegHlmDesign(inp: HlmNestingInput): HlmNestingOutput {
  const J = Math.max(2, inp.clustersJ);
  const m = Math.max(2, inp.clusterSizeM);
  const icc = Math.max(0, Math.min(0.8, inp.icc));
  const totalN = J * m;
  const deff = inp.isClustered ? Number((1 + (m - 1) * icc).toFixed(2)) : 1;
  const effectiveN = Math.round(totalN / deff);
  const needsHlm = inp.isClustered && (icc >= 0.05 || deff >= 2.0 || inp.hasCrossLevelInteraction);

  const familyName =
    inp.dvKind === "binary"
      ? needsHlm
        ? "Multilevel Logistic (GLMM / glmer) + AME"
        : "Binary Logistic Regression + Average Marginal Effects (AME)"
      : inp.dvKind === "count"
        ? needsHlm
          ? "Multilevel Negative Binomial / Poisson GLMM + IRR"
          : "Negative Binomial / PPML Count Regression + IRR"
        : needsHlm
          ? "Hierarchical Linear Modeling (HLM / Random-Intercept & Slope)"
          : "OLS Regression with HC3 / Cluster-Robust SEs";

  const centeringRuleVi = !needsHlm
    ? "Chỉ cần chuẩn hóa Z-score (hoặc Mean-centering) cho biến tham gia tích tương tác X × W để diễn giải hiệu ứng chính dễ hiểu."
    : inp.hasCrossLevelInteraction
      ? "BẮT BUỘC dùng Group-Mean Centering (CWC) cho biến bậc 1 (X_ij − X̄_j) và Grand-Mean Centering cho biến bậc 2 (W_j − W̄) theo Enders & Tofighi (2007) để tách bạch hiệu ứng trong nhóm và giữa nhóm!"
      : "Dùng Group-Mean Centering nếu quan tâm hiệu ứng thuần bậc 1 (within-cluster); dùng Grand-Mean Centering nếu mục tiêu chính là kiểm soát biến bậc 1 để ước lượng biến bậc 2.";

  const centeringRuleEn = !needsHlm
    ? "Mean-center or standardize variables involved in X × W interaction terms for interpretable main effects."
    : inp.hasCrossLevelInteraction
      ? "MUST apply Group-Mean Centering (CWC) to Level-1 predictors and Grand-Mean Centering to Level-2 moderators (Enders & Tofighi, 2007) to prevent conflating within- and between-cluster slopes!"
      : "Use Group-Mean Centering when Level-1 slopes are focal; use Grand-Mean Centering when controlling Level-1 covariates to estimate Level-2 effects.";

  const centeringRuleZh = !needsHlm
    ? "仅对交互项 X × W 中的连续变量执行均值中心化或标准化即可。"
    : inp.hasCrossLevelInteraction
      ? "存在跨层交互时，必须按 Enders & Tofighi (2007) 对一层自变量执行组均值中心化（CWC），对二层调节变量执行总均值中心化！"
      : "聚焦一层纯组内效应时用组均值中心化；聚焦二层组间效应时用总均值中心化。";

  const seRuleVi =
    inp.isClustered && J < 30
      ? `Cảnh báo: Số cụm J = ${J} (< 30) — trong HLM dùng REML + Kenward-Roger/Satterthwaite df; nếu dùng OLS cần Wild Cluster Bootstrap.`
      : inp.isClustered
        ? `Số cụm J = ${J} (≥ 30) đạt chuẩn Q1 cho ước lượng HLM (REML) và Cluster-Robust SE.`
        : "Dùng sai số chuẩn vững HC3 (MacKinnon & White) làm mặc định để chống phương sai thay đổi.";

  const seRuleEn =
    inp.isClustered && J < 30
      ? `Warning: J = ${J} clusters (< 30)—use REML with Kenward-Roger/Satterthwaite df in HLM, or Wild Cluster Bootstrap in OLS.`
      : inp.isClustered
        ? `J = ${J} clusters (≥ 30) satisfies Q1 standards for REML HLM and cluster-robust inference.`
        : "Default to HC3 heteroskedasticity-consistent standard errors.";

  const seRuleZh =
    inp.isClustered && J < 30
      ? `预警：群组数 J = ${J}（< 30）——HLM 须采用 REML + Kenward-Roger 自由度校正，OLS 改用 Wild Cluster Bootstrap。`
      : inp.isClustered
        ? `群组数 J = ${J}（≥ 30）满足 Q1 级 HLM（REML）与聚类稳健标准误要求。`
        : "默认报告 HC3 异方差稳健标准误。";

  return {
    deff,
    totalN,
    effectiveN,
    recommendedModelVi: familyName,
    recommendedModelEn: familyName,
    recommendedModelZh: familyName,
    centeringRuleVi,
    centeringRuleEn,
    centeringRuleZh,
    seRuleVi,
    seRuleEn,
    seRuleZh,
  };
}

export function buildRegHlmSyntax(params: {
  dv: string;
  x1: string;
  wLevel2: string;
  clusterId: string;
  dvKind: RegDvKind;
  isClustered: boolean;
  lang: "r" | "stata" | "python";
}): string {
  const y = params.dv.trim().replace(/[^A-Za-z0-9_]/g, "") || "innovation";
  const x = params.x1.trim().replace(/[^A-Za-z0-9_]/g, "") || "ai_usage";
  const w = params.wLevel2.trim().replace(/[^A-Za-z0-9_]/g, "") || "team_climate";
  const g = params.clusterId.trim().replace(/[^A-Za-z0-9_]/g, "") || "firm_id";

  if (params.lang === "r") {
    if (params.isClustered && params.dvKind === "continuous") {
      return `# Reproducible Multilevel HLM with Group-Mean Centering & ICC (R)
library(lme4); library(lmerTest); library(performance); library(tidyverse); library(modelsummary)
df <- read_csv("multilevel_data.csv") |>
  group_by(${g}) |>
  mutate(${x}_cwc = ${x} - mean(${x}, na.rm = TRUE)) |>
  ungroup() |>
  mutate(${w}_gmc = ${w} - mean(${w}, na.rm = TRUE))

# 1. Null model & ICC(1)
m0 <- lmer(${y} ~ 1 + (1 | ${g}), data = df, REML = TRUE)
performance::icc(m0)

# 2. Random-slope cross-level interaction model
m2 <- lmer(${y} ~ ${x}_cwc * ${w}_gmc + controls + (1 + ${x}_cwc | ${g}), data = df, REML = TRUE)
performance::check_collinearity(m2)
modelsummary(list("Null" = m0, "Cross-Level HLM" = m2), stars = TRUE)`;
    }
    if (params.dvKind === "binary") {
      return `# Binary Logistic Regression with Average Marginal Effects (AME) in R
library(marginaleffects); library(modelsummary)
df <- read.csv("dataset.csv")
m_logit <- glm(${y} ~ ${x} * ${w} + controls, data = df, family = binomial(link = "logit"))
avg_slopes(m_logit, vcov = "HC3") # Q1 Standard: Average Marginal Effects (pp)
modelsummary(m_logit, vcov = "HC3", exponentiate = TRUE, stars = TRUE)`;
    }
    return `# OLS / Count Regression with HC3 Robust SE & Oster Sensitivity (R)
library(fixest); library(sensemakr); library(modelsummary)
df <- read.csv("dataset.csv")
m_ols <- feols(${y} ~ ${x} + ${w} + controls, vcov = "HC3", data = df)
etable(m_ols, se.below = TRUE)
# Omitted-variable sensitivity (Cinelli & Hazlett 2020)
m_lm <- lm(${y} ~ ${x} + ${w} + controls, data = df)
summary(sensemakr(model = m_lm, treatment = "${x}", benchmark_covariates = "${w}"))`;
  }

  if (params.lang === "stata") {
    if (params.isClustered && params.dvKind === "continuous") {
      return `* Multilevel HLM with Group-Mean Centering & ICC in Stata
import delimited "multilevel_data.csv", clear
bysort ${g}: egen ${x}_mean = mean(${x})
gen ${x}_cwc = ${x} - ${x}_mean
sum ${w}, meanonly
gen ${w}_gmc = ${w} - r(mean)

mixed ${y} || ${g}: , reml
estat icc
mixed ${y} c.${x}_cwc##c.${w}_gmc controls || ${g}: ${x}_cwc, cov(unstructured) reml dfmethod(satterthwaite)
margins, dydx(${x}_cwc) at(${w}_gmc = (-1 0 1))`;
    }
    if (params.dvKind === "binary") {
      return `* Binary Logit with Average Marginal Effects (AME) in Stata
import delimited "dataset.csv", clear
logit ${y} c.${x}##c.${w} controls, vce(robust)
margins, dydx(${x} ${w}) // Average Marginal Effects`;
    }
    return `* OLS with HC3 Robust SE, VIF & Oster (2019) Bounds in Stata
import delimited "dataset.csv", clear
regress ${y} ${x} ${w} controls, vce(hc3)
estat vif
psacalc delta ${x} // Oster (2019) coefficient stability`;
  }

  return `# Python (statsmodels) Regression / MixedLM with Robust SE
import pandas as pd, statsmodels.formula.api as smf

df = pd.read_csv("dataset.csv")
${
  params.isClustered && params.dvKind === "continuous"
    ? `hlm = smf.mixedlm("${y} ~ ${x} * ${w} + controls", df, groups=df["${g}"]).fit()\nprint(hlm.summary())`
    : params.dvKind === "binary"
      ? `logit = smf.logit("${y} ~ ${x} * ${w} + controls", data=df).fit()\nprint(logit.get_margeff(at="overall").summary())`
      : `ols = smf.ols("${y} ~ ${x} + ${w} + controls", data=df).fit(cov_type="HC3")\nprint(ols.summary())`
}`;
}

/* ==========================================================================
 * 2. LIVE REGRESSION & HLM DIAGNOSTICS AUDITOR
 * ========================================================================== */

export interface RegDiagInput {
  maxVif: number;
  bpPvalue: number;
  icc: number;
  clustersJ: number;
  osterDelta: number;
  logitEpv: number;
}

export const DEFAULT_REG_DIAG: RegDiagInput = {
  maxVif: 2.8,
  bpPvalue: 0.02,
  icc: 0.14,
  clustersJ: 42,
  osterDelta: 1.85,
  logitEpv: 18,
};

export interface RegAuditRow {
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

export function auditRegDiagnostics(d: RegDiagInput): RegAuditRow[] {
  return [
    {
      id: "vif",
      metric: "Max VIF",
      value: d.maxVif.toFixed(2),
      status: d.maxVif < 3.3 ? "pass" : d.maxVif < 5 ? "borderline" : "fail",
      benchmark: "< 3.3 (nghiêm ngặt) / < 5.0 (tối đa)",
      noteVi:
        d.maxVif < 3.3
          ? "Không có đa cộng tuyến đáng ngại."
          : d.maxVif < 5
            ? "Mức ranh giới — kiểm tra các biến kiểm soát tương quan cao."
            : "KHÔNG ĐẠT: Đa cộng tuyến nặng làm phồng sai số chuẩn và đảo dấu hệ số.",
      noteEn:
        d.maxVif < 3.3
          ? "No problematic multicollinearity."
          : d.maxVif < 5
            ? "Borderline—inspect correlated control variables."
            : "FAIL: Severe multicollinearity inflating SEs and destabilizing signs.",
      noteZh:
        d.maxVif < 3.3
          ? "无多重共线性风险。"
          : d.maxVif < 5
            ? "临界区间，建议核查高相关控制变量。"
            : "不达标：存在严重多重共线性，标准误膨胀。",
      dictSlug: "multicollinearity-vif",
    },
    {
      id: "bp",
      metric: "Breusch-Pagan p-value",
      value: d.bpPvalue.toFixed(3),
      status: d.bpPvalue >= 0.05 ? "pass" : "borderline",
      benchmark: "p ≥ 0.05 (nếu p < 0.05 BẮT BUỘC dùng HC3 / Cluster SE)",
      noteVi:
        d.bpPvalue >= 0.05
          ? "Phương sai phần dư đồng nhất; vẫn nên báo cáo thêm HC3 SE để phòng ngừa."
          : "Có phương sai thay đổi (p < 0.05): BẮT BUỘC thay OLS SE mặc định bằng HC3 hoặc Cluster-Robust SE.",
      noteEn:
        d.bpPvalue >= 0.05
          ? "Homoskedasticity not rejected; HC3 SE remains good Q1 practice."
          : "Heteroskedasticity detected (p < 0.05): MUST use HC3 or Cluster-Robust SEs.",
      noteZh:
        d.bpPvalue >= 0.05
          ? "未拒绝同方差假设；仍建议报告 HC3 稳健标准误。"
          : "存在异方差（p < 0.05）：必须改用 HC3 或聚类稳健标准误。",
      dictSlug: "cluster-robust-standard-errors",
    },
    {
      id: "icc",
      metric: "ICC(1) & Level-2 Clusters",
      value: `ICC = ${d.icc.toFixed(2)} · J = ${d.clustersJ}`,
      status:
        d.icc < 0.05
          ? "pass"
          : d.clustersJ >= 30
            ? "pass"
            : "borderline",
      benchmark: "ICC ≥ 0.05 → cần HLM với J ≥ 30 cụm bậc 2",
      noteVi:
        d.icc < 0.05
          ? "Tỷ trọng phương sai giữa cụm nhỏ (< 5%); OLS + Cluster SE là đủ."
          : d.clustersJ >= 30
            ? `ICC = ${d.icc.toFixed(2)} (≥ 0.05) và J = ${d.clustersJ} (≥ 30): Đạt chuẩn chạy HLM đa tầng.`
            : `ICC = ${d.icc.toFixed(2)} cao nhưng số cụm J = ${d.clustersJ} < 30: Bắt buộc dùng REML + Kenward-Roger df.`,
      noteEn:
        d.icc < 0.05
          ? "Low between-cluster variance (< 5%); OLS with cluster SE is adequate."
          : d.clustersJ >= 30
            ? `ICC = ${d.icc.toFixed(2)} with J = ${d.clustersJ} clusters meets Q1 HLM standards.`
            : `Substantial ICC but small J (${d.clustersJ} < 30): use REML + Kenward-Roger df.`,
      noteZh:
        d.icc < 0.05
          ? "组间方差占比较低（< 5%），常规 OLS + 聚类标准误即可。"
          : d.clustersJ >= 30
            ? `ICC = ${d.icc.toFixed(2)} 且群组数 J = ${d.clustersJ} ≥ 30，完全满足 Q1 多层次 HLM 标准。`
            : `ICC 较高但群组数 J = ${d.clustersJ} < 30，须采用 REML + Kenward-Roger 校正。`,
      dictSlug: "intraclass-correlation-coefficient-iccrel",
    },
    {
      id: "oster",
      metric: "Oster (2019) δ-Bound",
      value: `δ = ${d.osterDelta.toFixed(2)}`,
      status: Math.abs(d.osterDelta) >= 1 ? "pass" : "fail",
      benchmark: "|δ| ≥ 1.0 (biến ẩn phải mạnh hơn biến quan sát mới kéo β về 0)",
      noteVi:
        Math.abs(d.osterDelta) >= 1
          ? "Đạt chuẩn bền vững hệ số Oster (2019): biến bị bỏ sót khó có khả năng giải thích hết kết quả."
          : "CẢNH BÁO: |δ| < 1 cho thấy hệ số rất nhạy cảm với biến bị bỏ sót — cần tăng cường định danh (FE/IV/DID).",
      noteEn:
        Math.abs(d.osterDelta) >= 1
          ? "Passes Oster (2019) stability benchmark: unobservables would need to exceed observables to nullify β."
          : "WARNING: |δ| < 1 signals high vulnerability to omitted-variable bias—strengthen identification.",
      noteZh:
        Math.abs(d.osterDelta) >= 1
          ? "通过 Oster (2019) 系数稳定性基准：未观测混杂需强于已观测变量才会消除核心效应。"
          : "预警：|δ| < 1 提示系数对遗漏变量高度敏感，建议强化因果识别（FE/IV/DID）。",
      dictSlug: "omitted-variable-bias-test",
    },
    {
      id: "epv",
      metric: "Logit Events Per Variable (EPV)",
      value: `${d.logitEpv} events / predictor`,
      status: d.logitEpv >= 15 ? "pass" : d.logitEpv >= 10 ? "borderline" : "fail",
      benchmark: "≥ 10–20 sự kiện (nhóm thiểu số) mỗi biến giải thích",
      noteVi:
        d.logitEpv >= 15
          ? "Đủ sự kiện để ước lượng Logit MLE ổn định không bị chệch mẫu nhỏ."
          : d.logitEpv >= 10
            ? "Mức tối thiểu; hạn chế thêm quá nhiều biến giả/tương tác."
            : "KHÔNG ĐẠT: EPV < 10 dễ gây quasi-complete separation — dùng Firth Penalized Logit.",
      noteEn:
        d.logitEpv >= 15
          ? "Sufficient events per predictor for unbiased Logit MLE."
          : d.logitEpv >= 10
            ? "Minimum threshold; avoid adding sparse dummy interactions."
            : "FAIL: EPV < 10 risks separation bias—use Firth Penalized Logit.",
      noteZh:
        d.logitEpv >= 15
          ? "每变量事件数充足，Logit 最大似然估计稳健。"
          : d.logitEpv >= 10
            ? "处于最低边界，避免引入过多稀疏虚拟交互项。"
            : "不达标：EPV < 10 易引发完全分离偏误，请改用 Firth 惩罚 Logit。",
      dictSlug: "events-per-variable-epv",
    },
  ];
}

/* ==========================================================================
 * 3. BAD CONTROLS GUIDE (CINELLI, FORNEY & PEARL 2024) + AI GOVERNANCE
 * ========================================================================== */

export const BAD_CONTROLS_MATRIX = [
  {
    id: "bc-confounder",
    action: "include" as const,
    nameVi: "Biến nhiễu tiền xử lý (Pre-treatment Confounder: Z → X, Z → Y)",
    nameEn: "Pre-Treatment Confounder (Z → X, Z → Y)",
    nameZh: "干预前混杂变量（Z → X, Z → Y）",
    reasonVi: "BẮT BUỘC ĐƯA VÀO để đóng đường Backdoor và loại thiên lệch biến bị bỏ sót.",
    reasonEn: "MUST INCLUDE to close the backdoor path and eliminate omitted-variable bias.",
    reasonZh: "必须纳入回归以阻断后门路径、消除遗漏变量偏误。",
  },
  {
    id: "bc-precision",
    action: "include" as const,
    nameVi: "Biến dự báo kết quả thuần (Precision Covariate: Z → Y, không nối X)",
    nameEn: "Pure Outcome Predictor (Z → Y only)",
    nameZh: "纯因变量预测因子（仅 Z → Y）",
    reasonVi: "NÊN ĐƯA VÀO để giảm phương sai phần dư và tăng độ chính xác (giảm SE) của hệ số X.",
    reasonEn: "GOOD CONTROL: reduces residual variance and shrinks standard errors on X.",
    reasonZh: "优良控制变量：可显著降低残差方差并缩小核心系数的标准误。",
  },
  {
    id: "bc-mediator",
    action: "exclude" as const,
    nameVi: "Biến trung gian hậu can thiệp (Post-treatment Mediator: X → M → Y)",
    nameEn: "Post-Treatment Mediator (X → M → Y)",
    nameZh: "干预后中介变量（X → M → Y）",
    reasonVi: "LOẠI KHỎI MÔ HÌNH TỔNG: kiểm soát M sẽ chặn mất hiệu ứng nhân quả tổng của X (Overcontrol Bias).",
    reasonEn: "EXCLUDE for total effect: conditioning on M blocks X's causal pathway (Overcontrol Bias).",
    reasonZh: "估计总效应时必须剔除，否则引发过度控制偏误（Overcontrol Bias）。",
  },
  {
    id: "bc-collider",
    action: "exclude" as const,
    nameVi: "Biến hội tụ / Hậu quả chung (Collider: X → C ← Y)",
    nameEn: "Outcome Collider (X → C ← Y)",
    nameZh: "碰撞变量 / 共同结果（X → C ← Y）",
    reasonVi: "CẤM ĐƯA VÀO: kiểm soát C sẽ mở đường tương quan giả tạo và thậm chí đảo ngược dấu β.",
    reasonEn: "NEVER INCLUDE: conditioning on C opens a spurious backdoor path and can flip β's sign.",
    reasonZh: "严禁纳入：控制碰撞变量会打开虚假相关路径甚至反转系数符号。",
  },
  {
    id: "bc-mbias",
    action: "exclude" as const,
    nameVi: "Bẫy M-Bias (Collider tiền xử lý nối 2 biến ẩn U1 → Z ← U2)",
    nameEn: "M-Bias Pre-Treatment Collider (X ← U1 → Z ← U2 → Y)",
    nameZh: "M-偏误事前碰撞变量（X ← U1 → Z ← U2 → Y）",
    reasonVi: "KHÔNG ĐƯA VÀO dù Z xảy ra trước X, vì kiểm soát Z sẽ mở đường backdoor đi qua U1 và U2.",
    reasonEn: "EXCLUDE despite being pre-treatment—controlling for Z opens the backdoor through U1 and U2.",
    reasonZh: "即使 Z 发生在 X 之前也不可控制，否则会经由未观测变量 U1 与 U2 打开后门。",
  },
];

export const REG_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Viết script `fixest`/`lme4`/`marginaleffects`, xuất bảng `modelsummary`/`esttab` & biểu đồ tương tác",
    taskEn: "Scripting `fixest`/`lme4`/`marginaleffects`, `modelsummary`/`esttab` tables & margin plots",
    taskZh: "编写 fixest / lme4 / marginaleffects 脚本、自动生成出版级表格与边际效应图",
    ruleVi: "Khuyến khích tối đa — đảm bảo 100% tái lập, không sai sót khi chép tay hệ số và dấu sao.",
    ruleEn: "Strongly encouraged—guarantees full reproducibility and zero manual transcription errors.",
    ruleZh: "强烈推荐——保障可复现性并彻底消除手工抄表误差。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Dùng Double-Selection LASSO hoặc SHAP/Random Forest để khám phá phi tuyến & chọn tập kiểm soát cao chiều",
    taskEn: "Using Double-Selection LASSO or SHAP/Random Forest for exploratory nonlinearity diagnostics",
    taskZh: "使用 Double-Selection LASSO 或 SHAP 探索非线性与高维控制变量筛选",
    ruleVi: "Hợp lệ khi tách rõ bước chẩn đoán khám phá và KHÔNG đưa Bad Controls vào tập ứng viên LASSO.",
    ruleEn: "Valid when separating exploratory checks from confirmatory inference and excluding bad controls from LASSO pools.",
    ruleZh: "须严格区分探索诊断与假设检验，并提前从 LASSO 候选池中排除坏控制变量。",
  },
  {
    zone: "red" as const,
    taskVi: "Dùng AI chạy Stepwise Regression hoặc thử hàng chục tổ hợp kiểm soát để 'săn' p < 0.05 (p-hacking)",
    taskEn: "Automated stepwise selection or AI-assisted specification searching to chase p < 0.05",
    taskZh: "用 AI 运行逐步回归或穷举控制变量组合以“猎取” p < 0.05（p-hacking）",
    ruleVi: "CẤM TUYỆT ĐỐI — làm vô hiệu hóa hoàn toàn p-value và sai số chuẩn; phải thay bằng Specification Curve minh bạch.",
    ruleEn: "STRICTLY PROHIBITED—invalidates standard errors and p-values; report a transparent Specification Curve instead.",
    ruleZh: "严禁使用——会彻底破坏 p 值与标准误有效性，应改报透明的设定曲线（Specification Curve）。",
  },
];

/* ==========================================================================
 * 4. 6-STAGE AI PROMPT KIT FOR REGRESSION & HLM
 * ========================================================================== */

export const REG_AI_PROMPT_KIT = [
  {
    id: "reg-p1",
    stepVi: "1. Kiểm toán Bad Controls (Causal DAG)",
    stepEn: "1. Bad Controls Audit (Causal DAG)",
    stepZh: "1. 坏控制变量审计（Causal DAG）",
    promptVi: `Bạn là chuyên gia kinh tế lượng theo khung Cinelli, Forney & Pearl (2024). Đề tài: [TOPIC].
Với danh sách biến kiểm soát dự kiến tôi cung cấp bên dưới, hãy phân loại từng biến thành: (1) Good Control (Confounder/Precision), (2) Bad Control — Mediator (hậu can thiệp), hoặc (3) Bad Control — Collider, và giải thích ngắn gọn lý do. KHÔNG bịa trích dẫn.`,
    promptEn: `Act as an econometrician applying Cinelli, Forney, and Pearl (2024). Topic: [TOPIC].
Classify each candidate covariate I list into (1) Good Control (Confounder/Precision), (2) Bad Control — Post-treatment Mediator, or (3) Bad Control — Collider, with a brief causal rationale. Do not fabricate citations.`,
    promptZh: `请以遵循 Cinelli, Forney & Pearl (2024) 框架的计量经济学家身份，针对课题“[TOPIC]”将我提供的候选控制变量逐一归类为：（1）优良控制变量；（2）干预后中介（坏控制）；（3）碰撞变量（坏控制），并给出简明因果理由。`,
  },
  {
    id: "reg-p2",
    stepVi: "2. Script HLM Đa tầng (ICC, Centering, Cross-Level)",
    stepEn: "2. Multilevel HLM Script (ICC, Centering)",
    stepZh: "2. 多层次 HLM 脚本（ICC 与中心化）",
    promptVi: `Viết script R hoàn chỉnh (dùng lme4, lmerTest, performance, modelsummary) cho mô hình HLM 2 tầng về đề tài [TOPIC]: (1) Ước lượng Null Model tính ICC(1) và DEFF; (2) Áp dụng Group-Mean Centering cho biến bậc 1 và Grand-Mean Centering cho biến bậc 2; (3) Kiểm định tương tác xuyên tầng (Cross-level interaction) với độ dốc ngẫu nhiên và xuất bảng so sánh Model 0 → Model 3.`,
    promptEn: `Write a complete R script (lme4, lmerTest, performance, modelsummary) for a 2-level HLM on [TOPIC]: (1) Null model with ICC(1) and DEFF; (2) Group-Mean Centering for Level-1 and Grand-Mean Centering for Level-2 predictors; (3) random-slope cross-level interaction and Model 0 → 3 comparison table.`,
    promptZh: `请针对课题“[TOPIC]”编写完整两层 HLM 的 R 脚本（lme4、lmerTest、performance、modelsummary）：（1）零模型与 ICC(1)/DEFF；（2）一层组均值中心化与二层总均值中心化；（3）含随机斜率的跨层交互检验及多列对比表。`,
  },
  {
    id: "reg-p3",
    stepVi: "3. Logit / Count + Average Marginal Effects (AME)",
    stepEn: "3. Logit / Count + Marginal Effects (AME)",
    stepZh: "3. Logit / 计数回归与平均边际效应 (AME)",
    promptVi: `Viết mã R (marginaleffects) và Stata (margins) cho mô hình hồi quy phi tuyến (Logit / Negative Binomial) về đề tài [TOPIC], xuất song song hệ số gốc/OR/IRR và Average Marginal Effects (AME kèm 95% CI), kèm biểu đồ xác suất dự báo cho tích tương tác X × W (tránh diễn giải sai log-odds tương tác).`,
    promptEn: `Write paired R (marginaleffects) and Stata (margins) code for a nonlinear Logit/Count model on [TOPIC], outputting raw coefficients/OR/IRR alongside Average Marginal Effects (AME with 95% CIs) and predicted-probability interaction plots.`,
    promptZh: `请针对课题“[TOPIC]”编写 R（marginaleffects）与 Stata（margins）代码，同步输出非线性模型原始系数/OR/IRR 与平均边际效应（AME 及 95% CI），并绘制交互项预测概率图。`,
  },
  {
    id: "reg-p4",
    stepVi: "4. Kiểm tra Phi tuyến bằng SHAP & GAM",
    stepEn: "4. Exploratory Nonlinearity (SHAP & GAM)",
    stepZh: "4. SHAP 与 GAM 非线性探索诊断",
    promptVi: `Viết script Python (scikit-learn + shap) hoặc R (mgcv GAM) chạy chẩn đoán khám phá độ phi tuyến của biến chính X lên Y cho đề tài [TOPIC] để kiểm tra xem giả định tuyến tính trong OLS có bị vi phạm (hiệu ứng chữ U / ngưỡng bão hòa) hay không.`,
    promptEn: `Write a Python (scikit-learn + shap) or R (mgcv GAM) exploratory diagnostic script for [TOPIC] to check whether the linear OLS functional form misses U-shaped or threshold nonlinearities.`,
    promptZh: `请编写 Python（scikit-learn + shap）或 R（mgcv GAM）探索性诊断脚本，检验课题“[TOPIC]”中核心自变量 X 对 Y 是否存在被 OLS 线性假设忽略的 U 型或阈值非线性效应。`,
  },
  {
    id: "reg-p5",
    stepVi: "5. Bộ Độ bền: Oster Bounds & Specification Curve",
    stepEn: "5. Robustness: Oster Bounds & Spec Curve",
    stepZh: "5. 稳健性套件：Oster 边界与设定曲线",
    promptVi: `Viết mã R (` + "`sensemakr`" + ` + ` + "`fixest`" + `) hoặc Stata (` + "`psacalc`" + `) thực hiện: (1) Kiểm định độ ổn định hệ số biến bị bỏ sót Oster (2019) / Cinelli-Hazlett RV_q cho đề tài [TOPIC]; (2) Chạy Specification Curve qua 8 tổ hợp biến kiểm soát & cách cluster sai số chuẩn khác nhau để chứng minh kết quả không phải cherry-picking.`,
    promptEn: `Write R (sensemakr + fixest) or Stata (psacalc) code for [TOPIC] running: (1) Oster (2019) / Cinelli-Hazlett omitted-variable sensitivity bounds; and (2) an 8-specification robustness curve across valid control sets and SE clustering levels.`,
    promptZh: `请编写 R（sensemakr + fixest）或 Stata（psacalc）代码，针对课题“[TOPIC]”执行：（1）Oster (2019) / Cinelli-Hazlett 遗漏变量敏感性边界；（2）跨 8 种合理控制变量与聚类设定的设定曲线稳健性检验。`,
  },
  {
    id: "reg-p6",
    stepVi: "6. Mẫu Khai báo AI (COPE / Elsevier)",
    stepEn: "6. COPE / Elsevier AI Disclosure",
    stepZh: "6. COPE / Elsevier 合规 AI 披露声明",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO NGHIÊN CỨU HỒI QUY / HLM — Đề tài: [TOPIC]
"Toàn bộ việc lựa chọn mô hình, đặc tả biến kiểm soát dựa trên lý thuyết, ước lượng tham số (trên [R fixest/lme4 / Stata phiên bản ...]) và kiểm định độ bền đều do nhóm tác giả thực hiện trực tiếp. Nhóm tác giả chỉ sử dụng [Tên mô hình AI, phiên bản, tháng/năm] để hỗ trợ viết mã nguồn tái lập cho kiểm định giả định và xuất bảng tự động (modelsummary/esttab); không sử dụng AI để chạy stepwise selection hay săn tìm mô hình theo p-value. Mọi con số và diễn giải đều được kiểm chứng từ output gốc."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR REGRESSION / HLM STUDIES — Topic: [TOPIC]
"All theoretical model specification, covariate selection, regression/HLM estimation ([R fixest/lme4 / Stata v...]), and robustness diagnostics were performed directly by the authors. [Model Name, Version, Month/Year] was used solely to scaffold reproducible diagnostic scripts and automated table formatting (modelsummary/esttab); AI was never used for stepwise p-hacking or data fabrication. All estimates and interpretations were manually verified against raw software outputs."`,
    promptZh: `回归与多层次模型研究人工智能披露声明模板 — 课题：[TOPIC]
“本研究全部理论设定、控制变量遴选、回归/HLM 参数估计（[R fixest/lme4 或 Stata 版本]）及稳健性检验均由作者直接完成。作者仅在可复现诊断脚本编写与自动制表（modelsummary/esttab）环节有限使用 [AI 模型名称、版本号、年月]，严禁利用 AI 进行逐步回归筛选或 p 值导向的模型搜寻。全部统计结果均经人工逐项核对原始输出。”`,
  },
];
