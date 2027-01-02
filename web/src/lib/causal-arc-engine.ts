import type { SupportedLanguage } from "@/lib/i18n";
import type {
  ExpTriText,
  SocialDisciplineId,
  SocialExperimentPreset,
} from "@/lib/social-experiment-presets";

function pickTri(lang: SupportedLanguage, t: ExpTriText): string {
  if (lang === "zh") return t.zh;
  if (lang === "en") return t.en;
  return t.vi;
}

export type LibbyLinkId = 1 | 2 | 3 | 4 | 5;
export type MechanismStrategyId =
  | "measurement-mediation"
  | "moderation-of-process"
  | "causal-chain";

export interface CustomCausalModel {
  title: string;
  researchQuestion: string;
  theory: string;
  factorAName: string;
  factorALow: string;
  factorAHigh: string;
  factorAOp: string;
  factorBName: string;
  factorBLow: string;
  factorBHigh: string;
  factorBOp: string;
  mediatorName: string;
  outcomeYName: string;
  outcomeYOp: string;
  confoundControls: string;
}

export interface LibbyAuditChecklist {
  // Link 1: Conceptual Theory
  hasFalsifiableTheory: boolean;
  rulesOutRivalTheory: boolean;
  // Link 2: Manipulation Construct Validity
  pretestedManipulation: boolean;
  hasDiscriminantMc: boolean;
  multiStimulusSampling: boolean;
  // Link 3: Outcome Measurement Validity
  usesBehavioralOrIncentiveDv: boolean;
  hasMultiItemOrBlindRubric: boolean;
  // Link 4: Internal Validity
  trueRandomAssignment: boolean;
  taskParticipantFit: boolean;
  preRandomizationScreening: boolean;
  // Link 5: Competing Confounds Blocked
  blocksLexicalConfound: boolean;
  blocksDemandEffects: boolean;
  blocksAttritionSpillover: boolean;
}

export const DEFAULT_LIBBY_AUDIT: LibbyAuditChecklist = {
  hasFalsifiableTheory: true,
  rulesOutRivalTheory: true,
  pretestedManipulation: true,
  hasDiscriminantMc: false,
  multiStimulusSampling: false,
  usesBehavioralOrIncentiveDv: true,
  hasMultiItemOrBlindRubric: true,
  trueRandomAssignment: true,
  taskParticipantFit: true,
  preRandomizationScreening: true,
  blocksLexicalConfound: true,
  blocksDemandEffects: true,
  blocksAttritionSpillover: false,
};

export interface LibbyLinkScore {
  id: LibbyLinkId;
  code: string;
  score: number;
  status: "strong" | "moderate" | "weak";
  label: ExpTriText;
  planeTag: ExpTriText;
  coreQuestion: ExpTriText;
  q1RedFlag: ExpTriText;
  glossarySlug: string;
}

export interface LibbyAuditResult {
  links: LibbyLinkScore[];
  overallScore: number;
  weakestLink: LibbyLinkScore;
}

export function evaluateLibbyAudit(
  audit: LibbyAuditChecklist,
): LibbyAuditResult {
  const scoreFromBools = (flags: boolean[]) => {
    const passed = flags.filter(Boolean).length;
    return Math.round((passed / flags.length) * 100);
  };
  const toStatus = (score: number): "strong" | "moderate" | "weak" =>
    score >= 80 ? "strong" : score >= 50 ? "moderate" : "weak";

  const s1 = scoreFromBools([audit.hasFalsifiableTheory, audit.rulesOutRivalTheory]);
  const s2 = scoreFromBools([
    audit.pretestedManipulation,
    audit.hasDiscriminantMc,
    audit.multiStimulusSampling,
  ]);
  const s3 = scoreFromBools([
    audit.usesBehavioralOrIncentiveDv,
    audit.hasMultiItemOrBlindRubric,
  ]);
  const s4 = scoreFromBools([
    audit.trueRandomAssignment,
    audit.taskParticipantFit,
    audit.preRandomizationScreening,
  ]);
  const s5 = scoreFromBools([
    audit.blocksLexicalConfound,
    audit.blocksDemandEffects,
    audit.blocksAttritionSpillover,
  ]);

  const links: LibbyLinkScore[] = [
    {
      id: 1,
      code: "Link 1",
      score: s1,
      status: toStatus(s1),
      label: {
        vi: "Liên kết 1: Lý thuyết Nền (X × W → M → Y)",
        en: "Link 1: Conceptual Theory (X × W → M → Y)",
        zh: "链路 1：理论因果逻辑（X × W → M → Y）",
      },
      planeTag: {
        vi: "Tầng Lý thuyết (Conceptual Plane)",
        en: "Conceptual Plane",
        zh: "概念理论层",
      },
      coreQuestion: {
        vi: "Tại sao X lại gây ra Y thông qua cơ chế M, và lý thuyết đối lập nào cũng có thể dự báo cùng kết quả?",
        en: "Why does X causally shift Y via mechanism M, and what rival theory could predict the same pattern?",
        zh: "为何 X 通过机制 M 因果驱动 Y？是否存在能够预测同样结果的竞争性理论？",
      },
      q1RedFlag: {
        vi: "Giả thuyết hiển nhiên thiếu tính phản chứng hoặc không phân biệt được với một cơ chế tâm lý/kinh tế đã biết.",
        en: "Obvious, unfalsifiable hypothesis or failure to pit the focal theory against a credible rival account.",
        zh: "假设缺乏可证伪性或平淡无奇，未能与已有竞争性解释形成差异化检验。",
      },
      glossarySlug: "predictive-validity-framework-libby-boxes",
    },
    {
      id: 2,
      code: "Link 2",
      score: s2,
      status: toStatus(s2),
      label: {
        vi: "Liên kết 2: Hiệu lực Khái niệm Thao túng (X → X_op)",
        en: "Link 2: Manipulation Construct Validity (X → X_op)",
        zh: "链路 2：实验操纵构念效度（X → X_op）",
      },
      planeTag: {
        vi: "Cầu nối Dọc Trái (Construct Validity)",
        en: "Left Vertical Bridge",
        zh: "左侧纵向效度桥",
      },
      coreQuestion: {
        vi: "Tác nhân kích thích X_op có thực sự chỉ kích hoạt đúng khái niệm X mà không vô tình kéo theo biến nhiễu lân cận?",
        en: "Does operational stimulus X_op cleanly isolate Construct X without inadvertently co-manipulating a confounded trait?",
        zh: "操作刺激 X_op 是否精准激活目标构念 X，而未夹带其他情绪、篇幅或地位混杂刺激？",
      },
      q1RedFlag: {
        vi: "Chỉ dùng 1 kịch bản duy nhất chưa qua Pilot và thiếu Discriminant Manipulation Check (chứng minh biến nhiễu không đổi).",
        en: "Single unpretested stimulus without discriminant manipulation checks ruling out co-manipulated confounds.",
        zh: "单一文本刺激未经前测，且缺乏区分性操纵检验以排除附带混杂构念。",
      },
      glossarySlug: "construct-validity",
    },
    {
      id: 3,
      code: "Link 3",
      score: s3,
      status: toStatus(s3),
      label: {
        vi: "Liên kết 3: Hiệu lực Đo lường Kết quả (Y → Y_op)",
        en: "Link 3: Outcome Measurement Validity (Y → Y_op)",
        zh: "链路 3：因变量测量效度（Y → Y_op）",
      },
      planeTag: {
        vi: "Cầu nối Dọc Phải (Outcome Validity)",
        en: "Right Vertical Bridge",
        zh: "右侧纵向效度桥",
      },
      coreQuestion: {
        vi: "Biến quan sát Y_op có nắm bắt được hành vi thực (Consequential DV) hay chỉ là ý định nói suông không mất chi phí?",
        en: "Does measured DV Y_op capture consequential behavior or validated multi-item constructs free from cheap-talk bias?",
        zh: "观测指标 Y_op 是否捕捉到具有真实后果的行为选择，还是仅停留在零成本的假想打分？",
      },
      q1RedFlag: {
        vi: "Đo duy nhất 1 câu Likert ý định tự báo cáo chung thời điểm với thang đo trung gian (nguy cơ Common Method Bias).",
        en: "Single-item hypothetical Likert intention collected concurrently with the mediator (cheap-talk & CMB risk).",
        zh: "仅采用单题项假想 Likert 意愿打分并与中介变量同时测量（空谈偏误与共同方法偏差风险）。",
      },
      glossarySlug: "incentive-compatibility-experiments",
    },
    {
      id: 4,
      code: "Link 4",
      score: s4,
      status: toStatus(s4),
      label: {
        vi: "Liên kết 4: Hiệu lực Nội tại Thực nghiệm (X_op → Y_op)",
        en: "Link 4: Experimental Internal Validity (X_op → Y_op)",
        zh: "链路 4：实验内部效度（X_op → Y_op）",
      },
      planeTag: {
        vi: "Tầng Vận hành (Operational Plane)",
        en: "Operational Plane",
        zh: "实验操作层",
      },
      coreQuestion: {
        vi: "Ngẫu nhiên hóa có toàn vẹn và mẫu đáp viên có khớp trình độ chuyên môn với nhiệm vụ (Task-Participant Fit) không?",
        en: "Is random assignment intact, and do recruited participants possess the expertise required by the task?",
        zh: "随机分组是否完整无破损？招募的受试者群体是否与决策任务所需专业经验相匹配？",
      },
      q1RedFlag: {
        vi: "Dùng sinh viên đại học năm nhất cho nhiệm vụ kiểm toán/lãnh đạo/chính sách công hoặc lọc mẫu sau ngẫu nhiên hóa.",
        en: "Using novice undergraduates for specialized managerial/audit/citizen tasks or conditioning exclusions post-treatment.",
        zh: "对专业管理、审计或公民政策任务盲目使用低年级学生样本，或在随机分配后不对称删样。",
      },
      glossarySlug: "true-experiment",
    },
    {
      id: 5,
      code: "Link 5",
      score: s5,
      status: toStatus(s5),
      label: {
        vi: "Liên kết 5: Chặn Biến nhiễu Cạnh tranh (C → Y_op)",
        en: "Link 5: Blocking Competing Confounds (C → Y_op)",
        zh: "链路 5：阻断竞争性混杂因素（C → Y_op）",
      },
      planeTag: {
        vi: "Hàng rào Kiểm soát (Confound Shield)",
        en: "Confound Control Shield",
        zh: "混杂因素阻断护盾",
      },
      coreQuestion: {
        vi: "Các mối đe dọa như Demand Effects, Hao hụt lệch (Attrition), Lan tỏa SUTVA và Chênh lệch văn bản đã bị khóa chưa?",
        en: "Are Demand Effects, Differential Attrition, SUTVA spillover, and lexical imbalances systematically neutralized?",
        zh: "实验者需求效应、差异化样本流失、SUTVA 溢出干扰及文本长度不均是否已被系统阻断？",
      },
      q1RedFlag: {
        vi: "Bỏ qua kiểm tra Differential Attrition hoặc đặt Manipulation Check trước DV khiến đáp viên đoán ra giả thuyết.",
        en: "Unmonitored selective attrition across cells or experimenter demand leakage from poorly sequenced checks.",
        zh: "忽视各组差异化流失检验，或因前置操纵检验导致受试者猜出实验目的。",
      },
      glossarySlug: "experimenter-demand-effects",
    },
  ];

  const overallScore = Math.round(
    links.reduce((acc, item) => acc + item.score, 0) / links.length,
  );
  const weakestLink = [...links].sort((a, b) => a.score - b.score)[0];

  return { links, overallScore, weakestLink };
}

/* =========================================================================
   2. MECHANISM IDENTIFICATION STRATEGIES (SPENCER ET AL., 2005; IMAI, 2010)
   ========================================================================= */

export interface MechanismStrategySpec {
  id: MechanismStrategyId;
  title: ExpTriText;
  q1StrengthBadge: ExpTriText;
  studiesRequired: string;
  citation: string;
  summary: ExpTriText;
  whenBest: ExpTriText;
  vulnerability: ExpTriText;
  pathFormula: string;
}

export const MECHANISM_STRATEGIES: MechanismStrategySpec[] = [
  {
    id: "measurement-mediation",
    title: {
      vi: "1. Đo lường Trung gian (Measurement-of-Mediation)",
      en: "1. Measurement-of-Mediation (Statistical)",
      zh: "1. 测量型统计中介检验 (Measurement-of-Mediation)",
    },
    q1StrengthBadge: {
      vi: "Cơ bản (Cần kèm Sensitivity rho)",
      en: "Baseline (Requires Imai Sensitivity rho)",
      zh: "基础级（须附 Imai 敏感性检验）",
    },
    studiesRequired: "1 Study (PROCESS Model 4/7/8)",
    citation: "Imai, Keele & Tingley (2010); Pieters (2017)",
    summary: {
      vi: "Thao túng X, sau đó đo đồng thời cả thang đo M và Y trong cùng một phiên và chạy Bootstrap gián tiếp (a × b).",
      en: "Randomize X, then measure both M and Y in the same session and estimate the indirect path (a × b) via bootstrapping.",
      zh: "随机操纵自变量 X，在同一实验中依次测量中介变量 M 与因变量 Y，采用 Bootstrap 检验间接效应（a × b）。",
    },
    whenBest: {
      vi: "Phù hợp ở Study đầu tiên để cung cấp bằng chứng sơ khởi về cơ chế, đặc biệt khi M dễ đo bằng thang tâm lý đã chuẩn hóa.",
      en: "Useful in Study 1-2 for initial process evidence when M is easily measured via validated psychometric scales.",
      zh: "适合在研究 1-2 提供初步机制证据，尤其当中介变量 M 具备成熟心理测量量表时。",
    },
    vulnerability: {
      vi: "Liên kết M → Y hoàn toàn là tương quan quan sát (không ngẫu nhiên hóa M), dễ bị phản biện về biến bỏ sót và đảo ngược nhân quả (Y → M).",
      en: "The M → Y link is purely correlational (M is not randomized), leaving it vulnerable to omitted confounds and reverse causality (Y → M).",
      zh: "M → Y 路径本质上是观察性相关（未对 M 随机分组），极易遭审稿人质疑遗漏混杂与反向因果（Y → M）。",
    },
    pathFormula: "Random(X) ──a──▶ Measured(M) ──b (correlational)──▶ Measured(Y)",
  },
  {
    id: "moderation-of-process",
    title: {
      vi: "2. Điều tiết Cơ chế (Moderation-of-Process 2×2)",
      en: "2. Moderation-of-Process (Blockage 2×2)",
      zh: "2. 过程调节 / 机制阻断设计 (Moderation-of-Process)",
    },
    q1StrengthBadge: {
      vi: "Kỳ vọng ở tạp chí Q1 (JCR / JMR / OBHDP)",
      en: "Q1 Expectation (JCR / JMR / OBHDP)",
      zh: "Q1 顶刊期望（JCR / JMR / OBHDP）",
    },
    studiesRequired: "1 Study 2×2 (Block / Enhance M)",
    citation: "Spencer, Zanna & Fong (2005); Jacoby & Sassenberg (2011)",
    summary: {
      vi: "Thao túng đồng thời X và một điều kiện biên Z có khả năng khóa (block) hoặc kích hoạt cơ chế M. Nếu tác động X → Y tắt hẳn khi M bị khóa, vai trò nhân quả của M được xác lập.",
      en: "Cross X with a theoretically targeted manipulation Z that switches mechanism M OFF (blockage) or ON. If X → Y vanishes when M is blocked, M's causal role is corroborated.",
      zh: "在 2×2 实验中同时操纵 X 与一个能够精准阻断（Block）或放大机制 M 的边界变量 Z；若当 M 被阻断时 X → Y 效应消失，则有力确立机制 M。",
    },
    whenBest: {
      vi: "Lý tưởng nhất cho tạp chí Q1 khi cơ chế M khó tách rời để thao túng trực tiếp nhưng có thể vô hiệu hóa bằng một can thiệp bối cảnh thông minh.",
      en: "Best Q1 strategy when M is hard to manipulate directly in isolation but can be cleanly switched off via a contextual moderator.",
      zh: "当心理机制 M 难以单独直接操纵、但可通过巧妙的情境条件将其开关阻断时，此为顶级期刊最推崇的策略。",
    },
    vulnerability: {
      vi: "Tương tác kiểu triệt tiêu ở biên (Attenuation / Knockout) đòi hỏi cỡ mẫu lớn theo quy tắc 16× của Simonsohn (2014).",
      en: "Knockout/attenuation interactions require substantially larger sample sizes per Simonsohn's (2014) 16x rule.",
      zh: "边界消除型（Knockout）交互效应需要严格遵循 Simonsohn (2014) 16 倍样本量法则以保证统计功效。",
    },
    pathFormula: "Random(X) × Random(Z_block_M) ──▶ Attenuation of (X → Y) proves M",
  },
  {
    id: "causal-chain",
    title: {
      vi: "3. Chuỗi Nhân quả Thực nghiệm (Experimental-Causal-Chain)",
      en: "3. Experimental-Causal-Chain (2-Study Chain)",
      zh: "3. 实验因果链设计 (Experimental-Causal-Chain)",
    },
    q1StrengthBadge: {
      vi: "Định danh Nhân quả Mạnh nhất",
      en: "Strongest Causal Identification",
      zh: "最强因果识别等级",
    },
    studiesRequired: "2 Linked Studies (Study A + Study B)",
    citation: "Spencer, Zanna & Fong (2005, JPSP); Bullock et al. (2010)",
    summary: {
      vi: "Tách thành 2 thí nghiệm độc lập: Study A phân ngẫu nhiên X và đo M; Study B phân ngẫu nhiên trực tiếp chính cơ chế M và đo Y — cả hai mắt xích đều được ngẫu nhiên hóa!",
      en: "Split into two randomized experiments: Study A manipulates X and measures M; Study B directly manipulates M and measures Y — randomizing BOTH links of the chain.",
      zh: "拆分为两项独立随机实验：研究 A 随机操纵 X 并测量 M；研究 B 直接随机操纵 M 并测量 Y，实现整条因果链双向随机识别。",
    },
    whenBest: {
      vi: "Mạnh tuyệt đối khi biến trung gian M có thể được thao túng sạch sẽ bằng một nhiệm vụ hoặc thông tin trực tiếp ở Study kế tiếp.",
      en: "Unbeatable when mechanism M can be cleanly manipulated in a follow-up study without confounding alternative pathways.",
      zh: "当核心中介变量 M 能够在后续实验中通过独立任务或信息清晰操纵时，因果说服力无可替代。",
    },
    vulnerability: {
      vi: "Tốn gấp đôi nguồn lực thu thập mẫu (2 Studies) và cần chứng minh M_manipulated ở Study B tương đương về bản chất với M_measured ở Study A.",
      en: "Requires two studies and careful proof that manipulated M in Study B matches the conceptual construct measured in Study A.",
      zh: "需要两套独立样本成本，且须证明研究 B 所操纵的 M 与研究 A 所测量的 M 在构念上完全对应。",
    },
    pathFormula: "Study A: Random(X) ──▶ M   ||   Study B: Random(M) ──▶ Y",
  },
];

/* =========================================================================
   3. RIVAL EXPLANATION ELIMINATION MATRIX (BY DISCIPLINE)
   ========================================================================= */

export interface RivalExplanationItem {
  rivalTitle: ExpTriText;
  reviewerAttack: ExpTriText;
  designElimination: ExpTriText;
}

export function getRivalExplanations(
  disciplineId: SocialDisciplineId,
): RivalExplanationItem[] {
  const common: RivalExplanationItem[] = [
    {
      rivalTitle: {
        vi: "Giải thích thay thế 1: Thiên kiến Yêu cầu Thí nghiệm (Demand Effects)",
        en: "Rival Account 1: Experimenter Demand Effects",
        zh: "竞争性解释 1：实验者需求效应（猜测意图）",
      },
      reviewerAttack: {
        vi: "Đáp viên chỉ trả lời chiều theo giả thuyết vì nhận ra mục đích của nhà nghiên cứu từ câu chữ kích thích.",
        en: "Participants merely guessed the hypothesis from leading wording and complied with researcher expectations.",
        zh: "受试者只是从诱导性措辞中猜出了研究假设并迎合研究者作答。",
      },
      designElimination: {
        vi: "Áp dụng thiết kế Between-Subjects (mỗi người chỉ thấy 1 ô), đặt Manipulation Check sau DV và kiểm định độ nhạy de Quidt et al. (2018).",
        en: "Use Between-Subjects allocation, place Manipulation Checks strictly after the DV, and test demand bounds (de Quidt et al., 2018).",
        zh: "采用组间设计（每人仅见一组条件），将操纵检验置于主因变量之后，并报告需求效应边界。",
      },
    },
    {
      rivalTitle: {
        vi: "Giải thích thay thế 2: Nhiễu Độ dài / Khả năng Đọc hiểu Kịch bản",
        en: "Rival Account 2: Reading Load & Cognitive Fluency Confound",
        zh: "竞争性解释 2：阅读负荷与认知流畅度混杂",
      },
      reviewerAttack: {
        vi: "Hiệu ứng không đến từ khái niệm lý thuyết X mà do kịch bản nhóm Treatment dài hơn, khó đọc hoặc giàu cảm xúc hơn.",
        en: "The effect stems from unequal word count, syntax complexity, or affective tone rather than focal Construct X.",
        zh: "实验差异并非源于理论构念 X，而是处理组文本篇幅更长、句法更复杂或情绪渲染更重。",
      },
      designElimination: {
        vi: "Kiểm toán Ceteris Paribus (Trạm 3) giữ độ lệch độ dài < 10%, đồng nhất cấu trúc câu và đo thời gian đọc trang (Page Submit Timer).",
        en: "Enforce Ceteris Paribus lexical parity (< 10% length delta in Station 3) and verify balanced page dwell times across arms.",
        zh: "在第 3 站执行逐词控制比对（篇幅差异 < 10%），并核验各组页面阅读停留时长无显著差异。",
      },
    },
  ];

  const domainSpecific: Record<SocialDisciplineId, RivalExplanationItem> = {
    marketing: {
      rivalTitle: {
        vi: "Giải thích đặc thù: Cảm nhận Năng lực (Competence) thay vì Sự Ấm áp (Warmth)",
        en: "Domain Rival: Perceived Competence Instead of Social Warmth",
        zh: "学科特定竞争解释：感知能力（Competence）而非社会温暖度",
      },
      reviewerAttack: {
        vi: "Khách hàng tha thứ cho Chatbot giống người vì nghĩ nó thông minh/xử lý giỏi hơn, chứ không phải vì cảm giác ấm áp.",
        en: "Consumers forgave the humanized bot because they inferred higher technical competence rather than warmth.",
        zh: "消费者宽恕拟人化客服是因为觉得它更聪明专业，而非因为感知到社会温暖。",
      },
      designElimination: {
        vi: "Đo song song cả Perceived Competence và Perceived Warmth trong cùng mô hình trung gian song song (Parallel Mediation) để loại trừ Competence.",
        en: "Measure Perceived Competence alongside Warmth in a parallel mediation model and manipulate Competence Guarantee in Study 3.",
        zh: "在并行中介模型中同时测量感知能力与感知温暖度，并在研究 3 中直接操纵能力担保以区分二者。",
      },
    },
    "behavioral-econ": {
      rivalTitle: {
        vi: "Giải thích đặc thù: Chi phí Thao tác Lười bấm chuột (Pure Inertia)",
        en: "Domain Rival: Pure Click Inertia vs. Policy Endorsement",
        zh: "学科特定竞争解释：纯粹点击惰性而非政策背书信号",
      },
      reviewerAttack: {
        vi: "Người tham gia giữ lựa chọn mặc định Opt-out chỉ vì lười bỏ dấu tích để nộp nhanh, không phải do tín hiệu chuẩn mực.",
        en: "Participants stuck with the opt-out default solely out of click laziness rather than perceived endorsement.",
        zh: "受试者保留默认勾选只是懒得取消以尽快结束实验，并非因为感知到制度背书。",
      },
      designElimination: {
        vi: "Thêm nhánh Bắt buộc chủ động chọn (Forced Active Choice) ở Study 2 và ghi nhận thời gian quyết định thực.",
        en: "Include a Forced Active Choice control arm in Study 2 to cleanly separate switching friction from endorsement.",
        zh: "在研究 2 中增设强制主动选择对照组，将操作摩擦惰性与社会规范背书彻底剥离。",
      },
    },
    "ob-hrm": {
      rivalTitle: {
        vi: "Giải thích đặc thù: Tính Có lợi của Kết quả (Outcome Favorability)",
        en: "Domain Rival: Outcome Favorability / Self-Serving Bias",
        zh: "学科特定竞争解释：评估结果有利性偏误",
      },
      reviewerAttack: {
        vi: "Nhân viên phản đối AI chỉ vì bị chấm điểm thấp (không có thưởng), không phải vì quy trình đánh giá thiếu công bằng.",
        en: "Employees rejected the AI appraisal solely due to an unfavorable rating rather than procedural unfairness.",
        zh: "员工排斥 AI 只是因为绩效评级不理想，而非对算法程序本身感到不公。",
      },
      designElimination: {
        vi: "Khóa cố định điểm kết quả (78/100 mức B) ở cả 4 ô và đo kiểm soát Distributive Justice song song với Procedural Justice.",
        en: "Hold received rating strictly identical (Tier B, 78/100) across all 4 cells and control for Distributive Justice.",
        zh: "四组严格固定完全一致的绩效得分（78 分 B 级），并在模型中并行控制分配公平感。",
      },
    },
    "sociology-audit": {
      rivalTitle: {
        vi: "Giải thích đặc thù: Tín hiệu Tầng lớp Kinh tế - Xã hội của Họ tên",
        en: "Domain Rival: Socioeconomic Class Signaling in Names",
        zh: "学科特定竞争解释：姓名意外传递的社会经济阶层信号",
      },
      reviewerAttack: {
        vi: "Chênh lệch tỷ lệ gọi phỏng vấn do tên gọi gợi ý xuất thân gia đình khác nhau chứ không phải thuần túy giới tính.",
        en: "Callback gaps reflect unobserved socioeconomic class connotations of the chosen names rather than gender.",
        zh: "回访率差异源于所用姓名隐含的家庭阶层差异，而非纯粹的性别信号。",
      },
      designElimination: {
        vi: "Dùng họ đệm giống hệt nhau, chỉ đổi tên riêng đã qua Pilot tương đương tầng lớp XH (Gaddis, 2017) và kiểm định Neumark (2012).",
        en: "Hold surnames identical, pre-test first names for SES equivalence (Gaddis, 2017), and run Neumark (2012) variance checks.",
        zh: "保持姓氏完全一致，仅变更经前测确认社会阶层感知无差异的名字，并报告 Neumark 异方差分解。",
      },
    },
    communication: {
      rivalTitle: {
        vi: "Giải thích đặc thù: Hoài nghi Mù quáng cả Tin thật (Blanket Skepticism)",
        en: "Domain Rival: Indiscriminate Distrust of True News",
        zh: "学科特定竞争解释：对真实新闻同样产生盲目怀疑",
      },
      reviewerAttack: {
        vi: "Can thiệp Pre-bunking chỉ làm người dùng sợ hãi không dám chia sẻ bất kỳ bài nào kể cả tin thật hữu ích.",
        en: "Pre-bunking merely depressed all sharing indiscriminately rather than improving truth discernment.",
        zh: "预先接种只是让人变得盲目多疑、连权威真新闻也不敢转发，并未真正提高辨别力。",
      },
      designElimination: {
        vi: "Đưa đồng thời bộ tiêu đề Tin thật và Tin giả vào Study 1 để chứng minh chỉ số Truth Discernment (Tin thật trừ Tin giả) tăng dương có ý nghĩa.",
        en: "Include matched true and false headlines in Study 1 to prove Truth Discernment (True minus False sharing) rises.",
        zh: "在研究 1 中纳入配对真假新闻标题，证实真伪辨识差值（真新闻减假新闻）显著正向提升。",
      },
    },
    education: {
      rivalTitle: {
        vi: "Giải thích đặc thù: Thời gian Tương tác Khác nhau (Time-on-Task Confound)",
        en: "Domain Rival: Unequal Time-on-Task Between Conditions",
        zh: "学科特定竞争解释：各组学习投入总时长不均",
      },
      reviewerAttack: {
        vi: "Nhóm AI Socratic điểm cao hơn sau 7 ngày chỉ vì họ tốn 50 phút làm bài trong khi nhóm AI giải hộ xong trong 15 phút.",
        en: "The Socratic group outperformed on delayed transfer simply because they spent more total study minutes.",
        zh: "启发式 AI 组成绩更好仅仅是因为他们花在练习上的总时长远超直接给答案组。",
      },
      designElimination: {
        vi: "Khóa cứng đồng hồ thời lượng học 35 phút cho cả hai nhóm và kiểm soát điểm Pre-test đầu vào bằng ANCOVA / Lin's CUPED.",
        en: "Fix the learning window strictly at 35 minutes for both arms and adjust for standardized pre-test scores via CUPED.",
        zh: "两组严格锁定 35 分钟统一学习时限，并利用标准化前测成绩进行 ANCOVA / CUPED 协变量校正。",
      },
    },
    hospitality: {
      rivalTitle: {
        vi: "Giải thích đặc thù: Tính Mới lạ của Công nghệ (Novelty Effect)",
        en: "Domain Rival: Technology Novelty / Halo Effect",
        zh: "学科特定竞争解释：服务机器人的新奇光环效应",
      },
      reviewerAttack: {
        vi: "Khách đánh giá cao Robot hoàn tiền chỉ vì thấy lạ mắt chứ không phải do tính tương thích nguồn lực (Resource Fit).",
        en: "Guests favored robotic monetary compensation out of tech novelty rather than resource-exchange congruence.",
        zh: "住客认可机器人赔付只是出于对高科技的新鲜感，而非服务补救资源契合机制。",
      },
      designElimination: {
        vi: "Kiểm soát biến tần suất tương tác Robot trước đây và chứng minh hiệu ứng đảo chiều rõ rệt giữa Xin lỗi tinh thần vs. Đền bù tài chính.",
        en: "Control for prior robot familiarity and demonstrate the full cross-over interaction across symbolic vs. economic recovery.",
        zh: "控制受试者既往机器人接触频率，并以象征性致歉与经济补偿之间的交叉反转交互排除单一新奇光环。",
      },
    },
    "finance-accounting": {
      rivalTitle: {
        vi: "Giải thích đặc thù: Chênh lệch Nội dung Thông tin Tài chính Gốc",
        en: "Domain Rival: Implicit Fundamental Information Difference",
        zh: "学科特定竞争解释：隐含财务基本面信息量不对等",
      },
      reviewerAttack: {
        vi: "Bản đồ họa tự sự có thể vô tình cung cấp thêm tín hiệu tích cực về năng lực quản trị khiến nhà đầu tư định giá cao hợp lý.",
        en: "The vivid brochure inadvertently added incremental fundamental cues justifying a higher rational valuation.",
        zh: "图文叙事版可能无意中增添了额外的管理能力正面增量信息，导致高估值符合理性预期。",
      },
      designElimination: {
        vi: "Giữ 100% cùng con số Doanh thu, ROE và mức phát thải (cao hơn trung vị ngành 18%) và kiểm chứng bằng Planned Contrast [-1,+3,-1,-1].",
        en: "Hold revenue, ROE, and below-median carbon metrics 100% identical and test the asymmetric [-1,+3,-1,-1] contrast.",
        zh: "四组锁定完全一致的营收、ROE 与落后于行业的碳排数据，并采用非对称计划对比检验 [-1,+3,-1,-1]。",
      },
    },
    "public-admin": {
      rivalTitle: {
        vi: "Giải thích đặc thù: Sự Chênh lệch Thủ tục Pháp lý Thực tế",
        en: "Domain Rival: Perceived Loosening of Legal Eligibility",
        zh: "学科特定竞争解释：误以为法定审批门槛降低",
      },
      reviewerAttack: {
        vi: "Công dân sẵn sàng nộp hồ sơ trực tuyến hơn vì tưởng rằng bản hướng dẫn ngắn đã cắt bỏ bớt giấy tờ pháp lý bắt buộc.",
        en: "Citizens chose online filing only because they misread the short checklist as waiving statutory document rules.",
        zh: "公民更愿意网办只是误以为简明清单免除了部分法定证件材料要求。",
      },
      designElimination: {
        vi: "Giữ nguyên chính xác 2 loại giấy tờ pháp lý bắt buộc và lệ phí 0 đồng ở cả 4 màn hình, kèm câu kiểm tra hiểu đúng yêu cầu pháp lý.",
        en: "Keep the exact 2 statutory documents and $0 fee unchanged across all 4 screens, verified by a comprehension check.",
        zh: "四组界面严格保留完全相同的 2 项法定材料与 0 元收费标准，并附带政策合规理解核验题。",
      },
    },
  };

  return [domainSpecific[disciplineId], ...common];
}

/* =========================================================================
   4. MULTI-STUDY PACKAGE VALIDITY BALANCE & PROPOSAL MARKDOWN EXPORTER
   ========================================================================= */

export interface MultiStudySlot {
  id: string;
  enabled: boolean;
  label: string;
  role: string;
  designSummary: string;
  studyType: "field" | "lab-core" | "mechanism" | "behavioral";
}

export interface MultiStudyBalanceResult {
  enabledCount: number;
  internalValidityPct: number;
  constructProcessPct: number;
  externalBehavioralPct: number;
  readinessVerdict: ExpTriText;
}

export function evaluateMultiStudyBalance(
  studies: MultiStudySlot[],
): MultiStudyBalanceResult {
  const active = studies.filter((s) => s.enabled);
  const hasField = active.some((s) => s.studyType === "field");
  const hasCore = active.some((s) => s.studyType === "lab-core");
  const hasMech = active.some((s) => s.studyType === "mechanism");
  const hasBeh = active.some((s) => s.studyType === "behavioral");

  const internalValidityPct = Math.min(
    100,
    (hasCore ? 60 : 15) + (hasMech ? 25 : 0) + (hasBeh ? 15 : 0),
  );
  const constructProcessPct = Math.min(
    100,
    (hasMech ? 60 : 20) + (hasCore ? 25 : 0) + (active.length >= 3 ? 15 : 0),
  );
  const externalBehavioralPct = Math.min(
    100,
    (hasField ? 50 : 10) + (hasBeh ? 40 : 10) + (active.length >= 3 ? 10 : 0),
  );

  let readinessVerdict: ExpTriText;
  if (active.length >= 3 && hasCore && (hasField || hasBeh) && hasMech) {
    readinessVerdict = {
      vi: "Đạt chuẩn Gói Bài báo Q1 / FT50: Cân bằng xuất sắc giữa Hiệu lực Nội tại, Cơ chế Nhân quả và Hành vi Thực tế!",
      en: "Q1 / FT50 Ready Package: Strong triangulation across Internal Validity, Causal Mechanism, and Behavioral Realism!",
      zh: "已达 Q1 / FT50 顶刊投稿包标准：内部效度、机制验证与真实行为外部效度实现高度三角平衡！",
    };
  } else if (active.length <= 1) {
    readinessVerdict = {
      vi: "Cảnh báo Desk-Reject cao: Chỉ có 1 thí nghiệm đơn lẻ rất khó vượt qua vòng sơ loại tại JCR, JMR, OBHDP hoặc Tourism Management.",
      en: "High Desk-Reject Risk: A single isolated experiment rarely clears initial screening at JCR, JMR, OBHDP, or Tourism Management.",
      zh: "高案头拒稿风险：仅凭单一孤立实验极难通过 JCR、JMR、OBHDP 等顶刊初筛。",
    };
  } else {
    readinessVerdict = {
      vi: "Mức Khá (Cần bổ sung trụ cột còn thiếu): Hãy bật thêm Study kiểm định cơ chế hoặc Study hành vi thực/hiện trường để khóa chặt phản biện.",
      en: "Developing Package: Enable a dedicated mechanism study or consequential behavioral/field study to close remaining reviewer gaps.",
      zh: "成长型方案包：建议补全缺失的“机制验证实验”或“真实行为/现场实验”支柱以封堵审稿漏洞。",
    };
  }

  return {
    enabledCount: active.length,
    internalValidityPct,
    constructProcessPct,
    externalBehavioralPct,
    readinessVerdict,
  };
}

export function exportCausalBlueprintMarkdown(params: {
  lang: SupportedLanguage;
  preset: SocialExperimentPreset;
  model: CustomCausalModel;
  libby: LibbyAuditResult;
  mechanism: MechanismStrategySpec;
  studies: MultiStudySlot[];
  balance: MultiStudyBalanceResult;
}): string {
  const { lang, model, libby, mechanism, studies, balance } = params;
  const activeStudies = studies.filter((s) => s.enabled);

  if (lang === "en") {
    return `# Q1 Experimental Causal Framing & Multi-Study Blueprint
**Working Title**: ${model.title}
**Causal Research Question**: ${model.researchQuestion}
**Foundational Theory**: ${model.theory}

## 1. Libby Boxes 5-Link Validity Architecture (Score: ${libby.overallScore}/100)
- **Conceptual Plane (Link 1)**: ${model.factorAName} × ${model.factorBName} → Mediator (${model.mediatorName}) → Outcome (${model.outcomeYName})
- **Manipulation Operationalization (Link 2)**:
  - Factor A (${model.factorALow} vs. ${model.factorAHigh}): ${model.factorAOp}
  - Factor B (${model.factorBLow} vs. ${model.factorBHigh}): ${model.factorBOp}
- **Outcome Measurement (Link 3)**: ${model.outcomeYOp}
- **Competing Confounds Blocked (Link 5)**: ${model.confoundControls}
- **Priority Diagnostic**: Weakest link currently is **${libby.weakestLink.code}** (${libby.weakestLink.score}/100).

## 2. Causal Mechanism Identification Strategy
- **Selected Strategy**: ${pickTri(lang, mechanism.title)} (${mechanism.citation})
- **Path Structure**: \`${mechanism.pathFormula}\`
- **Rationale**: ${pickTri(lang, mechanism.summary)}

## 3. Multi-Study Manuscript Arc (${activeStudies.length} Active Studies)
- Validity Balance: Internal ${balance.internalValidityPct}% | Construct/Process ${balance.constructProcessPct}% | External/Behavioral ${balance.externalBehavioralPct}%
${activeStudies.map((s, i) => `${i + 1}. **${s.label}** (*${s.role}*): ${s.designSummary}`).join("\n")}
`;
  }

  if (lang === "zh") {
    return `# Q1 社会科学因果实验框架与多研究蓝图
**研究标题**：${model.title}
**核心因果问题**：${model.researchQuestion}
**基础理论**：${model.theory}

## 1. Libby Boxes 五链路效度架构（综合得分：${libby.overallScore}/100）
- **概念理论层（链路 1）**：${model.factorAName} × ${model.factorBName} → 中介机制（${model.mediatorName}）→ 因变量（${model.outcomeYName}）
- **自变量操作化（链路 2）**：
  - 因子 A（${model.factorALow} vs. ${model.factorAHigh}）：${model.factorAOp}
  - 因子 B（${model.factorBLow} vs. ${model.factorBHigh}）：${model.factorBOp}
- **因变量操作测量（链路 3）**：${model.outcomeYOp}
- **混杂因素阻断控制（链路 5）**：${model.confoundControls}
- **优先加固链路**：当前薄弱环节为 **${libby.weakestLink.code}**（${libby.weakestLink.score}/100）。

## 2. 中介机制因果识别策略
- **所选策略**：${pickTri(lang, mechanism.title)}（${mechanism.citation}）
- **路径结构**：\`${mechanism.pathFormula}\`
- **方法论说明**：${pickTri(lang, mechanism.summary)}

## 3. 多实验递进发表组合（共启用 ${activeStudies.length} 项研究）
- 三维效度均衡度：内部效度 ${balance.internalValidityPct}% | 构念与机制 ${balance.constructProcessPct}% | 外部与真实行为 ${balance.externalBehavioralPct}%
${activeStudies.map((s, i) => `${i + 1}. **${s.label}**（${s.role}）：${s.designSummary}`).join("\n")}
`;
  }

  return `# Hồ sơ Khung Nhân quả Thực nghiệm & Kiến trúc Đa Nghiên cứu Chuẩn Q1
**Tên đề tài**: ${model.title}
**Câu hỏi nhân quả mục tiêu**: ${model.researchQuestion}
**Lý thuyết nền**: ${model.theory}

## 1. Kiến trúc Hiệu lực 5 Liên kết Libby Boxes (Điểm thẩm định: ${libby.overallScore}/100)
- **Tầng Lý thuyết (Liên kết 1)**: ${model.factorAName} × ${model.factorBName} → Trung gian (${model.mediatorName}) → Kết quả (${model.outcomeYName})
- **Thao túng Vận hành (Liên kết 2)**:
  - Nhân tố A (${model.factorALow} vs. ${model.factorAHigh}): ${model.factorAOp}
  - Nhân tố B (${model.factorBLow} vs. ${model.factorBHigh}): ${model.factorBOp}
- **Đo lường Kết quả (Liên kết 3)**: ${model.outcomeYOp}
- **Chặn Biến nhiễu Cạnh tranh (Liên kết 5)**: ${model.confoundControls}
- **Cảnh báo ưu tiên**: Liên kết yếu nhất hiện tại là **${libby.weakestLink.code}** (${libby.weakestLink.score}/100).

## 2. Chiến lược Định danh Cơ chế Nhân quả
- **Chiến lược đã chọn**: ${pickTri(lang, mechanism.title)} (${mechanism.citation})
- **Cấu trúc đường dẫn**: \`${mechanism.pathFormula}\`
- **Cơ chế lập luận**: ${pickTri(lang, mechanism.summary)}

## 3. Kiến trúc Chuỗi Đa Nghiên cứu (${activeStudies.length} Studies đang kích hoạt)
- Cân bằng Hiệu lực Q1: Nội tại ${balance.internalValidityPct}% | Khái niệm & Cơ chế ${balance.constructProcessPct}% | Ngoại tại & Hành vi ${balance.externalBehavioralPct}%
${activeStudies.map((s, i) => `${i + 1}. **${s.label}** (*${s.role}*): ${s.designSummary}`).join("\n")}
`;
}
