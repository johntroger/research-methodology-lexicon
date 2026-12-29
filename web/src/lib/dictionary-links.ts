/**
 * Centralized, verified mapping between concepts used in:
 *  - Research Methods Hub (/phuong-phap-nghien-cuu & 26 method pages)
 *  - Marketing Research Lab (/marketing-lab)
 *  - AI in Scientific Research (/ai-nghien-cuu)
 * and their canonical Dictionary entries (/tra-cuu-tu-dien/<slug>).
 *
 * Every slug listed here MUST exist in `web/public/data/lexicon_index.json`.
 */

export interface DictionaryLinkItem {
  slug: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
}

/** Primary & related dictionary terms for each of the 26 research methods */
export const METHOD_DICTIONARY_LINKS: Record<string, DictionaryLinkItem[]> = {
  "survey-research": [
    { slug: "total-survey-error-tse", labelVi: "Total Survey Error (TSE)", labelEn: "Total Survey Error (TSE)", labelZh: "总调查误差 (TSE)" },
    { slug: "silicon-sampling-synthetic-respondents", labelVi: "Silicon Sampling (LLM Pre-test)", labelEn: "Silicon Sampling (LLM Pre-test)", labelZh: "硅基抽样 (Silicon Sampling)" },
    { slug: "attention-check-instructed-response-item", labelVi: "Attention Check (IRI)", labelEn: "Attention Check (IRI)", labelZh: "注意力检验题 (IRI)" },
    { slug: "back-translation-cross-cultural-adaptation", labelVi: "Back-Translation", labelEn: "Back-Translation", labelZh: "回译与跨文化调适" },
    { slug: "common-method-bias", labelVi: "Common Method Bias (CMB)", labelEn: "Common Method Bias (CMB)", labelZh: "共同方法偏差 (CMB)" },
    { slug: "acquiescence-bias-straightlining", labelVi: "Straightlining", labelEn: "Straightlining", labelZh: "直线敷衍作答" },
    { slug: "non-response-bias", labelVi: "Non-Response Bias", labelEn: "Non-Response Bias", labelZh: "无回应偏差" },
  ],
  "cb-sem-pls-sem": [
    { slug: "partial-least-squares-sem-pls-sem", labelVi: "PLS-SEM", labelEn: "PLS-SEM", labelZh: "PLS-SEM" },
    { slug: "covariance-based-sem-cb-sem", labelVi: "CB-SEM", labelEn: "CB-SEM", labelZh: "CB-SEM" },
    { slug: "discriminant-validity-htmt", labelVi: "HTMT", labelEn: "HTMT Ratio", labelZh: "HTMT 判别效度" },
    { slug: "pls-predict", labelVi: "PLSpredict", labelEn: "PLSpredict", labelZh: "PLSpredict 预测检验" },
    { slug: "cvpat", labelVi: "CVPAT", labelEn: "CVPAT", labelZh: "CVPAT 模型预测比较" },
    { slug: "gaussian-copula", labelVi: "Gaussian Copula", labelEn: "Gaussian Copula", labelZh: "高斯 Copula 内生性" },
    { slug: "micom-measurement-invariance-composite-models", labelVi: "MICOM", labelEn: "MICOM Invariance", labelZh: "MICOM 测量不变性" },
    { slug: "confirmatory-tetrad-analysis-cta-pls", labelVi: "CTA-PLS", labelEn: "CTA-PLS", labelZh: "CTA-PLS 确认性四元组" },
    { slug: "fimix-pls", labelVi: "FIMIX-PLS", labelEn: "FIMIX-PLS", labelZh: "FIMIX-PLS 异质性" },
  ],
  "multivariate-multilevel-regression": [
    { slug: "hierarchical-linear-modeling-hlm", labelVi: "Multilevel HLM", labelEn: "Hierarchical Linear Modeling (HLM)", labelZh: "多层次线性模型 (HLM)" },
    { slug: "intraclass-correlation-coefficient-iccrel", labelVi: "ICC", labelEn: "Intraclass Correlation (ICC)", labelZh: "组内相关系数 (ICC)" },
    { slug: "design-effect-deff", labelVi: "Design Effect (DEFF)", labelEn: "Design Effect (DEFF)", labelZh: "设计效应 (DEFF)" },
    { slug: "grand-mean-centering-vs-group-mean-centering", labelVi: "Group vs. Grand Centering", labelEn: "Group vs. Grand Centering", labelZh: "组均值与总均值中心化" },
    { slug: "cross-level-interaction", labelVi: "Cross-Level Interaction", labelEn: "Cross-Level Interaction", labelZh: "跨层交互效应" },
    { slug: "cluster-robust-standard-errors", labelVi: "Cluster-Robust SE", labelEn: "Cluster-Robust SEs", labelZh: "聚类稳健标准误" },
    { slug: "average-marginal-effects-ame", labelVi: "Average Marginal Effects (AME)", labelEn: "Average Marginal Effects (AME)", labelZh: "平均边际效应 (AME)" },
    { slug: "bad-controls-causal-inference", labelVi: "Bad Controls", labelEn: "Bad Controls (DAG)", labelZh: "坏控制变量 (Bad Controls)" },
  ],
  "scale-development-psychometrics": [
    { slug: "quy-trinh-8-buoc-phat-trien-thang-do-cua-devellis", labelVi: "Quy trình DeVellis 8 bước", labelEn: "DeVellis 8-Step Scale Process", labelZh: "DeVellis 8 步量表开发" },
    { slug: "jingle-jangle-fallacies", labelVi: "Jingle-Jangle Fallacies", labelEn: "Jingle-Jangle Fallacies", labelZh: "构念混淆谬误 (Jingle-Jangle)" },
    { slug: "q-sorting-content-validity", labelVi: "Substantive Validity (p_sa / c_sv)", labelEn: "Content Validation (p_sa / c_sv)", labelZh: "内容效度定量检验 (p_sa/c_sv)" },
    { slug: "content-validity-index-cvi", labelVi: "I-CVI / S-CVI", labelEn: "Content Validity Index (CVI)", labelZh: "内容效度指数 (CVI)" },
    { slug: "parallel-analysis-benchmark-horn", labelVi: "Parallel Analysis (Horn)", labelEn: "Horn's Parallel Analysis", labelZh: "平行分析 (Parallel Analysis)" },
    { slug: "mcdonalds-omega-vs-alpha", labelVi: "McDonald's ω vs. α", labelEn: "McDonald's ω vs. α", labelZh: "McDonald's ω 与 α" },
    { slug: "measurement-invariance", labelVi: "Measurement Invariance", labelEn: "Measurement Invariance", labelZh: "跨群组测量不变性" },
    { slug: "item-response-theory-irt", labelVi: "Item Response Theory (IRT)", labelEn: "Item Response Theory (IRT)", labelZh: "项目反应理论 (IRT)" },
    { slug: "graded-response-model-grm", labelVi: "Graded Response Model (GRM)", labelEn: "Graded Response Model (GRM)", labelZh: "等级反应模型 (GRM)" },
  ],
  "panel-time-series": [
    { slug: "dynamic-panel-data", labelVi: "Dynamic Panel Data", labelEn: "Dynamic Panel Data", labelZh: "动态面板数据" },
    { slug: "fixed-effects-estimator-within-estimator", labelVi: "Fixed Effects (FE)", labelEn: "Fixed Effects Estimator", labelZh: "固定效应估计量 (FE)" },
    { slug: "hausman-specification-test", labelVi: "Hausman Test", labelEn: "Hausman Test (FE vs. RE)", labelZh: "Hausman 检验 (FE vs RE)" },
    { slug: "nickell-bias-dynamic-panel", labelVi: "Nickell Bias", labelEn: "Nickell Bias (Dynamic FE)", labelZh: "Nickell 动态面板偏误" },
    { slug: "blundell-bond-system-gmm", labelVi: "System GMM", labelEn: "Blundell-Bond System GMM", labelZh: "系统 GMM (System GMM)" },
    { slug: "hansen-j-test", labelVi: "Hansen J Test", labelEn: "Hansen J Overidentification", labelZh: "Hansen J 过度识别检验" },
    { slug: "pesaran-cross-sectional-dependence-test-cd-test", labelVi: "Pesaran CD Test", labelEn: "Pesaran CD Test", labelZh: "Pesaran 截面相关检验" },
    { slug: "driscoll-kraay-standard-errors", labelVi: "Driscoll-Kraay SE", labelEn: "Driscoll-Kraay SEs", labelZh: "Driscoll-Kraay 稳健标准误" },
    { slug: "autoregressive-distributed-lag-ardl", labelVi: "ARDL Bounds Test", labelEn: "ARDL Bounds Testing", labelZh: "ARDL 边限协整检验" },
    { slug: "rolling-expanding-window-validation", labelVi: "Rolling / Expanding Window", labelEn: "Rolling/Expanding Window CV", labelZh: "滚动/扩展窗口时序验证" },
  ],
  "randomized-controlled-trials": [
    { slug: "randomized-controlled-trial", labelVi: "Randomized Controlled Trial (RCT)", labelEn: "Randomized Controlled Trial (RCT)", labelZh: "随机对照实验 (RCT)" },
    { slug: "cuped-variance-reduction-lin-estimator", labelVi: "CUPED & Lin (2013) ATE", labelEn: "CUPED & Lin (2013) ATE", labelZh: "CUPED 与 Lin (2013) 方差缩减" },
    { slug: "experimenter-demand-effects", labelVi: "Experimenter Demand (EDE)", labelEn: "Experimenter Demand Effects", labelZh: "实验者需求效应 (EDE)" },
    { slug: "manipulation-check-measure", labelVi: "Manipulation Check", labelEn: "Manipulation Check", labelZh: "操纵检验" },
    { slug: "intention-to-treat-analysis", labelVi: "ITT vs. LATE", labelEn: "Intention-to-Treat (ITT)", labelZh: "意向性治疗分析 (ITT)" },
    { slug: "stable-unit-treatment-value-sutva", labelVi: "SUTVA", labelEn: "SUTVA Assumption", labelZh: "SUTVA 稳定性假设" },
    { slug: "attrition-bias", labelVi: "Differential Attrition", labelEn: "Attrition Bias", labelZh: "差异化样本流失" },
    { slug: "preregistration", labelVi: "Preregistration (OSF)", labelEn: "Preregistration", labelZh: "研究预注册" },
    { slug: "causal-forest", labelVi: "Causal Forest (CATE)", labelEn: "Causal Forest (CATE)", labelZh: "因果森林 (Causal Forest)" },
  ],
  "difference-in-differences": [
    { slug: "difference-in-differences", labelVi: "Difference-in-Differences (DID)", labelEn: "Difference-in-Differences (DID)", labelZh: "双重差分法 (DID)" },
    { slug: "callaway-santanna-staggered-did", labelVi: "Staggered DID (Callaway & Sant'Anna)", labelEn: "Callaway & Sant'Anna DID", labelZh: "交错 DID (Callaway-Sant'Anna)" },
    { slug: "goodman-bacon-decomposition", labelVi: "Goodman-Bacon Decomposition", labelEn: "Goodman-Bacon Decomposition", labelZh: "Goodman-Bacon 分解" },
    { slug: "parallel-trends-assumption-verification", labelVi: "Parallel Trends", labelEn: "Parallel Trends Assumption", labelZh: "平行趋势假设" },
    { slug: "honestdid-parallel-trends-sensitivity", labelVi: "HonestDiD Sensitivity (M̄)", labelEn: "HonestDiD Sensitivity (M-bar)", labelZh: "HonestDiD 敏感性边界" },
    { slug: "synthetic-difference-in-differences-sdid", labelVi: "Synthetic DID (SDID)", labelEn: "Synthetic DID (SDID)", labelZh: "合成双重差分 (SDID)" },
    { slug: "double-machine-learning", labelVi: "DoubleML DID", labelEn: "DoubleML DID", labelZh: "双重机器学习 DID" },
    { slug: "minimum-detectable-effect-mde", labelVi: "Minimum Detectable Effect (MDE)", labelEn: "Minimum Detectable Effect (MDE)", labelZh: "最小可检测效应 (MDE)" },
  ],
  "regression-discontinuity-design": [
    { slug: "regression-discontinuity-design-rdd", labelVi: "Regression Discontinuity (RDD)", labelEn: "Regression Discontinuity (RDD)", labelZh: "断点回归设计 (RDD)" },
    { slug: "sharp-rdd", labelVi: "Sharp RDD", labelEn: "Sharp RDD", labelZh: "精确断点回归" },
    { slug: "fuzzy-rdd", labelVi: "Fuzzy RDD", labelEn: "Fuzzy RDD", labelZh: "模糊断点回归" },
    { slug: "mccrary-density-test", labelVi: "McCrary / CJM Density Test", labelEn: "McCrary / CJM Density Test", labelZh: "McCrary / CJM 密度检验" },
    { slug: "bandwidth-selection-in-rdd", labelVi: "MSE-Optimal Bandwidth", labelEn: "MSE-Optimal Bandwidth", labelZh: "MSE 最优带宽选择" },
    { slug: "weak-instruments-problem", labelVi: "Weak IV (Fuzzy RDD)", labelEn: "Weak IV (Fuzzy RDD)", labelZh: "弱工具变量 (模糊断点)" },
  ],
  "instrumental-variables-2sls": [
    { slug: "two-stage-least-squares", labelVi: "2SLS (Two-Stage Least Squares)", labelEn: "Two-Stage Least Squares (2SLS)", labelZh: "两阶段最小二乘法 (2SLS)" },
    { slug: "instrumental-variable-relevance", labelVi: "Instrumental Variable Relevance", labelEn: "Instrumental Variable Relevance", labelZh: "工具变量相关性" },
    { slug: "exclusion-restriction", labelVi: "Exclusion Restriction", labelEn: "Exclusion Restriction", labelZh: "排他性约束" },
    { slug: "weak-instruments-problem", labelVi: "Weak Instruments (Olea-Pflueger)", labelEn: "Weak Instruments Problem", labelZh: "弱工具变量问题" },
    { slug: "shift-share-bartik-instrument", labelVi: "Shift-Share (Bartik) IV", labelEn: "Shift-Share (Bartik) IV", labelZh: "份额移动工具变量 (Bartik)" },
    { slug: "endogeneity", labelVi: "Endogeneity", labelEn: "Endogeneity", labelZh: "内生性 (Endogeneity)" },
  ],
  "synthetic-control-matching": [
    { slug: "synthetic-control-method", labelVi: "Synthetic Control Method (SCM)", labelEn: "Synthetic Control Method (SCM)", labelZh: "合成控制法 (SCM)" },
    { slug: "synthetic-difference-in-differences-sdid", labelVi: "Synthetic DID (SDID)", labelEn: "Synthetic DID (SDID)", labelZh: "合成双重差分 (SDID)" },
    { slug: "coarsened-exact-matching-cem", labelVi: "Coarsened Exact Matching (CEM)", labelEn: "Coarsened Exact Matching (CEM)", labelZh: "粗化精确匹配 (CEM)" },
    { slug: "entropy-balancing", labelVi: "Entropy Balancing", labelEn: "Entropy Balancing", labelZh: "熵平衡匹配" },
    { slug: "propensity-score-matching-2033", labelVi: "Propensity Score Matching (PSM)", labelEn: "Propensity Score Matching (PSM)", labelZh: "倾向得分匹配 (PSM)" },
    { slug: "balance-diagnostics-love-plot", labelVi: "Love Plot (|SMD|)", labelEn: "Balance Diagnostics (Love Plot)", labelZh: "协变量平衡图 (Love Plot)" },
  ],
  "case-study-research": [
    { slug: "case-study", labelVi: "Case Study Research", labelEn: "Case Study Research", labelZh: "案例研究法" },
    { slug: "theoretical-sampling", labelVi: "Theoretical Sampling", labelEn: "Theoretical Sampling", labelZh: "理论抽样" },
    { slug: "triangulation", labelVi: "Triangulation", labelEn: "Triangulation", labelZh: "三角互证" },
    { slug: "trustworthiness", labelVi: "Trustworthiness", labelEn: "Trustworthiness", labelZh: "质性可信度" },
    { slug: "member-checking", labelVi: "Member Checking", labelEn: "Member Checking", labelZh: "受访者核验" },
  ],
  "gioia-grounded-theory": [
    { slug: "gioia-methodology", labelVi: "Gioia Methodology", labelEn: "Gioia Methodology", labelZh: "Gioia 方法论" },
    { slug: "grounded-theory", labelVi: "Grounded Theory", labelEn: "Grounded Theory", labelZh: "扎根理论" },
    { slug: "data-saturation-vs-theoretical-saturation", labelVi: "Theoretical Saturation", labelEn: "Theoretical Saturation", labelZh: "理论饱和度" },
    { slug: "constant-comparative-method", labelVi: "Constant Comparative Method", labelEn: "Constant Comparative Method", labelZh: "持续比较法" },
    { slug: "theoretical-sampling", labelVi: "Theoretical Sampling", labelEn: "Theoretical Sampling", labelZh: "理论抽样" },
  ],
  "thematic-content-analysis": [
    { slug: "thematic-analysis", labelVi: "Thematic Analysis", labelEn: "Thematic Analysis", labelZh: "主题分析法" },
    { slug: "reflexive-thematic-analysis-braun-clarke-2019", labelVi: "Reflexive TA (Braun & Clarke)", labelEn: "Reflexive TA (Braun & Clarke)", labelZh: "反思性主题分析" },
    { slug: "qualitative-content-analysis-mayring", labelVi: "Qualitative Content Analysis", labelEn: "Qualitative Content Analysis", labelZh: "定性内容分析" },
    { slug: "krippendorffs-alpha", labelVi: "Krippendorff's Alpha", labelEn: "Krippendorff's Alpha", labelZh: "Krippendorff α 信度" },
    { slug: "intercoder-agreement", labelVi: "Intercoder Agreement", labelEn: "Intercoder Agreement", labelZh: "编码员一致率" },
  ],
  "phenomenology-narrative": [
    { slug: "phenomenology", labelVi: "Phenomenology", labelEn: "Phenomenology", labelZh: "现象学研究" },
    { slug: "hermeneutic-phenomenology", labelVi: "Hermeneutic Phenomenology", labelEn: "Hermeneutic Phenomenology", labelZh: "阐释现象学" },
    { slug: "hermeneutic-circle", labelVi: "Hermeneutic Circle", labelEn: "Hermeneutic Circle", labelZh: "阐释循环" },
    { slug: "bracketing-epoche", labelVi: "Bracketing (Epoché)", labelEn: "Bracketing (Epoche)", labelZh: "悬置 (Epoche)" },
    { slug: "narrative-research", labelVi: "Narrative Inquiry", labelEn: "Narrative Inquiry", labelZh: "叙事探究" },
  ],
  "ethnography-netnography": [
    { slug: "ethnography", labelVi: "Ethnography", labelEn: "Ethnography", labelZh: "民族志研究" },
    { slug: "netnography", labelVi: "Netnography (Kozinets)", labelEn: "Netnography (Kozinets)", labelZh: "网络民族志" },
    { slug: "auto-netnography", labelVi: "Auto-Netnography", labelEn: "Auto-Netnography", labelZh: "自我网络民族志" },
    { slug: "thick-description", labelVi: "Thick Description", labelEn: "Thick Description", labelZh: "深描 (Thick Description)" },
    { slug: "reflexivity", labelVi: "Reflexivity", labelEn: "Reflexivity", labelZh: "研究者反思性" },
  ],
  "mixed-methods-research": [
    { slug: "mixed-methods-research", labelVi: "Mixed Methods Research", labelEn: "Mixed Methods Research", labelZh: "混合方法研究" },
    { slug: "joint-display", labelVi: "Joint Display", labelEn: "Joint Display", labelZh: "联合展示表 (Joint Display)" },
    { slug: "explanatory-sequential-design", labelVi: "Explanatory Sequential (QUAN → qual)", labelEn: "Explanatory Sequential Design", labelZh: "解释性顺序设计" },
    { slug: "exploratory-sequential-design", labelVi: "Exploratory Sequential (QUAL → quan)", labelEn: "Exploratory Sequential Design", labelZh: "探索性顺序设计" },
    { slug: "convergent-mixed-methods", labelVi: "Convergent Parallel Design", labelEn: "Convergent Parallel Design", labelZh: "收敛并行设计" },
    { slug: "pragmatism", labelVi: "Pragmatism", labelEn: "Pragmatism", labelZh: "实用主义范式" },
  ],
  "action-design-science-research": [
    { slug: "design-science-research-dsr", labelVi: "Design Science Research (DSR)", labelEn: "Design Science Research (DSR)", labelZh: "设计科学研究 (DSR)" },
    { slug: "action-research", labelVi: "Action Research / ADR", labelEn: "Action Research / ADR", labelZh: "行动研究 / ADR" },
    { slug: "pragmatism", labelVi: "Pragmatism", labelEn: "Pragmatism", labelZh: "实用主义范式" },
    { slug: "triangulation", labelVi: "Evaluation Triangulation", labelEn: "Evaluation Triangulation", labelZh: "评估三角互证" },
  ],
  "delphi-expert-consensus": [
    { slug: "delphi-technique", labelVi: "Delphi Technique", labelEn: "Delphi Technique", labelZh: "德尔菲法" },
    { slug: "modified-delphi-method-e-delphi", labelVi: "Modified e-Delphi", labelEn: "Modified e-Delphi", labelZh: "改良电子德尔菲" },
    { slug: "classical-delphi-method", labelVi: "Classical Delphi", labelEn: "Classical Delphi", labelZh: "经典德尔菲法" },
    { slug: "delphi-consensus-criteria", labelVi: "Delphi Consensus Criteria", labelEn: "Delphi Consensus Criteria", labelZh: "德尔菲共识标准" },
    { slug: "kendalls-tau-tau-b-tau-c", labelVi: "Kendall's Concordance", labelEn: "Kendall's Concordance", labelZh: "Kendall 一致性检验" },
  ],
  "systematic-literature-review": [
    { slug: "systematic-literature-review", labelVi: "Systematic Literature Review (SLR)", labelEn: "Systematic Literature Review (SLR)", labelZh: "系统文献综述 (SLR)" },
    { slug: "prisma-2020-statement", labelVi: "PRISMA 2020", labelEn: "PRISMA 2020", labelZh: "PRISMA 2020" },
    { slug: "spar-4-slr-protocol", labelVi: "SPAR-4-SLR", labelEn: "SPAR-4-SLR Protocol", labelZh: "SPAR-4-SLR 协议" },
    { slug: "active-learning-screening-tfidf", labelVi: "Active Learning (ASReview)", labelEn: "Active Learning Screening", labelZh: "主动学习文献筛选" },
    { slug: "prisma-flow-diagram", labelVi: "PRISMA Flow Diagram", labelEn: "PRISMA Flow Diagram", labelZh: "PRISMA 流程图" },
  ],
  "scoping-review": [
    { slug: "scoping-review", labelVi: "Scoping Review (PRISMA-ScR)", labelEn: "Scoping Review (PRISMA-ScR)", labelZh: "范围综述 (PRISMA-ScR)" },
    { slug: "jbi-pcc-framework", labelVi: "JBI PCC Framework", labelEn: "JBI PCC Framework", labelZh: "JBI PCC 框架" },
    { slug: "prisma-s-search-reporting", labelVi: "PRISMA-S Search Reporting", labelEn: "PRISMA-S Search Reporting", labelZh: "PRISMA-S 检索报告规范" },
    { slug: "prisma-flow-diagram", labelVi: "PRISMA Flow Diagram", labelEn: "PRISMA Flow Diagram", labelZh: "PRISMA 流程图" },
  ],
  "meta-analysis": [
    { slug: "fixed-effect-vs-random-effects-meta-analysis", labelVi: "Fixed vs Random-Effects Meta-Analysis", labelEn: "Fixed vs Random-Effects Meta-Analysis", labelZh: "固定/随机效应元分析" },
    { slug: "heterogeneity-in-meta-analysis", labelVi: "Heterogeneity (Q & I²)", labelEn: "Meta-Analysis Heterogeneity", labelZh: "元分析异质性 (Q & I²)" },
    { slug: "robust-variance-estimation-rve", labelVi: "Robust Variance Estimation (RVE)", labelEn: "Robust Variance Estimation (RVE)", labelZh: "稳健方差估计 (RVE)" },
    { slug: "pet-peese-meta-regression", labelVi: "PET-PEESE Bias Test", labelEn: "PET-PEESE Meta-Regression", labelZh: "PET-PEESE 偏倚检验" },
    { slug: "publication-bias", labelVi: "Publication Bias", labelEn: "Publication Bias", labelZh: "发表偏倚" },
    { slug: "forest-plot", labelVi: "Forest Plot", labelEn: "Forest Plot", labelZh: "森林图 (Forest Plot)" },
  ],
  "bibliometric-analysis": [
    { slug: "bibliometric-analysis", labelVi: "Bibliometric Analysis", labelEn: "Bibliometric Analysis", labelZh: "文献计量分析" },
    { slug: "co-citation-analysis", labelVi: "Co-Citation Analysis", labelEn: "Co-Citation Analysis", labelZh: "共被引分析" },
    { slug: "bibliographic-coupling", labelVi: "Bibliographic Coupling", labelEn: "Bibliographic Coupling", labelZh: "文献耦合分析" },
    { slug: "thematic-map-callons-centrality-density", labelVi: "Callon Thematic Map", labelEn: "Callon Thematic Map", labelZh: "Callon 战略坐标图" },
    { slug: "vosviewer-software", labelVi: "VOSviewer", labelEn: "VOSviewer", labelZh: "VOSviewer" },
  ],
  "computational-text-nlp": [
    { slug: "design-based-supervised-learning-dsl", labelVi: "Design-Based Supervised Learning (DSL)", labelEn: "Design-Based Supervised Learning (DSL)", labelZh: "基于设计的监督学习 (DSL)" },
    { slug: "large-language-models-in-research", labelVi: "LLMs in Research", labelEn: "LLMs in Research", labelZh: "科研大语言模型 (LLM)" },
    { slug: "latent-dirichlet-allocation", labelVi: "Topic Modeling (LDA / STM)", labelEn: "Topic Modeling (LDA / STM)", labelZh: "主题模型 (LDA / STM)" },
    { slug: "krippendorffs-alpha", labelVi: "Krippendorff's Alpha", labelEn: "Krippendorff's Alpha", labelZh: "Krippendorff α 信度" },
  ],
  "social-network-analysis": [
    { slug: "social-network-analysis-sna", labelVi: "Social Network Analysis (SNA)", labelEn: "Social Network Analysis (SNA)", labelZh: "社会网络分析 (SNA)" },
    { slug: "exponential-random-graph-models-ergm", labelVi: "ERGM", labelEn: "Exponential Random Graph Model (ERGM)", labelZh: "指数随机图模型 (ERGM)" },
    { slug: "betweenness-centrality-freeman", labelVi: "Betweenness Centrality", labelEn: "Betweenness Centrality", labelZh: "中介中心度" },
    { slug: "eigenvector-centrality-in-networks", labelVi: "Eigenvector Centrality", labelEn: "Eigenvector Centrality", labelZh: "特征向量中心度" },
    { slug: "network-homophily-birds-of-a-feather", labelVi: "Network Homophily", labelEn: "Network Homophily", labelZh: "网络同质性" },
  ],
  "agent-based-modeling": [
    { slug: "agent-based-modeling-abm", labelVi: "Agent-Based Modeling (ABM)", labelEn: "Agent-Based Modeling (ABM)", labelZh: "基于主体的建模 (ABM)" },
    { slug: "odd-protocol-abm", labelVi: "ODD / ODD+D Protocol", labelEn: "ODD / ODD+D Protocol", labelZh: "ODD / ODD+D 标准化协议" },
    { slug: "large-language-models-in-research", labelVi: "LLM Generative Agents", labelEn: "LLM Generative Agents", labelZh: "LLM 生成式主体" },
  ],
  "fsqca-configurational": [
    { slug: "fuzzy-set-qca-fsqca", labelVi: "fsQCA", labelEn: "fsQCA", labelZh: "模糊集定性比较分析 (fsQCA)" },
    { slug: "calibration-of-fuzzy-sets", labelVi: "Fuzzy-Set Calibration", labelEn: "Fuzzy-Set Calibration", labelZh: "模糊集校准" },
    { slug: "truth-table-algorithm-in-fsqca", labelVi: "Truth Table Algorithm", labelEn: "Truth Table Algorithm", labelZh: "真值表算法" },
    { slug: "consistency-benchmark-in-fsqca", labelVi: "Consistency & PRI Benchmark", labelEn: "Consistency & PRI Benchmark", labelZh: "一致性与 PRI 基准" },
    { slug: "coverage-benchmark-in-fsqca-raw-unique", labelVi: "Raw & Unique Coverage", labelEn: "Raw & Unique Coverage", labelZh: "原始与唯一覆盖度" },
  ],
  "necessary-condition-analysis": [
    { slug: "necessary-condition-analysis", labelVi: "Necessary Condition Analysis (NCA)", labelEn: "Necessary Condition Analysis (NCA)", labelZh: "必要条件分析 (NCA)" },
    { slug: "effect-size-d-in-nca", labelVi: "NCA Effect Size (d)", labelEn: "NCA Effect Size (d)", labelZh: "NCA 效应量 (d)" },
    { slug: "bottleneck-table-in-nca", labelVi: "Bottleneck Table", labelEn: "Bottleneck Table", labelZh: "瓶颈表分析" },
    { slug: "ceiling-line-techniques-in-nca-ce-fdh-cr-fdh", labelVi: "CE-FDH & CR-FDH Ceilings", labelEn: "CE-FDH & CR-FDH Ceilings", labelZh: "CE-FDH 与 CR-FDH 上限线" },
  ],
  "double-causal-ml": [
    { slug: "double-machine-learning", labelVi: "Double Machine Learning (DML)", labelEn: "Double Machine Learning (DML)", labelZh: "双重机器学习 (DML)" },
    { slug: "causal-forest", labelVi: "Causal Forest (CATE)", labelEn: "Causal Forest (CATE)", labelZh: "因果森林 (Causal Forest)" },
    { slug: "neyman-orthogonality-cross-fitting", labelVi: "Neyman Orthogonality & Cross-Fitting", labelEn: "Neyman Orthogonality & Cross-Fitting", labelZh: "Neyman 正交与交叉拟合" },
    { slug: "endogeneity", labelVi: "Unconfoundedness & Endogeneity", labelEn: "Unconfoundedness & Endogeneity", labelZh: "无混杂与内生性" },
  ],
  "discrete-choice-conjoint": [
    { slug: "discrete-choice-experiment-dce", labelVi: "Discrete Choice Experiment (DCE)", labelEn: "Discrete Choice Experiment (DCE)", labelZh: "离散选择实验 (DCE)" },
    { slug: "conjoint-analysis", labelVi: "Conjoint Analysis", labelEn: "Conjoint Analysis", labelZh: "联合分析 (Conjoint)" },
    { slug: "mixed-logit-willingness-to-pay", labelVi: "Mixed Logit & WTP Space", labelEn: "Mixed Logit & WTP Space", labelZh: "混合 Logit 与 WTP 空间" },
    { slug: "randomized-controlled-trial", labelVi: "Experimental Design", labelEn: "Experimental Design", labelZh: "实验设计" },
  ],
  "latent-class-profile-analysis": [
    { slug: "latent-class-analysis-lca", labelVi: "Latent Class Analysis (LCA)", labelEn: "Latent Class Analysis (LCA)", labelZh: "潜在类别分析 (LCA)" },
    { slug: "latent-profile-analysis-lpa", labelVi: "Latent Profile Analysis (LPA)", labelEn: "Latent Profile Analysis (LPA)", labelZh: "潜在剖面分析 (LPA)" },
    { slug: "fimix-pls", labelVi: "FIMIX-PLS", labelEn: "FIMIX-PLS", labelZh: "FIMIX-PLS" },
    { slug: "bayesian-information-criterion-schwarz-criterion", labelVi: "BIC / SABIC Enumeration", labelEn: "BIC / SABIC Enumeration", labelZh: "BIC / SABIC 枚举准则" },
  ],
  "bayesian-modeling": [
    { slug: "bayesian-inference-paradigm", labelVi: "Bayesian Inference", labelEn: "Bayesian Inference", labelZh: "贝叶斯推断" },
    { slug: "bayesian-credible-interval", labelVi: "Credible Interval (HDI)", labelEn: "Bayesian Credible Interval", labelZh: "贝叶斯可信区间" },
    { slug: "markov-chain-monte-carlo-mcmc", labelVi: "MCMC / NUTS Sampling", labelEn: "MCMC / NUTS Sampling", labelZh: "MCMC / NUTS 采样" },
    { slug: "bayes-factor-bf10-bf01", labelVi: "Bayes Factor (BF10 / BF01)", labelEn: "Bayes Factor (BF10 / BF01)", labelZh: "贝叶斯因子 (BF10/BF01)" },
    { slug: "leave-one-out-cross-validation-loo-cv", labelVi: "PSIS-LOO Cross-Validation", labelEn: "PSIS-LOO Cross-Validation", labelZh: "PSIS-LOO 交叉验证" },
  ],
  "q-methodology": [
    { slug: "q-methodology", labelVi: "Q-Methodology", labelEn: "Q-Methodology", labelZh: "Q 方法论 (Q-Methodology)" },
    { slug: "q-sorting-content-validity", labelVi: "Q-Sorting", labelEn: "Q-Sorting", labelZh: "Q 分类排序" },
    { slug: "factor-rotation", labelVi: "Factor Rotation (Varimax)", labelEn: "Factor Rotation (Varimax)", labelZh: "因子旋转 (Varimax)" },
    { slug: "pragmatism", labelVi: "Qualiquantology / Pragmatism", labelEn: "Qualiquantology / Pragmatism", labelZh: "定性定量融合范式" },
  ],
};

/** Dictionary concepts linked inside the 5 Research Methods interactive labs */
export const METHOD_LAB_DICTIONARY_LINKS: Record<
  "power" | "dag" | "csv" | "decision-tree" | "methods-studio",
  DictionaryLinkItem[]
> = {
  power: [
    { slug: "sample-size-determination-via-power-analysis", labelVi: "Power Analysis", labelEn: "Power Analysis", labelZh: "统计功效分析" },
    { slug: "effect-size", labelVi: "Effect Size (d / r / f²)", labelEn: "Effect Size", labelZh: "效应量转换" },
    { slug: "minimum-detectable-effect-mde", labelVi: "MDE", labelEn: "Minimum Detectable Effect (MDE)", labelZh: "最小可检测效应 (MDE)" },
    { slug: "post-hoc-power-analysis", labelVi: "Post-Hoc Power", labelEn: "Post-Hoc Power", labelZh: "事后功效检验" },
    { slug: "inverse-square-root-method-pls-sem", labelVi: "Inverse Square Root (PLS-SEM)", labelEn: "Inverse Square Root (PLS-SEM)", labelZh: "PLS-SEM 逆平方根法" },
    { slug: "cochran-sample-size-formula", labelVi: "Cochran & FPC", labelEn: "Cochran Formula & FPC", labelZh: "Cochran 抽样公式" },
    { slug: "events-per-variable-epv", labelVi: "EPV (Logistic)", labelEn: "Events Per Variable (EPV)", labelZh: "每变量事件数 (EPV)" },
    { slug: "design-effect-deff", labelVi: "Design Effect (DEFF)", labelEn: "Design Effect (DEFF)", labelZh: "设计效应 (DEFF)" },
    { slug: "information-power-qualitative", labelVi: "Information Power", labelEn: "Information Power", labelZh: "信息效能 (质性)" },
    { slug: "attrition-bias", labelVi: "Attrition Bias", labelEn: "Attrition Bias", labelZh: "样本流失偏误" },
  ],
  dag: [
    { slug: "directed-acyclic-graphs-dags", labelVi: "Causal DAG", labelEn: "Directed Acyclic Graphs (DAGs)", labelZh: "因果有向无环图 (DAG)" },
    { slug: "backdoor-criterion-pearl", labelVi: "Backdoor Criterion", labelEn: "Backdoor Criterion", labelZh: "后门准则 (Backdoor)" },
    { slug: "front-door-criterion", labelVi: "Front-Door Criterion", labelEn: "Front-Door Criterion", labelZh: "前门准则 (Front-Door)" },
    { slug: "m-bias", labelVi: "M-Bias", labelEn: "M-Bias", labelZh: "M-偏误 (M-Bias)" },
    { slug: "confounder", labelVi: "Confounder (Biến nhiễu)", labelEn: "Confounder", labelZh: "混杂变量 (Confounder)" },
    { slug: "collider-bias", labelVi: "Collider Bias", labelEn: "Collider Bias", labelZh: "对撞偏误 (Collider Bias)" },
    { slug: "overcontrol-bias", labelVi: "Overcontrol Bias", labelEn: "Overcontrol Bias", labelZh: "过度控制偏误" },
    { slug: "d-separation", labelVi: "d-Separation", labelEn: "d-Separation", labelZh: "d-分离准则" },
  ],
  csv: [
    { slug: "skewness-and-kurtosis", labelVi: "Skewness & Kurtosis", labelEn: "Skewness & Kurtosis", labelZh: "偏度与峰度" },
    { slug: "cronbachs-alpha", labelVi: "Cronbach's Alpha (α)", labelEn: "Cronbach's Alpha (α)", labelZh: "Cronbach's α 信度" },
    { slug: "kaiser-meyer-olkin-kmo", labelVi: "KMO Test", labelEn: "Kaiser-Meyer-Olkin (KMO)", labelZh: "KMO 抽样适度检验" },
    { slug: "acquiescence-bias-straightlining", labelVi: "Straightlining", labelEn: "Straightlining", labelZh: "直线敷衍作答" },
    { slug: "mahalanobis-distance", labelVi: "Mahalanobis Distance", labelEn: "Mahalanobis Distance", labelZh: "马氏距离 (Mahalanobis)" },
    { slug: "common-method-bias", labelVi: "Common Method Bias (CMB)", labelEn: "Common Method Bias (CMB)", labelZh: "共同方法偏差 (CMB)" },
  ],
  "decision-tree": [
    { slug: "independent-samples-t-test", labelVi: "t-test / Welch", labelEn: "Independent t-test & Welch", labelZh: "独立样本 t 检验" },
    { slug: "mann-whitney-u-test", labelVi: "Mann-Whitney U", labelEn: "Mann-Whitney U Test", labelZh: "Mann-Whitney U 检验" },
    { slug: "kruskal-wallis-h-test", labelVi: "Kruskal-Wallis H", labelEn: "Kruskal-Wallis H Test", labelZh: "Kruskal-Wallis 检验" },
    { slug: "ordinal-logistic-regression-proportional-odds", labelVi: "Ordinal Logit", labelEn: "Ordinal Logistic Regression", labelZh: "有序 Logit 回归" },
    { slug: "tobit-model", labelVi: "Tobit Model", labelEn: "Tobit Model", labelZh: "Tobit 截断模型" },
    { slug: "cox-proportional-hazards-model", labelVi: "Cox Hazards", labelEn: "Cox Proportional Hazards", labelZh: "Cox 比例风险模型" },
  ],
  "methods-studio": [
    { slug: "rebuttal-response-to-reviewers", labelVi: "Response to Reviewers", labelEn: "Response to Reviewers", labelZh: "审稿意见回复矩阵" },
    { slug: "endogeneity", labelVi: "Endogeneity", labelEn: "Endogeneity", labelZh: "内生性 (Endogeneity)" },
    { slug: "common-method-bias", labelVi: "Common Method Bias (CMB)", labelEn: "Common Method Bias (CMB)", labelZh: "共同方法偏差 (CMB)" },
    { slug: "ai-disclosure-statement", labelVi: "AI Disclosure Statement", labelEn: "AI Disclosure Statement", labelZh: "AI 使用披露声明" },
    { slug: "preregistration", labelVi: "Preregistration", labelEn: "Preregistration", labelZh: "研究预注册" },
  ],
};

/** Dictionary concepts linked inside Research Lab (/research-lab) by active tab */
export const MARKETING_LAB_DICTIONARY_LINKS: Record<
  "pcc" | "boolean" | "database" | "screening" | "synthesis" | "protocol",
  DictionaryLinkItem[]
> = {
  pcc: [
    { slug: "jbi-pcc-framework", labelVi: "JBI PCC Framework", labelEn: "JBI PCC Framework", labelZh: "JBI PCC 框架" },
    { slug: "pico", labelVi: "PICO Framework", labelEn: "PICO Framework", labelZh: "PICO 框架" },
    { slug: "peco-framework", labelVi: "PECO Framework", labelEn: "PECO Framework", labelZh: "PECO 框架" },
    { slug: "cimo-logic-context-intervention-mechanism-outcome", labelVi: "CIMO Framework", labelEn: "CIMO Framework", labelZh: "CIMO 框架" },
    { slug: "spider", labelVi: "SPIDER Framework", labelEn: "SPIDER Framework", labelZh: "SPIDER 框架" },
    { slug: "tccm-framework", labelVi: "TCCM Framework", labelEn: "TCCM Framework", labelZh: "TCCM 框架" },
    { slug: "ado-framework", labelVi: "ADO Framework", labelEn: "ADO Framework", labelZh: "ADO 框架" },
    { slug: "finer-criteria", labelVi: "FINER Criteria", labelEn: "FINER Criteria", labelZh: "FINER 评估标准" },
    { slug: "inclusion-exclusion-criteria", labelVi: "Inclusion / Exclusion", labelEn: "Inclusion & Exclusion", labelZh: "纳入与排除标准" },
  ],
  boolean: [
    { slug: "boolean-search-strategy", labelVi: "Boolean Search Strategy", labelEn: "Boolean Search Strategy", labelZh: "Boolean 布尔检索策略" },
    { slug: "press-2015-search-peer-review", labelVi: "PRESS 2015 Audit", labelEn: "PRESS 2015 Audit", labelZh: "PRESS 2015 检索审计" },
    { slug: "seed-paper-validation", labelVi: "Seed Paper Validation", labelEn: "Seed Paper Validation", labelZh: "种子文献召回验证" },
    { slug: "prisma-s-search-reporting", labelVi: "PRISMA-S Search Reporting", labelEn: "PRISMA-S", labelZh: "PRISMA-S 检索报告" },
    { slug: "snowballing-citation-chaining", labelVi: "Snowballing (Citation Chaining)", labelEn: "Snowballing", labelZh: "滚雪球引文追踪" },
    { slug: "grey-literature", labelVi: "Grey Literature", labelEn: "Grey Literature", labelZh: "灰色文献" },
  ],
  database: [
    { slug: "bibliographic-deduplication", labelVi: "Bibliographic Deduplication", labelEn: "Bibliographic Deduplication", labelZh: "文献去重 (Deduplication)" },
    { slug: "prisma-flow-diagram", labelVi: "PRISMA Flow Diagram", labelEn: "PRISMA Flow Diagram", labelZh: "PRISMA 流程图" },
    { slug: "bibliometric-analysis", labelVi: "Bibliometric Analysis", labelEn: "Bibliometric Analysis", labelZh: "文献计量分析" },
    { slug: "vosviewer-software", labelVi: "VOSviewer", labelEn: "VOSviewer", labelZh: "VOSviewer" },
    { slug: "spar-4-slr-protocol", labelVi: "SPAR-4-SLR Protocol", labelEn: "SPAR-4-SLR Protocol", labelZh: "SPAR-4-SLR 协议" },
  ],
  screening: [
    { slug: "active-learning-screening-tfidf", labelVi: "Active Learning Screening (TF-IDF)", labelEn: "Active Learning Screening", labelZh: "主动学习筛选 (TF-IDF)" },
    { slug: "cohens-kappa-coefficient", labelVi: "Cohen's Kappa (κ)", labelEn: "Cohen's Kappa (κ)", labelZh: "Cohen's κ 一致性" },
    { slug: "inclusion-exclusion-criteria", labelVi: "Inclusion / Exclusion Criteria", labelEn: "Inclusion & Exclusion Criteria", labelZh: "纳入与排除标准" },
    { slug: "prisma-2020-statement", labelVi: "PRISMA 2020", labelEn: "PRISMA 2020", labelZh: "PRISMA 2020" },
  ],
  synthesis: [
    { slug: "tccm-framework", labelVi: "TCCM Framework", labelEn: "TCCM Framework", labelZh: "TCCM 框架" },
    { slug: "ado-framework", labelVi: "ADO Framework", labelEn: "ADO Framework", labelZh: "ADO 框架" },
    { slug: "bibliometric-analysis", labelVi: "Bibliometric Analysis", labelEn: "Bibliometric Analysis", labelZh: "文献计量分析" },
    { slug: "co-word-analysis", labelVi: "Co-Word Analysis", labelEn: "Co-Word Analysis", labelZh: "共词分析" },
    { slug: "bibliographic-coupling", labelVi: "Bibliographic Coupling", labelEn: "Bibliographic Coupling", labelZh: "文献耦合" },
  ],
  protocol: [
    { slug: "prisma-2020-statement", labelVi: "PRISMA 2020", labelEn: "PRISMA 2020", labelZh: "PRISMA 2020" },
    { slug: "prospero-registration", labelVi: "PROSPERO Registration", labelEn: "PROSPERO Registration", labelZh: "PROSPERO 方案注册" },
    { slug: "osf", labelVi: "Open Science Framework (OSF)", labelEn: "Open Science Framework (OSF)", labelZh: "开放科学框架 (OSF)" },
    { slug: "reproducible-research-workflow", labelVi: "Reproducible Workflow", labelEn: "Reproducible Workflow", labelZh: "可复现科研工作流" },
    { slug: "ai-disclosure-statement", labelVi: "AI Disclosure Statement", labelEn: "AI Disclosure Statement", labelZh: "AI 使用披露声明" },
  ],
};

/** Dictionary concepts linked inside AI in Scientific Research (/ai-nghien-cuu) by active tab */
export const AI_RESEARCH_DICTIONARY_LINKS: Record<
  "workflow" | "tools" | "prompts" | "disclosure" | "guides",
  DictionaryLinkItem[]
> = {
  workflow: [
    { slug: "ai-governance-research", labelVi: "Quản trị AI Nghiên cứu", labelEn: "AI Governance Plan", labelZh: "科研 AI 治理方案" },
    { slug: "large-language-models-in-research", labelVi: "LLMs & Generative AI", labelEn: "LLMs in Research", labelZh: "科研大语言模型 (LLM)" },
    { slug: "llm-as-a-judge", labelVi: "LLM-as-a-Coder / Judge", labelEn: "LLM-as-a-Judge / Coder", labelZh: "LLM 辅助编码与评审" },
    { slug: "cohens-kappa-coefficient", labelVi: "Cohen's κ", labelEn: "Cohen's Kappa (κ)", labelZh: "Cohen's κ 一致性" },
    { slug: "krippendorffs-alpha", labelVi: "Krippendorff's α", labelEn: "Krippendorff's Alpha", labelZh: "Krippendorff's α" },
    { slug: "fleiss-kappa-multi-rater", labelVi: "Fleiss' κ", labelEn: "Fleiss' Kappa", labelZh: "Fleiss' κ 多评定者" },
    { slug: "human-in-the-loop-ai", labelVi: "Human-in-the-Loop", labelEn: "Human-in-the-Loop (HITL)", labelZh: "人在回路 (HITL)" },
  ],
  tools: [
    { slug: "multi-criteria-decision-analysis-mcda", labelVi: "Đánh giá đa tiêu chí (MCDA)", labelEn: "MCDA Decision Analysis", labelZh: "多准则决策分析 (MCDA)" },
    { slug: "retrieval-augmented-generation-rag", labelVi: "RAG", labelEn: "RAG", labelZh: "RAG" },
    { slug: "lost-in-the-middle-llm-context", labelVi: "Lost-in-the-Middle", labelEn: "Lost-in-the-Middle", labelZh: "上下文中间遗忘" },
    { slug: "zero-data-retention-zdr", labelVi: "Zero Data Retention (ZDR)", labelEn: "Zero Data Retention (ZDR)", labelZh: "零数据留存 (ZDR)" },
    { slug: "active-learning-screening-tfidf", labelVi: "Active Learning Screening", labelEn: "Active Learning Screening", labelZh: "主动学习筛选" },
  ],
  prompts: [
    { slug: "prompt-engineering-research", labelVi: "Prompt Engineering", labelEn: "Prompt Engineering", labelZh: "提示工程 (Prompt Engineering)" },
    { slug: "structured-output-json-schema", labelVi: "Structured Output (JSON Schema)", labelEn: "Structured Output (JSON Schema)", labelZh: "结构化输出 (JSON Schema)" },
    { slug: "few-shot-zero-shot-prompting", labelVi: "Zero-Shot & Few-Shot", labelEn: "Zero-Shot & Few-Shot Prompting", labelZh: "零样本与少样本提示" },
    { slug: "ai-hallucination", labelVi: "AI Hallucination", labelEn: "AI Hallucination", labelZh: "AI 幻觉与虚假引文" },
    { slug: "osf", labelVi: "OSF Reproducibility", labelEn: "Open Science Framework (OSF)", labelZh: "开放科学框架 (OSF)" },
  ],
  disclosure: [
    { slug: "credit-contributor-roles-taxonomy", labelVi: "14 Vai trò CRediT", labelEn: "CRediT Taxonomy (14 Roles)", labelZh: "CRediT 14 项作者角色" },
    { slug: "ai-disclosure-statement", labelVi: "AI Disclosure Statement", labelEn: "AI Disclosure Statement", labelZh: "AI 使用披露声明" },
    { slug: "de-identification-anonymization", labelVi: "Ẩn danh dữ liệu (Anonymization)", labelEn: "De-identification & Anonymization", labelZh: "数据去标识化与匿名化" },
    { slug: "zero-data-retention-zdr", labelVi: "Zero Data Retention (ZDR)", labelEn: "Zero Data Retention (ZDR)", labelZh: "零数据留存 (ZDR)" },
    { slug: "institutional-review-board-irb", labelVi: "IRB (Đạo đức nghiên cứu)", labelEn: "Institutional Review Board (IRB)", labelZh: "伦理审查委员会 (IRB)" },
  ],
  guides: [
    { slug: "manuscript-pre-submission-audit", labelVi: "Tổng Kiểm toán Trước Nộp", labelEn: "Pre-Submission Audit", labelZh: "投稿前综合审计" },
    { slug: "statcheck-statistical-consistency", labelVi: "Statcheck (APA)", labelEn: "Statcheck Consistency", labelZh: "Statcheck 统计核验" },
    { slug: "citation-misattribution-faithfulness", labelVi: "Citation Faithfulness", labelEn: "Claim Faithfulness", labelZh: "引文论点忠实度" },
    { slug: "stylometric-burstiness-ai-prose", labelVi: "Burstiness & MATTR", labelEn: "Stylometric Burstiness", labelZh: "文体突发度与 MATTR" },
    { slug: "ai-hallucination", labelVi: "AI Hallucination", labelEn: "AI Hallucination", labelZh: "AI 幻觉与虚假引文" },
    { slug: "rebuttal-response-to-reviewers", labelVi: "Rebuttal Matrix (R&R)", labelEn: "Response to Reviewers", labelZh: "审稿意见回复矩阵" },
  ],
};

export type ExperimentStationId =
  | "causal-arc"
  | "design-matrix"
  | "stimulus-irb"
  | "fielding-consort"
  | "interaction-code"
  | "manuscript-q1";

/** Dictionary concepts linked inside Social Science Experimentation Studio (/thi-nghiem) by station */
export const EXPERIMENT_LAB_DICTIONARY_LINKS: Record<
  ExperimentStationId,
  DictionaryLinkItem[]
> = {
  "causal-arc": [
    { slug: "experimental-design", labelVi: "Thiết kế Thực nghiệm", labelEn: "Experimental Design", labelZh: "实验设计" },
    { slug: "true-experiment", labelVi: "Thí nghiệm Đích thực", labelEn: "True Experiment", labelZh: "真实验设计" },
    { slug: "predictive-validity-framework-libby-boxes", labelVi: "Khung Libby Boxes", labelEn: "Libby Boxes Framework", labelZh: "Libby Boxes 效度框架" },
    { slug: "moderation-of-process-causal-chain", labelVi: "Chuỗi Nhân quả & Điều tiết Cơ chế", labelEn: "Moderation-of-Process", labelZh: "实验因果链与过程调节" },
    { slug: "construct-validity", labelVi: "Construct Validity", labelEn: "Construct Validity", labelZh: "构念效度" },
  ],
  "design-matrix": [
    { slug: "factorial-design", labelVi: "Thiết kế Giai thừa 2×2", labelEn: "Factorial Design (2×2)", labelZh: "因子实验设计 (2×2)" },
    { slug: "between-subjects-design", labelVi: "Between-Subjects", labelEn: "Between-Subjects Design", labelZh: "被试间设计" },
    { slug: "within-subjects-design", labelVi: "Within-Subjects", labelEn: "Within-Subjects Design", labelZh: "被试内设计" },
    { slug: "counterbalancing-latin-square", labelVi: "Latin Square Counterbalancing", labelEn: "Latin Square Counterbalancing", labelZh: "拉丁方平衡顺序" },
    { slug: "attenuation-interaction-power-rule", labelVi: "Quy tắc Cỡ mẫu 4×/16×", labelEn: "16× Interaction Power Rule", labelZh: "16 倍交互样本量法则" },
    { slug: "preregistration", labelVi: "Tiền đăng ký (OSF / AsPredicted)", labelEn: "Preregistration", labelZh: "研究预注册" },
  ],
  "stimulus-irb": [
    { slug: "experimental-vignette-methodology-evm", labelVi: "Thí nghiệm Tình huống (EVM)", labelEn: "Experimental Vignette (EVM)", labelZh: "实验情境小品法 (EVM)" },
    { slug: "incentive-compatibility-experiments", labelVi: "Tương thích Khuyến khích", labelEn: "Incentive Compatibility", labelZh: "激励相容性" },
    { slug: "audit-correspondence-experiment", labelVi: "Audit / Correspondence Study", labelEn: "Audit / Correspondence Study", labelZh: "现场简历审计实验" },
    { slug: "manipulation-check-measure", labelVi: "Manipulation Check", labelEn: "Manipulation Check", labelZh: "操纵检验" },
    { slug: "attention-check-instructed-response-item", labelVi: "Attention Check (IMC)", labelEn: "Attention Check (IMC)", labelZh: "注意力检验题" },
    { slug: "experimenter-demand-effects", labelVi: "Experimenter Demand (EDE)", labelEn: "Experimenter Demand Effects", labelZh: "实验者需求效应" },
    { slug: "deception-and-debriefing-irb", labelVi: "Deception & Debriefing (IRB)", labelEn: "Deception & Debriefing", labelZh: "实验欺骗与事后解盲" },
  ],
  "fielding-consort": [
    { slug: "consort-spi-2018-statement", labelVi: "CONSORT-SPI 2018", labelEn: "CONSORT-SPI 2018", labelZh: "CONSORT-SPI 2018" },
    { slug: "differential-attrition-experiments", labelVi: "Differential Attrition", labelEn: "Differential Attrition", labelZh: "差异化样本流失" },
    { slug: "attrition-bias", labelVi: "Attrition Bias", labelEn: "Attrition Bias", labelZh: "样本流失偏误" },
    { slug: "intention-to-treat-analysis", labelVi: "ITT vs. CACE/LATE", labelEn: "Intention-to-Treat (ITT)", labelZh: "意向性治疗分析 (ITT)" },
    { slug: "stable-unit-treatment-value-sutva", labelVi: "Giả định SUTVA", labelEn: "SUTVA Assumption", labelZh: "SUTVA 稳定性假设" },
  ],
  "interaction-code": [
    { slug: "spotlight-analysis", labelVi: "Spotlight Analysis", labelEn: "Spotlight Analysis", labelZh: "聚光灯分析 (Spotlight)" },
    { slug: "johnson-neyman-technique", labelVi: "Floodlight (Johnson-Neyman)", labelEn: "Floodlight (Johnson-Neyman)", labelZh: "泛光灯分析 (Johnson-Neyman)" },
    { slug: "cuped-variance-reduction-lin-estimator", labelVi: "CUPED & Lin (2013)", labelEn: "CUPED & Lin (2013)", labelZh: "CUPED 方差缩减" },
    { slug: "minimum-detectable-effect-mde", labelVi: "MDE", labelEn: "Minimum Detectable Effect", labelZh: "最小可检测效应 (MDE)" },
  ],
  "manuscript-q1": [
    { slug: "preregistered-analysis-plan-pap", labelVi: "Pre-Analysis Plan (PAP)", labelEn: "Pre-Analysis Plan (PAP)", labelZh: "预分析计划 (PAP)" },
    { slug: "consort-spi-2018-statement", labelVi: "CONSORT-SPI 2018", labelEn: "CONSORT-SPI 2018", labelZh: "CONSORT-SPI 2018" },
    { slug: "deception-and-debriefing-irb", labelVi: "Chuẩn Đạo đức Kinh tế vs. Tâm lý", labelEn: "Econ vs. Psych Ethics Norms", labelZh: "经济学与心理学伦理规范" },
    { slug: "rebuttal-response-to-reviewers", labelVi: "Ma trận Phản biện R2", labelEn: "Reviewer-2 Rebuttal Matrix", labelZh: "审稿意见回复矩阵" },
  ],
};

export type AcademySectionId =
  | "roadmap"
  | "courses"
  | "books"
  | "practice"
  | "articles"
  | "anatomy"
  | "templates";

/** Dictionary concepts linked inside Research Academy (/hoc-vien) by active section */
export const ACADEMY_DICTIONARY_LINKS: Record<
  AcademySectionId,
  DictionaryLinkItem[]
> = {
  roadmap: [
    { slug: "research-onion", labelVi: "Research Onion (Saunders)", labelEn: "Research Onion (Saunders)", labelZh: "研究洋葱模型 (Saunders)" },
    { slug: "research-proposal", labelVi: "Đề cương Nghiên cứu", labelEn: "Research Proposal", labelZh: "研究计划书 (开题报告)" },
    { slug: "research-gap", labelVi: "Khoảng trống Nghiên cứu", labelEn: "Research Gap", labelZh: "研究空白 (Research Gap)" },
    { slug: "conceptual-framework-vs-theoretical-framework", labelVi: "Khung Lý thuyết vs Khái niệm", labelEn: "Theoretical vs Conceptual Framework", labelZh: "理论框架与概念框架" },
    { slug: "falsificationism", labelVi: "Khả năng Bác bỏ (Popper)", labelEn: "Falsificationism (Popper)", labelZh: "可证伪性 (Popper)" },
    { slug: "preregistration", labelVi: "Tiền đăng ký (OSF)", labelEn: "Preregistration (OSF)", labelZh: "研究预注册 (OSF)" },
  ],
  courses: [
    { slug: "positivism", labelVi: "Chủ nghĩa Thực chứng", labelEn: "Positivism", labelZh: "实证主义" },
    { slug: "critical-realism", labelVi: "Hiện thực Phê phán", labelEn: "Critical Realism", labelZh: "批判实在论" },
    { slug: "pragmatism", labelVi: "Chủ nghĩa Thực dụng", labelEn: "Pragmatism", labelZh: "实用主义范式" },
    { slug: "mixed-methods-research", labelVi: "Phương pháp Hỗn hợp", labelEn: "Mixed Methods Research", labelZh: "混合方法研究" },
    { slug: "construct-validity", labelVi: "Độ giá trị Khái niệm", labelEn: "Construct Validity", labelZh: "构念效度" },
    { slug: "internal-validity", labelVi: "Độ giá trị Nội tại", labelEn: "Internal Validity", labelZh: "内部效度" },
    { slug: "external-validity", labelVi: "Độ giá trị Ngoại tại", labelEn: "External Validity", labelZh: "外部效度" },
  ],
  books: [
    { slug: "partial-least-squares-sem-pls-sem", labelVi: "PLS-SEM (Hair et al.)", labelEn: "PLS-SEM (Hair et al.)", labelZh: "PLS-SEM (Hair 等)" },
    { slug: "covariance-based-sem-cb-sem", labelVi: "CB-SEM (Kline)", labelEn: "CB-SEM (Kline)", labelZh: "CB-SEM (Kline)" },
    { slug: "difference-in-differences", labelVi: "DID & Kinh tế lượng", labelEn: "DID & Econometrics", labelZh: "双重差分与计量经济学" },
    { slug: "two-stage-least-squares", labelVi: "Biến công cụ 2SLS", labelEn: "2SLS Instrumental Variables", labelZh: "两阶段最小二乘 (2SLS)" },
    { slug: "gioia-methodology", labelVi: "Phương pháp Gioia", labelEn: "Gioia Methodology", labelZh: "Gioia 质性归纳法" },
    { slug: "case-study", labelVi: "Nghiên cứu Tình huống (Yin)", labelEn: "Case Study Research (Yin)", labelZh: "案例研究法 (Yin)" },
    { slug: "systematic-literature-review", labelVi: "Tổng quan Hệ thống (SLR)", labelEn: "Systematic Literature Review", labelZh: "系统文献综述 (SLR)" },
  ],
  practice: [
    { slug: "p-hacking", labelVi: "Bẫy p-Hacking", labelEn: "p-Hacking Trap", labelZh: "p 值操纵陷阱" },
    { slug: "harking-hypothesizing-after-results-are-known", labelVi: "Bẫy HARKing", labelEn: "HARKing Fallacy", labelZh: "事后设假 (HARKing)" },
    { slug: "common-method-bias", labelVi: "Common Method Bias (CMB)", labelEn: "Common Method Bias (CMB)", labelZh: "共同方法偏差 (CMB)" },
    { slug: "endogeneity", labelVi: "Tính nội sinh (Endogeneity)", labelEn: "Endogeneity", labelZh: "内生性 (Endogeneity)" },
    { slug: "discriminant-validity-htmt", labelVi: "Chỉ số HTMT", labelEn: "HTMT Discriminant Validity", labelZh: "HTMT 判别效度" },
    { slug: "cronbachs-alpha", labelVi: "Cronbach's Alpha", labelEn: "Cronbach's Alpha", labelZh: "Cronbach's α 信度" },
    { slug: "sample-size-determination-via-power-analysis", labelVi: "Phân tích Lực thống kê", labelEn: "Statistical Power Analysis", labelZh: "统计功效分析" },
  ],
  articles: [
    { slug: "research-gap", labelVi: "Xác lập Research Gap", labelEn: "Establishing Research Gaps", labelZh: "确立研究空白" },
    { slug: "mediating-variable", labelVi: "Biến Trung gian (Mediator)", labelEn: "Mediating Variable", labelZh: "中介变量 (Mediator)" },
    { slug: "moderating-variable", labelVi: "Biến Điều tiết (Moderator)", labelEn: "Moderating Variable", labelZh: "调节变量 (Moderator)" },
    { slug: "common-method-bias", labelVi: "Kiểm soát CMB", labelEn: "Controlling CMB", labelZh: "控制共同方法偏差" },
    { slug: "endogeneity", labelVi: "Xử lý Nội sinh", labelEn: "Addressing Endogeneity", labelZh: "内生性识别与治理" },
    { slug: "rebuttal-response-to-reviewers", labelVi: "Phản hồi Phản biện (R&R)", labelEn: "Response to Reviewers (R&R)", labelZh: "审稿意见回复 (R&R)" },
    { slug: "jars-quant-reporting-standards", labelVi: "Chuẩn JARS-Quant", labelEn: "JARS-Quant Standards", labelZh: "JARS-Quant 报告准则" },
  ],
  anatomy: [
    { slug: "imrad-structure", labelVi: "Cấu trúc IMRaD", labelEn: "IMRaD Structure", labelZh: "IMRaD 论文结构" },
    { slug: "research-gap", labelVi: "Khoảng trống Lý thuyết", labelEn: "Theoretical Research Gap", labelZh: "理论空白界定" },
    { slug: "desk-rejection-desk-reject", labelVi: "Chống Desk-Reject", labelEn: "Preventing Desk Rejection", labelZh: "防范编辑直接拒稿" },
    { slug: "spar-4-slr-protocol", labelVi: "Giao thức SPAR-4-SLR", labelEn: "SPAR-4-SLR Protocol", labelZh: "SPAR-4-SLR 综述协议" },
    { slug: "prisma-2020-statement", labelVi: "PRISMA 2020", labelEn: "PRISMA 2020", labelZh: "PRISMA 2020" },
    { slug: "jars-quant-reporting-standards", labelVi: "JARS-Quant", labelEn: "JARS-Quant", labelZh: "JARS-Quant 规范" },
  ],
  templates: [
    { slug: "research-proposal", labelVi: "Mẫu Đề cương Nghiên cứu", labelEn: "Research Proposal Blueprint", labelZh: "开题报告模板" },
    { slug: "imrad-structure", labelVi: "Dàn ý IMRaD Q1", labelEn: "IMRaD Manuscript Outline", labelZh: "IMRaD 论文提纲" },
    { slug: "finer-criteria", labelVi: "Tiêu chuẩn FINER", labelEn: "FINER Feasibility Criteria", labelZh: "FINER 选题评估标准" },
    { slug: "desk-rejection-desk-reject", labelVi: "Bảng kiểm Desk-Reject", labelEn: "Desk-Rejection Rubric", labelZh: "Desk-Reject 自查量表" },
    { slug: "manuscript-pre-submission-audit", labelVi: "Kiểm toán Trước nộp", labelEn: "Pre-Submission Audit", labelZh: "投稿前综合审计" },
    { slug: "statcheck-statistical-consistency", labelVi: "Nhất quán Statcheck APA", labelEn: "APA Statcheck Consistency", labelZh: "APA Statcheck 核验" },
  ],
};
