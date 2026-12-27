import type { SupportedLanguage } from "@/lib/i18n";

export interface TriText {
  vi: string;
  en: string;
  zh: string;
}

export function pickTri(lang: SupportedLanguage, text: TriText): string {
  if (lang === "zh") return text.zh;
  if (lang === "en") return text.en;
  return text.vi;
}

export interface SimulationStageMeta {
  id: number;
  slug: string;
  shortTitle: TriText;
  title: TriText;
  subtitle: TriText;
  durationHint: TriText;
  outputLabel: TriText;
}

export const SIMULATION_STAGES: SimulationStageMeta[] = [
  {
    id: 1,
    slug: "ideation",
    shortTitle: {
      vi: "01. Ý tưởng & Câu hỏi",
      en: "01. Idea & RQs",
      zh: "01. 选题与问题",
    },
    title: {
      vi: "Bước 1: Xác định Vấn đề, Khoảng trống & Câu hỏi Nghiên cứu",
      en: "Step 1: Problem Framing, Research Gap & Research Questions",
      zh: "第 1 步：确定研究问题、研究空白与研究问题（RQs）",
    },
    subtitle: {
      vi: "Biến một hiện tượng thực tiễn mơ hồ thành bài toán khoa học có khoảng trống rõ ràng và kiểm chứng được.",
      en: "Turn a broad practical observation into a focused, testable scientific inquiry with a clear gap.",
      zh: "将宽泛的现实观察转化为具有清晰研究空白且可检验的科学问题。",
    },
    durationHint: { vi: "Tuần 1–2", en: "Weeks 1–2", zh: "第 1–2 周" },
    outputLabel: {
      vi: "Đầu ra: Đề cương & 4 câu hỏi nghiên cứu",
      en: "Output: Proposal & 4 Research Questions",
      zh: "产出：研究提纲与 4 个研究问题",
    },
  },
  {
    id: 2,
    slug: "theory-model",
    shortTitle: {
      vi: "02. Lý thuyết & Mô hình",
      en: "02. Theory & Model",
      zh: "02. 理论与模型",
    },
    title: {
      vi: "Bước 2: Chọn Lý thuyết nền & Thiết kế Mô hình Giả thuyết",
      en: "Step 2: Foundational Theories & Conceptual Model Design",
      zh: "第 2 步：选择基础理论与构建假设模型",
    },
    subtitle: {
      vi: "Mỗi mũi tên trong mô hình không thể vẽ theo cảm tính — nó phải đứng trên vai các lý thuyết kinh điển.",
      en: "Every arrow in a research model must stand on established theory rather than intuition.",
      zh: "模型中的每一条路径箭头都不能凭感觉绘制，必须建立在成熟理论基础之上。",
    },
    durationHint: { vi: "Tuần 3–4", en: "Weeks 3–4", zh: "第 3–4 周" },
    outputLabel: {
      vi: "Đầu ra: Mô hình 5 biến & 9 giả thuyết",
      en: "Output: 5-Construct Model & 9 Hypotheses",
      zh: "产出：5 潜变量模型与 9 条假设",
    },
  },
  {
    id: 3,
    slug: "scale-qualitative",
    shortTitle: {
      vi: "03. Định tính & Thang đo",
      en: "03. Qualitative & Scales",
      zh: "03. 定性与量表",
    },
    title: {
      vi: "Bước 3: Nghiên cứu Định tính & Hiệu chỉnh Thang đo",
      en: "Step 3: Qualitative Validation & Measurement Scale Adaptation",
      zh: "第 3 步：定性访谈与测量量表本土化修订",
    },
    subtitle: {
      vi: "Kế thừa thang đo quốc tế, dịch xuôi–ngược, tham vấn chuyên gia và bắt lỗi câu hỏi trước khi khảo sát.",
      en: "Adapt validated scales, refine wording with experts and consumers, and eliminate item flaws before launch.",
      zh: "继承成熟量表，结合专家与消费者访谈修订题项，并在发放问卷前排除题项缺陷。",
    },
    durationHint: { vi: "Tuần 5–6", en: "Weeks 5–6", zh: "第 5–6 周" },
    outputLabel: {
      vi: "Đầu ra: 21 biến quan sát (Likert 5 mức)",
      en: "Output: 21 Observed Items (5-Point Likert)",
      zh: "产出：21 个观测题项（5 点 Likert 量表）",
    },
  },
  {
    id: 4,
    slug: "sampling-cleaning",
    shortTitle: {
      vi: "04. Cỡ mẫu & Lọc dữ liệu",
      en: "04. Sampling & Cleaning",
      zh: "04. 抽样与清洗",
    },
    title: {
      vi: "Bước 4: Tính Cỡ mẫu, Thu thập Khảo sát & Làm sạch Dữ liệu",
      en: "Step 4: Sample Size Calculation, Data Collection & Cleaning",
      zh: "第 4 步：样本量计算、问卷收集与数据清洗",
    },
    subtitle: {
      vi: "Dữ liệu rác sẽ cho ra kết quả rác. Học cách tính cỡ mẫu tối thiểu và loại bỏ phiếu trả lời không hợp lệ.",
      en: "Garbage in, garbage out. Practice minimum sample sizing and screening out invalid responses.",
      zh: "垃圾数据只会产生垃圾结论。演练最小样本量计算与无效问卷剔除。",
    },
    durationHint: { vi: "Tuần 7–10", en: "Weeks 7–10", zh: "第 7–10 周" },
    outputLabel: {
      vi: "Đầu ra: 318 phiếu hợp lệ (từ 356 phiếu thu về)",
      en: "Output: 318 Valid Cases (from 356 Collected)",
      zh: "产出：318 份有效样本（回收 356 份）",
    },
  },
  {
    id: 5,
    slug: "pls-sem-lab",
    shortTitle: {
      vi: "05. Kiểm định PLS-SEM",
      en: "05. PLS-SEM Lab",
      zh: "05. PLS-SEM 检验",
    },
    title: {
      vi: "Bước 5: Kiểm định Mô hình Đo lường & Mô hình Cấu trúc (PLS-SEM)",
      en: "Step 5: Measurement & Structural Model Evaluation (PLS-SEM)",
      zh: "第 5 步：测量模型与结构模型检验（PLS-SEM）",
    },
    subtitle: {
      vi: "Tương tác trực tiếp với hệ số tải, AVE, HTMT, Bootstrap 2.000 mẫu và mô phỏng tác động trung gian.",
      en: "Interact with outer loadings, AVE, HTMT, 2,000-resample Bootstrap, and mediation what-if simulations.",
      zh: "交互式检验外部载荷、AVE、HTMT、2,000 次 Bootstrap 抽样与中介效应情景模拟。",
    },
    durationHint: { vi: "Tuần 11–13", en: "Weeks 11–13", zh: "第 11–13 周" },
    outputLabel: {
      vi: "Đầu ra: 7/9 giả thuyết được chấp nhận",
      en: "Output: 7 of 9 Hypotheses Supported",
      zh: "产出：7/9 条研究假设获得支持",
    },
  },
  {
    id: 6,
    slug: "discussion-blueprint",
    shortTitle: {
      vi: "06. Thảo luận & Bản đồ",
      en: "06. Implications & Plan",
      zh: "06. 讨论与蓝图",
    },
    title: {
      vi: "Bước 6: Giải thích Giả thuyết Bác bỏ, Hàm ý & Lộ trình của Bạn",
      en: "Step 6: Interpreting Null Findings, Implications & Your Blueprint",
      zh: "第 6 步：解读未支持假设、管理启示与个人研究蓝图",
    },
    subtitle: {
      vi: "Học cách biến giả thuyết bị bác bỏ thành đóng góp học thuật, rút ra hàm ý thực tiễn và xuất kế hoạch riêng.",
      en: "Learn why rejected hypotheses are valuable, translate beta coefficients into action, and export your plan.",
      zh: "学习如何将未通过检验的假设转化为学术贡献，提炼管理启示并导出个人研究蓝图。",
    },
    durationHint: { vi: "Tuần 14–16", en: "Weeks 14–16", zh: "第 14–16 周" },
    outputLabel: {
      vi: "Đầu ra: Báo cáo hoàn chỉnh & Lộ trình cá nhân",
      en: "Output: Final Report & Personal Roadmap",
      zh: "产出：完整研究报告与个人行动蓝图",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* STAGE 1: IDEATION & RESEARCH QUESTION CHALLENGE                            */
/* -------------------------------------------------------------------------- */

export interface RqOption {
  id: string;
  text: TriText;
  verdict: "weak" | "medium" | "strong";
  feedback: TriText;
}

export const RQ_CHALLENGE_OPTIONS: RqOption[] = [
  {
    id: "rq-broad",
    text: {
      vi: "Thương mại điện tử tại TP. Hồ Chí Minh đang phát triển như thế nào trong những năm gần đây?",
      en: "How has e-commerce in Ho Chi Minh City been developing in recent years?",
      zh: "近年来胡志明市的电子商务发展情况如何？",
    },
    verdict: "weak",
    feedback: {
      vi: "Quá rộng và chỉ mang tính mô tả báo cáo thị trường. Không có biến độc lập, biến phụ thuộc hay cơ chế nhân quả để kiểm định khoa học.",
      en: "Too broad and purely descriptive. It lacks clear independent/dependent variables or a testable causal mechanism.",
      zh: "过于宽泛且仅停留在市场描述层面，缺乏明确的自变量、因变量与可检验的因果机制。",
    },
  },
  {
    id: "rq-direct-only",
    text: {
      vi: "Cá nhân hóa nhận thức có ảnh hưởng đến ý định mua hàng trên sàn thương mại điện tử hay không?",
      en: "Does perceived personalization affect purchase intention on e-commerce platforms?",
      zh: "感知个性化是否会影响电商平台上的购买意愿？",
    },
    verdict: "medium",
    feedback: {
      vi: "Đã có biến X và Y rõ ràng, nhưng câu hỏi dạng Có/Không quá đơn giản — chưa giải thích được TẠI SAO và BẰNG CƠ CHẾ NÀO cá nhân hóa dẫn tới ý định mua (dễ bị phản biện chê thiếu chiều sâu lý thuyết).",
      en: "Clear X and Y variables, yet a simple Yes/No direct-effect question fails to explain HOW or WHY personalization drives purchase intention.",
      zh: "虽然明确了 X 与 Y，但简单的是/否直接效应问题未能解释“为何及通过何种机制”产生影响，理论深度不足。",
    },
  },
  {
    id: "rq-mediation",
    text: {
      vi: "Cá nhân hóa nhận thức tác động đến ý định mua hàng thông qua vai trò trung gian song song của tính phù hợp, sự tin cậy và tính hữu ích ở mức độ nào, và cơ chế nào giữ vai trò chủ đạo?",
      en: "To what extent does perceived personalization drive purchase intention through the parallel mediating roles of perceived relevance, trust, and perceived usefulness, and which mechanism dominates?",
      zh: "感知个性化在多大程度上通过感知相关性、信任与感知有用性的并行中介作用影响购买意愿，其中哪种机制占主导地位？",
    },
    verdict: "strong",
    feedback: {
      vi: "Chuẩn xác! Câu hỏi vừa định lượng được mức độ tác động, vừa mở hộp đen cơ chế tâm lý (3 biến trung gian) và so sánh tầm quan trọng tương đối — giải quyết đúng khoảng trống nghiên cứu.",
      en: "Spot on! This question quantifies effect sizes, opens the psychological black box via three parallel mediators, and compares which pathway dominates.",
      zh: "非常精准！该问题既能定量测量效应大小，又能通过三个并行中介打开心理机制“黑箱”，并比较不同路径的相对重要性。",
    },
  },
];

export interface GapIngredient {
  id: string;
  label: TriText;
  role: TriText;
  detail: TriText;
}

export const GAP_INGREDIENTS: GapIngredient[] = [
  {
    id: "context",
    label: {
      vi: "Bối cảnh thực tiễn",
      en: "Practical Context",
      zh: "现实背景",
    },
    role: {
      vi: "Nền kinh tế số & TMĐT đô thị lớn",
      en: "Rapidly expanding urban e-commerce",
      zh: "高速增长的城市电商市场",
    },
    detail: {
      vi: "Cạnh tranh gay gắt khiến tiếp thị đại trà gây quá tải thông tin; sàn TMĐT chuyển mạnh sang đề xuất sản phẩm cá nhân hóa dựa trên dữ liệu hành vi.",
      en: "Intense competition causes mass marketing fatigue; platforms increasingly rely on behavioral data to deliver personalized product recommendations.",
      zh: "激烈竞争导致大众营销信息过载，电商平台日益依赖行为数据提供个性化商品推荐。",
    },
  },
  {
    id: "paradox",
    label: {
      vi: "Nghịch lý lý thuyết",
      en: "Theoretical Paradox",
      zh: "理论悖论",
    },
    role: {
      vi: "Nghịch lý sự riêng tư (Personalization Paradox)",
      en: "The Personalization–Privacy Paradox",
      zh: "个性化—隐私悖论（Personalization Paradox）",
    },
    detail: {
      vi: "Người tiêu dùng thích gợi ý đúng nhu cầu (tăng tính phù hợp & hữu ích), nhưng lo ngại bị theo dõi dữ liệu có thể làm xói mòn sự tin cậy.",
      en: "Consumers welcome tailored recommendations (higher relevance & usefulness), yet opaque tracking can trigger privacy anxiety and erode trust.",
      zh: "消费者喜爱精准推荐（提升相关性与有用性），但不透明的数据追踪可能引发隐私焦虑并削弱信任。",
    },
  },
  {
    id: "gap",
    label: {
      vi: "Khoảng trống nghiên cứu",
      en: "Empirical Research Gap",
      zh: "实证研究空白",
    },
    role: {
      vi: "Thiếu kiểm định đồng thời 3 cơ chế trung gian",
      en: "Lack of simultaneous 3-mediator testing",
      zh: "缺乏对三大中介机制的同步检验",
    },
    detail: {
      vi: "Các công trình trước thường chỉ kiểm tra riêng lẻ từng biến hoặc dừng ở mức khái niệm; cần kiểm định đồng thời Tính phù hợp, Sự tin cậy và Tính hữu ích trong cùng một mô hình.",
      en: "Prior studies tested single mediators in isolation or remained conceptual; testing Relevance, Trust, and Usefulness simultaneously clarifies which pathway truly converts.",
      zh: "既有研究多单独检验单一中介或停留在概念探讨；在同一模型中同步检验相关性、信任与有用性可明确真正驱动转化的路径。",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* STAGE 2: THEORIES, CONSTRUCTS & 9 HYPOTHESES                               */
/* -------------------------------------------------------------------------- */

export type ConstructId = "CNH" | "TPH" | "TC" | "THI" | "YDM";

export interface ConstructNode {
  id: ConstructId;
  code: TriText;
  name: TriText;
  role: "independent" | "mediator" | "dependent";
  itemsCount: number;
  mean: number;
  sd: number;
  r2?: number;
  r2Adj?: number;
  q2Predict?: number;
  alpha: number;
  rhoA: number;
  cr: number;
  ave: number;
  definition: TriText;
}

export const CONSTRUCTS: ConstructNode[] = [
  {
    id: "CNH",
    code: { vi: "CNH", en: "PP", zh: "PP (CNH)" },
    name: {
      vi: "Cá nhân hóa nhận thức",
      en: "Perceived Personalization",
      zh: "感知个性化",
    },
    role: "independent",
    itemsCount: 4,
    mean: 2.645,
    sd: 1.2,
    alpha: 0.873,
    rhoA: 0.887,
    cr: 0.913,
    ave: 0.725,
    definition: {
      vi: "Mức độ người tiêu dùng cảm nhận đề xuất sản phẩm được điều chỉnh riêng theo sở thích, nhu cầu và hoàn cảnh mua sắm của họ.",
      en: "The degree to which consumers perceive product recommendations as tailored to their personal preferences, needs, and shopping context.",
      zh: "消费者感知到商品推荐是根据其个人偏好、需求与购物情境量身定制的程度。",
    },
  },
  {
    id: "TPH",
    code: { vi: "TPH", en: "PR", zh: "PR (TPH)" },
    name: {
      vi: "Tính phù hợp",
      en: "Perceived Relevance",
      zh: "感知相关性",
    },
    role: "mediator",
    itemsCount: 4,
    mean: 2.754,
    sd: 1.149,
    r2: 0.16,
    r2Adj: 0.157,
    q2Predict: 0.153,
    alpha: 0.89,
    rhoA: 0.894,
    cr: 0.924,
    ave: 0.752,
    definition: {
      vi: "Mức độ nội dung hoặc sản phẩm được đề xuất khớp trực tiếp với nhu cầu tìm kiếm hiện tại và phong cách cá nhân.",
      en: "The extent to which recommended products directly match current shopping needs, style, and decision goals.",
      zh: "推荐商品与消费者当前搜索需求、个人风格及购买决策目标直接匹配的程度。",
    },
  },
  {
    id: "TC",
    code: { vi: "TC", en: "TR", zh: "TR (TC)" },
    name: {
      vi: "Sự tin cậy",
      en: "Trust",
      zh: "信任",
    },
    role: "mediator",
    itemsCount: 5,
    mean: 2.706,
    sd: 1.006,
    r2: 0.114,
    r2Adj: 0.111,
    q2Predict: 0.104,
    alpha: 0.892,
    rhoA: 0.904,
    cr: 0.922,
    ave: 0.705,
    definition: {
      vi: "Niềm tin của người tiêu dùng vào tính trung thực, đáng tin cậy của đề xuất sản phẩm, thuật toán gợi ý và nền tảng TMĐT.",
      en: "Consumers' confidence in the honesty, reliability, and integrity of product recommendations, algorithms, and the e-commerce platform.",
      zh: "消费者对商品推荐、推荐算法及电商平台诚实性、可靠性与完整性的信任程度。",
    },
  },
  {
    id: "THI",
    code: { vi: "THI", en: "PU", zh: "PU (THI)" },
    name: {
      vi: "Tính hữu ích",
      en: "Perceived Usefulness",
      zh: "感知有用性",
    },
    role: "mediator",
    itemsCount: 4,
    mean: 2.687,
    sd: 1.049,
    r2: 0.24,
    r2Adj: 0.238,
    q2Predict: 0.232,
    alpha: 0.872,
    rhoA: 0.877,
    cr: 0.912,
    ave: 0.722,
    definition: {
      vi: "Mức độ người dùng tin rằng đề xuất sản phẩm giúp tiết kiệm thời gian, lựa chọn thuận tiện và nâng cao hiệu quả mua sắm.",
      en: "The degree to which recommendations save shopping time, simplify selection, and improve overall shopping effectiveness.",
      zh: "消费者认为商品推荐能够节省购物时间、简化选择流程并提升整体购物效率的程度。",
    },
  },
  {
    id: "YDM",
    code: { vi: "YDM", en: "PI", zh: "PI (YDM)" },
    name: {
      vi: "Ý định mua hàng",
      en: "Purchase Intention",
      zh: "购买意愿",
    },
    role: "dependent",
    itemsCount: 4,
    mean: 2.542,
    sd: 0.938,
    r2: 0.224,
    r2Adj: 0.217,
    q2Predict: 0.063,
    alpha: 0.887,
    rhoA: 0.89,
    cr: 0.922,
    ave: 0.748,
    definition: {
      vi: "Mức độ sẵn sàng, mong muốn và kế hoạch mua các sản phẩm được đề xuất trên nền tảng TMĐT trong thời gian tới.",
      en: "The consumer's willingness, desire, and plan to purchase products recommended on the e-commerce platform.",
      zh: "消费者在未来购买电商平台所推荐商品的倾向、愿望与计划程度。",
    },
  },
];

export interface TheoryCard {
  id: string;
  acronym: string;
  citation: string;
  name: TriText;
  roleInModel: TriText;
  linkedConstructs: ConstructId[];
  linkedHypotheses: string[];
}

export const FOUNDATIONAL_THEORIES: TheoryCard[] = [
  {
    id: "tra",
    acronym: "TRA",
    citation: "Fishbein & Ajzen (1975)",
    name: {
      vi: "Lý thuyết Hành vi Hợp lý",
      en: "Theory of Reasoned Action",
      zh: "理性行为理论",
    },
    roleInModel: {
      vi: "Khung nền tổng quát: niềm tin nhận thức về đối tượng (tính phù hợp, tin cậy, hữu ích) là tiền đề trực tiếp hình thành ý định hành vi (ý định mua).",
      en: "Overarching belief-to-intention bridge: cognitive evaluations (relevance, trust, usefulness) serve as antecedents to purchase intention.",
      zh: "总体信念—意愿桥梁：对推荐对象的认知评价（相关性、信任、有用性）是形成购买意愿的直接前因。",
    },
    linkedConstructs: ["CNH", "TPH", "TC", "THI", "YDM"],
    linkedHypotheses: ["H1", "H4", "H5", "H6"],
  },
  {
    id: "tpb",
    acronym: "TPB",
    citation: "Ajzen (1991)",
    name: {
      vi: "Lý thuyết Hành vi Có kế hoạch",
      en: "Theory of Planned Behavior",
      zh: "计划行为理论",
    },
    roleInModel: {
      vi: "Mở rộng sang bối cảnh số có rủi ro kiểm soát dữ liệu: người dùng cân nhắc cảm giác an tâm và khả năng kiểm soát trước khi hình thành ý định mua.",
      en: "Extends TRA to digital uncertainty: perceived control over data and transaction safety shapes whether evaluations convert into intention.",
      zh: "将 TRA 扩展至数字不确定情境：对数据与交易安全的可控感影响评价向购买意愿的转化。",
    },
    linkedConstructs: ["TC", "THI", "YDM"],
    linkedHypotheses: ["H2", "H5", "H6"],
  },
  {
    id: "tam",
    acronym: "TAM",
    citation: "Davis (1989)",
    name: {
      vi: "Mô hình Chấp nhận Công nghệ",
      en: "Technology Acceptance Model",
      zh: "技术接受模型",
    },
    roleInModel: {
      vi: "Trụ cột chính cho nhánh Tính hữu ích: hệ thống gợi ý cá nhân hóa giúp giảm quá tải thông tin, nâng cao hiệu quả tìm kiếm và thúc đẩy ý định mua.",
      en: "Core pillar for Perceived Usefulness: personalized recommendation agents reduce search effort and directly boost adoption/purchase intention.",
      zh: "感知有用性的核心支柱：个性化推荐系统降低搜索负担，提升决策效率，进而驱动购买意愿。",
    },
    linkedConstructs: ["CNH", "THI", "YDM"],
    linkedHypotheses: ["H3", "H6", "H7c"],
  },
  {
    id: "ctt",
    acronym: "CTT",
    citation: "Morgan & Hunt (1994)",
    name: {
      vi: "Lý thuyết Cam kết & Niềm tin",
      en: "Commitment–Trust Theory",
      zh: "承诺—信任理论",
    },
    roleInModel: {
      vi: "Trụ cột chính cho nhánh Sự tin cậy: trong giao dịch trực tuyến không tiếp xúc trực tiếp, niềm tin giúp giảm rủi ro cảm nhận và hoài nghi.",
      en: "Core pillar for Trust: in faceless online transactions, trust mitigates perceived risk and skepticism toward personalized recommendations.",
      zh: "信任路径的核心支柱：在缺乏面对面接触的线上交易中，信任可降低感知风险与疑虑。",
    },
    linkedConstructs: ["CNH", "TC", "YDM"],
    linkedHypotheses: ["H2", "H5", "H7b"],
  },
];

export interface HypothesisDef {
  id: string;
  type: "direct" | "indirect";
  from: ConstructId;
  via?: ConstructId;
  to: ConstructId;
  pathLabel: TriText;
  statement: TriText;
  beta: number;
  sampleMean: number;
  sd: number;
  tStat: number;
  pValue: number;
  ciLow: number;
  ciHigh: number;
  f2?: number;
  vif?: number;
  supported: boolean;
  rationale: TriText;
}

export const HYPOTHESES: HypothesisDef[] = [
  {
    id: "H1",
    type: "direct",
    from: "CNH",
    to: "TPH",
    pathLabel: { vi: "CNH → TPH", en: "PP → PR", zh: "PP → PR" },
    statement: {
      vi: "Cá nhân hóa nhận thức có ảnh hưởng tích cực đến tính phù hợp.",
      en: "Perceived personalization positively affects perceived relevance.",
      zh: "感知个性化对感知相关性具有正向影响。",
    },
    beta: 0.4,
    sampleMean: 0.402,
    sd: 0.052,
    tStat: 7.702,
    pValue: 0.0,
    ciLow: 0.293,
    ciHigh: 0.495,
    f2: 0.191,
    vif: 1.0,
    supported: true,
    rationale: {
      vi: "Khi hệ thống sử dụng lịch sử tìm kiếm để điều chỉnh gợi ý, sản phẩm hiển thị có khả năng cao khớp đúng nhu cầu hiện tại (cơ chế tự quy chiếu).",
      en: "When platforms tailor suggestions using behavioral history, displayed products match immediate shopping goals via self-referencing.",
      zh: "当平台基于行为历史调整推荐时，展示商品更有可能通过自我参照机制契合当前需求。",
    },
  },
  {
    id: "H2",
    type: "direct",
    from: "CNH",
    to: "TC",
    pathLabel: { vi: "CNH → TC", en: "PP → TR", zh: "PP → TR" },
    statement: {
      vi: "Cá nhân hóa nhận thức có ảnh hưởng tích cực đến sự tin cậy.",
      en: "Perceived personalization positively affects trust.",
      zh: "感知个性化对信任具有正向影响。",
    },
    beta: 0.338,
    sampleMean: 0.342,
    sd: 0.049,
    tStat: 6.853,
    pValue: 0.0,
    ciLow: 0.234,
    ciHigh: 0.427,
    f2: 0.129,
    vif: 1.0,
    supported: true,
    rationale: {
      vi: "Đề xuất chính xác và nhất quán tạo cảm giác nền tảng hiểu khách hàng và có năng lực chuyên môn, từ đó củng cố niềm tin.",
      en: "Accurate, consistent recommendations signal platform competence and benevolence, strengthening consumer trust.",
      zh: "精准一致的推荐传递出平台具备专业能力与善意的信号，从而增强消费者信任。",
    },
  },
  {
    id: "H3",
    type: "direct",
    from: "CNH",
    to: "THI",
    pathLabel: { vi: "CNH → THI", en: "PP → PU", zh: "PP → PU" },
    statement: {
      vi: "Cá nhân hóa nhận thức có ảnh hưởng tích cực đến tính hữu ích.",
      en: "Perceived personalization positively affects perceived usefulness.",
      zh: "感知个性化对感知有用性具有正向影响。",
    },
    beta: 0.49,
    sampleMean: 0.491,
    sd: 0.045,
    tStat: 10.946,
    pValue: 0.0,
    ciLow: 0.398,
    ciHigh: 0.572,
    f2: 0.316,
    vif: 1.0,
    supported: true,
    rationale: {
      vi: "Theo TAM, lọc bỏ thông tin nhiễu giúp người mua tiết kiệm thời gian và giảm nỗ lực nhận thức — tạo tác động mạnh nhất toàn mô hình.",
      en: "Under TAM, filtering irrelevant noise saves search time and lowers cognitive load — yielding the strongest path in the model.",
      zh: "依据 TAM，过滤无关噪音可节省搜索时间并降低认知负荷，形成全模型最强的路径效应。",
    },
  },
  {
    id: "H4",
    type: "direct",
    from: "TPH",
    to: "YDM",
    pathLabel: { vi: "TPH → YDM", en: "PR → PI", zh: "PR → PI" },
    statement: {
      vi: "Tính phù hợp có ảnh hưởng tích cực đến ý định mua hàng.",
      en: "Perceived relevance positively affects purchase intention.",
      zh: "感知相关性对购买意愿具有正向影响。",
    },
    beta: 0.298,
    sampleMean: 0.3,
    sd: 0.065,
    tStat: 4.577,
    pValue: 0.0,
    ciLow: 0.165,
    ciHigh: 0.422,
    f2: 0.082,
    vif: 1.399,
    supported: true,
    rationale: {
      vi: "Sản phẩm đúng gu, đúng nhu cầu hiện tại giúp rút ngắn bước cân nhắc và là động lực trực tiếp mạnh nhất thúc đẩy ý định mua.",
      en: "Products aligned with current needs and personal style simplify evaluation and exert the strongest direct lift on purchase intention.",
      zh: "契合当前需求与个人风格的商品能简化评估过程，对购买意愿产生最强的直接正向驱动。",
    },
  },
  {
    id: "H5",
    type: "direct",
    from: "TC",
    to: "YDM",
    pathLabel: { vi: "TC → YDM", en: "TR → PI", zh: "TR → PI" },
    statement: {
      vi: "Sự tin cậy có ảnh hưởng tích cực đến ý định mua hàng.",
      en: "Trust positively affects purchase intention.",
      zh: "信任对购买意愿具有正向影响。",
    },
    beta: -0.017,
    sampleMean: -0.018,
    sd: 0.056,
    tStat: 0.304,
    pValue: 0.764,
    ciLow: -0.127,
    ciHigh: 0.092,
    f2: 0.0,
    vif: 1.07,
    supported: false,
    rationale: {
      vi: "Kỳ vọng lý thuyết là tích cực, nhưng kết quả thực nghiệm KHÔNG có ý nghĩa thống kê (p = 0,764; 95% CI chứa 0): tin cậy là điều kiện nền tảng, chưa đủ tự tạo ý định mua nếu gợi ý không phù hợp/hữu ích.",
      en: "Expected to be positive, yet empirically non-significant (p = 0.764; 95% CI includes 0): trust acts as a baseline hygiene condition rather than a direct purchase trigger.",
      zh: "理论预期为正向，但实证结果不显著（p = 0.764；95% 置信区间包含 0）：信任是基础保健条件，若推荐本身不相关或无用，仅靠信任不足以直接触发购买意愿。",
    },
  },
  {
    id: "H6",
    type: "direct",
    from: "THI",
    to: "YDM",
    pathLabel: { vi: "THI → YDM", en: "PU → PI", zh: "PU → PI" },
    statement: {
      vi: "Tính hữu ích có ảnh hưởng tích cực đến ý định mua hàng.",
      en: "Perceived usefulness positively affects purchase intention.",
      zh: "感知有用性对购买意愿具有正向影响。",
    },
    beta: 0.248,
    sampleMean: 0.25,
    sd: 0.065,
    tStat: 3.837,
    pValue: 0.0,
    ciLow: 0.115,
    ciHigh: 0.369,
    f2: 0.056,
    vif: 1.414,
    supported: true,
    rationale: {
      vi: "Khi gợi ý thực sự giúp so sánh nhanh và nâng cao chất lượng lựa chọn, người tiêu dùng sẵn sàng chuyển sang ý định mua.",
      en: "When recommendations demonstrably speed up shopping and improve choice quality, consumers become more willing to buy.",
      zh: "当推荐确实帮助消费者加快筛选并提升决策质量时，其购买意愿显著增强。",
    },
  },
  {
    id: "H7a",
    type: "indirect",
    from: "CNH",
    via: "TPH",
    to: "YDM",
    pathLabel: { vi: "CNH → TPH → YDM", en: "PP → PR → PI", zh: "PP → PR → PI" },
    statement: {
      vi: "Tính phù hợp đóng vai trò trung gian giữa cá nhân hóa nhận thức và ý định mua hàng.",
      en: "Perceived relevance mediates the link between perceived personalization and purchase intention.",
      zh: "感知相关性在感知个性化与购买意愿之间起中介作用。",
    },
    beta: 0.119,
    sampleMean: 0.121,
    sd: 0.032,
    tStat: 3.737,
    pValue: 0.0,
    ciLow: 0.062,
    ciHigh: 0.19,
    supported: true,
    rationale: {
      vi: "Khoảng tin cậy 95% [0,062; 0,190] không chứa 0 và đường trực tiếp CNH → YDM không có ý nghĩa (p = 0,625) ⇒ Trung gian toàn phần.",
      en: "95% Bootstrap CI [0.062, 0.190] excludes 0 while the direct PP → PI path is non-significant (p = 0.625) ⇒ Full mediation.",
      zh: "95% Bootstrap 置信区间 [0.062, 0.190] 不含 0，且直接路径 PP → PI 不显著（p = 0.625）⇒ 完全中介。",
    },
  },
  {
    id: "H7b",
    type: "indirect",
    from: "CNH",
    via: "TC",
    to: "YDM",
    pathLabel: { vi: "CNH → TC → YDM", en: "PP → TR → PI", zh: "PP → TR → PI" },
    statement: {
      vi: "Sự tin cậy đóng vai trò trung gian giữa cá nhân hóa nhận thức và ý định mua hàng.",
      en: "Trust mediates the link between perceived personalization and purchase intention.",
      zh: "信任在感知个性化与购买意愿之间起中介作用。",
    },
    beta: -0.006,
    sampleMean: -0.006,
    sd: 0.019,
    tStat: 0.298,
    pValue: 0.765,
    ciLow: -0.042,
    ciHigh: 0.033,
    supported: false,
    rationale: {
      vi: "Vì chặng sau TC → YDM bị đứt (p = 0,764), hiệu ứng gián tiếp qua sự tin cậy bằng -0,006 (p = 0,765, CI chứa 0) ⇒ Không có vai trò trung gian.",
      en: "Because the second link TR → PI is non-significant, the indirect effect (-0.006, p = 0.765, CI crosses 0) is not supported.",
      zh: "由于后半段路径 TR → PI 不显著，经由信任的间接效应为 -0.006（p = 0.765，区间跨 0），中介效应不成立。",
    },
  },
  {
    id: "H7c",
    type: "indirect",
    from: "CNH",
    via: "THI",
    to: "YDM",
    pathLabel: { vi: "CNH → THI → YDM", en: "PP → PU → PI", zh: "PP → PU → PI" },
    statement: {
      vi: "Tính hữu ích đóng vai trò trung gian giữa cá nhân hóa nhận thức và ý định mua hàng.",
      en: "Perceived usefulness mediates the link between perceived personalization and purchase intention.",
      zh: "感知有用性在感知个性化与购买意愿之间起中介作用。",
    },
    beta: 0.121,
    sampleMean: 0.123,
    sd: 0.035,
    tStat: 3.499,
    pValue: 0.0,
    ciLow: 0.058,
    ciHigh: 0.195,
    supported: true,
    rationale: {
      vi: "Hiệu ứng gián tiếp đạt 0,121 (tương đương Tính phù hợp 0,119), 95% CI [0,058; 0,195] không chứa 0 ⇒ Trung gian toàn phần.",
      en: "Indirect effect is 0.121 (nearly equal to Relevance at 0.119), 95% CI [0.058, 0.195] excludes 0 ⇒ Full mediation.",
      zh: "间接效应达 0.121（与相关性 0.119 相当），95% 置信区间 [0.058, 0.195] 不含 0 ⇒ 完全中介。",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* STAGE 3: SCALE ADAPTATION & ITEM FLAW QUIZ                                 */
/* -------------------------------------------------------------------------- */

export interface ScaleItemRecord {
  code: string;
  construct: ConstructId;
  source: string;
  originalEn: string;
  adapted: TriText;
  editReason: TriText;
  outerLoading: number;
  itemTotalCorr: number;
  alphaIfDeleted: number;
}

export const SCALE_ITEMS: ScaleItemRecord[] = [
  {
    code: "CNH1",
    construct: "CNH",
    source: "Baek & Morimoto (2012); Odoom (2022)",
    originalEn: "I think that this personalized advertising on [MEDIA TYPE] enables me to order products that are tailor-made for me.",
    adapted: {
      vi: "Nền tảng thương mại điện tử hiển thị các đề xuất sản phẩm được thiết kế và điều chỉnh dành riêng cho cá nhân tôi.",
      en: "The e-commerce platform displays product recommendations tailored specifically for me.",
      zh: "该电商平台展示的商品推荐是专门为我个人量身定制和调整的。",
    },
    editReason: {
      vi: "Đổi chủ thể từ 'quảng cáo' sang 'đề xuất sản phẩm trên sàn TMĐT' và bỏ cụm 'đặt mua' để tránh trùng lặp với Ý định mua hàng.",
      en: "Shifted subject from 'advertising' to 'e-commerce product recommendations' and removed 'order products' to prevent overlap with Purchase Intention.",
      zh: "将主语从“广告”调整为“电商平台商品推荐”，并删除“下单购买”以避免与购买意愿题项重叠。",
    },
    outerLoading: 0.825,
    itemTotalCorr: 0.688,
    alphaIfDeleted: 0.854,
  },
  {
    code: "CNH2",
    construct: "CNH",
    source: "Baek & Morimoto (2012)",
    originalEn: "This personalized advertising on [MEDIA TYPE] makes purchase recommendations that match my needs.",
    adapted: {
      vi: "Nền tảng thương mại điện tử giới thiệu cho tôi những sản phẩm phù hợp với sở thích cá nhân.",
      en: "The e-commerce platform introduces products that match my personal preferences.",
      zh: "该电商平台向我推荐符合我个人喜好的商品。",
    },
    editReason: {
      vi: "Chuyển 'nhu cầu' sang 'sở thích cá nhân' để tách bạch nội dung với biến CNH3 (tập trung vào nhu cầu).",
      en: "Adjusted 'needs' to 'personal preferences' to differentiate it cleanly from item CNH3 (focused on needs).",
      zh: "将“需求”改为“个人喜好”，以与题项 CNH3（侧重需求）形成清晰区分。",
    },
    outerLoading: 0.932,
    itemTotalCorr: 0.853,
    alphaIfDeleted: 0.785,
  },
  {
    code: "CNH3",
    construct: "CNH",
    source: "Baek & Morimoto (2012); Odoom (2022)",
    originalEn: "I believe that this personalized advertising on [MEDIA TYPE] is customized to my needs.",
    adapted: {
      vi: "Nội dung và sản phẩm hiển thị trên nền tảng thương mại điện tử được điều chỉnh theo nhu cầu của tôi.",
      en: "The content and products displayed on the e-commerce platform are customized to my needs.",
      zh: "电商平台展示的内容和商品是根据我的需求进行定制调整的。",
    },
    editReason: {
      vi: "Thay từ kỹ thuật 'tùy chỉnh' thành 'điều chỉnh theo nhu cầu' để người tiêu dùng phổ thông dễ hiểu ngay.",
      en: "Simplified wording for general e-commerce shoppers while retaining the core customization meaning.",
      zh: "使用贴近普通网购消费者的自然表达，同时保留核心定制含义。",
    },
    outerLoading: 0.829,
    itemTotalCorr: 0.692,
    alphaIfDeleted: 0.853,
  },
  {
    code: "CNH4",
    construct: "CNH",
    source: "Baek & Morimoto (2012); Odoom (2022)",
    originalEn: "Overall, this personalized advertising is tailored to my shopping situation.",
    adapted: {
      vi: "Nhìn chung, các đề xuất sản phẩm trên nền tảng thương mại điện tử phù hợp với hoàn cảnh mua sắm của tôi.",
      en: "Overall, product recommendations on the e-commerce platform fit my shopping situation.",
      zh: "总体而言，电商平台上的商品推荐契合我的购物情境。",
    },
    editReason: {
      vi: "Giữ cụm 'hoàn cảnh mua sắm' theo Odoom (2022) làm biến đánh giá tổng quát cho khái niệm Cá nhân hóa nhận thức.",
      en: "Retained 'shopping situation' from Odoom (2022) as an overall reflective indicator of personalization.",
      zh: "保留 Odoom (2022) 的“购物情境”表述，作为感知个性化的总体反映型指标。",
    },
    outerLoading: 0.815,
    itemTotalCorr: 0.692,
    alphaIfDeleted: 0.853,
  },
  {
    code: "TPH1",
    construct: "TPH",
    source: "Alalwan (2018)",
    originalEn: "Social media advertising is relevant to me.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử có liên quan trực tiếp đến nhu cầu của tôi.",
      en: "Product recommendations on the e-commerce platform are directly relevant to my needs.",
      zh: "电商平台上的商品推荐与我的需求直接相关。",
    },
    editReason: {
      vi: "Chuyển bối cảnh từ mạng xã hội sang sàn TMĐT và cụ thể hóa 'liên quan' thành 'liên quan trực tiếp đến nhu cầu'.",
      en: "Adapted from social media ads to e-commerce recommendations and specified 'directly relevant to my needs'.",
      zh: "从社交媒体广告情境转换为电商商品推荐，并将“相关”具体化为“与我的需求直接相关”。",
    },
    outerLoading: 0.839,
    itemTotalCorr: 0.722,
    alphaIfDeleted: 0.872,
  },
  {
    code: "TPH2",
    construct: "TPH",
    source: "Alalwan (2018); Odoom (2022)",
    originalEn: "Social media advertising means a lot to me.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử có ý nghĩa đối với quyết định mua sắm của tôi.",
      en: "Product recommendations on the e-commerce platform are meaningful for my shopping decisions.",
      zh: "电商平台上的商品推荐对我的购物决策具有重要意义。",
    },
    editReason: {
      vi: "Gắn cụm 'có ý nghĩa' với 'quyết định mua sắm' để người trả lời không thấy câu hỏi mơ hồ.",
      en: "Anchored 'meaningful' specifically to 'shopping decisions' to remove ambiguity.",
      zh: "将“有意义”具体锚定到“购物决策”，避免受访者感到表述模糊。",
    },
    outerLoading: 0.877,
    itemTotalCorr: 0.757,
    alphaIfDeleted: 0.858,
  },
  {
    code: "TPH3",
    construct: "TPH",
    source: "Alalwan (2018)",
    originalEn: "I think social media advertising fits to my interests / preferences.",
    adapted: {
      vi: "Các sản phẩm được đề xuất trên nền tảng thương mại điện tử phù hợp với sở thích và phong cách của tôi.",
      en: "Recommended products on the e-commerce platform fit my interests and personal style.",
      zh: "电商平台推荐的商品符合我的兴趣和个人风格。",
    },
    editReason: {
      vi: "Gộp hai biến gần nghĩa từ thang đo gốc và bổ sung từ 'phong cách' theo góp ý thảo luận nhóm.",
      en: "Merged two redundant original items and added 'style' based on focus-group feedback.",
      zh: "根据焦点小组反馈合并了原量表中两个高度相近的题项，并补充“个人风格”。",
    },
    outerLoading: 0.874,
    itemTotalCorr: 0.769,
    alphaIfDeleted: 0.853,
  },
  {
    code: "TPH4",
    construct: "TPH",
    source: "Alalwan (2018)",
    originalEn: "Overall, I think social media advertising fits me.",
    adapted: {
      vi: "Nhìn chung, các sản phẩm được đề xuất trên nền tảng thương mại điện tử đáp ứng đúng những gì tôi đang tìm kiếm.",
      en: "Overall, recommended products on the e-commerce platform match what I am currently looking for.",
      zh: "总体而言，电商平台推荐的商品正好符合我当前正在寻找的内容。",
    },
    editReason: {
      vi: "Nhấn mạnh 'những gì tôi đang tìm kiếm' nhằm tách biệt rõ về mặt phân biệt với CNH4.",
      en: "Emphasized 'what I am currently looking for' to ensure discriminant validity from CNH4.",
      zh: "强调“我当前正在寻找的内容”，以确保与 CNH4 之间具有良好的区分效度。",
    },
    outerLoading: 0.878,
    itemTotalCorr: 0.784,
    alphaIfDeleted: 0.847,
  },
  {
    code: "TC1",
    construct: "TC",
    source: "Gefen et al. (2003); Komiak & Benbasat (2006)",
    originalEn: "Based on my experience, I know the online vendor is honest / provides unbiased recommendations.",
    adapted: {
      vi: "Tôi cho rằng các đề xuất sản phẩm trên nền tảng thương mại điện tử được cung cấp một cách trung thực.",
      en: "I believe product recommendations on the e-commerce platform are provided honestly.",
      zh: "我认为电商平台上的商品推荐是以诚实客观的方式提供的。",
    },
    editReason: {
      vi: "Kết hợp nội hàm 'trung thực' và 'không thiên lệch' trong bối cảnh gợi ý sản phẩm.",
      en: "Combined honesty and unbiasedness into a concise recommendation-trust statement.",
      zh: "融合了“诚实”与“无偏见”内涵，形成简洁清晰的推荐信任题项。",
    },
    outerLoading: 0.918,
    itemTotalCorr: 0.866,
    alphaIfDeleted: 0.832,
  },
  {
    code: "TC2",
    construct: "TC",
    source: "Gefen et al. (2003)",
    originalEn: "Based on my experience with the online vendor in the past, I know it is trustworthy.",
    adapted: {
      vi: "Tôi cho rằng các đề xuất sản phẩm trên nền tảng thương mại điện tử là đáng tin cậy.",
      en: "I consider product recommendations on the e-commerce platform to be trustworthy.",
      zh: "我认为电商平台上的商品推荐是值得信赖的。",
    },
    editReason: {
      vi: "Chuyển đối tượng đánh giá sang 'đề xuất sản phẩm' và lược phần dẫn rườm rà.",
      en: "Focused directly on 'product recommendations' and trimmed redundant lead-in phrasing.",
      zh: "将评价对象聚焦于“商品推荐”，删去冗长前缀。",
    },
    outerLoading: 0.731,
    itemTotalCorr: 0.535,
    alphaIfDeleted: 0.908,
  },
  {
    code: "TC3",
    construct: "TC",
    source: "Komiak & Benbasat (2006)",
    originalEn: "This recommendation agent has good knowledge about products.",
    adapted: {
      vi: "Tôi tin tưởng vào thông tin của các sản phẩm được đề xuất trên nền tảng thương mại điện tử.",
      en: "I trust the product information shown in e-commerce platform recommendations.",
      zh: "我信任电商平台所推荐商品的相关信息。",
    },
    editReason: {
      vi: "Chuyển từ 'năng lực hiểu biết của hệ thống' sang 'tin tưởng thông tin sản phẩm đề xuất' cho gần thực tế người Việt.",
      en: "Reframed 'agent product expertise' into 'trusting recommended product information' for everyday shoppers.",
      zh: "将“推荐代理的专业知识”转化为普通网购者更易理解的“信任推荐商品的信息”。",
    },
    outerLoading: 0.703,
    itemTotalCorr: 0.583,
    alphaIfDeleted: 0.898,
  },
  {
    code: "TC4",
    construct: "TC",
    source: "Komiak & Benbasat (2006)",
    originalEn: "I feel secure about relying on this recommendation agent for my decision.",
    adapted: {
      vi: "Tôi có thể tin tưởng vào các thuật toán gợi ý mà nền tảng thương mại điện tử cung cấp cho tôi.",
      en: "I can trust the recommendation algorithms provided by the e-commerce platform.",
      zh: "我可以信赖电商平台为我提供的推荐算法。",
    },
    editReason: {
      vi: "Dùng cụm 'thuật toán gợi ý' quen thuộc hơn với người mua sắm trực tuyến thay cho 'Recommendation Agent'.",
      en: "Used 'recommendation algorithms' instead of academic jargon 'recommendation agent'.",
      zh: "使用网购用户更熟悉的“推荐算法”替代学术术语“推荐代理”。",
    },
    outerLoading: 0.922,
    itemTotalCorr: 0.87,
    alphaIfDeleted: 0.831,
  },
  {
    code: "TC5",
    construct: "TC",
    source: "Gefen et al. (2003)",
    originalEn: "Overall, I trust the online vendor I use.",
    adapted: {
      vi: "Nhìn chung, tôi có sự tin cậy đối với nền tảng thương mại điện tử mà mình đang sử dụng.",
      en: "Overall, I trust the e-commerce platform that I am using.",
      zh: "总体而言，我信任自己当前使用的电商平台。",
    },
    editReason: {
      vi: "Giữ câu đánh giá tin cậy tổng quát ở cấp nền tảng (đây cũng là điểm đáng thảo luận ở phần Hạn chế!).",
      en: "Retained platform-level overall trust (later noted as an insightful limitation when interpreting H5!).",
      zh: "保留平台层面的总体信任题项（在后续讨论 H5 未显著原因时也提供了重要反思视角）。",
    },
    outerLoading: 0.895,
    itemTotalCorr: 0.833,
    alphaIfDeleted: 0.84,
  },
  {
    code: "THI1",
    construct: "THI",
    source: "Davis (1989); Gefen et al. (2003)",
    originalEn: "The Web site enables me to search and buy CDs/books faster.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử giúp tôi tiết kiệm thời gian mua sắm.",
      en: "Product recommendations on the e-commerce platform help me save shopping time.",
      zh: "电商平台上的商品推荐帮助我节省购物时间。",
    },
    editReason: {
      vi: "Mở rộng từ ngành hàng 'CD/sách' năm 2003 sang mua sắm TMĐT đa ngành hàng hiện đại.",
      en: "Generalized from 2003 'CDs/books' to modern multi-category e-commerce shopping.",
      zh: "将 2003 年的“CD/图书”品类拓展为现代全品类电商购物场景。",
    },
    outerLoading: 0.848,
    itemTotalCorr: 0.746,
    alphaIfDeleted: 0.828,
  },
  {
    code: "THI2",
    construct: "THI",
    source: "Davis (1989); Gefen et al. (2003)",
    originalEn: "The Web site makes it easier to search for and purchase CDs/books.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử hỗ trợ tôi thuận tiện hơn trong quá trình lựa chọn sản phẩm.",
      en: "Product recommendations make it more convenient for me to select products.",
      zh: "电商平台上的商品推荐让我挑选商品的过程更加便捷。",
    },
    editReason: {
      vi: "Tập trung vào sự thuận tiện trong khâu lựa chọn sản phẩm do thuật toán gợi ý mang lại.",
      en: "Focused on decision convenience enabled by product recommendations.",
      zh: "聚焦推荐算法在商品筛选环节带来的便利性。",
    },
    outerLoading: 0.833,
    itemTotalCorr: 0.68,
    alphaIfDeleted: 0.854,
  },
  {
    code: "THI3",
    construct: "THI",
    source: "Davis (1989); Gefen et al. (2003)",
    originalEn: "The Web site enhances my effectiveness in CD/book searching and buying.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử giúp tôi mua sắm hiệu quả hơn.",
      en: "Product recommendations on the e-commerce platform help me shop more effectively.",
      zh: "电商平台上的商品推荐帮助我更高效地购物。",
    },
    editReason: {
      vi: "Diễn đạt ngắn gọn, sát nội hàm 'nâng cao hiệu quả' từ thang đo gốc của Davis (1989).",
      en: "Concise phrasing faithfully capturing Davis's (1989) 'effectiveness' dimension.",
      zh: "表述精炼，忠实保留 Davis (1989) 原量表的“效率提升”维度。",
    },
    outerLoading: 0.858,
    itemTotalCorr: 0.727,
    alphaIfDeleted: 0.835,
  },
  {
    code: "THI4",
    construct: "THI",
    source: "Davis (1989); Gefen et al. (2003)",
    originalEn: "The Web site improves my performance in CD/book searching and buying.",
    adapted: {
      vi: "Các đề xuất sản phẩm trên nền tảng thương mại điện tử góp phần nâng cao chất lượng trải nghiệm mua sắm của tôi.",
      en: "Product recommendations improve the overall quality of my shopping experience.",
      zh: "电商平台上的商品推荐有助于提升我的整体购物体验质量。",
    },
    editReason: {
      vi: "Chuyển 'hiệu suất công việc' trong bối cảnh văn phòng sang 'chất lượng trải nghiệm mua sắm' của người tiêu dùng.",
      en: "Translated workplace 'job performance' into consumer 'shopping experience quality'.",
      zh: "将职场语境下的“工作绩效”转化为消费者语境下的“购物体验质量”。",
    },
    outerLoading: 0.859,
    itemTotalCorr: 0.751,
    alphaIfDeleted: 0.826,
  },
  {
    code: "YDM1",
    construct: "YDM",
    source: "Alalwan (2018)",
    originalEn: "I will buy products that are advertised on social media.",
    adapted: {
      vi: "Tôi có xu hướng sẽ mua những sản phẩm được đề xuất trên nền tảng thương mại điện tử.",
      en: "I tend to buy products recommended on the e-commerce platform.",
      zh: "我倾向于购买电商平台上推荐的商品。",
    },
    editReason: {
      vi: "Chuyển từ 'quảng cáo mạng xã hội' sang 'đề xuất trên nền tảng TMĐT'.",
      en: "Shifted from 'social media ads' to 'e-commerce platform recommendations'.",
      zh: "将情境从“社交媒体广告”调整为“电商平台推荐”。",
    },
    outerLoading: 0.816,
    itemTotalCorr: 0.654,
    alphaIfDeleted: 0.892,
  },
  {
    code: "YDM2",
    construct: "YDM",
    source: "Alalwan (2018)",
    originalEn: "I desire to buy products that are promoted on advertisements on social media.",
    adapted: {
      vi: "Tôi mong muốn mua những sản phẩm được đề xuất trên nền tảng thương mại điện tử.",
      en: "I desire to buy products recommended on the e-commerce platform.",
      zh: "我希望购买电商平台上推荐的商品。",
    },
    editReason: {
      vi: "Giữ nguyên sắc thái 'mong muốn' (desire) của biến gốc.",
      en: "Preserved the 'desire' nuance from the original Alalwan (2018) item.",
      zh: "保留原量表中的“愿望（desire）”语义层次。",
    },
    outerLoading: 0.88,
    itemTotalCorr: 0.769,
    alphaIfDeleted: 0.849,
  },
  {
    code: "YDM3",
    construct: "YDM",
    source: "Alalwan (2018)",
    originalEn: "I am likely to buy products that are promoted on social media.",
    adapted: {
      vi: "Tôi có khả năng cao sẽ mua những sản phẩm được đề xuất trên nền tảng thương mại điện tử.",
      en: "I am highly likely to buy products recommended on the e-commerce platform.",
      zh: "我很有可能会购买电商平台上推荐的商品。",
    },
    editReason: {
      vi: "Giữ nguyên nội hàm xác suất hành vi 'có khả năng cao'.",
      en: "Retained behavioral likelihood phrasing.",
      zh: "保留行为可能性表述。",
    },
    outerLoading: 0.877,
    itemTotalCorr: 0.792,
    alphaIfDeleted: 0.841,
  },
  {
    code: "YDM4",
    construct: "YDM",
    source: "Alalwan (2018)",
    originalEn: "I plan to purchase products that are promoted on social media.",
    adapted: {
      vi: "Tôi dự định mua những sản phẩm được đề xuất trên nền tảng thương mại điện tử trong thời gian tới.",
      en: "I plan to purchase products recommended on the e-commerce platform in the near future.",
      zh: "我计划在近期购买电商平台上推荐的商品。",
    },
    editReason: {
      vi: "Bổ sung mốc 'trong thời gian tới' để neo rõ khung thời gian cho ý định hành vi.",
      en: "Added 'in the near future' to anchor the temporal frame of behavioral intention.",
      zh: "补充“在近期”以明确行为意愿的时间锚点。",
    },
    outerLoading: 0.885,
    itemTotalCorr: 0.803,
    alphaIfDeleted: 0.836,
  },
];

export interface ItemFlawQuiz {
  id: string;
  flawedItem: TriText;
  options: { id: string; label: TriText; isCorrect: boolean }[];
  fixedItem: TriText;
  explanation: TriText;
}

export const ITEM_FLAW_QUIZZES: ItemFlawQuiz[] = [
  {
    id: "flaw-1",
    flawedItem: {
      vi: "\"Các đề xuất sản phẩm trên sàn TMĐT vừa chính xác, tiết kiệm thời gian, lại vừa khiến tôi tin tưởng và muốn mua ngay.\"",
      en: "\"E-commerce recommendations are accurate, save time, make me trust the platform, and make me want to buy immediately.\"",
      zh: "“电商平台的商品推荐既精准、省时，又让我信任平台并想立刻购买。”",
    },
    options: [
      {
        id: "double",
        label: {
          vi: "Câu hỏi gộp nhiều ý (Double-barreled) & trộn 4 khái niệm",
          en: "Double-barreled item conflating 4 constructs",
          zh: "多重问题（Double-barreled），混杂 4 个潜变量",
        },
        isCorrect: true,
      },
      {
        id: "jargon",
        label: {
          vi: "Dùng quá nhiều thuật ngữ thống kê khó hiểu",
          en: "Too much statistical jargon",
          zh: "包含过多难以理解的统计术语",
        },
        isCorrect: false,
      },
      {
        id: "short",
        label: {
          vi: "Câu hỏi quá ngắn nên thiếu ngữ cảnh",
          en: "Too short and lacks context",
          zh: "题项过短缺乏语境",
        },
        isCorrect: false,
      },
    ],
    fixedItem: {
      vi: "Tách thành từng phát biểu đơn nhất cho từng biến: VD THI1: \"Các đề xuất sản phẩm trên nền tảng TMĐT giúp tôi tiết kiệm thời gian mua sắm.\"",
      en: "Split into single-idea items per construct, e.g., PU1: \"Product recommendations on the e-commerce platform help me save shopping time.\"",
      zh: "拆分为每个潜变量的单一语义题项，例如 PU1：“电商平台上的商品推荐帮助我节省购物时间。”",
    },
    explanation: {
      vi: "Nếu một câu hỏi chứa đồng thời tính hữu ích, niềm tin và ý định mua, người trả lời thấy hữu ích nhưng không tin sẽ không biết chọn mức Likert nào — làm hỏng giá trị phân biệt (HTMT).",
      en: "Combining usefulness, trust, and intention forces respondents into an impossible choice and destroys discriminant validity (HTMT).",
      zh: "若单个题项同时包含有用性、信任和购买意愿，受访者无法准确打分，还会严重破坏区分效度（HTMT）。",
    },
  },
  {
    id: "flaw-2",
    flawedItem: {
      vi: "\"Bạn có đồng ý rằng thuật toán gợi ý tuyệt vời của sàn TMĐT giúp cuộc sống của bạn tốt đẹp hơn không?\"",
      en: "\"Do you agree that the platform's amazing recommendation algorithm makes your life better?\"",
      zh: "“您是否同意电商平台出色的推荐算法让您的生活更美好？”",
    },
    options: [
      {
        id: "leading",
        label: {
          vi: "Câu hỏi dẫn dắt / thiên lệch tích cực (Leading question)",
          en: "Leading / positively biased wording",
          zh: "诱导性提问（Leading question）",
        },
        isCorrect: true,
      },
      {
        id: "reverse",
        label: {
          vi: "Câu hỏi đảo ngược (Reverse-coded item)",
          en: "Reverse-coded item",
          zh: "反向计分题项",
        },
        isCorrect: false,
      },
      {
        id: "scale",
        label: {
          vi: "Thang đo Likert 5 mức không phù hợp",
          en: "5-point Likert scale is invalid",
          zh: "5 点 Likert 量表不适用",
        },
        isCorrect: false,
      },
    ],
    fixedItem: {
      vi: "Giữ giọng văn trung lập: \"Các đề xuất sản phẩm trên nền tảng TMĐT góp phần nâng cao chất lượng trải nghiệm mua sắm của tôi.\"",
      en: "Use neutral phrasing: \"Product recommendations on the e-commerce platform improve the quality of my shopping experience.\"",
      zh: "保持中性措辞：“电商平台上的商品推荐有助于提升我的购物体验质量。”",
    },
    explanation: {
      vi: "Từ ngữ khen ngợi như 'tuyệt vời' gây sai lệch kỳ vọng xã hội (social desirability bias), làm phồng điểm trung bình giả tạo.",
      en: "Loaded adjectives like 'amazing' induce acquiescence and social desirability bias, artificially inflating scores.",
      zh: "“出色”等带有强烈感情色彩的修饰词会引发社会期许偏差，人为拉高均值。",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* STAGE 4: DATA CLEANING SIMULATOR CASES                                     */
/* -------------------------------------------------------------------------- */

export interface SurveyCaseRow {
  id: string;
  age18Plus: boolean;
  inTargetCity: boolean;
  usedEcommerce: boolean;
  seenRecs: boolean;
  durationSec: number;
  answersPreview: number[]; // 10 sample Likert responses
  shouldKeep: boolean;
  reason: TriText;
}

export const DATA_CLEANING_CASES: SurveyCaseRow[] = [
  {
    id: "R-041",
    age18Plus: true,
    inTargetCity: true,
    usedEcommerce: true,
    seenRecs: true,
    durationSec: 342,
    answersPreview: [3, 4, 3, 4, 4, 3, 2, 3, 4, 3],
    shouldKeep: true,
    reason: {
      vi: "Đạt cả 4 câu gạn lọc, thời gian trả lời hợp lý (~5,7 phút) và phân bố câu trả lời tự nhiên ⇒ GIỮ LẠI.",
      en: "Passes all 4 screening criteria, realistic completion time (~5.7 min), and natural response variance ⇒ KEEP.",
      zh: "通过全部 4 项筛选条件，作答时长合理（约 5.7 分钟），评分分布自然 ⇒ 保留。",
    },
  },
  {
    id: "R-088",
    age18Plus: false,
    inTargetCity: true,
    usedEcommerce: true,
    seenRecs: true,
    durationSec: 290,
    answersPreview: [4, 4, 3, 4, 3, 4, 3, 3, 4, 4],
    shouldKeep: false,
    reason: {
      vi: "Không đạt câu gạn lọc A1 (dưới 18 tuổi — ngoài đối tượng khảo sát) ⇒ LOẠI.",
      en: "Fails screening question A1 (under 18 years old — outside target population) ⇒ REMOVE.",
      zh: "未通过筛选题 A1（未满 18 岁，不符合目标总体定义）⇒ 剔除。",
    },
  },
  {
    id: "R-112",
    age18Plus: true,
    inTargetCity: true,
    usedEcommerce: true,
    seenRecs: true,
    durationSec: 38,
    answersPreview: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
    shouldKeep: false,
    reason: {
      vi: "Trả lời quá nhanh (38 giây cho 21 biến) và đánh đồng loạt một mức 3 (straight-lining, độ lệch chuẩn = 0) ⇒ LOẠI.",
      en: "Speeder (38 sec for 21 items) combined with straight-lining (all 3s, zero variance) ⇒ REMOVE.",
      zh: "作答过快（21 题仅用 38 秒）且全程勾选相同分值 3（直线作答，方差为 0）⇒ 剔除。",
    },
  },
  {
    id: "R-195",
    age18Plus: true,
    inTargetCity: true,
    usedEcommerce: true,
    seenRecs: false,
    durationSec: 215,
    answersPreview: [2, 2, 3, 2, 3, 2, 2, 3, 2, 2],
    shouldKeep: false,
    reason: {
      vi: "Không đạt câu gạn lọc A4 (chưa từng tiếp nhận đề xuất sản phẩm cá nhân hóa) ⇒ LOẠI.",
      en: "Fails screening question A4 (never experienced personalized recommendations) ⇒ REMOVE.",
      zh: "未通过筛选题 A4（从未接触过个性化商品推荐）⇒ 剔除。",
    },
  },
  {
    id: "R-264",
    age18Plus: true,
    inTargetCity: true,
    usedEcommerce: true,
    seenRecs: true,
    durationSec: 410,
    answersPreview: [2, 3, 2, 2, 3, 3, 2, 2, 2, 3],
    shouldKeep: true,
    reason: {
      vi: "Đạt đủ 4 tiêu chí gạn lọc; người trả lời đánh giá thấp (2–3 điểm) nhưng có biến thiên hợp lý — KHÔNG được loại chỉ vì điểm thấp! ⇒ GIỮ LẠI.",
      en: "Passes all 4 filters with realistic low-to-neutral ratings (2–3). Never discard valid skeptical respondents! ⇒ KEEP.",
      zh: "通过全部 4 项筛选；尽管评分偏低（2–3 分）但具有合理变异，绝不可因评分不理想而剔除！⇒ 保留。",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* STAGE 5: HTMT & FORNELL-LARCKER MATRICES                                   */
/* -------------------------------------------------------------------------- */

export const CONSTRUCT_ORDER: ConstructId[] = ["CNH", "THI", "TPH", "YDM", "TC"];

export const HTMT_MATRIX: Record<ConstructId, Partial<Record<ConstructId, number>>> = {
  CNH: {},
  THI: { CNH: 0.552 },
  TPH: { CNH: 0.449, THI: 0.595 },
  YDM: { CNH: 0.287, THI: 0.451, TPH: 0.471 },
  TC: { CNH: 0.371, THI: 0.245, TPH: 0.225, YDM: 0.107 },
};

export const FORNELL_LARCKER_MATRIX: Record<ConstructId, Partial<Record<ConstructId, number>>> = {
  CNH: { CNH: 0.852 },
  THI: { CNH: 0.49, THI: 0.85 },
  TPH: { CNH: 0.4, THI: 0.526, TPH: 0.867 },
  YDM: { CNH: 0.258, THI: 0.401, TPH: 0.425, YDM: 0.865 },
  TC: { CNH: 0.338, THI: 0.234, TPH: 0.212, YDM: 0.104, TC: 0.839 },
};

/* -------------------------------------------------------------------------- */
/* STAGE 6: REJECTED HYPOTHESIS DIAGNOSTIC & IMPLICATIONS                     */
/* -------------------------------------------------------------------------- */

export interface RejectedInsight {
  id: string;
  title: TriText;
  explanation: TriText;
  futureDirection: TriText;
}

export const REJECTED_H5_INSIGHTS: RejectedInsight[] = [
  {
    id: "hygiene",
    title: {
      vi: "1. Vai trò 'điều kiện nền tảng' (Hygiene Factor)",
      en: "1. Baseline 'Hygiene Factor' Mechanism",
      zh: "1. 基础“保健因素”机制",
    },
    explanation: {
      vi: "Người tiêu dùng đã quen mua trên các sàn TMĐT lớn nên mức độ tin cậy ít phân biệt ý định mua giữa các cá nhân. Khách tin sàn an toàn, nhưng vẫn không mua nếu sản phẩm gợi ý không phù hợp hoặc không hữu ích.",
      en: "Experienced shoppers already treat platform trust as a baseline expectation. Trust keeps them on the platform, but does not trigger buying unless the recommendation is relevant and useful.",
      zh: "成熟网购用户已将平台信任视为基本前提。信任让用户留在平台，但若推荐本身不相关或无用，信任不会直接触发购买。",
    },
    futureDirection: {
      vi: "Kiểm định vai trò trung gian nối tiếp (Sự tin cậy → Cam kết → Ý định mua) hoặc phân nhóm theo giá trị sản phẩm (hàng giá cao vs. hàng tiêu dùng nhanh).",
      en: "Test serial mediation (Trust → Commitment → Purchase Intention) or multigroup moderation by product price/risk tier.",
      zh: "检验链式中介（信任 → 承诺 → 购买意愿）或按商品价格/风险等级进行多群组调节分析。",
    },
  },
  {
    id: "multi-object",
    title: {
      vi: "2. Đo lường gộp nhiều đối tượng tin cậy",
      en: "2. Multi-Object Trust Scale Conflation",
      zh: "2. 信任量表合并了多个对象",
    },
    explanation: {
      vi: "Thang đo Sự tin cậy (TC1–TC5) đo gộp niềm tin vào đề xuất, thuật toán và nền tảng. Tác động riêng của từng loại niềm tin có thể bị che lấp khi gộp chung một khái niệm.",
      en: "Items TR1–TR5 combined trust in recommendations, algorithms, and the overall platform — potentially masking distinct sub-effects.",
      zh: "信任量表（TR1–TR5）同时涵盖对推荐内容、推荐算法和平台整体的信任，可能掩盖了细分维度的独立效应。",
    },
    futureDirection: {
      vi: "Tách riêng biến 'Niềm tin vào thuật toán AI' và 'Niềm tin vào nhà bán hàng/nền tảng' trong nghiên cứu tiếp theo.",
      en: "Separate 'Algorithmic Trust' from 'Platform/Vendor Trust' in follow-up studies.",
      zh: "在后续研究中将“算法信任”与“平台/商家信任”拆分为独立变量。",
    },
  },
  {
    id: "academic-value",
    title: {
      vi: "3. Vì sao không được 'bịa số' khi giả thuyết bị bác bỏ?",
      en: "3. Why Null Results Strengthen Scientific Integrity",
      zh: "3. 为何绝不可篡改数据以迎合假设？",
    },
    explanation: {
      vi: "Người mới nghiên cứu thường sợ giả thuyết bị bác bỏ. Thực tế, báo cáo trung thực H5 không có ý nghĩa (p = 0,764) giúp phản biện bối cảnh lý thuyết kinh điển và ngăn doanh nghiệp đốt ngân sách sai chỗ.",
      en: "First-time researchers often fear rejected hypotheses. Honestly reporting H5 (p = 0.764) refines boundary conditions of classic theory and prevents firms from misallocating marketing budgets.",
      zh: "科研新手常担心假设被拒绝。事实上，如实报告 H5 不显著（p = 0.764）有助于界定经典理论的边界条件，并避免企业错配营销预算。",
    },
    futureDirection: {
      vi: "Luôn báo cáo đầy đủ hệ số β, t, p, 95% CI và giải thích trung thực dựa trên dữ liệu + lý thuyết.",
      en: "Always report full β, t, p, and 95% CI transparently and ground the discussion in theory and context.",
      zh: "始终透明报告完整的 β、t、p 与 95% 置信区间，并立足理论与情境给出客观讨论。",
    },
  },
];

export interface FindingToAction {
  id: string;
  metricBadge: string;
  finding: TriText;
  implication: TriText;
  kpiToTrack: TriText;
}

export const FINDING_TO_ACTIONS: FindingToAction[] = [
  {
    id: "act-thi",
    metricBadge: "CNH → THI: β = 0.490*** | Indirect = 0.121***",
    finding: {
      vi: "Cá nhân hóa tác động mạnh nhất đến Tính hữu ích, và Tính hữu ích là cơ chế trung gian chủ đạo.",
      en: "Personalization exerts its strongest effect on Perceived Usefulness, which serves as a primary full mediator.",
      zh: "感知个性化对感知有用性的影响最强，且感知有用性是核心完全中介路径。",
    },
    implication: {
      vi: "Chuyển trọng tâm từ 'hiển thị nhiều sản phẩm' sang 'hỗ trợ ra quyết định': thêm bảng so sánh nhanh (giá, thời gian giao, đánh giá xác minh) và nhãn giải thích lý do gợi ý.",
      en: "Shift from 'showing more items' to 'decision support': add side-by-side comparison cards (price, delivery ETA, verified reviews) and brief 'Why recommended' explanations.",
      zh: "从“展示更多商品”转向“辅助更快决策”：增加快速对比卡（价格、配送时效、已购评价）及简短推荐理由标签。",
    },
    kpiToTrack: {
      vi: "KPI: Thời gian từ lúc xem đề xuất → thêm vào giỏ hàng",
      en: "KPI: Time-to-cart from recommendation view",
      zh: "KPI：从浏览推荐到加入购物车的平均时长",
    },
  },
  {
    id: "act-tph",
    metricBadge: "TPH → YDM: β = 0.298*** | Indirect = 0.119***",
    finding: {
      vi: "Tính phù hợp là yếu tố tác động trực tiếp mạnh nhất đến Ý định mua hàng.",
      en: "Perceived Relevance is the strongest direct driver of Purchase Intention.",
      zh: "感知相关性是对购买意愿直接驱动力最强的因素。",
    },
    implication: {
      vi: "Chuyển từ cá nhân hóa tĩnh sang động theo thời gian thực; cho phép nút phản hồi nhanh ('Không quan tâm', 'Đã mua rồi') để thuật toán cập nhật tức thì.",
      en: "Move from static to real-time adaptive personalization; provide instant feedback controls ('Not interested', 'Already bought') to retrain feeds immediately.",
      zh: "从静态个性化转向实时动态个性化；提供一键反馈按钮（“不感兴趣”“已购买”）以便算法即时更新。",
    },
    kpiToTrack: {
      vi: "KPI: Tỷ lệ bỏ qua đề xuất & tỷ lệ chuyển đổi từ mục gợi ý",
      en: "KPI: Recommendation dismiss rate & recommendation conversion rate",
      zh: "KPI：推荐忽略率与推荐位转化率",
    },
  },
  {
    id: "act-mean",
    metricBadge: "Mean = 2.54–2.75 / 5.0 | >50% below 3.0",
    finding: {
      vi: "Điểm trung bình cả 5 khái niệm đều dưới mức trung lập 3,0 — dư địa cải thiện trải nghiệm còn rất lớn.",
      en: "All five construct means sit below the 3.0 neutral midpoint — showing substantial room to improve recommendation quality.",
      zh: "五大潜变量均值均低于中性值 3.0，表明当前电商平台的推荐质量仍有巨大提升空间。",
    },
    implication: {
      vi: "Không chỉ dựa vào lượt nhấp (CTR); cần kết hợp khảo sát ngắn sau trải nghiệm và minh bạch quyền kiểm soát dữ liệu để tránh cảm giác bị theo dõi.",
      en: "Look beyond raw CTR; pair behavioral metrics with micro-surveys on perceived relevance and transparent privacy/data controls.",
      zh: "不应仅依赖点击率（CTR）；应结合体验后微问卷与透明的隐私数据控制权，避免用户产生被监视感。",
    },
    kpiToTrack: {
      vi: "KPI: Điểm hài lòng gợi ý & tỷ lệ hoàn tất đơn hàng (R² = 21.7% → kết hợp giá & vận chuyển)",
      en: "KPI: Recommendation satisfaction score & checkout completion (paired with price & shipping)",
      zh: "KPI：推荐满意度评分与订单完成率（结合价格与物流体验）",
    },
  },
];
