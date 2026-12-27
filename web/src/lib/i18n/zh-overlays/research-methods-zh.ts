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
    summary: "通过随机分配消除选择性偏误，被视为因果效应识别的黄金标准。",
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
