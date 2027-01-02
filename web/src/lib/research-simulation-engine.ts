import type { SupportedLanguage } from "@/lib/i18n";
import { pickTri, type TriText } from "@/lib/research-simulation-data";

export type ResearchTrack = "qualitative" | "quantitative" | "mixed";
export type DomainKey = "ecommerce" | "hr" | "fintech" | "education" | "general";

export type LitSearchStrategy =
  | "systematic"
  | "scoping"
  | "meta-analysis"
  | "bibliometric"
  | "integrative"
  | "narrative"
  | "critical"
  | "adhoc";

export type ResearchGapType =
  | "mechanism"
  | "paradox"
  | "knowledge"
  | "empirical"
  | "methodological"
  | "practical"
  | "population"
  | "context";

export type QualDesignId =
  | "grounded"
  | "phenomenology"
  | "case-study"
  | "ethnography"
  | "narrative"
  | "thematic-content"
  | "focus-delphi"
  | "action-research";
export type QuanDesignId = "pls-mediation" | "moderation" | "experiment";
export type MixedDesignId = "exploratory-seq" | "explanatory-seq" | "convergent";

export type CleaningRigor = "strict" | "moderate" | "none";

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
  recommendedTheories: string[];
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
    recommendedTheories: ["TAM", "CTT", "TPB"],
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
    recommendedTheories: ["SET", "JDR"],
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
    recommendedTheories: ["TAM", "CTT", "SOR"],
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
    recommendedTheories: ["TAM", "TPB", "SOR"],
  },
];

/* -------------------------------------------------------------------------- */
/* STEP 2 CATALOG: LITERATURE STRATEGIES, GAPS & THEORIES                     */
/* -------------------------------------------------------------------------- */

export interface TheoryOption {
  id: string;
  acronym: string;
  citation: string;
  name: TriText;
  domains: DomainKey[];
  summary: TriText;
}

export const THEORY_LIBRARY: TheoryOption[] = [
  {
    id: "TAM",
    acronym: "TAM",
    citation: "Davis (1989)",
    name: { vi: "Mô hình Chấp nhận Công nghệ", en: "Technology Acceptance Model", zh: "技术接受模型" },
    domains: ["ecommerce", "fintech", "education", "general"],
    summary: {
      vi: "Giải thích hành vi chấp nhận công nghệ/nền tảng qua Tính hữu ích và Tính dễ sử dụng cảm nhận.",
      en: "Explains technology adoption through Perceived Usefulness and Perceived Ease of Use.",
      zh: "通过感知有用性与感知易用性解释技术与平台采纳行为。",
    },
  },
  {
    id: "TPB",
    acronym: "TPB / TRA",
    citation: "Fishbein & Ajzen (1975); Ajzen (1991)",
    name: { vi: "Lý thuyết Hành vi Có kế hoạch", en: "Theory of Planned Behavior", zh: "计划行为理论" },
    domains: ["ecommerce", "education", "fintech", "general"],
    summary: {
      vi: "Liên kết thái độ, chuẩn chủ quan và kiểm soát hành vi nhận thức với ý định hành vi.",
      en: "Links attitude, subjective norms, and perceived behavioral control to behavioral intention.",
      zh: "将态度、主观规范与感知行为控制连接至行为意愿。",
    },
  },
  {
    id: "CTT",
    acronym: "CTT",
    citation: "Morgan & Hunt (1994)",
    name: { vi: "Lý thuyết Cam kết & Niềm tin", en: "Commitment–Trust Theory", zh: "承诺—信任理论" },
    domains: ["ecommerce", "fintech", "general"],
    summary: {
      vi: "Khẳng định niềm tin và cam kết là cơ chế giảm rủi ro cốt lõi trong trao đổi số và quan hệ khách hàng.",
      en: "Positions trust and commitment as core risk-reduction mechanisms in digital exchanges.",
      zh: "强调信任与承诺是数字交易与客户关系中降低感知风险的核心机制。",
    },
  },
  {
    id: "SOR",
    acronym: "S-O-R",
    citation: "Mehrabian & Russell (1974)",
    name: { vi: "Khung Kích thích – Chủ thể – Phản ứng", en: "Stimulus–Organism–Response", zh: "刺激—机体—反应模型" },
    domains: ["ecommerce", "fintech", "education", "general"],
    summary: {
      vi: "Lý giải tác nhân môi trường (X) tác động trạng thái nhận thức/cảm xúc (M) dẫn tới hành vi (Y).",
      en: "Maps how external stimuli (X) shape internal cognitive/affective states (M) to trigger response (Y).",
      zh: "阐明外部刺激（X）如何作用于内在认知/情感状态（M）并触发行为反应（Y）。",
    },
  },
  {
    id: "SET",
    acronym: "SET",
    citation: "Blau (1964)",
    name: { vi: "Lý thuyết Trao đổi Xã hội", en: "Social Exchange Theory", zh: "社会交换理论" },
    domains: ["hr", "general"],
    summary: {
      vi: "Giải thích sự có đi có lại giữa tổ chức/lãnh đạo và nhân viên trong gắn kết và giữ chân nhân tài.",
      en: "Explains reciprocal obligations between leaders/organizations and employees driving retention.",
      zh: "解释组织/领导与员工之间的互惠交换机制如何驱动投入与留任。",
    },
  },
  {
    id: "JDR",
    acronym: "JD-R",
    citation: "Bakker & Demerouti (2007)",
    name: { vi: "Mô hình Đòi hỏi – Nguồn lực Công việc", en: "Job Demands–Resources Model", zh: "工作要求—资源模型" },
    domains: ["hr", "education"],
    summary: {
      vi: "Cân bằng giữa áp lực công việc (biến điều tiết) và nguồn lực hỗ trợ trong việc tạo động lực hay kiệt sức.",
      en: "Balances job demands against organizational/personal resources to explain engagement vs. burnout.",
      zh: "权衡工作压力（调节变量）与支持资源对工作投入或职业倦怠的影响。",
    },
  },
  {
    id: "DC",
    acronym: "DC / RBV",
    citation: "Teece et al. (1997); Barney (1991)",
    name: { vi: "Lý thuyết Năng lực Động", en: "Dynamic Capabilities View", zh: "动态能力理论" },
    domains: ["hr", "general", "ecommerce"],
    summary: {
      vi: "Giải thích cách doanh nghiệp cảm nhận, nắm bắt và tái cấu trúc nguồn lực số để thích ứng và chống chịu khủng hoảng.",
      en: "Explains how firms sense, seize, and reconfigure digital resources to build organizational resilience.",
      zh: "解释企业如何通过感知、捕捉与重构数字资源来构建组织韧性与竞争优势。",
    },
  },
];

export const LIT_STRATEGIES: { id: LitSearchStrategy; title: TriText; desc: TriText }[] = [
  {
    id: "systematic",
    title: { vi: "1. Tổng quan Hệ thống (Systematic · PRISMA)", en: "1. Systematic Review (PRISMA)", zh: "1. 系统文献综述（PRISMA）" },
    desc: {
      vi: "Kỳ vọng ở tạp chí Q1: chuỗi Boolean minh bạch trên Scopus/WoS, lọc 2 vòng & đánh giá chất lượng nghiêm ngặt.",
      en: "Expected in Q1 journals: transparent Boolean search on Scopus/WoS, dual screening & quality appraisal.",
      zh: "Q1 期刊的期望：Scopus/WoS 透明布尔检索、双轮筛选与严格质量评价。",
    },
  },
  {
    id: "scoping",
    title: { vi: "2. Tổng quan Phạm vi (Scoping · PRISMA-ScR / JBI)", en: "2. Scoping Review (PRISMA-ScR / JBI)", zh: "2. 范围综述（Scoping Review）" },
    desc: {
      vi: "Lập bản đồ khái niệm, ranh giới lĩnh vực và phát hiện khoảng trống cho các chủ đề mới hoặc đa ngành.",
      en: "Maps key concepts, boundaries, and evidence gaps for emerging or broad interdisciplinary topics.",
      zh: "绘制新兴或跨学科领域的核心概念图谱、边界与研究空白。",
    },
  },
  {
    id: "meta-analysis",
    title: { vi: "3. Phân tích Tổng hợp (Meta-Analysis)", en: "3. Meta-Analysis", zh: "3. 元分析（Meta-Analysis）" },
    desc: {
      vi: "Tổng hợp định lượng kích thước hiệu ứng (effect size r, d, β) từ hàng chục nghiên cứu thực nghiệm độc lập.",
      en: "Statistically pools effect sizes (r, d, β) across independent empirical studies to resolve disputes.",
      zh: "定量合并多项独立实证研究的效应量（r、d、β）以得出稳健结论。",
    },
  },
  {
    id: "bibliometric",
    title: { vi: "4. Trắc lượng Thư mục (Bibliometric · VOSviewer)", en: "4. Bibliometric Analysis (VOSviewer)", zh: "4. 文献计量分析（Bibliometric）" },
    desc: {
      vi: "Phân tích mạng đồng trích dẫn, cụm từ khóa và xu hướng phát triển trên quy mô hàng trăm–nghìn bài báo.",
      en: "Maps co-citation networks, keyword clusters, and intellectual evolution across hundreds of papers.",
      zh: "基于数百至数千篇文献绘制共被引网络、关键词聚类与演进趋势。",
    },
  },
  {
    id: "integrative",
    title: { vi: "5. Tổng quan Tích hợp (Integrative Review)", en: "5. Integrative Review", zh: "5. 整合性综述（Integrative Review）" },
    desc: {
      vi: "Kết hợp cả nghiên cứu thực nghiệm (định tính + định lượng) và lý thuyết để đề xuất khung khái niệm mới.",
      en: "Synthesizes diverse empirical and theoretical streams to generate a new conceptual framework.",
      zh: "融合定性、定量与理论文献，提炼并构建全新的概念框架。",
    },
  },
  {
    id: "narrative",
    title: { vi: "6. Tổng quan Tường thuật (Narrative Review)", en: "6. Narrative / Traditional Review", zh: "6. 叙事性综述（Narrative Review）" },
    desc: {
      vi: "Tổng hợp chọn lọc các công trình kinh điển và 3–5 năm gần đây để biện luận bối cảnh & khoảng trống.",
      en: "Synthesizes seminal theories and recent 3–5 year empirical papers to frame the study rationale.",
      zh: "精选奠基理论与近 3–5 年核心文献，论述研究背景与逻辑。",
    },
  },
  {
    id: "critical",
    title: { vi: "7. Tổng quan Phê bình / Nhanh (Critical / Rapid)", en: "7. Critical / Rapid Review", zh: "7. 批判性/快速综述（Critical/Rapid）" },
    desc: {
      vi: "Phản biện sâu các giả định lý thuyết mâu thuẫn hoặc tổng hợp nhanh phục vụ quyết định quản trị/chính sách.",
      en: "Critically evaluates contested theoretical assumptions or delivers rapid evidence for policy.",
      zh: "深入批判冲突的理论假设，或面向管理与政策提供快速证据综合。",
    },
  },
  {
    id: "adhoc",
    title: { vi: "8. Tìm rời rạc (Ad-hoc / Google — Rủi ro cao)", en: "8. Ad-hoc Search (Unstructured — High Risk)", zh: "8. 零散检索（缺乏系统标准——高风险）" },
    desc: {
      vi: "Tìm nhanh vài bài rời rạc không theo chuẩn — dễ bỏ sót bài Q1 quan trọng và bị phản biện đánh yếu.",
      en: "Unstructured lookup of a few papers — high risk of missing key Q1 evidence and reviewer rejection.",
      zh: "随意检索少量文献，极易遗漏核心 Q1 证据并遭到审稿人质疑。",
    },
  },
];

export const GAP_TYPES: { id: ResearchGapType; label: TriText; desc: TriText }[] = [
  {
    id: "mechanism",
    label: { vi: "1. Khoảng trống Lý thuyết & Cơ chế", en: "1. Theoretical / Mechanism Gap", zh: "1. 理论与作用机制空白" },
    desc: {
      vi: "Đã biết X → Y nhưng chưa mở được hộp đen trung gian/điều tiết hoặc chưa áp dụng lý thuyết mới.",
      en: "X → Y is known, yet mediating/moderating mechanisms or new theoretical lenses remain untested.",
      zh: "已知 X → Y，但中介/调节黑箱或新理论视角尚未得到检验。",
    },
  },
  {
    id: "paradox",
    label: { vi: "2. Khoảng trống Bằng chứng / Mâu thuẫn", en: "2. Evidence / Contradiction Gap", zh: "2. 证据冲突/悖论空白" },
    desc: {
      vi: "Các nghiên cứu trước cho kết quả trái chiều hoặc tồn tại nghịch lý (vd: cá nhân hóa vs. quyền riêng tư).",
      en: "Prior empirical studies yield conflicting findings or unresolved paradoxes.",
      zh: "既有实证研究结论相互矛盾，或存在尚未解决的理论悖论。",
    },
  },
  {
    id: "knowledge",
    label: { vi: "3. Khoảng trống Tri thức (Knowledge Gap)", en: "3. Knowledge Gap", zh: "3. 知识空白（Knowledge Gap）" },
    desc: {
      vi: "Hiện tượng/công nghệ mới nổi (vd: GenAI, Livestream) còn rất ít tri thức học thuật giải thích bản chất.",
      en: "Emerging phenomenon or technology where foundational scholarly understanding is still scarce.",
      zh: "新兴现象或技术领域尚缺乏系统的基础学术认知。",
    },
  },
  {
    id: "empirical",
    label: { vi: "4. Khoảng trống Thực nghiệm (Empirical Gap)", en: "4. Empirical Gap", zh: "4. 实证检验空白（Empirical Gap）" },
    desc: {
      vi: "Đã có mô hình khái niệm/đề xuất lý thuyết nhưng chưa được kiểm chứng bằng dữ liệu thực tế.",
      en: "Conceptual propositions exist in literature but lack empirical verification with real data.",
      zh: "文献中已有概念框架或理论命题，但尚未经过真实数据实证检验。",
    },
  },
  {
    id: "methodological",
    label: { vi: "5. Khoảng trống Phương pháp (Method Gap)", en: "5. Methodological Gap", zh: "5. 方法论空白（Method Gap）" },
    desc: {
      vi: "Các bài trước chỉ dùng 1 phương pháp đơn lẻ (cắt ngang/mô tả), cần Mixed Methods, Thực nghiệm hoặc Longitudinal.",
      en: "Prior work relied on single-method cross-sectional surveys; mixed, experimental, or longitudinal rigor is needed.",
      zh: "以往研究多依赖单一横截面问卷，需混合方法、实验或纵向设计加以突破。",
    },
  },
  {
    id: "practical",
    label: { vi: "6. Khoảng trống Thực tiễn – Hành động", en: "6. Practical-Knowledge Conflict Gap", zh: "6. 实践—知识冲突空白" },
    desc: {
      vi: "Thực tế vận hành tại doanh nghiệp/thị trường diễn biến khác xa với những gì lý thuyết hàn lâm giả định.",
      en: "Real-world professional practices diverge from what academic models predict.",
      zh: "企业或市场的现实运作与学术理论假设之间存在显著落差。",
    },
  },
  {
    id: "population",
    label: { vi: "7. Khoảng trống Đối tượng (Population Gap)", en: "7. Population Gap", zh: "7. 研究群体空白（Population Gap）" },
    desc: {
      vi: "Một nhóm đối tượng đặc thù (Gen Z, người cao tuổi, chủ doanh nghiệp SME...) chưa được khảo sát đầy đủ.",
      en: "Specific demographic or organizational cohorts remain under-researched in prior studies.",
      zh: "特定人群或组织群体（如 Z 世代、老年人、中小企业主）研究严重不足。",
    },
  },
  {
    id: "context",
    label: { vi: "8. Khoảng trống Bối cảnh / Địa lý", en: "8. Contextual / Geographic Gap", zh: "8. 情境与地理空白" },
    desc: {
      vi: "Lý thuyết được kiểm chứng ở phương Tây nhưng chưa rõ có đúng tại thị trường mới nổi / văn hóa Á Đông.",
      en: "Theories validated in Western markets remain untested in emerging economies or Asian cultural settings.",
      zh: "成熟理论多在西方市场验证，在新兴经济体或东亚文化情境中尚未检验。",
    },
  },
];

export interface LimitationOption {
  id: string;
  label: TriText;
  futureDirection: TriText;
}

export const LIMITATION_OPTIONS: LimitationOption[] = [
  {
    id: "cross-sectional",
    label: { vi: "Dữ liệu cắt ngang tại một thời điểm (Cross-sectional)", en: "Cross-sectional single-wave data", zh: "单一时间点横截面数据" },
    futureDirection: {
      vi: "Triển khai nghiên cứu theo chiều dọc (Longitudinal) hoặc thực nghiệm có đối chứng để khẳng định nhân quả.",
      en: "Conduct multi-wave longitudinal tracking or controlled experiments to establish causality.",
      zh: "后续采用多期纵向追踪或随机对照实验以强化因果推论。",
    },
  },
  {
    id: "sampling",
    label: { vi: "Chọn mẫu thuận tiện / giới hạn 1 khu vực địa lý", en: "Non-probability sampling / single geographic region", zh: "非概率便利抽样/单一地理区域" },
    futureDirection: {
      vi: "Mở rộng chọn mẫu phân tầng ngẫu nhiên sang nhiều đô thị loại hai và khu vực nông thôn.",
      en: "Expand via stratified random sampling across Tier-2 cities and rural regions.",
      zh: "扩展至二三线城市及农村地区，采用分层随机抽样提高代表性。",
    },
  },
  {
    id: "self-report",
    label: { vi: "Đo bằng ý định tự báo cáo, chưa đo hành vi thực tế", en: "Self-reported intention rather than actual behavior", zh: "依赖自陈意愿而非真实行为日志" },
    futureDirection: {
      vi: "Kết hợp dữ liệu nhật ký hành vi thực tế (clickstream, đơn hàng, dữ liệu HR) với khảo sát nhận thức.",
      en: "Combine behavioral log data (clickstream, actual purchases, HR records) with perceptual surveys.",
      zh: "将问卷感知数据与平台真实行为日志（点击、成交、绩效记录）相融合。",
    },
  },
  {
    id: "external-vars",
    label: { vi: "Chưa bao quát các biến ngoại sinh & biến điều tiết", en: "Omitted external predictors & boundary moderators", zh: "尚未纳入外部控制变量与调节变量" },
    futureDirection: {
      vi: "Bổ sung biến điều tiết (nhóm tuổi, thu nhập, loại ngành hàng) và biến kiểm soát nhân khẩu học.",
      en: "Incorporate multigroup moderators (age cohort, income, product risk) and demographic controls.",
      zh: "引入多群组调节变量（年龄代际、收入、品类风险）及人口学控制变量。",
    },
  },
];

/* -------------------------------------------------------------------------- */
/* 1. LOCAL NLP PROBLEM PARSER (VI / EN / ZH)                                 */
/* -------------------------------------------------------------------------- */

export function parseUserProblem(rawText: string, lang: SupportedLanguage): ParsedResearchProblem {
  const clean = rawText.trim();
  const lower = clean.toLowerCase();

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

  let factorX = pickTri(lang, preset.factorX);
  let outcomeY = pickTri(lang, preset.outcomeY);
  let population = pickTri(lang, preset.population);

  if (clean.length >= 12) {
    const viRel = clean.match(
      /(?:của|giữa)\s+([^,.;:]{4,55}?)\s+(?:đến|tới|với|lên|và)\s+([^,.;:]{4,55}?)(?:\s+(?:của|tại|ở|trên)\s+([^,.;:]{3,45}))?$/i,
    );
    const enRel = clean.match(
      /(?:how|of)\s+([^,.;:]{4,55}?)\s+(?:affects?|influences?|impacts?|drives?|shapes?|on|to)\s+([^,.;:]{4,55}?)(?:\s+(?:among|in|on|of)\s+([^,.;:]{3,45}))?$/i,
    );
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
    title: { vi: "1. Lý thuyết nền tảng (Grounded Theory)", en: "1. Grounded Theory", zh: "1. 扎根理论（Grounded Theory）" },
    desc: {
      vi: "Mã hóa Mở → Trục → Chọn lọc để xây dựng khung lý thuyết mới trực tiếp từ lời kể của người tham gia.",
      en: "Open → Axial → Selective coding to build a fresh conceptual framework directly from participant narratives.",
      zh: "通过开放式 → 主轴 → 选择性编码，直接从访谈资料中归纳新理论框架。",
    },
    methodTag: "Coding + Saturation",
  },
  {
    id: "phenomenology",
    title: { vi: "2. Hiện tượng học (Phenomenology)", en: "2. Phenomenology", zh: "2. 现象学研究（Phenomenology）" },
    desc: {
      vi: "Khám phá trải nghiệm sống thực tế và ý nghĩa chủ quan sâu sắc của cá nhân đối với hiện tượng nghiên cứu.",
      en: "Capture the lived experience and subjective meaning-making of individuals experiencing the phenomenon.",
      zh: "深入捕捉受访者对研究现象的亲身体验与主观意义建构。",
    },
    methodTag: "Lived Experience",
  },
  {
    id: "case-study",
    title: { vi: "3. Nghiên cứu Tình huống (Case Study)", en: "3. Case / Multiple-Case Study", zh: "3. 案例 / 多案例研究（Case Study）" },
    desc: {
      vi: "Phân tích sâu 1–6 doanh nghiệp/tình huống điển hình kết hợp phỏng vấn, quan sát và tài liệu nội bộ.",
      en: "In-depth cross-case analysis of 1–6 purposive cases combining interviews, observations, and archival data.",
      zh: "对 1–6 个典型案例进行深度跨案例对比，结合访谈、观察与档案三角验证。",
    },
    methodTag: "Cross-Case Triangulation",
  },
  {
    id: "ethnography",
    title: { vi: "4. Dân tộc học / Số (Ethnography & Netnography)", en: "4. Ethnography / Netnography", zh: "4. 民族志 / 网络民族志（Netnography）" },
    desc: {
      vi: "Hòa nhập quan sát thực địa hoặc cộng đồng mạng để hiểu văn hóa, thói quen và hành vi tự nhiên.",
      en: "Immersive field or online-community observation to understand cultural norms and natural behaviors.",
      zh: "沉浸式实地或网络社区观察，深入理解群体的文化规范与自然行为。",
    },
    methodTag: "Field & Digital Immersion",
  },
  {
    id: "narrative",
    title: { vi: "5. Nghiên cứu Tự sự (Narrative Research)", en: "5. Narrative Inquiry", zh: "5. 叙事研究（Narrative Inquiry）" },
    desc: {
      vi: "Thu thập và phân tích câu chuyện cuộc đời, hành trình khởi nghiệp hoặc nghề nghiệp theo dòng thời gian.",
      en: "Collect and interpret individual life stories, career trajectories, or turning points over time.",
      zh: "按时间脉络收集并阐释个人生命故事、创业历程或职业转折点。",
    },
    methodTag: "Story & Timeline Analysis",
  },
  {
    id: "thematic-content",
    title: { vi: "6. Phân tích Chủ đề / Nội dung (Thematic & Content)", en: "6. Thematic & Content Analysis", zh: "6. 主题与内容分析（Thematic/Content）" },
    desc: {
      vi: "Mã hóa hệ thống dữ liệu văn bản, bình luận khách hàng, báo cáo ESG hoặc bản ghi phỏng vấn bán cấu trúc.",
      en: "Systematically code interview transcripts, customer reviews, media texts, or ESG reports into themes.",
      zh: "对访谈文本、用户评论、媒体报道或 ESG 报告进行系统编码与主题提炼。",
    },
    methodTag: "Braun & Clarke 6-Phase",
  },
  {
    id: "focus-delphi",
    title: { vi: "7. Thảo luận Nhóm & Delphi (Focus Group / Delphi)", en: "7. Focus Group & Expert Delphi", zh: "7. 焦点小组与德尔菲法（Delphi）" },
    desc: {
      vi: "Thảo luận nhóm tương tác hoặc tham vấn chuyên gia nhiều vòng để đạt đồng thuận và hiệu chỉnh thang đo.",
      en: "Interactive group discussions or multi-round expert Delphi panels to reach consensus and refine scales.",
      zh: "通过焦点小组互动或多轮专家德尔菲法达成共识并修订测量量表。",
    },
    methodTag: "Group & Expert Consensus",
  },
  {
    id: "action-research",
    title: { vi: "8. Nghiên cứu Hành động (Action Research)", en: "8. Action Research", zh: "8. 行动研究（Action Research）" },
    desc: {
      vi: "Chu trình Lập kế hoạch → Can thiệp → Quan sát → Phản tư nhằm giải quyết trực tiếp bài toán tại tổ chức.",
      en: "Iterative Plan → Act → Observe → Reflect cycles solving real organizational problems collaboratively.",
      zh: "通过计划 → 行动 → 观察 → 反思循环，直接协同解决组织现实问题。",
    },
    methodTag: "Participatory Cycle",
  },
];

export const QUAN_DESIGNS: DesignSubOption[] = [
  {
    id: "pls-mediation",
    title: { vi: "Mô hình Trung gian Song song (PLS-SEM)", en: "Parallel Mediation Model (PLS-SEM)", zh: "并行中介模型（PLS-SEM）" },
    desc: {
      vi: "Mở hộp đen cơ chế: X tác động đến Y thông qua 3 biến trung gian tâm lý/nhận thức; chạy Bootstrap 2.000 mẫu.",
      en: "Open the causal black box: X influences Y through 3 parallel mediators tested via 2,000-resample Bootstrap.",
      zh: "打开因果黑箱：X 通过 3 个并行中介影响 Y，采用 2,000 次 Bootstrap 抽样检验。",
    },
    methodTag: "PLS-SEM + Bootstrap",
  },
  {
    id: "moderation",
    title: { vi: "Mô hình Điều tiết (Moderation / PROCESS)", en: "Moderation Interaction Model (PROCESS)", zh: "调节效应模型（PROCESS）" },
    desc: {
      vi: "Tìm 'điều kiện biên': Tác động của X lên Y mạnh lên hay yếu đi khi có biến điều tiết W?",
      en: "Find boundary conditions: Does X → Y strengthen or weaken across levels of moderator W?",
      zh: "识别边界条件：在调节变量 W 的不同水平下，X → Y 的效应是增强还是减弱？",
    },
    methodTag: "Interaction Slope Test",
  },
  {
    id: "experiment",
    title: { vi: "Thực nghiệm A/B (Between-Subjects ANOVA)", en: "Scenario Experiment (A/B ANOVA)", zh: "情景实验（组间 ANOVA）" },
    desc: {
      vi: "Phân bổ ngẫu nhiên người tham gia vào Nhóm Can thiệp (X cao) vs. Nhóm Đối chứng (X thấp) để chứng minh nhân quả.",
      en: "Randomly assign participants to Treatment (High X) vs. Control (Low X) scenarios for strong causal inference.",
      zh: "将受试者随机分配至实验组（高 X）与对照组（低 X），提供强因果推断证据。",
    },
    methodTag: "RCT / ANOVA",
  },
];

export const MIXED_DESIGNS: DesignSubOption[] = [
  {
    id: "exploratory-seq",
    title: { vi: "Tuần tự Khám phá (QUAL → QUAN)", en: "Exploratory Sequential (QUAL → QUAN)", zh: "探索性序列设计（QUAL → QUAN）" },
    desc: {
      vi: "Pha 1 phỏng vấn chuyên gia/người dùng để hiệu chỉnh thang đo → Pha 2 khảo sát định lượng PLS-SEM.",
      en: "Phase 1 interviews refine scales & constructs → Phase 2 quantitative PLS-SEM survey validates the model.",
      zh: "第 1 阶段通过访谈修订量表与构念 → 第 2 阶段开展大样本 PLS-SEM 定量检验。",
    },
    methodTag: "QUAL → Scale → PLS-SEM",
  },
  {
    id: "explanatory-seq",
    title: { vi: "Tuần tự Giải thích (QUAN → QUAL)", en: "Explanatory Sequential (QUAN → QUAL)", zh: "解释性序列设计（QUAN → QUAL）" },
    desc: {
      vi: "Pha 1 chạy khảo sát định lượng → Pha 2 phỏng vấn sâu để giải thích TẠI SAO có giả thuyết bị bác bỏ.",
      en: "Phase 1 quantitative survey → Phase 2 follow-up interviews explain WHY specific hypotheses failed.",
      zh: "第 1 阶段定量检验 → 第 2 阶段深度访谈，专门解释为何部分假设未通过。",
    },
    methodTag: "PLS-SEM → Explain Nulls",
  },
  {
    id: "convergent",
    title: { vi: "Hội tụ Song song (QUAL + QUAN)", en: "Convergent Parallel (QUAL + QUAN)", zh: "收敛并行设计（QUAL + QUAN）" },
    desc: {
      vi: "Thu thập đồng thời dữ liệu phỏng vấn và khảo sát, sau đó đối chiếu hội tụ (Joint Display).",
      en: "Collect qualitative and quantitative data concurrently, then merge via a Joint Display for triangulation.",
      zh: "同步收集访谈与问卷数据，通过联合展示表（Joint Display）进行交叉验证。",
    },
    methodTag: "Parallel Triangulation",
  },
];

/* -------------------------------------------------------------------------- */
/* 3. CASCADING 8-STEP SIMULATION ENGINE                                      */
/* -------------------------------------------------------------------------- */

export interface SimulationConfig {
  problem: ParsedResearchProblem;
  track: ResearchTrack;
  // Step 1C: RO-RQ Alignment
  activeObjectiveIds: string[];
  // Step 2: Lit Review & Theories
  litStrategy: LitSearchStrategy;
  gapType: ResearchGapType;
  selectedTheories: string[];
  // Step 3: Design & Pre-registration
  qualDesign: QualDesignId;
  quanDesign: QuanDesignId;
  mixedDesign: MixedDesignId;
  preRegistered: boolean;
  isModelAssembled: boolean;
  // Step 4: Instrument & Ethics
  qualProbes: number;
  qualTriangulation: boolean;
  qualMemberCheck: boolean;
  itemsPerConstruct: number;
  likertPoints: 5 | 7;
  screeningCount: number;
  pilotReview: boolean;
  ethicsConsent: boolean;
  ethicsAnonymity: boolean;
  aiDisclosure: boolean;
  // Step 5: Sampling & Pre-analysis
  qualSampleN: number;
  qualSaturationRule: boolean;
  verbatimTranscription: boolean;
  quanSampleN: number;
  cleaningRigor: CleaningRigor;
  // Step 7: Limitations acknowledged
  acknowledgedLimitations: string[];
}

export interface SimulatedPathResult {
  id: string;
  label: string;
  expectedSign: "+" | "-";
  pathType: "direct" | "indirect";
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
  minRecommendedN: number;
  processLabel: TriText;
  deliverableTitle: TriText;
  deliverableSummary: TriText;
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
  meanScore: number;
  skewnessRange: string;
  missingPct: number;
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
  litArtifact: { title: TriText; summary: TriText };
  gapResolution: TriText;
  rigorScore: number;
  grade: "A" | "B" | "C" | "D";
  publicationTier: TriText;
  reviewerNotes: { type: "strength" | "warning" | "critical"; text: TriText }[];
}

export const QUAL_PROCESS_LABELS: Record<QualDesignId, TriText> = {
  grounded: { vi: "Mã hóa Mở → Trục → Chọn lọc", en: "Open → Axial → Selective Coding", zh: "开放 → 主轴 → 选择性编码" },
  phenomenology: { vi: "Tách định kiến → Bản chất trải nghiệm", en: "Bracketing → Lived Essences", zh: "悬置预设 → 提炼体验本质" },
  "case-study": { vi: "Phân tích Nội & Chéo Đa tình huống", en: "Within- & Cross-Case Analysis", zh: "案例内与跨案例对比分析" },
  ethnography: { vi: "Quan sát Tham dự & Ghi chép Thực địa", en: "Field Immersion & Ethnographic Notes", zh: "参与式观察与田野笔记" },
  narrative: { vi: "Tái cấu trúc Câu chuyện & Dòng thời gian", en: "Restorying & Chronological Arc", zh: "叙事重构与时间轴分析" },
  "thematic-content": { vi: "Phân tích Chủ đề 6 bước (Braun & Clarke)", en: "6-Phase Thematic Coding", zh: "六步主题编码分析" },
  "focus-delphi": { vi: "Đồng thuận Nhóm / Chuyên gia Nhiều vòng", en: "Multi-Round Consensus Panel", zh: "多轮焦点小组/德尔菲共识" },
  "action-research": { vi: "Chu trình Can thiệp → Quan sát → Phản tư", en: "Plan → Act → Observe → Reflect", zh: "计划 → 行动 → 观察 → 反思循环" },
};

const QUAL_DELIVERABLES: Record<QualDesignId, { title: TriText; summary: TriText }> = {
  grounded: {
    title: { vi: "Sản phẩm đặc thù: Khung Lý thuyết Nền tảng (Substantive Theory)", en: "Deliverable: Substantive Grounded Theory Model", zh: "专属产出：实质性扎根理论框架" },
    summary: { vi: "Hình thành hệ thống mệnh đề lý thuyết mới từ dữ liệu thực địa thay vì áp đặt mô hình cũ.", en: "Generates novel theoretical propositions inductively from field narratives.", zh: "从田野资料中自下而上归纳出新的理论命题与核心类属。" },
  },
  phenomenology: {
    title: { vi: "Sản phẩm đặc thù: Mô tả Bản chất Trải nghiệm Sống (Essence)", en: "Deliverable: Essence of Lived Experience", zh: "专属产出：亲身体验本质结构描述" },
    summary: { vi: "Tái hiện sâu sắc cảm xúc, rào cản tâm lý và ý nghĩa chủ quan của người tham gia.", en: "Captures deep emotional, cognitive, and subjective meaning-making.", zh: "深度还原受访者的主观意义建构与情感体验本质。" },
  },
  "case-study": {
    title: { vi: "Sản phẩm đặc thù: Ma trận So sánh Chéo Đa tình huống", en: "Deliverable: Cross-Case Replication Matrix", zh: "专属产出：多案例跨案例对比矩阵" },
    summary: { vi: "Đối chiếu điểm tương đồng & khác biệt giữa các tổ chức/nhóm điển hình kèm kiểm chứng tài liệu.", en: "Contrasts literal and theoretical replication patterns across purposive cases.", zh: "对比不同典型案例间的共性与差异规律，并辅以档案三角验证。" },
  },
  ethnography: {
    title: { vi: "Sản phẩm đặc thù: Chân dung Văn hóa & Hành vi Tự nhiên", en: "Deliverable: Cultural & Behavioral Portrait", zh: "专属产出：群体文化与自然行为画像" },
    summary: { vi: "Phác họa quy tắc ngầm, nghi thức tương tác và hành vi thực tế trong môi trường tự nhiên/số.", en: "Documents tacit norms, rituals, and organic practices in situ.", zh: "呈现真实或网络社区中的隐性规范、互动习惯与文化脉络。" },
  },
  narrative: {
    title: { vi: "Sản phẩm đặc thù: Bản đồ Hành trình Tự sự & Điểm ngoặt", en: "Deliverable: Chronological Narrative Arc", zh: "专属产出：时间轴叙事轨迹与关键转折点" },
    summary: { vi: "Trình bày chuỗi biến cố, quyết định bước ngoặt và sự chuyển hóa nhận thức theo thời gian.", en: "Maps key turning points, epiphanies, and identity shifts across time.", zh: "沿时间脉络揭示关键事件、决策转折与认知演变历程。" },
  },
  "thematic-content": {
    title: { vi: "Sản phẩm đặc thù: Bản đồ Chủ đề & Tần suất Mã (Thematic Map)", en: "Deliverable: Hierarchical Thematic Map & Codebook", zh: "专属产出：层级主题图谱与编码频次表" },
    summary: { vi: "Hệ thống hóa chủ đề bậc 1 – bậc 2 từ văn bản, bình luận hoặc bản ghi phỏng vấn.", en: "Organizes first- and second-order themes with transparent coding frequencies.", zh: "将访谈或文本资料系统归类为一阶、二阶主题与核心维度。" },
  },
  "focus-delphi": {
    title: { vi: "Sản phẩm đặc thù: Bảng Đồng thuận Chuyên gia & Thang đo Hiệu chỉnh", en: "Deliverable: Expert Consensus & Refined Scale", zh: "专属产出：专家共识表与修订量表" },
    summary: { vi: "Tổng hợp góp ý chuyên gia/người dùng để loại câu hỏi mơ hồ và chuẩn hóa thuật ngữ bối cảnh.", en: "Synthesizes expert & user consensus to eliminate ambiguous items before survey launch.", zh: "汇总多轮专家与用户意见，消除题项歧义并完成情境本土化。" },
  },
  "action-research": {
    title: { vi: "Sản phẩm đặc thù: Báo cáo Chu trình Cải tiến Thực tiễn", en: "Deliverable: Iterative Intervention & Reflection Report", zh: "专属产出：组织干预与反思改进报告" },
    summary: { vi: "Đo lường thay đổi trước–sau can thiệp ngay trong tổ chức và rút bài học phản tư.", en: "Documents pre/post organizational improvements and participatory lessons learned.", zh: "记录组织内部干预前后的实际改善成效与参与式反思经验。" },
  },
};
function topicSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

// Accurate two-tailed p-value from |t| (normal approximation for large df, Abramowitz & Stegun 7.1.26)
function twoTailedPValue(absT: number): number {
  const z = Math.abs(absT);
  const t = 1 / (1 + 0.2316419 * z);
  const poly =
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  const pdf = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  const oneTail = pdf * poly;
  return Number(Math.max(0.0001, Math.min(1, 2 * oneTail)).toFixed(4));
}

export function runCascadingSimulation(cfg: SimulationConfig): SimulationResult {
  const seed = topicSeed(`${cfg.problem.factorX}|${cfg.problem.outcomeY}`);
  const jitter = (seed - 0.5) * 0.06;

  let qualOut: QualSimulationOutput | undefined;
  let quanOut: QuanSimulationOutput | undefined;
  const reviewerNotes: { type: "strength" | "warning" | "critical"; text: TriText }[] = [];

  /* -------------------- STEP 1C: RO–RQ ALIGNMENT AUDIT -------------------- */
  if (cfg.activeObjectiveIds.length < 4) {
    reviewerNotes.push({
      type: "warning",
      text: {
        vi: `Phản biện Mục tiêu–Câu hỏi (Bước 1C): Chỉ kích hoạt ${cfg.activeObjectiveIds.length}/4 cặp RO–RQ. Nên bao phủ đủ 4 lớp (Lý thuyết, Tác động, Cơ chế, Hàm ý) để đảm bảo tính nhất quán.`,
        en: `RO–RQ Alignment Warning (Step 1C): Only ${cfg.activeObjectiveIds.length}/4 RO–RQ pairs active. Cover all 4 layers (Theory, Effects, Mechanism, Implications).`,
        zh: `目标—问题对齐提示（第 1C 步）：仅启用 ${cfg.activeObjectiveIds.length}/4 组 RO–RQ，建议涵盖全部 4 层以确保逻辑闭环。`,
      },
    });
  }

  /* -------------------- STEP 2: LIT REVIEW, GAP FIT & THEORY AUDIT -------------------- */
  if (cfg.selectedTheories.length === 0) {
    reviewerNotes.push({
      type: "critical",
      text: {
        vi: "Phản biện Lý thuyết (Bước 2C): Bạn chưa chọn lý thuyết nền nào — mô hình dễ bị đánh trượt vì 'thiếu cơ sở lý thuyết' (Under-theorized).",
        en: "Theory Critique (Step 2C): Zero foundational theories selected — reviewers will flag this as under-theorized.",
        zh: "理论审稿意见（第 2C 步）：未选择任何基础理论，极易被审稿人以“缺乏理论支撑”拒稿。",
      },
    });
  } else {
    const litLabel =
      cfg.litStrategy === "systematic"
        ? "PRISMA Systematic"
        : cfg.litStrategy === "meta-analysis"
          ? "Meta-Analysis"
          : cfg.litStrategy === "scoping"
            ? "Scoping (PRISMA-ScR)"
            : cfg.litStrategy === "bibliometric"
              ? "Bibliometric"
              : cfg.litStrategy === "integrative"
                ? "Integrative"
                : cfg.litStrategy === "critical"
                  ? "Critical"
                  : cfg.litStrategy === "narrative"
                    ? "Narrative"
                    : "Ad-hoc";
    reviewerNotes.push({
      type: "strength",
      text: {
        vi: `Nền tảng lý thuyết rõ ràng (${cfg.selectedTheories.join(", ")}) kết hợp chiến lược tổng quan ${litLabel}.`,
        en: `Solid theoretical grounding (${cfg.selectedTheories.join(", ")}) paired with ${litLabel} literature review.`,
        zh: `理论基础扎实（${cfg.selectedTheories.join("、")}），结合 ${litLabel} 文献综述策略。`,
      },
    });
  }

  if (cfg.litStrategy === "adhoc") {
    reviewerNotes.push({
      type: "critical",
      text: {
        vi: "Phản biện Tổng quan (Bước 2A): Tìm tài liệu rời rạc (Ad-hoc) dễ bỏ sót bài Q1 quan trọng và bị phản biện đánh yếu ngay vòng sơ loại.",
        en: "Lit Review Blocker (Step 2A): Ad-hoc searching misses key Q1 evidence and triggers desk-rejection risk.",
        zh: "综述拦截项（第 2A 步）：零散检索易遗漏核心 Q1 文献，初审拒稿风险高。",
      },
    });
  }

  // Gap <-> Methodological Alignment Check
  const gapAligned =
    (cfg.gapType === "mechanism" && cfg.track !== "qualitative" && cfg.quanDesign === "pls-mediation") ||
    (cfg.gapType === "paradox" && (cfg.quanDesign === "moderation" || cfg.track === "mixed")) ||
    (cfg.gapType === "methodological" && (cfg.track === "mixed" || cfg.quanDesign === "experiment")) ||
    ((cfg.gapType === "knowledge" || cfg.gapType === "practical") && (cfg.track === "qualitative" || cfg.track === "mixed")) ||
    cfg.gapType === "context" ||
    cfg.gapType === "population" ||
    cfg.gapType === "empirical";

  if (!gapAligned) {
    reviewerNotes.push({
      type: "warning",
      text: {
        vi: `Phản biện Khớp nối Gap–Phương pháp (Bước 2B ↔ 3): Loại khoảng trống "${cfg.gapType}" sẽ thuyết phục hơn nhiều nếu chọn đúng thiết kế tương ứng (VD: Methodological Gap → Mixed Methods/Thực nghiệm; Mechanism Gap → PLS-SEM Trung gian).`,
        en: `Gap–Method Fit Tip (Step 2B ↔ 3): Your "${cfg.gapType}" gap aligns more strongly with a matching design (e.g., Methodological → Mixed/Experiment; Mechanism → Mediation).`,
        zh: `空白—方法匹配建议（第 2B ↔ 3 步）：所选“${cfg.gapType}”空白与对应设计（如方法空白配混合/实验，机制空白配中介）契合度更高。`,
      },
    });
  }

  /* -------------------- STEP 4: ETHICS AUDIT -------------------- */
  if (!cfg.ethicsConsent || !cfg.ethicsAnonymity) {
    reviewerNotes.push({
      type: "critical",
      text: {
        vi: "Phản biện Đạo đức (Bước 4B): Thiếu Đồng thuận tham gia (Informed Consent) hoặc Cam kết ẩn danh — vi phạm chuẩn đạo đức nghiên cứu và làm tăng sai lệch kỳ vọng xã hội.",
        en: "Ethics Blocker (Step 4B): Missing Informed Consent or Anonymity violates IRB standards and inflates Social Desirability Bias.",
        zh: "伦理拦截项（第 4B 步）：缺少知情同意或匿名承诺，不符合科研伦理规范且易放大社会期许偏差。",
      },
    });
  }

  /* -------------------- QUALITATIVE SIMULATION (ALL 8 DESIGNS) -------------------- */
  if (cfg.track === "qualitative" || cfg.track === "mixed") {
    // Design-specific methodological benchmarks (Creswell & Poth; Guest et al., 2006)
    const qualSpecs: Record<
      QualDesignId,
      { minN: number; decay: number; baseKappa: number; needsTriangulation: boolean; needsMemberCheck: boolean }
    > = {
      grounded: { minN: 15, decay: 0.17, baseKappa: 0.6, needsTriangulation: false, needsMemberCheck: true },
      phenomenology: { minN: 8, decay: 0.28, baseKappa: 0.62, needsTriangulation: false, needsMemberCheck: true },
      "case-study": { minN: 6, decay: 0.3, baseKappa: 0.64, needsTriangulation: true, needsMemberCheck: false },
      ethnography: { minN: 12, decay: 0.2, baseKappa: 0.59, needsTriangulation: true, needsMemberCheck: true },
      narrative: { minN: 5, decay: 0.35, baseKappa: 0.63, needsTriangulation: false, needsMemberCheck: true },
      "thematic-content": { minN: 12, decay: 0.22, baseKappa: 0.65, needsTriangulation: false, needsMemberCheck: false },
      "focus-delphi": { minN: 10, decay: 0.25, baseKappa: 0.68, needsTriangulation: false, needsMemberCheck: true },
      "action-research": { minN: 10, decay: 0.24, baseKappa: 0.61, needsTriangulation: true, needsMemberCheck: true },
    };
    const spec = qualSpecs[cfg.qualDesign] || qualSpecs.grounded;
    const n = cfg.qualSampleN;
    const curve: { interview: number; newCodes: number; cumulativeThemes: number }[] = [];
    let cum = 0;
    let satAt: number | null = null;
    const baseRichness = cfg.qualProbes >= 8 ? 1 : 0.72;

    for (let i = 1; i <= n; i++) {
      const rawNew = Math.max(0, Math.round(8.5 * baseRichness * Math.exp(-spec.decay * (i - 1))));
      cum += rawNew;
      curve.push({ interview: i, newCodes: rawNew, cumulativeThemes: cum });
      if (rawNew === 0 && satAt === null && i >= Math.max(4, spec.minN - 3)) {
        satAt = i;
      }
    }

    const kappa = Number(
      Math.min(
        0.95,
        spec.baseKappa +
          (cfg.qualMemberCheck ? 0.12 : 0) +
          (cfg.qualTriangulation ? 0.1 : 0) +
          (cfg.verbatimTranscription ? 0.08 : 0) +
          (cfg.qualProbes >= 8 ? 0.04 : 0),
      ).toFixed(2),
    );

    const credibility = Math.min(
      100,
      40 +
        (cfg.qualMemberCheck ? 22 : 0) +
        (cfg.qualTriangulation ? 18 : 0) +
        (cfg.verbatimTranscription ? 12 : 0) +
        (cfg.qualProbes >= 8 ? 8 : 0),
    );
    const transferability = Math.min(
      100,
      40 + Math.min(35, Math.round((n / spec.minN) * 30)) + (cfg.qualTriangulation ? 18 : 8),
    );
    const dependability = Math.min(
      100,
      45 + (cfg.qualSaturationRule ? 22 : 0) + (cfg.qualTriangulation ? 18 : 0) + (cfg.verbatimTranscription ? 15 : 0),
    );
    const confirmability = Math.min(100, 45 + (cfg.qualMemberCheck ? 28 : 0) + (cfg.qualTriangulation ? 22 : 0));

    const qualWarnings: TriText[] = [];
    if (n < spec.minN && !satAt) {
      qualWarnings.push({
        vi: `Cỡ mẫu định tính (n = ${n}) thấp hơn ngưỡng khuyến nghị cho thiết kế "${cfg.qualDesign}" (n ≥ ${spec.minN}) — chưa chạm điểm bão hòa dữ liệu.`,
        en: `Qualitative sample (n = ${n}) is below the benchmark for "${cfg.qualDesign}" (n ≥ ${spec.minN}) — saturation not yet reached.`,
        zh: `定性样本量（n = ${n}）低于“${cfg.qualDesign}”设计的推荐阈值（n ≥ ${spec.minN}），尚未达到理论饱和。`,
      });
    }
    if (!cfg.verbatimTranscription) {
      qualWarnings.push({
        vi: "Chưa gỡ băng nguyên văn (Verbatim Transcription) — dễ bỏ sót sắc thái ngôn ngữ và giảm Cohen's κ.",
        en: "Skipping Verbatim Transcription lowers coding fidelity and Cohen's κ.",
        zh: "未采用逐字稿转录，降低了编码保真度与 Cohen's κ。",
      });
    }
    if ((spec.needsTriangulation && !cfg.qualTriangulation) || (spec.needsMemberCheck && !cfg.qualMemberCheck)) {
      qualWarnings.push({
        vi: `Thiết kế "${cfg.qualDesign}" đặc biệt yêu cầu ${spec.needsTriangulation && !cfg.qualTriangulation ? "Kiểm chứng chéo (Triangulation)" : "Xác nhận người tham gia (Member Checking)"} để đảm bảo độ tin cậy.`,
        en: `Design "${cfg.qualDesign}" strongly relies on ${spec.needsTriangulation && !cfg.qualTriangulation ? "Source Triangulation" : "Member Checking"} for trustworthiness.`,
        zh: `“${cfg.qualDesign}”设计高度依赖${spec.needsTriangulation && !cfg.qualTriangulation ? "三角验证（Triangulation）" : "成员核查（Member Checking）"}以保障可信度。`,
      });
    }

    qualOut = {
      minRecommendedN: spec.minN,
      processLabel: QUAL_PROCESS_LABELS[cfg.qualDesign] || QUAL_PROCESS_LABELS.grounded,
      deliverableTitle: (QUAL_DELIVERABLES[cfg.qualDesign] || QUAL_DELIVERABLES.grounded).title,
      deliverableSummary: (QUAL_DELIVERABLES[cfg.qualDesign] || QUAL_DELIVERABLES.grounded).summary,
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

    const ethicsPenalty = (!cfg.ethicsConsent ? 5 : 0) + (!cfg.ethicsAnonymity ? 6 : 0);
    const estimatedDropoutPct = Math.min(
      40,
      Math.max(8, Math.round(6 + totalItems * 0.45 - (cfg.pilotReview ? 3 : 0) + ethicsPenalty * 0.5)),
    );
    const minRequiredN =
      cfg.quanDesign === "pls-mediation" ? 155 : cfg.quanDesign === "moderation" ? 120 : 128;
    const rawNeededN = Math.ceil(cfg.quanSampleN / (1 - estimatedDropoutPct / 100));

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
      Math.min(72, Math.max(24, 34.1 + cleanPenalty * 23.5 + ethicsPenalty * 0.8 - cfg.screeningCount * 1.1)).toFixed(1),
    );
    const maxVif = Number(Math.min(4.8, Math.max(1.15, 1.41 + cleanPenalty * 1.9)).toFixed(2));
    const srmr = Number(
      Math.min(0.115, Math.max(0.048, 0.064 + cleanPenalty * 0.032 + (cfg.quanSampleN < 100 ? 0.014 : 0))).toFixed(3),
    );
    const meanScore = Number((2.65 + (cfg.likertPoints === 7 ? 1.1 : 0) + jitter * 2).toFixed(2));
    const skewnessRange = cfg.cleaningRigor === "none" ? "-2.45 to +2.81" : "-0.85 to +0.57";
    const missingPct = cfg.cleaningRigor === "strict" ? 0.0 : cfg.cleaningRigor === "moderate" ? 1.8 : 7.4;

    const measurementPassed =
      cronbachAlpha >= 0.7 && ave >= 0.5 && maxHtmt < 0.85 && harmanCmbPct < 50 && maxVif < 3.0 && srmr < 0.08;

    const seScale = Math.sqrt(318 / Math.max(35, cfg.quanSampleN)) * (1 + cleanPenalty * 0.42);
    const [m1, m2, m3] = cfg.problem.suggestedMediators;
    const X = cfg.problem.factorX;
    const Y = cfg.problem.outcomeY;
    const W = cfg.problem.suggestedModerator;

    const makePath = (
      id: string,
      label: string,
      trueBeta: number,
      baseSe: number,
      expectedSign: "+" | "-" = "+",
      pathType: "direct" | "indirect" = "direct",
    ): SimulatedPathResult => {
      const signedJitter = Math.abs(trueBeta) > 0.05 ? jitter * (trueBeta >= 0 ? 1 : -1) : 0;
      const beta = Number((trueBeta + signedJitter).toFixed(3));
      const se = Number((baseSe * seScale).toFixed(3));
      const tStat = Number((Math.abs(beta) / Math.max(0.01, se)).toFixed(3));
      const pValue = twoTailedPValue(tStat);
      const ciLow = Number((beta - 1.96 * se).toFixed(3));
      const ciHigh = Number((beta + 1.96 * se).toFixed(3));
      const supported = pValue < 0.05 && !(ciLow <= 0 && ciHigh >= 0);
      const isType2Warning = Math.abs(trueBeta) >= 0.18 && !supported;
      return { id, label, expectedSign, pathType, beta, se, tStat, pValue, ciLow, ciHigh, supported, isType2Warning };
    };

    const isNegativeOutcome = /burnout|kiệt sức|nghỉ việc|turnover|倦怠|离职/i.test(Y);

    let paths: SimulatedPathResult[] = [];
    if (cfg.quanDesign === "pls-mediation") {
      const p1 = makePath("H1", `${X} → ${m1}`, 0.4, 0.052, "+", "direct");
      const p2 = makePath("H2", `${X} → ${m2}`, 0.338, 0.049, "+", "direct");
      const p3 = makePath("H3", `${X} → ${m3}`, 0.49, 0.045, "+", "direct");
      const b4 = isNegativeOutcome ? -0.298 : 0.298;
      const p4 = makePath("H4", `${m1} → ${Y}`, b4, 0.065, isNegativeOutcome ? "-" : "+", "direct");
      const p5 = makePath("H5", `${m2} → ${Y}`, -0.017, 0.056, "+", "direct");
      const p6 = makePath("H6", `${m3} → ${Y}`, 0.248, 0.065, "+", "direct");

      // Exact Sobel/Bootstrap Indirect Mediation Paths (H7a, H7b, H7c)
      const ind1Beta = Number((p1.beta * p4.beta).toFixed(3));
      const ind1Se = Number(Math.sqrt(p1.beta * p1.beta * p4.se * p4.se + p4.beta * p4.beta * p1.se * p1.se).toFixed(3));
      const ind2Beta = Number((p2.beta * p5.beta).toFixed(3));
      const ind2Se = Number(Math.sqrt(p2.beta * p2.beta * p5.se * p5.se + p5.beta * p5.beta * p2.se * p2.se).toFixed(3));
      const ind3Beta = Number((p3.beta * p6.beta).toFixed(3));
      const ind3Se = Number(Math.sqrt(p3.beta * p3.beta * p6.se * p6.se + p6.beta * p6.beta * p3.se * p3.se).toFixed(3));

      const buildIndirect = (
        id: string,
        label: string,
        beta: number,
        se: number,
        sign: "+" | "-",
      ): SimulatedPathResult => {
        const tStat = Number((Math.abs(beta) / Math.max(0.008, se)).toFixed(3));
        const pValue = twoTailedPValue(tStat);
        const ciLow = Number((beta - 1.96 * se).toFixed(3));
        const ciHigh = Number((beta + 1.96 * se).toFixed(3));
        const supported = pValue < 0.05 && !(ciLow <= 0 && ciHigh >= 0);
        return {
          id,
          label,
          expectedSign: sign,
          pathType: "indirect",
          beta,
          se,
          tStat,
          pValue,
          ciLow,
          ciHigh,
          supported,
          isType2Warning: Math.abs(beta) >= 0.09 && !supported,
        };
      };

      paths = [
        p1,
        p2,
        p3,
        p4,
        p5,
        p6,
        buildIndirect("H7a", `${X} → ${m1} → ${Y}`, ind1Beta, ind1Se, isNegativeOutcome ? "-" : "+"),
        buildIndirect("H7b", `${X} → ${m2} → ${Y}`, ind2Beta, ind2Se, "+"),
        buildIndirect("H7c", `${X} → ${m3} → ${Y}`, ind3Beta, ind3Se, "+"),
      ];
    } else if (cfg.quanDesign === "moderation") {
      if (isNegativeOutcome) {
        paths = [
          makePath("H1", `${X} → ${Y}`, -0.265, 0.058, "-", "direct"),
          makePath("H2", `${W} → ${Y}`, 0.312, 0.062, "+", "direct"),
          makePath("H3", `${X} × ${W} → ${Y}`, 0.228, 0.068, "+", "direct"),
        ];
      } else {
        paths = [
          makePath("H1", `${X} → ${Y}`, 0.342, 0.058, "+", "direct"),
          makePath("H2", `${W} → ${Y}`, -0.185, 0.062, "-", "direct"),
          makePath("H3", `${X} × ${W} → ${Y}`, -0.214, 0.068, "-", "direct"),
        ];
      }
    } else {
      paths = [
        makePath("H1", `Treatment (${X} High vs Low) → ${Y}`, 0.385, 0.064, "+", "direct"),
        makePath("H2", `Manipulation Check (${X})`, 0.56, 0.048, "+", "direct"),
      ];
    }

    const r2Y = Number(Math.min(0.48, Math.max(0.11, 0.224 - cleanPenalty * 0.06 + (cfg.pilotReview ? 0.02 : 0))).toFixed(3));

    const quanWarnings: TriText[] = [];
    if (cfg.quanSampleN < minRequiredN) {
      quanWarnings.push({
        vi: `Cỡ mẫu N = ${cfg.quanSampleN} thấp hơn ngưỡng tối thiểu (${minRequiredN}). Sai số chuẩn SE tăng mạnh, gây Lỗi loại II (bác bỏ oan giả thuyết đúng)!`,
        en: `Sample size N = ${cfg.quanSampleN} is below minimum (${minRequiredN}). Inflated SE causes Type II errors!`,
        zh: `样本量 N = ${cfg.quanSampleN} 低于最低要求（${minRequiredN}），标准误扩大易导致第 II 类错误！`,
      });
      reviewerNotes.push({
        type: "critical",
        text: {
          vi: `Phản biện Cỡ mẫu (Bước 5): N = ${cfg.quanSampleN} thiếu lực thống kê (yêu cầu ≥ ${minRequiredN}).`,
          en: `Power Critique (Step 5): N = ${cfg.quanSampleN} is underpowered (requires ≥ ${minRequiredN}).`,
          zh: `样本量审稿意见（第 5 步）：N = ${cfg.quanSampleN} 统计检验力不足（需 ≥ ${minRequiredN}）。`,
        },
      });
    } else {
      reviewerNotes.push({
        type: "strength",
        text: {
          vi: `Cỡ mẫu N = ${cfg.quanSampleN} đáp ứng tốt lực thống kê (≥ ${minRequiredN}) và kiểm tra giả định sạch.`,
          en: `Sample size N = ${cfg.quanSampleN} comfortably meets power (≥ ${minRequiredN}).`,
          zh: `样本量 N = ${cfg.quanSampleN} 充分满足统计检验力要求（≥ ${minRequiredN}）。`,
        },
      });
    }

    if (cfg.cleaningRigor === "none") {
      quanWarnings.push({
        vi: `Bỏ qua làm sạch dữ liệu khiến Harman CMB = ${harmanCmbPct}% (> 50%), HTMT = ${maxHtmt} (> 0,85) và Skewness vượt ±2!`,
        en: `Skipping cleaning drove Harman CMB to ${harmanCmbPct}% (> 50%), HTMT to ${maxHtmt} (> 0.85), and Skewness beyond ±2!`,
        zh: `跳过清洗导致 Harman CMB 达 ${harmanCmbPct}%（> 50%），HTMT 达 ${maxHtmt}（> 0.85）且偏度超出 ±2！`,
      });
      reviewerNotes.push({
        type: "critical",
        text: {
          vi: "Phản biện Dữ liệu (Bước 5): Không lọc phiếu straight-lining & outliers làm hỏng mô hình đo lường.",
          en: "Data Quality Blocker (Step 5): Keeping straight-liners & outliers invalidated the measurement model.",
          zh: "数据质量拦截项（第 5 步）：未剔除直线作答与异常值导致测量模型失效。",
        },
      });
    }

    quanOut = {
      minRequiredN,
      estimatedDropoutPct,
      rawNeededN,
      totalItems,
      meanScore,
      skewnessRange,
      missingPct,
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

  /* -------------------- OVERALL 8-STEP RIGOR SCORE -------------------- */
  let score = 100;
  if (cfg.activeObjectiveIds.length < 4) score -= (4 - cfg.activeObjectiveIds.length) * 3;
  if (cfg.selectedTheories.length === 0) score -= 15;
  if (cfg.litStrategy === "adhoc") score -= 10;
  else if (cfg.litStrategy === "narrative" || cfg.litStrategy === "critical") score -= 2;
  if (!gapAligned) score -= 4;
  if (!cfg.preRegistered) score -= 4;
  if (!cfg.isModelAssembled) score -= 5;
  if (!cfg.ethicsConsent) score -= 8;
  if (!cfg.ethicsAnonymity) score -= 7;
  if (cfg.acknowledgedLimitations.length < 2) score -= 5;

  if (qualOut) {
    if (cfg.qualSampleN < qualOut.minRecommendedN && !qualOut.saturationReachedAt) score -= 18;
    if (!cfg.qualTriangulation) score -= 8;
    if (!cfg.qualMemberCheck) score -= 7;
    if (!cfg.verbatimTranscription) score -= 6;
  }
  if (quanOut) {
    if (cfg.quanSampleN < quanOut.minRequiredN) score -= 18;
    if (cfg.cleaningRigor === "none") score -= 20;
    else if (cfg.cleaningRigor === "moderate") score -= 6;
    if (!cfg.pilotReview) score -= 7;
    if (cfg.screeningCount === 0) score -= 5;
  }

  const rigorScore = Math.max(20, Math.min(100, score));
  const grade: "A" | "B" | "C" | "D" =
    rigorScore >= 85 ? "A" : rigorScore >= 70 ? "B" : rigorScore >= 55 ? "C" : "D";

  const publicationTier: TriText =
    rigorScore >= 85
      ? {
          vi: "Đủ chuẩn hướng tới Tạp chí Quốc tế (Scopus Q1–Q2 / WoS) hoặc Khóa luận Xuất sắc",
          en: "Ready for International Peer-Reviewed Journals (Scopus Q1–Q2 / WoS) or Honors Thesis",
          zh: "达到国际核心期刊（Scopus Q1–Q2 / WoS）或优秀学位论文标准",
        }
      : rigorScore >= 70
        ? {
            vi: "Phù hợp Tạp chí chuyên ngành trong nước (HĐGSNN) / Hội thảo Quốc tế — nên tối ưu thêm các cảnh báo vàng",
            en: "Suitable for Regional Journals or Conferences — refine highlighted warnings to target Q1/Q2",
            zh: "适合国内核心期刊或国际会议——优化黄色预警项后可冲击 Q1/Q2",
          }
        : {
            vi: "Cần sửa lại Thiết kế / Cỡ mẫu / Đạo đức trước khi thu thập dữ liệu thực tế (Rủi ro bị đánh trượt cao)",
            en: "Revise Design, Sample Size, or Ethics Before Data Collection (High Desk-Reject Risk)",
            zh: "存在较高拒稿风险——建议在正式收集数据前先修正设计、样本量或伦理项",
          };

  const litArtifacts: Record<LitSearchStrategy, { title: TriText; summary: TriText }> = {
    systematic: {
      title: { vi: "Nền tảng PRISMA 2020 (Scopus / WoS)", en: "PRISMA 2020 Systematic Evidence Base", zh: "PRISMA 2020 系统综述证据库" },
      summary: { vi: "Sàng lọc minh bạch qua chuỗi Boolean giúp phần Thảo luận đối chiếu trực tiếp với chuẩn mực Q1 mới nhất.", en: "Transparent Boolean screening anchors the discussion directly against top Q1 benchmarks.", zh: "透明布尔检索使讨论环节能够直接对标最新 Q1 期刊基准。" },
    },
    scoping: {
      title: { vi: "Bản đồ Phạm vi PRISMA-ScR / JBI", en: "PRISMA-ScR / JBI Scoping Evidence Map", zh: "PRISMA-ScR / JBI 范围证据图谱" },
      summary: { vi: "Xác lập rõ ranh giới khái niệm và các vùng tri thức chưa được khai phá cho chủ đề mới.", en: "Establishes conceptual boundaries and uncharted evidence zones for emerging domains.", zh: "清晰界定新兴领域的概念边界与尚未探索的知识盲区。" },
    },
    "meta-analysis": {
      title: { vi: "Định chuẩn Effect Size (Meta-Analysis)", en: "Meta-Analytic Effect Size Benchmark", zh: "元分析效应量基准（Forest Plot）" },
      summary: { vi: "So sánh hệ số β thực nghiệm của bạn với hiệu ứng gộp trung bình của hàng chục nghiên cứu trước.", en: "Benchmarks your estimated betas against pooled effect sizes across prior empirical studies.", zh: "将你的实证路径系数与既有数十项研究的合并效应量进行精准对比。" },
    },
    bibliometric: {
      title: { vi: "Mạng Đồng trích dẫn (VOSviewer / Biblioshiny)", en: "Bibliometric Co-Citation Cluster Map", zh: "文献计量共被引网络图谱" },
      summary: { vi: "Định vị rõ vị trí đóng góp của đề tài trong cụm nghiên cứu đang tăng trưởng nhanh nhất.", en: "Positions your contribution inside the fastest-growing thematic cluster.", zh: "明确本研究在增长最快的学术前沿聚类中的定位。" },
    },
    integrative: {
      title: { vi: "Ma trận Khái niệm Tích hợp (Integrative Matrix)", en: "Integrative Conceptual Synthesis", zh: "整合性概念综合矩阵" },
      summary: { vi: "Hòa quyện cả dòng nghiên cứu định tính và định lượng để mở rộng khung lý thuyết.", en: "Bridges qualitative and quantitative streams into an expanded conceptual framework.", zh: "融合定性与定量文献脉络，拓展原有理论框架。" },
    },
    narrative: {
      title: { vi: "Tổng hợp Tường thuật Chọn lọc", en: "Targeted Narrative Synthesis", zh: "精选叙事性文献综合" },
      summary: { vi: "Tập trung biện luận trực tiếp từ các bài kinh điển và nghiên cứu gần đây; nên nêu rõ tiêu chí chọn bài.", en: "Focuses on seminal and recent papers; explicitly note selection criteria to strengthen rigor.", zh: "聚焦经典与近期核心文献，建议补充文献筛选标准以增强严谨度。" },
    },
    critical: {
      title: { vi: "Đánh giá Phê bình Lý thuyết", en: "Critical Theoretical Appraisal", zh: "批判性理论评估" },
      summary: { vi: "Chỉ rõ các giả định mâu thuẫn trong tài liệu trước để làm nổi bật đóng góp phản biện.", en: "Highlights contested assumptions in prior work to sharpen your theoretical critique.", zh: "直指既有研究中的冲突假设，凸显本研究的批判性贡献。" },
    },
    adhoc: {
      title: { vi: "Cảnh báo: Nền tảng tài liệu rời rạc (Ad-hoc)", en: "Warning: Unstructured Ad-hoc Literature Base", zh: "警告：零散检索文献基础薄弱" },
      summary: { vi: "Phần Thảo luận có nguy cơ thiếu đối chiếu học thuật sâu — hãy nâng cấp Bước 2A sang PRISMA hoặc Scoping.", en: "Discussion lacks systematic scholarly anchoring — upgrade Step 2A to PRISMA or Scoping.", zh: "讨论缺乏系统文献支撑，建议将第 2A 步升级为 PRISMA 或范围综述。" },
    },
  };

  const gapResolutions: Record<ResearchGapType, TriText> = {
    mechanism: {
      vi: `Lấp đầy Khoảng trống Cơ chế: mở hộp đen truyền dẫn từ "${cfg.problem.factorX}" sang "${cfg.problem.outcomeY}" qua các biến trung gian.`,
      en: `Closes the Mechanism Gap by opening the black box from "${cfg.problem.factorX}" to "${cfg.problem.outcomeY}".`,
      zh: `填补机制空白：打开从“${cfg.problem.factorX}”到“${cfg.problem.outcomeY}”的传导黑箱。`,
    },
    paradox: {
      vi: `Giải mã Nghịch lý Bằng chứng: lý giải vì sao "${cfg.problem.factorX}" vừa tạo lợi ích vừa có điều kiện biên hạn chế tác động.`,
      en: `Resolves the Evidence Paradox by explaining when "${cfg.problem.factorX}" succeeds versus hits boundary limits.`,
      zh: `破解证据悖论：阐明“${cfg.problem.factorX}”在何种边界条件下生效或受阻。`,
    },
    knowledge: {
      vi: `Bổ sung Tri thức nền tảng cho hiện tượng mới "${cfg.problem.factorX}" trong bối cảnh ${cfg.problem.population}.`,
      en: `Builds foundational scholarly knowledge on the emerging phenomenon "${cfg.problem.factorX}".`,
      zh: `为新兴现象“${cfg.problem.factorX}”补充系统的基础学术认知。`,
    },
    empirical: {
      vi: `Cung cấp Bằng chứng Thực nghiệm đầu tiên kiểm chứng khung khái niệm "${cfg.problem.factorX} → ${cfg.problem.outcomeY}" bằng dữ liệu thực tế.`,
      en: `Supplies concrete empirical evidence testing the conceptual link "${cfg.problem.factorX} → ${cfg.problem.outcomeY}".`,
      zh: `用真实数据为“${cfg.problem.factorX} → ${cfg.problem.outcomeY}”概念框架提供首次实证检验。`,
    },
    methodological: {
      vi: `Đột phá Khoảng trống Phương pháp thông qua thiết kế ${cfg.track === "mixed" ? "Mixed Methods tích hợp" : cfg.quanDesign === "experiment" ? "Thực nghiệm A/B" : "đa tầng"} vượt qua hạn chế mô tả đơn lẻ.`,
      en: `Addresses the Methodological Gap via ${cfg.track === "mixed" ? "integrated Mixed Methods" : cfg.quanDesign === "experiment" ? "causal A/B Experiment" : "rigorous modeling"}.`,
      zh: `通过${cfg.track === "mixed" ? "整合混合方法" : cfg.quanDesign === "experiment" ? "因果 A/B 实验" : "严谨建模"}突破既往单一方法局限。`,
    },
    practical: {
      vi: `Thu hẹp Khoảng cách Thực tiễn–Lý thuyết bằng các hàm ý vận hành sát thực tế cho ${cfg.problem.population}.`,
      en: `Bridges the Practical-Knowledge Gap with evidence-based guidance for practitioners.`,
      zh: `通过循证管理启示弥合学术理论与企业实践之间的落差。`,
    },
    population: {
      vi: `Mở rộng bằng chứng cho nhóm đối tượng ít được nghiên cứu: ${cfg.problem.population}.`,
      en: `Extends empirical coverage to an under-studied cohort: ${cfg.problem.population}.`,
      zh: `将实证证据拓展至既往关注不足的群体：${cfg.problem.population}。`,
    },
    context: {
      vi: `Kiểm chứng độ vững của lý thuyết (${cfg.selectedTheories.join(", ") || "nền tảng"}) trong bối cảnh thị trường mới nổi.`,
      en: `Tests the cross-contextual robustness of (${cfg.selectedTheories.join(", ") || "core theories"}) in an emerging market.`,
      zh: `在新兴市场情境中检验（${cfg.selectedTheories.join("、") || "核心理论"}）的跨情境稳健性。`,
    },
  };

  return {
    qual: qualOut,
    quan: quanOut,
    litArtifact: litArtifacts[cfg.litStrategy] || litArtifacts.systematic,
    gapResolution: gapResolutions[cfg.gapType] || gapResolutions.mechanism,
    rigorScore,
    grade,
    publicationTier,
    reviewerNotes,
  };
}
