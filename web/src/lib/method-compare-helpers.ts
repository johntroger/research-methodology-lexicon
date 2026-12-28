import type { SupportedLanguage } from "@/lib/i18n";
import { tx } from "@/lib/i18n";
import type { ResearchMethodItem } from "@/lib/research-methods-data";
import { getMethodCodePack } from "@/lib/research-methods-code-templates";
import { METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";

export interface ComparePreset {
  id: string;
  category: "causal" | "quant" | "qual" | "synthesis" | "computational";
  labelVi: string;
  labelEn: string;
  labelZh: string;
  slugs: string[];
}

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: "sem-nca-fsqca",
    category: "quant",
    labelVi: "PLS-SEM vs. NCA vs. fsQCA",
    labelEn: "PLS-SEM vs. NCA vs. fsQCA",
    labelZh: "PLS-SEM vs. NCA vs. fsQCA",
    slugs: ["cb-sem-pls-sem", "necessary-condition-analysis", "fsqca-configurational"],
  },
  {
    id: "causal-4-pillars",
    category: "causal",
    labelVi: "4 Trụ cột Nhân quả (DID · RDD · IV · SCM)",
    labelEn: "4 Causal Pillars (DID · RDD · IV · SCM)",
    labelZh: "四大因果识别 (DID · RDD · IV · SCM)",
    slugs: [
      "difference-in-differences",
      "regression-discontinuity-design",
      "instrumental-variables-2sls",
      "synthetic-control-matching",
    ],
  },
  {
    id: "did-scm-dml",
    category: "causal",
    labelVi: "DID vs. SCM vs. DoubleML",
    labelEn: "DID vs. SCM vs. DoubleML",
    labelZh: "DID vs. 合成控制 vs. 双重机器学习",
    slugs: ["difference-in-differences", "synthetic-control-matching", "double-causal-ml"],
  },
  {
    id: "rct-dce-survey",
    category: "quant",
    labelVi: "RCT vs. DCE/Conjoint vs. Survey",
    labelEn: "RCT vs. DCE/Conjoint vs. Survey",
    labelZh: "RCT vs. 离散选择 vs. 问卷调查",
    slugs: ["randomized-controlled-trials", "discrete-choice-conjoint", "survey-research"],
  },
  {
    id: "qual-4-traditions",
    category: "qual",
    labelVi: "Định tính (Gioia · Case · TA · IPA)",
    labelEn: "Qualitative (Gioia · Case · TA · IPA)",
    labelZh: "质性四大流派 (Gioia · 案例 · 主题 · IPA)",
    slugs: [
      "gioia-grounded-theory",
      "case-study-research",
      "thematic-content-analysis",
      "phenomenology-narrative",
    ],
  },
  {
    id: "synthesis-4-types",
    category: "synthesis",
    labelVi: "Tổng quan (SLR · Scoping · Meta · Biblio)",
    labelEn: "Reviews (SLR · Scoping · Meta · Biblio)",
    labelZh: "综述四类对比 (SLR · 范围 · 元分析 · 计量)",
    slugs: [
      "systematic-literature-review",
      "scoping-review",
      "meta-analysis",
      "bibliometric-analysis",
    ],
  },
  {
    id: "comp-nlp-sna-abm",
    category: "computational",
    labelVi: "Tính toán (NLP/LLM · SNA · ABM)",
    labelEn: "Computational (NLP/LLM · SNA · ABM)",
    labelZh: "计算社科 (NLP/LLM · 网络 · ABM)",
    slugs: ["computational-text-nlp", "social-network-analysis", "agent-based-modeling"],
  },
  {
    id: "bayes-panel-hlm",
    category: "quant",
    labelVi: "Bayesian vs. Panel vs. Multilevel HLM",
    labelEn: "Bayesian vs. Panel vs. Multilevel HLM",
    labelZh: "贝叶斯 vs. 面板时序 vs. 多层 HLM",
    slugs: ["bayesian-modeling", "panel-time-series", "multivariate-multilevel-regression"],
  },
];

export interface SixAxisScores {
  causal: number;
  predictive: number;
  sampleEfficiency: number;
  aiLeverage: number;
  theoryDepth: number;
  reproducibility: number;
}

export interface DecisionWeights {
  causal: number;
  predictive: number;
  sampleEfficiency: number;
  aiLeverage: number;
}

export const DEFAULT_DECISION_WEIGHTS: DecisionWeights = {
  causal: 3,
  predictive: 2,
  sampleEfficiency: 2,
  aiLeverage: 3,
};

/** Derive deterministic, transparent 6-axis Q1 capability profile for any of the 32 methods */
export function getSixAxisScores(method: ResearchMethodItem): SixAxisScores {
  const base = getMethodCodePack(method.slug).radarScores;

  // Theory & mechanism depth: qualitative, mixed, configurational, and causal designs score high
  let theoryDepth = 72;
  if (method.group === "qualitative") theoryDepth = 94;
  else if (method.group === "mixed") theoryDepth = 88;
  else if (method.slug === "fsqca-configurational" || method.slug === "necessary-condition-analysis" || method.slug === "q-methodology")
    theoryDepth = 86;
  else if (method.group === "causal") theoryDepth = 82;
  else if (method.group === "synthesis") theoryDepth = 80;
  else if (method.slug === "cb-sem-pls-sem" || method.slug === "scale-development-psychometrics")
    theoryDepth = 84;

  // Reproducibility & code auditability: code-driven quantitative, synthesis, and causal score highest
  let reproducibility = 82;
  if (method.group === "causal" || method.group === "quantitative") reproducibility = 90;
  else if (method.group === "synthesis") reproducibility = 92;
  else if (method.group === "computational") reproducibility = 88;
  else if (method.group === "mixed") reproducibility = 76;
  else if (method.group === "qualitative") reproducibility = 68;

  if (method.slug === "bayesian-modeling" || method.slug === "double-causal-ml" || method.slug === "meta-analysis") {
    reproducibility = 95;
  }

  return {
    causal: base.causal,
    predictive: base.predictive,
    sampleEfficiency: base.sampleEfficiency,
    aiLeverage: base.aiLeverage,
    theoryDepth,
    reproducibility,
  };
}

export function computeWeightedFitScore(
  scores: SixAxisScores,
  weights: DecisionWeights
): number {
  const sumW = weights.causal + weights.predictive + weights.sampleEfficiency + weights.aiLeverage;
  if (sumW <= 0) {
    return Math.round(
      (scores.causal + scores.predictive + scores.sampleEfficiency + scores.aiLeverage) / 4
    );
  }
  const weighted =
    scores.causal * weights.causal +
    scores.predictive * weights.predictive +
    scores.sampleEfficiency * weights.sampleEfficiency +
    scores.aiLeverage * weights.aiLeverage;
  return Math.round(weighted / sumW);
}

export interface HybridBlueprint {
  titleVi: string;
  titleEn: string;
  titleZh: string;
  synergyVi: string;
  synergyEn: string;
  synergyZh: string;
  phasesVi: string[];
  phasesEn: string[];
  phasesZh: string[];
}

/** Detect high-impact Q1 hybrid combinations or synthesize a dynamic multi-method blueprint */
export function buildHybridBlueprint(methods: ResearchMethodItem[]): HybridBlueprint {
  const slugs = new Set(methods.map((m) => m.slug));

  if (
    slugs.has("cb-sem-pls-sem") &&
    (slugs.has("fsqca-configurational") || slugs.has("necessary-condition-analysis"))
  ) {
    return {
      titleVi: "Tam giác vàng Q1: Đối xứng (SEM) + Điều kiện Cần (NCA) + Cấu hình Đủ (fsQCA)",
      titleEn: "Q1 Golden Triad: Symmetric (SEM) + Must-Have (NCA) + Sufficient Recipes (fsQCA)",
      titleZh: "Q1 黄金三角设计：对称净效应 (SEM) + 必要瓶颈 (NCA) + 充分组态 (fsQCA)",
      synergyVi:
        "Kết hợp sức mạnh giải thích trung bình tuyến tính của PLS-SEM với ngưỡng nút thắt bắt buộc của NCA và các tổ hợp bất đối xứng của fsQCA trên cùng một bộ dữ liệu — cấu trúc được ưa chuộng hàng đầu tại JBR, TFSC, IMDS và JMIS.",
      synergyEn:
        "Combines average linear net effects (PLS-SEM) with must-have bottleneck thresholds (NCA) and asymmetric causal recipes (fsQCA) on the exact same dataset — a premier JBR/TFSC/JMIS architecture.",
      synergyZh:
        "在同一数据集上融合 PLS-SEM 平均净效应、NCA 必要瓶颈门槛与 fsQCA 非对称组态路径，是 JBR、TFSC 与 IMDS 最受青睐的高引复合范式。",
      phasesVi: [
        "Giai đoạn 1: Thẩm định mô hình đo lường (HTMT, CR, AVE) và ước lượng tác động ròng + PLSpredict bằng PLS-SEM.",
        "Giai đoạn 2: Trích xuất điểm biến tiềm ẩn chạy NCA (10,000 hoán vị) xác định bảng Bottleneck cho các mức mục tiêu Y (50%/80%/95%).",
        "Giai đoạn 3: Hiệu chuẩn tập mờ chạy fsQCA (PRI >= 0.70) cho cả Y và ~Y kèm Holdout Predictive Validity.",
      ],
      phasesEn: [
        "Phase 1: Validate measurement model (HTMT, CR, AVE) and estimate structural net effects + PLSpredict via PLS-SEM.",
        "Phase 2: Pipe latent variable scores into NCA (10,000 permutations) to build actionable Y = 50%/80%/95% bottleneck tables.",
        "Phase 3: Calibrate fuzzy sets and run fsQCA (PRI >= 0.70) for both Y and ~Y with holdout predictive validity.",
      ],
      phasesZh: [
        "阶段 1：通过 PLS-SEM 完成测量模型检验（HTMT、CR、AVE）及结构路径与 PLSpredict 预测评估。",
        "阶段 2：导出潜变量得分运行 NCA（10,000 次置换）并输出 Y=50%/80%/95% 瓶颈门槛表。",
        "阶段 3：进行模糊集校准并运行正反结果 fsQCA（PRI >= 0.70）与留出样本预测效度检验。",
      ],
    };
  }

  if (
    (slugs.has("difference-in-differences") ||
      slugs.has("regression-discontinuity-design") ||
      slugs.has("instrumental-variables-2sls")) &&
    (slugs.has("double-causal-ml") || slugs.has("synthetic-control-matching"))
  ) {
    return {
      titleVi: "Thiết kế Nhân quả Kép: Nhận diện Bán thực nghiệm + Học máy Nhân quả / Đối chứng Tổng hợp",
      titleEn: "Dual Causal Architecture: Quasi-Experimental Identification + Causal ML / Synthetic Control",
      titleZh: "双重因果架构：准实验识别 + 因果机器学习 / 合成控制交叉验证",
      synergyVi:
        "Dùng thiết kế bán thực nghiệm (DID/RDD/IV) làm trụ cột nhận diện nhân quả chính, đồng thời dùng Synthetic Control / DoubleML / Causal Forest làm kiểm định độ bền không tham số và khai phá dị biệt CATE.",
      synergyEn:
        "Anchors identification in a transparent quasi-experiment (DID/RDD/IV) while leveraging SCM or DoubleML/Causal Forests for non-parametric robustness and CATE heterogeneity.",
      synergyZh:
        "以透明准实验（DID/RDD/IV）确立主因果识别，同时引入合成控制或 DoubleML/因果森林完成非参数稳健性交叉检验与 CATE 异质性挖掘。",
      phasesVi: [
        "Giai đoạn 1: Khóa nhận diện chính bằng Staggered DID / RDD / IV kèm kiểm định giả định lõi (HonestDiD / rddensity / AR CI).",
        "Giai đoạn 2: Tái kiểm định bằng Synthetic DID / Entropy Balancing hoặc DoubleML (5-fold cross-fitting) để loại trừ thiên lệch dạng hàm tuyến tính.",
        "Giai đoạn 3: Dùng Honest Causal Forest (RATE/AUTOC) phân tích cơ chế dị biệt theo phân khúc đối tượng.",
      ],
      phasesEn: [
        "Phase 1: Anchor primary identification in Staggered DID / RDD / IV with core falsification tests (HonestDiD / rddensity / AR CI).",
        "Phase 2: Cross-validate with Synthetic DID / Entropy Balancing or DoubleML (5-fold cross-fitting) to rule out functional-form bias.",
        "Phase 3: Apply Honest Causal Forests (RATE/AUTOC) to uncover policy-relevant CATE heterogeneity.",
      ],
      phasesZh: [
        "阶段 1：以交错 DID / RDD / IV 确立主识别并完成核心证伪检验（HonestDiD / rddensity / AR 区间）。",
        "阶段 2：采用合成 DID / 熵平衡或 5 折交叉拟合 DoubleML 排除线性函数形式偏误。",
        "阶段 3：使用诚实因果森林（RATE/AUTOC）揭示关键子群体的异质性因果效应。",
      ],
    };
  }

  const hasQual = methods.some((m) => m.group === "qualitative");
  const hasQuantOrCausal = methods.some(
    (m) => m.group === "quantitative" || m.group === "causal" || m.group === "computational"
  );

  if (hasQual && hasQuantOrCausal) {
    return {
      titleVi: "Thiết kế Hỗn hợp Chuẩn Q1 (Sequential Mixed Methods + Joint Display)",
      titleEn: "Q1 Sequential Mixed-Methods Blueprint (QUAN ↔ QUAL + Joint Display)",
      titleZh: "Q1 顺序混合方法蓝图（定量 ↔ 定性 + 联合展示表）",
      synergyVi:
        "Kết nối chiều rộng thống kê/nhân quả với chiều sâu cơ chế định tính qua bảng Joint Display (Confirmation / Expansion / Discordance) — giải quyết triệt để câu hỏi cả 'bao nhiêu' lẫn 'tại sao'.",
      synergyEn:
        "Bridges statistical breadth with rich qualitative mechanisms through a structured Joint Display (Confirmation / Expansion / Discordance), answering both 'how much' and 'why'.",
      synergyZh:
        "通过结构化联合展示表（一致/拓展/分歧）衔接统计广度与质性机制深度，同时解答“效应多大”与“为何发生”。",
      phasesVi: [
        "Giai đoạn 1: Chọn trình tự phù hợp (QUAL → quan để phát triển khái niệm/thang đo mới, hoặc QUAN → qual để giải mã ngoại lệ).",
        "Giai đoạn 2: Kết nối mẫu (Connecting) giữa 2 pha và tuân thủ chặt tiêu chuẩn kiểm toán riêng từng nhánh.",
        "Giai đoạn 3: Tổng hợp bằng bảng Joint Display đối chiếu chỉ số thống kê với trích dẫn gốc để rút ra Meta-Inference.",
      ],
      phasesEn: [
        "Phase 1: Choose sequence (QUAL → quan for construct discovery, or QUAN → qual to explain outliers/mechanisms).",
        "Phase 2: Link sampling frames explicitly across strands while preserving full single-strand Q1 rigor.",
        "Phase 3: Merge results via a side-by-side Joint Display to articulate substantive Meta-Inferences.",
      ],
      phasesZh: [
        "阶段 1：确定顺序（QUAL → quan 用于构念/量表开发，或 QUAN → qual 用于解释极端残差与机制）。",
        "阶段 2：在两阶段间建立明确连接抽样，同时确保两个分支各自满足独立 Q1 规范。",
        "阶段 3：构建并排联合展示表对标统计指标与原始访谈引文，提炼元推论。",
      ],
    };
  }

  // Generic dynamic multi-method pairing blueprint
  const namesVi = methods.map((m) => m.shortName).join(" + ");
  return {
    titleVi: `Chiến lược Kết hợp Đa phương pháp: ${namesVi}`,
    titleEn: `Multi-Method Triangulation Strategy: ${namesVi}`,
    titleZh: `多方法三角互证策略：${namesVi}`,
    synergyVi:
      "Sử dụng phương pháp đạt điểm phù hợp cao nhất làm thiết kế chính (Main Analysis) và phương pháp thứ hai làm kiểm định tam giác hóa / độ bền (Triangulation & Robustness) để chặn đòn phản biện Reviewer 2.",
    synergyEn:
      "Deploy the top-ranked method as your Primary Identification / Analysis and the complementary method as a formal Triangulation / Robustness check to pre-empt Reviewer-2 critiques.",
    synergyZh:
      "以综合得分最高的方法作为主分析框架，并将互补方法作为正式三角验证或稳健性检验，提前化解 2 号审稿人质疑。",
    phasesVi: [
      `Giai đoạn 1 (Thiết kế chính): Triển khai ${methods[0]?.shortName ?? "Phương pháp 1"} làm trục phân tích cốt lõi gắn chặt với câu hỏi nghiên cứu.`,
      `Giai đoạn 2 (Tam giác hóa): Dùng ${methods[1]?.shortName ?? "Phương pháp 2"} kiểm chứng lại kết quả dưới bộ giả định thay thế.`,
      "Giai đoạn 3 (Minh bạch AI & Tái lập): Áp dụng ranh giới AI Đỏ/Vàng/Xanh và công bố gói mã nguồn/giao thức tái lập đồng bộ.",
    ],
    phasesEn: [
      `Phase 1 (Primary): Execute ${methods[0]?.shortName ?? "Method 1"} as the core analytical engine tied to your research question.`,
      `Phase 2 (Triangulation): Deploy ${methods[1]?.shortName ?? "Method 2"} to stress-test findings under alternative assumptions.`,
      "Phase 3 (AI Governance & Reproducibility): Apply Red/Yellow/Green AI guardrails and archive unified replication packages.",
    ],
    phasesZh: [
      `阶段 1（主分析）：以 ${methods[0]?.shortName ?? "方法 1"} 作为紧扣核心研究问题的主分析引擎。`,
      `阶段 2（三角互证）：引入 ${methods[1]?.shortName ?? "方法 2"} 在替代假设下交叉核验核心结论。`,
      "阶段 3（AI 治理与复现）：落实红/黄/绿 AI 合规边界并统一归档可复现代码与协议。",
    ],
  };
}

/** Generate a copy-ready Q1 Methodology Justification / Reviewer-2 Defense paragraph */
export function buildJustificationDraft(
  lang: SupportedLanguage,
  winner: ResearchMethodItem,
  others: ResearchMethodItem[],
  topic: string,
  winnerScore: number
): string {
  const cleanTopic =
    topic.trim() ||
    tx(lang, {
      vi: "nghiên cứu hiện tại",
      en: "the focal research question",
      zh: "本研究课题",
    });

  const winnerName = tx(lang, {
    vi: winner.nameVi,
    en: winner.nameEn,
    zh: METHOD_ZH[winner.slug]?.name ?? winner.nameEn,
  });
  const otherNames = others
    .map((m) =>
      tx(lang, {
        vi: m.shortName,
        en: m.shortName,
        zh: METHOD_ZH[m.slug]?.name ?? m.shortName,
      })
    )
    .join(", ");

  const winnerUse = tx(lang, {
    vi: winner.whenToUseVi,
    en: winner.whenToUseEn,
    zh: METHOD_ZH[winner.slug]?.summary ?? winner.whenToUseEn,
  });

  const winnerAi = tx(lang, {
    vi: winner.aiBreakthroughVi,
    en: winner.aiBreakthroughEn,
    zh: winner.aiBreakthroughEn,
  });

  if (lang === "en") {
    return `To investigate ${cleanTopic}, we selected ${winnerName} (weighted fit score: ${winnerScore}/100) over alternative designs such as ${otherNames}. Specifically, ${winnerName} is uniquely suited here because ${winnerUse.charAt(0).toLowerCase() + winnerUse.slice(1)} While ${otherNames} offer complementary perspectives, deploying ${winnerName} as our primary engine—reinforced by modern AI-assisted diagnostic scaffolding (${winnerAi.charAt(0).toLowerCase() + winnerAi.slice(1)}) and strict human verification—maximizes methodological rigor and directly addresses potential Reviewer-2 validity concerns.`;
  }
  if (lang === "zh") {
    return `针对“${cleanTopic}”，本研究在对比 ${otherNames} 等备选方案后，选定 ${winnerName}（加权适配度：${winnerScore}/100）作为核心方法。该选择源于 ${winnerName} 的独特优势：${winnerUse} 尽管 ${otherNames} 具备一定互补视角，但以 ${winnerName} 为主干并辅以严谨的人机协同诊断与稳健性核验，能够最大化满足 Q1 期刊的方法论严谨性要求并有效回应审稿人关切。`;
  }
  return `Để giải quyết đề tài "${cleanTopic}", nhóm nghiên cứu lựa chọn ${winnerName} (điểm phù hợp trọng số: ${winnerScore}/100) làm phương pháp cốt lõi thay vì chỉ sử dụng ${otherNames}. Cụ thể, ${winnerName} vượt trội trong bối cảnh này vì: ${winnerUse} Trong khi ${otherNames} có thể đóng vai trò đối chứng bổ trợ, việc đặt ${winnerName} làm trục phân tích chính—kết hợp quy trình kiểm toán hiện đại có hỗ trợ AI có kiểm soát (${winnerAi})—đảm bảo độ chặt học thuật chuẩn Q1 và chủ động giải quyết các quan ngại của hội đồng phản biện.`;
}
