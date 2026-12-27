import type { SupportedLanguage } from "@/lib/i18n";
import { pickTri, type TriText } from "@/lib/research-simulation-data";

export type ResearchTrack = "qualitative" | "quantitative" | "mixed";
export type DomainKey = "ecommerce" | "hr" | "fintech" | "education" | "general";

export type QualDesignId = "grounded" | "phenomenology" | "case-study";
export type QuanDesignId = "pls-mediation" | "moderation" | "experiment";
export type MixedDesignId = "exploratory-seq" | "explanatory-seq" | "convergent";

export type CleaningRigor = "strict" | "moderate" | "none";
export type QualSamplingType = "purposive" | "theoretical" | "snowball";

export interface ParsedResearchProblem {
  rawInput: string;
  domain: DomainKey;
  factorX: string;
  outcomeY: string;
  population: string;
  suggestedMediators: [string, string, string];
  suggestedModerator: string;
}

export interface DomainPreset {
  id: string;
  domain: DomainKey;
  label: TriText;
  problemText: TriText;
  factorX: TriText;
  outcomeY: TriText;
  population: TriText;
  mediators: [TriText, TriText, TriText];
  moderator: TriText;
}

export const DOMAIN_PRESETS: DomainPreset[] = [
  {
    id: "preset-ecom",
    domain: "ecommerce",
    label: {
      vi: "TMĐT: Cá nhân hóa & Ý định mua (Ví dụ chuẩn)",
      en: "E-Commerce: Personalization & Purchase Intention",
      zh: "电商：感知个性化与购买意愿（标准示例）",
    },
    problemText: {
      vi: "Nghiên cứu mối quan hệ giữa cá nhân hóa nhận thức với ý định mua hàng của người tiêu dùng trên các sàn thương mại điện tử tại đô thị lớn.",
      en: "Investigating how perceived personalization influences consumer purchase intention on major urban e-commerce platforms.",
      zh: "研究大城市电商平台上感知个性化对消费者购买意愿的影响机制。",
    },
    factorX: {
      vi: "Cá nhân hóa nhận thức",
      en: "Perceived Personalization",
      zh: "感知个性化",
    },
    outcomeY: {
      vi: "Ý định mua hàng",
      en: "Purchase Intention",
      zh: "购买意愿",
    },
    population: {
      vi: "Người tiêu dùng TMĐT (≥ 18 tuổi)",
      en: "Urban E-Commerce Shoppers (18+)",
      zh: "城市电商消费者（18岁及以上）",
    },
    mediators: [
      { vi: "Tính phù hợp", en: "Perceived Relevance", zh: "感知相关性" },
      { vi: "Sự tin cậy", en: "Trust", zh: "信任" },
      { vi: "Tính hữu ích", en: "Perceived Usefulness", zh: "感知有用性" },
    ],
    moderator: {
      vi: "Lo ngại quyền riêng tư",
      en: "Privacy Concern",
      zh: "隐私担忧",
    },
  },
  {
    id: "preset-hr",
    domain: "hr",
    label: {
      vi: "Nhân sự: Lãnh đạo chuyển đổi & Gắn kết nhân viên",
      en: "HR & OB: Transformational Leadership & Retention",
      zh: "人力资源：变革型领导与员工留任意愿",
    },
    problemText: {
      vi: "Tìm hiểu tác động của phong cách lãnh đạo chuyển đổi đến ý định gắn bó của nhân viên Gen Z tại các doanh nghiệp công nghệ.",
      en: "Examining how transformational leadership shapes retention intention among Gen Z employees in technology firms.",
      zh: "探讨变革型领导风格对科技企业 Z 世代员工留任意愿的影响。",
    },
    factorX: {
      vi: "Lãnh đạo chuyển đổi",
      en: "Transformational Leadership",
      zh: "变革型领导",
    },
    outcomeY: {
      vi: "Ý định gắn bó",
      en: "Employee Retention",
      zh: "员工留任意愿",
    },
    population: {
      vi: "Nhân viên Gen Z ngành công nghệ",
      en: "Gen Z Tech Employees",
      zh: "科技行业 Z 世代员工",
    },
    mediators: [
      { vi: "An toàn tâm lý", en: "Psychological Safety", zh: "心理安全感" },
      { vi: "Gắn kết công việc", en: "Work Engagement", zh: "工作投入" },
      { vi: "Hỗ trợ tổ chức", en: "Perceived Org Support", zh: "组织支持感" },
    ],
    moderator: {
      vi: "Áp lực công việc",
      en: "Work Overload",
      zh: "工作负荷",
    },
  },
  {
    id: "preset-fintech",
    domain: "fintech",
    label: {
      vi: "FinTech: Thanh toán số & Ý định sử dụng liên tục",
      en: "FinTech: Mobile Banking UX & Continuance Intention",
      zh: "金融科技：移动支付体验与持续使用意愿",
    },
    problemText: {
      vi: "Đánh giá ảnh hưởng của trải nghiệm ứng dụng ngân hàng số đến ý định sử dụng liên tục của khách hàng trẻ.",
      en: "Evaluating how mobile banking user experience drives continuance intention among young urban adults.",
      zh: "评估移动银行用户体验对年轻城市用户持续使用意愿的影响。",
    },
    factorX: {
      vi: "Trải nghiệm ngân hàng số",
      en: "Digital Banking UX",
      zh: "数字银行体验",
    },
    outcomeY: {
      vi: "Ý định dùng liên tục",
      en: "Continuance Intention",
      zh: "持续使用意愿",
    },
    population: {
      vi: "Khách hàng ngân hàng số (18–35 tuổi)",
      en: "Digital Banking Users (18–35)",
      zh: "数字银行用户（18–35岁）",
    },
    mediators: [
      { vi: "Tính hữu ích cảm nhận", en: "Perceived Usefulness", zh: "感知有用性" },
      { vi: "Niềm tin bảo mật", en: "Security Trust", zh: "安全信任" },
      { vi: "Sự hài lòng", en: "User Satisfaction", zh: "用户满意度" },
    ],
    moderator: {
      vi: "Rủi ro cảm nhận",
      en: "Perceived Risk",
      zh: "感知风险",
    },
  },
  {
    id: "preset-edu",
    domain: "education",
    label: {
      vi: "Giáo dục: AI tạo sinh & Hiệu quả học tập",
      en: "EdTech: Generative AI & Student Learning Outcomes",
      zh: "教育科技：生成式 AI 与大学生学习成效",
    },
    problemText: {
      vi: "Nghiên cứu mức độ chấp nhận và tác động của công cụ AI tạo sinh đến hiệu quả tự học của sinh viên đại học.",
      en: "Exploring how generative AI adoption impacts self-directed learning effectiveness among university students.",
      zh: "研究生成式 AI 工具采纳对大学生自主学习成效的影响机制。",
    },
    factorX: {
      vi: "Ứng dụng AI tạo sinh",
      en: "Generative AI Adoption",
      zh: "生成式 AI 采纳",
    },
    outcomeY: {
      vi: "Hiệu quả tự học",
      en: "Learning Effectiveness",
      zh: "自主学习成效",
    },
    population: {
      vi: "Sinh viên đại học chính quy",
      en: "Undergraduate Students",
      zh: "全日制本科生",
    },
    mediators: [
      { vi: "Tự tin năng lực số", en: "Digital Self-Efficacy", zh: "数字自我效能" },
      { vi: "Động lực học tập", en: "Learning Motivation", zh: "学习动机" },
      { vi: "Tư duy phản biện", en: "Critical Engagement", zh: "批判性参与" },
    ],
    moderator: {
      vi: "Năng lực AI (AI Literacy)",
      en: "AI Literacy",
      zh: "AI 素养",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* 1. LOCAL NLP PROBLEM PARSER (VI / EN / ZH)                                 */
/* -------------------------------------------------------------------------- */

export function parseUserProblem(rawText: string, lang: SupportedLanguage): ParsedResearchProblem {
  const clean = rawText.trim();
  const lower = clean.toLowerCase();

  // Detect domain
  let domain: DomainKey = "general";
  if (/tmđt|thương mại điện tử|mua hàng|shopee|tiktok|livestream|quảng cáo|cá nhân hóa|e-commerce|shopping|purchase|brand|marketing|consumer|电商|购物|消费|营销|个性化|直播/i.test(lower)) {
    domain = "ecommerce";
  } else if (/nhân viên|lãnh đạo|gắn kết|nghỉ việc|văn hóa doanh nghiệp|nhân sự|employee|leadership|turnover|retention|workplace|hr |员工|领导|留任|组织|人力资源/i.test(lower)) {
    domain = "hr";
  } else if (/ngân hàng|tài chính|ví điện tử|fintech|thanh toán|tín dụng|đầu tư|bank|finance|payment|wallet|credit|金融|银行|支付|投资/i.test(lower)) {
    domain = "fintech";
  } else if (/sinh viên|học tập|giáo dục|giảng viên|ai tạo sinh|chatgpt|đại học|student|learning|education|university|teaching|学生|学习|教育|大学|教学/i.test(lower)) {
    domain = "education";
  }

  const preset = DOMAIN_PRESETS.find((p) => p.domain === domain) || DOMAIN_PRESETS[0];

  // Try heuristic extraction of X -> Y from Vietnamese, English, or Chinese connectors
  let factorX = pickTri(lang, preset.factorX);
  let outcomeY = pickTri(lang, preset.outcomeY);
  let population = pickTri(lang, preset.population);

  if (clean.length >= 12) {
    // Pattern 1 (VI): "của [X] đến/tới/với [Y]" or "giữa [X] với/và [Y]"
    const viRel = clean.match(
      /(?:của|giữa)\s+([^,.;:]{4,55}?)\s+(?:đến|tới|với|lên|và)\s+([^,.;:]{4,55}?)(?:\s+(?:của|tại|ở|trên)\s+([^,.;:]{3,45}))?$/i,
    );
    // Pattern 2 (EN): "how [X] affects/influences/impacts/drives [Y] (among/in/on [Pop])"
    const enRel = clean.match(
      /(?:how|of)\s+([^,.;:]{4,55}?)\s+(?:affects?|influences?|impacts?|drives?|shapes?|on|to)\s+([^,.;:]{4,55}?)(?:\s+(?:among|in|on|of)\s+([^,.;:]{3,45}))?$/i,
    );
    // Pattern 3 (ZH): "[X] 对 [Y] 的影响"
    const zhRel = clean.match(/([^，。；：]{2,25})对([^，。；：]{2,25})的影响/);

    if (viRel) {
      factorX = viRel[1].trim();
      outcomeY = viRel[2].trim();
      if (viRel[3]) population = viRel[3].trim();
    } else if (enRel) {
      factorX = enRel[1].trim();
      outcomeY = enRel[2].trim();
      if (enRel[3]) population = enRel[3].trim();
    } else if (zhRel) {
      factorX = zhRel[1].trim();
      outcomeY = zhRel[2].trim();
    }
  }

  return {
    rawInput: clean,
    domain,
    factorX,
    outcomeY,
    population,
    suggestedMediators: [
      pickTri(lang, preset.mediators[0]),
      pickTri(lang, preset.mediators[1]),
      pickTri(lang, preset.mediators[2]),
    ],
    suggestedModerator: pickTri(lang, preset.moderator),
  };
}

/* -------------------------------------------------------------------------- */
/* 2. TRACK & DESIGN METADATA                                                 */
/* -------------------------------------------------------------------------- */

export interface TrackOption {
  id: ResearchTrack;
  badge: TriText;
  title: TriText;
  summary: TriText;
  bestWhen: TriText;
  duration: TriText;
  tradeoff: TriText;
}

export const TRACK_OPTIONS: TrackOption[] = [
  {
    id: "qualitative",
    badge: { vi: "HƯỚNG 1 · ĐỊNH TÍNH", en: "TRACK 1 · QUALITATIVE", zh: "路径 1 · 定性研究" },
    title: { vi: "Nghiên cứu Định tính (Qualitative)", en: "Qualitative Research", zh: "定性研究（Qualitative）" },
    summary: {
      vi: "Đi sâu vào bản chất 'Tại sao' và 'Như thế nào' thông qua phỏng vấn sâu, thảo luận nhóm và mã hóa chủ đề.",
      en: "Explore 'How' and 'Why' in depth through interviews, focus groups, and thematic coding.",
      zh: "通过深度访谈、焦点小组与主题编码深入挖掘现象背后的“为什么”与“如何发生”。",
    },
    bestWhen: {
      vi: "Hiện tượng mới mẻ, chưa có thang đo sẵn, cần khám phá cơ chế ẩn hoặc xây dựng lý thuyết mới.",
      en: "Novel phenomena lacking validated scales, where uncovering hidden mechanisms or building theory matters.",
      zh: "新兴现象尚无成熟量表，或需要探索深层机制、构建新理论。",
    },
    duration: { vi: "6–10 tuần", en: "6–10 weeks", zh: "6–10 周" },
    tradeoff: {
      vi: "Độ sâu rất cao, nhưng không khái quát hóa thống kê cho tổng thể lớn.",
      en: "Rich contextual depth, but cannot statistically generalize to large populations.",
      zh: "情境洞察极深，但无法对大总体进行统计推论。",
    },
  },
  {
    id: "quantitative",
    badge: { vi: "HƯỚNG 2 · ĐỊNH LƯỢNG", en: "TRACK 2 · QUANTITATIVE", zh: "路径 2 · 定量研究" },
    title: { vi: "Nghiên cứu Định lượng (Quantitative)", en: "Quantitative Research", zh: "定量研究（Quantitative）" },
    summary: {
      vi: "Đo lường chính xác mức độ tác động, kiểm định giả thuyết bằng PLS-SEM, hồi quy điều tiết hoặc thực nghiệm A/B.",
      en: "Measure exact effect sizes and test hypotheses via PLS-SEM, moderation regression, or A/B experiments.",
      zh: "精准测度效应大小，采用 PLS-SEM、调节回归或 A/B 实验检验假设。",
    },
    bestWhen: {
      vi: "Đã có lý thuyết nền và thang đo chuẩn, muốn kiểm chứng giả thuyết trên cỡ mẫu lớn.",
      en: "Established theories and scales exist, and you need generalizable hypothesis testing on a large sample.",
      zh: "已有成熟理论与量表，需要在大样本上检验假设并量化路径系数。",
    },
    duration: { vi: "8–12 tuần", en: "8–12 weeks", zh: "8–12 周" },
    tradeoff: {
      vi: "Khái quát hóa cao & thuyết phục bằng con số, nhưng khó giải thích sâu khi có giả thuyết bị bác bỏ.",
      en: "High generalizability and statistical precision, yet less nuanced when explaining unexpected null results.",
      zh: "普适性与统计说服力强，但对意外不显著结果的深层原因解释较有限。",
    },
  },
  {
    id: "mixed",
    badge: { vi: "HƯỚNG 3 · MIXED METHODS", en: "TRACK 3 · MIXED METHODS", zh: "路径 3 · 混合方法" },
    title: { vi: "Phương pháp Hỗn hợp (Mixed Methods)", en: "Mixed Methods Research", zh: "混合方法研究（Mixed Methods）" },
    summary: {
      vi: "Kết hợp sức mạnh cả hai: Định tính để hiệu chỉnh thang đo/giải thích kết quả + Định lượng để kiểm định mô hình.",
      en: "Combine both worlds: Qualitative depth to refine scales or explain anomalies + Quantitative rigor to test models.",
      zh: "融合定性与定量优势：用定性修订量表或解释异常结果，用定量验证结构模型。",
    },
    bestWhen: {
      vi: "Đề tài cấp cơ sở, luận văn thạc sĩ/tiến sĩ hoặc bài báo Q1 cần cả bằng chứng số liệu lẫn chiều sâu bối cảnh.",
      en: "Theses, funded projects, and Q1 papers requiring both statistical proof and rich contextual interpretation.",
      zh: "学位论文、课题项目或 Q1 期刊论文，既需要统计证据又需要情境深度阐释。",
    },
    duration: { vi: "12–18 tuần", en: "12–18 weeks", zh: "12–18 周" },
    tradeoff: {
      vi: "Độ chặt chẽ cao nhất, nhưng đòi hỏi nhiều thời gian và kỹ năng tích hợp hai giai đoạn.",
      en: "Highest methodological rigor, but demands more time and deliberate cross-phase integration.",
      zh: "方法论严谨度最高，但耗时更长且要求两阶段有机整合。",
    },
  },
];

export interface DesignSubOption {
  id: string;
  title: TriText;
  desc: TriText;
  methodTag: string;
}

export const QUAL_DESIGNS: DesignSubOption[] = [
  {
    id: "grounded",
    title: { vi: "Lý thuyết nền tảng (Grounded Theory)", en: "Grounded Theory", zh: "扎根理论（Grounded Theory）" },
    desc: {
      vi: "Mã hóa Mở → Trục → Chọn lọc để xây dựng khung lý thuyết mới trực tiếp từ lời kể của người tham gia.",
      en: "Open → Axial → Selective coding to build a fresh conceptual framework directly from participant narratives.",
      zh: "通过开放式 → 主轴 → 选择性编码，直接从访谈资料中归纳新理论框架。",
    },
    methodTag: "Coding + Saturation",
  },
  {
    id: "phenomenology",
    title: { vi: "Hiện tượng học (Phenomenology)", en: "Phenomenology", zh: "现象学研究（Phenomenology）" },
    desc: {
      vi: "Khám phá trải nghiệm sống thực tế và cảm xúc chủ quan của người tham gia đối với hiện tượng nghiên cứu.",
      en: "Capture the lived experience and subjective meaning-making of individuals experiencing the phenomenon.",
      zh: "深入捕捉受访者对研究现象的亲身体验与主观意义建构。",
    },
    methodTag: "In-depth Lived Experience",
  },
  {
    id: "case-study",
    title: { vi: "Nghiên cứu Đa tình huống (Multiple-Case Study)", en: "Multiple-Case Study", zh: "多案例研究（Multiple-Case Study）" },
    desc: {
      vi: "So sánh chéo 3–6 tổ chức/nhóm điển hình kết hợp phỏng vấn, quan sát và tài liệu nội bộ.",
      en: "Cross-case comparison across 3–6 purposive cases combining interviews, observations, and archival documents.",
      zh: "跨 3–6 个典型案例对比，结合访谈、观察与二手档案进行三角验证。",
    },
    methodTag: "Cross-Case Triangulation",
  },
];

export const QUAN_DESIGNS: DesignSubOption[] = [
  {
    id: "pls-mediation",
    title: { vi: "Mô hình Trung gian Song song (PLS-SEM)", en: "Parallel Mediation Model (PLS-SEM)", zh: "并行中介模型（PLS-SEM）" },
    desc: {
      vi: "Mở hộp đen cơ chế: X tác động đến Y thông qua 2–3 biến trung gian tâm lý/nhận thức; chạy Bootstrap 2.000 mẫu.",
      en: "Open the causal black box: X influences Y through 2–3 parallel mediators tested via 2,000-resample Bootstrap.",
      zh: "打开因果黑箱：X 通过 2–3 个并行中介影响 Y，采用 2,000 次 Bootstrap 抽样检验。",
    },
    methodTag: "PLS-SEM + Bootstrap",
  },
  {
    id: "moderation",
    title: { vi: "Mô hình Điều tiết (Moderation / PROCESS)", en: "Moderation Interaction Model (PROCESS)", zh: "调节效应模型（PROCESS）" },
    desc: {
      vi: "Tìm 'điều kiện biên': Tác động của X lên Y mạnh lên hay yếu đi khi có biến điều tiết W (VD: rủi ro, quyền riêng tư)?",
      en: "Find boundary conditions: Does X → Y strengthen or weaken across levels of moderator W (e.g., risk, privacy)?",
      zh: "识别边界条件：在调节变量 W 的不同水平下，X → Y 的效应是增强还是减弱？",
    },
    methodTag: "Interaction Slope Test",
  },
  {
    id: "experiment",
    title: { vi: "Thực nghiệm A/B (Between-Subjects ANOVA)", en: "Scenario Experiment (A/B ANOVA)", zh: "情景实验（组间 ANOVA）" },
    desc: {
      vi: "Phân bổ ngẫu nhiên người tham gia vào Nhóm Can thiệp (X cao) vs. Nhóm Đối chứng (X thấp) để chứng minh nhân quả mạnh.",
      en: "Randomly assign participants to Treatment (High X) vs. Control (Low X) scenarios for strong causal inference.",
      zh: "将受试者随机分配至实验组（高 X）与对照组（低 X），提供强因果推断证据。",
    },
    methodTag: "RCT / ANOVA + Cohen's d",
  },
];

export const MIXED_DESIGNS: DesignSubOption[] = [
  {
    id: "exploratory-seq",
    title: {
      vi: "Tuần tự Khám phá (QUAL → QUAN)",
      en: "Exploratory Sequential (QUAL → QUAN)",
      zh: "探索性序列设计（QUAL → QUAN）",
    },
    desc: {
      vi: "Pha 1 phỏng vấn chuyên gia/người dùng để hiệu chỉnh thang đo → Pha 2 khảo sát định lượng PLS-SEM (giống ví dụ mẫu TMĐT).",
      en: "Phase 1 interviews refine scales & constructs → Phase 2 quantitative PLS-SEM survey validates the model.",
      zh: "第 1 阶段通过访谈修订量表与构念 → 第 2 阶段开展大样本 PLS-SEM 定量检验。",
    },
    methodTag: "QUAL → Scale → PLS-SEM",
  },
  {
    id: "explanatory-seq",
    title: {
      vi: "Tuần tự Giải thích (QUAN → QUAL)",
      en: "Explanatory Sequential (QUAN → QUAL)",
      zh: "解释性序列设计（QUAN → QUAL）",
    },
    desc: {
      vi: "Pha 1 chạy khảo sát định lượng → Pha 2 phỏng vấn sâu để giải thích TẠI SAO có giả thuyết bị bác bỏ hoặc kết quả bất ngờ.",
      en: "Phase 1 quantitative survey → Phase 2 follow-up interviews explain WHY specific hypotheses failed or diverged.",
      zh: "第 1 阶段定量检验 → 第 2 阶段深度访谈，专门解释为何部分假设未通过或出现反常发现。",
    },
    methodTag: "PLS-SEM → Explain Nulls",
  },
  {
    id: "convergent",
    title: {
      vi: "Hội tụ Song song (QUAL + QUAN)",
      en: "Convergent Parallel (QUAL + QUAN)",
      zh: "收敛并行设计（QUAL + QUAN）",
    },
    desc: {
      vi: "Thu thập đồng thời dữ liệu phỏng vấn và khảo sát, sau đó đối chiếu hội tụ (Joint Display) để tăng độ tin cậy chéo.",
      en: "Collect qualitative and quantitative data concurrently, then merge via a Joint Display for triangulation.",
      zh: "同步收集访谈与问卷数据，通过联合展示表（Joint Display）进行交叉验证。",
    },
    methodTag: "Parallel Triangulation",
  },
];

/* -------------------------------------------------------------------------- */
/* 3. CASCADING SIMULATION ENGINE (REAL CONSEQUENCES)                         */
/* -------------------------------------------------------------------------- */

export interface SimulationConfig {
  problem: ParsedResearchProblem;
  track: ResearchTrack;
  qualDesign: QualDesignId;
  quanDesign: QuanDesignId;
  mixedDesign: MixedDesignId;
  // Step 3 (Instrument)
  qualProbes: number; // 4..14
  qualTriangulation: boolean;
  qualMemberCheck: boolean;
  itemsPerConstruct: number; // 3..6
  likertPoints: 5 | 7;
  screeningCount: number; // 0..4
  pilotReview: boolean;
  // Step 4 (Sampling & Cleaning)
  qualSampleN: number; // 4..28
  qualSaturationRule: boolean;
  quanSampleN: number; // 40..450
  cleaningRigor: CleaningRigor;
}

export interface SimulatedPathResult {
  id: string;
  label: string;
  beta: number;
  se: number;
  tStat: number;
  pValue: number;
  ciLow: number;
  ciHigh: number;
  supported: boolean;
  isType2Warning: boolean;
}

export interface QualSimulationOutput {
  saturationCurve: { interview: number; newCodes: number; cumulativeThemes: number }[];
  saturationReachedAt: number | null;
  cohenKappa: number;
  credibilityScore: number;
  transferabilityScore: number;
  dependabilityScore: number;
  confirmabilityScore: number;
  emergentThemes: { code: string; name: string; quoteCount: number }[];
  warnings: TriText[];
}

export interface QuanSimulationOutput {
  minRequiredN: number;
  estimatedDropoutPct: number;
  rawNeededN: number;
  totalItems: number;
  cronbachAlpha: number;
  ave: number;
  maxHtmt: number;
  harmanCmbPct: number;
  maxVif: number;
  srmr: number;
  r2Y: number;
  paths: SimulatedPathResult[];
  measurementPassed: boolean;
  warnings: TriText[];
}

export interface SimulationResult {
  qual?: QualSimulationOutput;
  quan?: QuanSimulationOutput;
  rigorScore: number;
  grade: "A" | "B" | "C" | "D";
  reviewerNotes: { type: "strength" | "warning" | "critical"; text: TriText }[];
}

// Deterministic small hash from user topic so different topics feel distinct yet stable
function topicSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000; // 0..1
}

export function runCascadingSimulation(cfg: SimulationConfig): SimulationResult {
  const seed = topicSeed(`${cfg.problem.factorX}|${cfg.problem.outcomeY}`);
  const jitter = (seed - 0.5) * 0.06; // -0.03..+0.03

  let qualOut: QualSimulationOutput | undefined;
  let quanOut: QuanSimulationOutput | undefined;
  const reviewerNotes: { type: "strength" | "warning" | "critical"; text: TriText }[] = [];

  /* -------------------- QUALITATIVE SIMULATION -------------------- */
  if (cfg.track === "qualitative" || cfg.track === "mixed") {
    const n = cfg.qualSampleN;
    const curve: { interview: number; newCodes: number; cumulativeThemes: number }[] = [];
    let cum = 0;
    let satAt: number | null = null;
    const baseRichness = cfg.qualProbes >= 8 ? 1 : 0.72;

    for (let i = 1; i <= n; i++) {
      const rawNew = Math.max(0, Math.round((8.5 * baseRichness) * Math.exp(-0.22 * (i - 1))));
      cum += rawNew;
      curve.push({ interview: i, newCodes: rawNew, cumulativeThemes: cum });
      if (rawNew === 0 && satAt === null && i >= 6) {
        satAt = i;
      }
    }

    const kappa = Number(
      Math.min(
        0.94,
        0.62 + (cfg.qualMemberCheck ? 0.14 : 0) + (cfg.qualTriangulation ? 0.11 : 0) + (cfg.qualProbes >= 8 ? 0.05 : 0),
      ).toFixed(2),
    );

    const credibility = Math.min(
      100,
      45 + (cfg.qualMemberCheck ? 25 : 0) + (cfg.qualTriangulation ? 20 : 0) + (cfg.qualProbes >= 8 ? 10 : 0),
    );
    const transferability = Math.min(100, 40 + Math.min(35, n * 2.5) + (cfg.qualDesign === "case-study" ? 15 : 10));
    const dependability = Math.min(100, 50 + (cfg.qualSaturationRule ? 25 : 0) + (cfg.qualTriangulation ? 20 : 0));
    const confirmability = Math.min(100, 45 + (cfg.qualMemberCheck ? 30 : 0) + (cfg.qualTriangulation ? 20 : 0));

    const qualWarnings: TriText[] = [];
    if (n < 10 && !satAt) {
      qualWarnings.push({
        vi: `Cỡ mẫu phỏng vấn (n = ${n}) quá nhỏ — đường cong mã mới chưa chạm điểm bão hòa (Data Saturation). Khuyến nghị nâng lên n ≥ 12–15.`,
        en: `Interview sample (n = ${n}) is too small — new codes have not reached Data Saturation. Increase to n ≥ 12–15.`,
        zh: `访谈样本量（n = ${n}）偏小，新编码尚未达到理论饱和点（Data Saturation），建议提升至 n ≥ 12–15。`,
      });
      reviewerNotes.push({
        type: "critical",
        text: {
          vi: `Phản biện Định tính: Mẫu n = ${n} chưa đạt bão hòa dữ liệu, kết quả dễ bị cho là thiếu đại diện lý thuyết.`,
          en: `Qualitative Critique: Sample n = ${n} stopped before thematic saturation, risking premature closure.`,
          zh: `定性审稿意见：n = ${n} 尚未达到主题饱和即终止访谈，存在过早收敛风险。`,
        },
      });
    } else {
      reviewerNotes.push({
        type: "strength",
        text: {
          vi: `Pha Định tính đạt bão hòa mã tốt (n = ${n}, Cohen's κ = ${kappa}).`,
          en: `Qualitative phase achieved strong thematic saturation (n = ${n}, Cohen's κ = ${kappa}).`,
          zh: `定性阶段达到良好的主题饱和度（n = ${n}，Cohen's κ = ${kappa}）。`,
        },
      });
    }

    if (!cfg.qualTriangulation || !cfg.qualMemberCheck) {
      qualWarnings.push({
        vi: "Thiếu Kiểm chứng chéo (Triangulation) hoặc Xác nhận người tham gia (Member Checking) làm giảm độ tin cậy (Credibility).",
        en: "Missing Triangulation or Member Checking lowers qualitative Credibility and Confirmability.",
        zh: "缺少三角验证（Triangulation）或成员核查（Member Checking），降低了研究可信度。",
      });
    }

    qualOut = {
      saturationCurve: curve,
      saturationReachedAt: satAt,
      cohenKappa: kappa,
      credibilityScore: credibility,
      transferabilityScore: Math.round(transferability),
      dependabilityScore: dependability,
      confirmabilityScore: confirmability,
      emergentThemes: [
        { code: "TH-01", name: cfg.problem.suggestedMediators[0], quoteCount: Math.max(4, Math.round(n * 0.8)) },
        { code: "TH-02", name: cfg.problem.suggestedMediators[1], quoteCount: Math.max(3, Math.round(n * 0.65)) },
        { code: "TH-03", name: cfg.problem.suggestedMediators[2], quoteCount: Math.max(3, Math.round(n * 0.72)) },
        { code: "TH-04", name: cfg.problem.suggestedModerator, quoteCount: Math.max(2, Math.round(n * 0.45)) },
      ],
      warnings: qualWarnings,
    };
  }

  /* -------------------- QUANTITATIVE SIMULATION -------------------- */
  if (cfg.track === "quantitative" || cfg.track === "mixed") {
    const constructCount = cfg.quanDesign === "pls-mediation" ? 5 : cfg.quanDesign === "moderation" ? 3 : 2;
    const totalItems = constructCount * cfg.itemsPerConstruct + cfg.screeningCount;

    // Fatigue & dropout increases with survey length
    const estimatedDropoutPct = Math.min(35, Math.max(8, Math.round(6 + totalItems * 0.45 - (cfg.pilotReview ? 3 : 0))));
    // Minimum required N (Kock & Hadaya 2018 / Hair 2017)
    const minRequiredN =
      cfg.quanDesign === "pls-mediation" ? 155 : cfg.quanDesign === "moderation" ? 120 : 128;
    const rawNeededN = Math.ceil(cfg.quanSampleN / (1 - estimatedDropoutPct / 100));

    // Measurement quality responds to cleaningRigor, pilotReview, screeningCount, and itemsPerConstruct
    const cleanPenalty = cfg.cleaningRigor === "none" ? 1 : cfg.cleaningRigor === "moderate" ? 0.35 : 0;
    const pilotBonus = cfg.pilotReview ? 0.04 : -0.05;
    const mixedBonus = cfg.track === "mixed" && cfg.mixedDesign === "exploratory-seq" ? 0.03 : 0;

    const cronbachAlpha = Number(
      Math.min(0.94, Math.max(0.62, 0.85 + pilotBonus + mixedBonus - cleanPenalty * 0.08 + (cfg.itemsPerConstruct - 4) * 0.015)).toFixed(3),
    );
    const ave = Number(
      Math.min(0.82, Math.max(0.41, 0.71 + pilotBonus + mixedBonus - cleanPenalty * 0.16)).toFixed(3),
    );
    const maxHtmt = Number(
      Math.min(0.96, Math.max(0.48, 0.59 + cleanPenalty * 0.31 - (cfg.pilotReview ? 0.04 : -0.05))).toFixed(3),
    );
    const harmanCmbPct = Number(
      Math.min(68, Math.max(24, 34.1 + cleanPenalty * 23.5 - cfg.screeningCount * 1.1)).toFixed(1),
    );
    const maxVif = Number(Math.min(4.8, Math.max(1.15, 1.41 + cleanPenalty * 1.9)).toFixed(2));
    const srmr = Number(Math.min(0.115, Math.max(0.048, 0.064 + cleanPenalty * 0.032 + (cfg.quanSampleN < 100 ? 0.014 : 0))).toFixed(3));

    const measurementPassed =
      cronbachAlpha >= 0.7 && ave >= 0.5 && maxHtmt < 0.85 && harmanCmbPct < 50 && maxVif < 3.0 && srmr < 0.08;

    // Structural Paths: SE scales inversely with sqrt(N) -> small N causes real Type II errors!
    const seScale = Math.sqrt(318 / Math.max(35, cfg.quanSampleN)) * (1 + cleanPenalty * 0.42);
    const [m1, m2, m3] = cfg.problem.suggestedMediators;
    const X = cfg.problem.factorX;
    const Y = cfg.problem.outcomeY;
    const W = cfg.problem.suggestedModerator;

    const makePath = (id: string, label: string, trueBeta: number, baseSe: number): SimulatedPathResult => {
      const beta = Number((trueBeta + (trueBeta > 0.05 ? jitter : 0)).toFixed(3));
      const se = Number((baseSe * seScale).toFixed(3));
      const tStat = Number((Math.abs(beta) / Math.max(0.01, se)).toFixed(3));
      const pValue =
        tStat >= 3.29 ? 0.001 : tStat >= 2.58 ? 0.01 : tStat >= 1.96 ? 0.042 : tStat >= 1.65 ? 0.098 : tStat >= 1.0 ? 0.317 : 0.764;
      const ciLow = Number((beta - 1.96 * se).toFixed(3));
      const ciHigh = Number((beta + 1.96 * se).toFixed(3));
      const supported = pValue < 0.05 && !(ciLow <= 0 && ciHigh >= 0);
      const isType2Warning = trueBeta >= 0.2 && !supported;
      return { id, label, beta, se, tStat, pValue, ciLow, ciHigh, supported, isType2Warning };
    };

    let paths: SimulatedPathResult[] = [];
    if (cfg.quanDesign === "pls-mediation") {
      paths = [
        makePath("H1", `${X} → ${m1}`, 0.4, 0.052),
        makePath("H2", `${X} → ${m2}`, 0.338, 0.049),
        makePath("H3", `${X} → ${m3}`, 0.49, 0.045),
        makePath("H4", `${m1} → ${Y}`, 0.298, 0.065),
        makePath("H5", `${m2} → ${Y}`, -0.017, 0.056), // Authentic null path!
        makePath("H6", `${m3} → ${Y}`, 0.248, 0.065),
      ];
    } else if (cfg.quanDesign === "moderation") {
      paths = [
        makePath("H1", `${X} → ${Y}`, 0.342, 0.058),
        makePath("H2", `${W} → ${Y}`, -0.185, 0.062),
        makePath("H3", `${X} × ${W} → ${Y}`, -0.214, 0.068),
      ];
    } else {
      paths = [
        makePath("H1", `Treatment (${X} High vs Low) → ${Y}`, 0.385, 0.064),
        makePath("H2", `Manipulation Check (${X})`, 0.56, 0.048),
      ];
    }

    const r2Y = Number(Math.min(0.48, Math.max(0.11, 0.224 - cleanPenalty * 0.06 + (cfg.pilotReview ? 0.02 : 0))).toFixed(3));

    const quanWarnings: TriText[] = [];
    if (cfg.quanSampleN < minRequiredN) {
      quanWarnings.push({
        vi: `Cỡ mẫu N = ${cfg.quanSampleN} thấp hơn ngưỡng tối thiểu (${minRequiredN}). Sai số chuẩn SE bị phình to, dễ gây Lỗi loại II (bác bỏ oan giả thuyết đúng)!`,
        en: `Sample size N = ${cfg.quanSampleN} is below minimum (${minRequiredN}). Inflated SE increases Type II error risk (missing real effects)!`,
        zh: `样本量 N = ${cfg.quanSampleN} 低于最低要求（${minRequiredN}）。标准误 SE 扩大，易引发第 II 类错误（漏检真实效应）！`,
      });
      reviewerNotes.push({
        type: "critical",
        text: {
          vi: `Phản biện Định lượng: Cỡ mẫu N = ${cfg.quanSampleN} thiếu lực thống kê (yêu cầu ≥ ${minRequiredN}). Hãy quay lại Bước 4 tăng N để xem p-value phục hồi!`,
          en: `Quantitative Critique: Sample N = ${cfg.quanSampleN} is underpowered (need ≥ ${minRequiredN}). Return to Step 4 to raise N and watch p-values recover!`,
          zh: `定量审稿意见：样本量 N = ${cfg.quanSampleN} 检验力不足（需 ≥ ${minRequiredN}）。返回第 4 步提高 N 可观察显著性恢复！`,
        },
      });
    } else {
      reviewerNotes.push({
        type: "strength",
        text: {
          vi: `Cỡ mẫu N = ${cfg.quanSampleN} đáp ứng tốt yêu cầu lực thống kê (≥ ${minRequiredN}).`,
          en: `Sample size N = ${cfg.quanSampleN} comfortably meets statistical power requirements (≥ ${minRequiredN}).`,
          zh: `样本量 N = ${cfg.quanSampleN} 充分满足统计检验力要求（≥ ${minRequiredN}）。`,
        },
      });
    }

    if (cfg.cleaningRigor === "none") {
      quanWarnings.push({
        vi: `Bạn đã BỎ QUA bước làm sạch dữ liệu! Hậu quả: Harman CMB tăng vọt lên ${harmanCmbPct}% (> 50%) và HTMT = ${maxHtmt} (> 0,85) — mô hình đo lường KHÔNG ĐẠT chuẩn.`,
        en: `You skipped data cleaning! Consequence: Harman CMB surged to ${harmanCmbPct}% (> 50%) and HTMT hit ${maxHtmt} (> 0.85) — measurement model FAILED.`,
        zh: `您跳过了数据清洗！后果：Harman 单因子检验飙升至 ${harmanCmbPct}%（> 50%）且 HTMT = ${maxHtmt}（> 0.85），测量模型未通过。`,
      });
      reviewerNotes.push({
        type: "critical",
        text: {
          vi: "Phản biện Dữ liệu: Không loại phiếu straight-lining & speeder gây sai lệch phương pháp chung (CMB > 50%).",
          en: "Data Audit Critique: Keeping straight-liners & speeders triggered severe Common Method Bias (CMB > 50%).",
          zh: "数据审计意见：未剔除直线作答与过快作答问卷，导致严重的共同方法偏差（CMB > 50%）。",
        },
      });
    }

    if (!cfg.pilotReview) {
      quanWarnings.push({
        vi: "Chưa thực hiện phỏng vấn thử / tham vấn chuyên gia trước khi phát phiếu khiến AVE giảm và tăng rủi ro câu hỏi mơ hồ.",
        en: "Skipping pilot/expert review lowered AVE and increased item ambiguity.",
        zh: "跳过预调研/专家评审导致 AVE 下降并增加题项歧义风险。",
      });
    }

    quanOut = {
      minRequiredN,
      estimatedDropoutPct,
      rawNeededN,
      totalItems,
      cronbachAlpha,
      ave,
      maxHtmt,
      harmanCmbPct,
      maxVif,
      srmr,
      r2Y,
      paths,
      measurementPassed,
      warnings: quanWarnings,
    };
  }

  /* -------------------- OVERALL RIGOR SCORE -------------------- */
  let score = 100;
  if (qualOut) {
    if (cfg.qualSampleN < 10 && !qualOut.saturationReachedAt) score -= 22;
    if (!cfg.qualTriangulation) score -= 12;
    if (!cfg.qualMemberCheck) score -= 10;
    if (cfg.qualProbes < 6) score -= 8;
  }
  if (quanOut) {
    if (cfg.quanSampleN < quanOut.minRequiredN) score -= 22;
    if (cfg.cleaningRigor === "none") score -= 25;
    else if (cfg.cleaningRigor === "moderate") score -= 8;
    if (!cfg.pilotReview) score -= 10;
    if (cfg.screeningCount === 0) score -= 8;
  }
  if (cfg.track === "mixed" && qualOut && quanOut && score >= 85) {
    reviewerNotes.push({
      type: "strength",
      text: {
        vi: "Thiết kế Mixed Methods tích hợp tốt 2 giai đoạn — vừa có bằng chứng thống kê vừa giải thích được bối cảnh sâu.",
        en: "Well-integrated Mixed Methods design combining statistical validity with rich contextual explanation.",
        zh: "混合方法设计有机整合了两阶段证据，兼顾统计效度与深层情境解释力。",
      },
    });
  }

  const rigorScore = Math.max(25, Math.min(100, score));
  const grade: "A" | "B" | "C" | "D" =
    rigorScore >= 85 ? "A" : rigorScore >= 70 ? "B" : rigorScore >= 55 ? "C" : "D";

  return {
    qual: qualOut,
    quan: quanOut,
    rigorScore,
    grade,
    reviewerNotes,
  };
}
