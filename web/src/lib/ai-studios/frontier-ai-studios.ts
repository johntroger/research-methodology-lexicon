import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const FRONTIER_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "double-causal-ml": {
    methodSlug: "double-causal-ml",
    accent: "indigo",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Học máy Nhân quả (Double ML & Causal Forests) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Double Machine Learning & Causal Forests (DML / GRF) in the AI Era",
      zh: "旗舰专项升级：AI 时代的双重机器学习与因果森林 (DML / GRF) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến DML/GRF & Sinh Code · Kiểm toán Cross-Fitting, Overlap & RATE · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: DML/GRF Router & Code · Cross-Fitting & Overlap Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：DML/GRF 选型与代码 · 交叉拟合与重叠度审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "double-machine-learning", label: "Double ML ↗" },
      { slug: "causal-forest", label: "Causal Forest ↗" },
      { slug: "neyman-orthogonality-cross-fitting", label: "Neyman & Cross-Fit ↗" },
      { slug: "endogeneity", label: "Unconfoundedness ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn DML / Causal Forest & Sinh Code", en: "1. DML / GRF Router & Code", zh: "1. DML/GRF 选型与代码" },
      auditor: { vi: "2. Kiểm toán Cross-Fit, Overlap & RATE", en: "2. Cross-Fit & Overlap Auditor", zh: "2. 交叉拟合与重叠度审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Ước lượng tác động nhân quả dị biệt (CATE) của khuyến mãi cá nhân hóa bằng AI lên giữ chân khách hàng thương mại điện tử",
      en: "Estimating heterogeneous treatment effects (CATE) of AI-personalized retention offers on e-commerce customer churn",
      zh: "AI 个性化留存激励对电商客户复购的异质性因果效应估计 (DML / Causal Forest)",
    },
    auditReportPrefix: "double-causal-ml-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Double ML & Causal Forests Chuẩn Chernozhukov (2018) / Wager-Athey (Q1)",
      en: "Q1 Double ML & Causal Forest Rigor Audit (Chernozhukov / Wager-Athey)",
      zh: "Q1 双重机器学习与因果森林严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "dml-ate",
        label: { vi: "Ước lượng ATE/LATE với Biến Kiểm soát Chiều Cao (DoubleML: PLR / IRM / PLIV)", en: "High-Dimensional ATE / LATE (DoubleML)", zh: "高维协变量平均因果效应 (DoubleML)" },
        summary: {
          vi: "Hàng chục đến hàng trăm biến nhiễu phi tuyến (dữ liệu giao dịch, văn bản embeddings) -> dùng Neyman Orthogonality + K-Fold Cross-Fitting khử thiên lệch điều chuẩn.",
          en: "Dozens to hundreds of nonlinear confounders (transactions, embeddings) -> Neyman orthogonality + K-fold cross-fitting removes regularization bias.",
          zh: "面对数十至数百维非线性混杂变量（交易、文本向量），利用 Neyman 正交性与 K 折交叉拟合消除正则化偏误。",
        },
        recommendedEstimator: {
          vi: "DoubleML (`DoubleML` R/Python — Chernozhukov et al., 2018) + Repeated 5-Fold Cross-Fitting + Multi-Learner Benchmark (Lasso, RF, XGBoost)",
          en: "DoubleML (R/Python) + Repeated 5-Fold Cross-Fitting + Multi-Learner Comparison (Lasso, RF, XGBoost)",
          zh: "DoubleML + 重复 5 折交叉拟合 + 多学习器交叉验证（Lasso、随机森林、XGBoost）",
        },
        robustnessPair: {
          vi: "Chernozhukov et al. (2022) Omitted Variable Sensitivity (`sensitivity_analysis` in DoubleML) + Trimming Propensity Score Overlap (0.05–0.95)",
          en: "DML Omitted-Variable Sensitivity (`sensitivity_analysis`) + Propensity Overlap Histogram (0.05–0.95)",
          zh: "DML 遗漏变量敏感性分析 (`sensitivity_analysis`) + 倾向得分重叠直方图检验",
        },
        rationale: {
          vi: "DML không tự giải quyết biến nhiễu không quan sát được (trừ khi dùng PLIV có biến công cụ); sức mạnh cốt lõi của nó là kiểm soát linh hoạt biến nhiễu quan sát được chiều cao mà vẫn giữ khoảng tin cậy tiệm cận chuẩn.",
          en: "DML does not cure unobserved confounding unless paired with an instrument (PLIV); its strength is valid inference under high-dimensional nonlinear confounding.",
          zh: "除非配合工具变量 (PLIV)，DML 不能自动消除不可观测混杂；其核心优势在于高维非线性控制下的有效统计推断。",
        },
        pitfallWarning: {
          vi: "Đưa biến hậu can thiệp (post-treatment mediators/colliders) vào ma trận X chiều cao làm sụp đổ nhận diện nhân quả.",
          en: "Feeding post-treatment mediators or colliders into the high-dimensional X matrix, destroying causal identification.",
          zh: "将事后中介或对撞变量直接塞入高维控制矩阵 X，彻底破坏因果识别。",
        },
        glossaryLinks: [
          { slug: "double-machine-learning", label: "Double ML ↗" },
          { slug: "neyman-orthogonality-cross-fitting", label: "Neyman & Cross-Fit ↗" },
        ],
        codeSnippets: [
          {
            id: "python",
            label: "Python (doubleml + Sensitivity)",
            code: `# Q1 Double Machine Learning (Chernozhukov et al., 2018)
import doubleml as dml
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier

dml_data = dml.DoubleMLData(df, y_col="outcome", d_cols="treat", x_cols=x_pre_cols)
ml_g = RandomForestRegressor(n_estimators=500, min_samples_leaf=10, random_state=42)
ml_m = RandomForestClassifier(n_estimators=500, min_samples_leaf=10, random_state=42)

# Interactive Regression Model (IRM) with repeated 5-fold cross-fitting
dml_irm = dml.DoubleMLIRM(dml_data, ml_g=ml_g, ml_m=ml_m, n_folds=5, n_rep=5)
dml_irm.fit()
print(dml_irm.summary)

# Mandatory Omitted-Variable Sensitivity Analysis (Chernozhukov et al., 2022)
dml_irm.sensitivity_analysis(cf_y=0.03, cf_d=0.03)
print(dml_irm.sensitivity_summary)`,
          },
          {
            id: "r",
            label: "R (DoubleML)",
            code: `library(DoubleML)
library(mlr3learners)
dml_data <- DoubleMLData$new(df, y_col = "outcome", d_cols = "treat", x_cols = x_pre_cols)
dml_plr <- DoubleMLPLR$new(dml_data, ml_l = lrn("regr.ranger"), ml_m = lrn("regr.ranger"),
                           n_folds = 5, n_rep = 5)
dml_plr$fit()
dml_plr$summary()`,
          },
        ],
      },
      {
        id: "causal-forest-grf",
        label: { vi: "Khám phá Tác động Dị biệt & Cá nhân hóa Chính sách (Causal Forest `grf`)", en: "Heterogeneous Effects & Targeting (Causal Forest `grf`)", zh: "异质性因果效应与精准投放 (Causal Forest `grf`)" },
        summary: {
          vi: "Ước lượng CATE cho từng cá thể/doanh nghiệp từ dữ liệu RCT hoặc quan sát, kiểm định chính thức xem dị biệt có thật không bằng BLP & RATE/AUTOC.",
          en: "Estimates individual CATEs from RCT or observational data with formal heterogeneity testing via Best Linear Projection (BLP) and RATE/AUTOC.",
          zh: "在随机实验或观测数据中估计个体条件平均处理效应 (CATE)，并用 BLP 与 RATE/AUTOC 正式检验异质性真实存在。",
        },
        recommendedEstimator: {
          vi: "Honest Causal Forest (`grf::causal_forest` — Athey, Tibshirani & Wager, 2019) + `test_calibration()` + `rank_average_treatment_effect()` (RATE)",
          en: "Honest Causal Forest (`grf`) + `test_calibration()` + RATE/AUTOC Targeting Evaluation",
          zh: "诚实因果森林 (`grf`) + `test_calibration()` 校准检验 + RATE/AUTOC 精准投放评估",
        },
        robustnessPair: {
          vi: "Kiểm định Omnibus Heterogeneity (`test_calibration` differential forest prediction p < 0.05) + Policy Tree (`policytree`) tối ưu phân bổ can thiệp",
          en: "Omnibus heterogeneity test (`test_calibration` p < 0.05) + Shallow `policytree` targeting rule",
          zh: "综合异质性校准检验 (`test_calibration` p < 0.05) + 浅层最优策略树 (`policytree`)",
        },
        rationale: {
          vi: "Tính 'Honest' (tách mẫu chia nhánh cây và mẫu ước lượng hiệu ứng lá) ngăn chặn hoàn toàn việc phát hiện các phân khúc dị biệt giả tạo do overfitting.",
          en: "Honest sample splitting separates tree splitting from leaf-effect estimation, preventing spurious subgroup discovery.",
          zh: "诚实分裂机制将建树样本与叶节点估计样本严格分离，杜绝过拟合伪异质性。",
        },
        pitfallWarning: {
          vi: "Vẽ biểu đồ phân vị CATE rồi diễn giải đặc trưng phân khúc mà không kiểm tra xem `test_calibration` có p < 0.05 hay không!",
          en: "Interpreting CATE quartiles when the omnibus `test_calibration` differential-prediction p-value is insignificant.",
          zh: "在 `test_calibration` 异质性检验不显著的情况下强行按 CATE 四分位解读群体差异！",
        },
        glossaryLinks: [
          { slug: "causal-forest", label: "Causal Forest ↗" },
          { slug: "double-machine-learning", label: "Double ML ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (grf::causal_forest + RATE)",
            code: `# Q1 Honest Causal Forest Pipeline (Athey, Tibshirani & Wager, 2019)
library(grf)

cf <- causal_forest(X = as.matrix(df[, x_pre_cols]), Y = df$outcome, W = df$treat,
                    num.trees = 4000, honesty = TRUE, seed = 42)

# 1. Doubly-Robust ATE
average_treatment_effect(cf, target.sample = "all")

# 2. Formal Omnibus Heterogeneity Calibration Test (check differential.forest.prediction p < 0.05)
test_calibration(cf)

# 3. Rank-Weighted Average Treatment Effect (RATE / AUTOC targeting uplift)
tau_hat <- predict(cf)$predictions
rate <- rank_average_treatment_effect(cf, priorities = tau_hat, target = "AUTOC")
print(rate)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "k_folds",
        kind: "number",
        label: { vi: "Số phân chia Khớp chéo (Cross-Fitting Folds K)", en: "Cross-Fitting Folds (K)", zh: "交叉拟合折数 (K)" },
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 5,
        benchmarkLabel: "K >= 5 (with n_rep >= 3–5)",
        evaluate: (v) =>
          v >= 5
            ? { status: "pass", note: { vi: "Đạt chuẩn Chernozhukov et al. (2018): khử thiên lệch khớp quá mức ổn định khi chạy lặp nhiều lần.", en: "Meets Chernozhukov et al. (2018) standard for debiased cross-fitting.", zh: "符合 Chernozhukov 等 (2018) 标准，有效消除过拟合偏误。" } }
            : v >= 2
              ? { status: "warn", note: { vi: "K = 2–4: tăng lên K = 5 hoặc 10 kèm lặp lại (repeated cross-fitting) để giảm phương sai chia mẫu.", en: "K = 2-4: raise to K = 5 or 10 with repeated splitting to stabilize estimates.", zh: "折数偏少：建议提升至 5-10 折并执行重复交叉拟合。" } }
              : { status: "fail", note: { vi: "KHÔNG có Cross-Fitting (K = 1): phá hủy tính tiệm cận chuẩn và làm sai lệch nghiêm trọng khoảng tin cậy!", en: "No cross-fitting (K = 1): invalidates asymptotic normality and confidence intervals!", zh: "未做交叉拟合 (K=1)：渐近正态性与置信区间完全失效！" } },
      },
      {
        id: "overlap_min",
        kind: "number",
        label: { vi: "Xác suất Can thiệp Cực trị Tối thiểu (Min Propensity Score e(X))", en: "Minimum Estimated Propensity Score e(X)", zh: "最小估计倾向得分 e(X)（重叠度）" },
        min: 0,
        max: 0.25,
        step: 0.01,
        defaultValue: 0.08,
        benchmarkLabel: "0.05 <= e(X) <= 0.95 (Overlap)",
        evaluate: (v) =>
          v >= 0.05
            ? { status: "pass", note: { vi: "Đạt giả định Positivity / Overlap: trọng số nghịch đảo AIPW ổn định không bị nổ phương sai.", en: "Positivity/overlap satisfied: AIPW weights remain well-behaved.", zh: "满足共同支撑/重叠假设，AIPW 权重稳定。" } }
            : v >= 0.02
              ? { status: "warn", note: { vi: "Cảnh báo Overlap biên (0.02–0.04): cần chạy thêm Overlap-Weighted ATE hoặc trimming 0.05–0.95.", en: "Borderline overlap: report Overlap-Weighted ATE and trimmed sensitivity.", zh: "重叠度偏紧：建议报告重叠加权 ATE 与截尾敏感性检验。" } }
              : { status: "fail", note: { vi: "Vi phạm Positivity nghiêm trọng (e(X) < 0.02): trọng số AIPW phát nổ gây ước lượng bất ổn!", en: "Severe overlap violation (< 0.02): inverse propensity weights explode!", zh: "严重违背重叠假设（< 0.02）：逆概率权重爆炸导致估计崩溃！" } },
      },
      {
        id: "multi_learner",
        kind: "boolean",
        label: { vi: "Đã đối chiếu >= 3 Nuisance Learners (Lasso, RF, XGBoost/SuperLearner) & Sensitivity Analysis", en: "Benchmarked >= 3 Nuisance Learners & DML Omitted-Variable Sensitivity", zh: "已对比 >= 3 类干扰学习器并完成 DML 遗漏变量敏感性分析" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Q1 Standard",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: chứng minh hệ số nhân quả không phụ thuộc vào lựa chọn 1 thuật toán ML đơn lẻ.", en: "Meets Q1 standard: confirms causal estimate is invariant across ML architectures.", zh: "符合顶刊规范：证实因果估计对机器学习算法选择稳健。" } }
            : { status: "fail", note: { vi: "Chỉ chạy 1 thuật toán ML duy nhất: Reviewer sẽ chất vấn ngay về độ nhạy hàm nhiễu!", en: "Single nuisance learner: reviewers will demand cross-learner robustness checks.", zh: "仅用单一学习器易遭审稿人质疑算法敏感性。" } },
      },
      {
        id: "pre_only_x",
        kind: "boolean",
        label: { vi: "Đã xác minh 100% Biến trong Ma trận X đều đo TRƯỚC Can thiệp (Zero Bad Controls)", en: "100% of High-Dimensional X Verified Strictly Pre-Treatment", zh: "已核验高维矩阵 X 100% 严格为事前变量（无坏控制变量）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Causal DAG Rule",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "An toàn nhân quả: loại bỏ hoàn toàn nguy cơ ML tận dụng biến collider/mediator hậu can thiệp.", en: "Causally safe: eliminates risk of ML exploiting post-treatment colliders.", zh: "因果安全：杜绝机器学习利用事后对撞变量引入偏误。" } }
            : { status: "fail", note: { vi: "NGUY HIỂM: Đưa biến hậu can thiệp vào DML/GRF sẽ cho ra hiệu ứng giả rất có ý nghĩa thống kê!", en: "DANGER: Post-treatment features in DML/GRF yield highly significant spurious effects!", zh: "高危警告：事后变量混入 DML/GRF 会产生极其显著的虚假因果效应！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm coi DML/Causal Forest là 'phép màu' tự khử biến nhiễu không quan sát được", en: "No Claiming DML/GRF Solves Unobserved Confounding Automatically", zh: "严禁宣称 DML/因果森林可自动消除不可观测混杂" }, detail: { vi: "DML và GRF vẫn phụ thuộc vào Unconfoundedness (hoặc cần biến công cụ IV/DID); luôn phải chạy sensitivity analysis.", en: "DML/GRF still rely on unconfoundedness (unless paired with IV/DID); always report sensitivity bounds.", zh: "DML 与因果森林仍依赖无不可观测混杂假设，必须报告敏感性边界。" } },
      { zone: "red", title: { vi: "Cấm chạy DML không có Cross-Fitting hoặc không đặt Honest = TRUE trong GRF", en: "No DML Without Cross-Fitting or Dishonest Causal Trees", zh: "严禁省略交叉拟合或关闭因果森林诚实分裂" }, detail: { vi: "Bỏ cross-fitting hoặc honesty sẽ làm sụp đổ toàn bộ suy luận khoảng tin cậy.", en: "Skipping cross-fitting or honesty destroys valid confidence interval coverage.", zh: "省略交叉拟合或诚实机制将令所有置信区间失效。" } },
      { zone: "red", title: { vi: "Cấm đổ toàn bộ cột dữ liệu thô (gồm biến hậu can thiệp) vào X", en: "No Kitchen-Sink Dumping of Post-Treatment Features into X", zh: "严禁不经 DAG 审查将含事后变量的全部列倾倒进 X" }, detail: { vi: "Thuật toán ML sẽ bám rất mạnh vào biến hậu can thiệp gây thiên lệch nghiêm trọng.", en: "Flexible ML learners aggressively exploit post-treatment mediators/colliders, biasing ATE.", zh: "灵活机器学习会剧烈放大事后变量的对撞与过度控制偏误。" } },
      { zone: "yellow", title: { vi: "Kiểm định độ ổn định Nuisance Learners & Hyperparameters", en: "Multi-Learner & Hyperparameter Robustness", zh: "多学习器与超参数稳健性比对" }, detail: { vi: "Chạy song song Lasso, Random Forest, LightGBM và Stacking/SuperLearner để chứng minh ATE hội tụ.", en: "Compare Lasso, RF, Gradient Boosting, and SuperLearner to verify ATE stability.", zh: "并行对比 Lasso、随机森林、梯度提升树与集成学习器验证 ATE 稳定。" } },
      { zone: "yellow", title: { vi: "Kiểm định Omnibus Heterogeneity trước khi diễn giải phân khúc CATE", en: "Formal Omnibus Heterogeneity Gating", zh: "解读 CATE 群体前先过综合异质性门槛" }, detail: { vi: "Chỉ phân tích sâu phân khúc hưởng lợi cao/thấp sau khi `test_calibration` hoặc RATE vượt qua p < 0.05.", en: "Interpret CATE targeting subgroups only after `test_calibration` or RATE achieves p < 0.05.", zh: "仅在 `test_calibration` 或 RATE 达 p < 0.05 后再深入解读异质性分群。" } },
      { zone: "yellow", title: { vi: "Đưa đặc trưng văn bản/hình ảnh (Embeddings) vào DML có kiểm soát chiều", en: "High-Dimensional Embeddings as Pre-Treatment Controls", zh: "高维文本/图像嵌入作为事前控制变量" }, detail: { vi: "Dùng PCA/SVD hoặc Ridge/ElasticNet trong hàm nhiễu để tránh nổ phương sai overlap khi X có > 500 chiều.", en: "Regularize embedding controls carefully and monitor propensity overlap closely.", zh: "对高维嵌入做适度正则化并严密监控倾向得分重叠度。" } },
      { zone: "green", title: { vi: "Sinh mã Python `doubleml` / `econml` & R `grf` chuẩn hóa", en: "Standardized `doubleml` & `grf` Code Pipelines", zh: "标准化 `doubleml` 与 `grf` 脚本" }, detail: { vi: "Tạo nhanh khung mã lặp 5-fold cross-fitting, bảng so sánh multi-learner và kiểm định RATE.", en: "Scaffold repeated cross-fitting, multi-learner tables, and RATE/TOC plots cleanly.", zh: "快速生成重复交叉拟合、多学习器对比表与 RATE 曲线代码。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ Propensity Overlap, RATE TOC & Policy Tree", en: "Overlap, TOC & Policy-Tree Visualizations", zh: "重叠度、TOC 与策略树可视化" }, detail: { vi: "Xuất đồ thị sắc nét minh họa phân bố e(X), đường cong lợi ích phân bổ (TOC) và cây quyết định nông.", en: "Render crisp overlap histograms, Targeting Operator Characteristic (TOC) curves, and shallow policy trees.", zh: "绘制高清重叠直方图、TOC 增益曲线与可解释浅层策略树。" } },
      { zone: "green", title: { vi: "Lưu trữ Seed, Phiên bản Thư viện & Nuisance RMSE/AUC", en: "Full Nuisance-Fit & Seed Reproducibility Logs", zh: "干扰模型拟合指标与随机种子完整归档" }, detail: { vi: "Báo cáo out-of-fold RMSE/AUC của cả hàm kết quả và hàm xu hướng giúp phản biện kiểm chứng chất lượng học máy.", en: "Report out-of-fold nuisance RMSE/AUC alongside causal estimates per top-journal norms.", zh: "完整报告结果与倾向模型的折外 RMSE/AUC 以供审稿人核查。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Học máy Nhân quả này sử dụng DoubleML (5-fold repeated cross-fitting, đối chiếu 3 họ nuisance learners) và Honest Causal Forests (`grf`) kèm kiểm định độ nhạy biến bỏ sót và RATE/AUTOC. AI chỉ hỗ trợ sinh khung mã nguồn và biểu đồ; toàn bộ ước lượng nhân quả và thẩm định DAG tiền can thiệp được thực thi độc lập bởi nhóm tác giả.",
      en: "This Causal ML study employed DoubleML (repeated 5-fold cross-fitting across 3 nuisance learner families) and Honest Causal Forests (`grf`) with omitted-variable sensitivity and RATE/AUTOC validation. AI tools were restricted to code scaffolding and plotting; all DAG checks and estimations were executed independently by the authors.",
      zh: "本因果机器学习研究采用 DoubleML（重复 5 折交叉拟合与 3 类学习器交叉验证）及诚实因果森林 (`grf`)，并附遗漏变量敏感性与 RATE/AUTOC 检验。AI 仅辅助脚本与绘图；全部因果图审查与估计均由作者独立执行。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thẩm định DAG Tiền Can thiệp & Chọn DML vs. Causal Forest", en: "Causal DAG Audit & DML vs. GRF Choice", zh: "事前 DAG 审查与 DML/GRF 选型" }, goal: { vi: "Lọc sạch Bad Controls trước khi nạp biến vào thuật toán ML", en: "Purge post-treatment colliders before running ML", zh: "运行机器学习前彻底清除事后坏控制变量" }, prompt: { vi: "Cho đề tài Causal ML [TOPIC], hãy: (1) Liệt kê các biến tiền can thiệp hợp lệ cho X và 3 biến hậu can thiệp/collider tuyệt đối phải loại; (2) Xác định mục tiêu chính là ATE (DoubleML PLR/IRM), LATE (PLIV) hay CATE/Targeting (`grf::causal_forest`).", en: "For a Causal ML study on [TOPIC]: (1) separate valid pre-treatment X features from 3 post-treatment colliders to exclude; (2) match the goal to DoubleML PLR/IRM, PLIV, or `grf::causal_forest`.", zh: "请为因果机器学习课题 [TOPIC]：(1) 区分合法事前协变量与 3 类必删事后对撞变量；(2) 确定主模型应选 DoubleML PLR/IRM、PLIV 还是 `grf` 因果森林。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã DoubleML Đa Thuật toán (Lasso / RF / XGBoost)", en: "Multi-Learner DoubleML Pipeline", zh: "多学习器 DoubleML 完整脚本" }, goal: { vi: "Chạy lặp 5-fold cross-fitting và báo cáo bảng so sánh chuẩn Q1", en: "Run repeated 5-fold cross-fitting across 3 ML learners", zh: "执行重复 5 折交叉拟合与 3 类学习器对比" }, prompt: { vi: "Viết script Python (`doubleml`) cho đề tài [TOPIC] chạy song song 3 họ nuisance learners (Lasso/ElasticNet, Random Forest, LightGBM/XGBoost) với repeated 5-fold cross-fitting, báo cáo ATE, SE, out-of-fold RMSE/AUC và phân bố propensity overlap.", en: "Write a Python `doubleml` script for [TOPIC] benchmarking 3 nuisance learners (ElasticNet, RF, LightGBM) with repeated 5-fold cross-fitting, outputting ATE, SE, out-of-fold RMSE/AUC, and overlap plots.", zh: "请为 [TOPIC] 编写 Python `doubleml` 脚本，并行对比 ElasticNet、随机森林与 LightGBM（重复 5 折交叉拟合），输出 ATE、标准误、折外拟合指标与重叠图。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã Honest Causal Forest (`grf`) + BLP + RATE/AUTOC", en: "Honest Causal Forest + RATE Script", zh: "诚实因果森林与 RATE/AUTOC 脚本" }, goal: { vi: "Kiểm định chính thức dị biệt CATE và định lượng giá trị cá nhân hóa", en: "Test omnibus heterogeneity and evaluate targeting uplift via RATE", zh: "正式检验异质性并量化精准投放增益" }, prompt: { vi: "Viết mã R (`grf` + `policytree`) cho đề tài [TOPIC] chạy `causal_forest` với 4,000 cây (`honesty = TRUE`), kiểm định `test_calibration`, tính `rank_average_treatment_effect` (AUTOC/QINI) và xuất cây phân bổ chính sách độ sâu 2.", en: "Write R (`grf` + `policytree`) code for [TOPIC] fitting a 4,000-tree honest causal forest, running `test_calibration`, computing RATE (AUTOC/QINI), and extracting a depth-2 `policytree`.", zh: "请为 [TOPIC] 编写 R (`grf` + `policytree`) 代码，拟合 4000 棵树诚实因果森林，运行校准检验、RATE/QINI 并输出 2 层最优策略树。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Kiểm định Độ nhạy Biến Ẩn DML (Chernozhukov et al., 2022)", en: "DML Omitted-Variable Sensitivity", zh: "DML 遗漏变量敏感性分析" }, goal: { vi: "Định lượng ngưỡng sức mạnh biến nhiễu ẩn cần thiết để phá vỡ kết luận", en: "Compute robustness values (RV) against unobserved confounding", zh: "量化推翻因果结论所需的不可观测混杂强度阈值" }, prompt: { vi: "Viết script thực hiện `sensitivity_analysis()` và vẽ contour plot độ nhạy biến bỏ sót chuẩn Chernozhukov et al. (2022) cho đề tài [TOPIC], kèm cách diễn giải Robustness Value (RV) cho Reviewer 2.", en: "Write code running `sensitivity_analysis()` and contour plots per Chernozhukov et al. (2022) for [TOPIC], plus a concise Robustness Value (RV) interpretation paragraph.", zh: "请为 [TOPIC] 编写 Chernozhukov 等 (2022) 遗漏变量敏感性分析与等高线图代码，并示范稳健值 (RV) 解读。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Cấu trúc Trình bày Bảng & Đồ thị Causal ML Chuẩn Q1", en: "Q1 Causal ML Reporting Structure", zh: "Q1 因果机器学习图表报告架构" }, goal: { vi: "Kết nối mượt mà thuật toán ML với đóng góp kinh tế/quản trị", en: "Present ML causal outputs in clear economics/management tables", zh: "将算法结果转化为经管顶刊规范图表" }, prompt: { vi: "Thiết kế cấu trúc 3 bảng và 2 biểu đồ cốt lõi cho bài báo Causal ML về [TOPIC] (Multi-learner ATE table, Overlap/TOC curve, BLP heterogeneity drivers, Policy Tree uplift) để đáp ứng chuẩn Marketing Science / Management Science.", en: "Design the 3 core tables and 2 figures for a Causal ML paper on [TOPIC] (Multi-learner ATE, Overlap & TOC plots, BLP heterogeneity table, Policy Tree uplift) for Marketing/Management Science.", zh: "请为 [TOPIC] 规划符合 Marketing/Management Science 标准的 3 表 2 图架构（多学习器 ATE、重叠与 TOC 曲线、BLP 异质性驱动表与策略树增益）。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn Econometrica / Marketing Science", en: "Reviewer-2 Causal ML Audit", zh: "顶刊审稿人 2 号因果 ML 质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa về unconfoundedness, overlap và overfitting", en: "Pre-empt the top 5 Causal ML critiques", zh: "提前化解关于无混杂、重叠度与过拟合的 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Marketing Science / Management Science thẩm định bài Causal ML về [TOPIC]. Nêu 5 chỉ trích sắc bén nhất (unobserved confounding, overlap violation, spurious CATE subgroups, bad controls, nuisance overfitting) và cách trả lời.", en: "Act as a Marketing/Management Science Reviewer 2 auditing a Causal ML paper on [TOPIC]. Raise 5 sharp critiques (unobserved confounding, overlap, spurious CATEs, bad controls, nuisance tuning) and fixes.", zh: "请扮演 Marketing/Management Science 2 号审稿人评审 [TOPIC] 稿件，针对不可观测混杂、重叠违背、伪异质性、坏控制变量与干扰模型过拟合提出 5 大质疑及回应策略。" } },
    ],
  },

  "discrete-choice-conjoint": {
    methodSlug: "discrete-choice-conjoint",
    accent: "indigo",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Thí nghiệm Lựa chọn Rời rạc & Conjoint (DCE / Mixed Logit) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Discrete Choice Experiments & Conjoint (Mixed Logit / WTP Space) in the AI Era",
      zh: "旗舰专项升级：AI 时代的离散选择实验与联合分析 (DCE / Mixed Logit) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến DCE/Apollo/CBC · Kiểm toán D-Efficiency, Draws & WTP Space · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: DCE/Apollo Router & Code · Design & WTP-Space Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：DCE/Apollo 选型与代码 · 实验效率与 WTP 空间审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "discrete-choice-experiment-dce", label: "DCE ↗" },
      { slug: "conjoint-analysis", label: "Conjoint ↗" },
      { slug: "mixed-logit-willingness-to-pay", label: "Mixed Logit & WTP ↗" },
      { slug: "randomized-controlled-trial", label: "Exp. Design ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Mô hình Lựa chọn & Sinh Code Apollo", en: "1. Choice Model Router & Apollo Code", zh: "1. 选择模型选型与 Apollo 代码" },
      auditor: { vi: "2. Kiểm toán Thiết kế, Draws & Opt-Out", en: "2. Design & WTP-Space Auditor", zh: "2. 设计效率与 WTP 空间审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Đo lường mức sẵn lòng chi trả (WTP) của người tiêu dùng đối với nhãn minh bạch AI, quyền riêng tư dữ liệu và chứng nhận xanh trên ứng dụng thương mại",
      en: "Measuring consumer willingness-to-pay (WTP) for AI transparency labels, data privacy, and green certification via Discrete Choice Experiments",
      zh: "基于离散选择实验测度消费者对 AI 透明标签、数据隐私与绿色认证的支付意愿 (WTP)",
    },
    auditReportPrefix: "dce-conjoint-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Thí nghiệm Lựa chọn Rời rạc & Conjoint Chuẩn Train / Hess `apollo` (Q1)",
      en: "Q1 Discrete Choice & Conjoint Rigor Audit (Mixed Logit / WTP Space)",
      zh: "Q1 离散选择实验与联合分析严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "mixed-logit-wtp",
        label: { vi: "Mixed Logit trong WTP Space (R `apollo` — thường dùng ở tạp chí Q1)", en: "Mixed Logit in WTP Space (R `apollo` — common in Q1 journals)", zh: "WTP 空间混合 Logit (R `apollo`，Q1 期刊常用)" },
        summary: {
          vi: "Ước lượng trực tiếp phân phối sẵn lòng chi trả (WTP) với tham số ngẫu nhiên (Sobol/Halton >= 500 draws), tính đến cấu trúc bảng nhiều bộ lựa chọn mỗi đáp viên.",
          en: "Directly estimates Willingness-to-Pay distributions with panel-level random parameters (>= 500 Sobol/Halton draws), relaxing IIA.",
          zh: "采用面板随机参数（>= 500 次 Sobol/Halton 抽样）在 WTP 空间直接估计稳健支付意愿分布，突破 IIA 限制。",
        },
        recommendedEstimator: {
          vi: "Bayesian D-Efficient Design (`idefix` / Ngene) + Panel Mixed Logit in WTP Space (`apollo`) + 1,000 Sobol Draws",
          en: "Bayesian D-Efficient Design + Panel Mixed Logit in WTP Space (`apollo`, 1,000 Sobol Draws)",
          zh: "贝叶斯 D-效率设计 + WTP 空间面板混合 Logit (`apollo`, 1000 次 Sobol 抽样)",
        },
        robustnessPair: {
          vi: "So sánh MNL vs. Mixed Logit vs. Latent Class Logit (LCL) + Kiểm tra Attribute Non-Attendance (ANA) & Dominated Choice Task",
          en: "Compare MNL vs. Mixed Logit vs. Latent Class Logit + Attribute Non-Attendance (ANA) & Dominated Task check",
          zh: "对比 MNL、混合 Logit 与潜在类别 Logit + 属性忽视 (ANA) 与占优选项质控检验",
        },
        rationale: {
          vi: "Train & Weeks (2005) chứng minh ước lượng trực tiếp trong WTP space cho phân phối WTP thực tế và ổn định hơn hẳn việc chia hai hệ số ngẫu nhiên trong preference space.",
          en: "Train & Weeks (2005) prove WTP-space estimation yields far more realistic, finite-variance WTP distributions than taking ratios of preference-space coefficients.",
          zh: "Train & Weeks (2005) 证明 WTP 空间直接估计可避免偏好空间系数相除导致的极端厚尾失真。",
        },
        pitfallWarning: {
          vi: "Thiếu lựa chọn 'Không mua / Status Quo' (Opt-out) khiến ước lượng thị phần và WTP bị thổi phồng giả tạo, hoặc dùng < 100 draws cho Mixed Logit.",
          en: "Omitting a realistic Opt-Out/Status-Quo option (inflating WTP) or running Mixed Logit with < 100 simulation draws.",
          zh: "缺少“不购买/维持现状”退出选项导致 WTP 虚高，或混合 Logit 模拟抽样低于 100 次。",
        },
        glossaryLinks: [
          { slug: "mixed-logit-willingness-to-pay", label: "Mixed Logit & WTP ↗" },
          { slug: "discrete-choice-experiment-dce", label: "DCE ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (apollo Panel Mixed Logit in WTP Space)",
            code: `# Q1 Panel Mixed Logit in WTP Space (Hess & Palma, 2019 — apollo)
library(apollo)
apollo_initialise()

apollo_control <- list(
  modelName = "MXL_WTP_Space",
  indivID   = "resp_id",
  mixing    = TRUE,
  nCores    = 4
)
apollo_draws <- list(
  interDrawsType = "sobol",
  interNDraws    = 1000,
  interNormDraws = c("draws_price", "draws_ai_label", "draws_privacy")
)
# Inside apollo_randCoeff:
#   b_price    = -exp(mu_log_price + sd_log_price * draws_price)
#   wtp_ai     = mu_wtp_ai + sd_wtp_ai * draws_ai_label
# Utility: V[["alt1"]] = asc_1 + b_price * (price_1 - wtp_ai * ai_label_1 - wtp_priv * priv_1)`,
          },
        ],
      },
      {
        id: "amce-conjoint",
        label: { vi: "Forced-Choice Conjoint (AMCE / Marginal Means — Hainmueller / Leeper)", en: "Forced-Choice Conjoint (AMCE & Marginal Means)", zh: "强迫选择联合实验 (AMCE 与边际均值)" },
        summary: {
          vi: "Phân tích phi tham số đa thuộc tính (5–8 thuộc tính phân loại độc lập) phổ biến trong Khoa học Chính trị, Hành vi Tổ chức và Marketing.",
          en: "Non-parametric multi-attribute choice experiments (5-8 randomized attributes) popular in Management, Marketing, and Political Science.",
          zh: "经管与政治学广泛采用的多属性随机联合实验，非参数估计平均边际成分效应 (AMCE) 与边际均值。",
        },
        recommendedEstimator: {
          vi: "AMCE (`cregg::amce` / `cjoint`) + Marginal Means (`cregg::mm`) + Respondent-Clustered SEs + Carryover/Order Checks",
          en: "AMCE + Marginal Means (`cregg`) + Respondent-Clustered SEs + Profile-Order Diagnostics",
          zh: "AMCE + 边际均值 (`cregg`) + 受访者层级聚类标准误 + 顺序/延滞效应检验",
        },
        robustnessPair: {
          vi: "Bắt buộc báo cáo Marginal Means khi so sánh phân nhóm (Leeper et al., 2020) để tránh sai lệch phụ thuộc mốc tham chiếu (reference category) của AMCE",
          en: "Always report Marginal Means for subgroup comparisons (Leeper et al., 2020) to avoid reference-category dependence in AMCEs",
          zh: "子群体对比必须报告边际均值 (Leeper 等, 2020)，避免 AMCE 对基准类别的敏感失真",
        },
        rationale: {
          vi: "Leeper, Hobolt & Tilley (2020) chứng minh so sánh AMCE giữa 2 nhóm người tiêu dùng có thể đổi dấu hoàn toàn chỉ vì đổi mức tham chiếu; Marginal Means giải quyết triệt để lỗi này.",
          en: "Leeper et al. (2020) show subgroup AMCE comparisons can flip signs purely due to baseline choice; Marginal Means resolve this cleanly.",
          zh: "Leeper 等 (2020) 证明更换参照类别会令子群体 AMCE 比较反转符号，边际均值可彻底规避该陷阱。",
        },
        pitfallWarning: {
          vi: "Quên cluster sai số chuẩn theo `respondent_id` khi mỗi người trả lời 8–12 bộ lựa chọn liên tiếp.",
          en: "Forgetting to cluster standard errors at the respondent level across repeated choice tasks.",
          zh: "每位受访者完成 8-12 组选择任务却忘记按受访者 ID 聚类标准误。",
        },
        glossaryLinks: [
          { slug: "conjoint-analysis", label: "Conjoint ↗" },
          { slug: "randomized-controlled-trial", label: "Exp. Design ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (cregg AMCE + Marginal Means)",
            code: `# Q1 Conjoint AMCE & Subgroup Marginal Means (Leeper et al., 2020)
library(cregg)

# 1. Overall AMCE with respondent-clustered SEs
amce_res <- cj(df, chosen ~ ai_label + privacy + green_cert + price_tier, id = ~resp_id)
plot(amce_res)

# 2. Subgroup comparison via Marginal Means (reference-category invariant!)
mm_sub <- cj(df, chosen ~ ai_label + privacy + green_cert + price_tier,
             id = ~resp_id, by = ~tech_savviness, estimate = "mm")
plot(mm_sub, group = "tech_savviness")`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "tasks_per_resp",
        kind: "number",
        label: { vi: "Số bộ lựa chọn mỗi đáp viên (Choice Tasks per Respondent)", en: "Choice Tasks per Respondent", zh: "每位受访者完成的选择任务数" },
        min: 2,
        max: 24,
        step: 1,
        defaultValue: 10,
        benchmarkLabel: "6–12 tasks (fatigue limit <= 14)",
        evaluate: (v) =>
          v >= 6 && v <= 12
            ? { status: "pass", note: { vi: "Cân bằng tối ưu giữa sức mạnh thống kê và tránh mệt mỏi nhận thức (respondent fatigue).", en: "Sweet spot balancing statistical precision against cognitive fatigue.", zh: "统计精度与受访者认知疲劳之间的黄金平衡区间。" } }
            : v > 12
              ? { status: "warn", note: { vi: "Nhiều bộ lựa chọn (> 12): bắt buộc kiểm định độ ổn định tham số giữa nửa đầu và nửa sau (fatigue/learning test).", en: "High task count (> 12): test parameter stability across first-half vs. second-half tasks.", zh: "任务过多（> 12）：必须检验前半段与后半段选择的参数稳定性（疲劳效应）。" } }
              : { status: "warn", note: { vi: "Ít bộ lựa chọn (< 6): cần cỡ mẫu người tham gia lớn hơn để ước lượng tham số ngẫu nhiên ổn định.", en: "Few tasks (< 6): compensate with a larger respondent sample size.", zh: "任务偏少（< 6）：需扩大受访者样本量以稳定估计随机参数。" } },
      },
      {
        id: "sobol_draws",
        kind: "number",
        label: { vi: "Số lượng Mô phỏng Draws cho Mixed Logit (Sobol / Halton Draws)", en: "Mixed Logit Simulation Draws (Sobol / Halton)", zh: "混合 Logit 拟随机抽样次数 (Sobol / Halton)" },
        min: 50,
        max: 2000,
        step: 50,
        defaultValue: 1000,
        benchmarkLabel: ">= 500–1,000 Sobol draws",
        evaluate: (v) =>
          v >= 500
            ? { status: "pass", note: { vi: "Đạt chuẩn xuất bản Q1 (Czajkowski & Budzinski, 2019): sai số mô phỏng không đáng kể.", en: "Meets Q1 publication standard (>= 500 Sobol/Halton draws).", zh: "符合顶刊发表标准（>= 500 次抽样），模拟误差极小。" } }
            : { status: "fail", note: { vi: "Quá ít draws (< 500): ước lượng Mixed Logit có thể hội tụ sai hoặc biến động mạnh khi đổi seed!", en: "Too few draws (< 500): Mixed Logit estimates suffer high simulation noise.", zh: "抽样次数不足（< 500）：混合 Logit 估计存在严重模拟噪声！" } },
      },
      {
        id: "opt_out",
        kind: "boolean",
        label: { vi: "Có Phương án 'Không chọn / Status Quo' (Opt-Out) & Cheap-Talk Script giảm Hypothetical Bias", en: "Realistic Opt-Out Option & Cheap-Talk / Incentive Compatibility Included", zh: "已设置“不购买/维持现状”退出项并采用廉价磋商降低假想偏误" },
        defaultValue: true,
        benchmarkLabel: "Mandatory for WTP Claims",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Giảm mạnh thiên lệch giả định (hypothetical bias) khi đo sẵn lòng chi trả WTP.", en: "Effectively mitigates hypothetical bias in WTP estimation.", zh: "有效缓解支付意愿测量中的假想偏误。" } }
            : { status: "warn", note: { vi: "Thiếu opt-out hoặc cheap-talk: WTP có nguy cơ bị thổi phồng — hãy giải trình rõ giới hạn này.", en: "Without opt-out/cheap-talk, WTP estimates may be upward biased.", zh: "缺少退出选项或廉价磋商脚本可能导致 WTP 系统高估。" } },
      },
      {
        id: "dominated_check",
        kind: "boolean",
        label: { vi: "Đã cài 1 bộ Lựa chọn Chi phối (Dominated Task) & Kiểm định Attribute Non-Attendance (ANA)", en: "Dominated Choice Task Quality Check & ANA Sensitivity Done", zh: "已嵌入占优选择质控题并检验属性忽视 (ANA)" },
        defaultValue: true,
        benchmarkLabel: "Q1 Data Quality Standard",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chứng minh chất lượng dữ liệu đáp viên và kiểm soát tốc độ trả lời (speeders).", en: "Documents rigorous respondent attention and speeder/ANA sensitivity.", zh: "严谨核验受访者专注度与属性忽视稳健性。" } }
            : { status: "warn", note: { vi: "Nên chèn 1 bài test chi phối và báo cáo kết quả cả khi giữ lẫn khi loại nhóm không đạt.", en: "Embed a dominated choice task and report sensitivity with/without failing respondents.", zh: "建议嵌入占优质控题并报告剔除前后的稳健性对比。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm thay thế hoàn toàn đáp viên người thật bằng Silicon/LLM Respondents cho ước lượng WTP", en: "No Substituting LLM Personas for Human Respondents in Main WTP", zh: "严禁用 AI 虚拟受访者替代真实人类样本估计主模型 WTP" }, detail: { vi: "LLM không có ràng buộc ngân sách thực và đánh giá sai độ nhạy giá (price elasticity); chỉ dùng LLM cho pilot hiểu đề.", en: "LLMs lack real budget constraints and distort price elasticity; restrict synthetic personas to early pre-testing.", zh: "大模型缺乏真实预算约束，会严重扭曲价格弹性，仅限前期问卷试测。" } },
      { zone: "red", title: { vi: "Cấm dùng Multinomial Logit (MNL) đơn thuần bỏ qua IIA & Heterogeneity", en: "No Relying Solely on Basic MNL Ignoring Heterogeneity/IIA", zh: "严禁仅报告违背 IIA 且忽略偏好异质性的简单 MNL" }, detail: { vi: "Tạp chí Q1 yêu cầu Mixed Logit (WTP space) hoặc Latent Class Logit phản ánh dị biệt sở thích giữa các cá nhân.", en: "Q1 journals require Mixed Logit (WTP space) or Latent Class Logit to model preference heterogeneity.", zh: "顶刊要求采用混合 Logit 或潜在类别 Logit 刻画个体偏好异质性。" } },
      { zone: "red", title: { vi: "Cấm chọn tùy tiện phân phối giá cố định không kiểm tra hoặc chia tỷ số 2 biến chuẩn cho WTP", en: "No Naive Ratio of Two Normal Coefficients for WTP", zh: "严禁将两个正态随机系数直接相除计算 WTP" }, detail: { vi: "Chia hai hệ số chuẩn tạo phân phối Cauchy không có kỳ vọng/phương sai hữu hạn — hãy ước lượng thẳng trong WTP space!", en: "Ratios of normal draws yield Cauchy-like explosions; estimate directly in WTP space or log-normal price.", zh: "两正态分布相除会产生方差无穷的柯西分布，应直接在 WTP 空间估计！" } },
      { zone: "yellow", title: { vi: "Dùng AI mô phỏng Pilot trước khi thiết kế Bayesian D-Efficient", en: "AI Cognitive Pre-Testing of Choice Cards", zh: "借助 AI 预测试选择卡片清晰度与认知负荷" }, detail: { vi: "Nhờ AI đóng vai đáp viên rà soát độ rõ ràng thẻ lựa chọn và mức thuộc tính phi thực tế trước khi chạy pilot thật (n = 40–60).", en: "Use AI to spot confusing choice-card layouts or unrealistic level combos before running a real human pilot.", zh: "在真实人类预调查前用 AI 排查卡片排版歧义与不合理属性组合。" } },
      { zone: "yellow", title: { vi: "Thiết kế lưới thuộc tính & ràng buộc cấm (Prohibited Combinations)", en: "Attribute-Level & Prohibited-Combo Structuring", zh: "属性水平与禁忌组合约束设计" }, detail: { vi: "Dùng AI phác thảo ma trận thuộc tính thực tế rồi chạy thuật toán tối ưu D-efficiency trong `idefix`/Ngene.", en: "Draft realistic attribute levels with AI, then optimize D-efficiency mathematically in `idefix`/Ngene.", zh: "用 AI 梳理现实属性水平，再交由 `idefix`/Ngene 进行数学 D-效率优化。" } },
      { zone: "yellow", title: { vi: "Kiểm định phân khúc Latent Class Logit song song Mixed Logit", en: "Parallel Latent Class Logit Segmentation", zh: "并行拟合潜在类别 Logit 细分市场" }, detail: { vi: "Sinh script `apollo` chạy LCL (2–5 lớp) để nhận diện nhóm nhạy giá vs. nhóm ưu tiên chất lượng/AI.", en: "Scaffold `apollo` LCL (2-5 classes) alongside Mixed Logit to uncover price-sensitive vs. quality-driven segments.", zh: "编写 `apollo` LCL 脚本识别价格敏感型与品质导向型细分群体。" } },
      { zone: "green", title: { vi: "Sinh mã R `apollo`, `idefix`, `cregg` hoàn chỉnh", en: "Reproducible `apollo` / `idefix` / `cregg` Scripts", zh: "规范 `apollo` / `idefix` / `cregg` 脚本" }, detail: { vi: "Tự động hóa từ thiết kế D-efficient, ước lượng WTP space 1,000 Sobol draws đến mô phỏng thị phần.", en: "Automate D-efficient design, 1,000-draw WTP-space estimation, and market-share simulations.", zh: "一键生成 D-效率设计、千次抽样 WTP 空间估计与市场份额模拟代码。" } },
      { zone: "green", title: { vi: "Tạo thẻ lựa chọn HTML trực quan & Cheap-Talk Script", en: "Clean Visual Choice Cards & Cheap-Talk Scripts", zh: "高可读性选择卡片与廉价磋商脚本" }, detail: { vi: "Chuẩn hóa giao diện bảng so sánh lựa chọn rõ ràng giúp giảm gánh nặng nhận thức của đáp viên.", en: "Design crisp visual choice-card layouts that minimize respondent cognitive load.", zh: "设计直观清晰的选择卡片界面以降低受访者作答疲劳。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo ISPOR / ESTIMATE cho DCE", en: "ISPOR & Q1 Choice-Modeling Reporting Audit", zh: "ISPOR 与顶刊选择实验报告清单自查" }, detail: { vi: "Rà soát đủ phương pháp thiết kế, số block, số draws, log-likelihood, AIC/BIC và WTP CI.", en: "Audit design efficiency, blocking, draws, LL/AIC/BIC, and Krinsky-Robb/Delta WTP CIs.", zh: "逐项核验设计效率、分块、抽样数、对数似然与 WTP 置信区间。" } },
    ],
    disclosureTemplate: {
      vi: "Thí nghiệm Lựa chọn Rời rạc (DCE) này được thu thập hoàn toàn từ đáp viên con người và ước lượng bằng mô hình Panel Mixed Logit trong WTP Space (1,000 Sobol draws) trên R (`apollo`). AI chỉ hỗ trợ kiểm tra độ rõ ràng câu chữ thẻ lựa chọn trước khi khảo sát thử và sinh khung mã `apollo`/`cregg`.",
      en: "This Discrete Choice Experiment collected all choice data from human respondents and estimated Panel Mixed Logit models in WTP space (1,000 Sobol draws) in R (`apollo`). AI tools were limited to pre-pilot choice-card readability checks and `apollo`/`cregg` code scaffolding.",
      zh: "本离散选择实验全部数据均采集自真实人类受访者，并在 R (`apollo`) 中采用 1,000 次 Sobol 抽样估计 WTP 空间面板混合 Logit 模型。AI 仅用于预调查前的卡片可读性检查与 `apollo`/`cregg` 代码脚手架。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Ma trận Thuộc tính, Mức độ & Phương án Opt-Out", en: "Attributes, Levels & Opt-Out Design", zh: "属性水平矩阵与退出项设计" }, goal: { vi: "Giữ 4–6 thuộc tính rõ ràng, thực tế và chống quá tải nhận thức", en: "Keep 4-6 realistic attributes with clean price spacing", zh: "控制 4-6 项现实属性与合理价格梯度" }, prompt: { vi: "Cho thí nghiệm DCE/Conjoint về [TOPIC], hãy thiết kế: (1) Bảng 5 thuộc tính và 3–4 mức độ thực tế mỗi thuộc tính (gồm thuộc tính giá); (2) Cách định khung phương án Opt-out/Status Quo tự nhiên; (3) Đoạn Cheap-Talk script 80 từ giảm hypothetical bias.", en: "For a DCE/Conjoint study on [TOPIC], build: (1) 5 attributes with 3-4 realistic levels each (including price); (2) a natural Opt-Out framing; (3) an 80-word Cheap-Talk script to curb hypothetical bias.", zh: "请为 [TOPIC] 离散选择实验设计：(1) 5 项属性及每项 3-4 个现实水平（含价格）；(2) 自然的退出项表述；(3) 80 字廉价磋商脚本以缓解假想偏误。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã Thiết kế Bayesian D-Efficient (`idefix`) & Blocking", en: "Bayesian D-Efficient Design Code (`idefix`)", zh: "贝叶斯 D-效率实验设计与分块脚本" }, goal: { vi: "Tối ưu hóa bộ thẻ lựa chọn giảm sai số chuẩn WTP tối đa", en: "Generate D-efficient choice sets and respondent blocks", zh: "生成高效率选择集并合理分块减轻受访者负担" }, prompt: { vi: "Viết script R dùng gói `idefix` (hoặc hướng dẫn Ngene) tạo thiết kế Bayesian D-efficient gồm 24 bộ lựa chọn chia thành 3 blocks (8 tasks/người) kèm 1 dominated choice task kiểm soát chất lượng cho đề tài [TOPIC].", en: "Write an R `idefix` script generating a 24-set Bayesian D-efficient design split into 3 blocks (8 tasks/respondent) plus 1 dominated attention-check task for [TOPIC].", zh: "请为 [TOPIC] 编写 R `idefix` 脚本生成 24 组贝叶斯 D-效率选择集，分为 3 个区组（每人 8 题）并附 1 道占优质控题。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã R `apollo` — Panel Mixed Logit trong WTP Space", en: "R `apollo` WTP-Space Mixed Logit Script", zh: "R `apollo` WTP 空间混合 Logit 代码" }, goal: { vi: "Ước lượng trực tiếp Mean & SD của WTP với 1,000 Sobol draws", en: "Estimate WTP-space random parameters with 1,000 Sobol draws", zh: "采用 1000 次 Sobol 抽样直接估计 WTP 分布" }, prompt: { vi: "Viết script R `apollo` hoàn chỉnh cho đề tài [TOPIC] ước lượng: (1) Baseline MNL; (2) Panel Mixed Logit trong WTP space với 1,000 Sobol draws và tham số giá phân phối log-normal âm; (3) Xuất bảng so sánh LL, AIC, BIC và WTP 95% CI.", en: "Write a complete R `apollo` script for [TOPIC] estimating Baseline MNL and Panel Mixed Logit in WTP space (1,000 Sobol draws, negative log-normal price) with LL/AIC/BIC and WTP CIs.", zh: "请为 [TOPIC] 编写完整 R `apollo` 脚本，对比基线 MNL 与 WTP 空间面板混合 Logit（1000 次 Sobol 抽样、负对数正态价格参数），输出拟合指标与 WTP 置信区间。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Phân khúc Sở thích (Latent Class Logit) & Mô phỏng Thị phần", en: "Latent Class Logit & Market Simulation", zh: "潜在类别 Logit 细分与市场份额模拟" }, goal: { vi: "Chuyển kết quả mô hình lựa chọn thành dự báo thị phần chiến lược", en: "Uncover latent preference segments and simulate market shares", zh: "发掘潜在偏好细分群体并模拟新产品市场份额" }, prompt: { vi: "Viết mã R `apollo` bổ sung cho đề tài [TOPIC] ước lượng Latent Class Logit (2–4 lớp) kèm biến nhân khẩu học giải thích xác suất thuộc lớp, và hàm mô phỏng độ co giãn thị phần (market share simulation) theo 3 kịch bản giá.", en: "Extend the R `apollo` script for [TOPIC] with a 2-4 class Latent Class Logit (with class-membership covariates) and a 3-scenario market-share simulation function.", zh: "请为 [TOPIC] 扩展 `apollo` 代码，拟合 2-4 类潜在类别 Logit（含成员概率协变量）并编写 3 种价格情境的市场份额模拟函数。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Kiểm định Độ bền (Speeders, Dominated Task, ANA & Fatigue)", en: "Choice Data Quality & ANA Sensitivity", zh: "作答质量、属性忽视与疲劳效应检验" }, goal: { vi: "Chứng minh ước lượng WTP vững trước hành vi trả lời cẩu thả", en: "Verify WTP stability across speeders, ANA, and task fatigue", zh: "验证 WTP 对极速作答、属性忽视与疲劳效应的稳健性" }, prompt: { vi: "Thiết kế bảng kiểm định độ bền 4 cột cho đề tài DCE [TOPIC]: (1) Mẫu đầy đủ; (2) Loại nhóm trượt Dominated Task / speeders; (3) Kiểm định Attribute Non-Attendance (ANA); (4) So sánh nửa đầu vs. nửa sau bộ câu hỏi (fatigue test).", en: "Design a 4-column DCE robustness table for [TOPIC]: Full sample, excluding dominated-task/speeder fails, ANA check, and first-half vs. second-half fatigue stability.", zh: "请为 [TOPIC] 设计 4 栏 DCE 稳健性对比表：全样本、剔除占优质控失败与极速样本、属性忽视 (ANA) 及前后半段疲劳检验。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JMR / Marketing Science", en: "Reviewer-2 DCE/Conjoint Audit", zh: "JMR / Marketing Science 审稿人质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa về hypothetical bias, IIA và cỡ mẫu", en: "Pre-empt the top 5 Q1 choice-modeling critiques", zh: "提前应对假想偏误、IIA 与样本效能 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Journal of Marketing Research (JMR) thẩm định bài DCE/Conjoint về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (hypothetical bias, WTP-space vs. preference-space, attribute non-attendance, scale heterogeneity, sample power) và cách phản hồi.", en: "Act as a JMR Reviewer 2 auditing a DCE/Conjoint manuscript on [TOPIC]. Raise 5 sharp critiques (hypothetical bias, WTP space, ANA, scale heterogeneity, Orme/S-error power) with exact rebuttals.", zh: "请扮演 JMR 2 号审稿人评审 [TOPIC] 离散选择实验，针对假想偏误、WTP 空间、属性忽视、尺度异质性与样本效能提出 5 大质疑及回应策略。" } },
    ],
  },

  "latent-class-profile-analysis": {
    methodSlug: "latent-class-profile-analysis",
    accent: "indigo",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Lớp & Hồ sơ Tiềm ẩn (LCA / LPA / FIMIX-PLS) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Latent Class & Profile Analysis (LCA / LPA / BCH 3-Step) in the AI Era",
      zh: "旗舰专项升级：AI 时代的潜在类别与潜在剖面分析 (LCA / LPA / BCH 三步法) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến LPA/LCA/FIMIX · Kiểm toán BIC, BLRT, Entropy & BCH · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: LCA/LPA Router & Code · Enumeration & BCH Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：LCA/LPA 选型与代码 · 类别枚举与 BCH 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "latent-class-analysis-lca", label: "LCA ↗" },
      { slug: "latent-profile-analysis-lpa", label: "LPA ↗" },
      { slug: "fimix-pls", label: "FIMIX-PLS ↗" },
      { slug: "bayesian-information-criterion-schwarz-criterion", label: "BIC / SABIC ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn LPA / LCA / FIMIX & Sinh Code", en: "1. LCA / LPA Router & Code", zh: "1. LCA/LPA 选型与代码" },
      auditor: { vi: "2. Kiểm toán Entropy, BLRT & BCH 3-Step", en: "2. Entropy, BLRT & BCH Auditor", zh: "2. 熵值、BLRT 与 BCH 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Nhận diện các hồ sơ tâm lý thích ứng AI (AI-Readiness Profiles) của nhân sự tri thức và tác động đến kiệt sức nghề nghiệp (LPA + BCH 3-Step)",
      en: "Identifying employee AI-readiness latent profiles and their distal effects on job crafting and burnout via LPA + BCH 3-Step",
      zh: "知识员工 AI 准备度潜在剖面识别及其对职业倦怠的后效影响 (LPA + BCH 三步法)",
    },
    auditReportPrefix: "lca-lpa-rigor-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán LCA / LPA Chuẩn Nylund-Gibson & Choi (2018) / Spurk et al. (2020) (Q1)",
      en: "Q1 Latent Class & Profile Analysis Audit (Spurk et al., 2020 / BCH)",
      zh: "Q1 潜在类别/剖面分析严谨性审计报告 (Spurk 等, 2020)",
    },
    routerScenarios: [
      {
        id: "lpa-bch-3step",
        label: { vi: "Latent Profile Analysis (Biến chỉ báo Liên tục + BCH / R3STEP)", en: "Latent Profile Analysis (Continuous + BCH / R3STEP)", zh: "潜在剖面分析（连续指标 + BCH / R3STEP）" },
        summary: {
          vi: "Phân nhóm hướng cá nhân (person-centered) từ điểm thang đo/chỉ số liên tục, sau đó kiểm định tiền đề (R3STEP) và hệ quả (BCH) không bị thiên lệch phân loại.",
          en: "Person-centered profiling on continuous scales followed by classification-error-corrected predictors (R3STEP) and distal outcomes (BCH).",
          zh: "基于连续量表得分识别个体潜在剖面，并采用校正分类误差的 R3STEP（前因）与 BCH（远端结果）三步法。",
        },
        recommendedEstimator: {
          vi: "LPA (`tidyLPA` / `mclust` / Mplus) so sánh 1–6 lớp + 4 cấu trúc phương sai-hiệp phương sai + R3STEP (Antecedents) & BCH (Distal Outcomes)",
          en: "LPA (`tidyLPA` / Mplus) across 1–6 classes & variance specs + R3STEP (Antecedents) & BCH (Outcomes)",
          zh: "LPA (`tidyLPA` / Mplus) 枚举 1-6 类及多种方差设定 + R3STEP 与 BCH 三步法",
        },
        robustnessPair: {
          vi: "Hội tụ toàn cục (`STARTS = 500 100` lặp lại Best Log-Likelihood) + So sánh BIC, SABIC, BLRT, VLMR, Entropy >= 0.80 & Smallest Class >= 5%",
          en: "Replicated Best Log-Likelihood (`STARTS = 500 100`) + BIC, SABIC, BLRT, VLMR, Entropy >= 0.80 & min class >= 5%",
          zh: "最优对数似然值重复复现 (`STARTS = 500 100`) + BIC/SABIC/BLRT/熵值 >= 0.80 且最小类 >= 5%",
        },
        rationale: {
          vi: "Spurk et al. (2020, JVB) và Asparouhov & Muthen (2014) chỉ rõ: KHÔNG BAO GIỜ gán cứng nhãn lớp (classify-and-analyze) rồi chạy ANOVA/OLS thông thường vì sai số phân loại làm suy giảm mạnh hệ số hồi quy.",
          en: "Spurk et al. (2020) and Asparouhov & Muthen (2014) prove naive classify-and-analyze ANOVA/OLS severely attenuates auxiliary relationships; BCH/R3STEP fixes this.",
          zh: "Spurk 等 (2020) 指出，直接硬分类再跑 ANOVA/OLS 会因分类误差严重衰减效应；必须使用 BCH/R3STEP。",
        },
        pitfallWarning: {
          vi: "Dùng Entropy cao nhất để chọn số lớp K (SAI! Entropy chỉ đo độ tách biệt phân loại, KHÔNG dùng để chọn số lớp — phải dùng BIC/SABIC/BLRT + ý nghĩa lý thuyết).",
          en: "Selecting K purely by maximizing Entropy (WRONG! Entropy evaluates classification separation, not model fit — use BIC, SABIC, and BLRT).",
          zh: "按最高熵值挑选类别数 K（错误！熵值仅衡量分类清晰度，选类必须依据 BIC、SABIC、BLRT 与理论可解释性）。",
        },
        glossaryLinks: [
          { slug: "latent-profile-analysis-lpa", label: "LPA ↗" },
          { slug: "bayesian-information-criterion-schwarz-criterion", label: "BIC / SABIC ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (tidyLPA + mclust Enumeration)",
            code: `# Q1 Latent Profile Enumeration (Spurk et al., 2020)
library(tidyLPA)
library(dplyr)

lpa_fit <- df %>%
  select(ai_efficacy, ai_anxiety, ai_trust, learning_agility) %>%
  estimate_profiles(1:6, variances = c("equal", "varying"), covariances = "zero")

# Compare AIC, BIC, SABIC, Entropy, BLRT p-value, and min class proportion
get_fit(lpa_fit) %>%
  select(Model, Classes, AIC, BIC, SABIC, Entropy, prob_min, n_min, BLRT_p) %>%
  print(n = 20)

# Plot standardized profile means for chosen K
plot_profiles(lpa_fit[[1]]$model_1_class_4, rawdata = FALSE, sd = FALSE)`,
          },
          {
            id: "mplus",
            label: "Mplus (LPA + BCH Distal Outcomes)",
            code: `TITLE: Q1 4-Profile LPA with BCH Auxiliary Distal Outcome;
DATA: FILE = lpa_data.dat;
VARIABLE:
  NAMES = id x1 x2 x3 x4 burnout;
  USEVARIABLES = x1 x2 x3 x4;
  CLASSES = c(4);
  AUXILIARY = burnout (BCH); ! Bias-corrected 3-step distal outcome test
ANALYSIS:
  TYPE = MIXTURE;
  STARTS = 500 100; ! Replicate best log-likelihood to avoid local maxima
  LRTSTARTS = 0 0 200 50;
OUTPUT: TECH1 TECH8 TECH11 TECH14; ! TECH11=VLMR, TECH14=BLRT`,
          },
        ],
      },
      {
        id: "lca-fimix",
        label: { vi: "LCA (Chỉ báo Phân loại) hoặc FIMIX-PLS (Dị biệt Ẩn trong SEM)", en: "LCA (Categorical) or FIMIX-PLS (Unobserved SEM Heterogeneity)", zh: "潜在类别分析 (LCA) 或 FIMIX-PLS 结构方程隐性异质性" },
        summary: {
          vi: "LCA cho biến nhị phân/danh mục (`poLCA`), hoặc FIMIX-PLS phát hiện các phân khúc ẩn có hệ số đường dẫn cấu trúc trái ngược nhau trong PLS-SEM.",
          en: "LCA (`poLCA`) for categorical indicators, or FIMIX-PLS to uncover latent segments with diverging structural path coefficients in PLS-SEM.",
          zh: "分类指标采用 `poLCA` 潜在类别分析，或在 PLS-SEM 中用 FIMIX-PLS 发掘结构路径异质的隐性细分群体。",
        },
        recommendedEstimator: {
          vi: "LCA (`poLCA` / Mplus) với kiểm tra Local Independence (Bivariate Residuals < 3.84) hoặc FIMIX-PLS + POS/Ex-Post Explanatory Variables",
          en: "LCA (`poLCA` / Mplus) with Local Independence check or FIMIX-PLS + Ex-Post Segment Profiling",
          zh: "LCA 配合局部独立性检验（双变量残差 < 3.84），或 FIMIX-PLS 结合事后解释变量画像",
        },
        robustnessPair: {
          vi: "Chạy tối thiểu 50–100 điểm khởi tạo ngẫu nhiên (`nrep = 100`) tránh cực trị địa phương + Kiểm tra tính ổn định qua chia đôi mẫu (Split-Half Validation)",
          en: "Run >= 50-100 random starts (`nrep = 100`) to avoid local maxima + Split-half cross-validation",
          zh: "至少 50-100 次随机起点规避局部最优 + 折半样本交叉验证",
        },
        rationale: {
          vi: "FIMIX-PLS giúp chứng minh giả định đồng nhất tổng thể trong SEM có bị vi phạm không (Sarstedt et al., 2017) trước khi báo cáo kết quả tổng thể.",
          en: "FIMIX-PLS formally audits whether a pooled PLS-SEM model masks opposing latent subpopulations (Sarstedt et al., 2017).",
          zh: "FIMIX-PLS 可正式诊断整体 PLS-SEM 是否掩盖了方向相反的潜在线性子群体。",
        },
        pitfallWarning: {
          vi: "Dùng K-Means clustering thay cho LCA/LPA khi phân tích dữ liệu khảo sát (K-Means không có chỉ số fit BIC/BLRT và nhạy nặng với đơn vị đo).",
          en: "Using heuristic K-Means instead of model-based LCA/LPA (K-Means lacks formal BIC/BLRT fit indices and classification probabilities).",
          zh: "用启发式 K-Means 替代基于概率模型的 LCA/LPA，缺乏 BIC/BLRT 统计拟合检验。",
        },
        glossaryLinks: [
          { slug: "latent-class-analysis-lca", label: "LCA ↗" },
          { slug: "fimix-pls", label: "FIMIX-PLS ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (poLCA Multi-Start Enumeration)",
            code: `library(poLCA)
f <- cbind(item1, item2, item3, item4, item5) ~ 1
results <- lapply(1:5, function(k) {
  poLCA(f, data = df_cat, nclass = k, nrep = 50, maxiter = 3000, verbose = FALSE)
})
sapply(results, function(m) c(AIC = m$aic, BIC = m$bic, Gsq = m$Gsq))`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "entropy_val",
        kind: "number",
        label: { vi: "Chỉ số Tách biệt Phân loại (Entropy)", en: "Classification Entropy", zh: "分类清晰度熵值 (Entropy)" },
        min: 0.4,
        max: 1.0,
        step: 0.02,
        defaultValue: 0.85,
        benchmarkLabel: ">= 0.80 (acceptable >= 0.70)",
        evaluate: (v) =>
          v >= 0.8
            ? { status: "pass", note: { vi: "Độ tách biệt lớp xuất sắc (>= 0.80): xác suất hậu nghiệm trung bình mỗi lớp rất rõ nét.", en: "High classification separation (>= 0.80): crisp posterior class probabilities.", zh: "分类分离度优异（>= 0.80），后验归属概率清晰。" } }
            : v >= 0.7
              ? { status: "warn", note: { vi: "Mức chấp nhận được (0.70–0.79): bắt buộc dùng BCH/R3STEP (tuyệt đối không classify-and-analyze cứng).", en: "Moderate separation (0.70-0.79): BCH/R3STEP correction is strictly mandatory.", zh: "分离度中等：严禁硬分类回归，必须使用 BCH/R3STEP 校正。" } }
              : { status: "fail", note: { vi: "Độ tách biệt quá mờ (< 0.70): các lớp chồng lấn mạnh — hãy giảm số lớp K hoặc kiểm tra lại chỉ báo!", en: "Poor separation (< 0.70): heavy class overlap; reduce K or refine indicators.", zh: "分离度过差（< 0.70）：类别严重重叠，请减少类别数或优化指标！" } },
      },
      {
        id: "min_class_pct",
        kind: "number",
        label: { vi: "Tỷ trọng Lớp Nhỏ nhất (% Tổng mẫu)", en: "Smallest Latent Class Share (% of N)", zh: "最小潜在类别占比 (%)" },
        min: 1,
        max: 30,
        step: 1,
        defaultValue: 9,
        benchmarkLabel: ">= 5% (and >= 25–50 cases)",
        evaluate: (v) =>
          v >= 5
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1 (>= 5%): tránh hiện tượng tách ra một nhóm ngoại lai siêu nhỏ không có ý nghĩa lý thuyết.", en: "Meets Q1 rule (>= 5%): avoids spurious tiny outlier classes.", zh: "达标（>= 5%），避免析出无理论意义的极小离群类。" } }
            : { status: "fail", note: { vi: "Lớp nhỏ nhất < 5%: dấu hiệu over-extraction (tách quá nhiều lớp) — cần kiểm tra lại K-1 lớp!", en: "Smallest class < 5%: strong sign of over-extraction; inspect K-1 solution.", zh: "最小类低于 5%：存在过度提取风险，请优先审查 K-1 类解！" } },
      },
      {
        id: "bch_3step",
        kind: "boolean",
        label: { vi: "Đã dùng BCH / R3STEP cho Biến Tiền đề & Kết quả (Không dùng Hard Classify + ANOVA)", en: "Bias-Corrected 3-Step (BCH / R3STEP) Used for Auxiliary Variables", zh: "外生前因与结果已采用 BCH / R3STEP 纠偏三步法（非硬分类）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Spurk et al., 2020)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Lựa chọn phù hợp: giữ nguyên cấu trúc lớp và hiệu chỉnh chính xác sai số phân loại.", en: "Recommended choice: preserves class structure and corrects classification uncertainty.", zh: "推荐做法：不改变剖面结构且精确校正分类误差。" } }
            : { status: "fail", note: { vi: "Lỗi classify-and-analyze cứng: Reviewer JAP/JVB/ORM thường yêu cầu chạy lại toàn bộ bằng BCH/R3STEP!", en: "Naive hard-assignment ANOVA/OLS routinely triggers R&R to re-run via BCH/R3STEP.", zh: "硬分类再跑回归常被审稿人直接要求改用 BCH/R3STEP 重算！" } },
      },
      {
        id: "ll_replicated",
        kind: "boolean",
        label: { vi: "Đã lặp lại Best Log-Likelihood (Multi-Start) & Báo cáo đủ Bảng K = 1..6 (BIC/SABIC/BLRT)", en: "Best Log-Likelihood Replicated & Full K = 1..6 Enumeration Table Reported", zh: "已复现最优对数似然值并报告完整 K=1..6 枚举拟合表" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Anti-Local-Maxima",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chứng minh mô hình hội tụ cực đại toàn cục và lựa chọn K minh bạch không thiên lệch.", en: "Confirms global maximum convergence and transparent K selection.", zh: "证实全局最优收敛与透明的类别枚举过程。" } }
            : { status: "fail", note: { vi: "Chưa kiểm tra lặp lại Best LL: nguy cơ cao kết quả đang mắc kẹt ở cực trị địa phương!", en: "Unreplicated log-likelihood risks reporting an invalid local maximum.", zh: "未核验对数似然重复复现，极可能陷入局部最优陷阱！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm chọn số lớp K chỉ dựa trên Entropy cao nhất", en: "No Selecting Number of Classes K Using Entropy Alone", zh: "严禁仅凭最高熵值决定类别数 K" }, detail: { vi: "Entropy chỉ đánh giá độ sắc nét phân loại sau khi đã chọn K bằng BIC, SABIC, BLRT, VLMR và tính hữu ích lý thuyết.", en: "Entropy is a classification diagnostic, never a model-selection criterion; rely on BIC, SABIC, BLRT, and theory.", zh: "熵值仅评估分类清晰度，选类必须综合 BIC、SABIC、BLRT 与理论意义。" } },
      { zone: "red", title: { vi: "Cấm gán nhãn cứng (Modal Assignment) rồi chạy OLS/ANOVA mà bỏ qua BCH/R3STEP", en: "No Naive Hard-Assignment ANOVA/Regression", zh: "严禁硬分类导出标签后直接跑普通 ANOVA/OLS" }, detail: { vi: "Bỏ qua bất định phân loại gây suy giảm hệ số và sai lệch p-value; bắt buộc dùng BCH/R3STEP.", en: "Ignoring posterior uncertainty biases auxiliary effects; always use BCH/R3STEP.", zh: "忽略后验归属不确定性会导致外生回归偏误，须采用 BCH/R3STEP。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua hiện tượng 'Level-Only Profiles' (Các hồ sơ chỉ khác nhau Thấp–Trung–Cao)", en: "No Overclaiming Shape Differences When Profiles Are Purely Level-Ordered", zh: "严禁在仅呈低-中-高平行水平差异时过度宣称质性构型差异" }, detail: { vi: "Nếu các đường hồ sơ song song nhau (chỉ khác mức độ thấp/vừa/cao), mô hình biến liên tục truyền thống có thể gọn hơn — hãy thảo luận thẳng thắn.", en: "If profiles are merely parallel low/medium/high levels without shape crossing, justify why LPA adds value over continuous regression.", zh: "若剖面曲线完全平行仅呈高低水平差异，须坦诚论证相较连续回归的增量价值。" } },
      { zone: "yellow", title: { vi: "Đặt tên Hồ sơ Tiềm ẩn (Profile Naming) tránh định kiến & nhãn sáo rỗng", en: "Non-Stigmatizing, Descriptive Profile Naming", zh: "精准且无偏见的潜在剖面命名" }, detail: { vi: "Sau khi R/Mplus xuất trung bình chuẩn hóa từng hồ sơ, dùng AI gợi ý tên gọi phản ánh chính xác cấu hình cao/thấp thực tế.", en: "Use AI to brainstorm clear, objective profile names anchored strictly in standardized indicator means.", zh: "结合标准化均值特征用 AI 提炼客观、具辨识度的剖面名称。" } },
      { zone: "yellow", title: { vi: "Thiết kế lưới cấu trúc Phương sai–Hiệp phương sai (Class-Invariant vs. Varying)", en: "Variance-Covariance Structure Comparison", zh: "方差-协方差约束结构网格对比" }, detail: { vi: "So sánh cấu trúc phương sai bằng nhau vs. tự do giữa các lớp (như trong `tidyLPA` Models 1–6) để tránh ép giả định sai.", en: "Test equal vs. freely varying indicator variances across profiles to prevent misspecified class counts.", zh: "对比等方差与异方差设定，防止错误约束扭曲类别数判定。" } },
      { zone: "yellow", title: { vi: "Kiểm định độ bền Split-Half & Cross-Group Profile Similarity (Morin et al., 2016)", en: "Profile Similarity & Split-Half Stability Check", zh: "折半验证与跨群组剖面相似性检验 (Morin 2016)" }, detail: { vi: "Kiểm chứng xem số lượng và hình dạng hồ sơ có lặp lại ổn định trên hai nửa mẫu hoặc giữa hai nhóm nhân khẩu học không.", en: "Verify configural/structural profile similarity across split halves or key subgroups.", zh: "检验剖面结构在折半样本或跨群组间的一致稳定性。" } },
      { zone: "green", title: { vi: "Sinh mã R `tidyLPA`/`poLCA` & cú pháp Mplus BCH/R3STEP", en: "Reproducible `tidyLPA` & Mplus BCH Syntax", zh: "标准化 `tidyLPA` 与 Mplus BCH 语法" }, detail: { vi: "Tự động tạo bảng fit 1–6 lớp, cài đặt `STARTS = 500 100` và cú pháp BCH/R3STEP không lỗi chính tả.", en: "Generate error-free enumeration tables, multi-start Mplus specs, and BCH/R3STEP syntax.", zh: "一键生成 1-6 类枚举表、多起点设置与规范 BCH/R3STEP 代码。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ Profile Plot (Đường gấp khúc Z-score) & Elbow Plot BIC", en: "Publication-Grade Profile & BIC Elbow Plots", zh: "期刊级剖面折线图与 BIC 肘部图绘制" }, detail: { vi: "Xuất biểu đồ rõ nét hiển thị trung bình chuẩn hóa, khoảng tin cậy và tỷ trọng % từng hồ sơ.", en: "Render crisp standardized profile plots with class proportions and BIC elbow curves.", zh: "绘制高清标准化剖面折线图（附各类占比）与 BIC 肘部图。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo Spurk et al. (2020, JVB)", en: "Spurk et al. (2020) Reporting Checklist Audit", zh: "Spurk 等 (2020) 报告规范清单自查" }, detail: { vi: "Rà soát đủ LL, free params, AIC/BIC/SABIC, VLMR, BLRT, Entropy, AvePP (>= 0.70) và smallest class %.", en: "Verify full reporting of LL, parameters, BIC/SABIC, VLMR/BLRT, Entropy, AvePP, and smallest class %.", zh: "逐项核验对数似然、自由参数、BIC/SABIC、VLMR/BLRT、熵值、平均后验概率与最小类占比。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Phân tích Hồ sơ/Lớp Tiềm ẩn (LPA/LCA) này thực hiện liệt kê đầy đủ 1–6 lớp với lặp lại cực đại toàn cục (`STARTS = 500 100`), đánh giá đồng bộ BIC/SABIC/BLRT/Entropy và sử dụng phương pháp 3 bước hiệu chỉnh sai số BCH/R3STEP cho biến ngoại sinh. AI chỉ hỗ trợ sinh mã R/Mplus và định dạng biểu đồ hồ sơ.",
      en: "This Latent Profile/Class Analysis enumerated 1–6 classes with replicated global log-likelihoods (`STARTS = 500 100`), evaluated BIC/SABIC/BLRT/Entropy jointly, and applied bias-corrected BCH/R3STEP auxiliary modeling. AI tools were restricted to R/Mplus syntax scaffolding and profile-plot formatting.",
      zh: "本潜在剖面/类别分析完整枚举 1-6 类并复现全局最优对数似然，综合评估 BIC/SABIC/BLRT/熵值，并采用纠偏 BCH/R3STEP 三步法检验外生变量。AI 仅用于辅助 R/Mplus 代码脚手架与剖面图排版。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Lập luận Hướng Cá nhân (Person-Centered) vs. Hướng Biến", en: "Person-Centered Theoretical Rationale", zh: "个体中心范式理论论证" }, goal: { vi: "Chứng minh vì sao cần LPA/LCA thay vì hồi quy/SEM tuyến tính thông thường", en: "Justify person-centered profiling over variable-centered regression", zh: "论证为何需用潜在剖面而非传统变量中心回归" }, prompt: { vi: "Cho đề tài [TOPIC], hãy viết đoạn lập luận 150 từ chuẩn JAP/JVB giải thích vì sao tiếp cận hướng cá nhân (LPA/LCA) phát hiện được các cấu hình kết hợp phức tạp (shape differences) mà phân tích tương tác tuyến tính 3–4 chiều truyền thống khó nắm bắt.", en: "For [TOPIC], write a 150-word JAP/JVB rationale explaining why person-centered LPA/LCA uncovers complex multi-indicator profile shapes missed by 3-way linear interactions.", zh: "请按 JAP/JVB 规范为 [TOPIC] 起草 150 字论证，阐明个体中心 LPA/LCA 相较传统高阶线性交互项的独特理论优势。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã Liệt kê 1–6 Lớp (R `tidyLPA` & Mplus Multi-Start)", en: "1–6 Class Enumeration Script", zh: "1-6 类完整枚举脚本 (R / Mplus)" }, goal: { vi: "Tạo bảng fit chuẩn Spurk et al. (2020) tránh cực trị địa phương", en: "Generate Spurk et al. (2020) fit tables avoiding local maxima", zh: "生成符合 Spurk (2020) 规范的拟合对比表并防范局部最优" }, prompt: { vi: "Viết script R (`tidyLPA`) và cú pháp Mplus (`STARTS = 500 100; OUTPUT: TECH11 TECH14`) cho đề tài [TOPIC] so sánh K = 1 đến 6 lớp, xuất đủ LL, AIC, BIC, SABIC, VLMR p, BLRT p, Entropy và tỷ trọng lớp nhỏ nhất.", en: "Write R (`tidyLPA`) and Mplus (`STARTS = 500 100; TECH11 TECH14`) scripts for [TOPIC] enumerating K = 1..6 classes with LL, AIC, BIC, SABIC, VLMR, BLRT, Entropy, and smallest-class share.", zh: "请为 [TOPIC] 编写 R (`tidyLPA`) 与 Mplus 代码，完整枚举 1-6 类并输出 LL、AIC、BIC、SABIC、VLMR、BLRT、熵值与最小类占比。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã Biến Tiền đề (R3STEP) & Hệ quả (BCH) Chuẩn Q1", en: "R3STEP Antecedents & BCH Distal Outcomes", zh: "R3STEP 前因与 BCH 远端结果三步法代码" }, goal: { vi: "Loại bỏ hoàn toàn thiên lệch classify-and-analyze cứng", en: "Run bias-corrected 3-step auxiliary tests cleanly", zh: "规范执行纠偏三步法检验前因与后果" }, prompt: { vi: "Viết cú pháp Mplus (hoặc R `MplusAutomation`) cho đề tài [TOPIC] thực hiện: (1) R3STEP kiểm định biến tiền đề dự báo xác suất thuộc từng hồ sơ; (2) BCH kiểm định sự khác biệt có ý nghĩa thống kê của biến kết quả giữa các hồ sơ.", en: "Write Mplus syntax for [TOPIC] running R3STEP (antecedent predictors of class membership) and BCH (pairwise distal outcome comparisons across profiles).", zh: "请为 [TOPIC] 编写 Mplus 语法，分别实现 R3STEP 前因预测检验与 BCH 远端结果两两比较。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Vẽ Biểu đồ Hồ sơ (Profile Plot) & Ma trận AvePP", en: "Profile Plot & AvePP Diagnostics", zh: "剖面折线图与平均后验概率诊断" }, goal: { vi: "Trực quan hóa rõ sự giao cắt hình dạng (shape) và độ sắc nét phân loại", en: "Plot standardized profile shapes and verify AvePP >= 0.70", zh: "绘制标准化剖面形状图并核验 AvePP >= 0.70" }, prompt: { vi: "Viết mã R (`ggplot2`) vẽ biểu đồ Profile Plot chuẩn xuất bản (trục Y là Z-score, chú thích rõ tên hồ sơ và % mẫu, có thanh sai số) kèm bảng đường chéo Average Posterior Probability (AvePP >= 0.70) cho đề tài [TOPIC].", en: "Write R (`ggplot2`) code for a publication-ready Z-score Profile Plot (with class % labels and error bars) plus an AvePP diagonal check (>= 0.70) for [TOPIC].", zh: "请为 [TOPIC] 编写 `ggplot2` 标准化剖面折线图代码（附类别占比与误差棒）及 AvePP 对角线核查脚本。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Kiểm định Độ bền (Split-Half & Cross-Group Similarity)", en: "Split-Half & Profile Similarity Robustness", zh: "折半与跨群组剖面相似性稳健检验" }, goal: { vi: "Chứng minh các hồ sơ tái lập vững chắc chứ không phải nhiễu mẫu", en: "Prove profile replication across random halves or subgroups", zh: "验证潜在剖面在随机折半或跨群组中稳健复现" }, prompt: { vi: "Thiết kế quy trình kiểm định độ bền 2 bước cho bài LPA/LCA [TOPIC]: (1) Chia đôi mẫu ngẫu nhiên (Split-half replication); (2) Kiểm định Profile Similarity (Configural, Structural, Dispersion, Distributional theo Morin et al., 2016) giữa 2 nhóm nhân khẩu học.", en: "Outline a 2-step LPA robustness check for [TOPIC]: (1) random split-half replication; (2) Morin et al. (2016) multi-group profile similarity (configural to distributional).", zh: "请为 [TOPIC] 设计两步稳健性验证：(1) 随机折半复现；(2) Morin 等 (2016) 多群组剖面相似性递进检验。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JAP / JVB / ORM", en: "Reviewer-2 LCA/LPA Audit", zh: "JAP / JVB / ORM 审稿人质询" }, goal: { vi: "Chặn trước 5 câu hỏi hóc búa về số lớp K, Level-only và BCH", en: "Pre-empt the top 5 Q1 LPA/LCA critiques", zh: "提前化解关于选类、水平效应与三步法的 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của JAP/JVB thẩm định bản thảo LPA/LCA về [TOPIC]. Nêu 5 câu hỏi sắc bén nhất (chọn K mâu thuẫn giữa BIC và BLRT, level-only profiles, bỏ qua BCH 3-step, vi phạm local independence, lớp < 5%) và cách phản hồi.", en: "Act as a JAP/JVB Reviewer 2 auditing an LPA/LCA paper on [TOPIC]. Raise 5 sharp critiques (BIC vs. BLRT conflict, level-only profiles, missing BCH, local dependence, < 5% class) with clear rebuttals.", zh: "请扮演 JAP/JVB 2 号审稿人评审 [TOPIC] 潜在剖面稿件，针对 BIC 与 BLRT 冲突、纯水平差异、未用 BCH、局部相依与极小类别提出 5 大质疑及回应策略。" } },
    ],
  },

  "bayesian-modeling": {
    methodSlug: "bayesian-modeling",
    accent: "indigo",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Mô hình hóa Bayes (Stan / brms / MCMC / LOO-CV) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Bayesian Modeling (Stan / brms / WAMBS / LOO-CV) in the AI Era",
      zh: "旗舰专项升级：AI 时代的贝叶斯建模 (Stan / brms / MCMC / LOO-CV) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến brms/Stan & Prior · Kiểm toán R-hat, ESS, Pareto-k & ROPE · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: brms/Stan Router & Code · R-hat/ESS/LOO Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：brms/Stan 选型与代码 · R-hat/ESS/LOO 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "bayesian-inference-paradigm", label: "Bayesian ↗" },
      { slug: "bayesian-credible-interval", label: "Credible Int. ↗" },
      { slug: "markov-chain-monte-carlo-mcmc", label: "MCMC / HMC ↗" },
      { slug: "bayes-factor-bf10-bf01", label: "Bayes Factor ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Kiến trúc Bayes & Sinh Mã brms", en: "1. Bayesian Router & brms Code", zh: "1. 贝叶斯选型与 brms 代码" },
      auditor: { vi: "2. Kiểm toán R-hat, ESS, Pareto-k & WAMBS", en: "2. MCMC & WAMBS Auditor", zh: "2. MCMC 与 WAMBS 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Mô hình hóa đa tầng Bayes (Hierarchical Bayesian Modeling) về tác động của áp dụng AI lên năng suất sáng tạo ở các thị trường mới nổi cỡ mẫu nhỏ",
      en: "Hierarchical Bayesian modeling of AI adoption effects on innovation productivity across small-sample emerging markets",
      zh: "小样本新兴市场中 AI 采用对创新生产率影响的层级贝叶斯建模 (brms / Stan)",
    },
    auditReportPrefix: "bayesian-wambs-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Mô hình Bayes Chuẩn WAMBS / BARG (Kruschke 2021; Gelman 2020)",
      en: "Q1 Bayesian Workflow & MCMC Audit (WAMBS / Kruschke BARG)",
      zh: "Q1 贝叶斯工作流与 MCMC 收敛审计报告 (WAMBS / BARG)",
    },
    routerScenarios: [
      {
        id: "brms-hierarchical",
        label: { vi: "Hierarchical Bayesian Regression (R `brms` / Stan — Weakly Informative Priors)", en: "Hierarchical Bayesian Regression (`brms` / Stan)", zh: "层级贝叶斯回归 (`brms` / Stan + 弱信息先验)" },
        summary: {
          vi: "Xử lý dữ liệu phân tầng cỡ mẫu nhóm nhỏ (ngăn singular fit của lme4), cập nhật tri thức tiền nghiệm minh bạch và cho xác suất hậu nghiệm trực tiếp.",
          en: "Handles small-cluster hierarchical data without lme4 singular fits, using weakly informative priors and direct posterior probability statements.",
          zh: "在小聚类层级数据中彻底避免 lme4 奇异拟合，采用弱信息先验并直接输出后验概率与可信区间。",
        },
        recommendedEstimator: {
          vi: "R `brms` (CmdStanR NUTS/HMC, 4 chains x 4,000 iter) + Prior Predictive Check + Posterior Predictive Check (`pp_check`) + PSIS-LOO (`loo`)",
          en: "R `brms` (NUTS/HMC, 4 chains) + Prior/Posterior Predictive Checks + PSIS-LOO (`loo`) + ROPE",
          zh: "R `brms` (NUTS 4 链采样) + 先验/后验预测检验 + PSIS-LOO 交叉验证 + ROPE 区间",
        },
        robustnessPair: {
          vi: "Bắt buộc chạy Prior Sensitivity Analysis (Weakly Informative vs. Skeptical vs. Diffuse Priors) + Đảm bảo 0 Divergent Transitions & R-hat < 1.01",
          en: "Mandatory Prior Sensitivity Analysis (Weakly Informative vs. Skeptical vs. Diffuse) + Zero Divergences & R-hat < 1.01",
          zh: "必须执行先验敏感性分析（弱信息 vs 怀疑 vs 宽泛先验）+ 零发散转换且 R-hat < 1.01",
        },
        rationale: {
          vi: "Kruschke (2021, Nature Human Behaviour — BARG) và Gelman et al. (2020) khẳng định: không bao giờ dùng flat/improper priors mặc định mà bỏ qua prior predictive checks và độ nhạy tiên nghiệm.",
          en: "Per Kruschke (2021, NHB BARG) and Gelman et al. (2020), weakly informative priors audited via prior predictive and sensitivity checks beat naive flat defaults.",
          zh: "依据 Kruschke (2021) 与 Gelman (2020)，经先验预测与敏感性检验的弱信息先验远优于默认无信息平先验。",
        },
        pitfallWarning: {
          vi: "Bỏ qua cảnh báo Divergent Transitions của Stan hoặc dùng ngưỡng R-hat < 1.10 cũ kỹ (chuẩn Vehtari et al., 2021 bắt buộc R-hat < 1.01 và Bulk/Tail ESS > 400).",
          en: "Ignoring Stan divergent transitions or using the outdated R-hat < 1.10 rule (modern Vehtari et al., 2021 requires R-hat < 1.01 and ESS > 400).",
          zh: "忽略 Stan 发散转换警告，或沿用过时的 R-hat < 1.10（现代标准要求 R-hat < 1.01 且 ESS > 400）。",
        },
        glossaryLinks: [
          { slug: "bayesian-inference-paradigm", label: "Bayesian ↗" },
          { slug: "markov-chain-monte-carlo-mcmc", label: "MCMC / HMC ↗" },
          { slug: "leave-one-out-cross-validation-loo-cv", label: "PSIS-LOO ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (brms + loo + bayestestR Full Workflow)",
            code: `# Q1 Bayesian Workflow (Gelman 2020; Kruschke 2021 BARG)
library(brms)
library(loo)
library(bayestestR)

priors <- c(
  prior(normal(0, 1), class = "b"),
  prior(exponential(1), class = "sd")
)

# 1. Fit Hierarchical Model with NUTS (4 chains, adapt_delta = 0.95)
fit <- brm(
  outcome ~ ai_adopt + firm_size + (1 + ai_adopt | country_id),
  data = df, family = gaussian(), prior = priors,
  chains = 4, iter = 4000, warmup = 1000, cores = 4,
  control = list(adapt_delta = 0.95), seed = 2026
)

# 2. Convergence (Rhat < 1.01, Bulk/Tail ESS > 400) & Posterior Predictive Check
summary(fit)
pp_check(fit, ndraws = 100)

# 3. PSIS-LOO (check Pareto k < 0.7) & 89%/95% HDI + ROPE + pd
loo(fit)
describe_posterior(fit, ci = 0.95, test = c("pd", "rope"))`,
          },
          {
            id: "python",
            label: "Python (PyMC + ArviZ)",
            code: `import pymc as pm
import arviz as az

with pm.Model() as model:
    beta = pm.Normal("beta", mu=0, sigma=1)
    sigma = pm.Exponential("sigma", 1.0)
    mu = beta * df["ai_adopt"].values
    y_obs = pm.Normal("y_obs", mu=mu, sigma=sigma, observed=df["outcome"].values)
    idata = pm.sample(2000, tune=1000, chains=4, target_accept=0.95, random_seed=42)

print(az.summary(idata, hdi_prob=0.95))
print(az.loo(idata))`,
          },
        ],
      },
      {
        id: "bayes-factor-rope",
        label: { vi: "Kiểm định Giả thuyết Null (Bayes Factor BF10 / BF01 & ROPE)", en: "Evidence for the Null (Bayes Factor & ROPE)", zh: "零假设证据量化（贝叶斯因子 BF10/BF01 与 ROPE）" },
        summary: {
          vi: "Khác với p-value tần suất không bao giờ chứng minh được H0, Bayes Factor (BF01) và ROPE định lượng trực tiếp bằng chứng ủng hộ giả thuyết không có tác động.",
          en: "Unlike frequentist p-values (which cannot prove the null), Bayes Factors (BF01) and ROPE directly quantify evidence favoring H0.",
          zh: "突破频率学派 p 值无法证实零假设的局限，用贝叶斯因子 (BF01) 与实际等效区间 (ROPE) 直接量化支持无效应的证据。",
        },
        recommendedEstimator: {
          vi: "Savage-Dickey Density Ratio (`bayestestR::bayesfactor_parameters`) hoặc Bridge Sampling (`bridgesampling`) + ROPE (95% HDI)",
          en: "Bridge Sampling (`bridgesampling`) or Savage-Dickey BF + 95% HDI vs. ROPE Equivalence Test",
          zh: "桥式采样 (`bridgesampling`) 或 Savage-Dickey 贝叶斯因子 + 95% HDI 与 ROPE 等效检验",
        },
        robustnessPair: {
          vi: "Bắt buộc chạy Bayes Factor Prior-Width Sensitivity (Narrow vs. Medium vs. Wide prior) vì BF nhạy mạnh với độ rộng phân phối tiên nghiệm!",
          en: "Mandatory Prior-Width Sensitivity Plot (Narrow/Medium/Wide) because Bayes Factors are highly sensitive to prior scale!",
          zh: "必须报告不同先验宽度下的贝叶斯因子敏感性曲线（窄/中/宽先验）！",
        },
        rationale: {
          vi: "BF10 > 3 (bằng chứng vừa), BF10 > 10 (mạnh), ngược lại BF01 > 3 ủng hộ giả thuyết Null; kết hợp ROPE tránh bẫy hiệu ứng siêu nhỏ nhưng có ý nghĩa thống kê.",
          en: "BF10 > 3 (moderate) and > 10 (strong) favor H1, while BF01 > 3 supports H0; pairing with ROPE filters out trivially tiny effects.",
          zh: "BF10 > 3/10 分别表示中等/强支持备择假设，BF01 > 3 则支持零假设；结合 ROPE 可过滤微不足道的小效应。",
        },
        pitfallWarning: {
          vi: "Tính Bayes Factor bằng prior phẳng (flat/improper prior) gây ra nghịch lý Bartlett-Lindley khiến BF luôn hội tụ về H0 một cách sai lệch.",
          en: "Computing Bayes Factors under diffuse/flat priors triggers the Bartlett-Lindley paradox, artificially favoring H0.",
          zh: "在平先验下计算贝叶斯因子会触发 Bartlett-Lindley 悖论，系统偏向零假设。",
        },
        glossaryLinks: [
          { slug: "bayes-factor-bf10-bf01", label: "Bayes Factor ↗" },
          { slug: "bayesian-credible-interval", label: "Credible Int. ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (brms + bayestestR BF & ROPE)",
            code: `library(bayestestR)
# Must set sample_prior = "yes" in brm() with proper weakly-informative prior!
bf_res <- bayesfactor_parameters(fit, null = 0)
print(bf_res)

# Region of Practical Equivalence (ROPE: +/- 0.1 SD)
rope(fit, range = c(-0.1, 0.1), ci = 0.95)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "rhat_max",
        kind: "number",
        label: { vi: "Hệ số Hội tụ Chuỗi Tối đa (Max R-hat)", en: "Maximum Chain Convergence R-hat", zh: "最大 MCMC 收敛诊断值 (Max R-hat)" },
        min: 1.0,
        max: 1.15,
        step: 0.005,
        defaultValue: 1.005,
        benchmarkLabel: "R-hat < 1.01 (Vehtari et al., 2021)",
        evaluate: (v) =>
          v <= 1.01
            ? { status: "pass", note: { vi: "Hội tụ xuất sắc (R-hat <= 1.01): các chuỗi MCMC trộn đều hoàn hảo.", en: "Excellent convergence (R-hat <= 1.01): MCMC chains mixed cleanly.", zh: "收敛极佳（R-hat <= 1.01），各采样链混合充分。" } }
            : v <= 1.05
              ? { status: "warn", note: { vi: "Hội tụ chưa tối ưu (1.01–1.05): tăng số vòng lặp `iter`, tăng `adapt_delta` hoặc tái tham số hóa non-centered.", en: "Suboptimal mixing (1.01-1.05): increase `iter` or switch to non-centered parameterization.", zh: "混合欠佳（1.01-1.05）：请增加迭代次数或采用非中心化参数设定。" } }
              : { status: "fail", note: { vi: "KHÔNG HỘI TỤ (R-hat > 1.05): tuyệt đối không được diễn giải phân phối hậu nghiệm!", en: "NON-CONVERGENCE (> 1.05): posterior estimates are completely invalid!", zh: "未收敛（> 1.05）：严禁解读任何后验参数！" } },
      },
      {
        id: "ess_min",
        kind: "number",
        label: { vi: "Cỡ mẫu Hiệu dụng Tối thiểu (Min Bulk & Tail ESS)", en: "Minimum Bulk & Tail Effective Sample Size (ESS)", zh: "最小有效样本量 (Min Bulk/Tail ESS)" },
        min: 50,
        max: 4000,
        step: 50,
        defaultValue: 1200,
        benchmarkLabel: "ESS >= 400 (ideal >= 1,000)",
        evaluate: (v) =>
          v >= 1000
            ? { status: "pass", note: { vi: "ESS dồi dào (>= 1,000): các phân vị đuôi 95% HDI/CrI cực kỳ chính xác.", en: "Abundant ESS (>= 1,000): 95% HDI tail quantiles are highly precise.", zh: "有效样本充裕（>= 1,000），95% 可信区间尾部精度极高。" } }
            : v >= 400
              ? { status: "pass", note: { vi: "Đạt ngưỡng tối thiểu Vehtari et al. (2021) (>= 400) cho 4 chuỗi MCMC.", en: "Meets Vehtari et al. (2021) minimum threshold (>= 400 across 4 chains).", zh: "满足 Vehtari 等 (2021) 最低门槛（>= 400）。" } }
              : { status: "fail", note: { vi: "ESS quá thấp (< 400): tự tương quan chuỗi cao làm sai số Monte Carlo của khoảng tin cậy lớn!", en: "Low ESS (< 400): high chain autocorrelation distorts credible-interval tails!", zh: "ESS 过低（< 400）：链自相关严重，可信区间尾部误差过大！" } },
      },
      {
        id: "zero_div",
        kind: "boolean",
        label: { vi: "0 Divergent Transitions & Toàn bộ Pareto-k < 0.7 (PSIS-LOO)", en: "Zero Divergent Transitions & All PSIS-LOO Pareto-k < 0.7", zh: "零发散转换且全部 PSIS-LOO Pareto-k < 0.7" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Stan/brms Check",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Hình học hậu nghiệm mượt mà và đánh giá dự báo ngoài mẫu PSIS-LOO hoàn toàn tin cậy.", en: "Clean posterior geometry and reliable out-of-sample PSIS-LOO approximation.", zh: "后验几何形态光滑，样本外 PSIS-LOO 评估完全可靠。" } }
            : { status: "fail", note: { vi: "Có Divergences hoặc Pareto-k >= 0.7: cần tăng `adapt_delta = 0.99`, dùng non-centered priors hoặc chạy exact K-fold CV.", en: "Divergences or high Pareto-k detected: raise `adapt_delta`, reparameterize, or run exact K-fold CV.", zh: "存在发散或高 Pareto-k：请调高 `adapt_delta`、重构参数化或改用精确 K 折交叉验证。" } },
      },
      {
        id: "prior_sens",
        kind: "boolean",
        label: { vi: "Đã chạy Prior Predictive Check, Posterior Predictive Check & Prior Sensitivity", en: "Prior Predictive, Posterior Predictive (`pp_check`) & Prior Sensitivity Done", zh: "已完成先验预测、后验预测 (`pp_check`) 与先验敏感性检验" },
        defaultValue: true,
        benchmarkLabel: "Mandatory WAMBS / BARG",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tuân thủ trọn vẹn quy trình Bayes hiện đại (Gelman 2020; Kruschke 2021 BARG).", en: "Full adherence to modern Bayesian workflow (Gelman 2020; Kruschke BARG).", zh: "完整遵循现代贝叶斯工作流与 BARG 报告规范。" } }
            : { status: "fail", note: { vi: "Thiếu kiểm định độ nhạy Prior: Reviewer sẽ ngay lập tức nghi ngờ kết quả bị 'lái' bởi tiên nghiệm chủ quan!", en: "Missing prior sensitivity invites immediate critique that priors drove the findings.", zh: "缺少先验敏感性检验将立即遭到“先验操纵结果”的质疑！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm điều chỉnh Prior sau khi xem kết quả (Prior Hacking)", en: "No Post-Hoc Prior Tuning to Achieve Desired Credible Intervals", zh: "严禁查看结果后反向微调先验分布 (Prior Hacking)" }, detail: { vi: "Phải chọn Weakly Informative Priors dựa trên thang đo/lý thuyết trước khi khớp dữ liệu và báo cáo đầy đủ Prior Sensitivity.", en: "Specify priors before seeing posterior outputs and always publish prior sensitivity comparisons.", zh: "先验须在拟合前基于量纲与理论确立，并完整报告先验敏感性对比。" } },
      { zone: "red", title: { vi: "Cấm diễn giải 95% Credible Interval sai thành p-value tần suất hoặc giấu Divergences", en: "No Hiding Stan Divergences or Misinterpreting Bayesian Intervals", zh: "严禁隐瞒发散转换警告或混淆贝叶斯可信区间语义" }, detail: { vi: "Báo cáo trung thực số Divergent Transitions, R-hat, ESS và xác suất hướng (pd) / ROPE.", en: "Report divergences, R-hat, Bulk/Tail ESS, pd, and ROPE transparently.", zh: "如实披露发散次数、R-hat、ESS、方向概率与 ROPE 区间。" } },
      { zone: "red", title: { vi: "Cấm dùng Prior phẳng không chính tắc khi tính Bayes Factor", en: "No Improper Flat Priors for Bayes Factor Computation", zh: "严禁在无信息平先验下计算贝叶斯因子" }, detail: { vi: "Bayes Factor chỉ có nghĩa toán học dưới các phân phối tiên nghiệm chính tắc có căn cứ lý thuyết.", en: "Bayes Factors require proper, theoretically scaled priors and prior-width sensitivity curves.", zh: "贝叶斯因子必须在合规有界先验下计算并附宽度敏感性曲线。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ chọn Weakly Informative Priors & Prior Predictive Checks", en: "Prior Specification & Predictive-Check Scaffolding", zh: "弱信息先验设定与先验预测脚本辅助" }, detail: { vi: "Dùng AI gợi ý phân phối tiên nghiệm hợp lý theo thang đo biến chuẩn hóa, sau đó chạy `sample_prior = 'only'` kiểm chứng bằng đồ thị.", en: "Draft sensible scaled priors with AI, then verify via `sample_prior = 'only'` predictive plots.", zh: "借助 AI 拟定符合量纲的弱信息先验，并通过 `sample_prior='only'` 绘图核验。" } },
      { zone: "yellow", title: { vi: "Chẩn đoán & sửa lỗi Stan Divergent Transitions (Non-Centered Reparameterization)", en: "Stan Geometry & Non-Centered Reparameterization Debugging", zh: "Stan 发散转换诊断与非中心化重构调试" }, detail: { vi: "AI rất hữu ích trong việc chuyển đổi mã Stan từ centered sang non-centered cho mô hình đa tầng cỡ nhỏ.", en: "AI excels at debugging Stan funnel geometries via non-centered parameterizations.", zh: "AI 擅长协助将层级 Stan 代码重构为非中心化形式以消除漏斗发散。" } },
      { zone: "yellow", title: { vi: "So sánh Mô hình bằng PSIS-LOO & Stacking Weights", en: "Model Comparison via PSIS-LOO & Stacking", zh: "基于 PSIS-LOO 与堆叠权重的模型比较" }, detail: { vi: "Tự động so sánh `loo_compare` giữa các mô hình cạnh tranh và xử lý các điểm Pareto-k > 0.7 bằng `moment_match`.", en: "Automate `loo_compare` across candidate models and resolve high Pareto-k via `moment_match`.", zh: "自动对比候选模型 `loo_compare` 并用 `moment_match` 处理高 Pareto-k 观测。" } },
      { zone: "green", title: { vi: "Sinh mã R `brms` / Python `PyMC` + `bayestestR` / `ArviZ`", en: "Reproducible `brms` / `PyMC` Pipelines", zh: "标准化 `brms` / `PyMC` 完整脚本" }, detail: { vi: "Tiết kiệm thời gian viết cú pháp multilevel Bayesian, prior sensitivity loop và bảng hậu nghiệm.", en: "Scaffold multilevel `brms`/`PyMC` scripts, prior-sensitivity grids, and clean posterior tables.", zh: "快速搭建多层级贝叶斯、先验敏感性网格与后验结果表脚本。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ Posterior Density, Traceplot & `pp_check` chuẩn xuất bản", en: "Publication-Grade `bayesplot` / `ggdist` Visuals", zh: "期刊级后验分布与预测检验可视化" }, detail: { vi: "Xuất đồ thị `ggdist::stat_halfeye` thể hiện rõ 95% HDI, 80% HDI, vùng ROPE và điểm trung vị.", en: "Render clean `ggdist` half-eye posterior plots with 95% HDI and shaded ROPE bands.", zh: "绘制高清 `ggdist` 后验密度图、95% HDI 与 ROPE 阴影带。" } },
      { zone: "green", title: { vi: "Kiểm tra 10 bước WAMBS & BARG (Kruschke, 2021)", en: "WAMBS & Kruschke BARG Compliance Audit", zh: "WAMBS 与 BARG 报告清单自查" }, detail: { vi: "Đảm bảo không bỏ sót bất kỳ chỉ số chẩn đoán MCMC hay giải trình tiên nghiệm nào.", en: "Verify full adherence to WAMBS and Nature Human Behaviour BARG reporting guidelines.", zh: "全面自查 MCMC 诊断、先验敏感性与后验预测报告完整性。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Mô hình hóa Bayes này tuân thủ đầy đủ quy trình WAMBS và Kruschke (2021) BARG trên R (`brms`/CmdStanR, 4 chuỗi NUTS), đạt 0 divergences, R-hat < 1.01, ESS > 400 kèm đầy đủ Prior/Posterior Predictive Checks và Prior Sensitivity. AI chỉ hỗ trợ sinh khung mã `brms`/`ggdist` và định dạng bảng biểu.",
      en: "This Bayesian study followed the WAMBS and Kruschke (2021) BARG workflow in R (`brms`/CmdStanR, 4 NUTS chains), achieving zero divergences, R-hat < 1.01, ESS > 400, full prior/posterior predictive checks, and prior sensitivity analysis. AI tools were restricted to `brms`/`ggdist` code scaffolding.",
      zh: "本贝叶斯研究在 R (`brms`/CmdStanR, 4 条 NUTS 链) 中严格遵循 WAMBS 与 Kruschke (2021) BARG 规范，实现零发散、R-hat < 1.01、ESS > 400，并附完整先验/后验预测与先验敏感性分析。AI 仅辅助脚本与图表排版。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Weakly Informative Priors & Prior Predictive Check", en: "Weakly Informative Priors & Predictive Check", zh: "弱信息先验设定与先验预测检验" }, goal: { vi: "Chọn phân phối tiên nghiệm hợp lý theo thang đo và kiểm chứng bằng mô phỏng", en: "Justify scaled priors and verify implied data ranges", zh: "依据量纲合理设定弱信息先验并验证预测合理性" }, prompt: { vi: "Cho mô hình Bayes của đề tài [TOPIC], hãy: (1) Đề xuất bộ Weakly Informative Priors hợp lý cho hệ số hồi quy, độ lệch chuẩn ngẫu nhiên và sai số; (2) Viết mã `brms` chạy `sample_prior = 'only'` (Prior Predictive Check) để đảm bảo tiên nghiệm không sinh ra giá trị phi thực tế.", en: "For a Bayesian model on [TOPIC]: (1) propose scaled Weakly Informative Priors for slopes, random-effect SDs, and residual error; (2) write `brms` `sample_prior = 'only'` code for a Prior Predictive Check.", zh: "请为 [TOPIC] 贝叶斯模型：(1) 提出合理量纲的弱信息先验组合；(2) 编写 `brms` 先验预测检验脚本以排除荒谬预测区间。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã `brms` Đa tầng + Chẩn đoán Hội tụ MCMC", en: "Hierarchical `brms` + MCMC Diagnostics", zh: "多层级 `brms` 建模与 MCMC 诊断" }, goal: { vi: "Ước lượng NUTS 4 chuỗi đạt R-hat < 1.01, ESS > 400, 0 divergences", en: "Fit 4-chain NUTS achieving R-hat < 1.01 and zero divergences", zh: "4 链 NUTS 采样确保 R-hat < 1.01 且零发散" }, prompt: { vi: "Viết script R `brms` hoàn chỉnh cho đề tài [TOPIC] với 4 chuỗi NUTS, `adapt_delta = 0.95`, cố định seed, kiểm tra `rhat`, `neff_ratio`, traceplot, `pp_check` và xuất 95% HDI, probability of direction (pd) và ROPE bằng `bayestestR`.", en: "Write a complete R `brms` script for [TOPIC] (4 NUTS chains, `adapt_delta = 0.95`, fixed seed) checking R-hat, ESS, traceplots, `pp_check`, and `bayestestR` 95% HDI/pd/ROPE.", zh: "请为 [TOPIC] 编写完整 `brms` 代码（4 链、固定种子），核查 R-hat、ESS、轨迹图、`pp_check` 及 `bayestestR` 的 95% HDI、方向概率与 ROPE。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Chạy Lưới Kiểm định Độ nhạy Tiên nghiệm (Prior Sensitivity)", en: "Prior Sensitivity Grid Script", zh: "先验敏感性对比网格脚本" }, goal: { vi: "Chứng minh kết luận hậu nghiệm vững trước 3 kịch bản Prior khác nhau", en: "Verify posterior robustness across 3 distinct prior specifications", zh: "验证后验结论在 3 种先验下保持高度稳健" }, prompt: { vi: "Viết vòng lặp R `brms` chạy Prior Sensitivity Analysis cho đề tài [TOPIC] so sánh 3 kịch bản: (1) Weakly Informative chính, (2) Skeptical Prior (hẹp quanh 0), và (3) Diffuse Prior (rộng gấp 3 lần), xuất bảng đối chiếu trung vị hậu nghiệm và 95% HDI.", en: "Write an R `brms` loop running Prior Sensitivity across Weakly Informative, Skeptical (tight around 0), and 3x Diffuse priors for [TOPIC], outputting a side-by-side posterior table.", zh: "请为 [TOPIC] 编写 `brms` 先验敏感性循环，对比主弱信息、怀疑型与 3 倍宽泛先验的后验中位数及 95% HDI。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "So sánh Mô hình bằng PSIS-LOO & Bayes Factor", en: "PSIS-LOO Comparison & Bayes Factors", zh: "PSIS-LOO 模型比较与贝叶斯因子" }, goal: { vi: "Đánh giá năng lực dự báo ngoài mẫu và định lượng bằng chứng cho H1 vs. H0", en: "Compare models via `loo_compare` and prior-width BF curves", zh: "通过 `loo_compare` 比较预测力并量化 BF10/BF01" }, prompt: { vi: "Viết mã R thực hiện `loo_compare` (kiểm tra Pareto-k < 0.7) giữa mô hình đơn tầng và đa tầng, đồng thời tính Bayes Factor (BF10/BF01) kèm độ nhạy độ rộng prior cho đề tài [TOPIC].", en: "Write R code comparing single-level vs. hierarchical models via `loo_compare` (checking Pareto-k < 0.7) and computing Bayes Factors with prior-width sensitivity for [TOPIC].", zh: "请为 [TOPIC] 编写 `loo_compare` 模型比较（核查 Pareto-k < 0.7）及带先验宽度敏感性的贝叶斯因子计算代码。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Trình bày Đồ thị `ggdist` & Diễn giải Chuẩn BARG", en: "`ggdist` Visuals & BARG Prose", zh: "`ggdist` 后验图与 BARG 规范表述" }, goal: { vi: "Viết phần kết quả bằng ngôn ngữ xác suất Bayes chính xác 100%", en: "Draft precise Bayesian posterior prose free of p-value fallacies", zh: "使用精准贝叶斯概率语言撰写结果章节" }, prompt: { vi: "Viết mã R (`ggdist` + `ggplot2`) vẽ đồ thị Posterior Half-Eye có dải ROPE và mẫu đoạn văn 150 từ diễn giải kết quả hậu nghiệm (Median, 95% HDI, pd, % in ROPE) theo đúng chuẩn Kruschke (2021) BARG cho đề tài [TOPIC].", en: "Write R (`ggdist`) code for a Posterior Half-Eye plot with ROPE shading and a 150-word Kruschke (2021) BARG results paragraph for [TOPIC].", zh: "请为 [TOPIC] 编写 `ggdist` 后验密度图（含 ROPE 区间）代码，并示范一段 150 字的 BARG 规范结果解读。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JOM / Psych Methods", en: "Reviewer-2 Bayesian Audit", zh: "JOM / Psych Methods 审稿人质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa nhất về tiên nghiệm chủ quan và hội tụ", en: "Pre-empt the top 5 Bayesian reviewer critiques", zh: "提前应对关于主观先验与收敛诊断的 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Journal of Management / Psychological Methods thẩm định bài Bayesian Modeling về [TOPIC]. Nêu 5 câu hỏi sắc bén nhất (subjective priors, insufficient ESS, divergent transitions, high Pareto-k, misinterpreting CrI as CI) và cách phản hồi.", en: "Act as a JOM/Psych Methods Reviewer 2 auditing a Bayesian paper on [TOPIC]. Raise 5 sharp critiques (subjective priors, low ESS, divergences, high Pareto-k, CrI misinterpretation) with rigorous fixes.", zh: "请扮演 JOM/Psych Methods 2 号审稿人评审 [TOPIC] 贝叶斯稿件，针对先验主观性、ESS 偏低、发散转换、高 Pareto-k 与可信区间误读提出 5 大质疑及回应策略。" } },
    ],
  },

  "q-methodology": {
    methodSlug: "q-methodology",
    accent: "indigo",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phương pháp Luận Q (Q-Methodology) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Q-Methodology (Concourse, Q-Sort & Factor Archetypes) in the AI Era",
      zh: "旗舰专项升级：AI 时代的 Q 方法论 (Q-Methodology) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Q-Method & Sinh Code R `qmethod` · Kiểm toán Concourse, P-Set & Factor · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Q-Method Router & `qmethod` Code · Concourse & Factor Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：Q 方法选型与 `qmethod` 代码 · 语料库与因子审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "q-methodology", label: "Q-Methodology ↗" },
      { slug: "q-sorting-content-validity", label: "Q-Sorting ↗" },
      { slug: "factor-rotation", label: "Factor Rotation ↗" },
      { slug: "pragmatism", label: "Qualiquantology ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Thiết kế Q-Sort & Sinh Mã R", en: "1. Q-Sort Router & R Code", zh: "1. Q 分类设计与 R 代码" },
      auditor: { vi: "2. Kiểm toán Q-Set, P-Set & Factor Array", en: "2. Q-Set & Factor Auditor", zh: "2. Q 集与因子阵列审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Phân lập các hệ quan điểm chủ quan (viewpoints) của giảng viên đại học về chính sách đánh giá sinh viên bằng AI tạo sinh",
      en: "Uncovering shared subjective viewpoints among university faculty regarding generative-AI student assessment policies",
      zh: "高校教师对生成式 AI 学生评价政策的主观视角分型研究 (Q 方法论)",
    },
    auditReportPrefix: "q-methodology-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phương pháp Q Chuẩn Watts & Stenner (2012) (Q1)",
      en: "Q1 Q-Methodology Rigor Audit (Watts & Stenner, 2012)",
      zh: "Q1 Q 方法论严谨性审计报告 (Watts & Stenner, 2012)",
    },
    routerScenarios: [
      {
        id: "watts-stenner-q",
        label: { vi: "Classical Forced-Choice Q-Methodology (Watts & Stenner, 2012 — R `qmethod` / KADE)", en: "Forced-Choice Q-Methodology (R `qmethod` / KADE)", zh: "经典强制正态 Q 分类法 (R `qmethod` / KADE)" },
        summary: {
          vi: "Xây dựng Concourse đa chiều -> Rút gọn Q-Set cân bằng (36–50 phát biểu) -> P-Set chiến lược (25–45 người) xếp thẻ phân phối chuẩn ngược -> Phỏng vấn hậu xếp thẻ (Post-Sort Interviews).",
          en: "Comprehensive Concourse -> Balanced Q-Set (36-50 statements) -> Strategic P-Set (25-45 participants) sorting on quasi-normal grid + Post-Sort Interviews.",
          zh: "构建多元观点语料库 -> 提炼平衡 Q 集（36-50 条）-> 目的性 P 集（25-45 人）强制正态排序 -> 排序后深度访谈。",
        },
        recommendedEstimator: {
          vi: "R `qmethod` / KADE (PCA hoặc Centroid Factor Extraction + Varimax/Judgmental Rotation) + Humphrey's Rule + Crib Sheet Interpretation",
          en: "R `qmethod` / KADE (PCA or Centroid + Varimax Rotation) + Distinguishing/Consensus Statements + Crib Sheet",
          zh: "R `qmethod` / KADE（主成分/质心因子提取 + Varimax 旋转）+ 区分性/共识性陈述 + Crib Sheet 阐释",
        },
        robustnessPair: {
          vi: "Bắt buộc kèm Phỏng vấn Giải thích Hậu Xếp thẻ (đặc biệt các thẻ ở hai cực +4/-4) và đảm bảo mỗi yếu tố có >= 2–3 Q-sorts tải thuần (confounded-free)",
          en: "Mandatory post-sort interviews on extreme (+4/-4) cards + >= 2-3 significantly loading pure Q-sorts per factor",
          zh: "必配极端位置（+4/-4）排序后访谈解释 + 每个因子至少 2-3 个显著纯载荷 Q 分类",
        },
        rationale: {
          vi: "Q-Methodology đảo ngược ma trận (nhân tố hóa CON NGƯỜI thay vì BIẾN SỐ) nên KHÔNG cần cỡ mẫu P-set hàng trăm người — sức mạnh nằm ở độ phủ toàn diện của Q-Set và sự đa dạng quan điểm của P-Set.",
          en: "Q-Methodology transposes factor analysis (factoring PERSONS rather than VARIABLES), so statistical power rests on Q-set balance and strategic P-set diversity, not huge N.",
          zh: "Q 方法论将因子分析转置（对“人”而非“变量”做因子分析），其严谨性取决于 Q 集平衡覆盖与 P 集观点多样性，而非追求大样本。",
        },
        pitfallWarning: {
          vi: "Bỏ qua phỏng vấn hậu xếp thẻ (chỉ dựa vào con số Z-score để đoán ý nghĩa yếu tố) hoặc viết phát biểu Q-set hai vế khó phân loại.",
          en: "Skipping post-sort qualitative interviews (guessing factor meaning from Z-scores alone) or using double-barreled Q-statements.",
          zh: "省略排序后访谈仅凭 Z 分数臆测因子含义，或使用含双重意思的 Q 集陈述。",
        },
        glossaryLinks: [
          { slug: "q-methodology", label: "Q-Methodology ↗" },
          { slug: "factor-rotation", label: "Factor Rotation ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (qmethod Complete Pipeline)",
            code: `# Q1 Q-Methodology Pipeline (Zabala, 2014 — qmethod; Watts & Stenner, 2012)
library(qmethod)

# Rows = Q-statements (36-50), Columns = Participants (P-set: 25-45)
res_q <- qmethod(q_sorts_df, nfactors = 3, extraction = "PCA",
                 rotation = "varimax", forced = TRUE)

summary(res_q)
# Inspect Factor Arrays (idealized Q-sort per viewpoint), Distinguishing & Consensus statements
print(res_q$zsc_n)
print(res_q$qdc)
plot(res_q)`,
          },
        ],
      },
      {
        id: "ai-concourse-q",
        label: { vi: "Hybrid AI-Broadened Concourse + Human Q-Sort (Modern Policy Q)", en: "Hybrid Concourse Expansion + Human Q-Sort", zh: "AI 辅助多元语料库拓展 + 真实人类 Q 分类" },
        summary: {
          vi: "Kết hợp phỏng vấn sơ bộ, báo chí/diễn đàn và LLM để quét đủ mọi góc nhìn tranh cãi cho Concourse, rồi hiệu chuẩn thủ công thành Q-set 40 thẻ cho người thật xếp.",
          en: "Combines stakeholder interviews, public discourse, and AI gap-auditing to ensure a balanced concourse before human Q-sorting.",
          zh: "融合访谈、媒体舆论与 AI 盲点审查确保观点语料库无遗漏，经人工平衡筛选后交由真实受访者完成 Q 分类。",
        },
        recommendedEstimator: {
          vi: "Fisher Balanced-Block Design (Structured Q-Set) + Online Q-Sort (`EQ Web Sort` / `QMethod Software`) + Crib Sheet Analysis",
          en: "Fisher Balanced-Block Q-Set + Online Q-Sort Platform + Watts & Stenner Crib Sheet Interpretation",
          zh: "Fisher 平衡区组结构化 Q 集 + 在线 Q 分类平台 + Watts & Stenner 速查表深度阐释",
        },
        robustnessPair: {
          vi: "Kiểm định cân bằng cảm xúc/chiều hướng của Q-set (không thiên lệch quá nhiều câu tích cực hoặc tiêu cực) + Pilot Sort thử với 4–5 người",
          en: "Audit Q-set valence balance (positive/negative/neutral) + 4-5 person cognitive pilot sort",
          zh: "核查 Q 集正负向陈述平衡度 + 4-5 人预测试分类校准",
        },
        rationale: {
          vi: "Chất lượng nghiên cứu Q phụ thuộc sống còn vào độ cân bằng của Q-set: nếu thiếu quan điểm thiểu số trong bộ thẻ, người tham gia không thể bày tỏ lập trường thật của họ.",
          en: "Q-methodology succeeds or fails on Q-set balance: if minority viewpoints are missing from the cards, participants cannot express them.",
          zh: "Q 方法论成败系于 Q 集平衡度：若卡片遗漏少数派立场，受访者将无法表达真实观点。",
        },
        pitfallWarning: {
          vi: "Khái quát hóa tỷ lệ % người thuộc mỗi yếu tố trong P-set ra toàn dân số (SAI! Q-Methodology khám phá *các kiểu quan điểm tồn tại*, không đo *tỷ lệ phổ biến trong dân số*).",
          en: "Claiming that P-set factor percentages represent population prevalence (WRONG! Q identifies *what viewpoints exist*, not *how many people hold them*).",
          zh: "将 P 集各因子人数占比外推为总体流行率（错误！Q 方法论识别“存在哪些观点”，而非“总体占比多少”）。",
        },
        glossaryLinks: [
          { slug: "q-methodology", label: "Q-Methodology ↗" },
          { slug: "q-sorting-content-validity", label: "Q-Sorting ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Watts & Stenner Crib Sheet Matrix",
            code: `# WATTS & STENNER (2012) FACTOR CRIB SHEET: [TOPIC]
For Each Retained Factor (Viewpoint):
1. Highest-ranked statements (+4, +3) -> Core anchors of this perspective
2. Statements ranked HIGHER in this factor than in ANY other factor -> Unique priorities
3. Statements ranked LOWER in this factor than in ANY other factor -> Unique rejections
4. Lowest-ranked statements (-4, -3) -> Core oppositions
5. Anchor EVERY claim with post-sort interview quotes from pure-loading participants.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "qset_n",
        kind: "number",
        label: { vi: "Số lượng Phát biểu trong Bộ thẻ Q-Set (Statements)", en: "Number of Statements in Q-Set", zh: "Q 集陈述卡片数量" },
        min: 15,
        max: 80,
        step: 2,
        defaultValue: 42,
        benchmarkLabel: "36–60 statements (ideal 40–48)",
        evaluate: (v) =>
          v >= 36 && v <= 60
            ? { status: "pass", note: { vi: "Quy mô Q-set lý tưởng chuẩn Watts & Stenner (2012): đủ bao phủ đa chiều mà không làm kiệt sức người xếp thẻ.", en: "Ideal Q-set size (36-60): rich concourse coverage without exhausting sorters.", zh: "Q 集规模非常理想（36-60 条），兼顾观点覆盖度与作答体验。" } }
            : v < 36
              ? { status: "warn", note: { vi: "Q-set hơi nhỏ (< 36): kiểm tra xem có bỏ sót góc nhìn thiểu số nào của Concourse không.", en: "Small Q-set (< 36): double-check that no minority concourse viewpoints were omitted.", zh: "Q 集偏小（< 36）：请复核是否遗漏重要少数派视角。" } }
              : { status: "warn", note: { vi: "Q-set khá lớn (> 60): tăng nguy cơ mệt mỏi khi xếp thẻ trực tuyến — nên tinh giản xuống ~45–50 thẻ.", en: "Large Q-set (> 60): high sorting fatigue risk; consider trimming to ~45-50 items.", zh: "Q 集偏大（> 60）：易引发分类疲劳，建议精简至 45-50 条。" } },
      },
      {
        id: "pset_n",
        kind: "number",
        label: { vi: "Số lượng Người tham gia Xếp thẻ Chiến lược (P-Set n)", en: "Strategic Participant Sample Size (P-Set)", zh: "目的性受访者人数 (P-Set)" },
        min: 10,
        max: 100,
        step: 2,
        defaultValue: 34,
        benchmarkLabel: "25–50 diverse participants (P < Q)",
        evaluate: (v) =>
          v >= 25 && v <= 60
            ? { status: "pass", note: { vi: "Quy mô P-set nằm trong khoảng khuyến nghị: ưu tiên đa dạng quan điểm tối đa hơn là tăng số lượng đại trà.", en: "Recommended P-set window (25-60) prioritizing strategic viewpoint diversity.", zh: "P 集规模处于推荐区间（25-60 人），重在观点广谱代表性。" } }
            : v < 25
              ? { status: "warn", note: { vi: "P-set nhỏ (< 25): đảm bảo mỗi yếu tố vẫn có tối thiểu 2–3 người tải thuần có ý nghĩa thống kê.", en: "Small P-set (< 25): verify each retained factor has >= 2-3 pure significantly loading sorts.", zh: "P 集偏小（< 25）：须确保每个保留因子至少有 2-3 个显著纯载荷样本。" } }
              : { status: "warn", note: { vi: "P-set lớn (> 60): lưu ý nguyên tắc 'less is more' của Watts & Stenner — quá đông dễ làm loãng chiều sâu phỏng vấn hậu xếp thẻ.", en: "Large P-set (> 60): guard against sacrificing post-sort interview depth.", zh: "P 集较大（> 60）：切勿因此压缩排序后访谈阐释深度。" } },
      },
      {
        id: "post_sort_int",
        kind: "boolean",
        label: { vi: "Đã thực hiện Phỏng vấn Hậu Xếp thẻ (Post-Sort Interviews) & Phân tích Crib Sheet", en: "Post-Sort Qualitative Interviews & Crib Sheet Analysis Conducted", zh: "已完成排序后深度访谈与 Crib Sheet 全阵阐释" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Watts & Stenner)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: diễn giải hệ quan điểm bám sát đúng lời giải thích của người trong cuộc.", en: "Meets Q1 rigor: factor narratives are anchored directly in participant reasoning.", zh: "符合 Q1 标准：因子叙事紧扣受访者亲口阐述的排序逻辑。" } }
            : { status: "fail", note: { vi: "Thiếu phỏng vấn hậu xếp thẻ: làm mất đi bản chất định tính–định lượng (qualiquantology) cốt lõi của Q-Methodology!", en: "Missing post-sort interviews undermines Q's core qualiquantological validity.", zh: "缺少排序后访谈将严重削弱 Q 方法论的核心定性定量融合效度！" } },
      },
      {
        id: "var_explained",
        kind: "number",
        label: { vi: "Tổng Phương sai Giải thích bởi các Yếu tố Giữ lại (%)", en: "Total Study Variance Explained (%)", zh: "保留因子累计解释方差 (%)" },
        min: 20,
        max: 85,
        step: 2,
        defaultValue: 54,
        benchmarkLabel: ">= 35–40% (Watts & Stenner)",
        evaluate: (v) =>
          v >= 40
            ? { status: "pass", note: { vi: "Mức giải thích phương sai vững chắc (>= 40%) theo chuẩn Kline / Watts & Stenner.", en: "Solid study variance explained (>= 40%) per Watts & Stenner (2012).", zh: "累计解释方差扎实（>= 40%），达到 Watts & Stenner 标准。" } }
            : v >= 35
              ? { status: "warn", note: { vi: "Mức tối thiểu chấp nhận được (35–39%): kiểm tra lại số yếu tố giữ lại và tỷ lệ người tham gia không tải vào yếu tố nào.", en: "Minimum acceptable (35-39%): review factor retention and non-loading sorts.", zh: "处于最低可接受区间（35-39%）：请复查因子数与未载荷样本比例。" } }
              : { status: "fail", note: { vi: "Phương sai giải thích quá thấp (< 35%): xem lại độ rõ ràng của Q-set hoặc cấu trúc trích xuất yếu tố!", en: "Low variance explained (< 35%): revisit Q-set clarity and factor extraction.", zh: "解释方差过低（< 35%）：请重新核查 Q 集清晰度与因子提取方案！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI \"xếp thẻ Q-Sort\" thay cho người tham gia thực", en: "No Substituting LLM Personas for Human Q-Sorters", zh: "严禁用 AI 虚拟人格替代人类完成正式 Q 分类" }, detail: { vi: "Q-Methodology nghiên cứu chủ thể tính thực của con người (operant subjectivity); xếp thẻ ảo không thể thay thế P-set thật.", en: "Q-Methodology studies real human operant subjectivity; AI-sorted cards cannot replace a human P-set.", zh: "Q 方法论旨在探究真实人类操作性主观视角，AI 排序绝不可替代真实受访者。" } },
      { zone: "red", title: { vi: "Cấm khái quát hóa tỷ lệ % người thuộc mỗi yếu tố ra toàn dân số", en: "No Extrapolating P-Set Factor Percentages to Population Prevalence", zh: "严禁将 P 集因子占比外推为总体比例" }, detail: { vi: "P-set là mẫu mục đích phi xác suất; kết quả Q chỉ khẳng định sự tồn tại của các hệ quan điểm, không đo thị phần quan điểm.", en: "Because P-sets are purposive, never claim '40% of faculty hold Viewpoint 1' for the broader population.", zh: "P 集属目的性非概率抽样，绝不可宣称总体中有百分之多少持某种观点。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua các phát biểu đồng thuận (Consensus) và phát biểu trung tính (0) khi diễn giải", en: "No Cherry-Picking Only +4/-4 Statements While Ignoring Full Array", zh: "严禁仅挑极端项而忽略完整因子阵列与共识陈述" }, detail: { vi: "Crib Sheet của Watts & Stenner đòi hỏi đọc toàn bộ bức tranh cấu hình (holistic gestalt), bao gồm cả điểm chung giữa mọi nhóm.", en: "Holistic Q interpretation requires reading the full factor array including consensus statements and relative rankings.", zh: "完整 Q 阐释必须通览全阵，包括各群体间的共识陈述与相对排序差异。" } },
      { zone: "yellow", title: { vi: "Dùng AI rà soát điểm mù & cân bằng chiều hướng khi tinh lọc Q-Set", en: "AI Concourse Gap & Balance Auditing", zh: "借助 AI 审查 Q 集盲点与正负向平衡" }, detail: { vi: "Đưa bản nháp 80 phát biểu Concourse cho AI kiểm tra câu trùng lặp, câu hai vế và góc nhìn còn thiếu, tác giả duyệt cuối cùng.", en: "Audit draft concourse statements for duplicates, double-barreled wording, and missing perspectives before human piloting.", zh: "用 AI 排查语料库重复句、双重提问与遗漏视角，由作者终审定稿。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ xây dựng bảng Crib Sheet từ Z-scores của R `qmethod`", en: "Automated Crib Sheet Table Assembly", zh: "基于 R `qmethod` Z 分数自动生成 Crib Sheet" }, detail: { vi: "AI giúp sắp xếp nhanh 4 nhóm câu của Crib Sheet từ output R, nhưng việc đặt tên và kể câu chuyện quan điểm phải do tác giả gắn với quote hậu xếp thẻ.", en: "Automate Crib Sheet sorting from R outputs while anchoring every narrative interpretation in human post-sort quotes.", zh: "自动整理 4 类速查表条目，再由作者结合排序后访谈原话撰写观点叙事。" } },
      { zone: "yellow", title: { vi: "So sánh PCA + Varimax vs. Centroid + Judgmental Rotation", en: "Extraction & Rotation Sensitivity Comparison", zh: "因子提取与旋转方案敏感性对比" }, detail: { vi: "Kiểm tra tính ổn định của các hệ quan điểm cốt lõi khi đổi phương pháp trích xuất/xoay trong `qmethod`.", en: "Verify that core viewpoints remain stable across PCA/Varimax and Centroid solutions.", zh: "核验核心观点结构在主成分与质心旋转方案下保持稳健。" } },
      { zone: "green", title: { vi: "Sinh mã R `qmethod` hoàn chỉnh & xuất Factor Arrays", en: "Reproducible R `qmethod` Pipelines", zh: "规范 R `qmethod` 完整分析脚本" }, detail: { vi: "Tự động hóa phân tích Q, xuất bảng Distinguishing/Consensus statements và biểu đồ Z-score.", en: "Automate Q-factor extraction, distinguishing/consensus tables, and Z-score dot plots.", zh: "一键生成 Q 因子提取、区分/共识表与 Z 分数点图脚本。" } },
      { zone: "green", title: { vi: "Tạo lưới Q-Sort phân phối chuẩn ngược (Grid Template)", en: "Quasi-Normal Q-Sort Grid Design", zh: "准正态 Q 分类网格模板设计" }, detail: { vi: "Tính nhanh số ô mỗi cột (-4 đến +4) khớp chính xác tổng số thẻ Q-set.", en: "Calculate symmetric quasi-normal grid column counts matching your exact Q-set size.", zh: "精准计算匹配 Q 集总数的对称准正态分布网格列容量。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo Q-Methodology (Watts & Stenner, 2012)", en: "Watts & Stenner (2012) Reporting Checklist", zh: "Watts & Stenner (2012) 报告规范自查" }, detail: { vi: "Rà soát đủ quy trình concourse, Q-set đầy đủ ở phụ lục, ngưỡng tải nhân tố, phương sai và trích dẫn hậu xếp thẻ.", en: "Verify complete reporting of concourse sources, full Q-set appendix, factor loadings, variance, and post-sort quotes.", zh: "核验语料来源、附录完整 Q 集、因子载荷、方差与排序后原话。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Q-Methodology này được thực hiện hoàn toàn với P-set con người và phỏng vấn hậu xếp thẻ, phân tích bằng gói R `qmethod` theo chuẩn Watts & Stenner (2012). AI chỉ hỗ trợ kiểm tra lỗi câu hai vế khi tinh lọc Q-set và sinh mã R xuất bảng Factor Arrays / Crib Sheet.",
      en: "This Q-Methodology study collected all Q-sorts and post-sort interviews from human participants and analyzed them via R `qmethod` following Watts & Stenner (2012). AI tools were restricted to pre-pilot Q-set wording checks and R scripting for factor arrays.",
      zh: "本 Q 方法论研究全部 Q 分类与排序后访谈均由真实人类受访者完成，并在 R `qmethod` 中遵循 Watts & Stenner (2012) 规范分析。AI 仅用于预测试前的陈述语义检查与 R 因子阵列脚本编写。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Xây dựng Concourse Đa chiều & Rút gọn Q-Set Cân bằng", en: "Concourse & Balanced Q-Set Design", zh: "多元语料库与平衡 Q 集构建" }, goal: { vi: "Tạo bộ 40–48 phát biểu phủ đủ mọi thái cực không lỗi câu hai vế", en: "Curate 40-48 balanced, single-idea Q-statements", zh: "提炼 40-48 条立场平衡且无歧义的 Q 陈述" }, prompt: { vi: "Cho nghiên cứu Q-Methodology về [TOPIC], hãy thiết kế cấu trúc Fisher Balanced-Block (4 chiều x 2 thái cực) để tạo bộ 40 phát biểu Q-Set mẫu ngắn gọn, sắc nét, tuyệt đối không chứa câu hai vế (double-barreled) và phủ đủ cả quan điểm thiểu số.", en: "For a Q-Methodology study on [TOPIC], build a Fisher Balanced-Block structure (4 themes x 2 valences) drafting 40 crisp, single-idea Q-statements covering mainstream and minority stances.", zh: "请为 [TOPIC] Q 方法论研究按 Fisher 平衡区组（4 维度 x 2 极性）起草 40 条简明、无双重提问且涵盖少数派立场的 Q 集陈述。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Thiết kế Lưới Q-Sort (-4 đến +4) & Kịch bản Phỏng vấn Hậu Xếp thẻ", en: "Q-Sort Grid & Post-Sort Interview Guide", zh: "Q 分类网格与排序后访谈提纲" }, goal: { vi: "Tạo lưới phân phối chuẩn ngược và bộ câu hỏi khai thác lý do xếp thẻ", en: "Design symmetric Q-grid and post-sort reasoning probes", zh: "设计对称准正态网格与极端项追问提纲" }, prompt: { vi: "Thiết kế cho đề tài [TOPIC]: (1) Lưới phân phối chuẩn ngược (-4 đến +4) khớp chính xác 40 thẻ Q-set; (2) Hướng dẫn xếp thẻ 2 bước rõ ràng cho đáp viên; (3) 6 câu hỏi phỏng vấn hậu xếp thẻ khai thác sâu lý do đặt thẻ ở cực +4/-4 và những thẻ gây phân vân nhất.", en: "Create for [TOPIC]: (1) a symmetric quasi-normal grid (-4 to +4) summing to exactly 40 cards; (2) clear 2-step sorting instructions; (3) 6 post-sort interview questions probing +4/-4 extremes.", zh: "请为 [TOPIC] 设计：(1) 总容量恰好 40 张的对称准正态网格（-4 至 +4）；(2) 清晰两步排序指引；(3) 6 道聚焦 +4/-4 极端位置的排序后访谈题。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Chiến lược Chọn Mẫu Chiến lược P-Set (30–40 Người)", en: "Strategic P-Set Diversity Matrix", zh: "目的性 P 集多样性抽样矩阵" }, goal: { vi: "Tối đa hóa sự đa dạng quan điểm thay vì lấy mẫu đồng nhất", en: "Maximize viewpoint breadth across stakeholder roles", zh: "最大化不同利益相关方视角广谱性" }, prompt: { vi: "Thiết kế ma trận chọn mẫu P-Set gồm 36 người tham gia cho đề tài [TOPIC], phân bổ có chủ đích theo vai trò, thâm niên và mức độ ủng hộ/hoài nghi để đảm bảo không bỏ sót bất kỳ hệ quan điểm nào.", en: "Design a 36-participant strategic P-Set matrix for [TOPIC] stratified by role, tenure, and expected stance to capture the full spectrum of viewpoints.", zh: "请为 [TOPIC] 设计 36 人的目的性 P 集抽样矩阵，按角色、资历与立场分层以确保观点光谱完整。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Sinh Mã R `qmethod` Đầy đủ (Factor Arrays & Distinguishing)", en: "Complete R `qmethod` Analysis Script", zh: "完整 R `qmethod` 因子分析脚本" }, goal: { vi: "Chạy trích xuất, kiểm tra tiêu chí giữ yếu tố và xuất bảng Z-scores", en: "Extract factors, apply Humphrey's rule, and export factor arrays", zh: "执行因子提取、Humphrey 准则检验并输出因子阵列" }, prompt: { vi: "Viết script R hoàn chỉnh sử dụng gói `qmethod` cho đề tài [TOPIC] để: (1) So sánh giải pháp 2, 3 và 4 yếu tố (eigenvalue, variance explained, số người tải thuần); (2) Xuất bảng Factor Arrays, Distinguishing Statements (p < 0.01) và Consensus Statements.", en: "Write a complete R `qmethod` script for [TOPIC] comparing 2-, 3-, and 4-factor solutions (eigenvalues, variance, pure loaders) and exporting Factor Arrays, Distinguishing, and Consensus tables.", zh: "请为 [TOPIC] 编写完整 R `qmethod` 脚本，对比 2/3/4 因子解并导出因子阵列、区分性陈述与共识陈述表。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Diễn giải Toàn diện bằng Crib Sheet (Watts & Stenner, 2012)", en: "Watts & Stenner Crib Sheet Interpretation", zh: "Watts & Stenner 速查表整体阐释" }, goal: { vi: "Chuyển hóa Factor Arrays + Quote thành câu chuyện hệ quan điểm sống động", en: "Weave full factor arrays and post-sort quotes into crisp viewpoint profiles", zh: "将因子阵列与访谈原话编织成深刻观点画像" }, prompt: { vi: "Hướng dẫn cách viết phần mô tả từng hệ quan điểm (Factor Narrative) chuẩn Q1 cho đề tài [TOPIC] bằng phương pháp Crib Sheet: đặt tên hình tượng, lồng ghép chỉ số `(St. #12: +4)` ngay trong mạch văn và neo chặt trích dẫn phỏng vấn hậu xếp thẻ.", en: "Show how to write Q1 Factor Narratives for [TOPIC] using the Crib Sheet method: evocative viewpoint titles, inline `(St. #12: +4)` anchors, and post-sort interview quotes.", zh: "请示范如何用 Crib Sheet 方法为 [TOPIC] 撰写 Q1 级因子观点叙事：含精准命名、文中嵌入 `(St. #12: +4)` 锚点及排序后访谈原话。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn Operant Subjectivity / Policy Sciences", en: "Reviewer-2 Q-Methodology Audit", zh: "顶刊审稿人 2 号 Q 方法论质询" }, goal: { vi: "Phòng thủ trước 5 hiểu lầm & chỉ trích phổ biến nhất về Q-Methodology", en: "Pre-empt the top 5 Q-methodology reviewer critiques", zh: "提前应对关于小样本、Q 集偏误与外推的 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 thẩm định bài Q-Methodology về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (cỡ mẫu P-set nhỏ không đại diện, thiên lệch chọn Q-set, chọn số yếu tố chủ quan, diễn giải thiếu phỏng vấn hậu xếp thẻ, lỗi khái quát % dân số) và cách trả lời thuyết phục.", en: "Act as Reviewer 2 auditing a Q-Methodology manuscript on [TOPIC]. Raise 5 sharp critiques (small P-set, Q-set bias, factor retention, missing post-sort quotes, prevalence overclaiming) with strong rebuttals.", zh: "请扮演 2 号审稿人评审 [TOPIC] Q 方法论稿件，针对 P 集偏小、Q 集偏误、因子数选择、缺排序后引文与总体比例误推提出 5 大质疑及回应策略。" } },
    ],
  },
};
