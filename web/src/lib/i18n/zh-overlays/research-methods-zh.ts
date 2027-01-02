import type { MethodGroupId } from "@/lib/research-methods-data";

export const METHOD_GROUP_ZH: Record<
  MethodGroupId,
  { name: string; desc: string }
> = {
  quantitative: {
    name: "定量研究与心理测量",
    desc: "问卷调查、结构方程模型（SEM）、多层次回归、量表心理测量与面板/时间序列分析。",
  },
  causal: {
    name: "因果推断与实验设计",
    desc: "RCT、DID、RDD、工具变量（2SLS）、合成控制法与倾向得分匹配设计。",
  },
  qualitative: {
    name: "质性研究方法",
    desc: "案例研究、扎根理论与 Gioia 方法、主题分析、现象学与网络民族志。",
  },
  mixed: {
    name: "混合与应用研究方法",
    desc: "定量与质性整合设计、行动研究、设计科学研究（DSR）与 Delphi 专家法。",
  },
  synthesis: {
    name: "证据综合与文献计量",
    desc: "系统综述（SLR）、范围综述（Scoping Review）、元分析与文献计量图谱。",
  },
  computational: {
    name: "计算社会科学与前沿方法",
    desc: "计算文本分析（NLP/LLM）、社会网络分析（SNA）、多主体建模（ABM）与 fsQCA。",
  },
};

export const METHOD_ZH: Record<string, { name: string; summary: string }> = {
  "survey-research": {
    name: "定量问卷调查研究",
    summary: "通过标准化问卷采集样本数据，检验理论假设、构念关系与群体特征差异。",
  },
  "cb-sem-pls-sem": {
    name: "结构方程模型（CB-SEM 与 PLS-SEM）",
    summary: "同时估计潜变量测量模型与结构路径关系，兼顾理论验证（CB-SEM）与预测导向建模（PLS-SEM）。",
  },
  "multivariate-multilevel-regression": {
    name: "多元与多层次回归（OLS、Logit、HLM）",
    summary: "处理连续、离散或嵌套层级数据结构，量化自变量对因变量的条件效应。",
  },
  "scale-development-psychometrics": {
    name: "量表开发与心理测量（EFA、CFA、IRT）",
    summary: "遵循严谨的题项生成、信效度检验与测量不变性评估流程，构建可靠构念量表。",
  },
  "panel-time-series": {
    name: "面板数据与时间序列分析",
    summary: "结合截面与时间维度信息，控制个体异质性并捕捉动态滞后效应。",
  },
  "randomized-controlled-trials": {
    name: "随机对照试验（RCT）",
    summary: "通过随机分配消除选择性偏误，被视为识别因果效应最有力的设计之一。",
  },
  "difference-in-differences": {
    name: "双重差分法（DID）",
    summary: "比较处理组与对照组在政策干预前后的趋势变化差异，识别平均处理效应（ATT）。",
  },
  "regression-discontinuity-design": {
    name: "断点回归设计（RDD）",
    summary: "利用外生临界阈值两侧样本的局部随机性，估计局部平均处理效应（LATE）。",
  },
  "instrumental-variables-2sls": {
    name: "工具变量法（IV / 2SLS）",
    summary: "借助满足相关性与排他性约束的外生工具变量，缓解遗漏变量、双向因果等内生性问题。",
  },
  "synthetic-control-matching": {
    name: "合成控制法与匹配法（SCM 与 PSM）",
    summary: "通过加权组合或倾向得分构建高质量反事实对照组，评估宏观政策或个体干预效果。",
  },
  "case-study-research": {
    name: "案例研究（Yin / Eisenhardt）",
    summary: "深入真实情境开展单案例或多案例比较，解答“如何（How）”与“为何（Why）”的机制问题。",
  },
  "gioia-grounded-theory": {
    name: "扎根理论与 Gioia 方法",
    summary: "通过三层数据结构（一阶概念 → 二阶主题 → 聚合维度）从质性数据归纳构建新理论。",
  },
  "thematic-content-analysis": {
    name: "主题分析与内容分析",
    summary: "系统编码访谈文本、文档或媒体内容，提炼核心模式与潜在意义主题。",
  },
  "phenomenology-narrative": {
    name: "现象学与叙事研究",
    summary: "聚焦受访者的生活经验与意义建构过程，深度还原主观体验结构。",
  },
  "ethnography-netnography": {
    name: "民族志与网络民族志（Netnography）",
    summary: "通过长期参与式观察或线上社群沉浸式研究，揭示文化规范与群体互动逻辑。",
  },
  "mixed-methods-research": {
    name: "混合研究方法（Mixed-Methods）",
    summary: "有机结合定量与质性证据（收敛、解释性序列或探索性序列），提升结论深度与效度。",
  },
  "action-design-science-research": {
    name: "行动研究与设计科学研究（DSR）",
    summary: "通过构建、迭代与评估人工制品或组织干预方案，同时解决实践问题并贡献理论知识。",
  },
  "delphi-expert-consensus": {
    name: "德尔菲专家共识法（Delphi）",
    summary: "通过多轮匿名专家问卷与反馈收敛，形成指标体系、权重判断或前瞻性共识。",
  },
  "systematic-literature-review": {
    name: "系统文献综述（SLR）",
    summary: "严格遵循 PRISMA 2020 透明检索、纳排标准与偏倚评估流程，全面综合既有研究证据。",
  },
  "scoping-review": {
    name: "范围综述（Scoping Review / JBI PCC）",
    summary: "基于 PCC 框架界定宽泛研究领域的概念边界、研究分布与知识缺口。",
  },
  "meta-analysis": {
    name: "元分析（Meta-Analysis）",
    summary: "定量合并多项独立研究的效应量，评估整体效应大小、异质性（I²、τ²）与发表偏倚。",
  },
  "bibliometric-analysis": {
    name: "文献计量分析（Bibliometric Analysis）",
    summary: "基于 Scopus/WoS 元数据开展共被引、关键词共现与演进图谱分析，刻画学科知识结构。",
  },
  "computational-text-nlp": {
    name: "计算文本分析（NLP 与 LLM 标注）",
    summary: "应用自然语言处理、主题模型与大语言模型辅助大规模文本分类与情感测量。",
  },
  "social-network-analysis": {
    name: "社会网络分析（SNA）",
    summary: "通过中心度、密度与社区结构指标，揭示节点关系拓扑及其对信息与行为的影响。",
  },
  "agent-based-modeling": {
    name: "多主体建模与仿真（ABM）",
    summary: "在计算机环境中模拟异质性个体交互规则，探索宏观涌现现象与政策情景。",
  },
  "fsqca-configurational": {
    name: "模糊集定性比较分析（fsQCA）",
    summary: "基于集合论视角识别引致结果的多重等效条件组态（Equifinality）与非对称因果关系。",
  },
  "necessary-condition-analysis": {
    name: "必要条件分析（NCA）",
    summary: "识别实现目标结果不可或缺的“必备瓶颈条件（must-have）”，弥补回归与 SEM 平均补偿逻辑的局限。",
  },
  "double-causal-ml": {
    name: "因果机器学习与双重机器学习（DoubleML / Causal Forests）",
    summary: "融合计量因果识别与机器学习算法，控制高维非线性混杂并稳健估计异质性处理效应（CATE）。",
  },
  "discrete-choice-conjoint": {
    name: "离散选择实验与联合分析（DCE / Conjoint）",
    summary: "基于随机效用理论设计多属性选择情景，精准量化属性边际效用与消费者支付意愿（WTP）。",
  },
  "latent-class-profile-analysis": {
    name: "潜在类别与潜在剖面分析（LCA / LPA / FIMIX-PLS）",
    summary: "以个体为中心识别隐藏在总体中的异质性子群体，广泛用于市场细分与 SEM 未观测异质性审计。",
  },
  "bayesian-modeling": {
    name: "贝叶斯建模与推断（Bayesian / MCMC）",
    summary: "结合先验分布与实证似然获得完整后验分布与可信区间，突破传统 p 值零假设检验局限。",
  },
  "q-methodology": {
    name: "Q 方法论（Q-Methodology）",
    summary: "通过强迫正态排序（Q-sort）与按人因子分析，系统揭示利益相关者的多元主观观点结构。",
  },
};

export interface MethodDetailZh {
  sampleAndData: string;
  benchmark: string;
  aiBreakthrough: string;
  q1Pitfalls: string[];
  reportingChecklist: string[];
}

export const METHOD_DETAIL_ZH: Record<string, MethodDetailZh> = {
  "survey-research": {
    sampleAndData: "通常需 n ≥ 200–400 份有效问卷；推荐分时点（time-lagged）或多源采集以缓解 CMB，并预留 15%–25% 样本缓冲以过滤机器人与敷衍作答。",
    benchmark: "Cronbach's α / ω ≥ 0.70；CMB 检验（全共线性 VIF < 3.3 或标记变量法，不可仅报 Harman）；无回应偏差与多指标机器人筛查。",
    aiBreakthrough: "AI 全面重塑总调查误差（TSE）周期：自动审计题项措辞与硅基抽样预测试、防御 LLM 问卷机器人、Isolation Forest 异常筛查及人工校验开放题编码。",
    q1Pitfalls: [
      "严禁使用合成/硅基样本（Silicon Sample）替代或掺入真实受访者进行实证假设检验——此类数据造假将导致撤稿。",
      "2025–2026 年的 LLM 机器人已能轻易通过基础注意力检验题，必须联合蜜罐字段、作答时长、直线作答、马氏距离与本地化开放题多层防御。",
      "不可仅依赖 Harman 单因子检验应对 CMB，且须按 COPE/AAPOR 标准透明披露 AI 辅助环节。",
    ],
    reportingChecklist: [
      "清晰说明抽样框、发放渠道、受访激励与调研起止时间。",
      "汇报完整数据清洗漏斗：点击量、回收量、各类剔除量（机器人/LLM、极速作答、直线作答、注意力题失败）及最终有效样本量 n。",
      "披露跨文化回译流程（Back-Translation）与正式发放前的认知预测试/小样本试测结果。",
      "标注全部原始量表出处并报告早期与晚期样本无回应偏差检验。",
      "结合程序控制与进阶统计检验控制 CMB（全共线性 VIF < 3.3 或标记变量法）。",
      "按 COPE/AAPOR 规范透明披露 AI 辅助环节（措辞审计、清洗脚本、开放题编码人工校验 κ/F1），并声明 100% 实证数据来自真实受访者。",
    ],
  },
  "cb-sem-pls-sem": {
    sampleAndData: "PLS-SEM 按逆平方根法计算（通常 n ≥ 150–250）；CB-SEM 建议 n ≥ 250–300 且符合正态性，满足 N:q ≥ 5–10:1。",
    benchmark: "HTMT < 0.85（含 95% CI 上限）；AVE ≥ 0.50；CR ∈ [0.70, 0.95]；VIF < 3.3；PLSpredict / CVPAT 或 CFI ≥ 0.95、RMSEA ≤ 0.06。",
    aiBreakthrough: "AI 消除 R（seminr/lavaan）与 Mplus 编程门槛，一键打通 HTMT 区间、PLSpredict/CVPAT、高斯 Copula、FIMIX-PLS、MICOM 三步检验与 NCA/fsQCA 联动。",
    q1Pitfalls: [
      "严禁借助 AI 依据 p 值反复增删结构路径（HARKing / p-hacking）或缺乏理论依据地随意删减题项。",
      "切勿在未核对原始软件输出表的情况下直接套用 AI 生成的系数与置信区间解读。",
      "横截面 SEM 不可过度宣称严格因果，必须补充高斯 Copula 内生性检验与异质性审计（FIMIX-PLS / MICOM）。",
    ],
    reportingChecklist: [
      "严谨论证选择 PLS-SEM 或 CB-SEM 及反映型（Mode A）/形成型（Mode B / CTA-PLS）设定的理论依据。",
      "完整报告外部载荷（≥ 0.708）、CR（ρ_c/ρ_a）、AVE（≥ 0.50）与 HTMT 95% Bootstrap 置信区间。",
      "报告内部 VIF（< 3.3）、10,000 次 BCa Bootstrap 路径检验、效应量 f² 及中介/调节机制分解。",
      "呈现样本外预测评估（PLSpredict 对比 LM 基准与 CVPAT；CB-SEM 汇报 CFI/TLI/RMSEA/SRMR）。",
      "补充 R&R 稳健性套件：高斯 Copula 内生性、二次非线性检验、FIMIX-PLS 异质性与 MGA 前置 MICOM 三步检验。",
      "注明统计软件版本号、算法设定，并透明披露脚本编写与制表阶段的 AI 辅助边界。",
    ],
  },
  "multivariate-multilevel-regression": {
    sampleAndData: "多元 OLS 建议 n ≥ 104 + k；多层次 HLM 需至少 30 个二层群组且每组 ≥ 10–15 个样本，并检验 ICC(1) 与设计效应 DEFF。",
    benchmark: "VIF < 5（严格 < 3.3）；HC3 / 聚类稳健标准误；非线性 Logit 汇报 AME；HLM 报告 ICC、DEFF、中心化规则与 Oster 稳健性边界。",
    aiBreakthrough: "融合可解释计量回归（OLS/Logit AME/HLM）与机器学习诊断（Double-Selection LASSO、SHAP 非线性排查、sensemakr 与设定曲线），一键生成出版级表格。",
    q1Pitfalls: [
      "将干预后中介变量或碰撞变量误纳为控制变量（Bad Controls），导致核心系数严重偏误甚至符号反转。",
      "借助 AI 运行逐步回归（Stepwise）或以 p < 0.05 为导向挑选控制变量组合（p-hacking）。",
      "忽略组织/群组嵌套结构（ICC ≥ 0.05）直接运行普通 OLS，或将 SHAP 特征重要性误当作因果效应。",
    ],
    reportingChecklist: [
      "逐一给出所有控制变量的理论与 Causal DAG 依据，排除坏控制变量（Bad Controls）。",
      "报告 VIF、异方差检验及与抽样/干预层级匹配的 HC3 或聚类稳健标准误。",
      "非线性模型（Logit/Probit/计数）同步汇报平均边际效应（AME）与 95% 置信区间。",
      "多层次 HLM 汇报零模型 ICC(1)、DEFF、二层群组数（≥ 30）、组均值/总均值中心化规则及 AIC/BIC。",
      "补充 Oster (2019) 系数稳定性边界（sensemakr）或多元设定曲线稳健性检验。",
      "透明披露脚本自动化（fixest/lme4/modelsummary）与 SHAP 探索诊断中的 AI 辅助范围。",
    ],
  },
  "scale-development-psychometrics": {
    sampleAndData: "至少需要 2–3 组独立样本（探索样本 EFA n ≥ 200、验证样本 CFA/IRT n ≥ 250–300、法理与增量效度样本 n ≥ 150），配合 5–10 位领域专家内容评估。",
    benchmark: "I-CVI ≥ 0.78、Colquitt p_sa ≥ 0.82 / c_sv ≥ 0.61；Horn 平行分析 + 斜交 EFA；独立样本 CFA（CFI ≥ 0.95、RMSEA ≤ 0.06、ω ≥ 0.70、HTMT < 0.85）及跨群组标量不变性。",
    aiBreakthrough: "融合语义嵌入（Sentence Embeddings）在调研前识别构念混淆（Jangle 谬误），并串联 Parallel Analysis → MLR CFA → IRT GRM → 测量不变性全流程可复现代码。",
    q1Pitfalls: [
      "严禁在同一份样本上连续运行 EFA 与 CFA——必须拆分为独立样本以防严重过拟合。",
      "不可用 LLM 替代人类专家完成正式内容效度评估，更不可使用合成受访者估计因子载荷或 IRT 参数。",
      "切勿仅汇报 Cronbach's α；须同步报告 McDonald's ω、HTMT 及超越既有量表的增量效度（ΔR²）。",
    ],
    reportingChecklist: [
      "明确构念理论边界、维度结构，并提供排除 Jangle 谬误的语义与文献依据。",
      "报告人类专家/评审定量内容效度（I-CVI / S-CVI 或 Colquitt p_sa、c_sv）。",
      "严格区分独立 EFA 样本（Horn 平行分析 + 斜交旋转）与 CFA 样本（MLR/WLSMV、ω、AVE、HTMT）。",
      "补充 IRT 等级反应模型（GRM）与跨群组测量不变性（形态 → 度量 → 标量：ΔCFI ≤ 0.010）。",
      "检验法理效度与超越邻近成熟量表的增量效度（ΔR²）。",
      "透明披露题项草拟与语义嵌入初筛中的 AI 辅助范围，声明 100% 专家与实证样本均为真实人类。",
    ],
  },
  "panel-time-series": {
    sampleAndData: "微观面板（大 N 短 T，如 N ≥ 50 × T = 5–15）：双向 FE 或折叠 System GMM；宏观/长时序面板（T ≥ 25–50）：二阶单位根（CIPS）与 ARDL/CS-ARDL。",
    benchmark: "Pesaran CD 与 Wooldridge 检验；System GMM 须同时满足 AR(1) p < 0.05、AR(2) p > 0.05、Hansen J ∈ [0.10, 0.90]、工具变量数 ≤ N 及 Bond 区间；ML 预测须采用滚动/扩展窗口。",
    aiBreakthrough: "AI 从两大前沿赋能面板与时序研究：（1）经人工校验的 LLM 从年报/电话会提取全新企业年度变量；（2）严格按滚动/扩展窗口对比计量基准与机器学习样本外预测精度。",
    q1Pitfalls: [
      "严禁对时间序列或面板数据使用随机拆分（Look-Ahead Bias 未来信息泄漏），必须采用滚动或扩展窗口验证。",
      "短 T 面板直接将滞后被解释变量放入固定效应会引发 Nickell 偏误；System GMM 未折叠工具变量会导致 Hansen J 虚高（p = 1.000）。",
      "忽略截面相关性（Pesaran CD）或跨期共同冲击，未使用双向聚类或 Driscoll-Kraay 稳健标准误。",
    ],
    reportingChecklist: [
      "透明披露样本维度（N、T、平衡/非平衡）及 1%–99% 缩尾规则。",
      "报告 Pesaran CD、Wooldridge 序列相关与异方差检验及对应双向聚类或 Driscoll-Kraay 标准误。",
      "动态面板完整汇报 AR(1)、AR(2)、Hansen J、工具变量数量（≤ N）及 Bond 区间对照。",
      "长时序/宏观面板汇报二阶单位根（CIPS）、最优滞后阶与协整检验（ARDL Bounds / Westerlund）。",
      "机器学习预测须采用时间序滚动/扩展窗口，并报告样本外 R² 与 Diebold-Mariano 检验。",
      "透明披露数据清洗、年报文本指标人工校验与辅助预测中的 AI 使用边界。",
    ],
  },
  "randomized-controlled-trials": {
    sampleAndData: "依效应量 Cohen's d 或交互效应模拟功效（中等效应通常每组 n ≥ 65–100，含 15% 注意力与流失缓冲）；结合 CUPED / Lin (2013) 可缩减 20%–50% 样本需求。",
    benchmark: "随机化平衡表与 SRM 检验；后置操纵检验（防 EDE）；Lin (2013) / CUPED 稳健 ATE；ITT 与 LATE 同步报告；因果森林须附预注册与 omnibus 校准检验。",
    aiBreakthrough: "AI 从三大维度升级 RCT：（1）严控实验组与对照组刺激材料的长度与语调对等；（2）借助 CUPED/Lin (2013) 显著缩减方差；（3）通过诚实因果森林（grf）无偏挖掘异质性处理效应（CATE）。",
    q1Pitfalls: [
      "未事前预注册（OSF/AsPredicted）即使用因果森林或手工切分子样本搜寻显著异质性（p-hacking）。",
      "将操纵检验置于主因变量 Y 之前诱发实验者需求效应（EDE），或令实验组刺激材料明显长于对照组。",
      "在 CUPED/Lin 调整中误纳干预后变量，或擅自剔除不依从样本破坏随机性（必须报告 ITT）。",
    ],
    reportingChecklist: [
      "注明预注册编号（OSF/AsPredicted/AEA）并在附录完整披露全部实验刺激材料。",
      "汇报随机化平衡表（联合 F 检验）、样本比例失配检验（SRM χ²）与差异化流失检验（Lee Bounds）。",
      "将操纵检验置于主因变量之后以防范实验者需求效应，并报告通过率。",
      "同时报告未调整均值差与严格事前变量的 Lin (2013)/CUPED 调整 ATE（HC2/HC3 标准误）。",
      "不完全依从时同步汇报 ITT 与 2SLS LATE；多因变量须执行 Holm/Romano-Wolf 多重检验校正。",
      "若应用因果森林挖掘 CATE，须报告 omnibus 校准检验并透明披露 AI 辅助环节。",
    ],
  },
  "difference-in-differences": {
    sampleAndData: "处理组与对照组需覆盖政策前至少 3–5 期及政策后多期观测，建议总个体数 ≥ 30–50，且在政策实施层级聚类标准误。",
    benchmark: "交错实施须报告 Goodman-Bacon 分解与 Callaway-Sant'Anna / Sun-Abraham / SDID；附动态事件研究图、HonestDiD 崩塌阈值 M̄* 及 500 次安慰剂检验。",
    aiBreakthrough: "AI 将现代交错 DID 套件（Bacon 分解 → CS/SA/SDID → HonestDiD → DoubleML DID + 500 次置换安慰剂）整合为一键可复现流程。",
    q1Pitfalls: [
      "在多期交错政策冲击下直接套用传统 TWFE，受“负权重问题”污染导致系数严重偏误甚至反向。",
      "纳入受政策影响的时变控制变量（Bad Controls）——DID 仅应控制事前固定特征。",
      "仅凭事前某期 p > 0.05 即宣称平行趋势成立，而未报告 HonestDiD 敏感性崩塌阈值 M̄*。",
    ],
    reportingChecklist: [
      "清晰披露政策实施时间分布、对照组界定（永未处理 vs 尚未处理）及 Goodman-Bacon 分解权重。",
      "并列报告异质性稳健估计量（Callaway-Sant'Anna / Sun-Abraham / 合成 DID）与传统 TWFE 对照。",
      "呈现事前至少 3 期的动态事件研究图及 HonestDiD 平行趋势敏感性崩塌值 M̄*。",
      "核查所有控制变量均为严格事前变量，并在政策分配层级聚类稳健标准误。",
      "补充 500 次以上空间置换安慰剂、时间安慰剂与 SUTVA 溢出检验。",
      "透明披露脚本自动化与 DoubleML DID 交叉拟合中的 AI 辅助环节。",
    ],
  },
  "regression-discontinuity-design": {
    sampleAndData: "需精确观测驱动变量（Running Variable）且在临界阈值附近具备充足局部有效样本。",
    benchmark: "McCrary 密度检验排除人为操纵；协变量在断点处连续性检验；多种带宽（MSE-optimal）与多项式阶数稳健性。",
    aiBreakthrough: "AI 辅助识别自然断点规则、批量运行 rdrobust 带宽敏感性与局部随机化检验脚本。",
    q1Pitfalls: [
      "使用高阶全局多项式（p ≥ 3）拟合断点容易产生严重边界伪跳变（Gelman & Imbens, 2019）。",
      "未检验个体是否围绕阈值进行策略性操纵（Sorting）。",
    ],
    reportingChecklist: [
      "明确界定断点处局部平均处理效应 (LATE) 并区分精确/模糊断点。",
      "报告 CJM / rddensity 密度连续性检验 (p >= 0.10) 与基线协变量平滑检验。",
      "采用局部线性 (p = 1)、MSE 最优带宽与稳健偏误校正置信区间 (rdrobust)。",
      "提供多带宽网格 (0.5h-1.5h)、Donut-hole 检验与安慰剂断点结果。",
      "对比二次多项式 (p = 2) 与核函数敏感性，离散变量时补充局部随机化检验。",
      "透明披露 AI 仅辅助脚本与图表排版，所有估计均由 R/Stata 独立复现。",
    ],
  },
  "instrumental-variables-2sls": {
    sampleAndData: "大样本截面或面板数据（通常 n ≥ 300+），需具备外生冲击、地理/历史或 Shift-Share 工具变量。",
    benchmark: "第一阶段 Kleibergen-Paap F ≥ 10（或 Anderson-Rubin 弱工具稳健检验）；排他性约束理论与证伪检验。",
    aiBreakthrough: "利用 LLM 梳理文献中的高频外生工具变量并执行 Conley 近似外生性敏感性分析。",
    q1Pitfalls: [
      "弱工具变量（F < 10）会放大 2SLS 偏误并导致置信区间失真。",
      "排他性约束（Exclusion Restriction）仅靠口头宣称，缺乏证伪检验或 Conley 边界分析。",
    ],
    reportingChecklist: [
      "完整呈现 OLS、简化式、第一阶段与 2SLS 结果及 Olea-Pflueger 有效 F 值。",
      "必报弱工具稳健的 Anderson-Rubin (AR) 或 tF 校正置信区间 (Lee 等, 2022)。",
      "通过理论、零一阶段安慰剂或 Conley 近似外生边界论证排他性约束。",
      "份额移动工具报告 Rotemberg 权重与 AKM 标准误；评审宽松度采用 UJIVE。",
      "刻画依从者特征并合理解释 2SLS (LATE) 与 OLS 系数差异。",
      "透明声明 AI 仅用于诊断脚本脚手架，未进行自动化工具变量数据挖掘。",
    ],
  },
  "synthetic-control-matching": {
    sampleAndData: "SCM 适用于 1 个或少数处理单元 + 15–50 个对照池及较长事前周期；PSM 需充足共同支撑域。",
    benchmark: "事前拟合均方预测误差（RMSPE）极低；时间与空间安慰剂检验；PSM 需报告匹配后标准偏差 < 10%。",
    aiBreakthrough: "结合 Synthetic DID 与机器学习倾向得分（GBM/Random Forest）提升反事实权重匹配精度。",
    q1Pitfalls: [
      "将 PSM 误认为可以消除未观测混杂变量（PSM 仅平衡可观测协变量）。",
      "SCM 缺乏充分的事前拟合周期或遗漏空间安慰剂比值检验。",
    ],
    reportingChecklist: [
      "公开对照池筛选标准、最优权重表及空间溢出 (SUTVA) 剔除理由。",
      "呈现真实与合成轨迹图、事前 RMSPE 及空间/时间安慰剂排列检验 p 值。",
      "补充留一对照单元敏感性检验，并与增强合成控制 (ASCM) 或 SDID 交叉验证。",
      "微观匹配 (CEM/熵平衡/PSM) 须附 Love Plot，确保全部 |SMD| < 0.10。",
      "严格仅按事前变量匹配，并报告 Rosenbaum 或 Sensemakr 不可观测混杂边界。",
      "透明披露 AI 仅辅助代码与绘图，所有权重优化均在 R/Stata 中独立完成。",
    ],
  },
  "case-study-research": {
    sampleAndData: "单案例深度纵向追踪或 4–10 个极化/对比案例（Eisenhardt 范式），配合 20–40+ 份访谈与内部文档。",
    benchmark: "多源三角互证（访谈 + 档案 + 观察）；案例研究方案与证据链完整；清晰界定理论复制逻辑。",
    aiBreakthrough: "AI 快速整合数百页年报与访谈纪要，自动构建跨案例对比矩阵与时间线事件表。",
    q1Pitfalls: [
      "将案例研究写成“企业故事叙述”，缺乏跨案例复制逻辑与理论命题提炼。",
      "单一依赖访谈记录而缺乏档案或实地观察的三角互证。",
    ],
    reportingChecklist: [
      "明确案例遴选的理论抽样标准（极化案例/关键案例）。",
      "列出数据来源清单（访谈人数、时长、档案页数）与三角互证矩阵。",
      "呈现清晰的证据链表格并讨论竞争性解释。",
    ],
  },
  "gioia-grounded-theory": {
    sampleAndData: "通常需 20–35 场半结构化深度访谈，直至达到理论饱和（连续 2–3 场无新概念涌现）。",
    benchmark: "完整呈现三层数据结构图（1st-order → 2nd-order → Aggregate Dimensions）；受访者原话佐证充分。",
    aiBreakthrough: "AI 辅助初始开放编码、对比不同编码员一致性并快速检索支撑各二阶主题的原话引文。",
    q1Pitfalls: [
      "仅有静态三层数据结构图，缺乏展示维度间动态机制的“涌现过程模型（Grounded Model）”。",
      "全权交由 LLM 自动归纳主题而丧失研究者的理论敏感度与迭代反思。",
    ],
    reportingChecklist: [
      "完整呈现 Gioia 三层数据结构图与受访者原话佐证表。",
      "记录理论饱和节点与双人独立编码核查过程。",
      "构建由数据结构推导出的动态理论过程模型。",
    ],
  },
  "thematic-content-analysis": {
    sampleAndData: "15–30 场访谈文本、开放式问卷回答或数百至数千条媒体/社媒文档。",
    benchmark: "清晰编码手册（Codebook）；编码员间信度 Krippendorff's α ≥ 0.80 或 Cohen's κ ≥ 0.75。",
    aiBreakthrough: "以“人工黄金标准子集 + LLM 批量辅助编码”显著扩大语料规模，同时保持可审计的信度指标。",
    q1Pitfalls: [
      "混淆反思性主题分析（Braun & Clarke）与实证内容分析的认识论标准。",
      "将 LLM 标注直接当作真值而未在人工抽样子集上验证信度。",
    ],
    reportingChecklist: [
      "明确分析范式（归纳/演绎）并附完整编码手册（Codebook）。",
      "内容分析须报告双人独立编码的一致性系数（α 或 κ）。",
      "如采用 LLM 辅助编码，须公开提示词版本与人工验证集指标。",
    ],
  },
  "phenomenology-narrative": {
    sampleAndData: "同质性小样本深度访谈（IPA 通常 6–12 人，叙事研究 8–15 人，每人可多轮深访）。",
    benchmark: "深度阐释主观生活经验；反思性备忘录（Reflexivity）与成员核查（Member Checking）透明完整。",
    aiBreakthrough: "AI 协助高精度语音转写、叙事时间线梳理与情感转折点标注，研究者聚焦深度现象学阐释。",
    q1Pitfalls: [
      "将现象学退化为浅层频次统计，失去对生活经验本质结构的深度阐释。",
      "遗漏研究者悬置（Epoche）与立场反思声明。",
    ],
    reportingChecklist: [
      "说明哲学取向（描述性 Husserl 或阐释性 Heidegger/IPA）。",
      "提供详尽的悬置与研究者反思性说明。",
      "运用丰富的原话深描（Thick Description）呈现个体体验共性与差异。",
    ],
  },
  "ethnography-netnography": {
    sampleAndData: "持续数月至一年的田野笔记、社群帖子/评论语料及核心成员深度访谈。",
    benchmark: "长期沉浸式田野记录；严格遵循线上社群隐私匿名化与知情同意伦理规范（Kozinets 准则）。",
    aiBreakthrough: "结合 NLP 主题聚类与多模态内容分析，高效提炼海量线上社群讨论中的文化符号与规范。",
    q1Pitfalls: [
      "直接照搬线上用户原话而未做防检索匿名化改写，引发严重伦理合规风险。",
      "缺乏长期沉浸记录，仅短期抓取评论即自称网络民族志。",
    ],
    reportingChecklist: [
      "说明田野进入方式、沉浸时长与伦理匿名化（Cloaking）策略。",
      "披露田野笔记规模、观察记录与核心成员深访情况。",
      "清晰阐释社群文化符号、仪式规范与研究者角色。",
    ],
  },
  "mixed-methods-research": {
    sampleAndData: "同时满足定量分支（n ≥ 200+）与质性分支（15–25 场访谈）的独立质量与样本标准。",
    benchmark: "明确整合设计类型（收敛/解释性序列/探索性序列）；呈现联合展示表（Joint Display）说明元推论。",
    aiBreakthrough: "AI 辅助将质性访谈发现快速转化为定量量表题项，或定位定量异常值供质性深挖解释。",
    q1Pitfalls: [
      "定量与质性两块内容“各写各的”，缺乏真正的整合节点与元推论（Meta-inferences）。",
      "其中一个分支流于形式，未达到独立发表级的方法严谨度。",
    ],
    reportingChecklist: [
      "明确标注混合设计类型、权重优先级与整合时机。",
      "必须附带联合展示表（Joint Display）说明证实、拓展或分歧。",
      "分别满足定量效度与质性可信度基准。",
    ],
  },
  "action-design-science-research": {
    sampleAndData: "多轮迭代开发日志、组织干预前后绩效指标及利益相关者评估反馈。",
    benchmark: "完整闭环（问题识别 → 人工制品构建 → 真实情境评估 → 提炼可迁移设计原则）；符合 Hevner 7 准则。",
    aiBreakthrough: "借助生成式 AI 快速构建系统原型、模拟多场景用户测试并自动汇总迭代评估证据。",
    q1Pitfalls: [
      "停留在“技术系统开发报告”，未提炼出可跨情境迁移的理论设计原则。",
      "缺乏真实组织环境中的严谨评估与对比基线。",
    ],
    reportingChecklist: [
      "对照 Hevner 7 准则与 FEDS 评估框架说明构建—评估闭环。",
      "汇报实验室基准测试与真实情境评估双重证据。",
      "明确提炼可迁移的 Design Principles（Gregor et al., 2020）。",
    ],
  },
  "delphi-expert-consensus": {
    sampleAndData: "15–30 位具备明确遴选标准的领域资深专家，需控制轮次间专家流失率 < 20%。",
    benchmark: "2–3 轮匿名反馈；共识阈值明确（IQR ≤ 1.0、Kendall's W 显著或 ≥ 75% 专家认同）。",
    aiBreakthrough: "AI 辅助综合首轮开放式专家意见、提炼结构化指标条目并生成各轮匿名统计反馈摘要。",
    q1Pitfalls: [
      "事前未定义共识与终止标准，导致轮次决定显得随意。",
      "未保持专家匿名性引发权威主导偏差（Bandwagon Effect）。",
    ],
    reportingChecklist: [
      "披露专家遴选资质、样本规模与各轮次回收保留率。",
      "事前设定共识阈值（中位数、IQR、赞同比例与 Kendall's W）。",
      "逐轮汇报条目修订、剔除与收敛轨迹。",
    ],
  },
  "systematic-literature-review": {
    sampleAndData: "系统检索 Scopus、WoS 等至少 2–3 个核心数据库，经纳排后通常深度综合 40–150 篇核心文献。",
    benchmark: "严格遵循 PRISMA 2020 流程图与 27 项清单；双人独立筛选与偏倚风险评估（RoB）。",
    aiBreakthrough: "使用主动学习工具（ASReview）与 LLM 辅助初筛摘要及结构化数据提取，辅以人工全量复核。",
    q1Pitfalls: [
      "检索式过于窄化或未做种子文献检验，导致核心经典文献大面积遗漏。",
      "仅罗列文献摘要而非基于 TCCM / ADO 框架进行批判性综合与议程构建。",
    ],
    reportingChecklist: [
      "公开精确布尔检索式、数据库名单与检索日期（PRISMA-S）。",
      "呈现 PRISMA 2020 流程图、双人筛选 κ 值与偏倚风险评估表。",
      "构建理论综合框架并提出可检验的未来研究命题。",
    ],
  },
  "scoping-review": {
    sampleAndData: "覆盖学术期刊与灰色文献的宽泛检索集，重点绘制主题、方法与地域分布图谱。",
    benchmark: "遵循 PRISMA-ScR 清单与 JBI PCC（群体-概念-情境）框架；清晰绘制研究版图与知识空白。",
    aiBreakthrough: "AI 加速海量跨学科文献的主题分类与证据缺口矩阵（Evidence Gap Map）构建。",
    q1Pitfalls: [
      "将 Scoping Review 与旨在评估干预疗效的 SLR 混为一谈。",
      "缺乏清晰的概念边界定义与结构化数据提取表。",
    ],
    reportingChecklist: [
      "依据 JBI PCC 明确研究范围并遵循 PRISMA-ScR 22 项清单。",
      "呈现结构化数据提取表与二维证据缺口矩阵。",
      "清晰区分既有研究密集区与亟待填补的知识空白。",
    ],
  },
  "meta-analysis": {
    sampleAndData: "至少 15–30 项独立实证研究，需提取标准化效应量（r、d、OR）及其样本量/标准误。",
    benchmark: "随机效应模型合并效应量；报告异质性（I²、Q、τ²）、发表偏倚（漏斗图、Egger、Trim-and-Fill）及调节分析。",
    aiBreakthrough: "AI 辅助从论文表格提取相关系数与样本量（须人工二次核验），并自动生成 R (metafor) 森林图脚本。",
    q1Pitfalls: [
      "在异质性极高（I² > 75%）的情况下仍使用固定效应模型合并效应量。",
      "忽视同一篇文章多效应量的嵌套依赖性，人为夸大自由度。",
    ],
    reportingChecklist: [
      "公开效应量转换公式与纳入文献编码表（含样本量与效应量）。",
      "报告随机效应合并值、95% CI、Q、I²、τ² 与预测区间。",
      "提供发表偏倚检验（漏斗图 + Egger + Trim-and-Fill）及调节变量分析。",
    ],
  },
  "bibliometric-analysis": {
    sampleAndData: "Scopus 或 WoS 导出的 300–5,000+ 篇结构化题录元数据（含完整参考文献字段）。",
    benchmark: "清洗合并同义关键词与作者名；结合绩效分析与科学图谱（共被引、文献耦合、主题演进）而非单纯堆砌图表。",
    aiBreakthrough: "AI 辅助解释聚类标签内涵、整合 Bibliometrix/VOSviewer 指标并提炼前沿研究议程。",
    q1Pitfalls: [
      "未做同义词清洗导致同一概念被拆成多个碎片节点。",
      "通篇只做软件默认图表罗列，缺乏深度理论解读，极易被 Q1 期刊直接桌面拒稿。",
    ],
    reportingChecklist: [
      "说明数据库选择理由、检索式与去重/同义词清洗规则。",
      "结合绩效指标与共被引/文献耦合/主题演进图谱。",
      "由聚类结果提炼出具有理论价值的未来研究议程。",
    ],
  },
  "computational-text-nlp": {
    sampleAndData: "数千至数百万条财报文本、专利、社媒帖子或客户评论语料，配合随机抽样的人工校验集。",
    benchmark: "必须在人工标注黄金验证集（n ≥ 200–500）上报告 Precision / Recall / Macro-F1 及 Prompt 版本锁定。",
    aiBreakthrough: "以 LLM 零样本/少样本标注与语义嵌入取代传统词袋词典，大幅提升复杂构念的文本测量效度。",
    q1Pitfalls: [
      "未经人工黄金集验证就直接把 LLM 分类结果放入下游回归模型。",
      "未锁定模型版本与温度参数（temperature = 0），导致研究无法复现。",
    ],
    reportingChecklist: [
      "在随机人工黄金集（n ≥ 200–500）上汇报 Macro-F1、Precision/Recall 与 κ。",
      "归档完整 Prompt 模板、模型版本号与随机种子。",
      "下游因果回归须考虑文本测量误差校正（如 DSL）。",
    ],
  },
  "social-network-analysis": {
    sampleAndData: "完整的节点-边关系矩阵（企业联盟、供应链、合著网络或组织内部沟通网络）。",
    benchmark: "明确网络边界与关系定义；检验结构洞/中心度指标并用 ERGM 或 QAP 处理网络观测非独立性。",
    aiBreakthrough: "结合图神经网络（GNN）与 LLM 从非结构化新闻/公告文本中自动抽取实体关系网络。",
    q1Pitfalls: [
      "无视网络关系的非独立性直接运行传统 OLS 检验，导致标准误严重失真。",
      "网络边界界定不清，遗漏关键外围节点扭曲中心度排名。",
    ],
    reportingChecklist: [
      "清晰界定节点集合、边权重/方向与网络边界划分标准。",
      "报告网络宏观指标（密度、聚类系数）与微观中心度/结构洞指标。",
      "采用 QAP / ERGM / SAOM 处理网络结构依赖性。",
    ],
  },
  "agent-based-modeling": {
    sampleAndData: "微观主体决策规则（源于理论或实证调查）+ 宏观校准基准数据 + 数百次蒙特卡洛仿真运行。",
    benchmark: "遵循 ODD 协议完整记录模型；开展参数敏感性扫描（Sensitivity Analysis）及经验数据校准验证。",
    aiBreakthrough: "引入 LLM 驱动的生成式智能体（Generative Agents），模拟具备自然语言推理能力的异质性市场主体。",
    q1Pitfalls: [
      "缺乏实证校准与全局参数敏感性检验，被审稿人批评为“黑箱玩具模型”。",
      "仅凭单次仿真运行得出结论，忽略随机波动方差。",
    ],
    reportingChecklist: [
      "严格依据 ODD 协议披露模型主体、环境变量与交互调度规则。",
      "汇报充分的蒙特卡洛重复次数（≥ 100–500 次）及置信带。",
      "提供全局敏感性分析（Sobol / LHS）与实证校准证据。",
    ],
  },
  "fsqca-configurational": {
    sampleAndData: "非常适合中小样本（n = 15–100 案例），也适用于大样本问卷（n > 300）的非对称组态补充检验。",
    benchmark: "透明报告校准锚点（完全隶属/交叉点/完全不隶属）；必要性检验（一致性 ≥ 0.90）；充分性真值表（PRI ≥ 0.70）。",
    aiBreakthrough: "AI 辅助执行校准阈值敏感性检验、稳健性对比（核心条件 vs 边缘条件）并生成 R (QCA) 代码。",
    q1Pitfalls: [
      "校准锚点设定随意且未报告校准阈值变动后的敏感性检验。",
      "遗漏对结果否定（~Outcome）的非对称组态分析与样本外预测检验。",
    ],
    reportingChecklist: [
      "透明汇报所有前因条件与结果的 3 个校准锚点依据。",
      "先汇报必要条件检验，再呈现实证真值表与 Fiss（● / ⊗）组态结果表。",
      "补充校准敏感性、一致性阈值敏感性与否定结果检验。",
    ],
  },
  "necessary-condition-analysis": {
    sampleAndData: "可直接采用 PLS-SEM 标准化潜变量得分（n ≥ 150–300）或连续/有序观测数据，配合 10,000 次置换检验。",
    benchmark: "效应量 d（0.10 中等 / 0.30 较大 / 0.50 很大）且置换 p < 0.05；同步报告 CE-FDH、CR-FDH 与瓶颈表。",
    aiBreakthrough: "一键衔接 PLS-SEM 潜变量输出与 R (NCA) 脚本，自动完成 10,000 次置换检验与天花板异常值审计。",
    q1Pitfalls: [
      "只汇报效应量 d 而不做 10,000 次置换显著性检验（p < 0.05）。",
      "忽略左上角天花板区域的个别异常点对效应量的过度放大。",
    ],
    reportingChecklist: [
      "区分必要条件逻辑（must-have）与充分平均效应逻辑（should-have）。",
      "报告 CE-FDH 与 CR-FDH 效应量 d、置换检验 p 值及天花板精度。",
      "附上瓶颈表（Bottleneck Table）并结合 PLS-SEM 四象限解读。",
    ],
  },
  "double-causal-ml": {
    sampleAndData: "适合中大样本（n ≥ 1,000–50,000+）且包含数十至数百个高维控制变量的观察性或实验数据。",
    benchmark: "采用 K 折交叉拟合（K = 5/10）与 Neyman 正交得分；至少对比 3 类 ML 学习器并检验共同支撑域。",
    aiBreakthrough: "本身即为 AI 与因果计量深度融合范式，在消除正则化偏误的同时精准捕获异质性处理效应（CATE）。",
    q1Pitfalls: [
      "误以为机器学习可以自动解决未观测混杂变量（仍须依赖 CIA / IV / RCT 识别假设）。",
      "遗漏交叉拟合（Cross-fitting）导致辅助模型过拟合破坏渐近正态推断。",
    ],
    reportingChecklist: [
      "独立阐明因果识别假设（无混杂/工具变量），与 ML 预测模块区分开。",
      "报告多学习器（Lasso / RF / XGBoost）稳健性对比与倾向得分重叠图。",
      "补充未观测混杂敏感性边界检验及 CATE 校准检验。",
    ],
  },
  "discrete-choice-conjoint": {
    sampleAndData: "通常招募 n ≥ 250–600 名受访者，每人完成 8–12 组选择任务（遵循 Orme 规则或 D-efficient 功效计算）。",
    benchmark: "贝叶斯 D-efficient 实验设计；采用混合 Logit（500–1,000 Halton 抽样）或 WTP 空间估计并附 95% CI。",
    aiBreakthrough: "AI 加速 D-efficient 题组优化、认知负荷预审与 R (apollo) 混合 Logit / 市场份额仿真代码生成。",
    q1Pitfalls: [
      "单卡属性超过 6–7 个或任务超过 12 组引发严重认知疲劳与属性忽视（ANA）。",
      "缺少“均不选择（Opt-out）”选项或廉价磋商脚本导致假设偏差高估 WTP。",
    ],
    reportingChecklist: [
      "呈现完整属性-水平表、定性来源依据及一张示例选择卡片。",
      "说明 D-error 优化策略、分块设计、Opt-out 设定与优势选项质检。",
      "报告 MNL 与 Mixed Logit 对比、抽样次数及 WTP 95% 置信区间。",
    ],
  },
  "latent-class-profile-analysis": {
    sampleAndData: "建议样本量 n ≥ 300–500 以保障 BLRT 检验功效与小类别稳定性；FIMIX-PLS 可直接应用于 SEM 样本。",
    benchmark: "逐一对比 K = 1..6 的 BIC、SABIC、Entropy（≥ 0.80 佳）、LMR-LRT 与 BLRT（p < 0.05），最小类别 ≥ 5%。",
    aiBreakthrough: "自动化 K = 1..7 类别枚举、多随机初始点收敛检查与标准化剖面图生成。",
    q1Pitfalls: [
      "仅凭 Entropy 最高盲目选定类别数，忽视 BIC/BLRT 与过小伪类别（< 5%）。",
      "将硬分类标签直接放入下游回归而未采用三步校正法（R3STEP / BCH）。",
    ],
    reportingChecklist: [
      "汇报从 K = 1 到 K_max 的完整拟合指标对比表与最小类别占比。",
      "注明方差-协方差结构设定及随机初始点数量。",
      "呈现剖面特征图并使用 R3STEP / BCH 检验前因与结果差异。",
    ],
  },
  "bayesian-modeling": {
    sampleAndData: "高度灵活，既适用于有理论先验支撑的中小样本（n = 30–100），也适用于复杂多层次大样本。",
    benchmark: "MCMC 收敛须满足 R-hat ≤ 1.01、Bulk/Tail ESS ≥ 400、零发散转移；汇报 95% 可信区间与 LOO-CV。",
    aiBreakthrough: "借助 AI 极大降低 brms / PyMC 建模与 MCMC 收敛诊断门槛，自动生成 WAMBS 先验敏感性套件。",
    q1Pitfalls: [
      "盲目采用默认平坦先验（Flat Prior）且不做先验预测检验。",
      "忽略发散转移（Divergent Transitions）或 R-hat 异常即汇报后验结果。",
    ],
    reportingChecklist: [
      "明确写出每个参数的先验分布及其理论或实证依据。",
      "报告链数、预热步数、迭代次数、R-hat、ESS 与零发散状态。",
      "提供先验敏感性分析、后验预测检验（PPC）与 LOO-CV 模型比较。",
    ],
  },
  "q-methodology": {
    sampleAndData: "精炼 30–60 条平衡陈述（Q-set），招募 25–50 名观点多元的典型受访者（P-set）完成排序与后访。",
    benchmark: "特征值 ≥ 1.00；每因子至少 2–3 名纯载荷受访者（> 2.58/√N）；累计解释方差 ≥ 35–40% 并结合后访阐释。",
    aiBreakthrough: "AI 辅助梳理庞大语料库（Concourse）并校验 Q-set 维度平衡，加速因子数组与后访原话交叉索引。",
    q1Pitfalls: [
      "将因子人数占比错误外推为总体人口比例（Q 方法论探索观点结构而非人口分布）。",
      "缺少排序后针对极端项（+4 / -4）的简短深度访谈导致阐释单薄。",
    ],
    reportingChecklist: [
      "说明 Concourse 来源、Q-set 抽样平衡逻辑并附完整陈述清单。",
      "报告因子提取法、旋转法、保留标准与完整因子载荷矩阵。",
      "结合区分性/共识性陈述与受访者后访原话深度阐释各观点类型。",
    ],
  },
};

export const AI_SHIFT_ZH: Record<"accelerate" | "augment" | "transform", string> = {
  accelerate: "加速研究流程",
  augment: "增强分析能力",
  transform: "重塑研究范式",
};

export function getDeskRejectAlertsZh(
  timeStructure: string,
  canIntervene: boolean,
  hasLatentConstructs: boolean,
  sampleBracket: string,
): string[] {
  const alerts: string[] = [];
  if (timeStructure === "cross-sectional" && hasLatentConstructs && !canIntervene) {
    alerts.push(
      "横截面共同方法偏差（CMB）风险：单时点潜变量问卷极易因 CMB 与反向因果被 Q1 期刊拒稿。建议采用分时点采集（time-lagged waves）或补充情景实验（vignette experiment）。",
    );
  }
  if (timeStructure === "cross-sectional" && !canIntervene && sampleBracket === "small") {
    alerts.push(
      "小样本统计功效预警：样本量低于 100 时，定量回归与 SEM 检验功效偏低，建议优先考虑质性研究（Gioia/案例）、fsQCA 或扩大样本规模。",
    );
  }
  if (timeStructure === "pre-post-shock" && !canIntervene) {
    alerts.push(
      "准实验平行趋势预警：政策冲击评估须提供事前事件研究（Event-study）图检验平行趋势，并在交错实施情境下避免直接套用传统 TWFE。",
    );
  }
  return alerts;
}
