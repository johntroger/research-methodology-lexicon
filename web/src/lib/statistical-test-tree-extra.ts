import { tx, type SupportedLanguage } from "@/lib/i18n";
import type {
  StatisticalTestItem,
  AnalysisGoal,
  DvScaleType,
  DataStructureType,
  AssumptionProfile,
} from "@/lib/statistical-test-tree";

export interface DecisionTreePreset {
  id: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  goal: AnalysisGoal;
  dvType: DvScaleType;
  structure: DataStructureType;
  assumption: AssumptionProfile;
}

export const DECISION_TREE_PRESETS: DecisionTreePreset[] = [
  {
    id: "ab-conversion",
    labelVi: "A/B Test Tỷ lệ Chuyển đổi (0/1)",
    labelEn: "A/B Conversion Rate (0/1)",
    labelZh: "A/B 转化率检验 (0/1)",
    goal: "compare-groups",
    dvType: "binary",
    structure: "independent-2",
    assumption: "parametric",
  },
  {
    id: "skewed-likert",
    labelVi: "Điểm Likert Lệch chuẩn (2 nhóm)",
    labelEn: "Skewed Likert Score (2 Groups)",
    labelZh: "偏态 Likert 得分（两组对比）",
    goal: "compare-groups",
    dvType: "ordinal",
    structure: "independent-2",
    assumption: "non-parametric",
  },
  {
    id: "pre-post-panel",
    labelVi: "Đo lặp Nhiều sóng (Mixed-Effects)",
    labelEn: "Multi-Wave Repeated Measures",
    labelZh: "多波次重复测量（混合效应）",
    goal: "compare-groups",
    dvType: "continuous",
    structure: "paired-repeated",
    assumption: "parametric",
  },
  {
    id: "patents-zeros",
    labelVi: "Bằng sáng chế / Số đếm nhiều số 0",
    labelEn: "Patents / Count with Excess Zeros",
    labelZh: "专利/计数数据（含大量零值）",
    goal: "predict-model",
    dvType: "count",
    structure: "cross-sectional-multi",
    assumption: "non-parametric",
  },
  {
    id: "nominal-choice",
    labelVi: "Lựa chọn Nhiều Nhãn (3+ hạng mục)",
    labelEn: "Multi-Category Choice (3+ Nominal)",
    labelZh: "多类别无序选择（3 类及以上）",
    goal: "predict-model",
    dvType: "categorical",
    structure: "cross-sectional-multi",
    assumption: "parametric",
  },
  {
    id: "staggered-did",
    labelVi: "Cú sốc Chính sách Lệch pha (Panel DID)",
    labelEn: "Staggered Policy Shock (Panel DID)",
    labelZh: "交错政策冲击 (Panel DID)",
    goal: "causal-panel",
    dvType: "continuous",
    structure: "panel-nested",
    assumption: "endogenous",
  },
  {
    id: "endog-2sls",
    labelVi: "Biến X Nội sinh (IV / 2SLS)",
    labelEn: "Endogenous Predictor (IV / 2SLS)",
    labelZh: "内生解释变量 (IV / 2SLS)",
    goal: "causal-panel",
    dvType: "continuous",
    structure: "cross-sectional-multi",
    assumption: "endogenous",
  },
  {
    id: "survival-churn",
    labelVi: "Thời gian Sống còn / Rời bỏ (Cox)",
    labelEn: "Time-to-Churn / Survival (Cox)",
    labelZh: "留存/流失生存时间分析 (Cox)",
    goal: "predict-model",
    dvType: "time-to-event",
    structure: "cross-sectional-multi",
    assumption: "non-parametric",
  },
];

/** 8 additional modern Q1 & AI-era statistical tests (expanding catalog from 13 -> 21) */
export const EXTRA_STATISTICAL_TESTS: StatisticalTestItem[] = [
  {
    id: "quantile-regression",
    nameVi: "Hồi quy Phân vị (Quantile Regression — 10th / 50th / 90th)",
    nameEn: "Quantile Regression (10th / 50th / 90th Percentiles)",
    nameZh: "分位数回归 (Quantile Regression)",
    goals: ["predict-model", "association"],
    dvTypes: ["continuous"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["non-parametric"],
    whenToUseVi:
      "Dùng khi Y phân phối lệch nặng, nhiều ngoại lai hoặc tác động của X khác nhau mạnh ở nhóm thấp (Q10), trung vị (Q50) và nhóm dẫn đầu (Q90).",
    whenToUseEn:
      "Use when Y is heavily skewed/heavy-tailed or when X's effect varies across the lower (Q10), median (Q50), and upper (Q90) tails.",
    whenToUseZh:
      "当因变量严重偏态、多离群值，或自变量 X 在低分位 (Q10)、中位数 (Q50) 与高分位 (Q90) 效应存在显著异质性时使用。",
    assumptionsCheckVi: [
      "Không yêu cầu phân phối chuẩn phần dư hay phương sai đồng nhất.",
      "Dùng Bootstrap SE (xy / wild bootstrap) để suy luận khoảng tin cậy chính xác.",
      "Kiểm định Wald so sánh độ dốc giữa Q10 và Q90 để chứng minh dị biệt phân vị.",
    ],
    assumptionsCheckEn: [
      "Requires no residual normality or homoscedasticity.",
      "Use pair/wild bootstrap SEs for valid finite-sample inference.",
      "Run inter-quantile Wald tests (Q90 vs. Q10) to prove distributional heterogeneity.",
    ],
    assumptionsCheckZh: [
      "无需残差正态或同方差假设。",
      "使用 Bootstrap 标准误以保证有限样本稳健推断。",
      "报告 Q90 与 Q10 斜率差异检验以证实分位异质性。",
    ],
    codeR: `library(quantreg)\nfit_q <- rq(Y ~ X + Z1 + Z2, tau = c(0.10, 0.50, 0.90), data = df)\nsummary(fit_q, se = "boot", R = 1000)`,
    codeStata: `sqreg Y X Z1 Z2, quantiles(.10 .50 .90) reps(1000)\ntest [q10]X = [q90]X`,
    codePython: `import statsmodels.formula.api as smf\nfor q in [0.10, 0.50, 0.90]:\n    print(q, smf.quantreg("Y ~ X + Z1 + Z2", df).fit(q=q).summary().tables[1])`,
    apaTemplateVi:
      "Hồi quy phân vị (1,000 bootstrap) cho thấy X có tác động mạnh hơn rõ rệt ở phân vị thứ 90 (b = .64, p < .001) so với phân vị thứ 10 (b = .18, p = .042).",
    apaTemplateEn:
      "Quantile regression (1,000 bootstraps) showed a substantially stronger effect of X at the 90th percentile (b = .64, p < .001) than at the 10th percentile (b = .18, p = .042).",
    apaTemplateZh:
      "分位数回归（1,000 次 Bootstrap）表明，X 在第 90 分位数的效应（b = .64, p < .001）显著高于第 10 分位数（b = .18, p = .042）。",
    dictSlug: "skewness-and-kurtosis",
    methodSlug: "multivariate-multilevel-regression",
  },
  {
    id: "multinomial-mixed-logit",
    nameVi: "Multinomial / Mixed Logit (Đa phân loại & Lựa chọn Rời rạc)",
    nameEn: "Multinomial / Mixed Logit (Nominal Choice 3+ Categories)",
    nameZh: "多元 / 混合 Logit 模型（多分类离散选择）",
    goals: ["predict-model", "compare-groups"],
    dvTypes: ["categorical"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["parametric", "non-parametric"],
    whenToUseVi:
      "Dùng khi biến phụ thuộc Y là danh mục không có thứ tự từ 3 nhóm trở lên (VD: chọn thương hiệu A/B/C, chọn kênh bán hàng); ưu tiên Mixed Logit khi có lặp lựa chọn theo cá nhân.",
    whenToUseEn:
      "Use when Y has 3+ unordered nominal categories (brand/channel choice); upgrade to Mixed Logit when respondents make repeated choices or IIA fails.",
    whenToUseZh:
      "适用于 3 类及以上无序多分类因变量（如品牌或渠道选择）；若存在重复选择或违背 IIA 假设，则升级为混合 Logit。",
    assumptionsCheckVi: [
      "Kiểm định giả định IIA (Hausman-McFadden); nếu vi phạm chuyển sang Mixed Logit (`apollo`).",
      "Báo cáo Average Marginal Effects (AME) thay vì chỉ báo cáo log-odds thô.",
      "Đảm bảo đủ số quan sát mỗi hạng mục (EPV >= 10).",
    ],
    assumptionsCheckEn: [
      "Check IIA assumption; relax via Mixed Logit (`apollo`) if violated.",
      "Report Average Marginal Effects (AMEs) alongside relative risk ratios.",
      "Ensure adequate events per category (EPV >= 10).",
    ],
    assumptionsCheckZh: [
      "检验 IIA 假设，违背时改用混合 Logit (`apollo`)。",
      "报告平均边际效应 (AME) 而非仅报告对数优势比。",
      "确保各类别样本充足（EPV >= 10）。",
    ],
    codeR: `library(nnet)\nlibrary(marginaleffects)\nfit <- multinom(Y ~ X + Z1 + Z2, data = df)\navg_slopes(fit, variables = "X")`,
    codeStata: `mlogit Y X Z1 Z2, baseoutcome(1) vce(cluster id)\nmargins, dydx(X)`,
    codePython: `import statsmodels.formula.api as smf\nfit = smf.mnlogit("Y ~ X + Z1 + Z2", data=df).fit()\nprint(fit.get_margeff().summary())`,
    apaTemplateVi:
      "Mô hình Multinomial Logit cho thấy tăng 1 đơn vị X làm tăng xác suất biên chọn phương án B thêm 8.4 điểm phần trăm (AME = 0.084, SE = 0.021, p < .001).",
    apaTemplateEn:
      "Multinomial Logit estimation indicated that a one-unit increase in X raised the predicted probability of choosing Option B by 8.4 percentage points (AME = 0.084, SE = 0.021, p < .001).",
    apaTemplateZh:
      "多元 Logit 结果表明，X 每增加 1 个单位使选择方案 B 的平均边际概率上升 8.4 个百分点（AME = 0.084, SE = 0.021, p < .001）。",
    dictSlug: "mixed-logit-willingness-to-pay",
    methodSlug: "discrete-choice-conjoint",
  },
  {
    id: "zero-inflated-hurdle",
    nameVi: "Zero-Inflated Negative Binomial (ZINB) / Hurdle Model",
    nameEn: "Zero-Inflated Negative Binomial (ZINB) / Hurdle",
    nameZh: "零膨胀负二项回归 (ZINB) / 跨栏模型",
    goals: ["predict-model"],
    dvTypes: ["count"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["non-parametric"],
    whenToUseVi:
      "Dùng cho biến số đếm có tỷ lệ giá trị 0 cực lớn (VD: > 50% doanh nghiệp có 0 bằng sáng chế, 0 sự cố vi phạm) kết hợp quá phân tán (Variance >> Mean).",
    whenToUseEn:
      "Use for count outcomes with structural excess zeros (e.g., > 50% zero patents or complaints) plus overdispersion (Variance >> Mean).",
    whenToUseZh:
      "适用于存在大量结构性零值（如超 50% 企业专利数为 0）且伴有过度离散的非负计数数据。",
    assumptionsCheckVi: [
      "So sánh AIC/BIC & Vuong/DHARMa residual check giữa Poisson, NegBin và ZINB/Hurdle.",
      "Tách bạch giải thích 2 cơ chế: xác suất vượt qua số 0 (Logit) và cường độ đếm dương (IRR).",
      "Kiểm tra overdispersion chính thức trước khi chọn ZINB thay vì ZIP.",
    ],
    assumptionsCheckEn: [
      "Benchmark Poisson vs. NegBin vs. ZINB/Hurdle via AIC/BIC and DHARMa residual diagnostics.",
      "Interpret both parts explicitly: zero-hurdle probability (Logit) and positive count intensity (IRR).",
      "Verify overdispersion before preferring ZINB over ZIP.",
    ],
    assumptionsCheckZh: [
      "通过 AIC/BIC 与 DHARMa 残差检验对比 Poisson、NegBin 与 ZINB。",
      "分别解读“跨越零值概率 (Logit)”与“正计数强度 (IRR)”两阶段机制。",
      "先检验过度离散再决定选用 ZINB 而非 ZIP。",
    ],
    codeR: `library(glmmTMB)\nfit_zinb <- glmmTMB(Y ~ X + Z1 + (1 | id), ziformula = ~ X + Z1, family = nbinom2, data = df)\nsummary(fit_zinb)`,
    codeStata: `zinb Y X Z1 Z2, inflate(X Z1) vce(cluster id) irr`,
    codePython: `import statsmodels.api as sm\nfit = sm.ZeroInflatedNegativeBinomialP(y, X, exog_infl=X).fit()\nprint(fit.summary())`,
    apaTemplateVi:
      "Mô hình ZINB cho thấy X vừa giảm xác suất rơi vào nhóm không có sáng chế (OR = 0.62, p = .008) vừa tăng số sáng chế kỳ vọng lên 1.34 lần (IRR = 1.34, p < .001).",
    apaTemplateEn:
      "The ZINB model showed that X lowered the odds of structural zeros (OR = 0.62, p = .008) and increased expected positive counts by 34% (IRR = 1.34, p < .001).",
    apaTemplateZh:
      "ZINB 模型显示，X 显著降低结构性零值发生比（OR = 0.62, p = .008），并使正计数预期提升 34%（IRR = 1.34, p < .001）。",
    dictSlug: "events-per-variable-epv",
    methodSlug: "multivariate-multilevel-regression",
  },
  {
    id: "mixed-effects-repeated",
    nameVi: "Linear Mixed-Effects Model (LMM / HLM cho Đo lặp & Phân cụm)",
    nameEn: "Linear Mixed-Effects Model (LMM / HLM — Modern RM-ANOVA)",
    nameZh: "线性混合效应模型 (LMM / HLM — 现代重复测量方案)",
    goals: ["compare-groups", "predict-model"],
    dvTypes: ["continuous"],
    structures: ["paired-repeated", "panel-nested"],
    assumptions: ["parametric"],
    whenToUseVi:
      "Thay thế chuẩn Q1 cho Repeated-Measures ANOVA cũ: xử lý mượt dữ liệu thiếu ở một vài thời điểm đo, biến kiểm soát thay đổi theo thời gian và cấu trúc lồng nhiều cấp.",
    whenToUseEn:
      "Modern Q1 replacement for legacy RM-ANOVA: handles missing waves without listwise deletion, time-varying covariates, and nested random slopes.",
    whenToUseZh:
      "替代传统重复测量方差分析的 Q1 标杆：无需整行删失即可处理波次缺失、支持时变协变量与随机斜率。",
    assumptionsCheckVi: [
      "Báo cáo ICC và Design Effect (DEFF) từ mô hình Null trước khi thêm biến giải thích.",
      "Dùng ước lượng REML kèm bậc tự do Kenward-Roger hoặc Satterthwaite (`lmerTest`).",
      "Kiểm tra phân tách hiệu ứng nội nhóm vs. liên nhóm (Group-Mean Centering).",
    ],
    assumptionsCheckEn: [
      "Report Null-model ICC and Design Effect (DEFF) to justify multilevel structure.",
      "Estimate via REML with Satterthwaite or Kenward-Roger degrees of freedom (`lmerTest`).",
      "Use group-mean centering to separate within-unit from between-unit effects.",
    ],
    assumptionsCheckZh: [
      "先报告零模型 ICC 与设计效应 (DEFF) 论证多层次结构必要性。",
      "采用 REML 配合 Satterthwaite 或 Kenward-Roger 自由度 (`lmerTest`)。",
      "使用组均值中心化严格分离组内与组间效应。",
    ],
    codeR: `library(lme4)\nlibrary(lmerTest)\nfit <- lmer(Y ~ X * time + Z1 + (1 + time | id), data = df, REML = TRUE)\nsummary(fit)`,
    codeStata: `mixed Y c.X##i.time Z1 || id: time, reml dfmethod(satterthwaite)`,
    codePython: `import statsmodels.formula.api as smf\nfit = smf.mixedlm("Y ~ X * time + Z1", df, groups=df["id"], re_formula="~time").fit()\nprint(fit.summary())`,
    apaTemplateVi:
      "Mô hình tuyến tính hỗn hợp (REML, ICC = .31) cho thấy tương tác X × Thời gian có ý nghĩa thống kê (b = 0.44, SE = 0.11, t(184) = 4.00, p < .001).",
    apaTemplateEn:
      "A linear mixed-effects model (REML, ICC = .31) revealed a significant X × Time interaction (b = 0.44, SE = 0.11, t(184) = 4.00, p < .001).",
    apaTemplateZh:
      "线性混合效应模型（REML，ICC = .31）表明，X × 时间交互项具有高度统计显著性（b = 0.44, SE = 0.11, t(184) = 4.00, p < .001）。",
    dictSlug: "hierarchical-linear-modeling-hlm",
    methodSlug: "multivariate-multilevel-regression",
  },
  {
    id: "fractional-logit",
    nameVi: "Fractional Logit / Beta Regression (Biến Tỷ lệ trong [0, 1])",
    nameEn: "Fractional Logit / Beta Regression (Bounded [0, 1] Proportions)",
    nameZh: "分数 Logit / Beta 回归（有界比例 [0, 1] 变量）",
    goals: ["predict-model"],
    dvTypes: ["continuous"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["non-parametric"],
    whenToUseVi:
      "Dùng khi Y là tỷ lệ phần trăm bị chặn chặt trong [0, 1] (VD: thị phần, tỷ lệ giữ chân, tỷ lệ sở hữu, điểm ESG chuẩn hóa) — OLS thường dự báo vượt ra ngoài [0, 1].",
    whenToUseEn:
      "Use when Y is a bounded proportion in [0, 1] (market share, retention rate, normalized ESG index) where OLS yields impossible predictions outside [0, 1].",
    whenToUseZh:
      "适用于严格有界于 [0, 1] 的比例型因变量（如市场份额、留存率、归一化 ESG 得分），避免 OLS 预测越界。",
    assumptionsCheckVi: [
      "Fractional Logit (Papke & Wooldridge, 1996) xử lý trực tiếp giá trị biên 0 và 1 chính xác.",
      "Luôn dùng sai số chuẩn vững (Cluster/HC3 SE) và báo cáo Average Marginal Effects.",
      "Nếu Y nằm chặt trong (0, 1) không có 0/1, có thể đối chiếu thêm Beta Regression (`betareg`).",
    ],
    assumptionsCheckEn: [
      "Papke & Wooldridge (1996) Fractional Logit naturally accommodates exact 0 and 1 boundaries.",
      "Always pair with robust/clustered SEs and report Average Marginal Effects.",
      "Cross-check with Beta Regression (`betareg`) if observations lie strictly in (0, 1).",
    ],
    assumptionsCheckZh: [
      "Papke & Wooldridge (1996) 分数 Logit 可自然处理精确 0 与 1 边界值。",
      "必须配合聚类稳健标准误并报告平均边际效应 (AME)。",
      "若样本严格位于开区间 (0, 1)，可辅以 Beta 回归交叉验证。",
    ],
    codeR: `library(fixest)\nlibrary(marginaleffects)\nfit_fl <- feglm(Y ~ X + Z1 + Z2, family = quasibinomial("logit"), data = df, cluster = ~id)\navg_slopes(fit_fl, variables = "X")`,
    codeStata: `fracreg logit Y X Z1 Z2, vce(cluster id)\nmargins, dydx(X)`,
    codePython: `import statsmodels.api as sm\nfit = sm.GLM(y, X, family=sm.families.Binomial()).fit(cov_type="HC3")\nprint(fit.summary())`,
    apaTemplateVi:
      "Ước lượng Fractional Logit (Papke & Wooldridge, 1996) chỉ ra X làm tăng tỷ lệ Y trung bình thêm 5.2 điểm phần trăm (AME = 0.052, SE = 0.014, p < .001).",
    apaTemplateEn:
      "Fractional Logit estimation (Papke & Wooldridge, 1996) showed that X increased the bounded proportion Y by 5.2 percentage points (AME = 0.052, SE = 0.014, p < .001).",
    apaTemplateZh:
      "分数 Logit 估计（Papke & Wooldridge, 1996）表明，X 使有界比例变量 Y 平均上升 5.2 个百分点（AME = 0.052, SE = 0.014, p < .001）。",
    dictSlug: "average-marginal-effects-ame",
    methodSlug: "multivariate-multilevel-regression",
  },
  {
    id: "rdd-local-linear",
    nameVi: "Hồi quy Gián đoạn Cục bộ (Sharp / Fuzzy RDD — `rdrobust`)",
    nameEn: "Local Linear Regression Discontinuity (Sharp / Fuzzy RDD)",
    nameZh: "局部线性断点回归 (Sharp / Fuzzy RDD — `rdrobust`)",
    goals: ["causal-panel"],
    dvTypes: ["continuous", "binary"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["endogenous", "non-parametric"],
    whenToUseVi:
      "Dùng khi quy tắc gán can thiệp dựa trên một ngưỡng cắt cứng hoặc xác suất nhảy vọt tại điểm c (ngưỡng điểm tín dụng, ngưỡng quy mô SME, biên giới địa lý).",
    whenToUseEn:
      "Use when treatment assignment jumps deterministically (Sharp) or probabilistically (Fuzzy) at a known running-variable cutoff c.",
    whenToUseZh:
      "当干预资格在驱动变量阈值 c 处发生确定性或概率性跃升时（如信贷评分门槛、政策边界），采用局部线性断点回归识别 LATE。",
    assumptionsCheckVi: [
      "Kiểm định mật độ CJM (`rddensity`, p >= 0.10) chứng minh không thao túng ngưỡng.",
      "Ước lượng Local Linear (p = 1) với MSE-optimal bandwidth & Robust Bias-Corrected CI.",
      "Bổ sung Donut-hole, Placebo cutoffs và kiểm định liên tục biến nền tại ngưỡng.",
    ],
    assumptionsCheckEn: [
      "Run CJM density test (`rddensity`, p >= 0.10) to rule out cutoff manipulation.",
      "Use Local Linear (p = 1), MSE-optimal bandwidth, and Robust Bias-Corrected CIs.",
      "Report Donut-hole, placebo cutoffs, and baseline covariate smoothness.",
    ],
    assumptionsCheckZh: [
      "执行 CJM 密度检验 (`rddensity`, p >= 0.10) 排除断点操纵。",
      "使用局部线性 (p = 1)、MSE 最优带宽与稳健偏误校正置信区间。",
      "补充甜甜圈检验、安慰剂断点与基线协变量平滑检验。",
    ],
    codeR: `library(rdrobust)\nlibrary(rddensity)\nsummary(rddensity(df$running_var, c = 0))\nsummary(rdrobust(df$Y, df$running_var, c = 0, p = 1, kernel = "triangular"))`,
    codeStata: `rddensity running_var, c(0)\nrdrobust Y running_var, c(0) p(1) kernel(triangular) bwselect(mserd)`,
    codePython: `from rdrobust import rdrobust\nprint(rdrobust(y=df["Y"], x=df["running_var"], c=0, p=1, kernel="triangular"))`,
    apaTemplateVi:
      "Ước lượng RDD cục bộ bậc 1 (băng thông MSE-optimal, rddensity p = .44) ghi nhận bước nhảy nhân quả tại ngưỡng là τ = 0.38 (Robust BC 95% CI [0.15, 0.61], p = .001).",
    apaTemplateEn:
      "Local linear RDD estimation (MSE-optimal bandwidth; CJM density p = .44) identified a cutoff jump of τ = 0.38 (Robust BC 95% CI [0.15, 0.61], p = .001).",
    apaTemplateZh:
      "局部线性断点回归（MSE 最优带宽，CJM 密度检验 p = .44）识别出断点处局部因果跳跃 τ = 0.38（稳健 95% CI [0.15, 0.61], p = .001）。",
    dictSlug: "regression-discontinuity-design-rdd",
    methodSlug: "regression-discontinuity-design",
  },
  {
    id: "iv-2sls-weakiv",
    nameVi: "Biến Công cụ 2SLS + Khoảng tin cậy Anderson-Rubin (Weak-IV Robust)",
    nameEn: "Instrumental Variables (2SLS) + Anderson-Rubin Weak-IV CI",
    nameZh: "工具变量两阶段最小二乘 (2SLS + Anderson-Rubin 稳健区间)",
    goals: ["causal-panel"],
    dvTypes: ["continuous", "binary"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["endogenous"],
    whenToUseVi:
      "Dùng khi biến X bị nội sinh nghiêm trọng (biến bỏ sót U, nhân quả ngược) và có biến công cụ Z ngoại sinh mạnh (cú sốc chính sách, Shift-Share Bartik, Judge Leniency).",
    whenToUseEn:
      "Use when X is severely endogenous (OVB or reverse causality) and a credible exogenous instrument Z exists (natural shock, Shift-Share, examiner leniency).",
    whenToUseZh:
      "当 X 存在严重遗漏变量或双向因果内生性，且具备可信外生工具变量 Z（自然冲击、Shift-Share、评审宽松度）时使用。",
    assumptionsCheckVi: [
      "Báo cáo Olea-Pflueger Effective F (>= 23.1; >= 104.7 theo Lee et al., 2022) & Anderson-Rubin CI.",
      "Bảo vệ Exclusion Restriction bằng Zero-First-Stage Placebo hoặc Conley Plausibly Exogenous.",
      "Luôn trình bày song song OLS, Reduced-Form, First-Stage và 2SLS.",
    ],
    assumptionsCheckEn: [
      "Report Olea-Pflueger Effective F (>= 23.1; >= 104.7 per Lee et al., 2022) and Anderson-Rubin CIs.",
      "Defend exclusion via Zero-First-Stage placebos or Conley plausibly exogenous bounds.",
      "Present OLS, Reduced-Form, First-Stage, and 2SLS side-by-side.",
    ],
    assumptionsCheckZh: [
      "报告 Olea-Pflueger 有效 F 值与 Anderson-Rubin 弱工具稳健置信区间。",
      "借助零一阶段安慰剂或 Conley 近似外生边界论证排他性约束。",
      "并排报告 OLS、简化式、一阶段与 2SLS 结果。",
    ],
    codeR: `library(fixest)\nfit_iv <- feols(Y ~ Z1 | id + year | X ~ Z_iv, data = df, cluster = ~id)\nsummary(fit_iv)\nfitstat(fit_iv, ~ ivf1 + wh)`,
    codeStata: `ivreghdfe Y Z1 (X = Z_iv), absorb(id year) cluster(id) first\nweakivtest`,
    codePython: `from linearmodels.iv import IV2SLS\nres = IV2SLS.from_formula("Y ~ 1 + Z1 + [X ~ Z_iv]", df).fit(cov_type="clustered", clusters=df["id"])\nprint(res.summary)`,
    apaTemplateVi:
      "Ước lượng 2SLS (Olea-Pflueger Effective F = 46.2) cho thấy tác động nhân quả LATE của X lên Y là b = 0.51 (SE = 0.14, p < .001; Anderson-Rubin 95% CI [0.23, 0.79]).",
    apaTemplateEn:
      "2SLS estimation (Olea-Pflueger Effective F = 46.2) yielded a complier LATE of b = 0.51 (SE = 0.14, p < .001; Anderson-Rubin 95% CI [0.23, 0.79]).",
    apaTemplateZh:
      "2SLS 估计（Olea-Pflueger 有效 F = 46.2）识别出依从者局部因果效应 b = 0.51（SE = 0.14, p < .001；AR 95% CI [0.23, 0.79]）。",
    dictSlug: "two-stage-least-squares",
    methodSlug: "instrumental-variables-2sls",
  },
  {
    id: "double-ml-causal-forest",
    nameVi: "Double Machine Learning (DML) & Honest Causal Forest (CATE)",
    nameEn: "Double Machine Learning (DML) & Honest Causal Forest",
    nameZh: "双重机器学习 (DML) 与诚实因果森林 (CATE)",
    goals: ["causal-panel", "predict-model"],
    dvTypes: ["continuous", "binary"],
    structures: ["cross-sectional-multi", "panel-nested"],
    assumptions: ["non-parametric", "endogenous"],
    whenToUseVi:
      "Dùng khi cần kiểm soát hàng chục–hàng trăm hiệp biến phi tuyến/văn bản (DML) hoặc ước lượng tác động nhân quả cá nhân hóa CATE (Honest Causal Forest).",
    whenToUseEn:
      "Use to control high-dimensional nonlinear confounders/embeddings (DML) or estimate heterogeneous individual effects CATE (Honest Causal Forest).",
    whenToUseZh:
      "用于控制高维非线性混杂/文本特征 (DML) 或识别个体条件平均处理效应 CATE（诚实因果森林）。",
    assumptionsCheckVi: [
      "Bắt buộc dùng K-fold Cross-Fitting (K >= 5) & đối chiếu >= 3 nuisance learners (Lasso, RF, XGBoost).",
      "Kiểm định giả định Overlap (0.05 <= e(X) <= 0.95) và DML Omitted-Variable Sensitivity.",
      "Với CATE: kiểm tra `test_calibration` & RATE/AUTOC p < 0.05 trước khi diễn giải phân khúc.",
    ],
    assumptionsCheckEn: [
      "Require K-fold cross-fitting (K >= 5) and benchmark >= 3 nuisance learners (Lasso, RF, Boosting).",
      "Verify propensity overlap (0.05 <= e(X) <= 0.95) and run DML omitted-variable sensitivity.",
      "For CATE, require `test_calibration` and RATE/AUTOC p < 0.05 before interpreting subgroups.",
    ],
    assumptionsCheckZh: [
      "必须采用 K 折交叉拟合 (K >= 5) 并对比 3 类以上干扰学习器。",
      "核验倾向得分重叠度 (0.05-0.95) 并运行 DML 遗漏变量敏感性分析。",
      "解读 CATE 子群体前须通过 `test_calibration` 与 RATE/AUTOC 显著性门槛。",
    ],
    codeR: `library(grf)\ncf <- causal_forest(X = as.matrix(df[, covs]), Y = df$Y, W = df$X, num.trees = 4000, honesty = TRUE)\naverage_treatment_effect(cf)\ntest_calibration(cf)`,
    codeStata: `* Run DoubleML in Stata 18 via ddml:\n* ssc install ddml\nddml init partial, kfolds(5)\nddml E[Y|X]: pystacked Y Z1 Z2\nddml E[D|X]: pystacked X Z1 Z2\nddml crossfit\nddml estimate, robust`,
    codePython: `import doubleml as dml\nfrom sklearn.ensemble import RandomForestRegressor\ndata = dml.DoubleMLData(df, y_col="Y", d_cols="X", x_cols=["Z1", "Z2"])\nfit = dml.DoubleMLPLR(data, RandomForestRegressor(), RandomForestRegressor(), n_folds=5).fit()\nprint(fit.summary)`,
    apaTemplateVi:
      "Ước lượng DoubleML (5-fold repeated cross-fitting, Random Forest) cho kết quả ATE = 0.29 (SE = 0.06, p < .001), nhất quán với Lasso (0.28) và XGBoost (0.30).",
    apaTemplateEn:
      "DoubleML estimation (repeated 5-fold cross-fitting, Random Forest) yielded ATE = 0.29 (SE = 0.06, p < .001), consistent across Lasso (0.28) and Gradient Boosting (0.30).",
    apaTemplateZh:
      "双重机器学习估计（重复 5 折交叉拟合，随机森林）得到 ATE = 0.29（SE = 0.06, p < .001），且与 Lasso (0.28) 及梯度提升树 (0.30) 高度一致。",
    dictSlug: "double-machine-learning",
    methodSlug: "double-causal-ml",
  },
];

/** Effect size & Reviewer-2 trap quick metadata for all 21 tests */
export const TEST_EFFECT_SIZE_MAP: Record<string, string> = {
  "welch-t-test": "Hedges' g / Cohen's d + 95% CI",
  "mann-whitney-u": "Rank-biserial r / Cliff's δ",
  "paired-t-wilcoxon": "Cohen's d_z / Matched-pairs rank r",
  "anova-welch-kruskal": "Omega-squared (ω²) / Epsilon-squared (ε²)",
  "chi-square-fisher": "Cramér's V / Odds Ratio (OR)",
  "pearson-spearman": "Pearson r / Spearman ρ + 95% CI",
  "ols-robust-hlm": "Standardized β / Partial R² / f²",
  "binary-logistic": "Average Marginal Effects (AME) / Odds Ratio",
  "ordinal-logit": "Proportional Odds Ratio / Predicted Probabilities",
  "poisson-negbin": "Incidence Rate Ratio (IRR = exp(β))",
  "tobit-censored": "Unconditional & Conditional Marginal Effects",
  "cox-survival": "Hazard Ratio (HR = exp(β)) + Concordance C",
  "causal-did-iv-panel": "ATT / Event-Study Dynamic β_t + HonestDiD M̄*",
  "quantile-regression": "Quantile Slopes β(τ) across Q10–Q90",
  "multinomial-mixed-logit": "Average Marginal Effects (AME) / WTP",
  "zero-inflated-hurdle": "Zero-Hurdle OR + Positive Count IRR",
  "mixed-effects-repeated": "Marginal & Conditional R² (Nakagawa) + ICC",
  "fractional-logit": "Average Marginal Effects (pp change in [0, 1])",
  "rdd-local-linear": "Cutoff Local LATE (τ) + Robust BC 95% CI",
  "iv-2sls-weakiv": "Complier LATE + Effective F + Anderson-Rubin CI",
  "double-ml-causal-forest": "Doubly-Robust ATE + CATE / RATE (AUTOC)",
};

/** Inject user-entered DV / IV / ID names cleanly into R, Stata, and Python code snippets */
export function personalizeTestCode(
  code: string,
  dvName: string,
  ivName: string,
  idName: string
): string {
  const cleanDv = dvName.trim().replace(/[^A-Za-z0-9_]/g, "");
  const cleanIv = ivName.trim().replace(/[^A-Za-z0-9_]/g, "");
  const cleanId = idName.trim().replace(/[^A-Za-z0-9_]/g, "");
  let out = code;
  if (cleanDv) {
    out = out.replace(/\bY\b/g, cleanDv).replace(/\boutcome\b/g, cleanDv);
  }
  if (cleanIv) {
    out = out.replace(/\bX\b/g, cleanIv).replace(/\bgroup\b/g, cleanIv);
  }
  if (cleanId) {
    out = out.replace(/\bid\b/g, cleanId).replace(/\bfirm_id\b/g, cleanId);
  }
  return out;
}

export function buildTestVerificationPrompt(
  lang: SupportedLanguage,
  test: StatisticalTestItem,
  dvName: string,
  ivName: string,
  idName: string
): string {
  const testName = tx(lang, { vi: test.nameVi, en: test.nameEn, zh: test.nameZh });
  const dv = dvName.trim() || "Y";
  const iv = ivName.trim() || "X";
  const id = idName.trim() || "id";

  return tx(lang, {
    vi: `Tôi dự định dùng phép kiểm định "${testName}" để phân tích tác động của biến "${iv}" lên biến phụ thuộc "${dv}" (đơn vị/cụm: "${id}"). Hãy đóng vai phản biện Q1 tư vấn 4 điểm: (1) Các giả định tiền đề quan trọng nhất cần kiểm tra trước khi chạy; (2) Nếu giả định bị vi phạm thì chuyển sang phương án thay thế/phi tham số nào; (3) Chỉ số kích thước hiệu ứng (effect size) bắt buộc báo cáo kèm p-value; (4) Viết 1 đoạn kiểm định độ bền R/Stata sạch.`,
    en: `I plan to use "${testName}" to analyze the effect of "${iv}" on outcome "${dv}" (cluster/unit: "${id}"). Act as a Q1 reviewer and advise on: (1) key pre-estimation assumptions to verify; (2) exact fallback estimator if assumptions fail; (3) mandatory effect-size metrics alongside p-values; (4) one clean robustness check in R/Stata.`,
    zh: `我计划采用“${testName}”分析变量“${iv}”对因变量“${dv}”（聚类/个体：“${id}”）的影响。请扮演 Q1 审稿人给出 4 项建议：(1) 估计前必检核心假设；(2) 若假设违背应切换的替代/非参数方案；(3) 伴随 p 值必报的效应量指标；(4) 一段规范的 R/Stata 稳健性检验代码。`,
  });
}
