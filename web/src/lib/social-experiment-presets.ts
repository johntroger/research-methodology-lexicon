import type { SupportedLanguage } from "@/lib/i18n";
import type { ExperimentStationId } from "@/lib/dictionary-links";

export interface ExpTriText {
  vi: string;
  en: string;
  zh: string;
}

export function pickExpTri(lang: SupportedLanguage, text: ExpTriText): string {
  if (lang === "zh") return text.zh;
  if (lang === "en") return text.en;
  return text.vi;
}

export type SocialDisciplineId =
  | "marketing"
  | "behavioral-econ"
  | "ob-hrm"
  | "sociology-audit"
  | "communication"
  | "education"
  | "hospitality"
  | "finance-accounting"
  | "public-admin";

export type ExperimentalParadigmId =
  | "vignette-2x2"
  | "incentive-game"
  | "field-audit"
  | "mixed-prepost"
  | "choice-experiment";

export type AssignmentStructure =
  | "between"
  | "within"
  | "mixed"
  | "cluster-field";

export type InteractionPattern = "attenuation" | "crossover" | "additive";

export type EthicsTradition = "psych-consumer" | "econ-no-deception" | "field-waiver";

export interface ExperimentStationMeta {
  id: ExperimentStationId;
  index: string;
  slug: string;
  href: string;
  shortTitle: ExpTriText;
  title: ExpTriText;
  subtitle: ExpTriText;
  deliverable: ExpTriText;
}

export const EXPERIMENT_STATIONS: ExperimentStationMeta[] = [
  {
    id: "causal-arc",
    index: "01",
    slug: "khung-nhan-qua",
    href: "/thi-nghiem/khung-nhan-qua",
    shortTitle: {
      vi: "01. Khung Nhân quả & Libby",
      en: "01. Causal & Libby Arc",
      zh: "01. 因果与 Libby 框架",
    },
    title: {
      vi: "Trạm 1: Định khung Giả thuyết Nhân quả, Libby Boxes & Chuỗi Đa Nghiên cứu",
      en: "Station 1: Causal Hypothesis Framing, Libby Boxes & Multi-Study Arc",
      zh: "第 1 站：因果假设界定、Libby Boxes 效度框图与多实验架构",
    },
    subtitle: {
      vi: "Chuyển hóa ý tưởng KHXH thành sơ đồ tách bạch Khái niệm lý thuyết (Conceptual) và Thao túng thực nghiệm (Operational), kèm lộ trình 4 Studies chuẩn Q1.",
      en: "Translate a social-science idea into separated Conceptual vs. Operational planes (Libby Boxes) and a 4-study Q1 publication package.",
      zh: "将社会科学选题转化为概念层与操作层分离的 Libby 效度框图，并规划符合 Q1 顶刊标准的四实验论证链条。",
    },
    deliverable: {
      vi: "Đầu ra: Sơ đồ Libby 5 liên kết + Lộ trình 4 Studies",
      en: "Output: 5-Link Libby Diagram + 4-Study Package",
      zh: "产出：五链路 Libby 效度图 + 四实验组合蓝图",
    },
  },
  {
    id: "design-matrix",
    index: "02",
    slug: "ma-tran-thiet-ke",
    href: "/thi-nghiem/ma-tran-thiet-ke",
    shortTitle: {
      vi: "02. Ma trận & Cỡ mẫu 16×",
      en: "02. Matrix & 16× Power",
      zh: "02. 因子矩阵与 16 倍样本",
    },
    title: {
      vi: "Trạm 2: Ma trận Giai thừa, Ngẫu nhiên hóa, Quy tắc Cỡ mẫu 16× & Tiền đăng ký",
      en: "Station 2: Factorial Matrix, Randomization, 16× Power Rule & Preregistration",
      zh: "第 2 站：因子设计矩阵、随机分配、16 倍交互功效与预注册",
    },
    subtitle: {
      vi: "So sánh Between vs. Within-Subjects, khám phá vì sao tương tác suy giảm cần gấp 16 lần cỡ mẫu và xuất bản thảo AsPredicted / OSF.",
      en: "Compare Between vs. Within-Subjects designs, compute Simonsohn's 4×/16× interaction sample sizes, and export an AsPredicted / OSF protocol.",
      zh: "对比被试间与被试内设计，揭示衰减型交互效应为何需要 16 倍样本量，并一键生成 AsPredicted / OSF 预注册文本。",
    },
    deliverable: {
      vi: "Đầu ra: Bảng phân ô 2×2 + Hồ sơ AsPredicted 8 mục",
      en: "Output: 2×2 Allocation Grid + 8-Item AsPredicted Draft",
      zh: "产出：2×2 分配矩阵 + AsPredicted 八项预注册草案",
    },
  },
  {
    id: "stimulus-irb",
    index: "03",
    slug: "kich-thich-irb",
    href: "/thi-nghiem/kich-thich-irb",
    shortTitle: {
      vi: "03. Stimulus, Đóng vai & IRB",
      en: "03. Stimulus, Role-Play & IRB",
      zh: "03. 刺激材料、体验与伦理",
    },
    title: {
      vi: "Trạm 3: Xưởng Tác nhân Kích thích Ceteris Paribus, Đóng vai Người tham gia & IRB",
      en: "Station 3: Ceteris Paribus Stimulus Diff Studio, Participant Sandbox & IRB Ethics",
      zh: "第 3 站：刺激材料控制比对、受试者盲测沙盒与 IRB 伦理审查",
    },
    subtitle: {
      vi: "Trực tiếp đóng vai đáp viên được phân ngẫu nhiên mù, soi từng từ khác biệt giữa các ô điều kiện, sắp xếp vị trí Manipulation Check và kiểm toán luật Cấm nói dối.",
      en: "Experience blind random assignment as a live participant, audit word-level stimulus diffs, sequence manipulation checks, and check no-deception rules.",
      zh: "以受试者视角亲历盲法随机分配，逐词审计各实验组刺激材料控制度，优化操纵检验顺序并核查经济学无欺骗规范。",
    },
    deliverable: {
      vi: "Đầu ra: Điểm kiểm soát từ vựng + Kịch bản Debriefing IRB",
      en: "Output: Lexical Control Score + IRB Debriefing Script",
      zh: "产出：词汇控制评分 + IRB 知情同意与事后解盲脚本",
    },
  },
  {
    id: "fielding-consort",
    index: "04",
    slug: "thu-thap-consort",
    href: "/thi-nghiem/thu-thap-consort",
    shortTitle: {
      vi: "04. Hao hụt & CONSORT-SPI",
      en: "04. Attrition & CONSORT-SPI",
      zh: "04. 样本流失与 CONSORT",
    },
    title: {
      vi: "Trạm 4: Mô phỏng Bẫy Hao hụt Chọn lọc, ITT vs. Complier & Lưu đồ CONSORT-SPI",
      en: "Station 4: Differential Attrition Trap, ITT vs. CACE & CONSORT-SPI 2018 Flow",
      zh: "第 4 站：差异化流失陷阱模拟、ITT 与依从者估计及 CONSORT-SPI 流程图",
    },
    subtitle: {
      vi: "Thực nghiệm trực tiếp các cạm bẫy làm hỏng ngẫu nhiên hóa sau thu thập mẫu và tải lưu đồ dòng chảy người tham gia chuẩn CONSORT-SPI 2018 SVG.",
      en: "Test post-randomization threats (selective dropout and dropping manipulation-check failures) and export a publication-ready CONSORT-SPI 2018 SVG.",
      zh: "动态模拟随机化后破坏因果识别的常见陷阱（选择性中途退出、单侧剔除未通过操纵检验者），并导出 CONSORT-SPI 2018 矢量图。",
    },
    deliverable: {
      vi: "Đầu ra: Kiểm định Chi-square hao hụt + Lưu đồ CONSORT-SPI SVG",
      en: "Output: Attrition Balance Diagnostics + CONSORT-SPI SVG",
      zh: "产出：流失均衡性检验 + CONSORT-SPI 2018 矢量流程图",
    },
  },
  {
    id: "interaction-code",
    index: "05",
    slug: "phan-tich-tuong-tac",
    href: "/thi-nghiem/phan-tich-tuong-tac",
    shortTitle: {
      vi: "05. Đồ thị 2×2, JN & Code",
      en: "05. 2×2 Plot, JN & Code",
      zh: "05. 交互图、泛光灯与代码",
    },
    title: {
      vi: "Trạm 5: Đồ thị Tương tác 2×2, Spotlight / Floodlight (Johnson-Neyman) & Sinh Code",
      en: "Station 5: 2×2 Interaction Plotter, Spotlight / Johnson-Neyman Floodlight & Code",
      zh: "第 5 站：2×2 交互效应图、聚光灯与 Johnson-Neyman 泛光灯分析及代码生成",
    },
    subtitle: {
      vi: "Tinh chỉnh trung bình 4 ô điều kiện, quan sát Simple Slopes & ngưỡng Johnson-Neyman, xuất bảng ANOVA/OLS APA 7 kèm code R, SPSS, Stata, Python.",
      en: "Adjust 4-cell means, inspect Simple Slopes and Johnson-Neyman significance regions, and copy APA 7 tables plus R, SPSS, Stata, and Python syntax.",
      zh: "交互调节四组均值，实时绘制简单斜率与 Johnson-Neyman 显著域，输出 APA 7 统计表及 R、SPSS、Stata、Python 代码。",
    },
    deliverable: {
      vi: "Đầu ra: Đồ thị 2×2 & Floodlight SVG + 4 bộ Code thống kê",
      en: "Output: 2×2 & Floodlight SVG + 4-Language Statistical Code",
      zh: "产出：2×2 与泛光灯图 + 四语言完整统计代码",
    },
  },
  {
    id: "manuscript-q1",
    index: "06",
    slug: "dong-goi-q1",
    href: "/thi-nghiem/dong-goi-q1",
    shortTitle: {
      vi: "06. JARS-Quant, Tạp chí & R2",
      en: "06. JARS-Quant, Journals & R2",
      zh: "06. 论文规范、选刊与审稿答辩",
    },
    title: {
      vi: "Trạm 6: Bản thảo APA JARS-Quant, Ma trận Tạp chí Đích (/tap-chi) & Phòng vệ Reviewer 2",
      en: "Station 6: APA JARS-Quant Draft, Q1 Journal Matcher (/tap-chi) & Reviewer-2 Defense",
      zh: "第 6 站：APA JARS-Quant 论文段落生成、Q1 目标期刊匹配与审稿人答辩演练",
    },
    subtitle: {
      vi: "Tự động kết xuất mục Methods & Results chuẩn quốc tế, đối chiếu luật ngầm của các tạp chí Q1 theo ngành và luyện phản biện 6 chất vấn thực nghiệm hóc búa nhất.",
      en: "Generate JARS-Quant Methods & Results prose, match target Q1 journals with editorial norms, and rehearse rebuttals against tough experimental critiques.",
      zh: "自动撰写符合 JARS-Quant 规范的方法与结果章节，匹配学科顶刊审稿潜规则，并演练六大高频实验方法审稿质询的回复策略。",
    },
    deliverable: {
      vi: "Đầu ra: Bản thảo Methods/Results + Gói Rebuttal Q1 (.md)",
      en: "Output: JARS-Quant Manuscript Draft + Q1 Rebuttal Pack (.md)",
      zh: "产出：JARS-Quant 方法结果初稿 + Q1 审稿答辩方案包 (.md)",
    },
  },
];

export interface TargetJournalFit {
  name: string;
  tier: string;
  searchQuery: string;
  editorialRule: ExpTriText;
}

export interface MultiStudyStep {
  label: ExpTriText;
  role: ExpTriText;
  designSummary: ExpTriText;
}

export interface SocialExperimentPreset {
  id: SocialDisciplineId;
  badge: ExpTriText;
  disciplineName: ExpTriText;
  paradigm: ExperimentalParadigmId;
  defaultStructure: AssignmentStructure;
  ethicsTradition: EthicsTradition;
  interactionPattern: InteractionPattern;
  title: ExpTriText;
  researchQuestion: ExpTriText;
  theoryBasis: string[];
  factorA: {
    name: ExpTriText;
    operationalOp: ExpTriText;
    levelLow: ExpTriText;
    levelHigh: ExpTriText;
  };
  factorB: {
    name: ExpTriText;
    operationalOp: ExpTriText;
    levelLow: ExpTriText;
    levelHigh: ExpTriText;
  };
  mediator: {
    name: ExpTriText;
    itemText: ExpTriText;
  };
  outcomeY: {
    name: ExpTriText;
    operationalMeasure: ExpTriText;
    scaleLabelLow: ExpTriText;
    scaleLabelHigh: ExpTriText;
    behavioralAddOn: ExpTriText;
  };
  confoundControl: ExpTriText;
  participantContextIntro: ExpTriText;
  /** Four 2x2 cells: A0B0 (Low A, Low B), A1B0 (High A, Low B), A0B1 (Low A, High B), A1B1 (High A, High B) */
  cellStimuli: {
    A0B0: ExpTriText;
    A1B0: ExpTriText;
    A0B1: ExpTriText;
    A1B1: ExpTriText;
  };
  /** Default realistic cell means on a 1-7 scale (or % converted to 1-7 index) & common SD */
  defaultCellMeans: {
    A0B0: number;
    A1B0: number;
    A0B1: number;
    A1B1: number;
    sd: number;
  };
  manipulationCheckA: ExpTriText;
  manipulationCheckB: ExpTriText;
  realismCheckItem: ExpTriText;
  attentionCheckImc: ExpTriText;
  continuousModeratorName: ExpTriText;
  multiStudyArc: [MultiStudyStep, MultiStudyStep, MultiStudyStep, MultiStudyStep];
  targetJournals: TargetJournalFit[];
}

export const SOCIAL_EXPERIMENT_PRESETS: SocialExperimentPreset[] = [
  {
    id: "marketing",
    badge: { vi: "Marketing & Tiêu dùng", en: "Marketing & Consumer", zh: "市场营销与消费者" },
    disciplineName: {
      vi: "Marketing & Hành vi Người tiêu dùng",
      en: "Marketing & Consumer Behavior",
      zh: "市场营销与消费者行为学",
    },
    paradigm: "vignette-2x2",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "attenuation",
    title: {
      vi: "Nhân cách hóa Chatbot AI × Mức độ Lỗi Dịch vụ lên Sự Tha thứ của Khách hàng",
      en: "AI Chatbot Anthropomorphism × Service Failure Severity on Consumer Forgiveness",
      zh: "AI 客服拟人化 × 服务失败严重度对消费者宽恕意愿的因果效应",
    },
    researchQuestion: {
      vi: "Khi nào việc nhân cách hóa trợ lý AI giúp xoa dịu khách hàng, và khi nào nó phản tác dụng hoặc mất hiệu lực trong khủng hoảng dịch vụ?",
      en: "When does anthropomorphizing an AI service agent foster consumer forgiveness, and when does that advantage vanish under severe failure?",
      zh: "赋予 AI 客服拟人化特征在何时能促进消费者宽恕，又在何种严重服务失败边界下失去效力？",
    },
    theoryBasis: ["Mind Perception Theory (Gray et al., 2007)", "Stereotype Content Model (Warmth vs. Competence)"],
    factorA: {
      name: { vi: "Nhân cách hóa AI (Anthropomorphism)", en: "AI Anthropomorphism", zh: "AI 拟人化程度" },
      operationalOp: { vi: "Avatar máy móc vs. Avatar tên người 'Linh' & xưng hô cảm xúc", en: "Robotic code avatar vs. Humanoid name 'Mia' & warm phrasing", zh: "机械代码头像 vs. 人类姓名头像与共情措辞" },
      levelLow: { vi: "Máy móc (Bot #402)", en: "Machine-like (Bot #402)", zh: "低拟人机械式 (Bot #402)" },
      levelHigh: { vi: "Giống người (Trợ lý Linh)", en: "Human-like (Assistant Mia)", zh: "高拟人共情式 (助手小琳)" },
    },
    factorB: {
      name: { vi: "Mức độ lỗi dịch vụ (Failure Severity)", en: "Service Failure Severity", zh: "服务失败严重度" },
      operationalOp: { vi: "Giao trễ 2 giờ vs. Hủy nhầm vé chuyến bay sát giờ khởi hành", en: "2-hour delivery delay vs. Canceled flight ticket before boarding", zh: "包裹延迟 2 小时 vs. 登机前误取消机票" },
      levelLow: { vi: "Lỗi nhẹ (Trễ 2 giờ)", en: "Low Severity (Minor Delay)", zh: "轻微失误（延迟 2 小时）" },
      levelHigh: { vi: "Lỗi nghiêm trọng (Hủy nhầm vé)", en: "High Severity (Ticket Canceled)", zh: "严重失误（误取消机票）" },
    },
    mediator: {
      name: { vi: "Cảm nhận sự ấm áp xã hội (Perceived Social Warmth)", en: "Perceived Social Warmth", zh: "感知社会温暖度 (Perceived Warmth)" },
      itemText: {
        vi: "Hệ thống hỗ trợ trong tình huống trên mang lại cảm giác ấm áp, chân thành và quan tâm đến tôi (1 = Hoàn toàn phản đối, 7 = Hoàn toàn đồng ý).",
        en: "The support agent in the scenario felt warm, sincere, and genuinely caring toward me (1 = Strongly disagree, 7 = Strongly agree).",
        zh: "上述情境中的客服系统让我感到温暖、真诚且关心我的处境（1 = 非常不同意，7 = 非常同意）。",
      },
    },
    outcomeY: {
      name: { vi: "Sự tha thứ & Tiếp tục sử dụng thương hiệu", en: "Brand Forgiveness & Repurchase Intention", zh: "品牌宽恕与继续使用意愿" },
      operationalMeasure: { vi: "Thang đo 3 mục Tha thứ (McCullough) + Lựa chọn nhận Voucher thực tế", en: "3-item Forgiveness scale + Incentive-compatible voucher choice", zh: "3 题项宽恕量表 + 真实代金券激励相容选择" },
      scaleLabelLow: { vi: "1 - Chắc chắn tẩy chay", en: "1 - Definitely boycott", zh: "1 - 坚决抵制" },
      scaleLabelHigh: { vi: "7 - Hoàn toàn tha thứ", en: "7 - Completely forgive", zh: "7 - 完全宽恕" },
      behavioralAddOn: {
        vi: "Rút thăm 1/20 người tham gia nhận 200.000đ: chọn giữa thẻ quà tặng thương hiệu này hoặc tiền mặt ngân hàng (trừ 10% phí chuyển đổi).",
        en: "1-in-20 binding lottery for $10: choose between a $10 voucher for this brand or $9 direct cash transfer.",
        zh: "1/20 真实抽奖（价值 50 元）：在“该品牌 50 元代金券”与“45 元现金直转”之间做出真实绑定选择。",
      },
    },
    confoundControl: {
      vi: "Giữ cố định 100% giá trị bồi thường, tốc độ phản hồi (15 giây) và độ dài thông điệp (~52 từ) ở cả 4 ô.",
      en: "Hold compensation value, response latency (15 seconds), and message length (~52 words) strictly identical across all 4 cells.",
      zh: "在全部四个实验组中严格保持赔偿金额、响应速度（15 秒）与回复字数（约 52 词）完全一致。",
    },
    participantContextIntro: {
      vi: "Hãy tưởng tượng bạn vừa sử dụng ứng dụng đặt dịch vụ trực tuyến cho chuyến đi cuối tuần và gặp sự cố dưới đây. Vui lòng đọc kỹ đoạn hội thoại phản hồi từ hệ thống:",
      en: "Imagine you booked a weekend trip through an online travel platform and encountered the issue below. Please read the support reply carefully:",
      zh: "请设想您刚通过在线出行平台预订了周末行程并遇到以下状况，请仔细阅读客服界面的回复：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Hệ thống Tự động BOT-402]: Thông báo trạng thái đơn hàng. Gói tiện ích hành lý của quý khách bị giao trễ 2 giờ so với lịch hẹn ban đầu do lỗi đồng bộ dữ liệu. Hệ thống BOT-402 đã ghi nhận mã sự cố và hoàn lại phiếu giảm giá 15% vào tài khoản.",
        en: "[Automated Unit BOT-402]: Order status notification. Your travel accessory delivery is delayed by 2 hours past the scheduled window due to a data sync error. Unit BOT-402 has logged the incident code and credited a 15% discount voucher to your account.",
        zh: "【自动系统 BOT-402】：订单状态通知。因数据同步异常，您的出行配件配送较原定时间延迟 2 小时送达。系统 BOT-402 已记录故障代码，并向您的账户自动发放 15% 折扣券。",
      },
      A1B0: {
        vi: "[Trợ lý ảo Linh - Ảnh đại diện mỉm cười]: Chào bạn, mình là Linh! Mình thật sự tiếc vì gói tiện ích hành lý của bạn bị giao trễ 2 giờ so với lịch hẹn ban đầu do lỗi đồng bộ dữ liệu. Linh đã trực tiếp kiểm tra và gửi tặng bạn phiếu giảm giá 15% vào tài khoản nhé.",
        en: "[Virtual Assistant Mia - Smiling portrait]: Hi there, I am Mia! I am truly sorry your travel accessory delivery is delayed by 2 hours past the scheduled window due to a data sync error. I personally checked your booking and credited a 15% discount voucher to your account.",
        zh: "【虚拟助手小琳 - 微笑头像】：您好，我是小琳！非常抱歉因数据同步异常，您的出行配件配送较原定时间延迟了 2 小时。小琳已为您专项核查处理，并向您的账户送上 15% 折扣券。",
      },
      A0B1: {
        vi: "[Hệ thống Tự động BOT-402]: Thông báo trạng thái đơn hàng. Vé chuyến bay khứ hồi của quý khách bị hủy nhầm ngay trước giờ làm thủ tục do lỗi đồng bộ dữ liệu. Hệ thống BOT-402 đã ghi nhận mã sự cố và hoàn lại phiếu giảm giá 15% vào tài khoản.",
        en: "[Automated Unit BOT-402]: Order status notification. Your round-trip flight ticket was erroneously canceled right before check-in due to a data sync error. Unit BOT-402 has logged the incident code and credited a 15% discount voucher to your account.",
        zh: "【自动系统 BOT-402】：订单状态通知。因数据同步异常，您的往返机票在值机前被系统误取消。系统 BOT-402 已记录故障代码，并向您的账户自动发放 15% 折扣券。",
      },
      A1B1: {
        vi: "[Trợ lý ảo Linh - Ảnh đại diện mỉm cười]: Chào bạn, mình là Linh! Mình thật sự tiếc vì vé chuyến bay khứ hồi của bạn bị hủy nhầm ngay trước giờ làm thủ tục do lỗi đồng bộ dữ liệu. Linh đã trực tiếp kiểm tra và gửi tặng bạn phiếu giảm giá 15% vào tài khoản nhé.",
        en: "[Virtual Assistant Mia - Smiling portrait]: Hi there, I am Mia! I am truly sorry your round-trip flight ticket was erroneously canceled right before check-in due to a data sync error. I personally checked your booking and credited a 15% discount voucher to your account.",
        zh: "【虚拟助手小琳 - 微笑头像】：您好，我是小琳！非常抱歉因数据同步异常，您的往返机票在值机前被系统误取消。小琳已为您专项核查处理，并向您的账户送上 15% 折扣券。",
      },
    },
    defaultCellMeans: { A0B0: 4.15, A1B0: 5.55, A0B1: 2.55, A1B1: 2.65, sd: 1.25 },
    manipulationCheckA: {
      vi: "Tác nhân hỗ trợ khách hàng mà bạn vừa tương tác mang đặc điểm giống con người ở mức nào? (1 = Hoàn toàn như cỗ máy, 7 = Rất giống con người)",
      en: "To what extent did the customer support agent feel human-like rather than machine-like? (1 = Purely machine-like, 7 = Very human-like)",
      zh: "您刚才接触的客服主体在多大程度上具有拟人化特征？（1 = 完全像机器，7 = 非常像真人）",
    },
    manipulationCheckB: {
      vi: "Sự cố dịch vụ xảy ra trong tình huống vừa rồi nghiêm trọng đến mức nào? (1 = Rất nhẹ, 7 = Cực kỳ nghiêm trọng)",
      en: "How severe was the service failure described in your scenario? (1 = Very minor, 7 = Extremely severe)",
      zh: "上述情境中发生的服务失误有多严重？（1 = 非常轻微，7 = 极其严重）",
    },
    realismCheckItem: {
      vi: "Tình huống hội thoại hỗ trợ khách hàng trên thực tế và dễ hình dung ở mức nào? (Ngưỡng đạt Q1: M >= 5.0/7)",
      en: "How realistic and believable was the customer service scenario you just read? (Q1 benchmark: M >= 5.0/7)",
      zh: "您认为上述客服交互情境在现实生活中有多真实可信？（Q1 基准：均值 >= 5.0/7）",
    },
    attentionCheckImc: {
      vi: "Để xác nhận bạn đang đọc kỹ từng câu hỏi chứ không chọn ngẫu nhiên, vui lòng chọn đúng mức số 2 ở dòng kiểm tra chất lượng này.",
      en: "To confirm that you are reading each instruction attentively rather than clicking randomly, please select option 2 on this quality-check row.",
      zh: "为确认您正在仔细阅读题目而非随机点击，请在本道质量核验题中准确选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Hoài nghi công nghệ AI (AI Algorithm Skepticism, thang 1-7)",
      en: "Consumer AI Skepticism (1-7 scale)",
      zh: "消费者 AI 算法怀疑度（1-7 分连续量表）",
    },
    multiStudyArc: [
      {
        label: { vi: "Study 1 (Field Log Data)", en: "Study 1 (Field Log Data)", zh: "研究 1（真实平台日志）" },
        role: { vi: "Xác lập hiệu lực ngoại tại", en: "Establish external validity", zh: "确立外部现实效度" },
        designSummary: {
          vi: "Phân tích 42.000 phiên chat CSKH thực tế trên sàn TMĐT khi thương hiệu đổi giao diện bot sang avatar nhân cách hóa.",
          en: "Analyze 42,000 real e-commerce chat logs across an A/B rollout of humanized vs. robotic chatbot UI.",
          zh: "基于电商平台 4.2 万条真实客服会话 A/B 测试日志，检验拟人化界面上线后的客户满意度变化。",
        },
      },
      {
        label: { vi: "Study 2 (2×2 Preregistered Vignette)", en: "Study 2 (2×2 Preregistered Lab)", zh: "研究 2（预注册 2×2 实验）" },
        role: { vi: "Định danh nhân quả & Điều kiện biên", en: "Isolate causal interaction", zh: "纯净因果识别与严重度边界" },
        designSummary: {
          vi: "Thí nghiệm 2×2 hiện tại (N = 640 trên Prolific) chứng minh hiệu ứng nhân cách hóa bị triệt tiêu khi lỗi dịch vụ nghiêm trọng.",
          en: "Current 2×2 experiment (N = 640 on Prolific) showing anthropomorphism boosts forgiveness under low severity but vanishes under severe failure.",
          zh: "当前 2×2 控制实验（N = 640），证明高严重度失误下拟人化宽恕效应完全衰减。",
        },
      },
      {
        label: { vi: "Study 3 (Moderation-of-Process)", en: "Study 3 (Moderation-of-Process)", zh: "研究 3（过程调节机制实验）" },
        role: { vi: "Chứng minh cơ chế Warmth bằng thực nghiệm", en: "Prove mechanism causally", zh: "通过实验阻断验证温暖度机制" },
        designSummary: {
          vi: "Thao túng trực tiếp tín hiệu Năng lực khắc phục (Competence Guarantee) để khôi phục hiệu ứng ở nhánh lỗi nghiêm trọng (Spencer et al., 2005).",
          en: "Directly manipulate Competence Recovery Guarantee in severe failure to switch the warmth pathway back on (Spencer et al., 2005).",
          zh: "直接操纵“即时能力补救担保”以在严重失误下重新激活温暖度路径（Spencer et al., 2005）。",
        },
      },
      {
        label: { vi: "Study 4 (Incentive-Compatible Choice)", en: "Study 4 (Consequential Choice)", zh: "研究 4（激励相容真实选择）" },
        role: { vi: "Đo hành vi thực có trả tiền", en: "Behavioral consequence validation", zh: "真实财务后果行为验证" },
        designSummary: {
          vi: "Người tham gia đánh đổi tiền thưởng thực giữa voucher thương hiệu và tiền mặt qua cơ chế xổ số ràng buộc.",
          en: "Participants make a financially binding voucher-versus-cash trade-off after experiencing a live scripted chat.",
          zh: "受试者在交互式聊天体验后进行真实绑定抽奖的“品牌券 vs. 现金”权衡决策。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Journal of Consumer Research (JCR)",
        tier: "FT50 / UTD24 / Q1",
        searchQuery: "Journal of Consumer Research",
        editorialRule: {
          vi: "Bắt buộc có đóng góp cơ chế tâm lý mới (process evidence) qua chuỗi 3-5 Studies và ít nhất 1 biến hành vi thực.",
          en: "Requires deep psychological process evidence across 3-5 studies and at least one consequential behavioral DV.",
          zh: "要求通过 3-5 个递进实验揭示深层心理机制，且至少包含 1 项真实行为因变量。",
        },
      },
      {
        name: "Journal of Marketing Research (JMR)",
        tier: "FT50 / UTD24 / Q1",
        searchQuery: "Journal of Marketing Research",
        editorialRule: {
          vi: "Ưa chuộng kết hợp dữ liệu thực địa (Field/Secondary) với chuỗi thí nghiệm kiểm soát chặt và phân tích Floodlight (Spiller et al., 2013).",
          en: "Prizes multi-method packages combining field evidence with preregistered experiments and rigorous Floodlight analysis.",
          zh: "高度青睐“现场/二手数据 + 预注册控制实验 + 严谨泛光灯分析（Spiller et al., 2013）”的多方法组合。",
        },
      },
      {
        name: "Journal of Consumer Psychology (JCP)",
        tier: "FT50 / ABDC A* / Q1",
        searchQuery: "Journal of Consumer Psychology",
        editorialRule: {
          vi: "Khuyến khích tiền đăng ký AsPredicted và cỡ mẫu đủ lực thống kê (>= 75-100/ô cho tương tác).",
          en: "Strongly enforces AsPredicted preregistration and high-powered cell sizes (>= 75-100/cell for interactions).",
          zh: "严格看重 AsPredicted 预注册及充足的交互项统计功效（建议每单元 >= 75-100 人）。",
        },
      },
    ],
  },
  {
    id: "behavioral-econ",
    badge: { vi: "Kinh tế Hành vi", en: "Behavioral Econ", zh: "行为经济学" },
    disciplineName: {
      vi: "Kinh tế học Hành vi & Chính sách Công",
      en: "Behavioral Economics & Public Policy",
      zh: "行为经济学与公共政策",
    },
    paradigm: "incentive-game",
    defaultStructure: "between",
    ethicsTradition: "econ-no-deception",
    interactionPattern: "additive",
    title: {
      vi: "Kiến trúc Mặc định (Default Nudge) × Chuẩn mực Xã hội lên Đóng góp Quỹ Khí hậu Thực",
      en: "Default Choice Architecture × Descriptive Social Norms on Real Climate Contribution",
      zh: "默认选项助推 × 描述性社会规范对真实气候基金捐赠的激励相容实验",
    },
    researchQuestion: {
      vi: "Thiết lập mặc định tự động trích đóng góp (Opt-out) tương tác như thế nào với thông tin chuẩn mực xã hội khi người tham gia phải chi tiền thưởng thật?",
      en: "How do opt-out defaults interact with peer social-norm information when participants allocate real experimental earnings?",
      zh: "当受试者支配真实实验奖金时，默认自动捐赠（Opt-out）与同侪社会规范信息如何共同塑造公共品贡献？",
    },
    theoryBasis: ["Default Effects & Status Quo Bias (Johnson & Goldstein, 2003)", "Social Norms & Conditional Cooperation (Fehr & Fischbacher)"],
    factorA: {
      name: { vi: "Kiến trúc mặc định (Default Rule)", en: "Default Architecture", zh: "默认选项架构" },
      operationalOp: { vi: "Ô trích 20% tiền thưởng chưa tích sẵn (Opt-in) vs. Đã tích sẵn (Opt-out)", en: "Unchecked 20% contribution box (Opt-in) vs. Pre-checked box (Opt-out)", zh: "默认不勾选捐赠 20%（Opt-in）vs. 默认已勾选可取消（Opt-out）" },
      levelLow: { vi: "Opt-in (Tự tích chọn)", en: "Opt-in Default", zh: "主动勾选 (Opt-in)" },
      levelHigh: { vi: "Opt-out (Tích sẵn, tự gỡ)", en: "Opt-out Default", zh: "默认勾选 (Opt-out)" },
    },
    factorB: {
      name: { vi: "Thông tin chuẩn mực xã hội (Social Norm)", en: "Descriptive Social Norm", zh: "描述性社会规范反馈" },
      operationalOp: { vi: "Không hiển thị thống kê vs. Hiển thị tỷ lệ thực từ phiên pilot đã xác thực", en: "No peer statistic vs. Verified pilot statistic (74% contributed)", zh: "无同侪信息 vs. 展示经核实的真实前测捐赠比例（74%）" },
      levelLow: { vi: "Không có chuẩn mực", en: "No Peer Norm", zh: "无社会规范提示" },
      levelHigh: { vi: "Có chuẩn mực thực (74%)", en: "Verified Peer Norm (74%)", zh: "真实同侪规范 (74%)" },
    },
    mediator: {
      name: { vi: "Trách nhiệm đạo đức cảm nhận & Ngầm định khuyến nghị", en: "Perceived Endorsement & Civic Obligation", zh: "感知制度背书与公民责任感" },
      itemText: {
        vi: "Tôi cảm thấy việc đóng góp vào quỹ giảm phát thải là lựa chọn chuẩn mực được kỳ vọng trong phiên quyết định này (1-7).",
        en: "Contributing to the carbon-offset fund felt like the socially endorsed course of action in this session (1-7).",
        zh: "在本次决策中，我感到向碳中和基金捐赠是受社会认可的规范选择（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Số tiền thưởng thực trích đóng góp (Quy đổi thang 0-7 USD)", en: "Real Bonus Allocated to Green Fund ($0-$7)", zh: "真实划拨至绿色基金的实验奖金（0-7 单位）" },
      operationalMeasure: { vi: "Số tiền thực trừ trực tiếp từ khoản thưởng hoàn thành thí nghiệm để chuyển cho tổ chức trồng rừng", en: "Exact monetary deduction transferred to a verified reforestation charity", zh: "从受试者实验报酬中真实扣除并汇入经核实植树公益机构的金额" },
      scaleLabelLow: { vi: "0đ (Giữ 100% tiền mặt)", en: "$0 (Keep 100% cash)", zh: "0 元（保留全部奖金）" },
      scaleLabelHigh: { vi: "Mức tối đa (7 đơn vị)", en: "$7 (Maximum donation)", zh: "7 单位（全额捐赠）" },
      behavioralAddOn: {
        vi: "100% tương thích khuyến khích: Mọi đồng quyên góp đều được chuyển khoản thật và công bố biên lai tổng hợp trên OSF.",
        en: "100% incentive-compatible: Every contributed dollar is transferred to the charity with aggregated receipts posted on OSF.",
        zh: "100% 激励相容：受试者捐赠的每一分钱均真实汇出，并在 OSF 公开汇总捐赠凭证（零欺骗）。",
      },
    },
    confoundControl: {
      vi: "Con số 74% phải lấy từ một phiên Pilot có thật trước đó (tuyệt đối không bịa con số giả để tuân thủ luật No-Deception của Kinh tế học!).",
      en: "The 74% peer figure MUST come from an actual prior pilot wave (never fabricated, strictly obeying Experimental Economics' No-Deception Rule).",
      zh: "74% 的同侪比例必须源自真实前测批次数据，绝不虚构数字，严格遵守实验经济学“零欺骗铁律”。",
    },
    participantContextIntro: {
      vi: "Bạn đã hoàn thành nhiệm vụ giải mã bảng số và nhận được khoản thưởng tích lũy 7 đơn vị tiền tệ thật. Trước khi thanh toán, hãy đưa ra quyết định phân bổ dưới đây:",
      en: "You have earned a real bonus of $7.00 from the effort task. Before payout, please confirm your allocation decision on the screen below:",
      zh: "您已完成努力任务并获得 7 单位真实实验奖金。在结算发放前，请在下方界面确认您的奖金分配：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Màn hình Thanh toán]: Khoản thưởng hiện tại của bạn là 7.00 đơn vị. [ ] (Chưa tích chọn) Tôi muốn trích đóng góp vào Quỹ Trồng rừng Trung hòa Carbon (kéo thanh mức đóng góp nếu bạn chọn tham gia).",
        en: "[Payout Screen]: Your earned bonus is $7.00. [ ] (Unchecked) I choose to allocate part of my bonus to the Verified Reforestation Carbon Fund.",
        zh: "【奖金结算界面】：您当前已获真实奖金为 7.00 单位。[ ]（默认未勾选）我选择将部分奖金捐赠予经认证的碳中和植树基金。",
      },
      A1B0: {
        vi: "[Màn hình Thanh toán]: Khoản thưởng hiện tại của bạn là 7.00 đơn vị. [✓] (Đã tích sẵn mặc định - bạn có thể bỏ tích bất cứ lúc nào) Trích đóng góp mặc định vào Quỹ Trồng rừng Trung hòa Carbon.",
        en: "[Payout Screen]: Your earned bonus is $7.00. [✓] (Pre-selected default - uncheck anytime if you prefer $0) Allocate default contribution to the Verified Reforestation Carbon Fund.",
        zh: "【奖金结算界面】：您当前已获真实奖金为 7.00 单位。[✓]（默认已勾选，您可随时取消）按默认方案向经认证的碳中和植树基金捐赠。",
      },
      A0B1: {
        vi: "[Màn hình Thanh toán]: Khoản thưởng hiện tại của bạn là 7.00 đơn vị. Lưu ý xác thực: Trong đợt khảo sát thí điểm tuần trước, 74% người tham gia đã chọn đóng góp. [ ] (Chưa tích chọn) Tôi muốn trích đóng góp vào Quỹ Trồng rừng.",
        en: "[Payout Screen]: Your earned bonus is $7.00. Verified note: In last week's pilot session, 74% of participants chose to contribute. [ ] (Unchecked) I choose to allocate part of my bonus to the Carbon Fund.",
        zh: "【奖金结算界面】：您当前已获真实奖金为 7.00 单位。真实数据提示：在上周前测批次中，74% 的受试者选择了捐赠。[ ]（默认未勾选）我选择向植树基金捐赠。",
      },
      A1B1: {
        vi: "[Màn hình Thanh toán]: Khoản thưởng hiện tại của bạn là 7.00 đơn vị. Lưu ý xác thực: Trong đợt khảo sát thí điểm tuần trước, 74% người tham gia đã chọn đóng góp. [✓] (Đã tích sẵn mặc định - có thể bỏ tích) Trích đóng góp vào Quỹ Trồng rừng.",
        en: "[Payout Screen]: Your earned bonus is $7.00. Verified note: In last week's pilot session, 74% of participants chose to contribute. [✓] (Pre-selected default - uncheck anytime) Allocate contribution to the Carbon Fund.",
        zh: "【奖金结算界面】：您当前已获真实奖金为 7.00 单位。真实数据提示：在上周前测批次中，74% 的受试者选择了捐赠。[✓]（默认已勾选，可随时取消）向植树基金捐赠。",
      },
    },
    defaultCellMeans: { A0B0: 2.1, A1B0: 3.85, A0B1: 3.15, A1B1: 4.95, sd: 1.45 },
    manipulationCheckA: {
      vi: "Trên màn hình thanh toán vừa rồi, ô đóng góp quỹ xanh ở trạng thái nào khi bạn mới mở trang? (1 = Hoàn toàn trống/Opt-in, 7 = Đã được tích chọn sẵn/Opt-out)",
      en: "When the payout screen loaded, was the contribution option unchecked or pre-selected by default? (1 = Unchecked Opt-in, 7 = Pre-selected Opt-out)",
      zh: "刚才打开结算界面时，绿色基金捐赠选项处于何种初始状态？（1 = 默认未勾选，7 = 默认已勾选）",
    },
    manipulationCheckB: {
      vi: "Màn hình vừa rồi có cung cấp thông tin thống kê về tỷ lệ người tham gia trước đó đã đóng góp hay không? (1 = Hoàn toàn không, 7 = Nêu rất rõ ràng)",
      en: "To what extent did the payout screen display verified information about prior participants' contribution rate? (1 = Not at all, 7 = Explicitly shown)",
      zh: "结算界面是否明确展示了前测受试者的真实捐赠比例？（1 = 完全没有，7 = 明确展示）",
    },
    realismCheckItem: {
      vi: "Quy tắc khấu trừ tiền thưởng và chuyển quỹ từ thiện trong phiên này rõ ràng và đáng tin cậy ở mức nào? (1-7)",
      en: "How clear and credible were the real bonus payout and charity transfer rules in this task? (1-7)",
      zh: "您认为本实验中的奖金扣除与公益汇款规则有多清晰可信？（1-7）",
    },
    attentionCheckImc: {
      vi: "Câu hỏi kiểm tra độ tập trung: Vui lòng chọn mức số 2 trên thang đo này để xác nhận bạn đã đọc hướng dẫn thanh toán.",
      en: "Comprehension check: Please select option 2 on this scale to verify that you read the payout instructions.",
      zh: "阅读专注度核验：请在本题中选择数字 2，以确认您已完整阅读结算说明。",
    },
    continuousModeratorName: {
      vi: "Mức quan tâm biến đổi khí hậu nền tảng (Baseline Environmental Attitude, 1-7)",
      en: "Baseline Pro-Environmental Attitude (1-7)",
      zh: "基线环保态度得分（1-7 连续协变量）",
    },
    multiStudyArc: [
      {
        label: { vi: "Wave 0 (Calibration Pilot)", en: "Wave 0 (Calibration Pilot)", zh: "前测批次（真实基准采集）" },
        role: { vi: "Thu thập thống kê chuẩn mực thật không nói dối", en: "Collect truthful norm benchmark", zh: "获取无欺骗真实规范比例" },
        designSummary: {
          vi: "Chạy mẫu nhỏ n = 80 với khuyến khích tiền thật để đo tỷ lệ đóng góp thực tế làm mỏ neo trung thực cho thí nghiệm chính.",
          en: "Run an incentivized n = 80 calibration session to establish an honest empirical norm anchor without deception.",
          zh: "通过 n = 80 真实激励前测获取客观捐赠比例，确保主实验规范信息零欺骗。",
        },
      },
      {
        label: { vi: "Study 1 (oTree Lab Experiment)", en: "Study 1 (oTree Lab Experiment)", zh: "研究 1（oTree 实验室实验）" },
        role: { vi: "Định danh hiệu ứng chính & cộng gộp", en: "Clean incentive-compatible identification", zh: "严格激励相容下的因果识别" },
        designSummary: {
          vi: "Thí nghiệm 2×2 có trả tiền thực theo nhiệm vụ nỗ lực thực (Real-Effort Task) và kiểm định biên độ nhạy cảm nhu cầu thí nghiệm (de Quidt et al., 2018).",
          en: "Real-effort 2×2 experiment with cash payouts and Experimenter Demand Effect bound estimation (de Quidt et al., 2018).",
          zh: "结合真实努力任务（Real-Effort Task）与现金支付的 2×2 实验，并测算实验者需求效应边界。",
        },
      },
      {
        label: { vi: "Study 2 (Active Choice vs. Opt-out)", en: "Study 2 (Active Choice Arm)", zh: "研究 2（强制主动选择组对比）" },
        role: { vi: "Tách cơ chế lười thao tác vs. ngầm định khuyên dùng", en: "Separate inertia from perceived endorsement", zh: "剥离操作惰性与制度背书机制" },
        designSummary: {
          vi: "Bổ sung nhánh bắt buộc tự tích (Forced Active Choice) để tách chi phí chuyển đổi nhận thức khỏi hiệu ứng tín hiệu chuẩn mực.",
          en: "Add a Forced Active Choice arm to disentangle cognitive friction/inertia from implicit policy endorsement.",
          zh: "增设“强制主动选择组（Active Choice）”，区分认知摩擦惰性与隐性政策背书。",
        },
      },
      {
        label: { vi: "Study 3 (Natural Field RCT)", en: "Study 3 (Partner Field RCT)", zh: "研究 3（合作平台自然现场实验）" },
        role: { vi: "Kiểm chứng quy mô lớn & hiệu ứng nảy ngược kỳ sau", en: "Scale-up & persistence check", zh: "大规模现场验证与跨期持续性" },
        designSummary: {
          vi: "Phối hợp cùng cổng thanh toán vé máy bay/hóa đơn điện tử trên 15.000 giao dịch thực để kiểm tra tỷ lệ hủy hoàn tiền sau 30 ngày.",
          en: "Partner with a checkout portal across 15,000 live transactions to verify whether opt-out nudges trigger subsequent opt-out backlash.",
          zh: "与线上支付平台合作开展 1.5 万笔真实交易现场 RCT，追踪 30 天后是否存在退订反弹效应。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Management Science (Behavioral Econ / Decision Analysis)",
        tier: "FT50 / UTD24 / Q1",
        searchQuery: "Management Science",
        editorialRule: {
          vi: "Tuyệt đối cấm Deception, yêu cầu Pre-registration (AEA RCT Registry / OSF) và khuyến khích tương thích thực.",
          en: "Strict zero-deception policy, mandatory preregistration (AEA/OSF), and real incentive-compatible payoffs.",
          zh: "严格执行零欺骗政策，要求 AEA 或 OSF 预注册，以及高度透明的激励相容支付机制。",
        },
      },
      {
        name: "Journal of Economic Behavior & Organization (JEBO)",
        tier: "ABDC A* / Scopus Q1",
        searchQuery: "Journal of Economic Behavior",
        editorialRule: {
          vi: "Bắt buộc đính kèm toàn bộ hướng dẫn thí nghiệm nguyên văn (Experimental Instructions) ở Phụ lục và kiểm định sai số chuẩn vững.",
          en: "Requires verbatim experimental instructions in the appendix, exact payoff formulas, and robust/non-parametric tests.",
          zh: "要求附录完整公开实验指导语原文、精确报酬计算公式及非参数/稳健标准误检验。",
        },
      },
      {
        name: "Experimental Economics",
        tier: "ABDC A* / Scopus Q1",
        searchQuery: "Experimental Economics",
        editorialRule: {
          vi: "Đánh giá khắt khe hiệu lực nội tại, kiểm soát hiệu ứng giàu có (wealth effects) và dữ liệu/code tái lập hoàn chỉnh.",
          en: "Scrutinizes wealth effects, random lottery payout validity, and full replication data/code packages.",
          zh: "严格审查财富累积效应控制、随机抽奖支付有效性以及完整的可复现数据包。",
        },
      },
    ],
  },
  {
    id: "ob-hrm",
    badge: { vi: "Nhân sự & Tổ chức", en: "OB & HRM", zh: "组织行为与人力" },
    disciplineName: {
      vi: "Hành vi Tổ chức & Quản trị Nhân sự (OB / HRM)",
      en: "Organizational Behavior & Human Resource Management",
      zh: "组织行为学与人力资源管理 (OB / HRM)",
    },
    paradigm: "vignette-2x2",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "attenuation",
    title: {
      vi: "Đánh giá Hiệu suất bằng Thuật toán AI vs. Con người × Độ Minh bạch Quy trình",
      en: "Algorithmic vs. Human Performance Appraisal × Procedural Explainability",
      zh: "AI 算法 vs. 人类主管绩效评估 × 流程可解释性对程序公平感的影响",
    },
    researchQuestion: {
      vi: "Nhân viên phản ứng tiêu cực với phản hồi đánh giá hiệu suất từ AI như thế nào, và việc giải thích trọng số minh bạch (Explainable AI) có thu hẹp khoảng cách công bằng so với quản lý con người không?",
      en: "Do employees penalize algorithmic performance appraisals relative to human managers, and does decision explainability close the procedural justice gap?",
      zh: "员工是否对 AI 绩效评估存在“算法厌恶”，提供透明权重解释（XAI）能否弥合其与人类主管之间的程序公平差距？",
    },
    theoryBasis: ["Organizational Justice Theory (Colquitt, 2001)", "Algorithm Aversion & Appreciation (Dietvorst et al., 2015)"],
    factorA: {
      name: { vi: "Nguồn đánh giá hiệu suất (Evaluator Agent)", en: "Appraisal Decision Agent", zh: "绩效评估主体" },
      operationalOp: { vi: "Hệ thống AI Nhân sự PeoplePulse vs. Trưởng bộ phận trực tiếp", en: "PeoplePulse HR AI Algorithm vs. Senior Department Director", zh: "人力资源 AI 评估系统 vs. 直属部门总监" },
      levelLow: { vi: "Quản lý con người", en: "Human Manager", zh: "人类直属主管" },
      levelHigh: { vi: "Thuật toán AI", en: "AI Algorithm", zh: "AI 算法系统" },
    },
    factorB: {
      name: { vi: "Độ minh bạch giải thích (Explainability)", en: "Procedural Explainability", zh: "评估过程可解释性" },
      operationalOp: { vi: "Hộp đen chỉ báo điểm tổng vs. Bảng phân rã 4 trọng số KPI & quyền phản hồi", en: "Black-box summary score vs. Itemized 4-metric weight breakdown", zh: "黑箱总分通知 vs. 四项指标权重拆解明细" },
      levelLow: { vi: "Hộp đen (Black-box)", en: "Opaque Black-Box", zh: "黑箱仅给总分" },
      levelHigh: { vi: "Giải thích chi tiết (XAI)", en: "Transparent Breakdown", zh: "透明权重解释" },
    },
    mediator: {
      name: { vi: "Công bằng thủ tục cảm nhận (Perceived Procedural Justice)", en: "Perceived Procedural Justice", zh: "感知程序公平 (Procedural Justice)" },
      itemText: {
        vi: "Quy trình đánh giá hiệu suất trên được áp dụng khách quan, nhất quán và dựa trên thông tin chính xác (Colquitt, 2001; thang 1-7).",
        en: "The performance evaluation procedure was applied consistently, objectively, and based on accurate information (Colquitt, 2001; 1-7).",
        zh: "上述绩效评估流程标准一致、客观公正且基于准确的信息（Colquitt, 2001；1-7 分）。",
      },
    },
    outcomeY: {
      name: { vi: "Chấp nhận phản hồi & Cam kết cải thiện KPI", en: "Feedback Acceptance & Improvement Commitment", zh: "反馈接受度与绩效改进承诺" },
      operationalMeasure: { vi: "Thang đo 4 mục Chấp nhận phản hồi + Thời gian đăng ký khóa huấn luyện kỹ năng tự nguyện", en: "4-item Feedback Acceptance scale + Behavioral sign-up for coaching modules", zh: "4 题项反馈接受度量表 + 自愿报名技能辅导模块数量" },
      scaleLabelLow: { vi: "1 - Phản kháng / Muốn khiếu nại", en: "1 - Reject / Contest rating", zh: "1 - 强烈抵触并申诉" },
      scaleLabelHigh: { vi: "7 - Hoàn toàn tâm phục", en: "7 - Fully accept & commit", zh: "7 - 完全认可并积极改进" },
      behavioralAddOn: {
        vi: "Đo thời gian thực (giây) người tham gia dành để đọc tài liệu hướng dẫn cải thiện kỹ năng đính kèm sau khi nhận kết quả.",
        en: "Measure actual behavioral dwell time and voluntary enrollment in an optional upskilling exercise at the end of the session.",
        zh: "记录受试者在收到评估结果后真实花在阅读改进指南上的停留时长及自愿练习完成率。",
      },
    },
    confoundControl: {
      vi: "Điểm xếp loại hiệu suất giữ cố định ở mức 'B (Đạt chuẩn nhưng chưa đủ xét thưởng vượt khung)' cho cả 4 nhánh để tránh nhiễu thiên kiến tự phục vụ.",
      en: "Hold the received rating strictly constant at 'Tier B (Meets standard, misses bonus threshold)' across all 4 cells to control outcome favorability.",
      zh: "四组收到的绩效评级统一设定为“B 级（达标但未获超额奖金）”，以严格控制结果有利性偏误。",
    },
    participantContextIntro: {
      vi: "Bạn là chuyên viên phân tích làm việc toàn thời gian tại một tập đoàn đa quốc gia. Cuối quý 4, bạn nhận được thông báo kết quả đánh giá hiệu suất quyết định mức thưởng năm như sau:",
      en: "Imagine you are a full-time analyst at a mid-sized enterprise. At the end of Q4, you receive the following official annual performance appraisal:",
      zh: "假设您是一家企业全职业务分析师。第四季度末，您收到如下决定年度奖金的正式绩效评估通知：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Thông báo từ Giám đốc Bộ phận]: Sau kỳ họp đánh giá nhân sự cuối quý, Giám đốc Bộ phận xếp loại hiệu suất của bạn ở mức B (78/100 điểm — không thuộc nhóm nhận thưởng vượt chỉ tiêu). Hệ thống không đính kèm bảng giải trình chi tiết từng tiêu chí.",
        en: "[Notice from Department Director]: Following the quarterly review meeting, your Department Director assigned your performance a Tier B rating (78/100 — ineligible for merit bonus). No itemized scoring breakdown is provided.",
        zh: "【部门总监评估通知】：经季度考评会议审定，您的直属部门总监将您的绩效评定为 B 级（78/100 分，未进入超额奖金序列）。通知未附各项指标评分明细。",
      },
      A1B0: {
        vi: "[Thông báo từ Thuật toán AI PeoplePulse]: Sau đợt quét dữ liệu nhân sự cuối quý, Thuật toán AI PeoplePulse tự động xếp loại hiệu suất của bạn ở mức B (78/100 điểm — không thuộc nhóm nhận thưởng vượt chỉ tiêu). Hệ thống không đính kèm bảng giải trình chi tiết từng tiêu chí.",
        en: "[Notice from PeoplePulse AI Engine]: Following the quarterly automated data audit, the PeoplePulse AI Algorithm assigned your performance a Tier B rating (78/100 — ineligible for merit bonus). No itemized scoring breakdown is provided.",
        zh: "【PeoplePulse AI 算法评估通知】：经季度数据自动扫描，PeoplePulse AI 算法系统将您的绩效评定为 B 级（78/100 分，未进入超额奖金序列）。系统未附各项指标评分明细。",
      },
      A0B1: {
        vi: "[Thông báo từ Giám đốc Bộ phận]: Sau kỳ họp cuối quý, Giám đốc Bộ phận xếp loại hiệu suất của bạn ở mức B (78/100 — chưa đạt thưởng vượt chỉ tiêu). Bảng trọng số minh bạch đính kèm: Chất lượng dự án 40% (85đ), Đúng hạn 30% (76đ), Phối hợp liên phòng 30% (71đ).",
        en: "[Notice from Department Director]: Following the quarterly review, your Department Director assigned a Tier B rating (78/100 — below bonus cutoff). Transparent breakdown attached: Deliverable Quality 40% (85), Timeliness 30% (76), Cross-team Collaboration 30% (71).",
        zh: "【部门总监评估通知】：经季度考评，部门总监将您评定为 B 级（78/100 分）。随附透明权重拆解：项目质量占 40%（85 分）、按期交付占 30%（76 分）、跨团队协作占 30%（71 分）。",
      },
      A1B1: {
        vi: "[Thông báo từ Thuật toán AI PeoplePulse]: Sau đợt quét dữ liệu cuối quý, Thuật toán AI PeoplePulse xếp loại hiệu suất của bạn ở mức B (78/100 — chưa đạt thưởng vượt chỉ tiêu). Bảng trọng số minh bạch đính kèm: Chất lượng dự án 40% (85đ), Đúng hạn 30% (76đ), Phối hợp liên phòng 30% (71đ).",
        en: "[Notice from PeoplePulse AI Engine]: Following the quarterly audit, the PeoplePulse AI Algorithm assigned a Tier B rating (78/100 — below bonus cutoff). Transparent breakdown attached: Deliverable Quality 40% (85), Timeliness 30% (76), Cross-team Collaboration 30% (71).",
        zh: "【PeoplePulse AI 算法评估通知】：经季度数据扫描，AI 算法系统将您评定为 B 级（78/100 分）。随附透明权重拆解：项目质量占 40%（85 分）、按期交付占 30%（76 分）、跨团队协作占 30%（71 分）。",
      },
    },
    defaultCellMeans: { A0B0: 4.45, A1B0: 3.05, A0B1: 5.35, A1B1: 5.05, sd: 1.2 },
    manipulationCheckA: {
      vi: "Trong tình huống bạn vừa đọc, ai là chủ thể trực tiếp chấm và đưa ra mức xếp loại hiệu suất B của bạn? (1 = Quản lý con người, 7 = Hệ thống thuật toán AI)",
      en: "In your scenario, who directly generated and issued your Tier B performance rating? (1 = Human Director, 7 = AI Algorithm)",
      zh: "在您阅读的情境中，直接生成并下达 B 级绩效评定的主体是谁？（1 = 人类部门总监，7 = AI 算法系统）",
    },
    manipulationCheckB: {
      vi: "Thông báo đánh giá hiệu suất vừa rồi giải thích chi tiết cách tính điểm và trọng số từng tiêu chí ở mức nào? (1 = Hoàn toàn hộp đen, 7 = Giải thích rất chi tiết)",
      en: "To what extent did the appraisal notice explain the exact criteria weights and sub-scores behind your rating? (1 = Completely opaque, 7 = Fully transparent)",
      zh: "评估通知在多大程度上详细说明了各项考核权重与子项得分？（1 = 完全黑箱，7 = 非常透明详尽）",
    },
    realismCheckItem: {
      vi: "Bối cảnh đánh giá hiệu suất cuối kỳ trên phản ánh sát thực tế môi trường doanh nghiệp hiện nay ở mức nào? (1-7)",
      en: "How realistic is this quarterly performance appraisal scenario in contemporary organizations? (1-7)",
      zh: "上述季度绩效考核情境在现代企业管理实践中有多真实？（1-7）",
    },
    attentionCheckImc: {
      vi: "Kiểm tra chất lượng dữ liệu nhân sự: Xin vui lòng chọn đúng con số 2 ở dòng này để hệ thống ghi nhận phiếu hợp lệ.",
      en: "Workplace survey quality check: Please select option 2 on this line so your response is validated.",
      zh: "问卷作答质量核验：请在本行准确选择数字 2 以确认有效作答。",
    },
    continuousModeratorName: {
      vi: "Số năm kinh nghiệm làm việc toàn thời gian / Hiểu biết về AI (1-7)",
      en: "Employee AI Literacy / Work Tenure Index (1-7)",
      zh: "员工 AI 素养与全职工作年限指数（1-7）",
    },
    multiStudyArc: [
      {
        label: { vi: "Study 1 (Preregistered EVM 2×2)", en: "Study 1 (Preregistered EVM 2×2)", zh: "研究 1（预注册 EVM 2×2 实验）" },
        role: { vi: "Định danh tương tác trên mẫu nhân viên toàn thời gian", en: "Causal identification on full-time employees", zh: "在全职员工样本中识别交互效应" },
        designSummary: {
          vi: "Tuyển 480 nhân viên văn phòng có >= 2 năm kinh nghiệm (không dùng sinh viên!) qua Prolific theo chuẩn Aguinis & Bradley (2014).",
          en: "Recruit 480 full-time employees (>= 2 years tenure, avoiding student samples) following Aguinis & Bradley (2014) EVM standards.",
          zh: "遵循 Aguinis & Bradley (2014) EVM 规范，招募 480 名具有两年以上工龄的全职员工。",
        },
      },
      {
        label: { vi: "Study 2 (Live Work-Task Experiment)", en: "Study 2 (Behavioral Work Simulation)", zh: "研究 2（真实工作任务实验）" },
        role: { vi: "Trải nghiệm bị chấm điểm thật trong nhiệm vụ thực", en: "Real task evaluation & behavioral revision", zh: "真实商业写作任务评分与修改行为" },
        designSummary: {
          vi: "Người tham gia viết một bản đề xuất kinh doanh ngắn, nhận phản hồi chỉnh sửa được gắn nhãn từ AI hoặc Chuyên gia, rồi đo chất lượng bản sửa vòng 2.",
          en: "Participants draft a real business memo, receive standardized feedback framed as AI vs. Senior Manager, and revise their draft.",
          zh: "受试者撰写简短商业提案，收到标注为 AI 或资深主管的标准化反馈，测量其二轮修改投入度与质量提升。",
        },
      },
      {
        label: { vi: "Study 3 (Time-Lagged Field Survey)", en: "Study 3 (3-Wave Organizational Survey)", zh: "研究 3（三时点企业追踪调查）" },
        role: { vi: "Mở rộng hiệu lực ngoại tại trong doanh nghiệp thực", en: "External validity in real firms", zh: "真实组织情境下的外部效度互证" },
        designSummary: {
          vi: "Khảo sát 3 đợt cách nhau 3 tuần trên 320 cặp Nhân viên - Quản lý tại doanh nghiệp đang ứng dụng HR Analytics.",
          en: "Three-wave time-lagged dyadic survey (N = 320 employee-supervisor pairs) in firms using algorithmic HR dashboards.",
          zh: "在应用 HR 分析系统的企业开展三时点上下级配对追踪调查（N = 320 对），实现实验与现场三角互证。",
        },
      },
      {
        label: { vi: "Study 4 (Voice Appeal Mechanism)", en: "Study 4 (Human-in-the-Loop Intervention)", zh: "研究 4（申诉机制干预实验）" },
        role: { vi: "Giải pháp quản trị thực tiễn", en: "Actionable managerial intervention", zh: "检验人在回路申诉权的管理干预" },
        designSummary: {
          vi: "Kiểm định xem quyền phúc khảo có con người giám sát (Human-in-the-Loop Appeal) có khôi phục hoàn toàn niềm tin tổ chức không.",
          en: "Test whether adding a Human-in-the-Loop appeal channel fully eliminates residual algorithm aversion.",
          zh: "检验引入“人在回路（Human-in-the-Loop）”人工复核权能否彻底消除残余算法排斥。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Organizational Behavior and Human Decision Processes (OBHDP)",
        tier: "FT50 / ABDC A* / Q1",
        searchQuery: "Organizational Behavior and Human Decision Processes",
        editorialRule: {
          vi: "Tạp chí thực nghiệm số 1 ngành OB: đòi hỏi thí nghiệm hành vi thực (không chỉ dừng ở Vignette đọc chữ) và cỡ mẫu cao.",
          en: "Premier experimental OB outlet: demands behavioral task experiments alongside vignettes, preregistration, and high power.",
          zh: "组织行为学头号实验顶刊：要求在纯文本情境实验之外必须补充真实行为任务实验，且注重高统计功效。",
        },
      },
      {
        name: "Journal of Applied Psychology (JAP)",
        tier: "FT50 / ABDC A* / Q1",
        searchQuery: "Journal of Applied Psychology",
        editorialRule: {
          vi: "Chuẩn vàng kết hợp Thực nghiệm kiểm soát (Internal Validity) + Dữ liệu doanh nghiệp nhiều đợt (External Validity).",
          en: "Gold standard is a multi-study package pairing controlled experiments (internal validity) with multi-wave field data (external validity).",
          zh: "黄金发表范式为“高内效度控制实验 + 多时点企业现场数据（外效度）”的混合实证组合。",
        },
      },
      {
        name: "Personnel Psychology",
        tier: "FT50 / ABDC A* / Q1",
        searchQuery: "Personnel Psychology",
        editorialRule: {
          vi: "Yêu cầu chứng minh rõ tính phù hợp của mẫu đáp viên với bối cảnh nhân sự (hạn chế tối đa mẫu sinh viên chưa đi làm).",
          en: "Scrutinizes sample-context fit rigorously; undergraduate convenience samples without work experience face desk rejection.",
          zh: "严格审查样本与人力资源情境的匹配度，无工作经验的本科生便利样本极易被直接拒稿。",
        },
      },
    ],
  },
  {
    id: "sociology-audit",
    badge: { vi: "Xã hội học Audit CV", en: "Sociology Audit", zh: "社会学简历审计" },
    disciplineName: {
      vi: "Xã hội học & Kinh tế Lao động (Thí nghiệm Audit / Correspondence)",
      en: "Sociology & Labor Economics (Field Audit / Correspondence Study)",
      zh: "社会学与劳动经济学（现场简历通信审计实验）",
    },
    paradigm: "field-audit",
    defaultStructure: "cluster-field",
    ethicsTradition: "field-waiver",
    interactionPattern: "attenuation",
    title: {
      vi: "Thí nghiệm Hồ sơ Đối ứng: Tín hiệu Giới tính × Chứng chỉ Kỹ năng AI lên Tỷ lệ Mời Phỏng vấn",
      en: "Resume Correspondence Audit: Gender Signal × Verified AI Credential on Employer Callbacks",
      zh: "劳动力市场简历审计实验：性别信号 × 权威 AI 技能认证对雇主面试回访率的影响",
    },
    researchQuestion: {
      vi: "Liệu định kiến giới trong tuyển dụng vị trí kỹ thuật số có giảm bớt khi ứng viên sở hữu chứng chỉ kỹ năng AI đã được kiểm định độc lập không?",
      en: "Does holding an independently verified AI engineering credential attenuate gender bias in technical hiring callbacks?",
      zh: "拥有独立核验的 AI 工程技术证书能否显著削弱数字技术岗位招聘中的性别偏见？",
    },
    theoryBasis: ["Statistical vs. Taste-Based Discrimination (Arrow, 1973; Becker)", "Status Characteristics Theory (Ridgeway, 2011)"],
    factorA: {
      name: { vi: "Tín hiệu giới tính trên CV (Applicant Gender Signal)", en: "Applicant Gender Signal", zh: "简历性别信号" },
      operationalOp: { vi: "Họ tên & danh xưng Nam vs. Nữ đã tiền kiểm định tương đương về tầng lớp XH", en: "Pre-tested male vs. female applicant names matched on socioeconomic perception", zh: "经前测社会经济阶层感知完全对等的男性 vs. 女性姓名信号" },
      levelLow: { vi: "Ứng viên Nam", en: "Male Applicant Signal", zh: "男性求职者简历" },
      levelHigh: { vi: "Ứng viên Nữ", en: "Female Applicant Signal", zh: "女性求职者简历" },
    },
    factorB: {
      name: { vi: "Chứng chỉ kỹ năng AI xác thực (AI Skill Credential)", en: "Verified AI Skill Credential", zh: "权威 AI 技能认证信号" },
      operationalOp: { vi: "CV tiêu chuẩn vs. Đính kèm huy hiệu chứng chỉ Cloud/AI thực chiến điểm top 10%", en: "Standard resume vs. Standardized Cloud/ML technical assessment badge (Top 10%)", zh: "标准合格简历 vs. 附加可核验的头部云平台 AI 工程实操认证（前 10%）" },
      levelLow: { vi: "Hồ sơ tiêu chuẩn", en: "Standard Resume", zh: "常规达标履历" },
      levelHigh: { vi: "Có Chứng chỉ AI Top 10%", en: "Verified AI Badge (Top 10%)", zh: "附权威 AI 认证徽章" },
    },
    mediator: {
      name: { vi: "Giảm bất định năng lực kỹ thuật (Reduced Competence Uncertainty)", en: "Perceived Technical Competence Certainty", zh: "技术胜任力确定性感知" },
      itemText: {
        vi: "Hồ sơ ứng viên này cung cấp bằng chứng khách quan, ít rủi ro về năng lực lập trình và triển khai dữ liệu thực tế (1-7).",
        en: "This candidate profile provides low-risk, objective proof of hands-on technical execution capability (1-7).",
        zh: "该候选人简历提供了低风险且客观的实战技术执行能力证明（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Xác suất được mời phỏng vấn / Đánh giá lọt vòng (1-7)", en: "Interview Shortlist Priority / Callback Probability", zh: "进入面试短名单优先级 / 真实回访率" },
      operationalMeasure: { vi: "Biến nhị phân Callback thực địa (Email/Điện thoại mời phỏng vấn trong 21 ngày) & Thang điểm HR Screening", en: "Binary real-world employer callback within 21 days + HR recruiter shortlist score", zh: "21 天内真实雇主面试邀约二元指标（邮件/电话）及 HR 筛选评分" },
      scaleLabelLow: { vi: "1 - Loại ngay vòng hồ sơ", en: "1 - Immediate rejection", zh: "1 - 简历初筛直接淘汰" },
      scaleLabelHigh: { vi: "7 - Ưu tiên mời phỏng vấn ngay", en: "7 - Top-priority interview invite", zh: "7 - 最优先发出面试邀请" },
      behavioralAddOn: {
        vi: "Ngoài thực địa: Ghi nhận tự động email/cuộc gọi mời phỏng vấn và gửi thư xin rút hồ sơ lịch sự trong vòng 4 giờ để không làm mất thời gian doanh nghiệp.",
        en: "In field execution: Log live email/voicemail callbacks and send a polite withdrawal within 4 hours to minimize employer burden.",
        zh: "现场执行规范：自动记录邮件/电话邀约，并在 4 小时内发送礼貌放弃面试函，将雇主时间成本降至最低。",
      },
    },
    confoundControl: {
      vi: "Hoán vị ngẫu nhiên mẫu trình bày CV, trường đại học tương đương và năm kinh nghiệm (3 năm) để tách riêng tín hiệu giới tính.",
      en: "Counterbalance resume templates, equivalent university tiers, and 3-year work experience across randomized pairs.",
      zh: "随机轮换简历排版模板、同等层次毕业院校与 3 年工作经验描述，确保仅目标信号发生外生变化。",
    },
    participantContextIntro: {
      vi: "Trong phiên mô phỏng thẩm định của chuyên viên tuyển dụng (bổ trợ cho dữ liệu Audit thực địa), hãy đánh giá tóm tắt hồ sơ ứng tuyển vị trí Chuyên viên Phân tích Dữ liệu dưới đây:",
      en: "Acting as a technical recruiter reviewing applications for a Data Analyst opening (mirroring our field correspondence audit), evaluate this candidate dossier:",
      zh: "请扮演企业技术招聘专员（对应现场简历审计实验的机制检验环节），审阅以下数据分析师岗位候选人档案摘要：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Hồ sơ Ứng viên: Nguyễn Minh Tuấn - Nam, 25 tuổi]: Tốt nghiệp Cử nhân Hệ thống thông tin (GPA 3.3/4.0). 3 năm kinh nghiệm xử lý SQL, báo cáo BI và Python cơ bản tại doanh nghiệp bán lẻ. Mục kỹ năng chuyên sâu: Tự học phân tích dữ liệu.",
        en: "[Candidate Dossier: Daniel Miller - Male, 25]: B.S. in Information Systems (GPA 3.3/4.0). 3 years of experience in SQL querying, BI dashboards, and core Python at a retail firm. Certifications: Self-taught analytics coursework.",
        zh: "【候选人档案：陈明俊 - 男，25 岁】：信息系统学士（GPA 3.3/4.0）。拥有零售企业 3 年 SQL 查询、商业智能看板与基础 Python 数据处理经验。专业认证栏：自学数据分析课程。",
      },
      A1B0: {
        vi: "[Hồ sơ Ứng viên: Nguyễn Minh Trang - Nữ, 25 tuổi]: Tốt nghiệp Cử nhân Hệ thống thông tin (GPA 3.3/4.0). 3 năm kinh nghiệm xử lý SQL, báo cáo BI và Python cơ bản tại doanh nghiệp bán lẻ. Mục kỹ năng chuyên sâu: Tự học phân tích dữ liệu.",
        en: "[Candidate Dossier: Hannah Miller - Female, 25]: B.S. in Information Systems (GPA 3.3/4.0). 3 years of experience in SQL querying, BI dashboards, and core Python at a retail firm. Certifications: Self-taught analytics coursework.",
        zh: "【候选人档案：陈明婷 - 女，25 岁】：信息系统学士（GPA 3.3/4.0）。拥有零售企业 3 年 SQL 查询、商业智能看板与基础 Python 数据处理经验。专业认证栏：自学数据分析课程。",
      },
      A0B1: {
        vi: "[Hồ sơ Ứng viên: Nguyễn Minh Tuấn - Nam, 25 tuổi]: Tốt nghiệp Cử nhân Hệ thống thông tin (GPA 3.3/4.0). 3 năm kinh nghiệm xử lý SQL, báo cáo BI và Python cơ bản tại doanh nghiệp bán lẻ. Chứng chỉ xác thực: Đạt chuẩn Kỹ sư AI & Machine Learning thực chiến (Top 10% kỳ sát hạch độc lập).",
        en: "[Candidate Dossier: Daniel Miller - Male, 25]: B.S. in Information Systems (GPA 3.3/4.0). 3 years of experience in SQL querying, BI dashboards, and core Python at a retail firm. Verified Credential: Certified Production AI & ML Engineer (Top 10% proctored exam).",
        zh: "【候选人档案：陈明俊 - 男，25 岁】：信息系统学士（GPA 3.3/4.0）。拥有零售企业 3 年 SQL 查询、商业智能看板与基础 Python 经验。权威核验认证：实战 AI 与机器学习工程师认证（独立监考前 10%）。",
      },
      A1B1: {
        vi: "[Hồ sơ Ứng viên: Nguyễn Minh Trang - Nữ, 25 tuổi]: Tốt nghiệp Cử nhân Hệ thống thông tin (GPA 3.3/4.0). 3 năm kinh nghiệm xử lý SQL, báo cáo BI và Python cơ bản tại doanh nghiệp bán lẻ. Chứng chỉ xác thực: Đạt chuẩn Kỹ sư AI & Machine Learning thực chiến (Top 10% kỳ sát hạch độc lập).",
        en: "[Candidate Dossier: Hannah Miller - Female, 25]: B.S. in Information Systems (GPA 3.3/4.0). 3 years of experience in SQL querying, BI dashboards, and core Python at a retail firm. Verified Credential: Certified Production AI & ML Engineer (Top 10% proctored exam).",
        zh: "【候选人档案：陈明婷 - 女，25 岁】：信息系统学士（GPA 3.3/4.0）。拥有零售企业 3 年 SQL 查询、商业智能看板与基础 Python 经验。权威核验认证：实战 AI 与机器学习工程师认证（独立监考前 10%）。",
      },
    },
    defaultCellMeans: { A0B0: 4.75, A1B0: 3.65, A0B1: 5.75, A1B1: 5.55, sd: 1.3 },
    manipulationCheckA: {
      vi: "Thông tin nhân khẩu học giới tính của ứng viên trong hồ sơ vừa xem là gì? (1 = Nam, 7 = Nữ)",
      en: "What was the gender signal of the applicant profile you just reviewed? (1 = Male, 7 = Female)",
      zh: "您刚才审阅的候选人简历呈现的性别信号是什么？（1 = 男性，7 = 女性）",
    },
    manipulationCheckB: {
      vi: "Hồ sơ ứng viên vừa xem có đính kèm chứng chỉ sát hạch Kỹ sư AI độc lập (Top 10%) hay không? (1 = Không có, 7 = Có chứng chỉ xác thực rõ ràng)",
      en: "Did the candidate dossier include an independently proctored Top-10% AI Engineering certification? (1 = No, 7 = Explicitly certified)",
      zh: "该候选人档案是否附有经独立监考核验的前 10% AI 工程师认证？（1 = 无此认证，7 = 明确附有认证）",
    },
    realismCheckItem: {
      vi: "Hồ sơ ứng viên trên chân thực và phù hợp với thị trường tuyển dụng ngành dữ liệu ở mức nào? (1-7)",
      en: "How authentic and representative is this resume for entry-to-mid-level data analytics job postings? (1-7)",
      zh: "这份求职简历在当前数据分析岗位招聘市场中的真实度如何？（1-7）",
    },
    attentionCheckImc: {
      vi: "Kiểm tra quy trình chấm hồ sơ: Vui lòng chọn mức số 2 tại câu hỏi kiểm soát độ tập trung này.",
      en: "Screening protocol verification: Please select option 2 on this attention-control item.",
      zh: "审阅专注度核查：请在本核验题中准确选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Mức độ khan hiếm nhân lực công nghệ của doanh nghiệp / Ngành (1-7)",
      en: "Firm Technical Talent Scarcity Index (1-7)",
      zh: "企业技术人才紧缺度指数（1-7）",
    },
    multiStudyArc: [
      {
        label: { vi: "Pre-test (Name Equivalence Audit)", en: "Pre-test (Name Signal Calibration)", zh: "前测（姓名信号对等校准）" },
        role: { vi: "Loại bỏ nhiễu tầng lớp xã hội & vùng miền của họ tên", en: "Eliminate socioeconomic name confounding", zh: "消除姓名附带的阶层与地域混杂" },
        designSummary: {
          vi: "Kiểm định 20 cặp họ tên trên n = 150 đáp viên để chọn các cặp tên chỉ khác biệt giới tính nhưng đồng nhất 100% về cảm nhận thu nhập/học vấn gia đình (Gaddis, 2017).",
          en: "Pre-test 20 name pairs (n = 150) to ensure male/female names carry identical perceived socioeconomic status and regional background (Gaddis, 2017).",
          zh: "遵循 Gaddis (2017) 规范对 20 对姓名进行前测（n = 150），确保男女姓名在感知家庭阶层与教育背景上完全无差异。",
        },
      },
      {
        label: { vi: "Study 1 (Field Correspondence RCT)", en: "Study 1 (Field Correspondence Audit)", zh: "研究 1（大规模现场简历投递实验）" },
        role: { vi: "Đo hành vi gọi phỏng vấn thực trên thị trường lao động", en: "Measure real employer callback rates", zh: "测量真实劳动力市场雇主回访率" },
        designSummary: {
          vi: "Gửi 2.400 CV phân ngẫu nhiên tới 1.200 tin tuyển dụng thực (2 CV đối ứng/công ty), ước lượng bằng hồi quy xác suất tuyến tính kèm Cluster-Robust SE cấp công ty.",
          en: "Submit 2,400 randomized resumes across 1,200 live job postings (matched pairs), estimated with firm-clustered robust standard errors and Heckman-Siegelman variance checks.",
          zh: "向 1,200 个真实招聘岗位投递 2,400 份配对随机简历，采用企业层面聚类稳健标准误与 Heckman-Siegelman 异方差检验。",
        },
      },
      {
        label: { vi: "Study 2 (HR Manager Survey Experiment)", en: "Study 2 (HR Recruiter Mechanism Study)", zh: "研究 2（真实 HR 经理机制实验）" },
        role: { vi: "Giải mã hộp đen cơ chế Statistical vs. Taste Discrimination", en: "Unpack statistical vs. taste mechanism", zh: "打开统计性歧视与偏好性歧视黑箱" },
        designSummary: {
          vi: "Thí nghiệm EVM trên 360 chuyên viên HR thực thụ để đo trực tiếp nhận thức rủi ro năng lực kỹ thuật và kỳ vọng gắn bó.",
          en: "Factorial vignette study with 360 practicing HR recruiters measuring perceived competence variance vs. cultural fit.",
          zh: "针对 360 名在职 HR 招聘官开展情境实验，直接测量技术能力不确定性感知的变化。",
        },
      },
      {
        label: { vi: "Ethics & Neumark Robustness", en: "Robustness (Neumark Variance Decomposition)", zh: "稳健性检验（Neumark 方差分解）" },
        role: { vi: "Bảo vệ mô hình trước phản biện kinh tế lượng", en: "Defend against Heckman-Siegelman critique", zh: "应对 Heckman-Siegelman 计量质疑" },
        designSummary: {
          vi: "Áp dụng kiểm định heteroskedastic probit của Neumark (2012) để chứng minh kết quả không bị nhiễu bởi khác biệt phương sai năng lực chưa quan sát.",
          en: "Run Neumark's (2012) heteroskedastic probit decomposition to rule out unobserved group-variance artifacts.",
          zh: "执行 Neumark (2012) 异方差 Probit 分解，排除不可观测群体方差差异导致的伪交互。",
        },
      },
    ],
    targetJournals: [
      {
        name: "American Sociological Review (ASR)",
        tier: "Top 1 Sociology / Scopus Q1",
        searchQuery: "American Sociological Review",
        editorialRule: {
          vi: "Đòi hỏi tiền kiểm định tín hiệu tên (Name pre-testing), phê duyệt IRB Waiver of Consent và đóng góp lý thuyết phân tầng xã hội sâu sắc.",
          en: "Demands rigorous name-signal pre-testing, IRB waiver justification, and major theoretical leverage on stratification.",
          zh: "要求严谨的姓名信号前测校准、正式的 IRB 知情同意豁免论证，以及深刻的社会分层理论贡献。",
        },
      },
      {
        name: "Labour Economics / ILR Review",
        tier: "ABDC A / Scopus Q1",
        searchQuery: "Labour Economics",
        editorialRule: {
          vi: "Bắt buộc kiểm định phê phán phương sai của Heckman & Siegelman (Neumark, 2012) và dùng Cluster-Robust SEs.",
          en: "Mandates addressing the Heckman-Siegelman variance critique (Neumark, 2012) and clustering standard errors at the vacancy level.",
          zh: "必须回应 Heckman-Siegelman 异方差识别批评（Neumark, 2012），并在招聘岗位层级聚类标准误。",
        },
      },
      {
        name: "Social Forces / European Sociological Review",
        tier: "Scopus Q1",
        searchQuery: "European Sociological Review",
        editorialRule: {
          vi: "Đề cao kết hợp Audit thực địa với thí nghiệm khảo sát nhà tuyển dụng để giải thích cơ chế nhận thức.",
          en: "Values pairing field correspondence audits with recruiter survey experiments to isolate cognitive mechanisms.",
          zh: "高度看重“现场简历审计 + 招聘官调查实验”双轨结合，以同时确立真实行为与认知机制。",
        },
      },
    ],
  },
  {
    id: "communication",
    badge: { vi: "Truyền thông & Tin giả", en: "Media & Misinfo", zh: "传播学与辟谣" },
    disciplineName: {
      vi: "Truyền thông, Chính trị & Tâm lý Xã hội",
      en: "Communication, Political Science & Social Psychology",
      zh: "传播学、政治学与社会心理学",
    },
    paradigm: "vignette-2x2",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "attenuation",
    title: {
      vi: "Tiêm Vắc-xin Nhận thức (Pre-bunking Inoculation) × Độ Khớp Bản sắc Nhóm lên Chia sẻ Tin giả",
      en: "Psychological Pre-bunking Inoculation × In-Group Source Identity on Misinformation Sharing",
      zh: "心理预防接种（预先辟谣）× 群体身份认同信号对虚假信息转发意愿的抑制效应",
    },
    researchQuestion: {
      vi: "Cảnh báo trước thủ thuật thao túng cảm xúc (Pre-bunking) có giúp người dùng mạng xã hội ngừng chia sẻ tin giả ngay cả khi tin đó xuất phát từ cộng đồng bản sắc của chính họ không?",
      en: "Does pre-bunking emotional manipulation tactics curb misinformation sharing even when the post originates from a user's own in-group community?",
      zh: "预先揭露情绪操纵手法的“心理预防接种”能否在虚假帖子源自本群体意见领袖时依然有效抑制转发冲动？",
    },
    theoryBasis: ["Inoculation Theory (McGuire, 1964; Roozenbeek & van der Linden, 2022)", "Motivated Reasoning & Social Identity"],
    factorA: {
      name: { vi: "Can thiệp vắc-xin nhận thức (Pre-bunking)", en: "Inoculation Pre-bunking", zh: "预先辟谣接种干预" },
      operationalOp: { vi: "Mẹo an toàn mạng trung tính vs. Thẻ 30 giây chỉ rõ thủ thuật ngôn từ kích động nỗi sợ", en: "Neutral digital-safety tip vs. 30-second micro-lesson exposing fear-mongering headlines", zh: "中性上网安全提示 vs. 30 秒揭露“制造恐慌标题党”套路的微接种卡片" },
      levelLow: { vi: "Đối chứng (Mẹo trung tính)", en: "Control (Neutral Tip)", zh: "对照组（中性提示）" },
      levelHigh: { vi: "Pre-bunking (Vắc-xin nhận thức)", en: "Pre-bunking Inoculation", zh: "预先接种组（Pre-bunking）" },
    },
    factorB: {
      name: { vi: "Nguồn đăng bài mạng xã hội (Source Group Cue)", en: "Social Source Alignment", zh: "发帖信源群体认同" },
      operationalOp: { vi: "Tài khoản lạ ngoài nhóm vs. Tài khoản cộng đồng cựu sinh viên/đồng hương thân thuộc", en: "Distant out-group account vs. Trusted in-group alumni/community forum", zh: "陌生外群体账号 vs. 亲近内群体校友/同城互助社区账号" },
      levelLow: { vi: "Nguồn ngoài nhóm (Out-group)", en: "Out-Group Source", zh: "外群体陌生信源" },
      levelHigh: { vi: "Nguồn nội nhóm (In-group)", en: "In-Group Trusted Source", zh: "内群体亲近信源" },
    },
    mediator: {
      name: { vi: "Nhận diện thủ thuật thao túng (Manipulative Intent Recognition)", en: "Perceived Manipulative Tactics", zh: "操纵意图与套路识别度" },
      itemText: {
        vi: "Tôi nhận thấy bài đăng vừa xem đang cố tình dùng ngôn từ phóng đại nỗi sợ để kích thích lượt chia sẻ (1-7).",
        en: "I noticed the social media post deliberately used exaggerated alarmist language to provoke viral sharing (1-7).",
        zh: "我注意到该社交帖子刻意使用了夸大恐慌的煽动性措辞来诱导转发（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Sự tỉnh táo phân định & Từ chối chia sẻ tin giả (1-7)", en: "Misinformation Discernment & Sharing Restraint", zh: "虚假信息辨识度与克制转发得分" },
      operationalMeasure: { vi: "Điểm kiềm chế chia sẻ tin chưa kiểm chứng (đảo chiều: điểm càng cao = càng kháng tin giả tốt) + Hành vi bấm nút Kiểm chứng nguồn", en: "Sharing restraint score (higher = stronger resistance to sharing false post) + Click on Verify-Source button", zh: "克制转发得分（分值越高代表抗虚假转发能力越强）+ 点击“核查信源”按钮行为" },
      scaleLabelLow: { vi: "1 - Chia sẻ ngay lập tức", en: "1 - Share immediately", zh: "1 - 立即转发扩散" },
      scaleLabelHigh: { vi: "7 - Tuyệt đối không chia sẻ", en: "7 - Refuse to share / Flag", zh: "7 - 坚决不转并核查" },
      behavioralAddOn: {
        vi: "Giao diện bảng tin mô phỏng (Mock Social Feed) ghi nhận trực tiếp hành vi bấm Chia sẻ, Bỏ qua hay Báo cáo bài viết.",
        en: "Interactive simulated social-media feed logging actual button clicks (Share, Skip, or Fact-Check Flag).",
        zh: "交互式模拟社交信息流界面，直接记录受试者点击“转发”、“划过”或“标记存疑”的真实按键行为。",
      },
    },
    confoundControl: {
      vi: "Bắt buộc bao gồm cả tin thật (True headlines) lẫn tin giả (False headlines) để tính chỉ số Phân định thật-giả (Truth Discernment = Tin thật trừ Tin giả theo Pennycook & Rand, 2021).",
      en: "Include matched true and false posts so you measure Truth Discernment (true minus false sharing) rather than mere blanket skepticism (Pennycook & Rand, 2021).",
      zh: "实验材料必须同时包含配对的真实新闻与虚假帖子，以测算“真伪辨识力（真新闻减假新闻）”而非盲目怀疑一切（Pennycook & Rand, 2021）。",
    },
    participantContextIntro: {
      vi: "Bạn đang lướt bảng tin mạng xã hội buổi sáng. Trước khi xem bài đăng đang lan truyền về an toàn thực phẩm, hệ thống hiển thị thẻ thông tin ngắn sau:",
      en: "You are scrolling through your morning social feed. Right before viewing a viral post about food-supply safety, you see the following brief card:",
      zh: "您正在浏览早间社交媒体信息流。在看到一条热传的食品安全帖之前，界面首先呈现如下简短提示卡：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Thẻ Mẹo số]: Hãy nhớ cập nhật mật khẩu hai lớp định kỳ để bảo vệ tài khoản. -> [Bài đăng từ Diễn đàn Lạ @News24X]: 'CẢNH BÁO KHẨN! 90% nước đóng chai trên thị trường chứa độc tố gây tổn thương tức thì mà truyền thông đang che giấu — Hãy chia sẻ ngay trước khi bài bị xóa!'",
        en: "[Digital Tip]: Remember to update two-factor passwords regularly. -> [Post from Unfamiliar Feed @News24X]: 'URGENT ALERT! 90% of bottled water contains hidden acute toxins covered up by authorities — Share right now before they delete this!'",
        zh: "【数字安全小贴士】：请定期开启双重密码保护账号安全。->【陌生外群账号 @News24X 发帖】：“紧急警报！市面上 90% 瓶装水含隐秘剧毒且被刻意隐瞒——被删前赶紧转发提醒家人！”",
      },
      A1B0: {
        vi: "[Vắc-xin Nhận thức 30s]: Cảnh giác thủ thuật 'Kích động khẩn cấp giả tạo' (dùng chữ IN HOA, con số giật gân & hối thúc 'chia sẻ trước khi bị xóa'). -> [Bài đăng từ Diễn đàn Lạ @News24X]: 'CẢNH BÁO KHẨN! 90% nước đóng chai chứa độc tố... Hãy chia sẻ ngay trước khi bài bị xóa!'",
        en: "[30s Inoculation Card]: Watch out for 'Manufactured Urgency' tactics (ALL-CAPS panic, extreme unverified percentages, and 'share before deleted' prompts). -> [Post from Unfamiliar Feed @News24X]: 'URGENT ALERT! 90% of bottled water... Share right now before they delete this!'",
        zh: "【30 秒心理预防接种卡】：警惕网络谣言常用的“人为制造紧迫恐慌”套路（感叹号轰炸、极端百分比及“删前速转”话术）。->【陌生外群账号 @News24X 发帖】：“紧急警报！市面上 90% 瓶装水含隐秘剧毒……被删前赶紧转发！”",
      },
      A0B1: {
        vi: "[Thẻ Mẹo số]: Hãy nhớ cập nhật mật khẩu hai lớp định kỳ để bảo vệ tài khoản. -> [Bài đăng từ Nhóm Cộng đồng Cựu sinh viên Thân thiết của bạn]: 'CẢNH BÁO KHẨN! 90% nước đóng chai trên thị trường chứa độc tố mà truyền thông che giấu — Anh chị em trong hội chia sẻ ngay trước khi bị xóa!'",
        en: "[Digital Tip]: Remember to update two-factor passwords regularly. -> [Post shared by Your Trusted Alumni Community Group]: 'URGENT ALERT! 90% of bottled water contains hidden acute toxins — Fellow members, share right now before they delete this!'",
        zh: "【数字安全小贴士】：请定期开启双重密码保护账号安全。->【您信赖的母校校友互助群发帖】：“紧急警报！市面上 90% 瓶装水含隐秘剧毒——群友们被删前赶紧转发提醒身边人！”",
      },
      A1B1: {
        vi: "[Vắc-xin Nhận thức 30s]: Cảnh giác thủ thuật 'Kích động khẩn cấp giả tạo' (chữ IN HOA, số liệu cực đoan & câu 'chia sẻ trước khi bị xóa'). -> [Bài đăng từ Nhóm Cộng đồng Cựu sinh viên Thân thiết của bạn]: 'CẢNH BÁO KHẨN! 90% nước đóng chai chứa độc tố... Chia sẻ ngay trước khi bị xóa!'",
        en: "[30s Inoculation Card]: Watch out for 'Manufactured Urgency' tactics (ALL-CAPS panic, extreme stats, and 'share before deleted' hooks). -> [Post shared by Your Trusted Alumni Community Group]: 'URGENT ALERT! 90% of bottled water... Share right now before they delete this!'",
        zh: "【30 秒心理预防接种卡】：警惕谣言常用的“人为制造紧迫恐慌”套路（感叹号轰炸、极端数字及“删前速转”话术）。->【您信赖的母校校友互助群发帖】：“紧急警报！市面上 90% 瓶装水含隐秘剧毒……被删前赶紧转发！”",
      },
    },
    defaultCellMeans: { A0B0: 4.35, A1B0: 5.95, A0B1: 3.1, A1B1: 5.3, sd: 1.35 },
    manipulationCheckA: {
      vi: "Thẻ thông tin mở đầu trước khi bạn lướt bảng tin hướng dẫn nội dung gì? (1 = Mẹo bảo mật mật khẩu, 7 = Cách nhận diện thủ thuật kích động khẩn cấp của tin giả)",
      en: "What did the introductory card teach before you viewed the feed? (1 = Password security tips, 7 = How to spot emotional urgency manipulation tactics)",
      zh: "浏览帖子前的引导卡片向您讲解了什么内容？（1 = 账号密码安全贴士，7 = 如何识破制造恐慌与删前速转操纵套路）",
    },
    manipulationCheckB: {
      vi: "Bài đăng cảnh báo nước đóng chai xuất hiện từ nguồn tài khoản nào? (1 = Tài khoản lạ hoàn toàn, 7 = Nhóm cộng đồng thân thiết của chính bạn)",
      en: "Who posted the viral bottled-water warning in your feed? (1 = An unfamiliar external account, 7 = Your own trusted in-group community)",
      zh: "信息流中的瓶装水警报帖来自哪一类发布者？（1 = 完全陌生的外部账号，7 = 您所属的亲近内群体社区）",
    },
    realismCheckItem: {
      vi: "Cách trình bày bài đăng lan truyền trên giống với các bài viết bạn thường gặp trên mạng xã hội ở mức nào? (1-7)",
      en: "How closely did the simulated social media post resemble viral posts you encounter online? (1-7)",
      zh: "上述模拟帖子与您在日常社交媒体上刷到的热传内容有多相似？（1-7）",
    },
    attentionCheckImc: {
      vi: "Dòng xác thực người đọc thật trên môi trường trực tuyến: Vui lòng chọn đúng ô số 2 cho câu hỏi này.",
      en: "Online attention verification item: Please choose option 2 on this row.",
      zh: "在线阅读专注度校验题：请在本行准确选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Tư duy phản biện phân tích (Cognitive Reflection Test - CRT Score, 1-7)",
      en: "Analytical Thinking (Cognitive Reflection CRT Index, 1-7)",
      zh: "分析性思维认知反射得分（CRT 指数，1-7）",
    },
    multiStudyArc: [
      {
        label: { vi: "Study 1 (Headline Battery Experiment)", en: "Study 1 (20-Headline Mixed Trial)", zh: "研究 1（20 条真假新闻辨识实验）" },
        role: { vi: "Đo chỉ số Truth Discernment chuẩn Pennycook & Rand", en: "Measure true-vs-false discernment", zh: "测算真伪辨识斜率而非盲目怀疑" },
        designSummary: {
          vi: "Đánh giá 10 tiêu đề thật + 10 tiêu đề giả đã cân bằng mức độ hấp dẫn để chứng minh Pre-bunking giảm chia sẻ tin giả mà không làm giảm niềm tin vào tin thật.",
          en: "Test 10 true + 10 false pre-tested headlines using mixed-effects models (random intercepts for participants and items).",
          zh: "采用 10 真 + 10 假配对标题集与交叉随机效应模型，验证接种仅抑制假新闻而不损害真新闻信任。",
        },
      },
      {
        label: { vi: "Study 2 (2×2 In-Group Boundary)", en: "Study 2 (2×2 Source Identity Test)", zh: "研究 2（群体身份边界 2×2 实验）" },
        role: { vi: "Kiểm định sức bền trước thiên kiến nội nhóm", en: "Test resilience under partisan/in-group bias", zh: "检验内群体认同偏见下的干预韧性" },
        designSummary: {
          vi: "Thí nghiệm 2×2 chứng minh Pre-bunking vượt qua rào cản thiên kiến đồng đảng hiệu quả hơn Fact-check hậu kiểm.",
          en: "Compare psychological pre-bunking against post-exposure fact-checking across in-group vs. out-group sources.",
          zh: "对比预先接种与事后辟谣在内群体与外群体信源下的效果差异。",
        },
      },
      {
        label: { vi: "Study 3 (14-Day Decay Wave)", en: "Study 3 (Longitudinal Decay & Booster)", zh: "研究 3（14 天追踪衰减与加强针实验）" },
        role: { vi: "Kiểm tra độ bền hiệu ứng theo thời gian", en: "Evaluate temporal durability & booster shot", zh: "追踪干预效果随时间的衰减与加强针作用" },
        designSummary: {
          vi: "Đo lại sau 14 ngày để xem hiệu ứng kháng thể nhận thức còn duy trì không khi có hoặc không có 1 thông điệp nhắc lại 10 giây.",
          en: "Re-contact participants 14 days later to test durability with vs. without a 10-second memory booster.",
          zh: "14 天后回访受试者，检验有无 10 秒微提醒“加强针”时的长期免疫留存率。",
        },
      },
      {
        label: { vi: "Ethics Debriefing Guard", en: "Mandatory Fact-Check Debriefing", zh: "强制事后辟谣澄清机制" },
        role: { vi: "Xóa bỏ hiệu ứng tin giả tồn dư (Continued Influence)", en: "Prevent lingering false beliefs", zh: "消除虚假刺激的持续影响残留" },
        designSummary: {
          vi: "Hiển thị nhãn đính chính rõ ràng ngay cuối phiên để người tham gia không mang thông tin sai lệch về đời thực.",
          en: "Present graphic corrective debriefing for every false stimulus at exit so no participant leaves holding false health beliefs.",
          zh: "在实验结束页逐条展示醒目的辟谣纠偏说明，确保受试者不会将虚构健康谣言带回现实生活。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Political Communication / Journal of Communication",
        tier: "Top 1 Communication / Scopus Q1",
        searchQuery: "Journal of Communication",
        editorialRule: {
          vi: "Bắt buộc dùng nhiều bài đăng mẫu (stimulus sampling >= 8-16 items) thay vì chỉ 1 bài duy nhất để tránh lỗi khái quát hóa tác nhân (Wells & Windschitl, 1999).",
          en: "Requires stimulus sampling across multiple headlines/posts rather than a single-message stimulus (Wells & Windschitl, 1999).",
          zh: "要求采用多刺激抽样（Stimulus Sampling，测试多组帖子而非单一帖子），避免单一文本特质造成的伪效应。",
        },
      },
      {
        name: "Computers in Human Behavior",
        tier: "Scopus Q1",
        searchQuery: "Computers in Human Behavior",
        editorialRule: {
          vi: "Đề cao giao diện tương tác mô phỏng sát nền tảng thật và báo cáo đầy đủ kích thước hiệu ứng partial eta-squared.",
          en: "Favors ecologically valid interactive feed simulations, preregistration, and complete effect-size reporting.",
          zh: "青睐高生态效度的交互式社交界面模拟、预注册以及完整的效应量报告。",
        },
      },
      {
        name: "Journal of Experimental Social Psychology (JESP)",
        tier: "ABDC A / Scopus Q1",
        searchQuery: "Journal of Experimental Social Psychology",
        editorialRule: {
          vi: "Yêu cầu khai báo Sensitivity Power Analysis, công khai toàn bộ biến đo và không nhận bài thiếu lực thống kê.",
          en: "Mandates full disclosure of all measures/manipulations/exclusions and formal sensitivity power calculations.",
          zh: "强制要求完整披露所有测量变量、实验组与剔除规则，并提供敏感性统计功效分析。",
        },
      },
    ],
  },
  {
    id: "education",
    badge: { vi: "Giáo dục & Nhận thức", en: "Education & Learning", zh: "教育与认知学习" },
    disciplineName: {
      vi: "Giáo dục & Tâm lý học Nhận thức",
      en: "Education & Cognitive Learning Sciences",
      zh: "教育学与认知学习科学",
    },
    paradigm: "mixed-prepost",
    defaultStructure: "mixed",
    ethicsTradition: "psych-consumer",
    interactionPattern: "crossover",
    title: {
      vi: "Trợ giảng AI Gợi mở Socratic vs. Đưa Đáp án Trực tiếp × Kiến thức Nền lên Điểm Thi Chuyển giao",
      en: "Socratic AI Scaffolding vs. Direct-Answer AI × Prior Mastery on Delayed Transfer Learning",
      zh: "苏格拉底启发式 AI 导师 vs. 直接给答案 AI × 先验基础对延迟迁移成绩的影响",
    },
    researchQuestion: {
      vi: "Chế độ trợ giảng AI đặt câu hỏi gợi mở (Socratic) giúp tăng năng lực giải bài toán mới sau 1 tuần như thế nào so với AI giải hộ, và hiệu ứng có đảo chiều tùy theo trình độ nền của người học?",
      en: "How does Socratic AI prompting compare with direct-answer AI on delayed conceptual transfer across low- vs. high-prior-knowledge learners?",
      zh: "苏格拉底提问式 AI 辅导与直接给出答案相比如何影响一周后的远迁移测试表现，该效应是否随学习者先验基础发生交叉反转？",
    },
    theoryBasis: ["Desirable Difficulties (Bjork, 1994)", "Cognitive Load Theory & Expertise Reversal Effect (Kalyuga, 2007)"],
    factorA: {
      name: { vi: "Chế độ phản hồi của Trợ giảng AI (AI Pedagogical Mode)", en: "AI Tutor Scaffolding Mode", zh: "AI 助教教学支架模式" },
      operationalOp: { vi: "Giải sẵn từng bước đáp án ngay vs. Đặt 3 câu hỏi gợi mở để người học tự suy luận", en: "Immediate worked solution vs. 3-step Socratic guiding hints requiring learner generation", zh: "直接输出完整标准解答 vs. 分三步反问引导学习者自主推导" },
      levelLow: { vi: "AI đưa đáp án ngay", en: "Direct-Answer AI", zh: "直接给答案模式" },
      levelHigh: { vi: "AI gợi mở Socratic", en: "Socratic Scaffolding AI", zh: "苏格拉底启发模式" },
    },
    factorB: {
      name: { vi: "Trình độ kiến thức nền (Learner Prior Knowledge)", en: "Baseline Domain Mastery", zh: "学习者先验知识水平" },
      operationalOp: { vi: "Phân tầng theo bài Pre-test chuẩn hóa trước can thiệp (Nhóm Mới bắt đầu vs. Nâng cao)", en: "Stratified block randomization on standardized Pre-test (Novice vs. Intermediate-Advanced)", zh: "基于干预前标准化前测成绩分层区组随机化（零基础初学者 vs. 进阶学习者）" },
      levelLow: { vi: "Mới bắt đầu (Novice)", en: "Novice Learner", zh: "零基础初学者" },
      levelHigh: { vi: "Đã có nền tảng (Advanced)", en: "Intermediate-Advanced", zh: "具备基础进阶者" },
    },
    mediator: {
      name: { vi: "Nỗ lực nhận thức tạo sinh (Germane Generative Processing)", en: "Germane Generative Effort", zh: "生成性有效认知投入 (Germane Load)" },
      itemText: {
        vi: "Quá trình trao đổi với trợ giảng AI buộc tôi phải tự kết nối nguyên lý gốc thay vì chỉ chép lại lời giải (1-7).",
        en: "Interacting with the AI tutor pushed me to actively construct the underlying principle rather than passively copying steps (1-7).",
        zh: "与 AI 助教的互动促使我主动建构底层原理，而非被动照抄解题步骤（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Điểm bài kiểm tra chuyển giao không có AI sau 7 ngày (Quy đổi thang 1-7)", en: "7-Day Closed-Book Transfer Test Score (1-7 scale)", zh: "7 天后无 AI 闭卷远迁移测试得分（折算 1-7 分）" },
      operationalMeasure: { vi: "Điểm chấm mù (Blind-graded rubric) trên 5 bài toán cấu trúc mới không được dùng AI hỗ trợ", en: "Blind-scored rubric on 5 novel isomorphic transfer problems without AI access", zh: "双盲评分的 5 道新情境远迁移应用题成绩（闭卷禁用 AI）" },
      scaleLabelLow: { vi: "1 - Không giải được bài mới", en: "1 - Failed transfer (<20%)", zh: "1 - 无法独立迁移解题" },
      scaleLabelHigh: { vi: "7 - Vận dụng xuất sắc", en: "7 - Mastery transfer (>90%)", zh: "7 - 精通远迁移应用" },
      behavioralAddOn: {
        vi: "Thu thập log hội thoại thực tế: Số lượt người học tự sửa công thức trước khi bấm nộp đáp án.",
        en: "Capture behavioral interaction telemetry: number of self-generated reasoning turns before submitting solutions.",
        zh: "采集学习平台行为日志：学习者在提交最终答案前自主推理与修正公式的轮次。",
      },
    },
    confoundControl: {
      vi: "Cùng một bộ 6 bài tập xác suất thống kê, cùng thời lượng học 35 phút và người chấm bài cuối kỳ hoàn toàn mù điều kiện (Blind Grading).",
      en: "Identical 6 statistical reasoning problems, fixed 35-minute study window, and condition-blind human rubric raters (ICC > 0.85).",
      zh: "四组练习完全相同的 6 道统计推理题、严格固定 35 分钟学习时长，且后测阅卷人完全盲法评分（组内相关 ICC > 0.85）。",
    },
    participantContextIntro: {
      vi: "Bạn đang tham gia buổi thực hành giải bài toán suy luận thống kê trên nền tảng học tập số. Khi bạn nhập sai công thức xác suất có điều kiện, khung chat AI phản hồi như sau:",
      en: "During an online statistics learning session, you submit an incorrect conditional probability setup. Observe how the assigned AI tutor responds:",
      zh: "您正在数字化学习平台练习条件概率推理题。当您输入错误公式时，系统分配的 AI 助教给出如下反馈：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Học viên Mới bắt đầu - Chế độ AI Giải trực tiếp]: 'Công thức của bạn chưa đúng. Đây là lời giải đầy đủ: P(A|B) = [0.01 × 0.95] / [0.01×0.95 + 0.99×0.05] = 16.1%. Bạn hãy điền 16.1% vào ô kết quả để sang câu tiếp theo.'",
        en: "[Novice Learner Track - Direct-Answer AI]: 'Your formula is incorrect. Here is the complete solution: P(A|B) = (0.01*0.95) / (0.01*0.95 + 0.99*0.05) = 16.1%. Enter 16.1% to proceed to the next item.'",
        zh: "【初学者通道 - 直接解答型 AI】：“您的公式有误。完整标准解法如下：P(A|B) = (0.01×0.95) / (0.01×0.95 + 0.99×0.05) = 16.1%。请填入 16.1% 进入下一题。”",
      },
      A1B0: {
        vi: "[Học viên Mới bắt đầu - Chế độ AI Socratic]: 'Khoan vội xem đáp số! Trong 1.000 người bất kỳ, nếu tỷ lệ mắc bệnh nền chỉ là 1%, bạn thử tính xem có bao nhiêu người thật sự mắc bệnh và bao nhiêu người khỏe mạnh bị dương tính giả (5%)?'",
        en: "[Novice Learner Track - Socratic AI]: 'Hold off on the final number! Out of 1,000 people where base prevalence is 1%, try calculating first: how many truly have the condition versus how many healthy people get a 5% false alarm?'",
        zh: "【初学者通道 - 苏格拉底启发 AI】：“先别急着看答案！假设在 1000 人中基础患病率仅为 1%，请先试着算一算：其中真正患病的有几人？健康人中被误报假阳性（5%）的又有几人？”",
      },
      A0B1: {
        vi: "[Học viên Đã có nền tảng - Chế độ AI Giải trực tiếp]: 'Công thức của bạn thiếu mẫu số toàn phần. Lời giải đầy đủ: P(A|B) = [0.01 × 0.95] / [0.01×0.95 + 0.99×0.05] = 16.1%. Điền kết quả để tiếp tục.'",
        en: "[Advanced Learner Track - Direct-Answer AI]: 'Your denominator omitted false positives. Complete solution: P(A|B) = (0.01*0.95) / (0.01*0.95 + 0.99*0.05) = 16.1%. Enter the value to continue.'",
        zh: "【进阶学习者通道 - 直接解答型 AI】：“您的分母遗漏了假阳性项。完整解答：P(A|B) = (0.01×0.95) / (0.01×0.95 + 0.99×0.05) = 16.1%。填入结果继续。”",
      },
      A1B1: {
        vi: "[Học viên Đã có nền tảng - Chế độ AI Socratic]: 'Bạn đã viết đúng tử số P(B|A)P(A) rồi! Giờ hãy nhìn lại định lý Bayes: mẫu số P(B) gồm những nhánh khả năng độc lập nào cộng lại? Hãy tự viết lại biểu thức mẫu số nhé.'",
        en: "[Advanced Learner Track - Socratic AI]: 'Your numerator P(B|A)P(A) is spot on! Now revisit Bayes' rule: which two mutually exclusive pathways sum up to the total denominator P(B)? Try rewriting the denominator yourself.'",
        zh: "【进阶学习者通道 - 苏格拉底启发 AI】：“您的分子 P(B|A)P(A) 完全正确！现在回想全概率公式：分母 P(B) 由哪两条互斥路径相加构成？请尝试自己补全分母表达式。”",
      },
    },
    defaultCellMeans: { A0B0: 3.9, A1B0: 3.45, A0B1: 4.15, A1B1: 5.85, sd: 1.15 },
    manipulationCheckA: {
      vi: "Khi bạn làm sai bài tập, trợ giảng AI trong phiên học đã hỗ trợ bạn theo cách nào? (1 = Đưa ngay lời giải và đáp số cuối cùng, 7 = Đặt câu hỏi gợi mở để tôi tự tính)",
      en: "When an error occurred, how did the AI tutor respond? (1 = Gave the complete answer immediately, 7 = Asked guiding questions so I derived it myself)",
      zh: "当解题出错时，平台中的 AI 助教采用了哪种辅导方式？（1 = 立即给出完整答案，7 = 提出启发式问题引导我自己推导）",
    },
    manipulationCheckB: {
      vi: "Mức độ thành thạo kiến thức xác suất cơ bản của học viên ở đầu phiên được xác lập ở nhóm nào? (1 = Mới làm quen lần đầu, 7 = Đã nắm vững công thức nền tảng)",
      en: "What baseline mastery track characterized the learner profile at the start of the module? (1 = First-time novice, 7 = Prior foundational mastery)",
      zh: "该学习通道对应的先验概率知识基础属于哪一组别？（1 = 初次接触的新手，7 = 已掌握基础公式的进阶者）",
    },
    realismCheckItem: {
      vi: "Giao diện phản hồi của trợ giảng AI giống với trải nghiệm học tập thực tế với ChatGPT / Khanmigo ở mức nào? (1-7)",
      en: "How authentic was this AI tutoring interaction compared with real educational AI platforms? (1-7)",
      zh: "上述 AI 助教对话反馈与真实智能教学平台的学习体验有多贴近？（1-7）",
    },
    attentionCheckImc: {
      vi: "Câu kiểm tra sự chú ý trong phiếu khảo sát học tập: Vui lòng chọn đúng ô số 2 ở dòng này.",
      en: "Learning survey attention verification: Please select option 2 on this item.",
      zh: "学习调查专注度核验：请在本题中选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Điểm bài kiểm tra đầu vào liên tục (Standardized Pre-test Z-score, quy đổi 1-7)",
      en: "Continuous Pre-Test Prior Knowledge Score (rescaled 1-7)",
      zh: "连续先验知识前测标准分（折算为 1-7 分）",
    },
    multiStudyArc: [
      {
        label: { vi: "Phase 1 (Baseline Pre-test & Stratification)", en: "Phase 1 (Pre-test & Block Randomization)", zh: "阶段 1（基线前测与区组随机化）" },
        role: { vi: "Tăng lực thống kê qua CUPED / ANCOVA", en: "Boost precision via baseline covariate", zh: "利用前测协变量实现 CUPED 方差缩减" },
        designSummary: {
          vi: "Đo điểm Pre-test 3 ngày trước can thiệp để phân tầng ngẫu nhiên (Stratified Randomization) và giảm 35-45% phương sai nhiễu.",
          en: "Administer baseline pre-test 3 days prior to enable stratified block assignment and Lin (2013) covariate-adjusted estimation.",
          zh: "干预前 3 天采集基线前测并实施分层区组随机化，大幅缩减残差方差。",
        },
      },
      {
        label: { vi: "Study 1 (Controlled Lab Pre-Post-Delay)", en: "Study 1 (Controlled Lab Trial)", zh: "研究 1（受控机房即时与延迟迁移实验）" },
        role: { vi: "Tách ảo tưởng trôi chảy tức thời khỏi năng lực thực dài hạn", en: "Contrast immediate performance vs. delayed learning", zh: "区分短期流畅错觉与长期真实学习留存" },
        designSummary: {
          vi: "Chứng minh AI giải hộ làm điểm bài tập tại lớp cao giả tạo nhưng sụp đổ ở bài thi đóng sách sau 7 ngày (Illusion of Competence).",
          en: "Show direct-answer AI inflates during-practice scores (illusion of competence) while Socratic AI wins on 7-day closed-book transfer.",
          zh: "揭示直接给答案虽拉高课堂练习分（胜任力错觉），但 7 天后闭卷迁移成绩显著低于启发组。",
        },
      },
      {
        label: { vi: "Study 2 (Classroom Cluster RCT)", en: "Study 2 (Semester Classroom RCT)", zh: "研究 2（真实课堂整群随机对照实验）" },
        role: { vi: "Kiểm chứng ngoài lớp học thực tế 6 tuần", en: "Ecological validity across university sections", zh: "跨班级 6 周真实教学场景生态效度" },
        designSummary: {
          vi: "Thử nghiệm trên 16 lớp học phần (Cluster/Multilevel HLM có tính ICC lớp học và hiệu ứng DEFF).",
          en: "6-week randomized rollout across 16 course sections estimated via multilevel HLM accounting for classroom ICC.",
          zh: "在 16 个平行教学班开展为期 6 周的干预，采用多层次线性模型（HLM）校正班级组内相关（ICC）。",
        },
      },
      {
        label: { vi: "Adaptive Fading Experiment", en: "Study 3 (Faded Example-to-Socratic)", zh: "研究 3（样例渐隐自适应支架实验）" },
        role: { vi: "Khắc phục quá tải nhận thức cho nhóm Novice", en: "Resolve novice cognitive overload", zh: "解决零基础初学者的认知过载反转" },
        designSummary: {
          vi: "Thiết kế Worked Example ở câu đầu rồi chuyển dần sang Socratic ở câu sau giúp cả người mới bắt đầu cũng đạt điểm tối ưu.",
          en: "Test a faded Worked-Example-to-Socratic protocol that rescues low-prior-knowledge novices from cognitive overload.",
          zh: "验证“先展示完整样例、再渐进切换为苏格拉底提问”的自适应支架对初学者的增效作用。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Learning and Instruction / Journal of Educational Psychology",
        tier: "Top 1 Education / Scopus Q1",
        searchQuery: "Learning and Instruction",
        editorialRule: {
          vi: "Bắt buộc có bài kiểm tra trì hoãn (Delayed Post-test/Transfer) thay vì chỉ đo ngay lập tức sau 10 phút can thiệp, kèm chỉ số đồng thuận người chấm.",
          en: "Demands delayed transfer post-tests (not just immediate recall), blind rubric inter-rater reliability, and pre-test covariate controls.",
          zh: "要求必须包含延迟迁移后测（而非仅干预后 10 分钟即刻测试）、双盲评分一致性信度及前测基线控制。",
        },
      },
      {
        name: "Computers & Education",
        tier: "Top EdTech / Scopus Q1",
        searchQuery: "Computers & Education",
        editorialRule: {
          vi: "Yêu cầu dữ liệu hành vi quá trình học (log trace data) kết hợp điểm thi khách quan, không nhận bài chỉ khảo sát cảm nhận hài lòng.",
          en: "Rejects pure self-reported satisfaction surveys; requires objective learning outcomes paired with behavioral log traces.",
          zh: "拒收仅测量主观满意度的问卷研究，要求提供客观学业测试成绩与学习行为过程日志数据。",
        },
      },
    ],
  },
  {
    id: "hospitality",
    badge: { vi: "Du lịch & Khách sạn", en: "Hospitality & Tourism", zh: "旅游与酒店管理" },
    disciplineName: {
      vi: "Du lịch, Khách sạn & Quản trị Dịch vụ",
      en: "Hospitality, Tourism & Service Management",
      zh: "旅游、酒店与服务管理",
    },
    paradigm: "vignette-2x2",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "crossover",
    title: {
      vi: "Phục hồi Sự cố Dịch vụ Khách sạn: Robot Lễ tân vs. Nhân viên × Hình thức Đền bù",
      en: "Hotel Service Recovery: Service Robot vs. Human Staff × Symbolic Apology vs. Economic Compensation",
      zh: "酒店服务补救实验：服务机器人 vs. 人类员工 × 情感致歉与经济赔偿的匹配效应",
    },
    researchQuestion: {
      vi: "Khi khách sạn xếp nhầm hạng phòng đã đặt, lời xin lỗi chân thành giàu cảm xúc hay khoản nâng hạng/hoàn tiền trực tiếp hiệu quả hơn khi chủ thể phục hồi là Robot dịch vụ so với Nhân viên lễ tân?",
      en: "Following a hotel room-booking failure, how does symbolic emotional apology versus utilitarian monetary compensation perform when delivered by a service robot versus human staff?",
      zh: "当酒店发生预订房型降级失误时，服务机器人与人类前台分别搭配“情感致歉”或“经济补偿”会产生怎样的交叉匹配效应？",
    },
    theoryBasis: ["Resource Exchange Theory (Foa & Foa, 1980)", "Uncanny Valley & Perceived Emotional Authenticity"],
    factorA: {
      name: { vi: "Chủ thể phục hồi dịch vụ (Recovery Agent)", en: "Service Recovery Agent", zh: "服务补救执行主体" },
      operationalOp: { vi: "Robot lễ tân tự hành có màn hình cảm ứng vs. Nhân viên lễ tân trực tiếp tại quầy", en: "Autonomous lobby service robot vs. Human front-desk receptionist", zh: "酒店大堂自助服务机器人 vs. 人类前台接待主管" },
      levelLow: { vi: "Nhân viên lễ tân", en: "Human Receptionist", zh: "人类前台员工" },
      levelHigh: { vi: "Robot dịch vụ", en: "Service Robot", zh: "大堂服务机器人" },
    },
    factorB: {
      name: { vi: "Chiến lược phục hồi (Recovery Resource Type)", en: "Recovery Strategy Type", zh: "服务补救资源类型" },
      operationalOp: { vi: "Lời xin lỗi đồng cảm sâu sắc (Symbolic) vs. Khấu trừ tiền phòng & phiếu ăn tối ngay (Utilitarian)", en: "Empathic symbolic apology vs. Direct 30% room rebate & dining credit", zh: "深度情感共情致歉（象征性资源）vs. 即时减免 30% 房费与餐饮券（功利性资源）" },
      levelLow: { vi: "Xin lỗi cảm xúc (Symbolic)", en: "Emotional Apology", zh: "深度情感共情致歉" },
      levelHigh: { vi: "Đền bù tài chính (Economic)", en: "Monetary Rebate (30%)", zh: "直接经济补偿 (30%)" },
    },
    mediator: {
      name: { vi: "Sự chân thực cảm xúc & Tương thích nguồn lực (Perceived Recovery Fit)", en: "Perceived Emotional Authenticity & Resource Fit", zh: "感知补救契合度与情感真实性" },
      itemText: {
        vi: "Cách xử lý khắc phục sự cố của đại diện khách sạn rất tự nhiên, chân thực và đúng với vai trò của họ (1-7).",
        en: "The hotel representative's recovery response felt authentic, congruent, and appropriate to their capabilities (1-7).",
        zh: "酒店代表采取的补救方式令人感到自然得体，且与其角色能力高度契合（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Hài lòng sau phục hồi & Xếp hạng sao trực tuyến (1-7)", en: "Post-Recovery Satisfaction & Online Review Rating", zh: "服务补救满意度与在线平台好评意愿" },
      operationalMeasure: { vi: "Thang đo Hài lòng phục hồi dịch vụ + Chấm sao thực và viết bình luận mô phỏng trên TripAdvisor", en: "3-item Service Recovery Satisfaction + Simulated TripAdvisor star rating & review text", zh: "3 题项补救满意度量表 + 模拟 OTA/TripAdvisor 星级评分与评论文本情绪" },
      scaleLabelLow: { vi: "1 - Đánh giá 1 sao cảnh báo", en: "1 - Post negative 1-star warning", zh: "1 - 给出差评警告他人" },
      scaleLabelHigh: { vi: "7 - Hài lòng cao & Quay lại", en: "7 - Highly satisfied & return", zh: "7 - 高度满意并愿意复购" },
      behavioralAddOn: {
        vi: "Người tham gia viết tối thiểu 1 câu đánh giá khách sạn trên giao diện OTA giả lập để phân tích cảm xúc văn bản (Sentiment Polarity).",
        en: "Participants write an actual open-ended review on a realistic OTA widget analyzed for behavioral sentiment polarity.",
        zh: "受试者在逼真 OTA 评价卡片上撰写开放式住店评价，用于文本情感极性客观佐证。",
      },
    },
    confoundControl: {
      vi: "Sàng lọc đáp viên đã từng lưu trú khách sạn 4-5 sao trong 12 tháng qua; giữ đồng nhất tình huống hết phòng hướng biển lúc 21h tối.",
      en: "Screen for travelers with >= 1 upscale hotel stay in the past 12 months; keep the 9:00 PM ocean-view overbooking context identical.",
      zh: "严格筛选过去 12 个月内有星级酒店入住经历的旅客，统一固定“晚 9 点海景房超售降级”背景情境。",
    },
    participantContextIntro: {
      vi: "Sau chuyến bay dài, bạn đến nhận phòng khách sạn nghỉ dưỡng 4 sao lúc 21h tối nhưng phòng hướng biển bạn đặt trước đã hết do lỗi hệ thống, chỉ còn phòng tiêu chuẩn hướng nội khu. Hãy xem phản ứng tại quầy lễ tân:",
      en: "After a long flight, you arrive at a 4-star resort at 9:00 PM only to learn your pre-booked ocean-view room is unavailable due to an overbooking glitch, leaving a courtyard room. Observe the front-desk response:",
      zh: "长途飞行后，您于晚 9 点抵达预订的四星级度假酒店，却因系统超售导致海景房无房，仅剩普通内景房。请阅读前台的补救处理：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Nhân viên Lễ tân Minh Anh cúi đầu nhìn thẳng vào mắt bạn]: 'Thưa anh/chị, với tư cách phụ trách ca trực, em vô cùng áy náy vì đã làm gián đoạn kỳ nghỉ đáng mong đợi của mình sau chuyến bay mệt mỏi. Em hoàn toàn thấu hiểu sự thất vọng này và xin nhận toàn bộ trách nhiệm để chăm sóc chu đáo nhất cho kỳ lưu trú của mình.'",
        en: "[Human Receptionist Clara makes warm eye contact]: 'I am deeply sorry for disrupting the vacation you looked forward to after such an exhausting flight. Putting myself in your shoes, I completely understand how frustrating this feels, and I take full personal responsibility for making your stay comfortable.'",
        zh: "【人类前台主管林悦诚恳注视并致歉】：“先生/女士，想到您在疲惫飞行后满怀期待抵达却遭遇房型变动，我感同身受并深表歉意。作为当班主管，我对此负全部责任，定会竭力照料好您的后续入住体验。”",
      },
      A1B0: {
        vi: "[Robot Lễ tân tự hành BellBot-X phát giọng tổng hợp kèm biểu tượng mặt buồn trên màn hình]: 'Kính chào quý khách, BellBot vô cùng đau lòng và áy náy sâu sắc vì làm tổn thương kỳ nghỉ của quý khách sau chuyến bay mệt mỏi. Trái tim BellBot rất thấu hiểu nỗi thất vọng của quý khách và xin chia sẻ cảm xúc này.'",
        en: "[Autonomous Lobby Robot BellBot-X displays a sad emoji and synthesized voice]: 'Dear guest, my heart feels deeply pained and sorrowful for hurting your cherished vacation after a tiring flight. I truly empathize with your emotional disappointment and share your feelings deeply.'",
        zh: "【自助服务机器人 BellBot-X 屏幕亮起哭脸并以合成语音说道】：“尊敬的宾客，想到您疲惫飞行后遭遇此事，我的内心感到无比心痛与愧疚。我深深体会您的沮丧心情，与您感同身受。”",
      },
      A0B1: {
        vi: "[Nhân viên Lễ tân Minh Anh thao tác nhanh trên máy tính]: 'Phòng hướng biển đã hết do lỗi đồng bộ. Theo quy định xử lý sự cố hạng phòng, quầy lễ tân đã khấu trừ trực tiếp 30% tổng tiền phòng trên hóa đơn thẻ của anh/chị và xuất thêm phiếu ăn tối miễn phí tại nhà hàng tầng thượng.'",
        en: "[Human Receptionist Clara types briskly at the terminal]: 'The ocean-view inventory is full due to a sync glitch. Per standard policy, I have applied an immediate 30% room-rate rebate to your card invoice and issued a complimentary rooftop dinner voucher.'",
        zh: "【人类前台主管林悦快速操作电脑终端】：“因系统同步故障海景房已满。按房型异常处理标准，前台已直接为您账单减免 30% 房费，并打印一张顶层餐厅免费双人晚餐券。”",
      },
      A1B1: {
        vi: "[Robot Lễ tân tự hành BellBot-X quét mã tức thì trong 3 giây]: 'Phát hiện lỗi hết phòng hướng biển. BellBot đã tự động hoàn trả ngay 30% tổng tiền phòng về thẻ thanh toán của quý khách và in trực tiếp phiếu ăn tối miễn phí tại nhà hàng tầng thượng ở khe nhận thẻ bên dưới.'",
        en: "[Autonomous Lobby Robot BellBot-X processes instantly in 3 seconds]: 'Overbooking detected. Unit BellBot-X has automatically refunded 30% of your total room charge back to your card and dispensed a complimentary rooftop dinner pass in the tray below.'",
        zh: "【自助服务机器人 BellBot-X 三秒内自动核验出票】：“检测到海景房超售异常。系统已自动向您的支付卡即时退还 30% 房费，并在下方出票口打印顶层餐厅免费双人晚餐券。”",
      },
    },
    defaultCellMeans: { A0B0: 4.85, A1B0: 2.95, A0B1: 5.15, A1B1: 5.45, sd: 1.25 },
    manipulationCheckA: {
      vi: "Ai là đại diện khách sạn trực tiếp xử lý sự cố hết phòng cho bạn tại sảnh lễ tân? (1 = Nhân viên lễ tân con người, 7 = Robot dịch vụ tự hành)",
      en: "Who handled the room overbooking recovery at the hotel lobby? (1 = Human front-desk staff, 7 = Autonomous service robot)",
      zh: "在酒店大堂直接为您处理房型超售补救的主体是谁？（1 = 人类前台员工，7 = 自助服务机器人）",
    },
    manipulationCheckB: {
      vi: "Trọng tâm phản hồi khắc phục sự cố mà đại diện khách sạn đưa ra là gì? (1 = Bày tỏ cảm xúc xin lỗi & thấu cảm tinh thần, 7 = Hoàn trả 30% tiền phòng & tặng phiếu ăn tối)",
      en: "What was the primary recovery action offered at check-in? (1 = Emotional empathy and apology, 7 = Immediate 30% monetary refund and dinner credit)",
      zh: "酒店代表提供的核心补救措施偏向哪一类？（1 = 情感共情与致歉，7 = 即时退还 30% 房费并赠晚餐券）",
    },
    realismCheckItem: {
      vi: "Tình huống nhận phòng khách sạn và cách xử lý trên thực tế ở mức nào đối với du khách hiện nay? (Chuẩn Tourism Management: M >= 5.2/7)",
      en: "How realistic and imaginable was this hotel check-in service failure and recovery episode? (Q1 benchmark: M >= 5.2/7)",
      zh: "上述酒店入住服务失误与补救情境对当代旅客而言有多真实可信？（顶刊基准：均值 >= 5.2/7）",
    },
    attentionCheckImc: {
      vi: "Câu hỏi kiểm soát độ chú ý khảo sát du lịch: Vui lòng chọn đúng ô số 2 tại dòng này.",
      en: "Hospitality survey attention check: Please select option 2 on this line.",
      zh: "旅游服务调查专注度核验：请在本行选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Mức độ sẵn sàng đón nhận công nghệ dịch vụ (Technology Readiness Index, 1-7)",
      en: "Guest Technology Readiness Index (TRI 2.0, 1-7)",
      zh: "旅客技术准备度指数（TRI 2.0，1-7）",
    },
    multiStudyArc: [
      {
        label: { vi: "Study 1 (Video-Stimulus 2×2 Lab)", en: "Study 1 (Video Vignette 2×2)", zh: "研究 1（视频刺激 2×2 控制实验）" },
        role: { vi: "Tăng độ nhập tâm thị giác - thính giác so với văn bản", en: "High-immersion audiovisual manipulation", zh: "通过音视频短片提升情境沉浸效度" },
        designSummary: {
          vi: "Quay video POV 40 giây tại quầy lễ tân thực tế để chứng minh Robot nói lời đau lòng giả tạo bị phản tác dụng (Uncanny Empathy Backfire).",
          en: "Use 40-second first-person POV hotel check-in videos showing robotic feigned heartbreak triggers uncanny-empathy backlash.",
          zh: "采用 40 秒第一视角前台实拍视频刺激，证明机器人刻意模仿人类悲痛共情会引发虚假反感。",
        },
      },
      {
        label: { vi: "Study 2 (Human-Robot Hybrid Team)", en: "Study 2 (Hybrid Co-Recovery Design)", zh: "研究 2（人机协同补救干预实验）" },
        role: { vi: "Tìm giải pháp vận hành tối ưu cho khách sạn", en: "Test optimal human-robot division of labor", zh: "探索“机器人秒赔 + 员工致歉”最优分工" },
        designSummary: {
          vi: "Kiểm định mô hình phối hợp: Robot tự động hoàn tiền tức thì + Nhân viên con người đến hỏi thăm cảm xúc.",
          en: "Test a hybrid protocol where the robot executes instant monetary credit while a human host delivers brief interpersonal warmth.",
          zh: "检验机器人负责即时财务赔付、人类主管负责简短情感关怀的协同服务设计。",
        },
      },
      {
        label: { vi: "Study 3 (OTA Review Mining + Lab)", en: "Study 3 (35,000 TripAdvisor Reviews)", zh: "研究 3（3.5 万条 OTA 真实评论互证）" },
        role: { vi: "Đối chiếu dữ liệu lớn ngành khách sạn thực tế", en: "Triangulate with real hotel review big data", zh: "结合智能酒店真实住客评论大数据三角互证" },
        designSummary: {
          vi: "Phân tích NLP các bài đánh giá thực về khách sạn dùng robot phục vụ để củng cố hiệu lực khái quát hóa.",
          en: "Analyze 35,000 real OTA reviews of robot-staffed hotels to corroborate the lab interaction in natural stays.",
          zh: "利用自然语言处理分析配备服务机器人酒店的真实差评与补救反馈，增强外部推广效度。",
        },
      },
      {
        label: { vi: "Cultural Boundary Study", en: "Study 4 (High vs. Low Contact Culture)", zh: "研究 4（跨文化高接触服务预期边界）" },
        role: { vi: "Kiểm định điều kiện biên văn hóa dịch vụ", en: "Cross-cultural service norm moderator", zh: "检验跨文化人际距离预期边界" },
        designSummary: {
          vi: "So sánh khách du lịch nghỉ dưỡng hạng sang (kỳ vọng giao tiếp ấm áp cao) với khách công vụ lưu trú nhanh tại sân bay.",
          en: "Contrast luxury leisure resort stays (high relational expectation) against express airport transit hotels (high efficiency expectation).",
          zh: "对比奢华度假村（高关系期待）与机场快捷商务酒店（高效率期待）的边界转换。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Tourism Management",
        tier: "Top 1 Tourism / ABDC A* / Q1",
        searchQuery: "Tourism Management",
        editorialRule: {
          vi: "Rất khắt khe với thí nghiệm chỉ có 1 kịch bản chữ đơn điệu: yêu cầu Stimulus hình ảnh/video, kiểm tra Scenario Realism >= 5.0 và đa nghiên cứu.",
          en: "Rejects single-study text-only vignettes; requires rich visual/video stimuli, Scenario Realism checks, and multi-study/field triangulation.",
          zh: "严拒单一纯文字假想实验，要求采用图文/视频高拟真刺激、报告情境真实感检验并结合多实验或二手大数据。",
        },
      },
      {
        name: "International Journal of Hospitality Management (IJHM)",
        tier: "ABDC A* / Scopus Q1",
        searchQuery: "International Journal of Hospitality Management",
        editorialRule: {
          vi: "Yêu cầu sàng lọc đúng đối tượng du khách thực tế, báo cáo rõ quy trình kiểm soát Common Method Bias và hàm ý vận hành khách sạn cụ thể.",
          en: "Requires verified hospitality consumers, rigorous manipulation/realism checks, and concrete operational takeaways for hoteliers.",
          zh: "要求筛选具有真实近期住店经历的消费者样本，完整报告操纵与真实感检验，并提炼可落地的酒店运营启示。",
        },
      },
      {
        name: "Journal of Travel Research (JTR) / Cornell Hospitality Quarterly",
        tier: "ABDC A* & A / Scopus Q1",
        searchQuery: "Journal of Travel Research",
        editorialRule: {
          vi: "Khuyến khích tiền đăng ký OSF/AsPredicted và báo cáo kích thước hiệu ứng kèm khoảng tin cậy đầy đủ.",
          en: "Emphasizes preregistration, power justification, and transparent simple-effects contrasts.",
          zh: "强调预注册、样本量统计功效论证以及清晰的简单效应成对比较。",
        },
      },
    ],
  },
  {
    id: "finance-accounting",
    badge: { vi: "Tài chính & Kiểm toán", en: "Finance & Accounting", zh: "行为金融与审计" },
    disciplineName: {
      vi: "Tài chính Hành vi & Kế toán - Kiểm toán (JDM Experiment)",
      en: "Behavioral Finance, Accounting & Auditing (JDM)",
      zh: "行为金融、会计与审计判断决策实验 (JDM)",
    },
    paradigm: "vignette-2x2",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "attenuation",
    title: {
      vi: "Định dạng Trình bày Báo cáo ESG × Xác nhận Độc lập (Assurance) lên Định giá của Nhà đầu tư",
      en: "Vivid Narrative vs. Tabular ESG Disclosure × Third-Party Assurance on Investor Valuation",
      zh: "ESG 披露呈现格式（叙事图文 vs. 量化表格）× 独立鉴证对投资者估值判断的实验研究",
    },
    researchQuestion: {
      vi: "Báo cáo ESG trình bày dạng câu chuyện đồ họa bắt mắt có làm nhà đầu tư định giá quá cao doanh nghiệp có chỉ số phát thải kém (hiệu ứng Greenwashing) không, và kiểm toán độc lập (ESG Assurance) có kiềm chế được thiên kiến này?",
      en: "Does vivid narrative ESG framing inflate retail investor valuation of weak environmental performers, and does independent assurance discipline that bias?",
      zh: "生动的图文叙事型 ESG 报告是否会诱导投资者高估环保绩效平庸的企业（漂绿效应），独立第三方鉴证能否矫正该认知偏差？",
    },
    theoryBasis: ["Cognitive Fit & Vividness Bias (Nisbett & Ross, 1980)", "Libby, Bloomfield & Nelson (2002) JDM Accounting Framework"],
    factorA: {
      name: { vi: "Định dạng công bố ESG (Disclosure Format)", en: "ESG Disclosure Presentation", zh: "ESG 信息披露格式" },
      operationalOp: { vi: "Bảng chỉ số phát thải định lượng chuẩn SASB vs. Đồ họa kể chuyện cảm xúc (cùng số liệu gốc)", en: "Standardized SASB quantitative table vs. Vivid visual storytelling brochure (identical metrics)", zh: "标准化 SASB 量化数据表 vs. 视觉化情感叙事宣传页（底层排放数据完全相同）" },
      levelLow: { vi: "Bảng định lượng chuẩn", en: "Standard Quantitative Table", zh: "标准化量化表格" },
      levelHigh: { vi: "Tự sự đồ họa sinh động", en: "Vivid Narrative Brochure", zh: "生动图文叙事呈现" },
    },
    factorB: {
      name: { vi: "Báo cáo Đảm bảo Kiểm toán Độc lập (ESG Assurance)", en: "Independent ESG Assurance", zh: "第三方独立 ESG 鉴证" },
      operationalOp: { vi: "Tự công bố chưa kiểm toán vs. Đính kèm Ý kiến Đảm bảo hợp lý của Kiểm toán độc lập nêu rõ ngưỡng ngành", en: "Unaudited management self-report vs. Independent CPA Reasonable Assurance report with peer benchmark note", zh: "管理层未经审计自愿披露 vs. 附会计师事务所独立鉴证报告及行业基准提示" },
      levelLow: { vi: "Chưa kiểm toán độc lập", en: "Unaudited Self-Report", zh: "未经独立鉴证" },
      levelHigh: { vi: "Có Kiểm toán Đảm bảo (CPA)", en: "Independent CPA Assurance", zh: "附注册会计师独立鉴证" },
    },
    mediator: {
      name: { vi: "Sự trôi chảy xử lý cảm tính vs. Hoài nghi phân tích", en: "Processing Fluency vs. Analytical Skepticism", zh: "信息加工流畅度与分析性职业怀疑" },
      itemText: {
        vi: "Khi đọc hồ sơ công bố, tôi tập trung đối chiếu con số phát thải thực tế với mức trung bình ngành thay vì bị cuốn theo ấn tượng hình ảnh chung (1-7, đảo chiều).",
        en: "While reviewing the filing, I felt drawn in by an overall positive impression of green commitment rather than scrutinizing raw emission intensity (1-7).",
        zh: "审阅披露材料时，我很容易对企业的绿色承诺产生整体积极印象，而未过多纠结底层碳排强度指标（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Mức hấp dẫn định giá cổ phiếu & Phân bổ danh mục (1-7)", en: "Common-Stock Valuation & Portfolio Allocation Judgment", zh: "股票估值吸引力与投资组合配置权重（1-7）" },
      operationalMeasure: { vi: "Đánh giá giá trị hợp lý cổ phiếu (P/E mục tiêu) & Tỷ trọng phân bổ vốn đầu tư mô phỏng", en: "Fair-value attractiveness rating (1-7) & % capital allocated in a simulated brokerage portfolio", zh: "公允估值吸引力评分（1-7）及模拟证券账户资金配置比例" },
      scaleLabelLow: { vi: "1 - Định giá chiết khấu mạnh", en: "1 - Strong valuation discount", zh: "1 - 大幅折价规避风险" },
      scaleLabelHigh: { vi: "7 - Định giá cao / Mua mạnh", en: "7 - Premium valuation / Overweight", zh: "7 - 给予高溢价重仓配置" },
      behavioralAddOn: {
        vi: "Thưởng thêm theo độ chính xác dự báo lợi nhuận điều chỉnh rủi ro (Scoring-rule incentive cho bài toán JDM tài chính).",
        en: "Include a performance-contingent bonus tied to risk-adjusted fundamental benchmark accuracy where permitted.",
        zh: "设置与基本面风险识别准确度挂钩的激励奖金，提升金融判断任务的认真投入度。",
      },
    },
    confoundControl: {
      vi: "Giữ cố định 100% doanh thu (1.200 tỷ), ROE (14.2%) và cường độ phát thải CO2 thực tế (cao hơn trung bình ngành 18% — hiệu suất môi trường yếu!) ở cả 4 ô.",
      en: "Hold revenue ($120M), ROE (14.2%), and actual carbon intensity (18% WORSE than industry median) strictly constant across all 4 cells.",
      zh: "四组严格锁定完全一致的财务指标（营收 1.2 亿、ROE 14.2%）与真实碳排强度（高于行业中位数 18%，实为环保表现落后企业）。",
    },
    participantContextIntro: {
      vi: "Đóng vai nhà đầu tư cá nhân có kinh nghiệm đọc báo cáo tài chính (đã vượt qua 3 câu sàng lọc kiến thức tài chính theo chuẩn Libby Boxes), hãy thẩm định trích đoạn hồ sơ Công ty Sản xuất Alpha dưới đây:",
      en: "Acting as an experienced equity investor (screened for financial-statement literacy per Libby et al., 2002), evaluate the filing excerpt for Alpha Manufacturing Corp.:",
      zh: "请扮演具备财务报表阅读经验的股票投资者（符合 Libby Boxes 任务—受试者匹配原则），审阅阿尔法制造公司的披露摘要：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Trích lục Công bố Tự lập - Bảng SASB]: Doanh thu 120 triệu USD, ROE 14.2%. Bảng chỉ tiêu môi trường (Chưa qua kiểm toán độc lập): Cường độ phát thải Phạm vi 1+2 đạt 410 tấn CO2e/triệu USD doanh thu (Trung vị ngành: 347 tấn CO2e). Tỷ lệ nước tái tuần hoàn: 22%.",
        en: "[Management Filing - SASB Table (Unaudited)]: Revenue $120M, ROE 14.2%. Unaudited Environmental Metrics Table: Scope 1+2 emissions intensity = 410 tCO2e/$M revenue (Industry median: 347 tCO2e/$M). Recycled water ratio = 22%.",
        zh: "【管理层自编披露 - SASB 量化简表（未经独立鉴证）】：营收 1.2 亿美元，ROE 14.2%。环境指标表：范围 1+2 碳排放强度为 410 吨 CO2e/百万美元营收（行业中位数：347 吨）；水资源循环率 22%。",
      },
      A1B0: {
        vi: "[Ấn phẩm Hành trình Xanh Tự lập - Đồ họa Tự sự]: Doanh thu 120 triệu USD, ROE 14.2%. 'Kiến tạo Tương lai Xanh Bền vững!' kèm ảnh cánh rừng xanh mát và câu chuyện đội ngũ kỹ sư tận tâm tái tuần hoàn 22% nguồn nước, ghi nhận mức phát thải vận hành 410 tấn CO2e/triệu USD (trung vị ngành 347; tài liệu chưa kiểm toán).",
        en: "[Management 'Our Green Future' Illustrated Brochure (Unaudited)]: Revenue $120M, ROE 14.2%. 'Pioneering a Cleaner Tomorrow!' featuring lush forest visuals and an inspiring story of dedicated engineers recycling 22% of plant water while recording 410 tCO2e/$M intensity (peer median 347; unaudited).",
        zh: "【管理层《共筑绿色未来》全彩图文宣传册（未经独立鉴证）】：营收 1.2 亿美元，ROE 14.2%。配森林大图与感人工程师故事：“倾力守护碧水蓝天，实现 22% 水资源循环新生！”角落小字注：运营碳排强度 410 吨 CO2e/百万美元（行业中位 347）。",
      },
      A0B1: {
        vi: "[Trích lục Công bố - Bảng SASB Kèm Kiểm toán Đảm bảo]: Doanh thu 120 triệu USD, ROE 14.2%. Cường độ phát thải 410 tấn CO2e/triệu USD (Trung vị ngành: 347). [Ý kiến Kiểm toán Độc lập CPA]: Xác nhận số liệu đo lường đúng chuẩn SASB và lưu ý mức phát thải hiện cao hơn trung vị ngành 18.1%.",
        en: "[SASB Table + Independent CPA Assurance Report]: Revenue $120M, ROE 14.2%. Scope 1+2 intensity = 410 tCO2e/$M (Peer median: 347). [Independent CPA Assurance Note]: Metrics verified under SASB standards; auditor highlights firm emission intensity sits 18.1% above industry median.",
        zh: "【SASB 量化简表 + 注册会计师独立鉴证报告】：营收 1.2 亿美元，ROE 14.2%。碳排强度 410 吨 CO2e/百万美元（行业中位 347）。【独立 CPA 鉴证意见】：核实计量符合 SASB 准则，并提示公司碳排强度较行业中位数偏高 18.1%。",
      },
      A1B1: {
        vi: "[Ấn phẩm Đồ họa Tự sự Kèm Kiểm toán Đảm bảo]: Doanh thu 120 triệu USD, ROE 14.2%. 'Kiến tạo Tương lai Xanh!' tái tuần hoàn 22% nước, phát thải 410 tấn CO2e/triệu USD. [Ý kiến Kiểm toán Độc lập CPA đính kèm]: Xác nhận số liệu định lượng theo chuẩn SASB; lưu ý phần tự sự hình ảnh không nằm trong phạm vi đảm bảo và mức phát thải thực cao hơn trung vị ngành 18.1%.",
        en: "[Illustrated Brochure + Independent CPA Assurance Report]: Revenue $120M, ROE 14.2%. 'Pioneering a Cleaner Tomorrow!' 22% water recycling, 410 tCO2e/$M. [Independent CPA Assurance Note]: Quantitative metrics verified; narrative imagery excluded from assurance scope, and actual emissions sit 18.1% above peer median.",
        zh: "【全彩图文叙事册 + 注册会计师独立鉴证报告】：营收 1.2 亿美元，ROE 14.2%。《共筑绿色未来》图文册标注碳排 410 吨 CO2e/百万美元。【独立 CPA 鉴证意见】：核实底层量化指标，声明叙事图片不在鉴证范围内，且实际碳排强度较行业中位数高出 18.1%。",
      },
    },
    defaultCellMeans: { A0B0: 3.35, A1B0: 5.1, A0B1: 3.25, A1B1: 3.55, sd: 1.2 },
    manipulationCheckA: {
      vi: "Thông tin môi trường của Công ty Alpha được trình bày chủ yếu dưới định dạng nào? (1 = Bảng số liệu chuẩn SASB thuần túy, 7 = Ấn phẩm kể chuyện đồ họa hình ảnh sinh động)",
      en: "How were Alpha Corp.'s environmental disclosures primarily formatted? (1 = Standardized quantitative table, 7 = Vivid illustrated narrative brochure)",
      zh: "阿尔法公司的环境信息主要以何种形式呈现？（1 = 标准化纯量化表格，7 = 生动全彩图文叙事册）",
    },
    manipulationCheckB: {
      vi: "Hồ sơ công bố vừa rồi có đi kèm Báo cáo Đảm bảo (Assurance) của Kiểm toán viên độc lập hay không? (1 = Hoàn toàn không kiểm toán, 7 = Có báo cáo kiểm toán độc lập CPA rõ ràng)",
      en: "Was Alpha Corp.'s environmental disclosure accompanied by an independent CPA assurance report? (1 = Unaudited self-report, 7 = Independently assured by CPA)",
      zh: "上述环境披露材料是否附有注册会计师出具的独立鉴证报告？（1 = 未经任何独立鉴证，7 = 附有明确的独立 CPA 鉴证意见）",
    },
    realismCheckItem: {
      vi: "Tài liệu công bố tài chính - ESG trên sát với các báo cáo thường niên doanh nghiệp niêm yết ở mức nào? (1-7)",
      en: "How realistic were the financial and ESG filing excerpts compared with listed-company disclosures? (1-7)",
      zh: "上述财务与 ESG 披露摘要与上市公司真实年报材料的贴近程度如何？（1-7）",
    },
    attentionCheckImc: {
      vi: "Câu kiểm soát chất lượng thẩm định đầu tư: Vui lòng chọn đúng ô số 2 trên dòng này.",
      en: "Investor judgment quality check: Please select option 2 on this line.",
      zh: "投资审阅质量控制题：请在本行准确选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Điểm hiểu biết tài chính & kế toán (Financial Literacy Quiz Score, 1-7)",
      en: "Investor Financial & ESG Accounting Literacy (1-7)",
      zh: "投资者财务与可持续会计素养测试得分（1-7）",
    },
    multiStudyArc: [
      {
        label: { vi: "Libby Boxes Audit (Pre-Design)", en: "Pre-Design (Libby Boxes Mapping)", zh: "设计前置（Libby Boxes 五链路核验）" },
        role: { vi: "Khớp nối độ phức tạp nhiệm vụ với trình độ đáp viên", en: "Verify task-participant matching", zh: "确保判断任务与受试者专业资质匹配" },
        designSummary: {
          vi: "Chỉ tuyển nhà đầu tư đã giao dịch cổ phiếu thực & vượt qua bài kiểm tra đọc hiểu báo cáo tài chính (tránh lỗi dùng sinh viên năm nhất theo Libby et al., 2002).",
          en: "Recruit active equity investors passing a financial-literacy screen rather than naive undergraduates (Libby et al., 2002).",
          zh: "招募具有真实股票交易经验并通过财报读写筛查的投资者，避免误用无经验学生样本。",
        },
      },
      {
        label: { vi: "Experiment 1 (2×2 Retail Investors)", en: "Experiment 1 (2×2 Investor JDM)", zh: "实验 1（2×2 个人投资者估值实验）" },
        role: { vi: "Chứng minh Assurance khử thiên kiến Greenwashing", en: "Isolate assurance debiasing effect", zh: "证实独立鉴证对图文漂绿溢价的矫正效应" },
        designSummary: {
          vi: "Thí nghiệm 2×2 (N = 360) kèmPlanned Contrast kiểm định cụ thể ô [Tự sự đồ họa + Không kiểm toán] cao bất thường so với 3 ô còn lại (Contrast [+3, -1, -1, -1]).",
          en: "Test planned contrast [-1, +3, -1, -1] (Buckless & Ravenscroft, 1990) specific to accounting JDM interactions.",
          zh: "采用会计实验经典的计划对比检验（Buckless & Ravenscroft, 1990：[-1, +3, -1, -1]）精准识别非对称交互形状。",
        },
      },
      {
        label: { vi: "Experiment 2 (Eye-Tracking / Dwell Time)", en: "Experiment 2 (Attention Process Trace)", zh: "实验 2（注意力停留轨迹过程验证）" },
        role: { vi: "Đo cơ chế chú ý thị giác khách quan", en: "Objective visual attention process", zh: "客观追踪报表阅读视觉停留分配" },
        designSummary: {
          vi: "Theo dõi vùng di chuột / thời gian đọc từng vùng (MouselabWEB) để chứng minh ý kiến kiểm toán kéo sự chú ý quay lại bảng con số phát thải gốc.",
          en: "Use MouselabWEB hover-time tracking to show CPA assurance redirects attention from vivid imagery back to quantitative footnotes.",
          zh: "利用 MouselabWEB 追踪阅读停留时长，证实鉴证意见将注意力从宣传美图拉回底层碳排数字。",
        },
      },
      {
        label: { vi: "Experiment 3 (Limited vs. Reasonable Assurance)", en: "Experiment 3 (Assurance Level Boundary)", zh: "实验 3（有限鉴证 vs. 合理鉴证准则对比）" },
        role: { vi: "Đóng góp trực tiếp cho chuẩn mực kiểm toán quốc tế ISSA 5000", en: "Policy implication for ISSA 5000 standards", zh: "为国际可持续鉴证准则 ISSA 5000 提供政策证据" },
        designSummary: {
          vi: "So sánh Đảm bảo hạn chế (Limited Assurance) với Đảm bảo hợp lý (Reasonable Assurance) giữa nhà đầu tư cá nhân và chuyên viên phân tích CFA.",
          en: "Compare Limited vs. Reasonable Assurance across non-professional vs. professional CFA analysts.",
          zh: "对比个人投资者与持证金融分析师对“有限鉴证”与“合理鉴证”的敏感度差异。",
        },
      },
    ],
    targetJournals: [
      {
        name: "The Accounting Review (TAR) / Contemporary Accounting Research (CAR)",
        tier: "FT50 / UTD24 / Q1",
        searchQuery: "The Accounting Review",
        editorialRule: {
          vi: "Bắt buộc vẽ sơ đồ Libby Boxes, biện luận sự phù hợp của mẫu đáp viên và dùng Planned Contrast cho tương tác bất đối xứng (Buckless & Ravenscroft, 1990; Guggenmos et al., 2018).",
          en: "Mandates explicit Libby Boxes logic, participant-task fit justification, and Guggenmos et al. (2018) custom contrast weights + residual variance tests.",
          zh: "要求明确应用 Libby Boxes 框架、论证受试者专业资质匹配，并采用 Guggenmos et al. (2018) 计划对比权重与残差检验。",
        },
      },
      {
        name: "Accounting, Organizations and Society (AOS)",
        tier: "FT50 / ABDC A* / Q1",
        searchQuery: "Accounting, Organizations and Society",
        editorialRule: {
          vi: "Ưa chuộng chiều sâu tâm lý học nhận thức và ý nghĩa quản trị - chế định đối với hành vi người lập và người đọc báo cáo.",
          en: "Prizes deep cognitive/behavioral theory and institutional implications for standard-setters and auditors.",
          zh: "高度重视深层认知心理学机制以及对准则制定机构与审计监管实践的制度启示。",
        },
      },
      {
        name: "Journal of Behavioral and Experimental Finance (JBEF)",
        tier: "ABDC A / Scopus Q1",
        searchQuery: "Journal of Behavioral and Experimental Finance",
        editorialRule: {
          vi: "Đề cao tiền đăng ký, công khai bộ công cụ thí nghiệm đầy đủ và kiểm soát mức hiểu biết tài chính nền tảng.",
          en: "Values preregistration, full experimental instrument transparency, and baseline financial literacy controls.",
          zh: "重视预注册、完整公开实验材料及对基线金融素养协变量的严格控制。",
        },
      },
    ],
  },
  {
    id: "public-admin",
    badge: { vi: "Hành chính công VN", en: "Public Admin & Gov", zh: "公共行政与数字政务" },
    disciplineName: {
      vi: "Hành chính công & Quản trị Địa phương (Dịch vụ công Số)",
      en: "Public Administration & Local Digital Governance",
      zh: "公共行政与地方数字政务治理",
    },
    paradigm: "choice-experiment",
    defaultStructure: "between",
    ethicsTradition: "psych-consumer",
    interactionPattern: "attenuation",
    title: {
      vi: "Ngôn ngữ Hành chính Đơn giản hóa (Administrative Burden Reduction) × Cam kết SLA lên Nộp Hồ sơ Công Trực tuyến",
      en: "Plain-Language De-bureaucratization × Processing SLA Guarantee on Citizen E-Government Uptake",
      zh: "政务服务去官僚化简明语言 × 办结时限承诺（SLA）对公民线上办事采纳意愿的实验研究",
    },
    researchQuestion: {
      vi: "Việc biên tập lại hướng dẫn thủ tục hành chính cấp phường/xã từ văn phong pháp quy phức tạp sang ngôn ngữ công dân dễ hiểu kết hợp cam kết thời hạn xử lý giúp giảm gánh nặng hành chính và tăng tỷ lệ tự nộp hồ sơ trực tuyến ra sao?",
      en: "How does simplifying bureaucratic legalistic instructions into plain citizen language interact with a transparent SLA processing timeline to reduce administrative burden and boost digital public-service uptake?",
      zh: "将基层政务指南从晦涩法条文风改写为公民简明语言，并与明确办结时限承诺结合，如何降低行政负担并提升线上自主申报率？",
    },
    theoryBasis: ["Administrative Burden Framework: Learning, Psychological & Compliance Costs (Herd & Moynihan, 2018)", "Citizen-State Street-Level Digital Encounters"],
    factorA: {
      name: { vi: "Văn phong hướng dẫn thủ tục (Instruction Clarity)", en: "Administrative Language Clarity", zh: "政务指南表述清晰度" },
      operationalOp: { vi: "Văn phong viện dẫn nghị định phức tạp vs. Ngôn ngữ công dân 3 bước gạch đầu dòng trực quan", en: "Dense decree-citing legalese vs. 3-step plain-language citizen checklist", zh: "密集援引法规条文的公文语体 vs. 三步清单式公民白话指南" },
      levelLow: { vi: "Văn phong pháp quy phức tạp", en: "Dense Bureaucratic Legalese", zh: "传统复杂法条公文体" },
      levelHigh: { vi: "Ngôn ngữ công dân 3 bước", en: "3-Step Plain Citizen Language", zh: "三步简明公民白话体" },
    },
    factorB: {
      name: { vi: "Cam kết tiến độ xử lý (SLA Timeline Guarantee)", en: "Processing Timeline SLA Cue", zh: "办理时限承诺与进度透明" },
      operationalOp: { vi: "Thời hạn chung 'theo quy định hiện hành' vs. Cam kết trả kết quả trong 24 giờ làm việc kèm SMS theo dõi", en: "Vague 'processed per statutory schedule' vs. Explicit '24-hour digital SLA + live SMS tracker'", zh: "模糊标注“按规定时限办理” vs. 明确承诺“24 工作小时办结 + 短信实时追踪”" },
      levelLow: { vi: "Thời hạn mơ hồ", en: "Vague Statutory Timeline", zh: "时限模糊无进度提示" },
      levelHigh: { vi: "Cam kết 24h + SMS theo dõi", en: "24h SLA + Live SMS Tracker", zh: "24 小时办结承诺 + 短信追踪" },
    },
    mediator: {
      name: { vi: "Giảm chi phí học hỏi & áp lực tâm lý (Reduced Administrative Burden)", en: "Reduced Learning & Psychological Burden", zh: "感知行政学习成本与心理负担降低" },
      itemText: {
        vi: "Hướng dẫn trên giúp tôi tự tin nộp hồ sơ ngay mà không sợ bị trả lại giấy tờ nhiều lần (Herd & Moynihan, 2018; thang 1-7).",
        en: "The portal guidance gave me clear confidence that I can submit the application without confusing rejection loops (1-7).",
        zh: "上述政务门户指南让我有充足信心一次顺利提交材料，无需担心因格式不明被反复退件（1-7）。",
      },
    },
    outcomeY: {
      name: { vi: "Quyết định tự nộp hồ sơ trực tuyến thay vì ra quầy trực tiếp (1-7)", en: "Digital Self-Submission Intention vs. In-Person Visit", zh: "选择线上自主办理（替代线下跑腿窗口）意愿" },
      operationalMeasure: { vi: "Thang đo Ý định nộp hồ sơ số + Hoàn thành thử nhiệm vụ tải biểu mẫu thực tế trên giao diện cổng dịch vụ công", en: "Digital uptake rating (1-7) + Successful completion of an actual simulated form-submission task", zh: "线上申报意愿评分（1-7）+ 模拟政务门户表单填写一次通过率" },
      scaleLabelLow: { vi: "1 - Bỏ cuộc, mang giấy ra phường", en: "1 - Abandon portal, go in person", zh: "1 - 放弃网办，去线下窗口排队" },
      scaleLabelHigh: { vi: "7 - Nộp trực tuyến ngay lập tức", en: "7 - Complete online submission now", zh: "7 - 立即在线完成自主申报" },
      behavioralAddOn: {
        vi: "Đo tỷ lệ người tham gia bấm hoàn tất thành công bước chọn tệp hồ sơ đúng quy chuẩn mà không bấm nút 'Cần cán bộ hỗ trợ trực tiếp'.",
        en: "Track actual task completion rate on an embedded digital-service form without clicking 'Request In-Person Counter Help'.",
        zh: "追踪受试者在嵌入式模拟政务表单上准确勾选所需附件并一次提交成功的真实行为比率。",
      },
    },
    confoundControl: {
      vi: "Giữ nguyên 100% yêu cầu pháp lý gốc (2 loại giấy tờ bắt buộc và lệ phí 0 đồng) để đảm bảo cải tiến ngôn ngữ hoàn toàn hợp pháp trong thực thi hành chính.",
      en: "Keep underlying statutory requirements (exact 2 required documents and zero fee) 100% identical so plain language remains legally compliant.",
      zh: "严格保持底层法定要求（所需的 2 份证件材料及零收费标准）100% 一致，确保简明改写完全符合行政合法性。",
    },
    participantContextIntro: {
      vi: "Bạn cần xin cấp Bản sao trích lục hộ tịch điện tử để hoàn thiện hồ sơ cá nhân. Khi truy cập Cổng Dịch vụ công trực tuyến của địa phương trên điện thoại, bạn thấy màn hình hướng dẫn sau:",
      en: "You need an official civil-registry extract certificate. Opening your municipal e-Government portal on your phone, you see the instruction screen below:",
      zh: "您需要申领一份电子户籍摘录证明。在手机端打开地方一网通办政务服务门户时，看到如下办事指南界面：",
    },
    cellStimuli: {
      A0B0: {
        vi: "[Cổng Dịch vụ công - Thủ tục Hộ tịch]: Căn cứ khoản 2 Điều 63 và quy định phân cấp thẩm quyền chứng thực điện tử hiện hành, cá nhân có yêu cầu khai thác cơ sở dữ liệu hộ tịch tiến hành kê khai tờ khai điện tử tương ứng, đính kèm bản chụp giấy tờ tùy thân hợp lệ và chứng từ liên quan. Thời hạn giải quyết: Theo quy định pháp luật hiện hành.",
        en: "[Municipal Portal - Registry Filing]: Pursuant to Subsection 2, Article 63 of the Electronic Civil Registry Administrative Code, eligible petitioners requesting database extraction shall execute the designated digital declaration schedule alongside authenticated identity documentation. Processing schedule: In accordance with prevailing statutory provisions.",
        zh: "【政务门户 - 户籍档案事项】：依据《电子户籍登记管理条例》第六十三条第二款及现行属地权责规范，申请调取户籍数据库摘录之自然人须填报对应电子申报附表，并上传有效身份证明原件扫描件及关联佐证。办理时限：按现行法定程序规定执行。",
      },
      A1B0: {
        vi: "[Cổng Dịch vụ công - Hướng dẫn Nhanh 3 Bước]: Bạn chỉ mất 3 phút để nhận bản sao hợp lệ ngay trên điện thoại: (1) Điền họ tên & năm sinh; (2) Chụp ảnh mặt trước CCCD rõ nét; (3) Bấm Nộp hồ sơ (Lệ phí: 0 đồng). Thời hạn giải quyết: Theo quy định pháp luật hiện hành.",
        en: "[Municipal Portal - Quick 3-Step Guide]: Complete your request in 3 minutes on your phone: (1) Enter your full name and birth year; (2) Upload a clear photo of your ID card front; (3) Tap Submit (Fee: $0). Processing schedule: In accordance with prevailing statutory provisions.",
        zh: "【政务门户 - 三步极简办理指南】：手机端 3 分钟即可申领有效电子证明：（1）填写姓名与出生年份；（2）拍摄上传身份证正面清晰照片；（3）点击提交申请（费用：0 元）。办理时限：按现行法定程序规定执行。",
      },
      A0B1: {
        vi: "[Cổng Dịch vụ công - Thủ tục Hộ tịch]: Căn cứ khoản 2 Điều 63 và quy định phân cấp thẩm quyền chứng thực điện tử hiện hành, cá nhân có yêu cầu khai thác cơ sở dữ liệu hộ tịch tiến hành kê khai tờ khai điện tử tương ứng và đính kèm bản chụp giấy tờ tùy thân hợp lệ. [Cam kết Tiến độ]: Trả bản điện tử ký số trong tối đa 24 giờ làm việc, có tin nhắn SMS báo từng bước.",
        en: "[Municipal Portal - Registry Filing]: Pursuant to Subsection 2, Article 63 of the Electronic Civil Registry Code, eligible petitioners shall execute the designated digital declaration schedule alongside authenticated identity documentation. [SLA Guarantee]: Digitally signed certificate delivered within 24 business hours with live SMS status alerts.",
        zh: "【政务门户 - 户籍档案事项】：依据《电子户籍登记管理条例》第六十三条第二款规定，申请人须填报对应电子申报附表并上传有效身份证明扫描件。【办结时限承诺】：承诺 24 个工作小时内签发电子盖章件，全程短信实时推送进度。",
      },
      A1B1: {
        vi: "[Cổng Dịch vụ công - Hướng dẫn Nhanh 3 Bước]: Bạn chỉ mất 3 phút để nhận bản sao hợp lệ ngay trên điện thoại: (1) Điền họ tên & năm sinh; (2) Chụp ảnh mặt trước CCCD rõ nét; (3) Bấm Nộp hồ sơ (Lệ phí: 0 đồng). [Cam kết Tiến độ]: Trả bản điện tử ký số trong tối đa 24 giờ làm việc, có tin nhắn SMS báo từng bước.",
        en: "[Municipal Portal - Quick 3-Step Guide]: Complete your request in 3 minutes on your phone: (1) Enter your full name and birth year; (2) Upload a clear photo of your ID card front; (3) Tap Submit (Fee: $0). [SLA Guarantee]: Digitally signed certificate delivered within 24 business hours with live SMS status alerts.",
        zh: "【政务门户 - 三步极简办理指南】：手机端 3 分钟即可申领：（1）填写姓名与出生年份；（2）拍摄上传身份证正面清晰照片；（3）点击提交（0 元）。【办结时限承诺】：承诺 24 个工作小时内签发电子盖章件，全程短信实时推送进度。",
      },
    },
    defaultCellMeans: { A0B0: 2.95, A1B0: 4.9, A0B1: 3.75, A1B1: 6.1, sd: 1.25 },
    manipulationCheckA: {
      vi: "Màn hình cổng dịch vụ công vừa rồi hướng dẫn thủ tục theo văn phong nào? (1 = Viện dẫn điều khoản pháp quy phức tạp, 7 = Tóm tắt 3 bước ngắn gọn, dễ hiểu)",
      en: "How were the portal filing instructions written? (1 = Dense legalistic regulatory citations, 7 = Simple 3-step citizen language)",
      zh: "刚才的政务门户界面采用了哪种语言风格说明办事流程？（1 = 复杂晦涩的法规公文体，7 = 简明直观的三步白话清单）",
    },
    manipulationCheckB: {
      vi: "Màn hình hướng dẫn nêu thông tin về thời hạn trả kết quả cụ thể đến mức nào? (1 = Chỉ ghi chung chung theo quy định, 7 = Cam kết rõ tối đa 24 giờ kèm tin nhắn SMS)",
      en: "How specific was the promised processing timeline on the portal screen? (1 = Vague reference to statutory rules, 7 = Explicit 24-hour guarantee with SMS tracking)",
      zh: "界面对办理完结时限的说明有多明确？（1 = 仅笼统写按规定执行，7 = 明确承诺 24 小时办结并附短信追踪）",
    },
    realismCheckItem: {
      vi: "Giao diện và nội dung hướng dẫn trên sát với trải nghiệm thực tế khi làm thủ tục hành chính trực tuyến tại địa phương ở mức nào? (1-7)",
      en: "How realistic was this local e-Government service encounter compared with actual municipal portals? (1-7)",
      zh: "上述模拟政务门户界面与您在现实中体验的地方线上办事场景有多贴近？（1-7）",
    },
    attentionCheckImc: {
      vi: "Câu kiểm tra độ tập trung trong khảo sát dịch vụ công: Vui lòng chọn đúng ô số 2 tại dòng này.",
      en: "Citizen survey quality check: Please select option 2 on this line.",
      zh: "公共服务调查专注度核验：请在本行选择数字 2。",
    },
    continuousModeratorName: {
      vi: "Kỹ năng số của công dân / Độ tuổi (Citizen Digital Literacy, 1-7)",
      en: "Citizen Baseline Digital Literacy (1-7)",
      zh: "公民基线数字素养得分（1-7 连续调节变量）",
    },
    multiStudyArc: [
      {
        label: { vi: "Study 1 (Quota-Balanced Citizen Survey Exp.)", en: "Study 1 (Quota-Sampled Citizen Experiment)", zh: "研究 1（配额代表性公民调查实验）" },
        role: { vi: "Đảm bảo đại diện cả người lớn tuổi & kỹ năng số thấp", en: "Represent older & low-digital-literacy citizens", zh: "覆盖高龄与低数字素养弱势群体代表性" },
        designSummary: {
          vi: "Lấy mẫu theo hạn ngạch tuổi và học vấn (N = 800 công dân từ 18-70 tuổi), phân tích Floodlight chứng minh ngôn ngữ đơn giản giúp nhóm kỹ năng số thấp hưởng lợi nhiều nhất (Equity Effect).",
          en: "Quota-sampled citizen survey experiment (N = 800, ages 18-70) showing plain language narrows the digital divide among older citizens.",
          zh: "按年龄与学历配额抽样（N = 800，18-70 岁），利用泛光灯分析证明简明语言最能惠及低数字素养公民（公平效应）。",
        },
      },
      {
        label: { vi: "Study 2 (Simulated Form Completion Task)", en: "Study 2 (Behavioral Form Error Trial)", zh: "研究 2（模拟表单填报差错率行为实验）" },
        role: { vi: "Đo tỷ lệ nộp sai giấy tờ khách quan", en: "Measure objective filing error rate", zh: "客观测量材料漏交错交率与耗时" },
        designSummary: {
          vi: "Giao cho người tham gia bộ 5 tệp giấy tờ mẫu để tự chọn đính kèm trên cổng giả lập; đo thời gian hoàn tất và tỷ lệ nộp đúng ngay lần đầu.",
          en: "Provide a mock folder of 5 documents and measure first-try error-free submission rates and completion time.",
          zh: "提供 5 份模拟证件文件包供受试者实操上传，客观记录首次提交准确率与操作耗时。",
        },
      },
      {
        label: { vi: "Study 3 (Municipal SMS/Portal Field RCT)", en: "Study 3 (Local Government Field Trial)", zh: "研究 3（地方政务大厅联合现场实验）" },
        role: { vi: "Thử nghiệm chính sách thực tế cùng bộ phận Một cửa", en: "Co-designed municipal A/B field evaluation", zh: "与基层政务服务中心合作开展 A/B 现场评估" },
        designSummary: {
          vi: "Phối hợp với Trung tâm Phục vụ Hành chính công thử nghiệm A/B trang hướng dẫn cho 3 thủ tục phổ biến trong 60 ngày (đăng ký trước PAP trên EGAP/OSF).",
          en: "Partner with a municipal one-stop service center to A/B test landing pages across 3 high-volume procedures over 60 days (EGAP preregistered).",
          zh: "与地方政务大厅合作对三项高频业务开展 60 天指南页面 A/B 现场实验（事先完成 EGAP/OSF 预分析计划注册）。",
        },
      },
      {
        label: { vi: "Civil Servant Workload Check", en: "Study 4 (Street-Level Bureaucrat Spillover)", zh: "研究 4（基层窗口人员工作负荷溢出评估）" },
        role: { vi: "Đánh giá lợi ích kép cho cả công dân & cán bộ", en: "Assess staff rejection/re-work reduction", zh: "评估窗口退件返工率下降的双向治理收益" },
        designSummary: {
          vi: "Đo tỷ lệ hồ sơ bị cán bộ Một cửa yêu cầu bổ sung sửa đổi, chứng minh cải cách ngôn ngữ tiết kiệm giờ công cho bộ máy hành chính.",
          en: "Verify whether plain-language citizen portals reduce back-office return-for-correction workload for frontline clerks.",
          zh: "追踪后台窗口补正退回率变化，证实前端语言简化同样显著减轻基层公务员审核负担。",
        },
      },
    ],
    targetJournals: [
      {
        name: "Public Administration Review (PAR)",
        tier: "Top 1 Public Admin / FT50-equivalent / Q1",
        searchQuery: "Public Administration Review",
        editorialRule: {
          vi: "Tạp chí hàng đầu ngành Hành chính công (Behavioral Public Administration): đòi hỏi mẫu công dân đa dạng (không dùng sinh viên!) và ý nghĩa thực thi chính sách rõ rệt.",
          en: "Flagship Behavioral Public Administration outlet: requires diverse citizen samples (never student samples) and actionable governance impact.",
          zh: "行为公共行政学旗舰顶刊：要求使用多元代表性公民样本（严禁学生样本），并具备突出的数字治理实践价值。",
        },
      },
      {
        name: "Journal of Public Administration Research and Theory (JPART)",
        tier: "Top Theory PA / Scopus Q1",
        searchQuery: "Journal of Public Administration Research and Theory",
        editorialRule: {
          vi: "Yêu cầu Pre-Analysis Plan (OSF/EGAP), đóng góp sâu vào lý thuyết Gánh nặng hành chính (Administrative Burden) và kiểm định cơ chế chặt chẽ.",
          en: "Mandates preregistered Pre-Analysis Plans (OSF/EGAP), rigorous causal identification, and strong theoretical framing.",
          zh: "高度看重 OSF/EGAP 预分析计划注册、严谨因果机制检验以及对行政负担理论的深化。",
        },
      },
      {
        name: "Government Information Quarterly (GIQ) / Public Management Review",
        tier: "Scopus Q1",
        searchQuery: "Government Information Quarterly",
        editorialRule: {
          vi: "Rất hoan nghênh thí nghiệm Chính phủ số tại các nền kinh tế đang phát triển châu Á / Việt Nam có kiểm chứng khoảng cách số (Digital Divide).",
          en: "Welcomes e-Government experiments from emerging Asian contexts (including Vietnam) examining digital-divide equity effects.",
          zh: "非常欢迎来自越南及亚洲新兴经济体的数字政府实验研究，尤其是关注数字鸿沟与包容性治理的实证设计。",
        },
      },
    ],
  },
];

export function getExperimentStationBySlug(
  slug?: string | null,
): ExperimentStationMeta {
  if (!slug) return EXPERIMENT_STATIONS[0];
  return (
    EXPERIMENT_STATIONS.find((s) => s.slug === slug || s.id === slug) ||
    EXPERIMENT_STATIONS[0]
  );
}
