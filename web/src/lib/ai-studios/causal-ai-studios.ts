import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const CAUSAL_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "regression-discontinuity-design": {
    methodSlug: "regression-discontinuity-design",
    accent: "orange",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Hồi quy Gián đoạn (RDD) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Regression Discontinuity Design (RDD) in the AI Era",
      zh: "旗舰专项升级：AI 时代的断点回归设计 (RDD) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến RDD & Sinh Code · Kiểm toán Cattaneo/McCrary · Ranh giới AI · Bộ Prompt 6 Bước",
      en: "4 Applied Modules: RDD Router & Code · Cattaneo/McCrary Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：RDD 选型与代码 · Cattaneo/McCrary 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "regression-discontinuity-design-rdd", label: "RDD ↗" },
      { slug: "fuzzy-rdd", label: "Fuzzy RDD ↗" },
      { slug: "mccrary-density-test", label: "McCrary / CJM ↗" },
      { slug: "bandwidth-selection-in-rdd", label: "MSE Bandwidth ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Thiết kế RDD & Sinh Code", en: "1. RDD Router & Code", zh: "1. RDD 选型与代码" },
      auditor: { vi: "2. Kiểm toán McCrary & Băng thông", en: "2. Density & Bandwidth Auditor", zh: "2. 密度与带宽审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Tác động nhân quả của ngưỡng điểm tín dụng tối thiểu lên xác suất tiếp cận vốn vay SME",
      en: "Causal impact of a strict credit-score cutoff on SME loan approval and firm survival",
      zh: "信用评分准入门槛对中小企业信贷可得性与生存率的因果效应",
    },
    auditReportPrefix: "rdd-credibility-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Độ tin cậy RDD Chuẩn Cattaneo-Idrobo-Titiunik (Q1)",
      en: "Q1 Regression Discontinuity Credibility Audit (Cattaneo-Idrobo-Titiunik)",
      zh: "Q1 断点回归 (RDD) 可信度审计报告",
    },
    routerScenarios: [
      {
        id: "sharp-rdd",
        label: { vi: "Sharp RDD (Tuân thủ 100% tại ngưỡng)", en: "Sharp RDD (Deterministic Cutoff)", zh: "精确断点回归 (Sharp RDD)" },
        summary: {
          vi: "Xác suất nhận can thiệp nhảy từ 0 lên 1 đúng tại điểm cắt c (ví dụ: ngưỡng học bổng, ngưỡng thuế, ngưỡng chấm điểm thuật toán).",
          en: "Treatment probability jumps strictly from 0 to 1 at cutoff c (e.g., algorithmic score cutoff, tax threshold, grant eligibility).",
          zh: "处理概率在断点 c 处严格由 0 跳变至 1（如算法评分阈值、税收门槛、资助资格线）。",
        },
        recommendedEstimator: {
          vi: "Local Linear Regression (p = 1) + MSE-Optimal Bandwidth + Robust Bias-Corrected CI (rdrobust)",
          en: "Local Linear Regression (p = 1) + MSE-Optimal Bandwidth + Robust Bias-Corrected CI (rdrobust)",
          zh: "局部线性回归 (p = 1) + MSE 最优带宽 + 稳健偏误校正置信区间 (rdrobust)",
        },
        robustnessPair: {
          vi: "CJM Density Test (rddensity) + Donut-Hole RDD + Placebo Cutoffs + Covariate Balance tại ngưỡng",
          en: "CJM Density Test (rddensity) + Donut-Hole RDD + Placebo Cutoffs + Baseline Covariate Continuity",
          zh: "CJM 密度检验 (rddensity) + 甜甜圈检验 (Donut-Hole) + 安慰剂断点 + 协变量连续性检验",
        },
        rationale: {
          vi: "Gelman & Imbens (2019) khuyến cáo không dùng đa thức bậc cao toàn cục (p >= 3). Hồi quy cục bộ bậc 1 với nhân tam giác (triangular kernel) và khoảng tin cậy hiệu chỉnh thiên lệch (Calonico, Cattaneo & Titiunik, 2014) là cách làm thường được kỳ vọng ở tạp chí Q1.",
          en: "Gelman & Imbens (2019) warn against high-order global polynomials. Local linear regression (p = 1) with triangular kernel and robust bias-corrected inference (Calonico, Cattaneo & Titiunik, 2014) is commonly expected in Q1 journals.",
          zh: "Gelman 与 Imbens (2019) 警告避免高阶全局多项式；采用三角核局部线性回归 (p = 1) 结合 CCT 稳健偏误校正推断是 Q1 期刊通常期望的做法。",
        },
        pitfallWarning: {
          vi: "Chọn băng thông thủ công để p < 0.05 (bandwidth p-hacking) hoặc dùng biến chạy rời rạc mà không chuyển sang local randomization (rdlocrand).",
          en: "Manually cherry-picking bandwidths to get p < 0.05, or ignoring discrete running variables where local randomization (rdlocrand) is required.",
          zh: "人为挑选带宽以凑出 p < 0.05，或在离散驱动变量情形下忽略局部随机化检验 (rdlocrand)。",
        },
        glossaryLinks: [
          { slug: "sharp-rdd", label: "Sharp RDD ↗" },
          { slug: "bandwidth-selection-in-rdd", label: "Bandwidth ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (rdrobust + rddensity)",
            code: `# Q1 Sharp RDD Pipeline (Cattaneo, Idrobo & Titiunik, 2020)
library(rdrobust)
library(rddensity)

# 1. Manipulation / Sorting Test at cutoff c = 0
dens <- rddensity(X = df$running_var, c = 0)
summary(dens)
rdplotdensity(dens, df$running_var)

# 2. Main Local Linear RDD with MSE-optimal bandwidth & robust BC CI
fit <- rdrobust(y = df$outcome, x = df$running_var, c = 0,
                p = 1, kernel = "triangular", bwselect = "mserd",
                cluster = df$cluster_id)
summary(fit)

# 3. Bandwidth sensitivity (0.5h, 0.75h, 1.0h, 1.25h, 1.5h)
h_opt <- fit$bws[1, 1]
sapply(c(0.5, 0.75, 1, 1.25, 1.5), function(m) {
  rdrobust(df$outcome, df$running_var, c = 0, h = h_opt * m)$Estimate[2]
})`,
          },
          {
            id: "stata",
            label: "Stata (rdrobust)",
            code: `* Q1 Sharp RDD in Stata
* ssc install rdrobust; ssc install rddensity
rddensity running_var, c(0) plot

rdrobust outcome running_var, c(0) p(1) kernel(triangular) bwselect(mserd) vce(cluster cluster_id)
rdplot outcome running_var, c(0) p(1) binselect(esmv)

* Donut-hole robustness (exclude +/- 1% around cutoff)
rdrobust outcome running_var if abs(running_var) > 0.01, c(0) p(1)`,
          },
          {
            id: "python",
            label: "Python (rdrobust)",
            code: `# pip install rdrobust
from rdrobust import rdrobust, rdplot
import pandas as pd

res = rdrobust(y=df["outcome"], x=df["running_var"], c=0, p=1, kernel="triangular", bwselect="mserd")
print(res)
rdplot(y=df["outcome"], x=df["running_var"], c=0, p=1)`,
          },
        ],
      },
      {
        id: "fuzzy-rdd",
        label: { vi: "Fuzzy RDD (Tuân thủ không hoàn hảo / LATE)", en: "Fuzzy RDD (Imperfect Compliance / LATE)", zh: "模糊断点回归 (Fuzzy RDD)" },
        summary: {
          vi: "Vượt ngưỡng c chỉ làm tăng xác suất nhận can thiệp một bước nhảy đáng kể (< 1), đòi hỏi ước lượng 2SLS cục bộ cho nhóm Compliers.",
          en: "Crossing cutoff c causes a discrete jump (< 1) in treatment probability, requiring local 2SLS estimation of the LATE for compliers.",
          zh: "跨过断点 c 仅使处理概率发生显著跃升（小于 1），需采用局部 2SLS 估计依从者局部平均处理效应 (LATE)。",
        },
        recommendedEstimator: {
          vi: "Local Linear Fuzzy RDD (rdrobust fuzzy = D) + First-Stage F-stat & Anderson-Rubin Weak-IV Robustness",
          en: "Local Linear Fuzzy RDD (rdrobust fuzzy = D) + First-Stage F-stat & Weak-IV Robustness",
          zh: "局部线性模糊断点估计 (rdrobust fuzzy = D) + 一阶段 F 检验与弱工具稳健推断",
        },
        robustnessPair: {
          vi: "Báo cáo riêng cả First-Stage, Reduced-Form (ITT) và LATE + kiểm tra tính đơn điệu (Monotonicity)",
          en: "Report First-Stage, Reduced-Form (ITT), and LATE separately + Monotonicity defense",
          zh: "分别报告一阶段、简化式 (ITT) 与 LATE 估计值并论证单调性假设",
        },
        rationale: {
          vi: "Fuzzy RDD tương đương biến công cụ cục bộ ngay tại ngưỡng. Nếu bước nhảy giai đoạn 1 nhỏ (yếu), khoảng tin cậy Wald chuẩn bị sai lệch nghiêm trọng.",
          en: "Fuzzy RDD is equivalent to local IV at the cutoff. If the first-stage jump is weak, standard Wald confidence intervals suffer severe distortion.",
          zh: "模糊断点本质上是断点附近的局部工具变量；若一阶段跃升过弱，常规 Wald 置信区间将严重失真。",
        },
        pitfallWarning: {
          vi: "Diễn giải LATE tại ngưỡng như tác động trung bình toàn tổng thể (ATE) mà không bàn luận ngoại suy ra xa ngưỡng.",
          en: "Interpreting the cutoff-specific complier LATE as a population-wide ATE without addressing external validity away from the cutoff.",
          zh: "将断点处依从者的 LATE 直接等同于总体 ATE，忽略远离断点后的外推局限。",
        },
        glossaryLinks: [
          { slug: "fuzzy-rdd", label: "Fuzzy RDD ↗" },
          { slug: "weak-instruments-problem", label: "Weak IV ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (rdrobust fuzzy)",
            code: `library(rdrobust)
# 1. First-stage discontinuity in treatment uptake D
fs <- rdrobust(y = df$treat_actual, x = df$running_var, c = 0, p = 1)
summary(fs)

# 2. Reduced-form (Intent-to-Treat) discontinuity in Y
rf <- rdrobust(y = df$outcome, x = df$running_var, c = 0, p = 1)
summary(rf)

# 3. Fuzzy RDD (Local IV / LATE)
fuzzy_fit <- rdrobust(y = df$outcome, x = df$running_var, fuzzy = df$treat_actual, c = 0, p = 1)
summary(fuzzy_fit)`,
          },
          {
            id: "stata",
            label: "Stata (rdrobust fuzzy)",
            code: `* Fuzzy RDD: First-stage, Reduced-form, and Local IV
rdrobust treat_actual running_var, c(0) p(1)
rdrobust outcome running_var, c(0) p(1)
rdrobust outcome running_var, c(0) p(1) fuzzy(treat_actual) bwselect(mserd)`,
          },
        ],
      },
      {
        id: "geo-multi-rdd",
        label: { vi: "Geographic / Multi-Cutoff / AI-Extracted Running Var", en: "Geographic / Multi-Cutoff / AI-Extracted Score", zh: "地理/多断点或 AI 提取驱动变量 RDD" },
        summary: {
          vi: "Ranh giới địa lý (ảnh vệ tinh/GIS), nhiều ngưỡng cắt khác nhau, hoặc điểm số chạy trích xuất từ hệ thống AI/thuật toán.",
          en: "Spatial borders (GIS/satellite), multiple institutional cutoffs, or running scores extracted from algorithmic/AI systems.",
          zh: "地理边界（GIS/卫星遥感）、多制度断点，或来自算法/AI 系统的评分驱动变量。",
        },
        recommendedEstimator: {
          vi: "Normalized Multi-Cutoff RDD (rdmulti) hoặc Boundary Fixed Effects + Spatial HAC SE (Conley)",
          en: "Normalized Multi-Cutoff RDD (rdmulti) or Boundary Segment FE + Spatial HAC SEs (Conley)",
          zh: "标准化多断点估计 (rdmulti) 或边界段固定效应 + 空间 HAC 标准误 (Conley)",
        },
        robustnessPair: {
          vi: "Kiểm định sai số đo lường từ AI/GIS + Placebo border shifts + Kiểm tra compound treatments dọc ranh giới",
          en: "AI/GIS measurement error check + Placebo border shifts + Compound-treatment audit along boundaries",
          zh: "AI/GIS 测量误差核验 + 边界平移安慰剂检验 + 复合处理排查",
        },
        rationale: {
          vi: "Trong Geographic RDD, nhiều chính sách hành chính thường thay đổi cùng lúc tại biên giới (compound treatments). Cần cố định phân đoạn biên giới và kiểm tra tính liên tục địa hình/dân cư.",
          en: "In Geographic RDD, multiple administrative policies often change simultaneously at borders (compound treatments). Segment fixed effects and spatial placebo tests are essential.",
          zh: "地理断点中常存在多政策同步变化的复合处理问题，必须引入边界段固定效应并进行空间安慰剂检验。",
        },
        pitfallWarning: {
          vi: "Dùng khoảng cách Euclid đơn giản mà bỏ qua rào cản tự nhiên (sông, núi) hoặc quên sai số chuẩn tương quan không gian.",
          en: "Using raw Euclidean distance while ignoring physical barriers (rivers, highways) or failing to account for spatial autocorrelation.",
          zh: "仅用欧氏距离而忽略河流山脉等自然屏障，或未处理空间自相关标准误。",
        },
        glossaryLinks: [
          { slug: "regression-discontinuity-design-rdd", label: "RDD ↗" },
          { slug: "mccrary-density-test", label: "Density Test ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (rdmulti + fixest)",
            code: `library(rdmulti)
library(fixest)

# Multi-cutoff RDD pooling across cutoffs
mc <- rdmc(Y = df$outcome, X = df$running_var, C = df$cutoff_var)
summary(mc)

# Geographic RDD with border-segment FE & Conley spatial SEs
geo_fit <- feols(outcome ~ treat * dist_to_border | border_segment_id,
                 data = subset(df, abs(dist_to_border) <= h_km),
                 vcov = vcov_conley(lat = "lat", lon = "lon", cutoff = 25))
etable(geo_fit)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "density_p",
        kind: "number",
        label: { vi: "p-value Kiểm định mật độ McCrary / CJM (rddensity)", en: "McCrary / CJM Manipulation Test p-value", zh: "McCrary / CJM 密度操纵检验 p 值" },
        min: 0,
        max: 1,
        step: 0.01,
        defaultValue: 0.42,
        benchmarkLabel: "p >= 0.10 (no sorting)",
        evaluate: (v) =>
          v >= 0.1
            ? { status: "pass", note: { vi: "Không có bằng chứng thao túng/dồn cục biến chạy quanh ngưỡng.", en: "No statistical evidence of precise manipulation or sorting at the cutoff.", zh: "断点附近无显著操纵或扎堆证据。" } }
            : v >= 0.05
              ? { status: "warn", note: { vi: "Cảnh báo biên (0.05 <= p < 0.10): bắt buộc chạy thêm Donut-hole RDD và kiểm tra cơ chế định ngưỡng.", en: "Borderline density shift: run Donut-hole RDD and inspect institutional sorting incentives.", zh: "处于临界区：必须补充甜甜圈检验并核查制度操纵动机。" } }
              : { status: "fail", note: { vi: "Nghi ngờ thao túng biến chạy nghiêm trọng (p < 0.05): thiết kế RDD tiêu chuẩn mất hiệu lực nhận diện!", en: "Significant sorting detected (p < 0.05): standard continuity-based RDD identification fails.", zh: "存在显著操纵 (p < 0.05)：标准连续性 RDD 识别失效！" } },
      },
      {
        id: "poly_order",
        kind: "number",
        label: { vi: "Bậc đa thức cục bộ (Local Polynomial Order p)", en: "Local Polynomial Order (p)", zh: "局部多项式阶数 (p)" },
        min: 1,
        max: 4,
        step: 1,
        defaultValue: 1,
        benchmarkLabel: "p = 1 (or p = 2 sensitivity)",
        evaluate: (v) =>
          v === 1
            ? { status: "pass", note: { vi: "Lựa chọn phù hợp: Local Linear (p = 1) tránh hiện tượng Runge tại biên.", en: "Recommended choice: Local Linear (p = 1) avoids boundary overfitting.", zh: "推荐做法：局部线性 (p = 1) 避免边界过拟合。" } }
            : v === 2
              ? { status: "warn", note: { vi: "Chấp nhận làm kiểm định độ nhạy (p = 2), nhưng nên báo cáo p = 1 làm mô hình chính.", en: "Acceptable as quadratic sensitivity check; keep p = 1 as primary specification.", zh: "可作为二次敏感性检验，但主模型仍建议报告 p = 1。" } }
              : { status: "fail", note: { vi: "Không đạt chuẩn Gelman & Imbens (2019): đa thức bậc >= 3 gây nhiễu trọng số cực đoan tại ngưỡng.", en: "Violates Gelman & Imbens (2019): order >= 3 introduces noisy boundary weights.", zh: "违背 Gelman & Imbens (2019)：3 阶及以上多项式会造成边界权重失真。" } },
      },
      {
        id: "eff_n",
        kind: "number",
        label: { vi: "Số quan sát hiệu dụng trong băng thông tối ưu (N_eff)", en: "Effective Observations inside Optimal Bandwidth", zh: "最优带宽内有效样本量 (N_eff)" },
        min: 30,
        max: 2000,
        step: 10,
        defaultValue: 420,
        benchmarkLabel: "N_eff >= 200 (robust local)",
        evaluate: (v) =>
          v >= 200
            ? { status: "pass", note: { vi: "Cỡ mẫu cục bộ đủ lớn để ước lượng tiệm cận hiệu chỉnh thiên lệch tin cậy.", en: "Sufficient local sample size for reliable bias-corrected asymptotic inference.", zh: "局部有效样本充足，偏误校正渐近推断稳健。" } }
            : v >= 80
              ? { status: "warn", note: { vi: "Cỡ mẫu cục bộ trung bình: cần bổ sung Local Randomization Inference (rdlocrand) để kiểm chứng.", en: "Moderate local N: supplement with Local Randomization Inference (rdlocrand).", zh: "局部样本偏紧：建议补充局部随机化推断 (rdlocrand)。" } }
              : { status: "fail", note: { vi: "Quá ít quan sát quanh ngưỡng (N_eff < 80): độ mạnh thống kê thấp, khoảng tin cậy rất rộng.", en: "Too few local observations (< 80): severely underpowered for asymptotic RDD.", zh: "断点附近样本过少 (< 80)：统计功效严重不足。" } },
      },
      {
        id: "covariate_balance",
        kind: "boolean",
        label: { vi: "Đã kiểm định liên tục biến nền (Covariates) & Placebo Cutoffs", en: "Baseline Covariate Continuity & Placebo Cutoffs Verified", zh: "已完成基线协变量连续性与安慰剂断点检验" },
        defaultValue: true,
        benchmarkLabel: "Required (100% smooth)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: chứng minh không có bước nhảy giả ở các biến tiền can thiệp và ngưỡng giả.", en: "Passes Q1 scrutiny: confirms smooth pre-treatment covariates and null placebo jumps.", zh: "符合 Q1 审稿要求：证实协变量平滑且安慰剂断点无显著跳跃。" } }
            : { status: "fail", note: { vi: "Thiếu kiểm định bắt buộc: Reviewer 2 sẽ yêu cầu bảng cân bằng biến nền tại ngưỡng ngay vòng 1.", en: "Missing mandatory falsification: Reviewer 2 will immediately request cutoff covariate continuity.", zh: "缺少必检项：审稿人将在首轮即要求补充协变量连续性检验。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI tìm băng thông cho p < 0.05", en: "No AI-Driven Bandwidth P-Hacking", zh: "严禁用 AI 搜索带宽以凑显著性" }, detail: { vi: "Tuyệt đối không để AI quét hàng trăm băng thông hoặc bậc đa thức rồi chỉ chọn kết quả có ý nghĩa thống kê.", en: "Never ask an AI agent to grid-search bandwidths or polynomial orders and selectively report p < 0.05.", zh: "绝不允许让 AI 穷举带宽或阶数并仅挑出显著结果报告。" } },
      { zone: "red", title: { vi: "Cấm bịa điểm cắt hoặc làm mịn dữ liệu gần ngưỡng", en: "No Synthetic Smoothing Near Cutoff", zh: "严禁在断点附近伪造或平滑数据" }, detail: { vi: "Không dùng mô hình tạo sinh nội suy hay loại bỏ bất hợp pháp các điểm dữ liệu quanh ngưỡng để vượt qua McCrary test.", en: "Never impute or drop near-cutoff observations arbitrarily to force a passing McCrary density test.", zh: "严禁随意剔除或插补断点附近样本以强行通过 McCrary 检验。" } },
      { zone: "red", title: { vi: "Cấm thay thế ước lượng rdrobust bằng diễn giải LLM", en: "No LLM-Estimated Treatment Effects", zh: "严禁以 LLM 估算替代统计软件估计" }, detail: { vi: "Mọi hệ số LATE/ATE, MSE bandwidth và khoảng tin cậy phải xuất trực tiếp từ R/Stata/Python có thể tái lập.", en: "All RDD point estimates, MSE bandwidths, and robust CIs must come from reproducible R/Stata/Python scripts.", zh: "所有断点效应、带宽与置信区间必须来自可复现的 R/Stata/Python 脚本。" } },
      { zone: "yellow", title: { vi: "Trích xuất biến chạy từ văn bản/ảnh vệ tinh bằng AI", en: "AI-Extracted Running Variables or Outcomes", zh: "使用 AI 从文本或卫星影像提取变量" }, detail: { vi: "Nếu dùng GIS/Computer Vision/LLM đo biến kết quả hoặc khoảng cách biên giới, phải báo cáo sai số đo lường và kiểm định độ nhạy.", en: "When extracting outcomes or spatial features via Vision/LLM models, audit measurement error and run attenuation sensitivity checks.", zh: "若用视觉模型或 LLM 提取结果或地理特征，必须核验测量误差并做敏感性分析。" } },
      { zone: "yellow", title: { vi: "Tự động tạo bảng độ nhạy băng thông & Donut-Hole", en: "Automated Sensitivity Loop Generation", zh: "自动生成带宽与甜甜圈敏感性脚本" }, detail: { vi: "AI có thể viết vòng lặp kiểm tra 0.5h–1.5h và ngưỡng giả, nhưng nhà nghiên cứu phải tự kiểm tra log và đồ thị RD plot.", en: "AI can scaffold bandwidth-grid and placebo scripts, but researchers must inspect every RD plot and convergence warning.", zh: "可用 AI 编写敏感性循环代码，但研究者必须逐一核查 RD 图与收敛日志。" } },
      { zone: "yellow", title: { vi: "Phản biện giả định ngoại suy & cơ chế thể chế", en: "Institutional Sorting & External Validity Stress-Test", zh: "制度操纵动机与外部效度压力测试" }, detail: { vi: "Dùng AI đóng vai Reviewer 2 truy tìm khả năng thao túng ngưỡng trong luật/quy định thực tế, sau đó tự đối chiếu văn bản gốc.", en: "Use AI as Reviewer 2 to probe institutional gaming loopholes, then verify directly against primary policy documents.", zh: "可让 AI 模拟审稿人排查制度套利漏洞，随后必须对照原始政策文件核实。" } },
      { zone: "green", title: { vi: "Tạo khung mã rdrobust / rddensity chuẩn hóa", en: "Standardized rdrobust / rddensity Scaffolding", zh: "标准化 rdrobust / rddensity 代码脚手架" }, detail: { vi: "Sinh nhanh mã R/Stata/Python tuân thủ sách giáo khoa Cattaneo, Idrobo & Titiunik (2020) và xuất bảng LaTeX.", en: "Rapidly scaffold textbook Cattaneo-Idrobo-Titiunik R/Stata/Python pipelines and publication-ready LaTeX tables.", zh: "快速生成符合 Cattaneo 等人规范的 R/Stata/Python 脚本与期刊级 LaTeX 表格。" } },
      { zone: "green", title: { vi: "Chuẩn hóa đồ thị RD Plot chuẩn xuất bản", en: "Publication-Grade RD Plot Formatting", zh: "期刊级 RD 图形美化脚本" }, detail: { vi: "Dùng AI tinh chỉnh ggplot2 cho biểu đồ binned scatter, đường cong cục bộ và dải tin cậy 95% rõ nét.", en: "Use AI to polish ggplot2 visuals for binned scatter plots, local fits, and clean 95% confidence bands.", zh: "用 AI 优化 ggplot2 分箱散点图、局部拟合曲线与 95% 置信带排版。" } },
      { zone: "green", title: { vi: "Soạn gói tái lập (Replication Package) & README", en: "Replication Package & README Documentation", zh: "复现包与 README 文档编写" }, detail: { vi: "Tự động hóa cấu trúc thư mục dữ liệu, phiên bản gói và hướng dẫn chạy lại toàn bộ bảng biểu RDD.", en: "Automate data-dictionary checklists, package-version logs, and replication README files.", zh: "自动整理数据字典、软件版本清单与复现说明文档。" } },
    ],
    disclosureTemplate: {
      vi: "Trong nghiên cứu sử dụng Thiết kế Hồi quy Gián đoạn (RDD) này, mô hình ngôn ngữ lớn (AI) chỉ được dùng hỗ trợ sinh khung mã nguồn kiểm định độ nhạy (băng thông, placebo cutoffs) và định dạng bảng biểu. Toàn bộ ước lượng rdrobust, kiểm định mật độ rddensity và đánh giá giả định liên tục đều được thực thi và kiểm chứng độc lập bởi nhóm tác giả trên dữ liệu gốc.",
      en: "In this Regression Discontinuity study, generative AI tools were used solely to assist with code scaffolding for bandwidth/placebo sensitivity loops and table formatting. All primary rdrobust estimations, CJM density tests, and institutional validity checks were executed and verified independently by the authors on the original dataset.",
      zh: "在本断点回归（RDD）研究中，生成式 AI 仅用于辅助编写带宽与安慰剂敏感性检验脚本及表格排版。所有主模型 rdrobust 估计、CJM 密度检验与制度识别核验均由作者在原始数据上独立运行并复核。",
    },
    promptKit: [
      {
        id: "s1",
        stageNum: "Stage 01",
        title: { vi: "Thẩm định Quy tắc Ngưỡng & Sharp/Fuzzy", en: "Cutoff Rule & Sharp/Fuzzy Audit", zh: "断点规则与精确/模糊判定" },
        goal: { vi: "Xác minh cơ chế gán ngưỡng ngoại sinh và nguy cơ thao túng", en: "Verify exogenous assignment rule and gaming risk", zh: "核验外生门槛机制与操纵风险" },
        prompt: {
          vi: "Tôi đang thiết kế nghiên cứu RDD cho đề tài: [TOPIC]. Hãy phân tích 3 điều: (1) Thiết kế này là Sharp hay Fuzzy RDD và vì sao? (2) Các tác nhân có thể thao túng biến chạy quanh ngưỡng bằng cách nào trong thực tế? (3) Có chính sách nào khác thay đổi đồng thời tại cùng ngưỡng cắt (compound treatment) không?",
          en: "I am designing an RDD study on: [TOPIC]. Audit three items: (1) Is this Sharp or Fuzzy RDD and why? (2) How could agents strategically manipulate the running variable near the cutoff? (3) Could any compound policy also change at the exact same threshold?",
          zh: "我正在就以下主题设计断点回归 (RDD) 研究：[TOPIC]。请审查三点：(1) 属于精确还是模糊 RDD？(2) 行为主体在断点附近可能如何操纵驱动变量？(3) 是否存在同一门槛处的复合政策干扰？",
        },
      },
      {
        id: "s2",
        stageNum: "Stage 02",
        title: { vi: "Viết Mã Kiểm định Mật độ & Cân bằng Biến nền", en: "Density & Covariate Balance Code", zh: "密度检验与协变量平衡代码" },
        goal: { vi: "Tạo script kiểm định rddensity và độ mượt biến tiền can thiệp", en: "Generate rddensity and baseline smoothness scripts", zh: "生成 rddensity 与基线平滑性脚本" },
        prompt: {
          vi: "Viết mã R hoàn chỉnh dùng gói `rddensity` và `rdrobust` cho đề tài [TOPIC] để: (1) Chạy kiểm định mật độ CJM (2020) và vẽ histogram quanh ngưỡng, (2) Chạy vòng lặp kiểm tra tính liên tục của 6 biến kiểm soát tiền can thiệp tại ngưỡng và xuất bảng tổng hợp.",
          en: "Write complete R code using `rddensity` and `rdrobust` for [TOPIC] to: (1) run the CJM (2020) manipulation test with density plot, and (2) loop over 6 pre-treatment covariates to test cutoff continuity and export a clean balance table.",
          zh: "请为研究主题 [TOPIC] 编写完整的 R 代码（使用 `rddensity` 与 `rdrobust`）：(1) 执行 CJM 密度操纵检验并绘图；(2) 循环检验 6 个前定协变量在断点处的连续性并导出平衡表。",
        },
      },
      {
        id: "s3",
        stageNum: "Stage 03",
        title: { vi: "Ước lượng Chính (MSE Bandwidth & Robust BC CI)", en: "Primary rdrobust Estimation", zh: "主模型估计 (MSE 带宽与稳健 CI)" },
        goal: { vi: "Xây dựng mô hình local linear chuẩn Cattaneo-Idrobo-Titiunik", en: "Build Cattaneo-Idrobo-Titiunik local linear model", zh: "构建符合 CCT 规范的局部线性主模型" },
        prompt: {
          vi: "Xây dựng script R `rdrobust` cho đề tài [TOPIC] sử dụng local linear (p=1), triangular kernel, băng thông MSE-optimal và khoảng tin cậy Robust Bias-Corrected, đồng thời hướng dẫn cách trình bày cả Conventional và Robust p-value trong bảng kết quả Q1.",
          en: "Create an R `rdrobust` pipeline for [TOPIC] using local linear (p=1), triangular kernel, MSE-optimal bandwidth, and Robust Bias-Corrected CIs, and show how to format conventional vs. robust inference in a Q1 table.",
          zh: "请为 [TOPIC] 构建 R `rdrobust` 主模型脚本（p=1、三角核、MSE 最优带宽、稳健偏误校正置信区间），并给出 Q1 表格中常规与稳健推断的规范报告格式。",
        },
      },
      {
        id: "s4",
        stageNum: "Stage 04",
        title: { vi: "Pin Kiểm định Độ bền (Donut, Bandwidth, Placebo)", en: "Robustness Battery Script", zh: "稳健性检验组合脚本" },
        goal: { vi: "Kiểm tra độ nhạy băng thông, Donut-hole và ngưỡng giả", en: "Test bandwidth sensitivity, donut-hole, and placebo cutoffs", zh: "验证带宽敏感性、甜甜圈检验与安慰剂断点" },
        prompt: {
          vi: "Viết script kiểm định độ bền toàn diện cho đề tài RDD [TOPIC] gồm: (1) lưới băng thông 0.5h đến 1.5h, (2) Donut-hole loại 1% và 2% sát ngưỡng, (3) 4 ngưỡng giả dược (placebo cutoffs) hai bên ngưỡng thật, và (4) so sánh p=1 vs p=2 và nhân uniform vs triangular.",
          en: "Write a full RDD robustness script for [TOPIC] covering: (1) 0.5h to 1.5h bandwidth grid, (2) 1% and 2% donut-hole exclusions, (3) 4 placebo cutoffs on each side, and (4) p=1 vs p=2 and uniform vs triangular kernels.",
          zh: "请为 [TOPIC] 编写全面 RDD 稳健性脚本：包含 (1) 0.5h–1.5h 带宽网格，(2) 剔除断点附近 1%/2% 样本的甜甜圈检验，(3) 左右各 4 个安慰剂断点，(4) p=1 与 p=2 及均匀核对比。",
        },
      },
      {
        id: "s5",
        stageNum: "Stage 05",
        title: { vi: "Đánh giá Ngoại suy (External Validity) ra xa Ngưỡng", en: "External Validity Away from Cutoff", zh: "远离断点的外部效度评估" },
        goal: { vi: "Diễn giải phạm vi LATE và kiểm tra tính dị biệt", en: "Frame local LATE boundaries and heterogeneity", zh: "界定局部 LATE 边界与异质性" },
        prompt: {
          vi: "Giúp tôi thảo luận phần External Validity cho nghiên cứu RDD về [TOPIC]: (1) Tại sao hệ số RDD chỉ là LATE tại ngưỡng? (2) Làm thế nào kiểm tra tính dị biệt tác động (heterogeneity) theo quy mô/khu vực? (3) Cách viết đoạn giới hạn nghiên cứu thuyết phục Reviewer 2.",
          en: "Help me frame the External Validity section for my RDD study on [TOPIC]: (1) Why is the estimate strictly a cutoff-local LATE? (2) How should I test subgroup heterogeneity safely? (3) Draft a transparent limitations paragraph for Reviewer 2.",
          zh: "请协助构建 [TOPIC] 断点回归研究的外部效度讨论：(1) 阐明为何仅识别断点局部 LATE；(2) 如何稳健检验子样本异质性；(3) 起草面向审稿人的研究局限段落。",
        },
      },
      {
        id: "s6",
        stageNum: "Stage 06",
        title: { vi: "Mô phỏng Phản biện Reviewer 2 Chuẩn Econometrica/JFE", en: "Reviewer-2 Stress-Test Simulation", zh: "顶刊审稿人 2 号模拟质询" },
        goal: { vi: "Liệt kê 5 câu hỏi hóc búa nhất và chiến lược trả lời bằng bằng chứng", en: "Generate 5 toughest critiques and evidence-based rebuttals", zh: "预演 5 个最尖锐审稿质疑及实证回应策略" },
        prompt: {
          vi: "Đóng vai Reviewer 2 khó tính của tạp chí Q1 đọc bản thảo RDD về [TOPIC]. Hãy đặt 5 câu hỏi phản biện sắc bén nhất về biến chạy rời rạc, thao túng ngưỡng, compound treatment và băng thông, kèm hướng dẫn bằng chứng thực nghiệm cần chạy để phản hồi.",
          en: "Act as a strict Q1 journal Reviewer 2 auditing my RDD manuscript on [TOPIC]. Pose the 5 sharpest critiques regarding discrete running variables, sorting, compound treatments, and bandwidth sensitivity, with concrete empirical tests to answer each.",
          zh: "请扮演严格的 Q1 期刊 2 号审稿人，针对我的 RDD 论文 [TOPIC] 提出 5 个最尖锐的质疑（离散驱动变量、操纵、复合处理、带宽选择），并给出逐条实证回应方案。",
        },
      },
    ],
  },

  "instrumental-variables-2sls": {
    methodSlug: "instrumental-variables-2sls",
    accent: "orange",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Biến Công cụ (IV / 2SLS / Bartik) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Instrumental Variables (IV / 2SLS / Bartik) in the AI Era",
      zh: "旗舰专项升级：AI 时代的工具变量 (IV / 2SLS / Bartik) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến IV & Sinh Code · Kiểm toán Effective F & AR CI · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: IV Router & Code · Effective F & AR CI Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：IV 选型与代码 · 有效 F 与 AR 区间审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "two-stage-least-squares", label: "2SLS ↗" },
      { slug: "weak-instruments-problem", label: "Weak IV ↗" },
      { slug: "exclusion-restriction", label: "Exclusion ↗" },
      { slug: "shift-share-bartik-instrument", label: "Shift-Share IV ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Chiến lược IV & Sinh Code", en: "1. IV Strategy Router & Code", zh: "1. IV 策略选型与代码" },
      auditor: { vi: "2. Kiểm toán Weak-IV & Độ bền", en: "2. Weak-IV & Exclusion Auditor", zh: "2. 弱工具与排他性审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Tác động nhân quả của mức độ áp dụng tự động hóa AI lên năng suất lao động và tiền lương doanh nghiệp",
      en: "Causal effect of enterprise AI adoption on labor productivity and wage dispersion using Shift-Share IV",
      zh: "企业 AI 采用率对劳动生产率与工资差距的因果效应（份额移动工具变量）",
    },
    auditReportPrefix: "iv-2sls-credibility-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Biến Công cụ (IV/2SLS) Chuẩn Lee et al. (2022) & Olea-Pflueger",
      en: "Q1 Instrumental Variables (2SLS) Audit (Olea-Pflueger & Lee et al., 2022)",
      zh: "Q1 工具变量 (2SLS) 稳健性审计报告",
    },
    routerScenarios: [
      {
        id: "standard-2sls",
        label: { vi: "Just-Identified 2SLS (1 IV — 1 Biến nội sinh)", en: "Just-Identified 2SLS (Single IV)", zh: "恰好识别 2SLS（单工具变量）" },
        summary: {
          vi: "Thiết kế chuẩn nhất trong kinh tế lượng ứng dụng hiện đại: 1 biến công cụ ngoại sinh mạnh cho 1 biến giải thích nội sinh.",
          en: "The cleanest modern applied econometrics design: one strong, theoretically grounded instrument for one endogenous regressor.",
          zh: "现代应用计量最清晰的设定：为单个内生解释变量匹配一个理论扎实且强劲的外生工具变量。",
        },
        recommendedEstimator: {
          vi: "2SLS (fixest::feols / ivreghdfe) + Olea-Pflueger Effective F + Anderson-Rubin (AR) & tF Confidence Intervals",
          en: "2SLS (fixest::feols / ivreghdfe) + Olea-Pflueger Effective F + Anderson-Rubin (AR) & tF CIs",
          zh: "2SLS (fixest::feols / ivreghdfe) + Olea-Pflueger 有效 F 值 + Anderson-Rubin 与 tF 置信区间",
        },
        robustnessPair: {
          vi: "Conley et al. (2012) Plausibly Exogenous Bounds + Zero-First-Stage Placebo Test + Oster Delta",
          en: "Conley et al. (2012) Plausibly Exogenous Bounds + Zero-First-Stage Placebo + Reduced-Form Check",
          zh: "Conley (2012) 近似外生边界 + 零一阶段安慰剂检验 + 简化式核验",
        },
        rationale: {
          vi: "Lee et al. (2022, AER) chứng minh ngưỡng F > 10 cũ không đủ đảm bảo mức ý nghĩa 5%: cần F >= 104.7 cho t-test thông thường hoặc báo cáo trực tiếp khoảng tin cậy Anderson-Rubin (AR) miễn nhiễm hoàn toàn với Weak IV.",
          en: "Lee et al. (2022, AER) prove the legacy F > 10 rule is insufficient for 5% t-tests: either reach F >= 104.7 or report Anderson-Rubin (AR) confidence sets that remain valid under any instrument strength.",
          zh: "Lee 等 (2022, AER) 证明传统的 F > 10 不足以保证 5% 显著性检验有效：需达到 F >= 104.7，或直接报告对弱工具完全稳健的 Anderson-Rubin (AR) 置信集。",
        },
        pitfallWarning: {
          vi: "Dùng biến trễ (lagged X) hoặc trung bình ngành/vùng (leave-one-out peer mean) làm IV mà không giải trình tương quan chuỗi và cú sốc chung.",
          en: "Using lagged X or leave-one-out industry averages as IVs without addressing serial correlation or common industry shocks.",
          zh: "随意使用滞后项或行业均值作为工具变量，却未排除序列相关或共同行业冲击对排他性约束的破坏。",
        },
        glossaryLinks: [
          { slug: "two-stage-least-squares", label: "2SLS ↗" },
          { slug: "weak-instruments-problem", label: "Weak IV ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (fixest + ivmodel)",
            code: `# Q1 2SLS with Effective F & Anderson-Rubin Weak-IV CI
library(fixest)
library(ivmodel)

# 1. Main 2SLS with high-dimensional FE and clustered SEs
iv_fit <- feols(y ~ x_ctrl | firm_id + year | x_endog ~ z_iv,
                data = df, cluster = ~region_id)
summary(iv_fit)
fitstat(iv_fit, ~ ivf1 + ivwald1 + wh)

# 2. Anderson-Rubin (AR) weak-IV-robust confidence interval
ar_mod <- ivmodel(Y = df$y, D = df$x_endog, Z = df$z_iv, X = df[, c("x_ctrl")])
AR.test(ar_mod)`,
          },
          {
            id: "stata",
            label: "Stata (ivreghdfe + weakivtest)",
            code: `* Q1 2SLS + Olea-Pflueger Effective F + Anderson-Rubin CI
* ssc install ivreghdfe; ssc install weakivtest; ssc install weakiv
ivreghdfe y x_ctrl (x_endog = z_iv), absorb(firm_id year) cluster(region_id) first
weakivtest
weakiv ivreghdfe y x_ctrl (x_endog = z_iv), absorb(firm_id year) cluster(region_id)`,
          },
        ],
      },
      {
        id: "shift-share-bartik",
        label: { vi: "Shift-Share (Bartik) IV", en: "Shift-Share (Bartik) IV Design", zh: "份额移动 (Shift-Share / Bartik) 工具变量" },
        summary: {
          vi: "Tổ hợp tỷ trọng ngành/nghề ban đầu với cú sốc tăng trưởng toàn cầu/quốc gia (ví dụ: cú sốc AI toàn cầu x cơ cấu nghề nghiệp địa phương).",
          en: "Inner product of initial local exposure shares and aggregate shocks (e.g., global AI exposure shocks x initial local occupation shares).",
          zh: "基期地区暴露份额与宏观冲击的内积（如全球 AI 暴露冲击 x 初始地区职业结构份额）。",
        },
        recommendedEstimator: {
          vi: "2SLS + Rotemberg Weights (Goldsmith-Pinkham et al., 2020) hoặc Shock-Level IV + AKM Standard Errors (Borusyak et al., 2022)",
          en: "2SLS + Rotemberg Weights (GPSS, 2020) or Shock-Level IV + Exposure-Robust AKM SEs (BHJ, 2022)",
          zh: "2SLS + Rotemberg 权重诊断 (GPSS, 2020) 或冲击层回归 + AKM 暴露稳健标准误 (BHJ, 2022)",
        },
        robustnessPair: {
          vi: "Kiểm định cân bằng tiền xu hướng cho Top-5 Rotemberg industries + kiểm tra incomplete shares sum",
          en: "Pre-trend balance tests on Top-5 Rotemberg industries + Incomplete-shares sum control",
          zh: "前 5 大 Rotemberg 行业前期趋势平衡检验 + 控制不完全份额之和",
        },
        rationale: {
          vi: "Bắt buộc tuyên bố rõ chiến lược nhận diện dựa trên ngoại sinh của Shares (GPSS) hay ngoại sinh của Shocks (BHJ) và dùng sai số chuẩn AKM thay vì cluster địa lý đơn thuần.",
          en: "You must explicitly commit to either exogenous Shares (GPSS) or exogenous Shocks (BHJ) and compute AKM exposure-robust standard errors instead of naive geographic clusters.",
          zh: "必须明确识别建立在份额外生（GPSS）还是冲击外生（BHJ）之上，并使用 AKM 暴露稳健标准误替代普通地理聚类。",
        },
        pitfallWarning: {
          vi: "Bỏ qua kiểm soát tổng tỷ trọng ban đầu khi các tỷ trọng không cộng bằng 1 (incomplete shares bias theo Borusyak et al., 2022).",
          en: "Omitting the sum-of-shares control when exposure shares do not sum to 1 (incomplete shares bias per Borusyak et al., 2022).",
          zh: "当基期暴露份额之和不为 1 时未控制总份额项，导致 Borusyak 等 (2022) 指出的不完全份额偏误。",
        },
        glossaryLinks: [
          { slug: "shift-share-bartik-instrument", label: "Shift-Share IV ↗" },
          { slug: "exclusion-restriction", label: "Exclusion ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (ShiftShareSE / ssaggregate)",
            code: `# Shift-Share IV with Exposure-Robust AKM Standard Errors
library(ShiftShareSE)
# Estimate 2SLS with Adao-Kolesar-Morales (2019) standard errors
akm_res <- ivreg_ss(y ~ x_endog | bartik_iv,
                    X = x_controls,
                    W = share_matrix,
                    data = df,
                    method = c("akm", "akm0"))
summary(akm_res)`,
          },
          {
            id: "stata",
            label: "Stata (ssaggregate + reg_ss)",
            code: `* Borusyak, Hull & Jaravel (2022) Shock-level IV transformation
* ssc install ssaggregate; ssc install ivreg_ss
ssaggregate y x_endog x_ctrl, n(industry_id) s(share_) sfilename(shares.dta)
ivreg2 y (x_endog = shock_g) [aw=s_n], robust`,
          },
        ],
      },
      {
        id: "judge-leniency-many-iv",
        label: { vi: "Judge Leniency / Examiner IV (Many-IV / UJIVE)", en: "Judge/Examiner Leniency IV (JIVE / UJIVE)", zh: "评审宽松度 / 多工具变量 (JIVE / UJIVE)" },
        summary: {
          vi: "Phân bổ ngẫu nhiên hồ sơ cho thẩm phán, chuyên viên tín dụng hoặc kiểm duyệt viên AI có mức độ khắt khe khác nhau.",
          en: "Quasi-random assignment of cases to judges, loan officers, or reviewers with heterogeneous leniency.",
          zh: "案件准随机分配给严格程度不同的法官、信贷审批员或评审专家。",
        },
        recommendedEstimator: {
          vi: "Unbiased Jackknife IV Estimator (UJIVE / Kolesar, 2013) hoặc Leave-One-Out Leniency IV",
          en: "Unbiased Jackknife IV Estimator (UJIVE / Kolesar, 2013) or Leave-One-Out Leniency IV",
          zh: "无偏刀切工具变量估计量 (UJIVE) 或留一法宽松度工具变量",
        },
        robustnessPair: {
          vi: "Kiểm định cân bằng phân bổ ngẫu nhiên (Balance test) + kiểm định tính đơn điệu trung bình (Average Monotonicity — Frandsen et al., 2023)",
          en: "Random-assignment balance test + Average Monotonicity check (Frandsen et al., 2023)",
          zh: "随机分配平衡检验 + 平均单调性检验 (Frandsen 等, 2023)",
        },
        rationale: {
          vi: "2SLS chuẩn với nhiều biến giả giám khảo bị thiên lệch hướng về OLS (many-instrument bias). UJIVE khắc phục hoàn toàn thiên lệch này kể cả khi có nhiều biến kiểm soát.",
          en: "Standard 2SLS with many examiner dummies suffers many-instrument bias toward OLS. UJIVE eliminates this own-observation bias even under many covariates.",
          zh: "含大量评审虚拟变量的标准 2SLS 会向 OLS 偏误；UJIVE 可在多协变量条件下彻底消除自身观测偏误。",
        },
        pitfallWarning: {
          vi: "Quên kiểm tra xem thẩm phán/chuyên viên có ảnh hưởng trực tiếp tới Y qua kênh khác ngoài quyết định D hay không (vi phạm Exclusion Restriction).",
          en: "Failing to verify whether examiners influence outcomes through channels other than the binary treatment D (multidimensional exclusion violation).",
          zh: "未排查评审员是否通过处理决策 D 之外的其他维度直接影响结果变量 Y。",
        },
        glossaryLinks: [
          { slug: "instrument-relevance-condition", label: "IV Relevance ↗" },
          { slug: "exclusion-restriction", label: "Exclusion ↗" },
        ],
        codeSnippets: [
          {
            id: "stata",
            label: "Stata (manyiv / ujive)",
            code: `* Unbiased Jackknife IV (UJIVE) for Examiner Leniency Designs
* ssc install manyiv
manyiv y (x_endog = i.examiner_id) x_controls, absorb(court_year_fe) cluster(examiner_id)`,
          },
          {
            id: "r",
            label: "R (Leave-One-Out Leniency)",
            code: `library(dplyr)
library(fixest)
# Construct Leave-One-Out (LOO) examiner leniency within court-year cells
df <- df %>%
  group_by(examiner_id, court_year) %>%
  mutate(z_leniency = (sum(treat) - treat) / (n() - 1)) %>%
  ungroup()

fit_jive <- feols(y ~ x_ctrl | court_year | treat ~ z_leniency,
                  data = df, cluster = ~examiner_id)
summary(fit_jive)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "eff_f",
        kind: "number",
        label: { vi: "Olea-Pflueger Effective F-Statistic (First Stage)", en: "Olea-Pflueger Effective First-Stage F", zh: "Olea-Pflueger 一阶段有效 F 值" },
        min: 1,
        max: 150,
        step: 1,
        defaultValue: 38,
        benchmarkLabel: "F >= 23.1 (5% tau) / >= 104.7 (tF)",
        evaluate: (v) =>
          v >= 104.7
            ? { status: "pass", note: { vi: "Đạt chuẩn cao nhất Lee et al. (2022): t-test 2SLS chuẩn có hiệu lực ngay ở mức 5%.", en: "Exceeds Lee et al. (2022) threshold (104.7): standard 2SLS t-tests remain valid at 5%.", zh: "达到 Lee 等 (2022) 最高标准 (104.7)：常规 2SLS t 检验完全有效。" } }
            : v >= 23.1
              ? { status: "warn", note: { vi: "Đạt ngưỡng Olea-Pflueger (23.1) nhưng < 104.7: bắt buộc báo cáo kèm khoảng tin cậy Anderson-Rubin (AR) hoặc tF.", en: "Passes Olea-Pflueger (23.1) but < 104.7: report Anderson-Rubin (AR) or tF-adjusted CIs.", zh: "超过 23.1 但低于 104.7：必须同时报告 Anderson-Rubin 或 tF 校正置信区间。" } }
              : { status: "fail", note: { vi: "Biến công cụ yếu nghiêm trọng (F < 23.1): ước lượng 2SLS bị chệch mạnh về phía OLS!", en: "Severe Weak-IV problem (F < 23.1): 2SLS estimates are heavily biased toward OLS.", zh: "严重弱工具变量 (F < 23.1)：2SLS 估计将严重偏向 OLS！" } },
      },
      {
        id: "ar_ci",
        kind: "boolean",
        label: { vi: "Đã báo cáo Anderson-Rubin (AR) Weak-IV Robust CI", en: "Anderson-Rubin (AR) Weak-IV Robust CI Reported", zh: "已报告 Anderson-Rubin 弱工具稳健置信区间" },
        defaultValue: true,
        benchmarkLabel: "Mandatory for Q1 (2022+)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chuẩn mực Q1 hiện đại: bảo vệ suy luận ngay cả khi biến công cụ chỉ mạnh vừa phải.", en: "Modern Q1 standard: protects inference regardless of first-stage strength.", zh: "符合现代 Q1 规范：无论工具强弱均可保障推断有效性。" } }
            : { status: "warn", note: { vi: "Nên bổ sung ngay khoảng tin cậy AR (gói ivmodel / weakiv) để chặn đòn phản biện Weak-IV.", en: "Add Anderson-Rubin CIs immediately to pre-empt Weak-IV critiques.", zh: "建议立即补充 AR 置信区间以防范弱工具质疑。" } },
      },
      {
        id: "conley_bounds",
        kind: "boolean",
        label: { vi: "Đã chạy Conley et al. (2012) Plausibly Exogenous / Zero-First-Stage", en: "Conley Plausibly Exogenous or Zero-First-Stage Placebo Run", zh: "已执行 Conley 近似外生边界或零一阶段检验" },
        defaultValue: true,
        benchmarkLabel: "Recommended for Exclusion Defense",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tăng sức thuyết phục vượt trội cho giả định loại trừ (Exclusion Restriction) vốn không thể kiểm định trực tiếp.", en: "Strongly reinforces the untestable exclusion restriction via formal sensitivity bounds.", zh: "通过正式敏感性边界强力支撑不可直接检验的排他性约束。" } }
            : { status: "fail", note: { vi: "Thiếu kiểm định độ nhạy cho Exclusion Restriction: Reviewer 2 thường bác bài ngay vì nghi ngờ kênh gián tiếp.", en: "No formal exclusion sensitivity test: Reviewer 2 frequently rejects IV papers on alternative channels.", zh: "缺乏排他性敏感性检验：审稿人常以替代传导渠道直接拒稿。" } },
      },
      {
        id: "iv_ols_ratio",
        kind: "number",
        label: { vi: "Tỷ số độ lớn |Beta_IV / Beta_OLS|", en: "Magnitude Ratio |Beta_IV / Beta_OLS|", zh: "系数幅度比 |Beta_IV / Beta_OLS|" },
        min: 0.2,
        max: 10,
        step: 0.2,
        defaultValue: 1.8,
        benchmarkLabel: "<= 3.0 (plausible LATE)",
        evaluate: (v) =>
          v <= 3.0
            ? { status: "pass", note: { vi: "Tỷ lệ hợp lý: có thể giải thích nhất quán qua sai số đo lường, thiên lệch chọn mẫu hoặc đặc thù Compliers.", en: "Plausible ratio: reconcilable via measurement error, attenuation, or complier LATE.", zh: "系数倍数合理，可通过测量误差衰减或依从者 LATE 清晰解释。" } }
            : { status: "warn", note: { vi: "Beta_IV lớn gấp > 3 lần OLS: bắt buộc giải trình cơ chế kinh tế của nhóm Compliers và kiểm tra dấu hiệu vi phạm loại trừ.", en: "IV > 3x OLS: carefully explain complier heterogeneity and check for weak-IV inflation or exclusion violations.", zh: "IV 系数超过 OLS 三倍：必须深入解释依从者特征并排查弱工具放大或排他性违背。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI \"đào\" biến công cụ hàng loạt (IV Fishing)", en: "No AI-Powered IV Fishing / Data Mining", zh: "严禁用 AI 批量“挖掘”工具变量" }, detail: { vi: "Tuyệt đối không quét hàng trăm biến trong bộ dữ liệu để chọn biến nào có F cao và p < 0.05 mà không có lý thuyết ngoại sinh.", en: "Never scan dozens of dataset columns with AI to pick whichever variable yields high F and p < 0.05 without exogenous theory.", zh: "绝不可用 AI 扫描数据集变量并仅凭高 F 值或显著 p 值拼凑工具变量。" } },
      { zone: "red", title: { vi: "Cấm bịa câu chuyện thể chế cho Exclusion Restriction", en: "No Fabricated Institutional Narratives", zh: "严禁编造排他性约束的制度故事" }, detail: { vi: "Không để LLM tự sáng tác lịch sử chính sách hay quy định pháp lý nhằm biện minh tính ngoại sinh của IV.", en: "Never let an LLM invent policy timelines or legal rules to rationalize an exclusion restriction.", zh: "严禁让 LLM 虚构政策史或法规细节来强行论证工具外生性。" } },
      { zone: "red", title: { vi: "Cấm giấu kết quả First-Stage hoặc Reduced-Form", en: "No Omitting First-Stage or Reduced-Form", zh: "严禁隐瞒一阶段或简化式结果" }, detail: { vi: "Mọi bảng 2SLS phải công khai hệ số First-Stage, Effective F và Reduced-Form chạy từ phần mềm thống kê.", en: "Every 2SLS table must report software-computed First-Stage coefficients, Effective F, and Reduced-Form estimates.", zh: "所有 2SLS 表格必须如实报告软件算出的一阶段系数、有效 F 与简化式结果。" } },
      { zone: "yellow", title: { vi: "Động não ứng viên IV từ lý thuyết & cú sốc tự nhiên", en: "Theory-Guided Natural Experiment Brainstorming", zh: "基于理论的自然实验工具变量头脑风暴" }, detail: { vi: "AI có thể gợi ý các cú sốc thể chế/địa lý từng dùng trong Q1, nhưng tác giả phải tự kiểm chứng văn bản pháp lý và dữ liệu gốc.", en: "AI can brainstorm literature-grounded institutional shocks, but authors must independently verify statutes and primary data.", zh: "可借助 AI 梳理顶刊常用自然实验冲击，但必须自行核实原始法规与数据。" } },
      { zone: "yellow", title: { vi: "Kiểm định kênh vi phạm Exclusion (DAG Stress-Test)", en: "Alternative-Channel DAG Stress-Testing", zh: "替代传导路径 DAG 压力测试" }, detail: { vi: "Dùng AI liệt kê mọi đường dẫn gián tiếp từ Z đến Y không qua X để thiết kế bài test loại trừ (Conley / Zero-First-Stage).", en: "Use AI to enumerate every plausible backdoor/direct path from Z to Y to design formal Conley or zero-first-stage tests.", zh: "用 AI 穷举 Z 绕过 X 影响 Y 的潜在路径，据此设计 Conley 或零一阶段检验。" } },
      { zone: "yellow", title: { vi: "Xây dựng biến cú sốc từ văn bản/báo chí bằng NLP", en: "NLP-Constructed Shock Instruments", zh: "基于 NLP 构建文本冲击工具变量" }, detail: { vi: "Nếu trích xuất cú sốc từ văn bản luật/báo cáo bằng LLM, phải kiểm định độ ổn định prompt và tính ngoại sinh tiền xu hướng.", en: "When extracting policy shocks from text via LLMs, audit prompt stability and pre-trend exogeneity.", zh: "若用 LLM 从政策文本提取冲击指标，需检验提示词稳定性与前期趋势外生性。" } },
      { zone: "green", title: { vi: "Sinh mã fixest / ivreghdfe / weakivtest / ShiftShareSE", en: "2SLS, AR CI & AKM Code Scaffolding", zh: "2SLS、AR 区间与 AKM 代码生成" }, detail: { vi: "Tự động hóa script ước lượng 2SLS, khoảng tin cậy AR, tF và sai số chuẩn AKM theo chuẩn Q1.", en: "Generate reproducible R/Stata scripts for 2SLS, Anderson-Rubin CIs, tF adjustments, and AKM SEs.", zh: "一键生成规范的 2SLS、AR 置信区间、tF 校正与 AKM 标准误脚本。" } },
      { zone: "green", title: { vi: "Định dạng bảng 3 tầng (OLS / First-Stage / 2SLS)", en: "Publication-Ready Multi-Panel IV Tables", zh: "多栏 IV 期刊表格排版" }, detail: { vi: "Xuất gọn bảng so sánh OLS, Reduced-Form, First-Stage và 2SLS kèm Effective F và AR CI.", en: "Format clean comparison tables across OLS, Reduced-Form, First-Stage, and 2SLS with Effective F and AR CIs.", zh: "规范排版 OLS、简化式、一阶段与 2SLS 对比表及诊断指标。" } },
      { zone: "green", title: { vi: "Viết phần diễn giải Compliers & LATE", en: "Complier & LATE Interpretation Drafting", zh: "依从者特征与 LATE 阐释润色" }, detail: { vi: "Hỗ trợ diễn đạt rõ sự khác biệt giữa OLS và IV-LATE theo đúng ngôn ngữ kinh tế lượng chuẩn mực.", en: "Refine academic prose explaining why IV-LATE diverges from OLS in economic terms.", zh: "润色阐述 IV-LATE 与 OLS 差异的规范计量经济学表述。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu áp dụng ước lượng Biến công cụ (2SLS) và chỉ sử dụng AI hỗ trợ tạo khung mã kiểm định Weak-IV (Anderson-Rubin, Olea-Pflueger) và trình bày bảng biểu. Việc lựa chọn biến công cụ, thẩm định tính ngoại sinh thể chế và toàn bộ kết quả ước lượng được thực hiện độc lập bởi nhóm tác giả trên R/Stata.",
      en: "This Instrumental Variables (2SLS) study used generative AI solely for weak-IV diagnostic code scaffolding (Olea-Pflueger, Anderson-Rubin) and table formatting. Instrument selection, institutional exclusion verification, and all reported estimates were executed independently by the authors in R/Stata.",
      zh: "本工具变量（2SLS）研究仅使用生成式 AI 辅助编写弱工具诊断脚本（Olea-Pflueger、Anderson-Rubin）与表格排版。工具变量遴选、制度排他性论证及全部计量结果均由作者在 R/Stata 中独立完成。",
    },
    promptKit: [
      {
        id: "s1",
        stageNum: "Stage 01",
        title: { vi: "Thẩm định Nguồn Nội sinh & Ứng viên IV", en: "Endogeneity & IV Candidate Audit", zh: "内生性来源与工具变量审查" },
        goal: { vi: "Phân loại biến bị bỏ sót, nhân quả ngược và kiểm tra tính ngoại sinh của IV", en: "Diagnose OVB/reverse causality and vet IV exogeneity", zh: "诊断遗漏变量与双向因果并审查工具外生性" },
        prompt: {
          vi: "Cho đề tài [TOPIC], hãy: (1) Chỉ rõ 3 nguồn nội sinh chính làm OLS bị chệch và chiều thiên lệch dự kiến; (2) Đề xuất 3 biến công cụ khả thi chuẩn Q1 (tự nhiên, thể chế hoặc Shift-Share); (3) Với mỗi IV, phân tích điểm yếu lớn nhất về Exclusion Restriction.",
          en: "For [TOPIC]: (1) Identify the 3 main sources of OLS endogeneity and expected bias direction; (2) Propose 3 Q1-credible IV candidates (natural shock, institutional rule, or Shift-Share); (3) Critique the biggest exclusion-restriction vulnerability of each.",
          zh: "针对主题 [TOPIC]：(1) 剖析 OLS 面临的 3 类主要内生性及偏误方向；(2) 提出 3 个符合 Q1 标准的工具变量候选方案；(3) 逐一剖析各自排他性约束的最大软肋。",
        },
      },
      {
        id: "s2",
        stageNum: "Stage 02",
        title: { vi: "Lập Kế hoạch Kiểm định Exclusion & Placebo", en: "Exclusion & Placebo Test Plan", zh: "排他性与安慰剂检验设计" },
        goal: { vi: "Thiết kế Zero-First-Stage và Conley Plausibly Exogenous bounds", en: "Design zero-first-stage and Conley sensitivity bounds", zh: "设计零一阶段检验与 Conley 敏感性边界" },
        prompt: {
          vi: "Với biến công cụ tôi dự định dùng cho đề tài [TOPIC], hãy thiết kế bộ 3 kiểm định củng cố Exclusion Restriction: (1) Zero-First-Stage placebo subsample, (2) Kiểm định cân bằng biến nền (balance on observables), và (3) Phân tích biên Conley et al. (2012) Plausibly Exogenous.",
          en: "For my candidate IV on [TOPIC], design a 3-part exclusion defense: (1) a Zero-First-Stage placebo subsample, (2) covariate balance tests on Z, and (3) Conley et al. (2012) plausibly exogenous bounds.",
          zh: "针对 [TOPIC] 的拟用工具变量，请设计三项排他性佐证方案：(1) 零一阶段安慰剂子样本，(2) 工具变量协变量平衡检验，(3) Conley (2012) 近似外生敏感性边界。",
        },
      },
      {
        id: "s3",
        stageNum: "Stage 03",
        title: { vi: "Sinh Mã 2SLS + Effective F + Anderson-Rubin CI", en: "2SLS + Effective F + AR CI Code", zh: "2SLS、有效 F 与 AR 区间代码" },
        goal: { vi: "Tạo script R/Stata chuẩn Lee et al. (2022)", en: "Generate Lee et al. (2022) compliant R/Stata code", zh: "生成符合 Lee 等 (2022) 标准的脚本" },
        prompt: {
          vi: "Viết script R (`fixest` + `ivmodel`) và Stata (`ivreghdfe` + `weakivtest`) cho đề tài [TOPIC] để ước lượng OLS, Reduced-Form, First-Stage và 2SLS có fixed effects, báo cáo Olea-Pflueger Effective F và khoảng tin cậy Anderson-Rubin.",
          en: "Write R (`fixest` + `ivmodel`) and Stata (`ivreghdfe` + `weakivtest`) scripts for [TOPIC] estimating OLS, Reduced-Form, First-Stage, and 2SLS with fixed effects, reporting Olea-Pflueger Effective F and Anderson-Rubin CIs.",
          zh: "请为 [TOPIC] 编写 R (`fixest` + `ivmodel`) 与 Stata (`ivreghdfe` + `weakivtest`) 脚本，完整输出 OLS、简化式、一阶段与 2SLS 结果及 Olea-Pflueger 有效 F 值与 AR 置信区间。",
        },
      },
      {
        id: "s4",
        stageNum: "Stage 04",
        title: { vi: "Kiểm định Shift-Share (Rotemberg & AKM) hoặc UJIVE", en: "Shift-Share / UJIVE Diagnostics", zh: "Shift-Share / UJIVE 专项诊断" },
        goal: { vi: "Xử lý cấu trúc biến công cụ phức tạp theo chuẩn mới nhất", en: "Handle modern Bartik or examiner-leniency IV diagnostics", zh: "处理现代份额移动或评审宽松度工具诊断" },
        prompt: {
          vi: "Nếu đề tài [TOPIC] sử dụng Shift-Share (Bartik) IV, hãy viết quy trình kiểm định Rotemberg weights (Goldsmith-Pinkham et al., 2020) và sai số chuẩn AKM (Borusyak et al., 2022), kèm danh sách bảng biểu cần đưa vào Phụ lục.",
          en: "If [TOPIC] uses a Shift-Share (Bartik) IV, outline the exact diagnostic workflow for Rotemberg weights (GPSS, 2020) and AKM standard errors (BHJ, 2022), plus an Online Appendix table checklist.",
          zh: "若 [TOPIC] 采用份额移动 (Bartik) 工具变量，请给出 Rotemberg 权重诊断与 AKM 标准误计算流程，并列出网络附录必备表格清单。",
        },
      },
      {
        id: "s5",
        stageNum: "Stage 05",
        title: { vi: "Đặc tả Nhóm Compliers & Giải trình IV vs OLS", en: "Complier Profiling & IV-OLS Gap", zh: "依从者画像与 IV-OLS 差异阐释" },
        goal: { vi: "Giải thích chặt chẽ vì sao hệ số 2SLS khác OLS", en: "Explain IV-OLS divergence via complier LATE and attenuation", zh: "从依从者 LATE 与衰减偏误解释 IV 与 OLS 差异" },
        prompt: {
          vi: "Giúp tôi xây dựng phần phân tích đặc trưng nhóm Compliers (Abadie kappa weighting) cho đề tài [TOPIC] và viết đoạn lập luận giải thích vì sao hệ số 2SLS khác với OLS mà không rơi vào suy diễn chủ quan.",
          en: "Help me design a Complier characterization analysis (Abadie kappa weighting) for [TOPIC] and draft a rigorous explanation of why 2SLS differs from OLS.",
          zh: "请协助为 [TOPIC] 设计依从者特征刻画（Abadie kappa 权重），并起草解释 2SLS 与 OLS 系数差异的严谨论证。",
        },
      },
      {
        id: "s6",
        stageNum: "Stage 06",
        title: { vi: "Phản biện Reviewer 2 về Exclusion & Monotonicity", en: "Reviewer-2 Exclusion Rebuttal", zh: "审稿人排他性与单调性答辩" },
        goal: { vi: "Chủ động chặn trước các đòn phản biện tử huyệt của bài IV", en: "Pre-empt fatal IV critiques on exclusion and monotonicity", zh: "提前化解工具变量论文最致命的审稿质疑" },
        prompt: {
          vi: "Đóng vai Reviewer 2 của tạp chí kinh tế/tài chính Q1 phản biện thiết kế IV của đề tài [TOPIC]. Hãy chỉ ra 5 lỗ hổng nguy hiểm nhất (vi phạm loại trừ, biến công cụ yếu, đơn điệu, cụm sai số chuẩn) và gợi ý bằng chứng thực nghiệm để phản biện thuyết phục.",
          en: "Act as a Q1 economics/finance Reviewer 2 critiquing the IV design for [TOPIC]. Highlight the 5 most dangerous threats (exclusion, weak IV, monotonicity, clustering) and the exact empirical evidence needed to rebut each.",
          zh: "请扮演 Q1 经管期刊 2 号审稿人，针对 [TOPIC] 的 IV 设计指出 5 大致命隐患（排他性、弱工具、单调性、聚类误差），并给出逐条实证回应方案。",
        },
      },
    ],
  },

  "synthetic-control-matching": {
    methodSlug: "synthetic-control-matching",
    accent: "orange",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Kiểm soát Tổng hợp (SCM) & Ghép cặp (Matching) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Synthetic Control (SCM) & Matching in the AI Era",
      zh: "旗舰专项升级：AI 时代的合成控制法 (SCM) 与匹配法实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến SCM/CEM/EB · Kiểm toán RMSPE & Love Plot · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: SCM/Matching Router · RMSPE & Love-Plot Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：SCM/匹配选型 · RMSPE 与平衡性审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "synthetic-control-method", label: "SCM ↗" },
      { slug: "synthetic-difference-in-differences-sdid", label: "SDID ↗" },
      { slug: "coarsened-exact-matching-cem", label: "CEM ↗" },
      { slug: "entropy-balancing", label: "Entropy Bal. ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn SCM / Matching & Sinh Code", en: "1. SCM / Matching Router & Code", zh: "1. SCM/匹配选型与代码" },
      auditor: { vi: "2. Kiểm toán RMSPE & Độ cân bằng", en: "2. RMSPE & Balance Auditor", zh: "2. RMSPE 与平衡性审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Đánh giá tác động của chính sách thị trường carbon thí điểm cấp tỉnh lên cường độ phát thải công nghiệp",
      en: "Causal impact of a provincial pilot carbon-pricing policy on industrial emissions intensity",
      zh: "省级碳排放权交易试点政策对工业碳排放强度的因果效应（合成控制法）",
    },
    auditReportPrefix: "scm-matching-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán SCM & Ghép cặp (Abadie 2021 / King & Nielsen 2019)",
      en: "Q1 Synthetic Control & Matching Credibility Audit",
      zh: "Q1 合成控制与匹配法可信度审计报告",
    },
    routerScenarios: [
      {
        id: "classic-ascm",
        label: { vi: "1–Vài đơn vị can thiệp cấp vĩ mô (SCM / Augmented SCM)", en: "Single/Few Treated Macro Units (SCM / ASCM)", zh: "单个或少数宏观处理单元 (SCM / ASCM)" },
        summary: {
          vi: "1 quốc gia, 1 tỉnh hoặc vài thành phố nhận chính sách với chuỗi thời gian dài trước can thiệp (T0 >= 10).",
          en: "One or a few treated regions/firms with a rich pre-treatment panel (T0 >= 10 periods) and a clean donor pool.",
          zh: "单个或少数地区/企业接受政策冲击，且具备较长事前时间序列（T0 >= 10 期）与干净的对照池。",
        },
        recommendedEstimator: {
          vi: "Synthetic Control (Abadie, 2021) + Augmented SCM (Ben-Michael et al., 2021) / SDID (Arkhangelsky et al., 2021)",
          en: "Synthetic Control (Abadie, 2021) + Augmented SCM (Ben-Michael et al., 2021) / SDID",
          zh: "合成控制法 (Abadie, 2021) + 增强合成控制 (ASCM) / 合成双重差分 (SDID)",
        },
        robustnessPair: {
          vi: "In-Space & In-Time Placebo Tests + Post/Pre RMSPE Ratio + Leave-One-Out Donor Sensitivity",
          en: "In-Space & In-Time Placebos + Post/Pre RMSPE Ratio + Leave-One-Out Donor Check",
          zh: "空间与时间安慰剂检验 + 事后/事前 RMSPE 比值 + 留一对照单元敏感性检验",
        },
        rationale: {
          vi: "Khi khớp tiền can thiệp chưa hoàn hảo, Augmented SCM (Ridge-augmented) hiệu chỉnh phần dư bằng mô hình kết quả mà vẫn giữ độ thưa (sparsity) và tính minh bạch trọng số của SCM.",
          en: "When pre-treatment fit is imperfect, Ridge Augmented SCM debiases residual imbalance while preserving SCM's transparent, sparse donor weights.",
          zh: "当事前拟合尚有残差时，岭回归增强合成控制 (ASCM) 可在保留权重稀疏透明性的同时有效去偏。",
        },
        pitfallWarning: {
          vi: "Đưa đơn vị chịu tác động tràn lan (spillover) vào donor pool hoặc chỉ khớp một vài năm tiền can thiệp gây overfitting giả tạo.",
          en: "Including spillover-affected units in the donor pool or overfitting with too few pre-treatment periods.",
          zh: "将受溢出效应波及的地区纳入对照池，或事前时期过短导致虚假过拟合。",
        },
        glossaryLinks: [
          { slug: "synthetic-control-method", label: "SCM ↗" },
          { slug: "synthetic-difference-in-differences-sdid", label: "SDID ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (tidysynth + augsynth)",
            code: `# Q1 Synthetic Control & Augmented SCM Pipeline
library(augsynth)
library(synthdid)

# 1. Ridge Augmented Synthetic Control (Ben-Michael et al., 2021)
asyn <- augsynth(outcome ~ treated, unit = region_id, time = year,
                 data = df, progfunc = "Ridge", scm = TRUE)
summary(asyn)
plot(asyn)

# 2. Synthetic DID cross-check (Arkhangelsky et al., 2021)
setup <- panel.matrices(df, unit = "region_id", time = "year", outcome = "outcome", treatment = "treated")
tau_sdid <- synthdid_estimate(setup$Y, setup$N0, setup$T0)
print(summary(tau_sdid))`,
          },
          {
            id: "stata",
            label: "Stata (synth_runner / sdid)",
            code: `* Synthetic Control with automated in-space placebos & RMSPE p-values
* ssc install synth; ssc install synth_runner; ssc install sdid
tsset region_id year
synth_runner outcome x1 x2 outcome(2012) outcome(2015), trunit(1) trperiod(2018) gen_vars
pval_graphs
sdid outcome region_id year treated, vce(placebo) reps(200)`,
          },
        ],
      },
      {
        id: "cem-ebal",
        label: { vi: "Dữ liệu vi mô lớn — Selection on Observables (CEM / Entropy Balancing)", en: "Large Micro Data — CEM / Entropy Balancing", zh: "大样本微观匹配 (CEM / 熵平衡)" },
        summary: {
          vi: "Hàng trăm đến hàng nghìn doanh nghiệp/cá nhân, cần loại bỏ thiên lệch chọn mẫu trên biến quan sát được mà tránh nghịch lý PSM.",
          en: "Hundreds to thousands of firms/individuals requiring exact covariate balance while avoiding the PSM paradox (King & Nielsen, 2019).",
          zh: "数百至数千企业/个体样本，需在规避 PSM 悖论 (King & Nielsen, 2019) 的前提下实现严格协变量平衡。",
        },
        recommendedEstimator: {
          vi: "Entropy Balancing (Hainmueller, 2012) hoặc Coarsened Exact Matching (CEM) + Doubly Robust Regression (AIPW)",
          en: "Entropy Balancing (Hainmueller, 2012) or Coarsened Exact Matching (CEM) + Doubly Robust AIPW",
          zh: "熵平衡匹配 (Entropy Balancing) 或粗化精确匹配 (CEM) + 双重稳健回归 (AIPW)",
        },
        robustnessPair: {
          vi: "Love Plot (toàn bộ |SMD| < 0.10) + Rosenbaum Bounds (Gamma) hoặc Cinelli-Hazlett Sensemakr",
          en: "Love Plot (all |SMD| < 0.10) + Rosenbaum Bounds (Gamma) or Cinelli-Hazlett Sensemakr",
          zh: "Love Plot 平衡图（全部 |SMD| < 0.10）+ Rosenbaum 或 Cinelli-Hazlett 不可观测偏误敏感性检验",
        },
        rationale: {
          vi: "King & Nielsen (2019) chứng minh 1:1 PSM có thể làm tăng mất cân bằng (PSM paradox). Entropy Balancing cân bằng chính xác kỳ vọng, phương sai và độ lệch mà không loại bỏ mẫu.",
          en: "King & Nielsen (2019) show naive 1:1 PSM can increase imbalance. Entropy Balancing achieves exact balance on means, variances, and skewness without pruning observations.",
          zh: "King & Nielsen (2019) 证实简单 1:1 PSM 可能加剧失衡；熵平衡可在不丢失样本的情况下精确匹配均值、方差与偏度。",
        },
        pitfallWarning: {
          vi: "Tuyên bố kết quả Matching là nhân quả tuyệt đối mà không kiểm định độ nhạy với biến nhiễu không quan sát được (unobserved confounding).",
          en: "Claiming absolute causality from matching alone without running sensitivity analysis for unobserved confounders.",
          zh: "仅凭观测变量匹配便宣称绝对因果，未对不可观测混杂因子做敏感性分析。",
        },
        glossaryLinks: [
          { slug: "coarsened-exact-matching-cem", label: "CEM ↗" },
          { slug: "entropy-balancing", label: "Entropy Bal. ↗" },
          { slug: "balance-diagnostics-love-plot", label: "Love Plot ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (WeightIt + cobalt + sensemakr)",
            code: `# Q1 Entropy Balancing + Love Plot + Unobserved Confounding Sensitivity
library(WeightIt)
library(cobalt)
library(marginaleffects)
library(sensemakr)

# 1. Entropy Balancing on moments (mean & variance)
W_eb <- weightit(treat ~ size + roa + leverage + rd_intensity + factor(industry),
                 data = df, method = "ebal", estimand = "ATT", moments = 2)
bal.tab(W_eb, thresholds = c(m = 0.1))
love.plot(W_eb, thresholds = c(m = 0.1), abs = TRUE)

# 2. Doubly-robust weighted outcome model
fit <- lm(outcome ~ treat * (size + roa + leverage), data = df, weights = W_eb$weights)
avg_comparisons(fit, variables = "treat", vcov = "HC3", newdata = subset(df, treat == 1))`,
          },
          {
            id: "stata",
            label: "Stata (ebalance + cem)",
            code: `* Entropy Balancing & CEM in Stata
* ssc install ebalance; ssc install cem
ebalance treat size roa leverage rd_intensity, targets(2) generate(eb_w)
reg outcome treat size roa leverage [pweight=eb_w], vce(cluster firm_id)

* Cross-check with Coarsened Exact Matching
cem size roa leverage, treatment(treat)
reg outcome treat size roa leverage [iweight=cem_weights], vce(cluster firm_id)`,
          },
        ],
      },
      {
        id: "matching-did-hybrid",
        label: { vi: "Matching + DID Kết hợp (Matched-Panel DID)", en: "Hybrid Matching + DID (Matched Panel)", zh: "匹配 + 双重差分混合设计 (Matched DID)" },
        summary: {
          vi: "Kết hợp Entropy Balancing / CEM trên đặc điểm tiền can thiệp với Staggered DID để vừa khử chọn mẫu vừa khử yếu tố cố định không quan sát.",
          en: "Combine pre-treatment Entropy Balancing/CEM with DID to address both observable selection and time-invariant unobserved heterogeneity.",
          zh: "将事前熵平衡/CEM 与 DID 结合，同时缓解观测选择偏误与不随时间变化的不可观测异质性。",
        },
        recommendedEstimator: {
          vi: "Doubly Robust Callaway & Sant'Anna (2021) hoặc Entropy-Balanced Event Study",
          en: "Doubly Robust Callaway & Sant'Anna (2021) or Entropy-Balanced Event Study",
          zh: "双重稳健 Callaway-Sant'Anna DID 或熵平衡事件研究法",
        },
        robustnessPair: {
          vi: "So sánh Unmatched DID vs Matched DID + Kiểm định tiền xu hướng song song sau ghép cặp",
          en: "Compare Unmatched vs. Matched DID + Post-matching pre-trends event study",
          zh: "对比未匹配与匹配后 DID 结果 + 匹配后平行趋势检验",
        },
        rationale: {
          vi: "Chỉ khớp các biến đo TRƯỚC thời điểm can thiệp (strictly pre-treatment) để tránh bad controls và thiên lệch hồi quy về trung bình (regression to the mean).",
          en: "Match strictly on pre-treatment covariates (never post-treatment mediators) and guard against matching on noisy pre-treatment outcome shocks.",
          zh: "严格仅使用事前协变量进行匹配，避免坏控制变量与均值回归偏误。",
        },
        pitfallWarning: {
          vi: "Ghép cặp trực tiếp trên biến kết quả năm t-1 có nhiều nhiễu ngẫu nhiên gây hiệu ứng Ashenfelter's dip / regression to the mean.",
          en: "Matching directly on a noisy t-1 outcome shock, which induces artificial regression-to-the-mean bias.",
          zh: "直接按含随机噪声的 t-1 期结果匹配，极易诱发均值回归偏误。",
        },
        glossaryLinks: [
          { slug: "propensity-score-matching-2033", label: "PSM ↗" },
          { slug: "balance-diagnostics-love-plot", label: "Love Plot ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (ebal + fixest)",
            code: `library(WeightIt)
library(fixest)
# Match strictly on pre-treatment cross-section (baseline year)
W_base <- weightit(ever_treated ~ size_pre + roa_pre + age_pre,
                   data = df_pre, method = "ebal", estimand = "ATT")
df_pre$eb_w <- W_base$weights
df_panel <- merge(df_panel, df_pre[, c("firm_id", "eb_w")], by = "firm_id")

# Weighted Event-Study DID
es <- feols(outcome ~ i(rel_time, ever_treated, ref = -1) | firm_id + year,
            data = df_panel, weights = ~eb_w, cluster = ~firm_id)
iplot(es)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "max_smd",
        kind: "number",
        label: { vi: "Độ lệch chuẩn hóa tối đa sau ghép cặp (Max |SMD|)", en: "Post-Matching Maximum |SMD| (Love Plot)", zh: "匹配后最大标准化均值差 (Max |SMD|)" },
        min: 0,
        max: 0.35,
        step: 0.01,
        defaultValue: 0.04,
        benchmarkLabel: "|SMD| < 0.10 (ideal < 0.05)",
        evaluate: (v) =>
          v <= 0.05
            ? { status: "pass", note: { vi: "Cân bằng xuất sắc (|SMD| <= 0.05): đạt chuẩn Q1 cao nhất cho mọi hiệp biến.", en: "Excellent covariate balance (|SMD| <= 0.05) across all confounders.", zh: "协变量平衡极佳（|SMD| <= 0.05），完全满足顶刊标准。" } }
            : v <= 0.1
              ? { status: "warn", note: { vi: "Đạt ngưỡng chấp nhận (<= 0.10), nhưng nên bổ sung hồi quy Doubly Robust để khử phần dư còn lại.", en: "Acceptable (<= 0.10); pair with doubly-robust regression adjustment for remaining imbalance.", zh: "处于可接受区间（<= 0.10），建议结合双重稳健回归消除残余不平衡。" } }
              : { status: "fail", note: { vi: "Mất cân bằng nghiêm trọng (|SMD| > 0.10): chuyển sang Entropy Balancing hoặc CEM ngay.", en: "Severe covariate imbalance (> 0.10): switch to Entropy Balancing or CEM.", zh: "协变量严重失衡（> 0.10）：请立即改用熵平衡或 CEM。" } },
      },
      {
        id: "pre_periods",
        kind: "number",
        label: { vi: "Số kỳ tiền can thiệp (Pre-Treatment Periods T0 cho SCM)", en: "Pre-Treatment Periods (T0 for SCM)", zh: "合成控制事前时期数 (T0)" },
        min: 2,
        max: 30,
        step: 1,
        defaultValue: 12,
        benchmarkLabel: "T0 >= 10 (ideal >= 15)",
        evaluate: (v) =>
          v >= 10
            ? { status: "pass", note: { vi: "Chuỗi tiền can thiệp đủ dài để giảm thiểu rủi ro khớp quá mức trọng số donor (Abadie, 2021).", en: "Sufficient pre-treatment horizon to limit donor-weight overfitting (Abadie, 2021).", zh: "事前窗口充足，可有效抑制对照池权重过拟合风险。" } }
            : v >= 6
              ? { status: "warn", note: { vi: "T0 trung bình (6–9): nên dùng thêm Ridge Augmented SCM hoặc SDID để ổn định ước lượng.", en: "Moderate T0 (6-9): complement with Ridge ASCM or SDID.", zh: "事前时期偏短：建议配合 Ridge ASCM 或 SDID 增强稳健性。" } }
              : { status: "fail", note: { vi: "Quá ít kỳ trước can thiệp (T0 < 6): SCM dễ khớp nhiễu ngẫu nhiên!", en: "Too few pre-treatment periods (< 6): SCM risks severe interpolation/overfitting bias.", zh: "事前时期过短（< 6）：SCM 极易拟合随机噪声！" } },
      },
      {
        id: "placebo_p",
        kind: "number",
        label: { vi: "p-value từ In-Space Placebo / RMSPE Ratio Rank", en: "In-Space Placebo RMSPE Ratio p-value", zh: "空间安慰剂 RMSPE 比值 p 值" },
        min: 0.01,
        max: 0.5,
        step: 0.01,
        defaultValue: 0.04,
        benchmarkLabel: "p <= 0.05 (rank top 5%)",
        evaluate: (v) =>
          v <= 0.05
            ? { status: "pass", note: { vi: "Tác động vượt trội rõ rệt so với phân phối giả dược toàn donor pool.", en: "Treatment effect stands out sharply against the donor-pool placebo distribution.", zh: "处理效应显著优于对照池安慰剂分布。" } }
            : v <= 0.1
              ? { status: "warn", note: { vi: "Ý nghĩa ở mức 10%: lưu ý số lượng đơn vị trong donor pool giới hạn giá trị p nhỏ nhất (1/J).", en: "Marginally significant (p <= 0.10); note minimum achievable p is bounded by 1/J donors.", zh: "10% 水平边缘显著：注意最小可达 p 值受限于对照池数量 1/J。" } }
              : { status: "fail", note: { vi: "Chưa vượt qua kiểm định giả dược (p > 0.10): chưa đủ bằng chứng loại trừ biến động ngẫu nhiên.", en: "Fails placebo permutation test (p > 0.10): indistinguishable from random donor noise.", zh: "未通过安慰剂排列检验（p > 0.10）：难以排除随机波动。" } },
      },
      {
        id: "unobs_sens",
        kind: "boolean",
        label: { vi: "Đã chạy Leave-One-Out Donor / Rosenbaum-Sensemakr Sensitivity", en: "Leave-One-Out Donor or Unobserved Confounding Sensitivity Done", zh: "已完成留一对照单元或不可观测混杂敏感性检验" },
        defaultValue: true,
        benchmarkLabel: "Required for Q1",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: chứng minh kết quả không phụ thuộc 1 đơn vị donor đơn lẻ hoặc biến ẩn nhẹ.", en: "Meets Q1 standard: rules out single-donor dominance and weak unobserved confounders.", zh: "符合 Q1 要求：排除了单一对照单元主导或轻度不可观测混杂。" } }
            : { status: "fail", note: { vi: "Thiếu kiểm định độ nhạy bắt buộc: cần bổ sung ngay trước khi nộp bài.", en: "Missing mandatory sensitivity test: add before journal submission.", zh: "缺少必检敏感性分析：投稿前必须补充。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI loại chọn lọc đơn vị khỏi Donor Pool", en: "No Cherry-Picking Donor Pool Exclusions", zh: "严禁利用 AI 筛选剔除对照池单元" }, detail: { vi: "Không dùng AI thử nhiều tổ hợp donor pool khác nhau để chọn tổ hợp tạo hiệu ứng lớn nhất.", en: "Never iterate over donor-pool subsets with AI to maximize the estimated post-treatment gap.", zh: "绝不可让 AI 反复组合对照池以挑选事后缺口最大的结果。" } },
      { zone: "red", title: { vi: "Cấm ghép cặp trên biến sau can thiệp (Post-Treatment)", en: "No Matching on Post-Treatment Variables", zh: "严禁基于事后变量进行匹配" }, detail: { vi: "Ghép cặp trên biến bị tác động bởi chính sách sẽ phá hủy nhận diện nhân quả (collider/overcontrol bias).", en: "Matching on post-treatment mediators or outcomes induces severe collider and overcontrol bias.", zh: "按受政策影响的事后变量匹配会引入严重的对撞偏误与过度控制偏误。" } },
      { zone: "red", title: { vi: "Cấm tự chế trọng số Synthetic Control bằng LLM", en: "No LLM-Fabricated Synthetic Weights", zh: "严禁由 LLM 凭空估算合成权重" }, detail: { vi: "Trọng số tối ưu W* và V* phải được giải bằng bài toán tối ưu lồi trong R/Stata/Python.", en: "Optimal donor weights W* and predictor weights V* must be solved strictly via convex optimization in R/Stata/Python.", zh: "最优权重 W* 与 V* 必须通过 R/Stata/Python 凸优化求解。" } },
      { zone: "yellow", title: { vi: "Chọn biến dự báo tiền can thiệp (Predictor Selection)", en: "Pre-Treatment Predictor Selection", zh: "事前预测变量筛选" }, detail: { vi: "AI có thể gợi ý bộ biến dự báo chuẩn ngành, nhưng phải báo cáo kiểm định nhạy cảm với nhiều cách chọn biến (Ferman et al., 2020).", en: "AI can suggest domain predictors, but always run specification sensitivity across predictor sets (Ferman et al., 2020).", zh: "AI 可建议领域预测变量，但必须按 Ferman 等 (2020) 报告不同变量组合的敏感性。" } },
      { zone: "yellow", title: { vi: "So sánh đa thuật toán (SCM / ASCM / SDID / Ebal)", en: "Multi-Estimator Cross-Checking", zh: "多方法交叉验证" }, detail: { vi: "Dùng AI sinh bộ script chạy song song SCM, ASCM và SDID, rồi tác giả tự đối chiếu độ nhất quán ước lượng.", en: "Use AI to scaffold parallel SCM, ASCM, and SDID runs, then manually audit weight sparsity and estimate stability.", zh: "用 AI 生成并行运行脚本，由作者人工核查权重稀疏度与估计稳定性。" } },
      { zone: "yellow", title: { vi: "Kiểm tra vi phạm SUTVA & tràn lan địa lý", en: "Spatial Spillover / SUTVA Audit", zh: "空间溢出效应排查" }, detail: { vi: "Dùng AI rà soát liên kết chuỗi cung ứng/địa lý của các đơn vị trong donor pool, sau đó xác minh bằng dữ liệu thực tế.", en: "Use AI to flag plausible geographic or supply-chain spillovers among donors, then verify empirically.", zh: "用 AI 排查对照单元的地理或供应链溢出风险并做实证剔除测试。" } },
      { zone: "green", title: { vi: "Tự động vẽ Love Plot & Placebo Gap Plots", en: "Publication-Grade Love & Placebo Plots", zh: "期刊级 Love Plot 与安慰剂图绘制" }, detail: { vi: "Tạo nhanh đồ thị `cobalt::love.plot` và biểu đồ đường đứt nét placebo RMSPE sắc nét chuẩn tạp chí Q1.", en: "Generate publication-grade `cobalt::love.plot` and shaded in-space placebo trajectory plots.", zh: "快速生成高质量 `cobalt::love.plot` 与空间安慰剂轨迹图。" } },
      { zone: "green", title: { vi: "Sinh mã WeightIt / augsynth / synthdid", en: "Standardized SCM & Matching Code", zh: "标准化 SCM 与匹配代码生成" }, detail: { vi: "Tiết kiệm thời gian viết mã chuyển đổi ma trận panel và xuất bảng trọng số donor.", en: "Accelerate panel-matrix formatting, Entropy Balancing scripts, and donor-weight summary tables.", zh: "高效生成面板矩阵转换、熵平衡脚本与对照权重汇总表。" } },
      { zone: "green", title: { vi: "Kiểm tra tính đầy đủ checklist báo cáo Abadie (2021)", en: "Abadie (2021) Reporting Checklist Audit", zh: "Abadie (2021) 报告规范自查" }, detail: { vi: "Rà soát đủ trọng số donor, pre-RMSPE, in-time placebo và leave-one-out trước khi nộp bản thảo.", en: "Audit manuscript completeness against Abadie's (2021) JEL reporting standards.", zh: "投稿前对照 Abadie (2021) JEL 规范逐项核查报告完整度。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu sử dụng phương pháp Kiểm soát Tổng hợp / Ghép cặp và chỉ dùng AI hỗ trợ tạo khung mã nguồn (R/Stata) cho các bài kiểm định độ nhạy (placebo, leave-one-out, Love plot). Toàn bộ tiêu chí chọn donor pool, tối ưu hóa trọng số và suy luận thống kê được thực thi và kiểm chứng hoàn toàn bởi nhóm tác giả.",
      en: "This Synthetic Control / Matching study used generative AI solely to scaffold R/Stata code for placebo, leave-one-out, and balance-plot diagnostics. Donor-pool eligibility rules, weight optimization, and all reported causal estimates were executed and verified independently by the authors.",
      zh: "本合成控制/匹配研究仅使用生成式 AI 辅助编写安慰剂、留一检验与平衡图脚本。对照池筛选规则、权重优化与全部因果估计均由作者在 R/Stata 中独立执行与核验。",
    },
    promptKit: [
      {
        id: "s1",
        stageNum: "Stage 01",
        title: { vi: "Thiết kế Donor Pool & Kiểm tra SUTVA", en: "Donor Pool & Spillover Design", zh: "对照池构建与溢出排查" },
        goal: { vi: "Xây dựng tiêu chí loại trừ đơn vị nhiễu và tránh interpolation bias", en: "Define clean donor criteria and prevent interpolation bias", zh: "制定干净的对照池筛选与外推防控规则" },
        prompt: {
          vi: "Tôi đang thiết kế nghiên cứu SCM / Matching cho đề tài: [TOPIC]. Hãy giúp tôi: (1) Đề xuất 4 tiêu chí khách quan để chọn và lọc Donor Pool; (2) Chỉ ra các đơn vị có nguy cơ chịu spillover cần loại trừ; (3) Nên chọn SCM cổ điển, Augmented SCM, SDID hay Entropy Balancing?",
          en: "I am designing an SCM / Matching study on: [TOPIC]. Help me: (1) define 4 objective donor-pool eligibility criteria; (2) flag units at risk of policy spillover; (3) decide between classic SCM, Augmented SCM, SDID, or Entropy Balancing.",
          zh: "我正在就 [TOPIC] 设计合成控制/匹配研究。请协助：(1) 制定 4 项客观的对照池筛选标准；(2) 识别存在政策溢出风险需剔除的单元；(3) 比较经典 SCM、ASCM、SDID 与熵平衡的适用性。",
        },
      },
      {
        id: "s2",
        stageNum: "Stage 02",
        title: { vi: "Viết Mã Ước lượng Chính (augsynth / WeightIt)", en: "Primary Estimation Code", zh: "主模型估计脚本生成" },
        goal: { vi: "Tạo script R/Stata chạy SCM/ASCM hoặc Entropy Balancing + Love Plot", en: "Generate R/Stata code for SCM/ASCM or Entropy Balancing", zh: "生成 SCM/ASCM 或熵平衡与 Love Plot 脚本" },
        prompt: {
          vi: "Viết mã R hoàn chỉnh cho đề tài [TOPIC] sử dụng `augsynth` và `synthdid` (hoặc `WeightIt` + `cobalt` nếu dữ liệu vi mô), bao gồm bảng trọng số donor / bảng cân bằng |SMD| và đồ thị khớp tiền can thiệp.",
          en: "Write complete R code for [TOPIC] using `augsynth` and `synthdid` (or `WeightIt` + `cobalt` for micro data), outputting donor weights / |SMD| balance tables and pre-treatment fit plots.",
          zh: "请为 [TOPIC] 编写完整 R 脚本（使用 `augsynth` 与 `synthdid`，或微观数据使用 `WeightIt` + `cobalt`），输出对照权重/平衡表与事前拟合图。",
        },
      },
      {
        id: "s3",
        stageNum: "Stage 03",
        title: { vi: "Pin Kiểm định Placebo (In-Space & In-Time)", en: "In-Space & In-Time Placebos", zh: "空间与时间安慰剂检验" },
        goal: { vi: "Xây dựng phân phối giả dược RMSPE ratio chuẩn Abadie (2021)", en: "Build RMSPE ratio permutation inference per Abadie (2021)", zh: "构建符合 Abadie (2021) 的 RMSPE 比值排列推断" },
        prompt: {
          vi: "Viết quy trình và mã R/Stata thực hiện: (1) In-space placebo cho toàn bộ donor pool kèm tính tỷ số Post/Pre RMSPE và p-value thứ hạng; (2) In-time placebo bằng cách dời giả thời điểm can thiệp lùi về giữa giai đoạn trước can thiệp cho đề tài [TOPIC].",
          en: "Write R/Stata code for [TOPIC] to run: (1) full donor-pool in-space placebos with Post/Pre RMSPE ratios and permutation p-values; (2) an in-time placebo shifting treatment back to the mid-pre-treatment period.",
          zh: "请为 [TOPIC] 编写 R/Stata 脚本实现：(1) 全对照池空间安慰剂检验及事后/事前 RMSPE 比值 p 值；(2) 将政策时点前移至事前中段的时间安慰剂检验。",
        },
      },
      {
        id: "s4",
        stageNum: "Stage 04",
        title: { vi: "Kiểm định Leave-One-Out & Biến ẩn (Sensemakr)", en: "Leave-One-Out & Confounding Sensitivity", zh: "留一检验与不可观测混杂敏感性" },
        goal: { vi: "Đánh giá độ bền khi bỏ donor lớn nhất hoặc tồn tại nhiễu ẩn", en: "Test sensitivity to dropping top donors or unobserved confounders", zh: "评估剔除核心对照单元或存在隐性混杂时的稳健性" },
        prompt: {
          vi: "Tạo script kiểm định Leave-One-Out (lần lượt loại từng đơn vị có trọng số dương trong SCM) hoặc phân tích độ nhạy biến ẩn Cinelli & Hazlett (`sensemakr` / Rosenbaum bounds) cho đề tài [TOPIC].",
          en: "Generate a Leave-One-Out donor sensitivity loop (dropping each positive-weight donor in turn) or Cinelli-Hazlett `sensemakr` unobserved confounding audit for [TOPIC].",
          zh: "请为 [TOPIC] 生成留一对照单元敏感性循环脚本（逐一剔除正权重对照），或微观匹配下的 Cinelli-Hazlett `sensemakr` 不可观测混杂敏感性分析。",
        },
      },
      {
        id: "s5",
        stageNum: "Stage 05",
        title: { vi: "Giải trình Vì sao Tránh PSM Cổ điển (King & Nielsen)", en: "Defending Against PSM Paradox", zh: "回应 PSM 悖论与方法选择论证" },
        goal: { vi: "Viết đoạn lập luận phương pháp sắc bén về lựa chọn kỹ thuật cân bằng", en: "Draft crisp methodological justification for CEM/Ebal/SCM", zh: "撰写精炼的方法选型论证" },
        prompt: {
          vi: "Viết đoạn biện luận học thuật chuẩn Q1 (150–200 từ) cho đề tài [TOPIC] giải thích vì sao nhóm tác giả ưu tiên Entropy Balancing / CEM / Augmented SCM thay vì chỉ dùng 1:1 Propensity Score Matching truyền thống (dẫn King & Nielsen, 2019; Abadie, 2021).",
          en: "Draft a 150-200 word Q1 methodology paragraph for [TOPIC] explaining why we prefer Entropy Balancing / CEM / Augmented SCM over naive 1:1 PSM (citing King & Nielsen, 2019; Abadie, 2021).",
          zh: "请为 [TOPIC] 起草一段 150-200 字的 Q1 方法论证段落，说明为何采用熵平衡/CEM/增强合成控制而非简单 1:1 倾向得分匹配（引用 King & Nielsen, 2019; Abadie, 2021）。",
        },
      },
      {
        id: "s6",
        stageNum: "Stage 06",
        title: { vi: "Phản biện Reviewer 2 Chuẩn JEL / AER", en: "Reviewer-2 SCM/Matching Audit", zh: "顶刊审稿人 2 号模拟质询" },
        goal: { vi: "Kiểm tra trước mọi câu hỏi hóc búa về trọng số, spillover và nhiễu ẩn", en: "Anticipate tough critiques on weights, spillovers, and hidden bias", zh: "预演关于权重、溢出与隐性偏误的尖锐质疑" },
        prompt: {
          vi: "Đóng vai Reviewer 2 khó tính thẩm định bản thảo SCM/Matching cho đề tài [TOPIC]. Hãy đặt 5 câu hỏi phản biện sắc bén nhất (interpolation bias, cherry-picked predictors, spillover, common support, unobserved confounders) và cách trả lời kèm bảng kiểm định.",
          en: "Act as a strict Q1 Reviewer 2 auditing my SCM/Matching manuscript on [TOPIC]. Ask the 5 sharpest critiques (interpolation bias, predictor specification, spillover, common support, unobserved confounding) with concrete empirical rebuttals.",
          zh: "请扮演严格的 Q1 审稿人，针对 [TOPIC] 的 SCM/匹配研究提出 5 个最尖锐的质疑（外推偏误、预测变量选择、溢出效应、共同支撑域、不可观测混杂），并给出实证回应表设计。",
        },
      },
    ],
  },
};
