import type { SampleDesignId } from "@/lib/sample-size-engine";

export interface MethodCodeAndQ1Pack {
  codeR: string;
  codePython: string;
  codeStata: string;
  tableTemplateTitleVi: string;
  tableTemplateTitleEn: string;
  tableTemplateTitleZh: string;
  tableTemplateMarkdown: string;
  robustnessSuiteVi: string[];
  robustnessSuiteEn: string[];
  robustnessSuiteZh: string[];
  sampleDesignId?: SampleDesignId;
  dagPresetId?: string;
  simulationStageSlug?: string;
  radarScores: {
    causal: number;
    predictive: number;
    sampleEfficiency: number;
    aiLeverage: number;
  };
  hybridPairVi: string;
  hybridPairEn: string;
  hybridPairZh: string;
}

const DEFAULT_PACK: MethodCodeAndQ1Pack = {
  codeR: `# Reproducible R Starter Workflow
library(tidyverse)
df <- read_csv("dataset.csv")
summary(df)`,
  codePython: `# Reproducible Python Starter Workflow
import pandas as pd
df = pd.read_csv("dataset.csv")
print(df.describe().T)`,
  codeStata: `* Reproducible Stata Starter Workflow
import delimited "dataset.csv", clear
summarize`,
  tableTemplateTitleVi: "Mẫu Bảng 1: Thống kê mô tả & Độ tin cậy (Chuẩn APA 7)",
  tableTemplateTitleEn: "Table 1 Template: Descriptive Statistics & Reliability (APA 7)",
  tableTemplateTitleZh: "表 1 模板：描述性统计与信度汇总（APA 7 标准）",
  tableTemplateMarkdown: `| Variable | M | SD | Skew | Kurtosis | α / CR | 1 | 2 | 3 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. Construct X | 3.84 | 0.72 | -0.31 | 0.14 | 0.86 | — | | |
| 2. Mediator M | 3.65 | 0.79 | -0.22 | -0.08 | 0.88 | .48** | — | |
| 3. Outcome Y | 3.91 | 0.68 | -0.45 | 0.29 | 0.89 | .52** | .57** | — |`,
  robustnessSuiteVi: [
    "Kiểm định độ bền bằng cách thay đổi đặc tả mô hình hoặc mẫu con (subsample stability).",
    "Kiểm tra ngoại lai và so sánh kết quả trước/sau khi winsorize hoặc loại outlier.",
    "Báo cáo phân tích độ nhạy và lưu trữ mã nguồn tái lập trên OSF/GitHub.",
  ],
  robustnessSuiteEn: [
    "Verify stability across alternative model specifications and subsamples.",
    "Audit outliers and compare estimates before and after winsorizing/trimming.",
    "Archive reproducible scripts and sensitivity outputs on OSF/GitHub.",
  ],
  robustnessSuiteZh: [
    "通过替代模型设定与子样本检验验证核心结论的稳健性。",
    "排查极端异常值并对比缩尾（Winsorize）前后的估计差异。",
    "将可复现脚本与敏感性检验结果归档至 OSF / GitHub。",
  ],
  radarScores: { causal: 55, predictive: 65, sampleEfficiency: 65, aiLeverage: 70 },
  hybridPairVi: "Kết hợp với Phỏng vấn sâu định tính để giải thích cơ chế đằng sau hệ số.",
  hybridPairEn: "Pair with qualitative follow-up interviews to explain underlying mechanisms.",
  hybridPairZh: "建议与深度访谈结合，深入阐释统计系数背后的行为机制。",
};

export const METHOD_CODE_PACKS: Record<string, Partial<MethodCodeAndQ1Pack>> = {
  "survey-research": {
    codeR: `# Survey Cleaning, Reliability & Harman's CMB Check
library(tidyverse); library(psych)
df <- read_csv("survey_data.csv")
# 1. Flag straight-lining across Likert items
items <- df |> select(starts_with("X_"), starts_with("Y_"))
df$row_sd <- apply(items, 1, sd, na.rm = TRUE)
clean_df <- df |> filter(row_sd > 0.15)
# 2. Reliability & Harman single-factor check
psych::alpha(clean_df |> select(starts_with("X_")))
fa_cmb <- psych::fa(items, nfactors = 1, rotate = "none")
fa_cmb$Vaccounted`,
    codePython: `# Survey Anomaly / Bot Screening & Reliability
import pandas as pd, numpy as np
from sklearn.ensemble import IsolationForest

df = pd.read_csv("survey_data.csv")
likert_cols = [c for c in df.columns if c.startswith(("X_", "Y_"))]
df["row_sd"] = df[likert_cols].std(axis=1)
clean = df[df["row_sd"] > 0.15].copy()
iso = IsolationForest(contamination=0.05, random_state=42)
clean["anomaly_flag"] = iso.fit_predict(clean[likert_cols].fillna(clean[likert_cols].median()))
print("Retained valid responses:", (clean["anomaly_flag"] == 1).sum())`,
    codeStata: `* Survey Screening & Reliability in Stata
import delimited "survey_data.csv", clear
egen row_sd = rowsd(x_1-y_5)
drop if row_sd < 0.15
alpha x_1 x_2 x_3 x_4, item
factor x_1-y_5, pcf factors(1) // Harman's 1-factor check`,
    sampleDesignId: "survey-proportion",
    simulationStageSlug: "scale-qualitative",
    robustnessSuiteVi: [
      "Kiểm định Non-response bias: so sánh t-test giữa 25% phiếu trả lời sớm và 25% phiếu trả lời muộn.",
      "Kiểm định Common Method Bias (CMB): Marker Variable technique (Lindell & Whitney) hoặc Full Collinearity VIF < 3.3.",
      "Kiểm tra độ nhạy khi giữ lại vs. loại bỏ các phiếu trả lời nhanh (speeders) và straight-liners.",
    ],
    robustnessSuiteEn: [
      "Non-response bias check: independent t-test comparing early vs. late response waves.",
      "Common Method Bias (CMB): marker variable technique or Kock's full collinearity VIF < 3.3.",
      "Sensitivity check comparing estimates with and without speeders/straight-liners.",
    ],
    robustnessSuiteZh: [
      "无回应偏差检验：对比早期与晚期回收样本的均值差异（独立样本 t 检验）。",
      "共同方法偏差 (CMB) 检验：采用标记变量法或全共线性 VIF < 3.3 诊断。",
      "敏感性检验：对比剔除敷衍作答与极速作答样本前后的核心估计结果。",
    ],
    radarScores: { causal: 40, predictive: 65, sampleEfficiency: 60, aiLeverage: 75 },
    hybridPairVi: "Kết hợp Survey với Thí nghiệm kịch bản (RCT) để khóa chặt quan hệ nhân quả.",
    hybridPairEn: "Pair survey findings with an embedded vignette RCT to establish causality.",
    hybridPairZh: "将问卷调查与情境随机实验 (RCT) 结合，补足因果识别证据。",
  },
  "cb-sem-pls-sem": {
    codeR: `# Reproducible PLS-SEM in R (SEMinR) + HTMT & PLSpredict
library(seminr)
df <- read.csv("survey_sem.csv")
mm <- constructs(
  composite("Trust", multi_items("TR", 1:4)),
  composite("Value", multi_items("PV", 1:4)),
  composite("Loyalty", multi_items("LO", 1:4))
)
sm <- relationships(
  paths(from = c("Trust", "Value"), to = "Loyalty")
)
pls_model <- estimate_pls(data = df, measurement_model = mm, structural_model = sm)
boot_pls <- bootstrap_model(pls_model, nboot = 10000, cores = 4)
summary(pls_model)$validity$htmt
summary(boot_pls)$bootstrapped_paths
predict_pls(pls_model, technique = predict_DA, noFolds = 10)`,
    codePython: `# CB-SEM / CFA Starter in Python (semopy)
import pandas as pd
from semopy import Model, calc_stats

df = pd.read_csv("survey_sem.csv")
desc = """
Trust =~ TR1 + TR2 + TR3 + TR4
Value =~ PV1 + PV2 + PV3 + PV4
Loyalty =~ LO1 + LO2 + LO3 + LO4
Loyalty ~ Trust + Value
"""
mod = Model(desc)
mod.fit(df)
print(mod.inspect())
print(calc_stats(mod).T)`,
    codeStata: `* CB-SEM / CFA in Stata
import delimited "survey_sem.csv", clear
sem (Trust -> tr1 tr2 tr3 tr4) (Value -> pv1 pv2 pv3 pv4) ///
    (Loyalty -> lo1 lo2 lo3 lo4) (Trust Value -> Loyalty), method(mlmv)
estat gof, stats(all)`,
    tableTemplateTitleVi: "Mẫu Bảng SEM: Độ tin cậy, AVE & Ma trận HTMT",
    tableTemplateTitleEn: "SEM Table Template: Reliability, AVE & HTMT Matrix",
    tableTemplateTitleZh: "SEM 表格模板：信度、AVE 与 HTMT 判别效度矩阵",
    tableTemplateMarkdown: `| Construct | Loadings | Cronbach's α | CR (ρ_c) | AVE | HTMT vs. M | HTMT vs. Y |
|---|---:|---:|---:|---:|---:|---:|
| X (Trust) | 0.76–0.88 | 0.85 | 0.90 | 0.69 | 0.62 [0.51, 0.72] | 0.58 [0.47, 0.68] |
| M (Value) | 0.74–0.85 | 0.83 | 0.89 | 0.66 | — | 0.69 [0.59, 0.78] |
| Y (Loyalty) | 0.79–0.90 | 0.88 | 0.92 | 0.74 | — | — |`,
    sampleDesignId: "pls-sem",
    simulationStageSlug: "theory-model",
    robustnessSuiteVi: [
      "Kiểm định nội sinh (Endogeneity): Gaussian Copula (Park & Gupta, 2012) trên từng đường dẫn chính.",
      "Kiểm định bất đồng nhất ẩn (Unobserved Heterogeneity): FIMIX-PLS (K = 1..4) và MICOM nếu chạy MGA.",
      "Kiểm định quan hệ phi tuyến (Quadratic effect) & Dự báo out-of-sample (PLSpredict / CVPAT).",
    ],
    robustnessSuiteEn: [
      "Endogeneity audit: Gaussian Copula (Park & Gupta, 2012) on key structural paths.",
      "Unobserved heterogeneity: FIMIX-PLS (K = 1..4) and MICOM invariance prior to MGA.",
      "Nonlinear quadratic checks and out-of-sample prediction (PLSpredict / CVPAT).",
    ],
    robustnessSuiteZh: [
      "内生性检验：对核心结构路径执行高斯 Copula 检验（Park & Gupta, 2012）。",
      "未观测异质性诊断：运行 FIMIX-PLS（K = 1..4），多群组分析前须通过 MICOM 不变性检验。",
      "非线性二次项检验与样本外预测能力评估（PLSpredict / CVPAT）。",
    ],
    radarScores: { causal: 55, predictive: 88, sampleEfficiency: 82, aiLeverage: 72 },
    hybridPairVi: "Cặp bài trùng chuẩn Q1: **PLS-SEM + NCA** (điều kiện cần) hoặc **PLS-SEM + fsQCA** (tổ hợp bất đối xứng).",
    hybridPairEn: "Common pairing in Q1 papers: **PLS-SEM + NCA** (necessary conditions) or **PLS-SEM + fsQCA** (asymmetric recipes).",
    hybridPairZh: "Q1 顶刊常用组合：**PLS-SEM + NCA**（必要条件）或 **PLS-SEM + fsQCA**（非对称组态）。",
  },
  "multivariate-multilevel-regression": {
    codeR: `# Multilevel Regression (HLM) with ICC & Cluster-Robust SE
library(lme4); library(lmerTest); library(performance); library(fixest)
df <- read.csv("multilevel_data.csv")
m0 <- lmer(Y ~ 1 + (1 | firm_id), data = df)
performance::icc(m0) # Report ICC(1)
m1 <- lmer(Y ~ X1 + X2 + Z_level2 + (1 + X1 | firm_id), data = df)
summary(m1); performance::check_collinearity(m1)`,
    codePython: `# OLS with Cluster-Robust SE & MixedLM in Python
import pandas as pd
import statsmodels.formula.api as smf

df = pd.read_csv("multilevel_data.csv")
ols = smf.ols("Y ~ X1 + X2 + Z_level2", data=df).fit(
    cov_type="cluster", cov_kwds={"groups": df["firm_id"]}
)
print(ols.summary())
hlm = smf.mixedlm("Y ~ X1 + X2 + Z_level2", df, groups=df["firm_id"]).fit()
print(hlm.summary())`,
    codeStata: `* Multilevel Mixed-Effects Regression in Stata
import delimited "multilevel_data.csv", clear
mixed y || firm_id:
estat icc
mixed y x1 x2 z_level2 || firm_id: x1, cov(unstructured) vce(robust)`,
    sampleDesignId: "regression-hlm",
    dagPresetId: "confounder",
    robustnessSuiteVi: [
      "Kiểm tra đa cộng tuyến (VIF < 5), phương sai thay đổi (Breusch-Pagan) và báo cáo Clustered Robust SE.",
      "Kiểm tra Specification Curve / Oster (2019) coefficient stability khi thêm từng nhóm biến kiểm soát.",
      "Với HLM: so sánh Group-mean centering vs. Grand-mean centering và kiểm định độ dốc ngẫu nhiên (random slopes).",
    ],
    robustnessSuiteEn: [
      "Audit VIF (< 5), heteroskedasticity (Breusch-Pagan), and cluster-robust standard errors.",
      "Run specification curve or Oster (2019) coefficient stability across control sets.",
      "In HLM, verify group-mean vs. grand-mean centering and random-slope likelihood ratio tests.",
    ],
    robustnessSuiteZh: [
      "检验多重共线性（VIF < 5）、异方差（Breusch-Pagan）并报告聚类稳健标准误。",
      "执行设定曲线分析或 Oster (2019) 系数稳定性检验。",
      "在 HLM 中核对组均值中心化（Group-mean centering）与随机斜率似然比检验。",
    ],
    radarScores: { causal: 58, predictive: 78, sampleEfficiency: 75, aiLeverage: 70 },
    hybridPairVi: "Kết hợp với **Causal DAG** để loại bỏ Bad Controls (Mediator/Collider) trước khi chạy hồi quy.",
    hybridPairEn: "Pair with a **Causal DAG** to screen out bad controls (mediators/colliders) before estimation.",
    hybridPairZh: "回归前务必结合 **Causal DAG** 排查坏控制变量（中介/碰撞变量）。",
  },
  "scale-development-psychometrics": {
    codeR: `# EFA (Sample 1) -> CFA & Invariance (Sample 2) in R
library(psych); library(lavaan)
s1 <- read.csv("sample1_efa.csv"); s2 <- read.csv("sample2_cfa.csv")
KMO(s1); cortest.bartlett(cor(s1), n = nrow(s1))
fa.parallel(s1, fa = "fa")
efa <- fa(s1, nfactors = 3, rotate = "oblimin", fm = "ml")
cfa_model <- 'F1 =~ i1+i2+i3+i4; F2 =~ i5+i6+i7+i8'
fit <- cfa(cfa_model, data = s2, estimator = "MLR")
fitMeasures(fit, c("cfi.robust", "tli.robust", "rmsea.robust", "srmr"))`,
    codePython: `# KMO, Bartlett & Factor Analysis in Python
import pandas as pd
from factor_analyzer import FactorAnalyzer
from factor_analyzer.factor_analyzer import calculate_kmo, calculate_bartlett_sphericity

df = pd.read_csv("sample1_efa.csv")
chi2, p = calculate_bartlett_sphericity(df)
_, kmo_model = calculate_kmo(df)
print(f"KMO = {kmo_model:.3f}, Bartlett p = {p:.4f}")
fa = FactorAnalyzer(n_factors=3, rotation="promax", method="ml").fit(df)
print(pd.DataFrame(fa.loadings_, index=df.columns))`,
    codeStata: `* EFA & CFA Scale Validation in Stata
import delimited "sample1_efa.csv", clear
factortest i1-i8
factor i1-i8, ml factors(3)
rotate, oblimin`,
    sampleDesignId: "cb-sem",
    simulationStageSlug: "scale-qualitative",
    robustnessSuiteVi: [
      "Tách hoàn toàn mẫu EFA (Sample 1) và CFA (Sample 2); bổ sung kiểm định Nomological & Criterion Validity (Sample 3).",
      "Kiểm định bất biến đo lường đa nhóm (Configural → Metric → Scalar Invariance: ΔCFI ≤ 0.010, ΔRMSEA ≤ 0.015).",
      "Báo cáo McDonald's ω bên cạnh Cronbach's α và kiểm tra hiệu ứng trần/sàn (floor/ceiling effects).",
    ],
    robustnessSuiteEn: [
      "Strictly separate EFA (Sample 1), CFA (Sample 2), and nomological/criterion validity (Sample 3).",
      "Test multigroup measurement invariance (Configural → Metric → Scalar: ΔCFI ≤ 0.010, ΔRMSEA ≤ 0.015).",
      "Report McDonald's ω alongside Cronbach's α and verify absence of floor/ceiling effects.",
    ],
    robustnessSuiteZh: [
      "严格拆分独立样本执行 EFA（样本 1）、CFA（样本 2）与效标/法理效度验证（样本 3）。",
      "检验跨群组测量不变性（形态 → 度量 → 标量不变性：ΔCFI ≤ 0.010，ΔRMSEA ≤ 0.015）。",
      "同步报告 McDonald's ω 与 Cronbach's α，排查天花板/地板效应。",
    ],
    radarScores: { causal: 35, predictive: 70, sampleEfficiency: 55, aiLeverage: 78 },
    hybridPairVi: "Kết hợp với **NLP Embeddings** để kiểm tra trước trùng lặp ngữ nghĩa (Jangle Fallacy) trước khi phát phiếu.",
    hybridPairEn: "Pair with **NLP Embeddings** to screen semantic overlap (jangle fallacy) before fielding.",
    hybridPairZh: "发放量表前结合 **NLP 语义嵌入** 预筛构念语义重叠（Jangle 谬误）。",
  },
  "panel-time-series": {
    codeR: `# Two-Way Fixed Effects & Panel Diagnostics in R (fixest)
library(fixest); library(DescTools)
df <- read.csv("panel_firms.csv")
df$roa_w <- Winsorize(df$roa, probs = c(0.01, 0.99), na.rm = TRUE)
m_fe <- feols(roa_w ~ esg_score + size + lev | firm_id + year,
              cluster = ~firm_id, data = df)
etable(m_fe, se.below = TRUE)`,
    codePython: `# Panel Fixed Effects in Python (linearmodels)
import pandas as pd
from linearmodels.panel import PanelOLS

df = pd.read_csv("panel_firms.csv").set_index(["firm_id", "year"])
mod = PanelOLS.from_formula("roa ~ esg_score + size + lev + EntityEffects + TimeEffects", data=df)
res = mod.fit(cov_type="clustered", cluster_entity=True)
print(res.summary)`,
    codeStata: `* Two-Way FE & System GMM in Stata
import delimited "panel_firms.csv", clear
xtset firm_id year
reghdfe roa esg_score size lev, absorb(firm_id year) vce(cluster firm_id)
* Dynamic Panel System GMM:
xtabond2 roa L.roa esg_score size lev i.year, gmm(L.roa esg_score, lag(2 3) collapse) iv(size lev i.year) twostep robust`,
    sampleDesignId: "did-panel",
    dagPresetId: "confounder",
    robustnessSuiteVi: [
      "Kiểm định Hausman (FE vs. RE), Pesaran CD (phụ thuộc chéo) và Wooldridge (tự tương quan bậc 1).",
      "Với System GMM: bắt buộc báo cáo AR(1) p < 0.05, AR(2) p > 0.05, Hansen J p ∈ [0.10, 0.90] và dùng `collapse` tránh quá nhiều công cụ.",
      "Kiểm tra độ bền bằng trễ biến giải thích (L.X), thay thước đo biến phụ thuộc và cluster 2 chiều (firm + year).",
    ],
    robustnessSuiteEn: [
      "Run Hausman (FE vs. RE), Pesaran CD (cross-sectional dependence), and Wooldridge serial correlation tests.",
      "In System GMM, verify AR(1) p < 0.05, AR(2) p > 0.05, Hansen J p ∈ [0.10, 0.90], and collapse instrument matrices.",
      "Check lagged regressors, alternative outcome proxies, and two-way clustered SEs (firm + year).",
    ],
    robustnessSuiteZh: [
      "报告 Hausman（FE vs RE）、Pesaran CD（截面相关）与 Wooldridge 序列相关检验。",
      "System GMM 须同时满足 AR(1) p < 0.05、AR(2) p > 0.05、Hansen J p ∈ [0.10, 0.90] 并折叠工具变量矩阵。",
      "通过核心解释变量滞后一期、替换被解释变量指标与双向聚类标准误检验稳健性。",
    ],
    radarScores: { causal: 72, predictive: 76, sampleEfficiency: 70, aiLeverage: 68 },
    hybridPairVi: "Kết hợp với **Staggered DID** hoặc **IV/2SLS** khi có cú sốc chính sách ngoại sinh trong giai đoạn quan sát.",
    hybridPairEn: "Upgrade to **Staggered DID** or **IV/2SLS** whenever an exogenous policy shock occurs in the panel.",
    hybridPairZh: "若面板期内存在外生政策冲击，建议升级为 **交错 DID** 或 **IV/2SLS** 强化因果识别。",
  },
  "randomized-controlled-trials": {
    codeR: `# RCT Balance Check, ATE (Lin 2013) & Causal Forest CATE
library(estimatr); library(grf)
df <- read.csv("rct_experiment.csv")
# 1. Covariate-adjusted ATE (Lin estimator, HC2 robust SE)
ate <- lm_lin(outcome ~ treatment, covariates = ~ age + income + prior_y, data = df)
summary(ate)
# 2. Honest Causal Forest for Heterogeneous Effects (CATE)
X <- model.matrix(~ age + income + prior_y - 1, data = df)
cf <- causal_forest(X, df$outcome, df$treatment, num.trees = 2000)
average_treatment_effect(cf); test_calibration(cf)`,
    codePython: `# RCT ATE with HC3 Robust SE in Python
import pandas as pd, statsmodels.formula.api as smf

df = pd.read_csv("rct_experiment.csv")
res = smf.ols("outcome ~ treatment + age + income + prior_y", data=df).fit(cov_type="HC3")
print(res.summary())`,
    codeStata: `* RCT Balance Table & Robust ATE in Stata
import delimited "rct_experiment.csv", clear
ttest age, by(treatment)
reg outcome i.treatment age income prior_y, vce(hc3)`,
    sampleDesignId: "rct-means",
    robustnessSuiteVi: [
      "Bảng cân bằng ngẫu nhiên (Balance Table) và kiểm định F-test chung chứng minh phân nhóm không chệch.",
      "Kiểm định thao tác (Manipulation Check) và kiểm tra hao hụt khác biệt (Differential Attrition) giữa các nhóm.",
      "Báo cáo cả ITT (Intent-to-Treat) lẫn LATE/TOT nếu có người không tuân thủ phân nhóm, và hiệu chỉnh đa kiểm định (Holm/FDR).",
    ],
    robustnessSuiteEn: [
      "Randomization balance table with joint orthogonality F-test across arms.",
      "Manipulation check and differential attrition test across treatment and control arms.",
      "Report both ITT and LATE/TOT under imperfect compliance, plus multiple-testing adjustments (Holm/FDR).",
    ],
    robustnessSuiteZh: [
      "呈现随机化平衡性检验表与联合正交 F 检验。",
      "报告操纵检验（Manipulation Check）与组间差异化样本流失检验。",
      "若存在不完全依从，须同步报告 ITT 与 LATE/TOT，并进行多重检验校正（Holm/FDR）。",
    ],
    radarScores: { causal: 98, predictive: 68, sampleEfficiency: 74, aiLeverage: 82 },
    hybridPairVi: "Kết hợp **RCT + Causal Forests (DoubleML)** để phát hiện phân khúc phản ứng mạnh nhất mà không lo p-hacking.",
    hybridPairEn: "Pair **RCT + Causal Forests** to uncover valid treatment heterogeneity (CATE) without subgroup p-hacking.",
    hybridPairZh: "结合 **RCT + 因果森林 (Causal Forests)** 挖掘异质性处理效应 (CATE)，避免子组 p-hacking。",
  },
  "difference-in-differences": {
    codeR: `# Modern Staggered DID (Callaway & Sant'Anna 2021) + Event Study
library(did); library(fixest)
df <- read.csv("panel_policy.csv")
# gname = first treatment year (0 for never-treated)
cs <- att_gt(yname = "outcome", tname = "year", idname = "firm_id",
             gname = "first_treat_year", xformla = ~ size + lev,
             data = df, control_group = "notyettreated")
agg_es <- aggte(cs, type = "dynamic")
summary(agg_es); ggdid(agg_es)`,
    codePython: `# Event-Study TWFE / Sun-Abraham Prep in Python (pyfixest)
import pandas as pd, pyfixest as pf

df = pd.read_csv("panel_policy.csv")
fit = pf.feols("outcome ~ i(rel_time, ref=-1) + size + lev | firm_id + year",
               data=df, vcov={"CRV1": "firm_id"})
fit.summary()`,
    codeStata: `* Callaway & Sant'Anna Staggered DID in Stata
import delimited "panel_policy.csv", clear
csdid outcome size lev, ivar(firm_id) time(year) gvar(first_treat_year) notyet
estat event
csdid_plot`,
    tableTemplateTitleVi: "Mẫu Bảng DID: Ước lượng ATT & Kiểm định Xu hướng Song song",
    tableTemplateTitleEn: "DID Table Template: Staggered ATT & Pre-Trend Event Study",
    tableTemplateTitleZh: "DID 表格模板：交错 ATT 估计与平行趋势事件研究",
    tableTemplateMarkdown: `| Estimator / Relative Period | ATT / β | Clustered SE | 95% CI | Pre-trend p |
|---|---:|---:|---:|---:|
| Baseline TWFE (Benchmark) | 0.142*** | (0.038) | [0.068, 0.216] | 0.412 |
| Callaway & Sant'Anna (2021) | 0.168*** | (0.044) | [0.082, 0.254] | 0.538 |
| Sun & Abraham (2021) | 0.161*** | (0.041) | [0.081, 0.241] | 0.495 |
| Placebo (Fake Policy t−3) | 0.011 | (0.035) | [-0.058, 0.080] | — |`,
    sampleDesignId: "did-panel",
    dagPresetId: "confounder",
    robustnessSuiteVi: [
      "Chạy Goodman-Bacon Decomposition và so sánh TWFE với Callaway-Sant'Anna (2021) / Sun-Abraham (2021).",
      "Kiểm định độ nhạy xu hướng song song bằng HonestDiD (Rambachan & Roth, 2023).",
      "Placebo tests: giả lập thời điểm chính sách giả (in-time), nhóm giả (in-space) hoặc biến kết quả không bị tác động.",
    ],
    robustnessSuiteEn: [
      "Run Goodman-Bacon decomposition and compare TWFE against Callaway-Sant'Anna (2021) and Sun-Abraham (2021).",
      "Stress-test parallel trends using HonestDiD sensitivity bounds (Rambachan & Roth, 2023).",
      "Execute in-time, in-space, and falsification-outcome placebo tests.",
    ],
    robustnessSuiteZh: [
      "执行 Goodman-Bacon 分解，并对比 TWFE 与 Callaway-Sant'Anna / Sun-Abraham 估计量。",
      "使用 HonestDiD（Rambachan & Roth, 2023）评估平行趋势偏离的敏感性边界。",
      "开展时间安慰剂、空间安慰剂与无关因变量证伪检验。",
    ],
    radarScores: { causal: 90, predictive: 62, sampleEfficiency: 70, aiLeverage: 74 },
    hybridPairVi: "Kết hợp **DID + Propensity Score Matching (PSM-DID)** hoặc **Synthetic DID** khi nhóm xử lý và đối chứng khác biệt cấu trúc ban đầu.",
    hybridPairEn: "Combine **DID + Matching (PSM-DID)** or **Synthetic DID** when pre-treatment covariate balance is imperfect.",
    hybridPairZh: "当处理组与对照组事前特征差异较大时，建议结合 **PSM-DID** 或 **合成 DID (SDID)**。",
  },
  "regression-discontinuity-design": {
    codeR: `# Sharp / Fuzzy RDD with MSE-Optimal Bandwidth & McCrary Density Test
library(rdrobust); library(rddensity)
df <- read.csv("rdd_data.csv")
# 1. Manipulation check at cutoff c = 0
summary(rddensity(X = df$running_var, c = 0))
# 2. Local linear RD estimation
rd <- rdrobust(y = df$outcome, x = df$running_var, c = 0, p = 1, kernel = "triangular")
summary(rd); rdplot(y = df$outcome, x = df$running_var, c = 0)`,
    codePython: `# RDD Local Linear Estimation in Python (rdrobust)
import pandas as pd
from rdrobust import rdrobust, rdplot

df = pd.read_csv("rdd_data.csv")
res = rdrobust(y=df["outcome"], x=df["running_var"], c=0)
print(res)`,
    codeStata: `* Sharp RDD & Density Manipulation Test in Stata
import delimited "rdd_data.csv", clear
rddensity running_var, c(0) plot
rdrobust outcome running_var, c(0) p(1) kernel(triangular) all`,
    sampleDesignId: "rct-means",
    robustnessSuiteVi: [
      "Kiểm định mật độ McCrary / Cattaneo-Jansson-Ma (`rddensity`) chứng minh không có gian lận quanh ngưỡng cắt.",
      "Kiểm định tính liên tục của các biến đặc trưng nền (covariate balance at cutoff) và Donut-hole RDD.",
      "Kiểm tra độ nhạy băng thông (0.5×, 0.75×, 1.25×, 1.5× MSE-optimal), bậc đa thức (p = 1, 2) và điểm cắt giả (placebo cutoffs).",
    ],
    robustnessSuiteEn: [
      "Cattaneo-Jansson-Ma density test (`rddensity`) ruling out sorting/manipulation at the threshold.",
      "Covariate continuity checks at the cutoff and donut-hole RDD excluding observations right at the boundary.",
      "Bandwidth sensitivity (0.5× to 1.5× MSE-optimal), polynomial order checks (p = 1, 2), and placebo cutoffs.",
    ],
    robustnessSuiteZh: [
      "运行 Cattaneo-Jansson-Ma 密度检验（rddensity）排除阈值附近的人为操纵。",
      "检验协变量在断点处的连续性，并执行剔除断点极近样本的 Donut-hole RDD。",
      "汇报 0.5×–1.5× 最优带宽、多项式阶数（p = 1, 2）与安慰剂断点敏感性检验。",
    ],
    radarScores: { causal: 94, predictive: 52, sampleEfficiency: 58, aiLeverage: 65 },
    hybridPairVi: "Kết hợp **RDD + Event-Study** (RD-DID) khi ngưỡng chính sách chỉ bắt đầu áp dụng từ một năm cụ thể.",
    hybridPairEn: "Pair **RDD + DID (RD-DID)** when the eligibility cutoff is enacted at a specific policy year.",
    hybridPairZh: "当阈值资格规则在特定年份生效时，可结合 **RD-DID** 进一步增强识别力度。",
  },
  "instrumental-variables-2sls": {
    codeR: `# 2SLS Instrumental Variables with Weak-IV Diagnostics (fixest)
library(fixest)
df <- read.csv("iv_data.csv")
iv_fit <- feols(Y ~ controls | firm_id + year | X ~ Z_instrument,
                cluster = ~firm_id, data = df)
summary(iv_fit)
fitstat(iv_fit, ~ ivf + ivwald + wh) # First-stage F & Wu-Hausman`,
    codePython: `# 2SLS Instrumental Variables in Python (linearmodels)
import pandas as pd
from linearmodels.iv import IV2SLS

df = pd.read_csv("iv_data.csv")
mod = IV2SLS.from_formula("Y ~ 1 + controls + [X ~ Z_instrument]", data=df)
res = mod.fit(cov_type="clustered", clusters=df["firm_id"])
print(res.summary); print(res.first_stage)`,
    codeStata: `* 2SLS with Kleibergen-Paap F & Anderson-Rubin Weak-IV Test
import delimited "iv_data.csv", clear
ivreghdfe y controls (x = z_instrument), absorb(firm_id year) cluster(firm_id) first
weakiv // Anderson-Rubin robust confidence set`,
    sampleDesignId: "regression-hlm",
    dagPresetId: "iv-dag",
    robustnessSuiteVi: [
      "Báo cáo Kleibergen-Paap rk Wald F (vượt ngưỡng Stock-Yogo ≥ 10; tiêu chuẩn Lee et al. 2022 tF ≥ 104.7 hoặc báo cáo Anderson-Rubin CI).",
      "Kiểm định giới hạn ngoại sinh (Conley et al., 2012 plausibly exogenous) nếu nghi ngờ vi phạm nhẹ exclusion restriction.",
      "Kiểm tra định danh thừa (Hansen J) nếu có nhiều hơn 1 công cụ và kiểm chứng không có tác động trực tiếp trên nhóm không tiếp nhận (zero-first-stage test).",
    ],
    robustnessSuiteEn: [
      "Report Kleibergen-Paap rk Wald F and weak-IV robust Anderson-Rubin confidence sets (Lee et al., 2022).",
      "Run Conley et al. (2012) plausibly exogenous bounds to test sensitivity to minor exclusion violations.",
      "Provide Hansen J overidentification tests (when multiple IVs exist) and zero-first-stage falsification checks.",
    ],
    robustnessSuiteZh: [
      "报告 Kleibergen-Paap F 统计量及弱工具变量稳健的 Anderson-Rubin 置信区间（Lee et al., 2022）。",
      "运行 Conley 等（2012）近似外生性边界检验，评估排他性约束轻微偏离的影响。",
      "多工具变量时报告 Hansen J 过度识别检验，并辅以零第一阶段证伪检验。",
    ],
    radarScores: { causal: 88, predictive: 55, sampleEfficiency: 60, aiLeverage: 66 },
    hybridPairVi: "Vẽ **IV Causal DAG** để chứng minh trực quan đường ngoại sinh $Z \\to X \\to Y$ và loại trừ đường rò rỉ $Z \\to Y$.",
    hybridPairEn: "Pair with an **IV Causal DAG** to defend exclusion ($Z \\to X \\to Y$) and rule out direct leakage ($Z \\to Y$).",
    hybridPairZh: "配合 **工具变量 Causal DAG** 直观论证排他性约束并排除直接泄漏路径。",
  },
  "synthetic-control-matching": {
    codeR: `# Synthetic Control (tidysynth) & Entropy Balancing / PSM (MatchIt)
library(MatchIt); library(cobalt)
df <- read.csv("matching_data.csv")
m_out <- matchit(treat ~ x1 + x2 + x3, data = df, method = "nearest", caliper = 0.1)
love.plot(m_out, thresholds = c(m = 0.1)) # Verify SMD < 0.10
matched <- match.data(m_out)
summary(lm(outcome ~ treat + x1 + x2 + x3, data = matched, weights = weights))`,
    codePython: `# Propensity Score Estimation & Overlap Check in Python
import pandas as pd
from sklearn.linear_model import LogisticRegression

df = pd.read_csv("matching_data.csv")
X = df[["x1", "x2", "x3"]]
df["pscore"] = LogisticRegression().fit(X, df["treat"]).predict_proba(X)[:, 1]
print(df.groupby("treat")["pscore"].describe())`,
    codeStata: `* Propensity Score Matching & Covariate Balance in Stata
import delimited "matching_data.csv", clear
teffects psmatch (outcome) (treat x1 x2 x3, logit), atet nn(1) caliper(0.1)
tebalance summarize
tebalance density`,
    sampleDesignId: "did-panel",
    dagPresetId: "confounder",
    robustnessSuiteVi: [
      "Với SCM: kiểm định In-space Placebo (tỷ lệ RMSPE sau/trước), In-time Placebo và Leave-one-out donor sensitivity.",
      "Với PSM: báo cáo Love Plot (tất cả Standardized Mean Differences < 0.10) và đối chiếu với Entropy Balancing / CEM.",
      "Kiểm định độ nhạy biến nhiễu ẩn Rosenbaum Bounds (Gamma) cho ghép cặp quan sát.",
    ],
    robustnessSuiteEn: [
      "SCM: in-space placebo (post/pre RMSPE ratios), in-time placebo, and leave-one-out donor checks.",
      "PSM: Love Plot confirming all SMDs < 0.10, benchmarked against Entropy Balancing or CEM.",
      "Rosenbaum sensitivity bounds (Gamma) for hidden bias in observational matching.",
    ],
    robustnessSuiteZh: [
      "SCM：执行空间安慰剂（事后/事前 RMSPE 比值）、时间安慰剂与逐一剔除对照池检验。",
      "PSM：绘制 Love Plot 确认所有标准化均值差 < 0.10，并与熵平衡或粗化精确匹配 (CEM) 交叉验证。",
      "报告 Rosenbaum 敏感性边界检验隐藏混杂偏误。",
    ],
    radarScores: { causal: 84, predictive: 66, sampleEfficiency: 68, aiLeverage: 76 },
    hybridPairVi: "Kết hợp **Synthetic Control + DID** thành **Synthetic DID (Arkhangelsky et al., 2021)** để đạt độ bền kép.",
    hybridPairEn: "Upgrade to **Synthetic DID (Arkhangelsky et al., 2021)** for doubly robust unit and time weighting.",
    hybridPairZh: "升级为 **合成双重差分 (Synthetic DID)** 兼顾个体权重与时间权重双重稳健性。",
  },
  "case-study-research": {
    codeR: `# Qualitative Case Matrix Export Helper (R)
library(tidyverse)
cases <- read_csv("case_coding_matrix.csv")
cross_case <- cases |> group_by(case_id, theme) |> summarise(evidence_n = n(), .groups = "drop") |>
  pivot_wider(names_from = theme, values_from = evidence_n, values_fill = 0)
print(cross_case)`,
    codePython: `# Cross-Case Evidence Triangulation Matrix (Python)
import pandas as pd
df = pd.read_csv("case_coding_matrix.csv")
print(pd.crosstab(df["case_id"], df["source_type"])) # Interview vs Archive vs Observation`,
    codeStata: `* Tabulate Cross-Case Evidence Triangulation
import delimited "case_coding_matrix.csv", clear
tabulate case_id source_type`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Tam giác hóa đa nguồn dữ liệu (Triangulation: Phỏng vấn + Tài liệu lưu trữ + Quan sát thực địa).",
      "Thiết lập Chuỗi bằng chứng (Chain of Evidence) & Cơ sở dữ liệu tình huống (Case Study Database) độc lập.",
      "Kiểm tra đối chứng giải thích thay thế (Rival Explanations) và xác nhận từ người tham gia (Member Checking).",
    ],
    robustnessSuiteEn: [
      "Multi-source triangulation (interviews + archival records + direct observation).",
      "Maintain an auditable Chain of Evidence and separate Case Study Database.",
      "Explicitly test rival explanations and perform informant member checking.",
    ],
    robustnessSuiteZh: [
      "多源三角互证（深度访谈 + 企业档案 + 现场观察）。",
      "建立可追溯的证据链与独立案例数据库。",
      "系统检验竞争性解释（Rival Explanations）并开展受访者成员核查。",
    ],
    radarScores: { causal: 62, predictive: 35, sampleEfficiency: 92, aiLeverage: 70 },
    hybridPairVi: "Kết hợp **Multiple Case Study + fsQCA** để biến bằng chứng 10–20 tình huống thành cấu hình điều kiện chặt chẽ.",
    hybridPairEn: "Pair **Multiple Case Studies + fsQCA** to formalize cross-case patterns across 10–20 cases.",
    hybridPairZh: "将 **多案例研究与 fsQCA** 结合，将 10–20 个案例的跨案例模式形式化为条件组态。",
  },
  "gioia-grounded-theory": {
    codeR: `# Gioia Data Structure Summary & Saturation Tracker (R)
library(tidyverse)
codes <- read_csv("gioia_codebook.csv")
# Track new 1st-order concepts per interview to prove theoretical saturation
codes |> group_by(interview_id) |> summarise(new_concepts = n_distinct(first_order))`,
    codePython: `# Inter-Coder Agreement (Krippendorff's alpha / Cohen's kappa)
import pandas as pd
from sklearn.metrics import cohen_kappa_score

df = pd.read_csv("coder_audit.csv")
print("Cohen's kappa:", round(cohen_kappa_score(df["coder1"], df["coder2"]), 3))`,
    codeStata: `* Inter-Coder Reliability (Cohen's Kappa) in Stata
import delimited "coder_audit.csv", clear
kap coder1 coder2`,
    tableTemplateTitleVi: "Mẫu Sơ đồ Cấu trúc Dữ liệu Gioia 3 Tầng",
    tableTemplateTitleEn: "Gioia 3-Tier Data Structure Template",
    tableTemplateTitleZh: "Gioia 三层数据结构模板",
    tableTemplateMarkdown: `| 1st-Order Concepts (Informant Terms) | 2nd-Order Themes (Researcher) | Aggregate Dimensions |
|---|---|---|
| "AI helps draft fast, but I fear losing my voice" | Identity Tension in Co-Creation | **Algorithmic Identity Negotiation** |
| "We created unwritten rules on what not to paste" | Informal Boundary Crafting | **Bottom-Up AI Governance** |`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Trình bày đầy đủ Sơ đồ Data Structure 3 tầng (1st-order → 2nd-order → Aggregate Dimensions) và Bảng Trích dẫn bằng chứng (Power Quotes).",
      "Theo dõi nhật ký bão hòa lý thuyết (Saturation Log) chứng minh 2–3 phỏng vấn cuối không sinh khái niệm mới.",
      "Độc lập mã hóa chéo bởi 2 nhà nghiên cứu (Peer Debriefing / Inter-coder audit) và nhật ký phản tư (Reflexivity Memo).",
    ],
    robustnessSuiteEn: [
      "Present the full 3-tier Gioia Data Structure and a companion Power-Quotes Evidence Table.",
      "Document theoretical saturation showing 2–3 final interviews yielded no new 1st-order concepts.",
      "Conduct peer debriefing/dual-coder audits and maintain a transparent reflexivity memo.",
    ],
    robustnessSuiteZh: [
      "完整呈现三层 Gioia 数据结构图及配套受访者原话佐证表（Power Quotes）。",
      "记录理论饱和日志，证明最后 2–3 场访谈未再涌现新的一阶概念。",
      "执行双人独立编码核查与研究者反思性备忘录。",
    ],
    radarScores: { causal: 48, predictive: 30, sampleEfficiency: 90, aiLeverage: 76 },
    hybridPairVi: "Kết hợp **Gioia → Scale Development (Exploratory Sequential)** để biến khái niệm mới thành thang đo kiểm định định lượng.",
    hybridPairEn: "Follow **Gioia → Scale Development (Exploratory Sequential)** to operationalize emergent constructs.",
    hybridPairZh: "采用 **Gioia → 量表开发（探索性顺序设计）**，将涌现构念转化为定量测量工具。",
  },
  "thematic-content-analysis": {
    codeR: `# Inter-Coder Reliability (Krippendorff's Alpha) in R
library(irr)
mat <- as.matrix(read.csv("double_coding_matrix.csv"))
kripp.alpha(t(mat), method = "nominal")`,
    codePython: `# Human vs. LLM Coding Agreement Check (Macro-F1 & Kappa)
import pandas as pd
from sklearn.metrics import cohen_kappa_score, classification_report

df = pd.read_csv("coding_validation_200.csv")
print("Kappa:", round(cohen_kappa_score(df["human"], df["llm"]), 3))
print(classification_report(df["human"], df["llm"]))`,
    codeStata: `* Inter-Coder Reliability in Stata
import delimited "coding_validation_200.csv", clear
kap human llm`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Báo cáo rõ Codebook định nghĩa từng mã kèm ví dụ bao gồm và loại trừ (Inclusion/Exclusion examples).",
      "Nếu theo hướng Positivist/Content Analysis: bắt buộc đạt Krippendorff's α ≥ 0.80 hoặc Cohen's κ ≥ 0.75 trên mẫu mã hóa đôi.",
      "Nếu dùng LLM hỗ trợ mã hóa: phải hiệu chuẩn trên tập vàng nhân công (n ≥ 200) và báo cáo Precision/Recall/F1 từng nhãn.",
    ],
    robustnessSuiteEn: [
      "Publish a transparent Codebook with operational definitions and inclusion/exclusion exemplars.",
      "For content analysis, achieve Krippendorff's α ≥ 0.80 or Cohen's κ ≥ 0.75 on double-coded subsets.",
      "For LLM-assisted coding, validate on a human gold standard (n ≥ 200) with per-class Precision/Recall/F1.",
    ],
    robustnessSuiteZh: [
      "公开详尽的编码手册（Codebook），明确每个编码的定义及纳排示例。",
      "内容分析须报告双人独立编码信度（Krippendorff's α ≥ 0.80 或 Cohen's κ ≥ 0.75）。",
      "若使用 LLM 辅助编码，须在人工黄金验证集（n ≥ 200）上报告各类别 Precision/Recall/F1。",
    ],
    radarScores: { causal: 35, predictive: 45, sampleEfficiency: 84, aiLeverage: 88 },
    hybridPairVi: "Kết hợp **Thematic Analysis + NLP Topic Modeling** để đối chiếu độ sâu diễn giải với bức tranh toàn cảnh hàng nghìn văn bản.",
    hybridPairEn: "Combine **Thematic Analysis + NLP Topic Modeling** to bridge deep interpretation with corpus-wide scale.",
    hybridPairZh: "结合 **主题分析与 NLP 主题建模**，兼顾深度阐释与大规模语料全景。",
  },
  "phenomenology-narrative": {
    codeR: `# Phenomenology Audit Trail & Participant Matrix (R)
library(tidyverse)
participants <- read_csv("ipa_participants.csv")
participants |> summarise(n = n(), mean_duration_min = mean(duration_min))`,
    codePython: `# Narrative Timeline Structuring Helper (Python)
import pandas as pd
events = pd.read_csv("narrative_timeline.csv").sort_values(["participant_id", "phase_order"])
print(events.head(10))`,
    codeStata: `* Participant Characteristics Summary
import delimited "ipa_participants.csv", clear
summarize age duration_min`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Thực hành Bracketing (Epoché) và ghi chép rõ Reflexivity Statement về vị thế của nhà nghiên cứu.",
      "Kiểm tra cộng hưởng với người tham gia (Member Reflections) và trình bày trích dẫn nguyên văn dày dặn (Thick Description).",
      "Đảm bảo tính nhất quán nhận thức luận (Epistemological Congruence) giữa câu hỏi nghiên cứu và cách viết diễn giải.",
    ],
    robustnessSuiteEn: [
      "Document bracketing (Epoché) and an explicit researcher reflexivity statement.",
      "Conduct participant member reflections and provide rich thick descriptions.",
      "Ensure strict epistemological congruence across RQs, interviews, and interpretive narrative.",
    ],
    robustnessSuiteZh: [
      "完整记录悬置（Epoché）过程与研究者立场反思声明。",
      "开展受访者成员反思（Member Reflections）并提供充分的深描（Thick Description）。",
      "保持研究问题、访谈与阐释叙事之间的认识论高度一致。",
    ],
    radarScores: { causal: 30, predictive: 25, sampleEfficiency: 95, aiLeverage: 62 },
    hybridPairVi: "Kết hợp phỏng vấn hiện tượng học lặp nhiều đợt (Longitudinal IPA) để nắm bắt chuyển biến trải nghiệm theo thời gian.",
    hybridPairEn: "Use longitudinal IPA interviews across time points to capture lived-experience trajectories.",
    hybridPairZh: "采用多时点纵向现象学深访（Longitudinal IPA）捕捉生活体验的动态演变。",
  },
  "ethnography-netnography": {
    codeR: `# Netnography Corpus Cleaning & Community Activity Summary (R)
library(tidyverse)
posts <- read_csv("community_posts_anonymized.csv")
posts |> count(thread_theme, sort = TRUE)`,
    codePython: `# Netnography Anonymization & De-identification Script
import pandas as pd, hashlib
df = pd.read_csv("community_posts_raw.csv")
df["anon_user"] = df["username"].apply(lambda u: hashlib.sha256(str(u).encode()).hexdigest()[:10])
df.drop(columns=["username"]).to_csv("community_posts_anonymized.csv", index=False)`,
    codeStata: `* Summarize Fieldwork Observations
import delimited "community_posts_anonymized.csv", clear
tabulate platform thread_theme`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Tuân thủ nghiêm ngặt ẩn danh hóa (Cloaking/Paraphrasing trích dẫn cộng đồng mạng để không thể Google ra danh tính thật).",
      "Khai báo rõ thời lượng thâm nhập thực địa (Prolonged Engagement) và sổ nhật ký thực địa (Immersion Journal).",
      "Kết hợp dữ liệu quan sát cộng đồng với phỏng vấn thành viên cốt lõi để kiểm chứng diễn giải văn hóa.",
    ],
    robustnessSuiteEn: [
      "Apply strict cloaking/anonymization so quoted online posts cannot be reverse-searched to real individuals.",
      "Document prolonged engagement duration and maintain an auditable immersion journal.",
      "Triangulate archival community discourse with interviews of core community members.",
    ],
    robustnessSuiteZh: [
      "严格匿名化并改写线上原话引用，防止通过搜索引擎逆向定位真实用户身份。",
      "透明披露田野沉浸周期并留存可审计的沉浸日志。",
      "结合社群文本观察与核心成员深访进行文化阐释三角互证。",
    ],
    radarScores: { causal: 38, predictive: 40, sampleEfficiency: 85, aiLeverage: 80 },
    hybridPairVi: "Kết hợp **Netnography + Social Network Analysis (SNA)** để vừa hiểu văn hóa cộng đồng vừa định lượng vai trò thủ lĩnh ý kiến.",
    hybridPairEn: "Pair **Netnography + SNA** to combine cultural depth with structural opinion-leader mapping.",
    hybridPairZh: "结合 **网络民族志与社会网络分析 (SNA)**，兼顾文化深度与意见领袖结构量化。",
  },
  "mixed-methods-research": {
    codeR: `# Mixed-Methods Joint Display Summary Prep (R)
library(tidyverse)
quan <- read_csv("quan_results.csv")
qual <- read_csv("qual_themes.csv")
joint_display <- left_join(quan, qual, by = "construct_id")
print(joint_display)`,
    codePython: `# Mixed-Methods Extreme-Case Selection (QUAN -> qual)
import pandas as pd
df = pd.read_csv("survey_scores.csv")
# Select extreme high/low residual cases for explanatory follow-up interviews
extremes = pd.concat([df.nlargest(8, "residual"), df.nsmallest(8, "residual")])
print(extremes[["respondent_id", "residual"]])`,
    codeStata: `* Select Extreme Cases for Explanatory Sequential Follow-Up
import delimited "survey_scores.csv", clear
sort residual
list respondent_id residual in 1/8`,
    tableTemplateTitleVi: "Mẫu Bảng Trình bày Tích hợp (Joint Display Table — Fetters et al.)",
    tableTemplateTitleEn: "Mixed-Methods Joint Display Template (Fetters et al.)",
    tableTemplateTitleZh: "混合方法联合展示表模板 (Joint Display)",
    tableTemplateMarkdown: `| Domain / Construct | Quantitative Finding (n = 420) | Qualitative Theme (n = 24) | Meta-Inference (Fit) |
|---|---|---|---|
| AI Trust → Adoption | β = 0.41, p < .001 | "I trust outputs only when sources show" | **Expansion** (Transparency drives trust) |
| Perceived Risk → Adoption | β = -0.05, p = .31 (n.s.) | "Peer pressure overrides privacy fears" | **Discordance** (Social norms mask risk) |`,
    sampleDesignId: "pls-sem",
    robustnessSuiteVi: [
      "Bắt buộc có **Joint Display Table** thể hiện rõ điểm tích hợp (Integration) và kết luận siêu suy luận (Meta-inferences: Confirmation / Expansion / Discordance).",
      "Đáp ứng riêng rẽ chuẩn chất lượng cho cả nhánh Định lượng (Validity/Reliability) lẫn nhánh Định tính (Trustworthiness).",
      "Nêu rõ ký hiệu thiết kế (QUAN → qual, QUAL → quan, QUAN + QUAL) và lý do không thể dùng đơn phương pháp.",
    ],
    robustnessSuiteEn: [
      "Include a **Joint Display Table** explicitly documenting integration and meta-inferences (confirmation, expansion, or discordance).",
      "Satisfy independent rigor standards for both QUAN and QUAL strands.",
      "Justify the mixed-methods notation (QUAN → qual, QUAL → quan, QUAN + QUAL) and integration timing.",
    ],
    robustnessSuiteZh: [
      "必须呈现 **联合展示表 (Joint Display)**，明确标示定量与定性的整合类型（证实/拓展/分歧）及元推论。",
      "定量分支与定性分支须各自满足独立的质量与效度规范。",
      "清晰标注混合设计符号及采用混合方法的不可替代理由。",
    ],
    radarScores: { causal: 72, predictive: 70, sampleEfficiency: 65, aiLeverage: 80 },
    hybridPairVi: "Thiết kế mạnh nhất cho luận án Tiến sĩ: **QUAN (PLS-SEM/DID) → qual (Gioia)** để vừa khẳng định quy luật vừa giải mã cơ chế.",
    hybridPairEn: "Ideal doctoral architecture: **QUAN (PLS-SEM/DID) → qual (Gioia)** to test effects and decode mechanisms.",
    hybridPairZh: "博士论文黄金架构：**定量（PLS-SEM/DID）→ 定性（Gioia）**，兼顾规律检验与机制解码。",
  },
  "action-design-science-research": {
    codeR: `# DSR Artifact Evaluation: Pre-Post Paired Effect Comparison (R)
library(tidyverse)
eval_df <- read_csv("dsr_artifact_eval.csv")
t.test(eval_df$post_score, eval_df$pre_score, paired = TRUE)
wilcox.test(eval_df$post_score, eval_df$pre_score, paired = TRUE)`,
    codePython: `# DSR Prototype Evaluation Metrics (Precision/Latency/SUS)
import pandas as pd
df = pd.read_csv("dsr_artifact_eval.csv")
print("Mean SUS Score:", round(df["sus_score"].mean(), 2))
print("Pre -> Post Gain:", round((df["post_score"] - df["pre_score"]).mean(), 3))`,
    codeStata: `* DSR Pre-Post Artifact Evaluation in Stata
import delimited "dsr_artifact_eval.csv", clear
ttest post_score == pre_score
signrank post_score = pre_score`,
    sampleDesignId: "rct-means",
    robustnessSuiteVi: [
      "Đối chiếu đủ 7 tiêu chí Hevner et al. (2004) hoặc khung đánh giá FEDS (Venable et al., 2016).",
      "Đánh giá cả hai chiều: Artificial Evaluation (thử nghiệm phòng lab/benchmark) và Naturalistic Evaluation (triển khai thực tế tại tổ chức).",
      "Khái quát hóa thành Nguyên lý Thiết kế (Design Principles theo cấu trúc Gregor et al., 2020) thay vì chỉ mô tả phần mềm.",
    ],
    robustnessSuiteEn: [
      "Audit against Hevner et al. (2004) 7 guidelines and the FEDS evaluation framework (Venable et al., 2016).",
      "Combine artificial benchmark evaluation with naturalistic field evaluation.",
      "Abstract findings into transferable Design Principles (Gregor et al., 2020) beyond a single software build.",
    ],
    robustnessSuiteZh: [
      "对照 Hevner 等（2004）7 项准则与 FEDS 评估框架开展系统审计。",
      "兼顾实验室基准评估与真实组织情境评估。",
      "提炼可迁移的设计原则（Design Principles），避免停留在单一软件系统介绍。",
    ],
    radarScores: { causal: 68, predictive: 74, sampleEfficiency: 76, aiLeverage: 92 },
    hybridPairVi: "Kết hợp **DSR + Field RCT** để đánh giá hiệu quả thực tế của nguyên mẫu/công cụ AI trên nhóm người dùng thật.",
    hybridPairEn: "Pair **DSR + Field RCT** to rigorously evaluate your AI artifact against a control workflow.",
    hybridPairZh: "结合 **设计科学研究 (DSR) + 现场 RCT** 严谨评估原型人工制品的实际绩效提升。",
  },
  "delphi-expert-consensus": {
    codeR: `# Delphi Consensus Metrics: Median, IQR & Kendall's W (R)
library(irr); library(tidyverse)
r2 <- read_csv("delphi_round2.csv") |> select(-expert_id)
stats <- r2 |> summarise(across(everything(), list(med = median, iqr = IQR)))
kendall(r2, correct = TRUE) # Inter-expert concordance`,
    codePython: `# Delphi Round Consensus Summary (Median, IQR, % Agreement >= 4)
import pandas as pd
df = pd.read_csv("delphi_round2.csv").drop(columns=["expert_id"])
summary = pd.DataFrame({
    "median": df.median(),
    "iqr": df.quantile(0.75) - df.quantile(0.25),
    "agree_pct": (df >= 4).mean() * 100
})
print(summary.round(2))`,
    codeStata: `* Delphi Item Medians & IQR in Stata
import delimited "delphi_round2.csv", clear
tabstat item_*, stat(median iqr p25 p75)`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "Xác định trước ngưỡng đồng thuận (A priori consensus criteria: IQR ≤ 1.0 trên thang 5, ≥ 75% chuyên gia chấm ≥ 4, Kendall's W ổn định).",
      "Kiểm tra độ ổn định giữa các vòng (Wilcoxon signed-rank p > 0.05 hoặc biến thiên phản hồi < 15%) trước khi dừng vòng.",
      "Báo cáo rõ tiêu chí tuyển chọn hội đồng chuyên gia và tỷ lệ duy trì (retention rate ≥ 80% qua các vòng).",
    ],
    robustnessSuiteEn: [
      "Pre-specify consensus thresholds (IQR ≤ 1.0 on 5-point scale, ≥ 75% agreement, significant Kendall's W).",
      "Verify between-round stability (Wilcoxon p > 0.05 or < 15% response shift) as stopping criterion.",
      "Document expert eligibility criteria and inter-round retention rate (ideally ≥ 80%).",
    ],
    robustnessSuiteZh: [
      "事前明确共识阈值（5 点量表 IQR ≤ 1.0、≥ 75% 专家赞同及 Kendall's W 显著）。",
      "以轮次间稳定性检验（Wilcoxon p > 0.05）作为客观终止条件。",
      "透明披露专家遴选标准与各轮次保留率（建议 ≥ 80%）。",
    ],
    radarScores: { causal: 35, predictive: 60, sampleEfficiency: 88, aiLeverage: 74 },
    hybridPairVi: "Kết hợp **Delphi + AHP / DEMATEL** để vừa chốt bộ tiêu chí đồng thuận vừa tính trọng số ưu tiên.",
    hybridPairEn: "Pair **Delphi + AHP / DEMATEL** to both establish indicator consensus and derive priority weights.",
    hybridPairZh: "结合 **德尔菲法 + AHP / DEMATEL**，在形成指标共识的同时量化权重优先级。",
  },
  "systematic-literature-review": {
    codeR: `# SLR Screening Agreement & PRISMA Summary (R)
library(irr); library(PRISMA2020)
screen <- read.csv("dual_screening.csv")
kappa2(screen[, c("reviewer1", "reviewer2")])`,
    codePython: `# Deduplication by Normalized DOI & Title (Python)
import pandas as pd
df = pd.read_csv("scopus_wos_merged.csv")
df["doi_clean"] = df["DOI"].fillna("").str.lower().str.strip()
dedup = df.drop_duplicates(subset=["doi_clean"], keep="first")
print(f"Raw: {len(df)} -> Deduplicated: {len(dedup)}")`,
    codeStata: `* Inter-Rater Screening Kappa in Stata
import delimited "dual_screening.csv", clear
kap reviewer1 reviewer2`,
    robustnessSuiteVi: [
      "Đăng ký trước đề cương (PROSPERO / OSF) và tuân thủ đầy đủ 27 mục PRISMA 2020 hoặc SPAR-4-SLR.",
      "Đánh giá chất lượng / nguy cơ thiên lệch (Risk of Bias: JBI / MMAT / CASP) và báo cáo Cohen's κ giữa 2 người sàng lọc độc lập.",
      "Kiểm tra độ phủ truy vấn bằng bài hạt giống (Seed Paper Validation) và truy vết ngược/xuôi (Snowballing).",
    ],
    robustnessSuiteEn: [
      "Pre-register protocol (PROSPERO/OSF) and comply with PRISMA 2020 (27 items) or SPAR-4-SLR.",
      "Conduct Risk-of-Bias appraisal (JBI/MMAT/CASP) and report dual-screener Cohen's κ.",
      "Validate search strings via seed papers and complement database queries with backward/forward snowballing.",
    ],
    robustnessSuiteZh: [
      "事前注册综述方案（PROSPERO/OSF）并严格遵循 PRISMA 2020 或 SPAR-4-SLR 清单。",
      "执行偏倚风险质量评估（JBI/MMAT/CASP）并报告双人独立筛选的 Cohen's κ。",
      "通过种子文献验证检索式召回率，并辅以滚雪球引文追踪。",
    ],
    radarScores: { causal: 50, predictive: 45, sampleEfficiency: 80, aiLeverage: 92 },
    hybridPairVi: "Kết hợp **SLR + Bibliometrics** (hoặc **SLR + Meta-Analysis**) trên `/research-lab` để vừa tổng hợp lý thuyết TCCM vừa lượng hóa bản đồ tri thức.",
    hybridPairEn: "Pair **SLR + Bibliometrics** (or **Meta-Analysis**) in `/research-lab` to unite TCCM synthesis with quantitative mapping.",
    hybridPairZh: "结合 **SLR + 文献计量**（或元分析），兼顾 TCCM 理论整合与定量知识图谱。",
  },
  "scoping-review": {
    codeR: `# Scoping Review Evidence Gap Matrix (R)
library(tidyverse)
ext <- read_csv("scoping_extraction.csv")
ext |> count(context_region, method_type) |>
  pivot_wider(names_from = method_type, values_from = n, values_fill = 0)`,
    codePython: `# Scoping Review Evidence Gap Map Table (Python)
import pandas as pd
df = pd.read_csv("scoping_extraction.csv")
print(pd.crosstab(df["concept_theme"], df["context_region"], margins=True))`,
    codeStata: `* Scoping Review Cross-Tabulation
import delimited "scoping_extraction.csv", clear
tabulate concept_theme context_region`,
    robustnessSuiteVi: [
      "Tuân thủ đầy đủ bảng kiểm PRISMA-ScR (22 mục) và khung JBI PCC (Population–Concept–Context).",
      "Mở rộng truy vấn sang tài liệu xám (Grey Literature) khi lĩnh vực còn quá mới.",
      "Xây dựng Bản đồ Khoảng trống Bằng chứng (Evidence Gap Map) theo 2 chiều Khái niệm × Bối cảnh/Phương pháp.",
    ],
    robustnessSuiteEn: [
      "Follow the 22-item PRISMA-ScR checklist and JBI PCC (Population–Concept–Context) framework.",
      "Incorporate grey literature where peer-reviewed coverage is nascent.",
      "Visualize findings via a 2D Evidence Gap Map (Concept × Context/Methodology).",
    ],
    robustnessSuiteZh: [
      "严格遵循 PRISMA-ScR 22 项清单与 JBI PCC 框架。",
      "在新兴领域适度纳入灰色文献以减少发表滞后盲区。",
      "构建“概念 × 情境/方法”二维证据缺口矩阵（Evidence Gap Map）。",
    ],
    radarScores: { causal: 35, predictive: 40, sampleEfficiency: 82, aiLeverage: 90 },
    hybridPairVi: "Dùng **Scoping Review** làm bước tiền đề trực tiếp để xác định khung cho **SLR / Meta-Analysis** chuyên sâu.",
    hybridPairEn: "Use a **Scoping Review** as the reconnaissance stage before launching a targeted **SLR / Meta-Analysis**.",
    hybridPairZh: "以 **范围综述** 作为前置探索，为后续聚焦型 **SLR / 元分析** 精准划定边界。",
  },
  "meta-analysis": {
    codeR: `# Random-Effects Meta-Analysis, Heterogeneity & Publication Bias (metafor)
library(metafor)
df <- read.csv("meta_effects.csv")
dat <- escalc(measure = "ZCOR", ri = r, ni = n, data = df)
res <- rma(yi, vi, data = dat, method = "REML")
summary(res) # Reports pooled r, Q, I^2, tau^2
regtest(res) # Egger's asymmetry test
trimfill(res) # Trim-and-Fill sensitivity`,
    codePython: `# Random-Effects DerSimonian-Laird Pooled Effect in Python
import pandas as pd, numpy as np
from statsmodels.stats.meta_analysis import combine_effects

df = pd.read_csv("meta_effects.csv")
res = combine_effects(df["effect"], df["variance"], method_re="dl")
print(res.summary_frame())`,
    codeStata: `* Random-Effects Meta-Analysis in Stata
import delimited "meta_effects.csv", clear
meta set effect se
meta summarize, random(reml)
meta bias, egger
meta forestplot`,
    tableTemplateTitleVi: "Mẫu Bảng Meta-Analysis: Hiệu ứng gộp, Dị biệt I² & Điều tiết",
    tableTemplateTitleEn: "Meta-Analysis Table Template: Pooled Effects, I² & Moderators",
    tableTemplateTitleZh: "元分析表格模板：合并效应量、异质性 I² 与调节分析",
    tableTemplateMarkdown: `| Relationship / Subgroup | k | N | Pooled r | 95% CI | Q | I² (%) | Egger p |
|---|---:|---:|---:|---|---:|---:|---:|
| Overall (X → Y) | 42 | 16,840 | 0.34*** | [0.28, 0.40] | 218.4*** | 81.2% | 0.241 |
| Moderator: Developed Markets | 24 | 10,120 | 0.38*** | [0.31, 0.45] | 98.2*** | 76.6% | — |
| Moderator: Emerging Markets | 18 | 6,720 | 0.28*** | [0.20, 0.36] | 89.5*** | 81.0% | — |`,
    robustnessSuiteVi: [
      "Bắt buộc dùng mô hình Random-Effects (REML/Hunter-Schmidt) và báo cáo đầy đủ Q, I², τ² và Prediction Interval.",
      "Kiểm định thiên lệch công bố (Publication Bias) bằng tối thiểu 3 công cụ: Funnel Plot, Egger's test, Trim-and-Fill / PET-PEESE.",
      "Chạy Leave-one-out sensitivity và Meta-regression đa tầng (3-level meta-analysis nếu 1 bài có nhiều hiệu ứng phụ thuộc).",
    ],
    robustnessSuiteEn: [
      "Use random-effects models (REML/Hunter-Schmidt) reporting Q, I², τ², and 95% prediction intervals.",
      "Audit publication bias via at least 3 diagnostics: funnel plot, Egger's test, and Trim-and-Fill / PET-PEESE.",
      "Run leave-one-out sensitivity and 3-level meta-regression when effect sizes are nested within papers.",
    ],
    robustnessSuiteZh: [
      "采用随机效应模型（REML/Hunter-Schmidt），完整报告 Q、I²、τ² 及 95% 预测区间。",
      "至少结合漏斗图、Egger 检验与 Trim-and-Fill / PET-PEESE 三种方法评估发表偏倚。",
      "开展逐篇剔除敏感性检验，多效应量嵌套于同篇文献时采用三层元回归。",
    ],
    radarScores: { causal: 70, predictive: 78, sampleEfficiency: 85, aiLeverage: 86 },
    hybridPairVi: "Kết hợp **MASEM (Meta-Analytic SEM)** để kiểm định cả mô hình cấu trúc tổng hợp từ hàng chục nghiên cứu thực nghiệm.",
    hybridPairEn: "Advance to **MASEM (Meta-Analytic SEM)** to test full structural path models across pooled correlation matrices.",
    hybridPairZh: "进阶为 **元分析结构方程模型 (MASEM)**，基于合并相关矩阵检验完整结构路径。",
  },
  "bibliometric-analysis": {
    codeR: `# Bibliometric Science Mapping in R (bibliometrix)
library(bibliometrix)
M <- convert2df("scopus_export.bib", dbsource = "scopus", format = "bibtex")
results <- biblioAnalysis(M, sep = ";")
summary(results, k = 10)
NetMatrix <- biblioNetwork(M, analysis = "co-citation", network = "references", sep = ";")`,
    codePython: `# Bibliometric Annual Trend & Keyword Co-occurrence Prep
import pandas as pd
df = pd.read_csv("scopus_export.csv")
print(df.groupby("Year")["Cited by"].agg(["count", "sum", "mean"]).tail(10))`,
    codeStata: `* Annual Publication & Citation Trend
import delimited "scopus_export.csv", clear
collapse (count) papers=citedby (sum) total_cites=citedby, by(year)`,
    robustnessSuiteVi: [
      "Làm sạch từ điển đồng nghĩa (Thesaurus file: gộp số ít/số nhiều, viết tắt, tên tác giả biến thể) trước khi vẽ VOSviewer/Bibliometrix.",
      "Kết hợp cả 2 trục: Phân tích hiệu suất (Performance Analysis) và Bản đồ tri thức (Co-citation + Bibliographic Coupling + Co-word).",
      "Không dừng ở mô tả biểu đồ — phải chuyển hóa các cụm thành Khung chương trình nghiên cứu tương lai (Future Research Agenda).",
    ],
    robustnessSuiteEn: [
      "Apply a thesaurus cleaning file (merging singular/plural keywords, acronyms, and author variants) prior to mapping.",
      "Combine performance analysis with science mapping (co-citation, bibliographic coupling, and co-word evolution).",
      "Translate clusters into an actionable theoretical agenda rather than merely describing counts and maps.",
    ],
    robustnessSuiteZh: [
      "绘图前须建立同义词清洗表（合并单复数、缩写与作者姓名变体）。",
      "兼顾绩效分析与科学图谱（共被引、文献耦合与共词演进）。",
      "避免流于图表堆砌，须将聚类结果转化为系统化的未来研究议程。",
    ],
    radarScores: { causal: 25, predictive: 48, sampleEfficiency: 90, aiLeverage: 88 },
    hybridPairVi: "Kết hợp **Bibliometrics + Content Analysis / TCCM** để vượt lỗi desk-reject 'chỉ mô tả dữ liệu thư mục'.",
    hybridPairEn: "Pair **Bibliometrics + TCCM Content Analysis** to avoid desk-rejections for 'purely descriptive mapping'.",
    hybridPairZh: "结合 **文献计量 + TCCM 内容分析**，避免因“单纯描述性图谱”被直接桌面拒稿。",
  },
  "computational-text-nlp": {
    codeR: `# Text Preprocessing & Topic Modeling (quanteda + stm)
library(quanteda); library(stm)
df <- read.csv("corpus.csv")
dfm_mat <- tokens(df$text, remove_punct = TRUE, remove_numbers = TRUE) |>
  tokens_remove(stopwords("en")) |> dfm() |> dfm_trim(min_docfreq = 5)
stm_fit <- stm(dfm_mat, K = 10, seed = 42)
labelTopics(stm_fit)`,
    codePython: `# Reproducible BERTopic + Human Gold-Standard Validation
import pandas as pd
from bertopic import BERTopic
from sklearn.metrics import classification_report

df = pd.read_csv("corpus.csv")
topic_model = BERTopic(language="multilingual", calculate_probabilities=False, verbose=False)
topics, _ = topic_model.fit_transform(df["text"].astype(str).tolist())
df["topic"] = topics
print(topic_model.get_topic_info().head(10))`,
    codeStata: `* Regression with Validated Text-Derived Measure
import delimited "corpus_scored.csv", clear
reghdfe firm_value ai_sentiment size lev, absorb(firm_id year) vce(cluster firm_id)`,
    robustnessSuiteVi: [
      "Bắt buộc thẩm định nhãn NLP/LLM trên tập vàng nhân công ngẫu nhiên (n ≥ 200–500): báo cáo Precision, Recall, Macro-F1 và Cohen's κ.",
      "Khóa phiên bản model, temperature = 0, random seed và kiểm tra độ ổn định giữa 2 prompt hoặc 2 model khác nhau.",
      "Hiệu chỉnh sai số đo lường khi đưa biến sinh từ LLM vào hồi quy (DSL — Egami et al., 2023).",
    ],
    robustnessSuiteEn: [
      "Validate NLP/LLM labels on a random human gold standard (n ≥ 200–500) reporting Precision, Recall, Macro-F1, and κ.",
      "Pin exact model versions, temperature = 0, seeds, and test prompt/model stability.",
      "Correct downstream regression attenuation from predicted text labels (e.g., Design-Based Supervised Learning — Egami et al., 2023).",
    ],
    robustnessSuiteZh: [
      "必须在随机抽样的人工黄金验证集（n ≥ 200–500）上报告 Precision、Recall、Macro-F1 与 κ。",
      "锁定模型版本、temperature = 0 与随机种子，并对比跨 Prompt / 跨模型的一致性。",
      "将 LLM 标注变量引入下游回归时，须采用测量误差校正方法（如 Egami et al., 2023 DSL）。",
    ],
    radarScores: { causal: 45, predictive: 92, sampleEfficiency: 86, aiLeverage: 98 },
    hybridPairVi: "Kết hợp **NLP/LLM Measurement → Panel FE / DID** để biến dữ liệu văn bản phi cấu trúc thành biến định lượng trong mô hình nhân quả.",
    hybridPairEn: "Feed validated **NLP/LLM measures into Panel FE / DID** to bridge unstructured text and causal inference.",
    hybridPairZh: "将验证后的 **NLP/LLM 文本指标接入面板 FE / DID**，打通非结构化文本与因果推断。",
  },
  "social-network-analysis": {
    codeR: `# Network Centrality & ERGM (igraph + statnet)
library(igraph); library(ergm)
edges <- read.csv("network_edges.csv")
g <- graph_from_data_frame(edges, directed = FALSE)
metrics <- data.frame(
  node = V(g)$name,
  degree = degree(g),
  betweenness = betweenness(g, normalized = TRUE),
  constraint = constraint(g) # Burt's structural holes
)
head(metrics)`,
    codePython: `# Social Network Centrality & Communities in Python (NetworkX)
import pandas as pd, networkx as nx

edges = pd.read_csv("network_edges.csv")
G = nx.from_pandas_edgelist(edges, "source", "target")
df_net = pd.DataFrame({
    "degree": dict(G.degree()),
    "betweenness": nx.betweenness_centrality(G),
    "eigenvector": nx.eigenvector_centrality(G, max_iter=500)
})
print(df_net.sort_values("betweenness", ascending=False).head(10))`,
    codeStata: `* Downstream Regression with Network Centrality Measures
import delimited "node_metrics.csv", clear
reg innovation betweenness degree firm_size, vce(robust)`,
    robustnessSuiteVi: [
      "Xử lý tính phi độc lập của quan sát mạng lưới bằng QAP (Quadratic Assignment Procedure) hoặc ERGM thay vì OLS thuần túy.",
      "Kiểm tra độ nhạy ranh giới mạng lưới (Boundary Specification) và so sánh giữa các thước đo trung tâm (Degree, Betweenness, Eigenvector).",
      "Với mạng lưới động theo thời gian: dùng SAOM (RSiena) để tách hiệu ứng chọn lọc (Selection) khỏi hiệu ứng lan truyền (Influence).",
    ],
    robustnessSuiteEn: [
      "Account for dyadic non-independence via QAP or ERGM rather than naive OLS p-values.",
      "Test boundary-specification sensitivity and stability across centrality definitions.",
      "For longitudinal networks, apply SAOM (RSiena) to separate selection from social influence.",
    ],
    robustnessSuiteZh: [
      "采用 QAP 或 ERGM 处理网络关系观测的非独立性，避免直接使用常规 OLS p 值。",
      "检验网络边界设定与不同中心度指标（度、中介、特征向量）的稳健性。",
      "纵向动态网络建议采用 SAOM（RSiena）区分同质选择与社会影响效应。",
    ],
    radarScores: { causal: 55, predictive: 72, sampleEfficiency: 74, aiLeverage: 80 },
    hybridPairVi: "Kết hợp **SNA + Panel Econometrics** hoặc **LLM Entity Extraction** để xây dựng mạng lưới liên minh từ tin tức/báo cáo tài chính.",
    hybridPairEn: "Pair **SNA + Panel Econometrics** or **LLM relation extraction** from corporate filings.",
    hybridPairZh: "结合 **SNA + 面板计量** 或 **LLM 实体关系抽取**，从年报与新闻构建企业网络。",
  },
  "agent-based-modeling": {
    codeR: `# ABM Sensitivity Analysis (Sobol / LHS Parameter Sweep Analysis)
library(tidyverse)
sim <- read_csv("abm_monte_carlo_runs.csv")
sim |> group_by(policy_scenario) |>
  summarise(mean_adoption = mean(final_adoption), sd_adoption = sd(final_adoption))`,
    codePython: `# Minimal Agent-Based Diffusion Simulation (Python / Mesa-style)
import numpy as np, pandas as pd

def run_sim(seed, n_agents=200, threshold=0.35, steps=30):
    rng = np.random.default_rng(seed)
    adopted = rng.random(n_agents) < 0.05
    for _ in range(steps):
        peer_rate = adopted.mean()
        adopted = adopted | (rng.random(n_agents) < (peer_rate * (1 - threshold)))
    return adopted.mean()

runs = [run_sim(s) for s in range(100)]
print(f"100 Monte Carlo Runs -> Mean Adoption: {np.mean(runs):.3f} (SD={np.std(runs):.3f})")`,
    codeStata: `* Summarize ABM Monte Carlo Simulation Outputs
import delimited "abm_monte_carlo_runs.csv", clear
table policy_scenario, stat(mean final_adoption) stat(sd final_adoption)`,
    robustnessSuiteVi: [
      "Mô tả đầy đủ theo chuẩn **ODD Protocol** (Overview, Design concepts, Details; Grimm et al., 2020).",
      "Chạy đủ số lần lặp Monte Carlo (≥ 100–500 runs/kịch bản) và Phân tích độ nhạy toàn cục (Global Sensitivity Analysis: Sobol / Latin Hypercube).",
      "Hiệu chuẩn và thẩm định đối chiếu với dữ liệu thực nghiệm (Empirical Calibration & Validation) để tránh chỉ là mô hình 'đồ chơi'.",
    ],
    robustnessSuiteEn: [
      "Document full model architecture using the **ODD Protocol** (Grimm et al., 2020).",
      "Execute sufficient Monte Carlo replications (≥ 100–500 per scenario) with Global Sensitivity Analysis (Sobol/LHS).",
      "Calibrate and validate emergent macro patterns against empirical stylized facts.",
    ],
    robustnessSuiteZh: [
      "严格遵循 **ODD 协议**（Grimm et al., 2020）完整披露模型规则与参数。",
      "执行充分的蒙特卡洛重复运行（≥ 100–500 次/情景）及全局敏感性分析（Sobol / LHS）。",
      "基于经验事实对宏观涌现结果进行校准与验证。",
    ],
    radarScores: { causal: 64, predictive: 82, sampleEfficiency: 90, aiLeverage: 94 },
    hybridPairVi: "Kết hợp **ABM + Empirical Survey/RCT** để lấy tham số quyết định vi mô từ dữ liệu người thật rồi mô phỏng hệ thống vĩ mô.",
    hybridPairEn: "Calibrate **ABM micro-rules from empirical Survey/RCT data** to simulate emergent macro dynamics.",
    hybridPairZh: "从 **实证问卷 / RCT** 提取微观行为参数校准 ABM，再仿真宏观涌现动态。",
  },
  "fsqca-configurational": {
    codeR: `# Complete fsQCA Workflow in R (QCA & SetMethods)
library(QCA); library(SetMethods)
df <- read.csv("fsqca_data.csv")
# 1. Direct calibration (0.95 / 0.50 / 0.05 quantiles)
for (v in c("X1", "X2", "X3", "Y")) {
  q <- quantile(df[[v]], probs = c(0.05, 0.50, 0.95), na.rm = TRUE)
  df[[paste0(v, "_fz")]] <- calibrate(df[[v]], type = "fuzzy", thresholds = q)
}
# 2. Necessity & Sufficiency Truth Table
superSubset(df, outcome = "Y_fz", conditions = "X1_fz, X2_fz, X3_fz", incl.cut = 0.90)
tt <- truthTable(df, outcome = "Y_fz", conditions = "X1_fz, X2_fz, X3_fz", incl.cut = 0.80, n.cut = 2, pri.cut = 0.70)
minimize(tt, details = TRUE, include = "?", dir.exp = "1, 1, 1")`,
    codePython: `# Calibration Anchor Inspector for fsQCA (Python)
import pandas as pd
df = pd.read_csv("fsqca_data.csv")
anchors = df[["X1", "X2", "X3", "Y"]].quantile([0.05, 0.50, 0.95]).T
anchors.columns = ["Full_Non_Membership", "Crossover", "Full_Membership"]
print(anchors.round(3))`,
    codeStata: `* Compute fsQCA Calibration Quantiles in Stata
import delimited "fsqca_data.csv", clear
tabstat x1 x2 x3 y, stat(p5 p50 p95)`,
    tableTemplateTitleVi: "Mẫu Bảng Cấu hình fsQCA (Ký hiệu Fiss 2011: ● / ⊗)",
    tableTemplateTitleEn: "fsQCA Configuration Table Template (Fiss 2011: ● / ⊗)",
    tableTemplateTitleZh: "fsQCA 组态结果表模板（Fiss 2011 符号：● / ⊗）",
    tableTemplateMarkdown: `| Condition | Recipe 1 | Recipe 2 | Recipe 3 |
|---|:---:|:---:|:---:|
| Perceived Trust | ● | ● | |
| AI Personalization | ● | | ● |
| Price Sensitivity | ⊗ | ⊗ | ⊗ |
| Raw Coverage | 0.42 | 0.35 | 0.28 |
| Unique Coverage | 0.14 | 0.09 | 0.06 |
| Consistency | 0.88 | 0.85 | 0.83 |
| **Solution Coverage / Consistency** | **0.64 / 0.84** | | |`,
    sampleDesignId: "pls-sem",
    robustnessSuiteVi: [
      "Kiểm tra độ nhạy mốc hiệu chuẩn (Calibration sensitivity: thay đổi mốc neo ±10% hoặc đổi sang phân vị 10/50/90).",
      "Kiểm tra độ nhạy ngưỡng nhất quán (Consistency cutoff: 0.80 vs. 0.85) và phân tích phủ định (~Outcome).",
      "Kiểm định tính dự báo (Predictive Validity: chia mẫu 50/50 subsample test theo Pappas & Woodside, 2021).",
    ],
    robustnessSuiteEn: [
      "Calibration sensitivity (shifting anchors ±10% or testing 10/50/90 percentiles).",
      "Consistency/frequency cutoff sensitivity (0.80 vs. 0.85) and asymmetric negation (~Outcome).",
      "Holdout predictive validity (50/50 subsample testing per Pappas & Woodside, 2021).",
    ],
    robustnessSuiteZh: [
      "校准锚点敏感性检验（锚点上下浮动 ±10% 或测试 10/50/90 分位点）。",
      "一致性阈值敏感性（0.80 vs 0.85）及非对称结果否定检验（~Outcome）。",
      "样本外预测效度检验（50/50 随机拆分交叉验证；Pappas & Woodside, 2021）。",
    ],
    radarScores: { causal: 66, predictive: 78, sampleEfficiency: 88, aiLeverage: 80 },
    hybridPairVi: "Kết hợp **PLS-SEM + NCA + fsQCA** — bộ ba phương pháp đang rất được ưa chuộng trên *JBR, TFSC, JAMS*.",
    hybridPairEn: "Combine **PLS-SEM + NCA + fsQCA** — a high-impact triad in *JBR, TFSC, and JAMS*.",
    hybridPairZh: "结合 **PLS-SEM + NCA + fsQCA** — *JBR / TFSC* 等顶刊高频多方法范式。",
  },
  "necessary-condition-analysis": {
    codeR: `# Necessary Condition Analysis (NCA) with 10,000 Permutations
library(NCA)
df <- read.csv("latent_scores.csv")
model <- nca_analysis(df, x = c("DigitalCap", "Culture", "Leadership"),
                      y = "Transformation", ceilings = c("ce_fdh", "cr_fdh"),
                      test.rep = 10000)
nca_output(model, summaries = TRUE, bottlenecks = TRUE, plots = TRUE)`,
    codePython: `# Quick CE-FDH Upper-Left Empty Space Inspection (Python)
import pandas as pd, numpy as np
df = pd.read_csv("latent_scores.csv")
# Export standardized latent scores for R's official NCA package
print(df[["DigitalCap", "Culture", "Transformation"]].describe().T)`,
    codeStata: `* Standardize Latent Scores for NCA Export
import delimited "latent_scores.csv", clear
summarize digitalcap culture transformation`,
    tableTemplateTitleVi: "Mẫu Bảng Cổ chai NCA (Bottleneck Table — Dul 2016)",
    tableTemplateTitleEn: "NCA Bottleneck Table Template (Dul, 2016)",
    tableTemplateTitleZh: "NCA 瓶颈表模板（Dul, 2016）",
    tableTemplateMarkdown: `| Target Outcome Y (%) | Digital Capability (CR-FDH) | Innovation Culture | Leadership Support |
|---:|---:|---:|---:|
| 30% | NN | NN | NN |
| 50% | 18.4% | NN | 12.0% |
| 70% | 46.2% | 22.5% | 34.8% |
| 90% | 74.0% | 51.0% | 62.5% |`,
    sampleDesignId: "pls-sem",
    robustnessSuiteVi: [
      "Chạy kiểm định hoán vị (permutation test) 10.000 lần cho từng điều kiện và báo cáo cả CE-FDH lẫn CR-FDH.",
      "Kiểm tra ngoại lai vùng trần (nca_outliers) để bảo đảm hiệu ứng d không bị méo bởi 1–2 quan sát cực đoan.",
      "Đối chiếu ma trận 4 kịch bản kết hợp PLS-SEM × NCA (Richter et al., 2020).",
    ],
    robustnessSuiteEn: [
      "Run 10,000 permutation resamples per condition reporting both CE-FDH and CR-FDH ceilings.",
      "Audit ceiling outliers (`nca_outliers`) to verify effect size d is not driven by 1–2 extreme cases.",
      "Cross-classify determinants using Richter et al.'s (2020) 4-quadrant PLS-SEM × NCA matrix.",
    ],
    robustnessSuiteZh: [
      "对每个条件运行 10,000 次置换检验，并同步报告 CE-FDH 与 CR-FDH 效应量 d。",
      "执行天花板异常值排查（nca_outliers），确保效应量非由个别极端点驱动。",
      "对照 Richter 等（2020）PLS-SEM × NCA 四象限矩阵解读管理启示。",
    ],
    radarScores: { causal: 68, predictive: 64, sampleEfficiency: 85, aiLeverage: 78 },
    hybridPairVi: "Cặp đôi hoàn hảo: **PLS-SEM + NCA** (điều kiện đủ trung bình + điều kiện cần bắt buộc).",
    hybridPairEn: "Ideal pairing: **PLS-SEM + NCA** (average sufficiency + must-have necessity).",
    hybridPairZh: "黄金组合：**PLS-SEM + NCA**（平均充分效应 + 必备瓶颈条件）。",
  },
  "double-causal-ml": {
    codeR: `# Double Machine Learning (DoubleML) & Causal Forests (grf) in R
library(DoubleML); library(mlr3); library(mlr3learners); library(grf)
df <- read.csv("causal_ml_data.csv")
dml_data <- DoubleMLData$new(df, y_col = "Y", d_cols = "D")
l_g <- lrn("regr.ranger", num.trees = 500)
l_m <- lrn("regr.ranger", num.trees = 500)
dml_plr <- DoubleMLPLR$new(dml_data, ml_l = l_g, ml_m = l_m, n_folds = 5)
dml_plr$fit(); dml_plr$summary()`,
    codePython: `# Double Machine Learning (PLR) in Python (doubleml)
import pandas as pd
from doubleml import DoubleMLData, DoubleMLPLR
from sklearn.ensemble import RandomForestRegressor

df = pd.read_csv("causal_ml_data.csv")
dml_data = DoubleMLData(df, y_col="Y", d_cols="D")
dml_plr = DoubleMLPLR(
    dml_data,
    ml_l=RandomForestRegressor(n_estimators=500, max_depth=8, random_state=42),
    ml_m=RandomForestRegressor(n_estimators=500, max_depth=8, random_state=42),
    n_folds=5
)
print(dml_plr.fit().summary)`,
    codeStata: `* Double-Selection Lasso (Partialing-Out) in Stata 17+
import delimited "causal_ml_data.csv", clear
poregress y d, controls(x1-x30) vce(robust)`,
    sampleDesignId: "rct-means",
    dagPresetId: "confounder",
    robustnessSuiteVi: [
      "So sánh ước lượng ATE qua tối thiểu 3 thuật toán nuisance (Lasso, Random Forest, XGBoost) với K = 5 và K = 10 folds.",
      "Kiểm định Overlap / Common Support của Propensity Score và cắt tỉa (trimming 0.05–0.95).",
      "Báo cáo độ nhạy biến nhiễu không quan sát được (`sensitivity_analysis` trong DoubleML / Chernozhukov et al., 2022).",
    ],
    robustnessSuiteEn: [
      "Benchmark ATE across at least 3 nuisance learners (Lasso, Random Forest, XGBoost) and K = 5 vs. 10 folds.",
      "Verify propensity-score overlap/common support and test 0.05–0.95 trimming.",
      "Report omitted-variable sensitivity bounds (Chernozhukov et al., 2022 `sensitivity_analysis`).",
    ],
    robustnessSuiteZh: [
      "对比至少 3 类机器学习辅助估计器（Lasso / 随机森林 / XGBoost）及 5/10 折交叉拟合结果。",
      "检验倾向得分共同支撑域并在 [0.05, 0.95] 区间进行截尾稳健性检验。",
      "报告未观测混杂敏感性边界（Chernozhukov et al., 2022）。",
    ],
    radarScores: { causal: 90, predictive: 94, sampleEfficiency: 62, aiLeverage: 98 },
    hybridPairVi: "Kết hợp **Causal DAG + DoubleML** để chắc chắn không đưa Mediator hoặc Collider vào tập biến kiểm soát cao chiều.",
    hybridPairEn: "Always pair **Causal DAG + DoubleML** so high-dimensional ML controls never include colliders or mediators.",
    hybridPairZh: "务必结合 **Causal DAG + DoubleML**，避免高维控制变量误纳碰撞或中介变量。",
  },
  "discrete-choice-conjoint": {
    codeR: `# Mixed Logit & Willingness-to-Pay in R (apollo / mlogit)
library(mlogit)
df <- read.csv("dce_long_format.csv")
dce_data <- dfidx(df, choice = "chosen", idx = c("chid", "alt"))
m_mxl <- mlogit(chosen ~ price + eco_label + warranty | 0,
                data = dce_data,
                rpar = c(eco_label = "n", warranty = "n"),
                R = 500, halton = NA, panel = TRUE)
summary(m_mxl)
# WTP = -beta_attribute / beta_price
wtp_eco <- -coef(m_mxl)["eco_label"] / coef(m_mxl)["price"]`,
    codePython: `# Conditional Logit Baseline for DCE in Python (statsmodels)
import pandas as pd
from statsmodels.discrete.conditional_models import ConditionalLogit

df = pd.read_csv("dce_long_format.csv")
mod = ConditionalLogit(df["chosen"], df[["price", "eco_label", "warranty"]], groups=df["chid"])
print(mod.fit().summary())`,
    codeStata: `* Mixed Logit & WTP in Stata
import delimited "dce_long_format.csv", clear
cmset resp_id task_id alt_id
cmxtmixlogit chosen price, random(eco_label warranty) intpoints(500)
nlcom (wtp_eco: -_b[eco_label]/_b[price])`,
    sampleDesignId: "logistic",
    robustnessSuiteVi: [
      "So sánh mô hình MNL, Mixed Logit (Random Parameters) và Latent Class Logit theo AIC, BIC và Log-Likelihood.",
      "Kiểm tra độ ổn định số lượng Halton/Sobol draws (500 vs. 1.000 draws) và ước lượng trực tiếp trong không gian WTP (WTP-space).",
      "Kiểm tra tỷ lệ vi phạm câu hỏi chi phối (dominance test) và Attribute Non-Attendance (ANA).",
    ],
    robustnessSuiteEn: [
      "Compare MNL, Mixed Logit, and Latent Class Logit via AIC, BIC, and Log-Likelihood.",
      "Verify stability across simulation draws (500 vs. 1,000 Halton/Sobol) and WTP-space estimation.",
      "Audit dominance-task failures and inferred/stated Attribute Non-Attendance (ANA).",
    ],
    robustnessSuiteZh: [
      "对比 MNL、混合 Logit 与潜在类别 Logit 的 AIC、BIC 与对数似然值。",
      "核对 500 与 1,000 次 Halton/Sobol 抽样的稳定性，并检验 WTP 空间直接估计。",
      "排查优势选项逻辑检验失败样本与属性未关注（ANA）偏差。",
    ],
    radarScores: { causal: 86, predictive: 84, sampleEfficiency: 76, aiLeverage: 78 },
    hybridPairVi: "Kết hợp **DCE + Latent Class Logit** để phân khúc thị trường theo cấu trúc WTP khác biệt.",
    hybridPairEn: "Pair **DCE + Latent Class Logit** to uncover market segments with distinct WTP profiles.",
    hybridPairZh: "结合 **DCE + 潜在类别 Logit** 识别具有差异化支付意愿（WTP）的细分市场。",
  },
  "latent-class-profile-analysis": {
    codeR: `# Latent Profile Analysis (K = 1..5) in R (tidyLPA)
library(tidyLPA); library(tidyverse)
df <- read.csv("lpa_indicators.csv")
lpa_res <- df |> select(ind1:ind5) |>
  estimate_profiles(1:5, models = 1) # Equal variances, zero covariances
compare_solutions(lpa_res, statistics = c("AIC", "BIC", "SABIC", "Entropy", "BLRT_p"))
plot_profiles(lpa_res[[3]])`,
    codePython: `# Gaussian Mixture / LPA Enumeration in Python (scikit-learn)
import pandas as pd
from sklearn.mixture import GaussianMixture

df = pd.read_csv("lpa_indicators.csv")[["ind1", "ind2", "ind3", "ind4", "ind5"]].dropna()
for k in range(1, 6):
    gmm = GaussianMixture(n_components=k, covariance_type="diag", n_init=20, random_state=42).fit(df)
    print(f"K={k} | AIC={gmm.aic(df):.1f} | BIC={gmm.bic(df):.1f}")`,
    codeStata: `* Latent Profile Analysis in Stata (gsem)
import delimited "lpa_indicators.csv", clear
gsem (ind1 ind2 ind3 ind4 ind5 <- _cons), lclass(C 3)
estat lcgof
estat lcmean`,
    tableTemplateTitleVi: "Mẫu Bảng So sánh Chỉ số Khớp Mô hình LPA (K = 1..5)",
    tableTemplateTitleEn: "LPA Class Enumeration Fit Table (K = 1..5)",
    tableTemplateTitleZh: "LPA 潜在剖面模型拟合对比表（K = 1..5）",
    tableTemplateMarkdown: `| Classes (K) | LogL | AIC | BIC | SABIC | Entropy | BLRT p | Smallest Class (%) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | -3412.5 | 6845.0 | 6887.9 | 6856.2 | — | — | 100.0% |
| 2 | -3198.1 | 6428.2 | 6496.9 | 6446.1 | 0.84 | < .001 | 38.2% |
| **3 (Selected)** | **-3084.6** | **6213.2** | **6307.6** | **6237.8** | **0.88** | **< .001** | **19.5%** |
| 4 | -3069.2 | 6194.4 | 6314.5 | 6225.7 | 0.79 | 0.142 | 4.1% |`,
    sampleDesignId: "cb-sem",
    robustnessSuiteVi: [
      "So sánh cấu trúc phương sai-hiệp phương sai (Profiles 1–4 trong tidyLPA / Mplus) và tăng random starts để tránh cực trị cục bộ.",
      "Dùng quy trình 3 bước chỉnh sai số phân loại (R3STEP / BCH) khi liên kết hồ sơ với biến tiền đề và biến kết quả.",
      "Kiểm tra tính ổn định chéo (Cross-validation split-half) xem cấu trúc K hồ sơ có lặp lại trên 2 nửa mẫu độc lập hay không.",
    ],
    robustnessSuiteEn: [
      "Compare variance-covariance specifications with high random starts to prevent local maxima.",
      "Apply bias-adjusted 3-step auxiliary testing (R3STEP / BCH) for antecedents and distal outcomes.",
      "Verify split-half cross-validation stability of the K-profile solution.",
    ],
    robustnessSuiteZh: [
      "比较不同方差-协方差设定并提高随机初始点数量，防止陷入局部最优。",
      "使用三步偏差校正法（R3STEP / BCH）检验前因与结果变量。",
      "通过随机对半交叉验证检验 K 剖面结构的稳定性。",
    ],
    radarScores: { causal: 45, predictive: 82, sampleEfficiency: 68, aiLeverage: 76 },
    hybridPairVi: "Kết hợp **FIMIX-PLS / LPA + PLS-SEM** để xử lý triệt để câu hỏi của Reviewer về bất đồng nhất ẩn.",
    hybridPairEn: "Pair **FIMIX-PLS / LPA + PLS-SEM** to resolve reviewer concerns about unobserved heterogeneity.",
    hybridPairZh: "结合 **FIMIX-PLS / LPA + PLS-SEM**，系统回应审稿人关于未观测异质性的质疑。",
  },
  "bayesian-modeling": {
    codeR: `# Bayesian Hierarchical Regression in R (brms) with WAMBS Checks
library(brms); library(bayestestR)
df <- read.csv("bayesian_data.csv")
priors <- c(prior(normal(0, 1), class = "b"), prior(exponential(1), class = "sd"))
fit <- brm(Y ~ X1 + X2 + (1 | group_id), data = df, prior = priors,
           chains = 4, iter = 4000, warmup = 1000, seed = 42,
           control = list(adapt_delta = 0.95))
summary(fit); describe_posterior(fit, ci = 0.95)
pp_check(fit, ndraws = 50); loo(fit)`,
    codePython: `# Bayesian Linear Regression in Python (PyMC + ArviZ)
import pymc as pm, arviz as az, pandas as pd

df = pd.read_csv("bayesian_data.csv")
with pm.Model():
    b0 = pm.Normal("b0", 0, 2)
    b1 = pm.Normal("b1", 0, 1)
    sigma = pm.Exponential("sigma", 1)
    pm.Normal("Y", mu=b0 + b1 * df["X1"], sigma=sigma, observed=df["Y"])
    idata = pm.sample(2000, tune=1000, chains=4, random_seed=42)
print(az.summary(idata, hdi_prob=0.95))`,
    codeStata: `* Bayesian Regression with MCMC Diagnostics in Stata
import delimited "bayesian_data.csv", clear
bayes, prior({y:x1}, normal(0,1)) mcmcsize(4000) burnin(1000) nchains(4) rseed(42): reg y x1 x2
bayesstats grubin`,
    sampleDesignId: "regression-hlm",
    robustnessSuiteVi: [
      "Thực hiện kiểm tra độ nhạy Prior (Prior Sensitivity Analysis) giữa Weakly Informative, Skeptical và Informative priors.",
      "Báo cáo đầy đủ R-hat ≤ 1.01, Bulk/Tail ESS ≥ 400, Trace Plots và Posterior Predictive Checks (PPC).",
      "So sánh mô hình cạnh tranh bằng LOO-CV (ELPD difference) hoặc Bayes Factor ($BF_{10}$).",
    ],
    robustnessSuiteEn: [
      "Conduct Prior Sensitivity Analysis across weakly informative, skeptical, and informative priors.",
      "Report R-hat ≤ 1.01, Bulk/Tail ESS ≥ 400, trace diagnostics, and Posterior Predictive Checks (PPC).",
      "Compare competing specifications via LOO-CV (ELPD difference) or Bayes Factors ($BF_{10}$).",
    ],
    robustnessSuiteZh: [
      "开展先验敏感性分析，对比弱信息先验、怀疑先验与信息先验下的后验稳定性。",
      "完整报告 R-hat ≤ 1.01、Bulk/Tail ESS ≥ 400 与后验预测检验（PPC）。",
      "使用 LOO-CV 或贝叶斯因子（BF10）比较竞争模型。",
    ],
    radarScores: { causal: 65, predictive: 86, sampleEfficiency: 88, aiLeverage: 82 },
    hybridPairVi: "Kết hợp **Bayesian Modeling + Meta-Analysis** để dùng kết quả tổng hợp trước làm Informative Prior có cơ sở khoa học.",
    hybridPairEn: "Pair **Bayesian Modeling + Meta-Analysis** to anchor informative priors in prior empirical syntheses.",
    hybridPairZh: "结合 **贝叶斯建模与元分析**，以既有元分析结果作为科学依据设定信息先验。",
  },
  "q-methodology": {
    codeR: `# Q-Methodology By-Person Factor Analysis in R (qmethod)
library(qmethod)
# Rows = Q-statements (e.g. 42), Columns = Participants (e.g. 36)
q_mat <- read.csv("q_sorts_matrix.csv", row.names = 1)
res <- qmethod(q_mat, nfactors = 3, rotation = "varimax")
summary(res)
res$zsc_n # Factor arrays (-4 to +4)
res$qdc   # Distinguishing & consensus statements`,
    codePython: `# Q-Sort By-Person Correlation Matrix Check (Python)
import pandas as pd
q_mat = pd.read_csv("q_sorts_matrix.csv", index_col=0)
# Check forced-distribution row/column integrity before KADE / R qmethod
print("Statements (Q-set):", q_mat.shape[0], "| Participants (P-set):", q_mat.shape[1])
print("Mean sort sum (should be ~0):", q_mat.sum(axis=0).mean())`,
    codeStata: `* Verify Q-Sort Column Balance
import delimited "q_sorts_matrix.csv", clear
summarize p1-p10`,
    sampleDesignId: "qualitative",
    robustnessSuiteVi: [
      "So sánh giải pháp 2, 3, 4 nhân tố theo Humphrey's rule, Eigenvalue ≥ 1.00, số Q-sort tải thuần túy và tính rõ nét định tính.",
      "Kiểm tra độ ổn định giữa Centroid vs. PCA và Varimax vs. xoay thủ công có lý do lý thuyết.",
      "Đối chiếu toàn bộ Distinguishing & Consensus Statements với dữ liệu phỏng vấn giải thích sau Q-sort.",
    ],
    robustnessSuiteEn: [
      "Compare 2-, 3-, and 4-factor solutions via Humphrey's rule, eigenvalues ≥ 1.00, pure loaders, and qualitative coherence.",
      "Check stability across Centroid vs. PCA extraction and Varimax vs. judgmental rotation.",
      "Triangulate distinguishing/consensus statements with post-sort qualitative interviews.",
    ],
    robustnessSuiteZh: [
      "依据 Humphrey 规则、特征值 ≥ 1.00、纯载荷人数及质性可解释性对比 2–4 因子解。",
      "核对质心法/主成分提取与 Varimax 旋转下的因子结构稳定性。",
      "将区分性/共识性陈述与排序后深度访谈记录全面三角互证。",
    ],
    radarScores: { causal: 38, predictive: 42, sampleEfficiency: 92, aiLeverage: 74 },
    hybridPairVi: "Kết hợp **Q-Methodology → Survey** (dùng các phát biểu phân hóa mạnh làm biến đo để khảo sát tỷ lệ phổ biến trên mẫu lớn).",
    hybridPairEn: "Follow **Q-Methodology → Large-N Survey** to test the population prevalence of discovered viewpoints.",
    hybridPairZh: "采用 **Q 方法论 → 大样本问卷**，用强区分性陈述检验各类观点的总体分布比例。",
  },
};

export function getMethodCodePack(slug: string): MethodCodeAndQ1Pack {
  const override = METHOD_CODE_PACKS[slug];
  if (!override) return DEFAULT_PACK;
  return {
    ...DEFAULT_PACK,
    ...override,
    radarScores: override.radarScores ?? DEFAULT_PACK.radarScores,
  };
}
