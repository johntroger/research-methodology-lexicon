import type { TriText } from "@/lib/research-simulation-data";
import type {
  DomainKey,
  ResearchTrack,
  QualDesignId,
  QuanDesignId,
  MixedDesignId,
  ResearchGapType,
} from "@/lib/research-simulation-engine";

export type BankCategory =
  | "ecommerce-marketing"
  | "hr-management"
  | "fintech-finance"
  | "education-ai"
  | "esg-tourism"
  | "health-logistics";

export type TopicDifficulty = "beginner" | "intermediate" | "advanced";

export interface SimulationBankTopic {
  id: string;
  featured?: boolean;
  category: BankCategory;
  domain: DomainKey;
  difficulty: TopicDifficulty;
  recommendedTrack: ResearchTrack;
  qualDesign: QualDesignId;
  quanDesign: QuanDesignId;
  mixedDesign: MixedDesignId;
  gapType: ResearchGapType;
  theories: string[];
  defaultQuanN: number;
  defaultQualN: number;
  durationHint: TriText;
  title: TriText;
  summary: TriText;
  problemText: TriText;
  factorX: TriText;
  outcomeY: TriText;
  population: TriText;
  mediators: [TriText, TriText, TriText];
  moderator: TriText;
}

export const BANK_CATEGORIES: { id: BankCategory; label: TriText }[] = [
  {
    id: "ecommerce-marketing",
    label: { vi: "TMĐT & Marketing", en: "E-Commerce & Marketing", zh: "电商与市场营销" },
  },
  {
    id: "hr-management",
    label: { vi: "Quản trị & Nhân sự", en: "Management & HR", zh: "组织管理与人力" },
  },
  {
    id: "fintech-finance",
    label: { vi: "Tài chính & FinTech", en: "Finance & FinTech", zh: "金融与金融科技" },
  },
  {
    id: "education-ai",
    label: { vi: "Giáo dục & AI", en: "Education & EdTech", zh: "教育与人工智能" },
  },
  {
    id: "esg-tourism",
    label: { vi: "ESG & Du lịch xanh", en: "ESG & Green Tourism", zh: "ESG 与绿色消费" },
  },
  {
    id: "health-logistics",
    label: { vi: "Y tế số & Logistics", en: "Digital Health & Logistics", zh: "数字医疗与供应链" },
  },
];

export const BANK_DIFFICULTIES: { id: TopicDifficulty; label: TriText }[] = [
  { id: "beginner", label: { vi: "Cơ bản (Người mới)", en: "Beginner", zh: "入门级" } },
  { id: "intermediate", label: { vi: "Trung bình (Luận văn)", en: "Intermediate", zh: "进阶级（学位论文）" } },
  { id: "advanced", label: { vi: "Nâng cao (Q1/Q2)", en: "Advanced (Q1/Q2)", zh: "高级（Q1/Q2 期刊）" } },
];

export const SIMULATION_BANK_TOPICS: SimulationBankTopic[] = [
  {
    id: "bank-ecom-personalization",
    featured: true,
    category: "ecommerce-marketing",
    domain: "ecommerce",
    difficulty: "beginner",
    recommendedTrack: "mixed",
    qualDesign: "focus-delphi",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "mechanism",
    theories: ["TAM", "CTT", "TPB"],
    defaultQuanN: 318,
    defaultQualN: 13,
    durationHint: { vi: "12–16 tuần", en: "12–16 wks", zh: "12–16 周" },
    title: {
      vi: "Cá nhân hóa nhận thức & Ý định mua hàng trên sàn TMĐT",
      en: "Perceived Personalization & E-Commerce Purchase Intention",
      zh: "电商平台感知个性化与消费者购买意愿",
    },
    summary: {
      vi: "Ví dụ thực nghiệm kinh điển kiểm định đồng thời 3 biến trung gian: Tính phù hợp, Sự tin cậy và Tính hữu ích.",
      en: "Classic empirical case testing three parallel mediators: Relevance, Trust, and Perceived Usefulness.",
      zh: "经典实证案例：同步检验感知相关性、信任与感知有用性三大并行中介机制。",
    },
    problemText: {
      vi: "Nghiên cứu mối quan hệ giữa cá nhân hóa nhận thức với ý định mua hàng của người tiêu dùng trên các sàn thương mại điện tử tại đô thị lớn.",
      en: "Investigating how perceived personalization influences consumer purchase intention on major urban e-commerce platforms.",
      zh: "研究大城市电商平台上感知个性化对消费者购买意愿的影响机制。",
    },
    factorX: { vi: "Cá nhân hóa nhận thức", en: "Perceived Personalization", zh: "感知个性化" },
    outcomeY: { vi: "Ý định mua hàng", en: "Purchase Intention", zh: "购买意愿" },
    population: { vi: "Người tiêu dùng TMĐT (≥ 18 tuổi)", en: "Urban E-Commerce Shoppers (18+)", zh: "城市电商消费者（18岁及以上）" },
    mediators: [
      { vi: "Tính phù hợp", en: "Perceived Relevance", zh: "感知相关性" },
      { vi: "Sự tin cậy", en: "Trust", zh: "信任" },
      { vi: "Tính hữu ích", en: "Perceived Usefulness", zh: "感知有用性" },
    ],
    moderator: { vi: "Lo ngại quyền riêng tư", en: "Privacy Concern", zh: "隐私担忧" },
  },
  {
    id: "bank-livestream-impulse",
    featured: true,
    category: "ecommerce-marketing",
    domain: "ecommerce",
    difficulty: "beginner",
    recommendedTrack: "quantitative",
    qualDesign: "phenomenology",
    quanDesign: "pls-mediation",
    mixedDesign: "explanatory-seq",
    gapType: "mechanism",
    theories: ["SOR", "CTT"],
    defaultQuanN: 320,
    defaultQualN: 12,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Tương tác Livestream & Hành vi mua hàng ngẫu hứng của Gen Z",
      en: "Live-Commerce Interactivity & Gen Z Impulse Buying",
      zh: "直播电商互动性与 Z 世代冲动购买行为",
    },
    summary: {
      vi: "Vận dụng khung S-O-R phân tích cách tương tác thời gian thực và khan hiếm kích thích mua sắm bốc đồng.",
      en: "Applies the S-O-R framework to examine how real-time interactivity and scarcity trigger impulse buying.",
      zh: "基于 S-O-R 框架分析实时互动与稀缺感如何激发年轻消费者的冲动购买。",
    },
    problemText: {
      vi: "Phân tích tác động của tính tương tác trong livestream thương mại điện tử đến hành vi mua hàng ngẫu hứng của người tiêu dùng Gen Z.",
      en: "Analyzing how live-commerce interactivity drives impulse buying behavior among Gen Z online shoppers.",
      zh: "分析直播电商互动性对 Z 世代网购消费者冲动购买行为的驱动机制。",
    },
    factorX: { vi: "Tương tác Livestream", en: "Livestream Interactivity", zh: "直播实时互动性" },
    outcomeY: { vi: "Hành vi mua ngẫu hứng", en: "Impulse Buying", zh: "冲动购买行为" },
    population: { vi: "Người mua hàng Gen Z (18–27 tuổi)", en: "Gen Z Live Shoppers (18–27)", zh: "Z 世代直播购物用户" },
    mediators: [
      { vi: "Cảm xúc phấn khích", en: "Perceived Enjoyment", zh: "感知愉悦感" },
      { vi: "Niềm tin vào người bán", en: "Streamer Trust", zh: "主播信任" },
      { vi: "Trạng thái đắm chìm (Flow)", en: "Flow Experience", zh: "心流体验" },
    ],
    moderator: { vi: "Tự kiểm soát tài chính", en: "Financial Self-Control", zh: "财务自控力" },
  },
  {
    id: "bank-hr-leadership",
    featured: true,
    category: "hr-management",
    domain: "hr",
    difficulty: "intermediate",
    recommendedTrack: "mixed",
    qualDesign: "grounded",
    quanDesign: "pls-mediation",
    mixedDesign: "explanatory-seq",
    gapType: "context",
    theories: ["SET", "JDR"],
    defaultQuanN: 260,
    defaultQualN: 15,
    durationHint: { vi: "12–16 tuần", en: "12–16 wks", zh: "12–16 周" },
    title: {
      vi: "Lãnh đạo chuyển đổi & Ý định gắn bó của nhân viên công nghệ",
      en: "Transformational Leadership & Tech Employee Retention",
      zh: "变革型领导与科技企业员工留任意愿",
    },
    summary: {
      vi: "Kết hợp định lượng và phỏng vấn sâu để giải mã bài toán chảy máu chất xám trong các doanh nghiệp số.",
      en: "Combines survey modeling with follow-up interviews to unpack talent retention in fast-paced tech firms.",
      zh: "结合定量调查与深度访谈，解析科技行业高流动率背景下的人才留任机制。",
    },
    problemText: {
      vi: "Tìm hiểu tác động của phong cách lãnh đạo chuyển đổi đến ý định gắn bó của nhân viên Gen Z tại các doanh nghiệp công nghệ.",
      en: "Examining how transformational leadership shapes retention intention among Gen Z employees in technology firms.",
      zh: "探讨变革型领导风格对科技企业 Z 世代员工留任意愿的影响。",
    },
    factorX: { vi: "Lãnh đạo chuyển đổi", en: "Transformational Leadership", zh: "变革型领导" },
    outcomeY: { vi: "Ý định gắn bó", en: "Employee Retention", zh: "员工留任意愿" },
    population: { vi: "Nhân viên Gen Z ngành công nghệ", en: "Gen Z Tech Employees", zh: "科技行业 Z 世代员工" },
    mediators: [
      { vi: "An toàn tâm lý", en: "Psychological Safety", zh: "心理安全感" },
      { vi: "Gắn kết công việc", en: "Work Engagement", zh: "工作投入" },
      { vi: "Hỗ trợ tổ chức", en: "Perceived Org Support", zh: "组织支持感" },
    ],
    moderator: { vi: "Áp lực công việc", en: "Work Overload", zh: "工作负荷" },
  },
  {
    id: "bank-fintech-banking",
    featured: true,
    category: "fintech-finance",
    domain: "fintech",
    difficulty: "beginner",
    recommendedTrack: "quantitative",
    qualDesign: "case-study",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "mechanism",
    theories: ["TAM", "CTT"],
    defaultQuanN: 300,
    defaultQualN: 10,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Trải nghiệm ngân hàng số & Ý định sử dụng liên tục",
      en: "Digital Banking UX & Continuance Intention",
      zh: "数字银行用户体验与持续使用意愿",
    },
    summary: {
      vi: "Đánh giá vai trò của Tính hữu ích, Niềm tin bảo mật và Sự hài lòng trong giữ chân người dùng ứng dụng ngân hàng.",
      en: "Evaluates Usefulness, Security Trust, and Satisfaction in retaining mobile banking users.",
      zh: "评估感知有用性、安全信任与满意度在留存移动银行用户中的作用。",
    },
    problemText: {
      vi: "Đánh giá ảnh hưởng của trải nghiệm ứng dụng ngân hàng số đến ý định sử dụng liên tục của khách hàng trẻ.",
      en: "Evaluating how mobile banking user experience drives continuance intention among young urban adults.",
      zh: "评估移动银行用户体验对年轻城市用户持续使用意愿的影响。",
    },
    factorX: { vi: "Trải nghiệm ngân hàng số", en: "Digital Banking UX", zh: "数字银行体验" },
    outcomeY: { vi: "Ý định dùng liên tục", en: "Continuance Intention", zh: "持续使用意愿" },
    population: { vi: "Khách hàng ngân hàng số (18–35 tuổi)", en: "Digital Banking Users (18–35)", zh: "数字银行用户（18–35岁）" },
    mediators: [
      { vi: "Tính hữu ích cảm nhận", en: "Perceived Usefulness", zh: "感知有用性" },
      { vi: "Niềm tin bảo mật", en: "Security Trust", zh: "安全信任" },
      { vi: "Sự hài lòng", en: "User Satisfaction", zh: "用户满意度" },
    ],
    moderator: { vi: "Rủi ro cảm nhận", en: "Perceived Risk", zh: "感知风险" },
  },
  {
    id: "bank-edu-genai",
    featured: true,
    category: "education-ai",
    domain: "education",
    difficulty: "beginner",
    recommendedTrack: "mixed",
    qualDesign: "phenomenology",
    quanDesign: "pls-mediation",
    mixedDesign: "convergent",
    gapType: "paradox",
    theories: ["TAM", "TPB"],
    defaultQuanN: 280,
    defaultQualN: 14,
    durationHint: { vi: "10–14 tuần", en: "10–14 wks", zh: "10–14 周" },
    title: {
      vi: "Ứng dụng AI tạo sinh (GenAI) & Hiệu quả tự học của sinh viên",
      en: "Generative AI Adoption & Student Self-Directed Learning",
      zh: "生成式 AI 采纳与大学生自主学习成效",
    },
    summary: {
      vi: "Nghiên cứu nghịch lý giữa tốc độ hỗ trợ của AI tạo sinh và nguy cơ phụ thuộc nhận thức trong giáo dục đại học.",
      en: "Investigates the paradox between GenAI learning efficiency and cognitive over-reliance in higher education.",
      zh: "探究生成式 AI 在高等教育中提升学习效率与引发认知依赖的双重效应。",
    },
    problemText: {
      vi: "Nghiên cứu mức độ chấp nhận và tác động của công cụ AI tạo sinh đến hiệu quả tự học của sinh viên đại học.",
      en: "Exploring how generative AI adoption impacts self-directed learning effectiveness among university students.",
      zh: "研究生成式 AI 工具采纳对大学生自主学习成效的影响机制。",
    },
    factorX: { vi: "Ứng dụng AI tạo sinh", en: "Generative AI Adoption", zh: "生成式 AI 采纳" },
    outcomeY: { vi: "Hiệu quả tự học", en: "Learning Effectiveness", zh: "自主学习成效" },
    population: { vi: "Sinh viên đại học chính quy", en: "Undergraduate Students", zh: "全日制本科生" },
    mediators: [
      { vi: "Tự tin năng lực số", en: "Digital Self-Efficacy", zh: "数字自我效能" },
      { vi: "Động lực học tập", en: "Learning Motivation", zh: "学习动机" },
      { vi: "Tư duy phản biện", en: "Critical Engagement", zh: "批判性参与" },
    ],
    moderator: { vi: "Năng lực AI (AI Literacy)", en: "AI Literacy", zh: "AI 素养" },
  },
  {
    id: "bank-esg-greenwashing",
    category: "esg-tourism",
    domain: "ecommerce",
    difficulty: "intermediate",
    recommendedTrack: "quantitative",
    qualDesign: "case-study",
    quanDesign: "moderation",
    mixedDesign: "explanatory-seq",
    gapType: "paradox",
    theories: ["TPB", "CTT"],
    defaultQuanN: 240,
    defaultQualN: 12,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Truyền thông xanh (Greenwashing) & Ý định mua sản phẩm bền vững",
      en: "Green Marketing vs. Greenwashing & Sustainable Buying",
      zh: "绿色营销、漂绿感知与可持续购买意愿",
    },
    summary: {
      vi: "Kiểm định vai trò điều tiết của hoài nghi 'tẩy xanh' (Greenwashing) làm suy yếu tác động của truyền thông ESG.",
      en: "Tests how consumer greenwashing skepticism moderates and weakens green marketing claims.",
      zh: "检验“漂绿”怀疑度如何调节并削弱企业绿色营销对可持续购买的促进作用。",
    },
    problemText: {
      vi: "Nghiên cứu ảnh hưởng của truyền thông sản phẩm xanh đến ý định mua bền vững dưới tác động điều tiết của nhận thức tẩy xanh.",
      en: "Investigating how green marketing influences sustainable purchase intention moderated by greenwashing perception.",
      zh: "研究漂绿感知调节下绿色营销对消费者可持续购买意愿的影响。",
    },
    factorX: { vi: "Truyền thông xanh", en: "Green Marketing", zh: "绿色营销" },
    outcomeY: { vi: "Ý định mua bền vững", en: "Green Purchase Intention", zh: "绿色购买意愿" },
    population: { vi: "Người tiêu dùng trẻ đô thị", en: "Urban Eco-Conscious Shoppers", zh: "城市绿色消费群体" },
    mediators: [
      { vi: "Giá trị môi trường", en: "Green Perceived Value", zh: "绿色感知价值" },
      { vi: "Niềm tin xanh", en: "Green Trust", zh: "绿色信任" },
      { vi: "Thái độ tiêu dùng xanh", en: "Green Attitude", zh: "绿色消费态度" },
    ],
    moderator: { vi: "Nhận thức tẩy xanh (Greenwashing)", en: "Greenwashing Skepticism", zh: "漂绿怀疑度" },
  },
  {
    id: "bank-sme-digital-resilience",
    category: "hr-management",
    domain: "hr",
    difficulty: "advanced",
    recommendedTrack: "qualitative",
    qualDesign: "case-study",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "context",
    theories: ["DC", "TAM"],
    defaultQuanN: 180,
    defaultQualN: 16,
    durationHint: { vi: "10–14 tuần", en: "10–14 wks", zh: "10–14 周" },
    title: {
      vi: "Chuyển đổi số & Năng lực chống chịu của doanh nghiệp SME",
      en: "Digital Transformation & SME Organizational Resilience",
      zh: "数字化转型与中小企业组织韧性构建",
    },
    summary: {
      vi: "Nghiên cứu đa tình huống (Multiple-Case Study) phỏng vấn lãnh đạo SME để khám phá năng lực thích ứng khủng hoảng.",
      en: "Multiple-case qualitative study interviewing SME founders to uncover crisis adaptation capabilities.",
      zh: "通过多案例定性研究访谈中小企业管理者，提炼危机适应与组织韧性机制。",
    },
    problemText: {
      vi: "Khám phá cách thức chuyển đổi số nâng cao năng lực chống chịu và thích ứng của các doanh nghiệp nhỏ và vừa (SME).",
      en: "Exploring how digital transformation builds organizational resilience among small and medium enterprises (SMEs).",
      zh: "探索数字化转型如何提升中小企业的组织韧性与危机适应能力。",
    },
    factorX: { vi: "Chuyển đổi số SME", en: "SME Digital Transformation", zh: "中小企业数字化转型" },
    outcomeY: { vi: "Năng lực chống chịu", en: "Organizational Resilience", zh: "组织韧性" },
    population: { vi: "Chủ doanh nghiệp & Quản lý SME", en: "SME Founders & Managers", zh: "中小企业创始人与高管" },
    mediators: [
      { vi: "Tính linh hoạt vận hành", en: "Operational Agility", zh: "运营敏捷性" },
      { vi: "Văn hóa đổi mới", en: "Innovation Culture", zh: "创新文化" },
      { vi: "Năng lực số nhân sự", en: "Digital Workforce Capability", zh: "员工数字能力" },
    ],
    moderator: { vi: "Ràng buộc nguồn lực", en: "Resource Constraints", zh: "资源约束" },
  },
  {
    id: "bank-health-telehealth",
    category: "health-logistics",
    domain: "general",
    difficulty: "intermediate",
    recommendedTrack: "qualitative",
    qualDesign: "phenomenology",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "context",
    theories: ["TAM", "CTT"],
    defaultQuanN: 200,
    defaultQualN: 15,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Trải nghiệm & Rào cản ứng dụng khám bệnh từ xa (Telehealth)",
      en: "Lived Experience & Barriers to Telehealth Adoption",
      zh: "远程医疗应用的使用体验与采纳障碍",
    },
    summary: {
      vi: "Thiết kế Hiện tượng học đi sâu vào tâm lý e ngại công nghệ và nhu cầu tin cậy bác sĩ của bệnh nhân lớn tuổi.",
      en: "Phenomenological study unpacking tech anxiety and physician-trust needs among older patients.",
      zh: "采用现象学方法深入剖析老年患者对远程医疗的技术焦虑与医患信任需求。",
    },
    problemText: {
      vi: "Tìm hiểu trải nghiệm thực tế và rào cản tâm lý ảnh hưởng đến sự chấp nhận ứng dụng khám bệnh từ xa của người trung niên và cao tuổi.",
      en: "Exploring lived experiences and psychological barriers shaping telehealth adoption among older adults.",
      zh: "探讨中老年群体使用远程医疗应用的真实体验及心理采纳障碍。",
    },
    factorX: { vi: "Dịch vụ khám từ xa", en: "Telehealth Service", zh: "远程医疗服务" },
    outcomeY: { vi: "Chấp nhận y tế số", en: "Telehealth Adoption", zh: "远程医疗采纳" },
    population: { vi: "Người trung niên & cao tuổi (≥ 50)", en: "Older Adults (50+)", zh: "中老年群体（50岁及以上）" },
    mediators: [
      { vi: "Cảm giác an tâm y tế", en: "Perceived Care Safety", zh: "医疗安全感" },
      { vi: "Niềm tin bác sĩ trực tuyến", en: "Online Physician Trust", zh: "线上医生信任" },
      { vi: "Tính thuận tiện tiếp cận", en: "Access Convenience", zh: "就医便利性" },
    ],
    moderator: { vi: "Hỗ trợ từ gia đình", en: "Family Tech Support", zh: "家庭技术支持" },
  },
  {
    id: "bank-logistics-blockchain",
    category: "health-logistics",
    domain: "ecommerce",
    difficulty: "advanced",
    recommendedTrack: "quantitative",
    qualDesign: "case-study",
    quanDesign: "experiment",
    mixedDesign: "convergent",
    gapType: "methodological",
    theories: ["CTT", "SOR"],
    defaultQuanN: 220,
    defaultQualN: 10,
    durationHint: { vi: "8–10 tuần", en: "8–10 wks", zh: "8–10 周" },
    title: {
      vi: "Truy xuất nguồn gốc Blockchain & Niềm tin nông sản sạch (Thực nghiệm A/B)",
      en: "Blockchain Traceability & Organic Food Trust (A/B Experiment)",
      zh: "区块链溯源标签与有机农产品信任（A/B 实验）",
    },
    summary: {
      vi: "Thiết kế thực nghiệm A/B so sánh nhóm thấy tem QR Blockchain vs. nhóm tem thường để đo sẵn lòng chi trả.",
      en: "Between-subjects A/B experiment comparing Blockchain QR labels vs. standard labels on willingness to pay.",
      zh: "组间情景实验对比区块链溯源二维码与普通标签对消费者支付意愿的因果效应。",
    },
    problemText: {
      vi: "Kiểm chứng thực nghiệm tác động nhân quả của nhãn truy xuất nguồn gốc Blockchain đến mức độ sẵn lòng chi trả cho nông sản sạch.",
      en: "Experimentally testing the causal impact of blockchain traceability labels on willingness to pay for organic produce.",
      zh: "通过情景实验检验区块链溯源标签对有机农产品支付意愿的因果影响。",
    },
    factorX: { vi: "Tem truy xuất Blockchain", en: "Blockchain Traceability", zh: "区块链溯源标签" },
    outcomeY: { vi: "Sẵn lòng chi trả (WTP)", en: "Willingness to Pay", zh: "支付意愿（WTP）" },
    population: { vi: "Người mua thực phẩm đô thị", en: "Urban Grocery Shoppers", zh: "城市生鲜消费者" },
    mediators: [
      { vi: "Minh bạch thông tin", en: "Perceived Transparency", zh: "信息透明度感知" },
      { vi: "Niềm tin chất lượng", en: "Quality Trust", zh: "品质信任" },
      { vi: "Giảm rủi ro an toàn", en: "Safety Assurance", zh: "安全保障感知" },
    ],
    moderator: { vi: "Hiểu biết về Blockchain", en: "Blockchain Familiarity", zh: "区块链认知度" },
  },
  // ---------------- PAGE 2 TOPICS (Items 10-12) ----------------
  {
    id: "bank-esg-tourism",
    category: "esg-tourism",
    domain: "ecommerce",
    difficulty: "beginner",
    recommendedTrack: "quantitative",
    qualDesign: "phenomenology",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "context",
    theories: ["TPB", "SOR"],
    defaultQuanN: 290,
    defaultQualN: 12,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Trải nghiệm du lịch sinh thái & Ý định quay lại của du khách",
      en: "Eco-Tourism Experience & Revisit Intention",
      zh: "生态旅游体验与游客重游意愿",
    },
    summary: {
      vi: "Mô hình PLS-SEM dễ tiếp cận cho sinh viên Du lịch – Khách sạn phân tích trải nghiệm xanh và truyền miệng tích cực.",
      en: "Accessible PLS-SEM model for Hospitality students linking green tourism experiences to revisit intention.",
      zh: "适合旅游与酒店管理专业新手的 PLS-SEM 模型，分析绿色体验如何驱动重游意愿。",
    },
    problemText: {
      vi: "Đánh giá tác động của trải nghiệm du lịch sinh thái đến ý định quay lại của du khách nội địa.",
      en: "Evaluating how eco-tourism experiences influence domestic tourists' revisit intention.",
      zh: "评估生态旅游体验对国内游客重游意愿的影响机制。",
    },
    factorX: { vi: "Trải nghiệm du lịch xanh", en: "Eco-Tourism Experience", zh: "生态旅游体验" },
    outcomeY: { vi: "Ý định quay lại", en: "Revisit Intention", zh: "重游意愿" },
    population: { vi: "Du khách du lịch sinh thái", en: "Eco-Tourism Visitors", zh: "生态旅游游客" },
    mediators: [
      { vi: "Cảm nhận giá trị xanh", en: "Perceived Green Value", zh: "绿色价值感知" },
      { vi: "Gắn bó điểm đến", en: "Place Attachment", zh: "地方依恋" },
      { vi: "Sự hài lòng chuyến đi", en: "Trip Satisfaction", zh: "旅程满意度" },
    ],
    moderator: { vi: "Ý thức bảo vệ môi trường", en: "Environmental Concern", zh: "环保意识" },
  },
  {
    id: "bank-hr-hybrid-burnout",
    category: "hr-management",
    domain: "hr",
    difficulty: "advanced",
    recommendedTrack: "mixed",
    qualDesign: "grounded",
    quanDesign: "moderation",
    mixedDesign: "explanatory-seq",
    gapType: "paradox",
    theories: ["JDR", "SET"],
    defaultQuanN: 270,
    defaultQualN: 16,
    durationHint: { vi: "12–16 tuần", en: "12–16 wks", zh: "12–16 周" },
    title: {
      vi: "Làm việc kết hợp (Hybrid Work) & Kiệt sức nghề nghiệp",
      en: "Hybrid Work Flexibility & Employee Burnout Paradox",
      zh: "混合办公模式与员工职业倦怠悖论",
    },
    summary: {
      vi: "Giải mã nghịch lý: làm việc linh hoạt giúp giảm thời gian di chuyển nhưng dễ xóa nhòa ranh giới công việc – cuộc sống.",
      en: "Unpacks the autonomy paradox: flexible work cuts commuting yet blurs work-life boundaries.",
      zh: "解析自主性悖论：混合办公减少通勤时间，却可能模糊工作与生活边界并诱发倦怠。",
    },
    problemText: {
      vi: "Nghiên cứu tác động hai chiều của mô hình làm việc kết hợp (Hybrid Work) đến mức độ kiệt sức nghề nghiệp của nhân viên văn phòng.",
      en: "Examining the dual-edged impact of hybrid work arrangements on burnout among knowledge workers.",
      zh: "研究混合办公模式对知识型员工职业倦怠的双刃剑效应。",
    },
    factorX: { vi: "Làm việc kết hợp (Hybrid)", en: "Hybrid Work Arrangement", zh: "混合办公模式" },
    outcomeY: { vi: "Kiệt sức nghề nghiệp", en: "Job Burnout", zh: "职业倦怠" },
    population: { vi: "Nhân viên văn phòng làm Hybrid", en: "Hybrid Knowledge Workers", zh: "混合办公职场员工" },
    mediators: [
      { vi: "Quyền tự chủ công việc", en: "Job Autonomy", zh: "工作自主权" },
      { vi: "Xung đột công việc–gia đình", en: "Work-Life Conflict", zh: "工作—家庭冲突" },
      { vi: "Cảm giác cô lập nhóm", en: "Team Isolation", zh: "团队孤立感" },
    ],
    moderator: { vi: "Kỳ vọng trực tuyến sau giờ làm", en: "After-Hours Connectivity", zh: "下班后在线压力" },
  },
  {
    id: "bank-fintech-literacy",
    category: "fintech-finance",
    domain: "fintech",
    difficulty: "intermediate",
    recommendedTrack: "quantitative",
    qualDesign: "grounded",
    quanDesign: "pls-mediation",
    mixedDesign: "exploratory-seq",
    gapType: "mechanism",
    theories: ["TPB", "TAM"],
    defaultQuanN: 310,
    defaultQualN: 12,
    durationHint: { vi: "8–12 tuần", en: "8–12 wks", zh: "8–12 周" },
    title: {
      vi: "Kiến thức tài chính số & Hành vi đầu tư của nhà đầu tư trẻ",
      en: "Digital Financial Literacy & Young Retail Investing",
      zh: "数字金融素养与年轻散户理性投资行为",
    },
    summary: {
      vi: "Phân tích vai trò của năng lực tài chính số giúp nhà đầu tư trẻ tránh hiệu ứng đám đông (FOMO) trên ứng dụng đầu tư.",
      en: "Analyzes how digital financial literacy curbs herding bias (FOMO) among young app-based investors.",
      zh: "分析数字金融素养如何通过风险认知抑制年轻投资者在理财应用中的羊群效应（FOMO）。",
    },
    problemText: {
      vi: "Nghiên cứu tác động của kiến thức tài chính số đến hành vi đầu tư có trách nhiệm của nhà đầu tư cá nhân trẻ.",
      en: "Investigating how digital financial literacy shapes responsible investment behavior among young retail investors.",
      zh: "研究数字金融素养对年轻个人投资者理性投资行为的影响机制。",
    },
    factorX: { vi: "Kiến thức tài chính số", en: "Digital Financial Literacy", zh: "数字金融素养" },
    outcomeY: { vi: "Hành vi đầu tư lý trí", en: "Rational Investing", zh: "理性投资行为" },
    population: { vi: "Nhà đầu tư cá nhân (18–30 tuổi)", en: "Young Retail Investors (18–30)", zh: "年轻个人投资者（18–30岁）" },
    mediators: [
      { vi: "Nhận thức rủi ro", en: "Risk Perception", zh: "风险认知" },
      { vi: "Tự tin tài chính", en: "Financial Self-Efficacy", zh: "金融自我效能" },
      { vi: "Kiểm soát cảm xúc FOMO", en: "FOMO Resistance", zh: "抗 FOMO 控制力" },
    ],
    moderator: { vi: "Ảnh hưởng mạng xã hội", en: "Finfluencer Influence", zh: "财经网红影响" },
  },
];
