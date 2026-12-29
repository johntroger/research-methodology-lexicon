// ============================================================================
// MULTI-DISCIPLINARY RESEARCH LAB DOMAINS & MULTI-FRAMEWORK CONFIG (7 DOMAINS)
// ============================================================================

export type ResearchDomainId =
  | "marketing"
  | "finance"
  | "economics"
  | "management"
  | "scm"
  | "mis-ai"
  | "social-edu";

export type QuestionFrameworkId = "pcc" | "pico" | "peco" | "cimo" | "spider" | "tccm" | "ado";

export interface DomainSamplePrompt {
  id: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  textVi: string;
  textEn: string;
  textZh: string;
  defaultSlots: Record<string, string>;
  seedDois?: string[];
}

export interface ResearchDomainConfig {
  id: ResearchDomainId;
  shortVi: string;
  shortEn: string;
  shortZh: string;
  nameVi: string;
  nameEn: string;
  nameZh: string;
  accent: string;
  recommendedDatabases: string[];
  journalBenchmarks: string[];
  samplePrompts: DomainSamplePrompt[];
  quickConcepts: { labelVi: string; labelEn: string; labelZh: string; terms: string[] }[];
  quickPopulations: { labelVi: string; labelEn: string; labelZh: string; terms: string[] }[];
  quickContexts: { labelVi: string; labelEn: string; labelZh: string; terms: string[] }[];
}

export interface FrameworkSlotSpec {
  key: string;
  badge: string;
  required?: boolean;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  placeholderVi: string;
  placeholderEn: string;
  placeholderZh: string;
  accent: "purple" | "blue" | "teal" | "amber" | "rose";
}

export interface QuestionFrameworkSpec {
  id: QuestionFrameworkId;
  code: string;
  nameVi: string;
  nameEn: string;
  nameZh: string;
  bestForVi: string;
  bestForEn: string;
  bestForZh: string;
  citation: string;
  glossarySlug: string;
  slots: FrameworkSlotSpec[];
  buildQuestionVi: (slots: Record<string, string>) => string;
  buildQuestionEn: (slots: Record<string, string>) => string;
  buildQuestionZh: (slots: Record<string, string>) => string;
}

export const QUESTION_FRAMEWORKS: QuestionFrameworkSpec[] = [
  {
    id: "pcc",
    code: "PCC",
    nameVi: "PCC (Population – Concept – Context)",
    nameEn: "PCC (Population – Concept – Context)",
    nameZh: "PCC（对象 – 概念 – 情境）",
    bestForVi: "Scoping Review & Trắc lượng Thư mục (Bibliometrics)",
    bestForEn: "Scoping Reviews & Bibliometric Mapping (JBI)",
    bestForZh: "范围综述与文献计量分析（JBI 标准）",
    citation: "Peters et al. (2020), JBI Manual",
    glossarySlug: "jbi-pcc-framework",
    slots: [
      {
        key: "p",
        badge: "P",
        labelVi: "Population (Đối tượng)",
        labelEn: "Population",
        labelZh: "Population（研究对象）",
        placeholderVi: "VD: Gen Z, doanh nghiệp SME, nhà đầu tư cá nhân...",
        placeholderEn: "e.g., Gen Z consumers, SMEs, retail investors...",
        placeholderZh: "例：Z 世代消费者、中小企业、个人投资者...",
        accent: "blue",
      },
      {
        key: "c1",
        badge: "C",
        required: true,
        labelVi: "Concept (Khái niệm cốt lõi)",
        labelEn: "Concept (Core phenomenon)",
        labelZh: "Concept（核心概念）",
        placeholderVi: "VD: greenwashing, ESG disclosure, AI adoption...",
        placeholderEn: "e.g., greenwashing, ESG disclosure, AI adoption...",
        placeholderZh: "例：漂绿行为、ESG 信息披露、AI 采纳...",
        accent: "purple",
      },
      {
        key: "c2",
        badge: "C",
        labelVi: "Context (Bối cảnh)",
        labelEn: "Context (Setting / Region / Channel)",
        labelZh: "Context（研究情境）",
        placeholderVi: "VD: thương mại điện tử, thị trường mới nổi, ASEAN...",
        placeholderEn: "e.g., live commerce, emerging markets, ASEAN...",
        placeholderZh: "例：直播电商、新兴市场、东盟地区...",
        accent: "teal",
      },
    ],
    buildQuestionVi: (s) =>
      `Các nghiên cứu hiện có đã khám phá ${s.c1 || "[Khái niệm]"} ở ${s.p || "[Đối tượng]"} trong bối cảnh ${s.c2 || "[Bối cảnh]"} như thế nào, và đâu là những khoảng trống tri thức cốt lõi?`,
    buildQuestionEn: (s) =>
      `What is the scope and intellectual structure of existing research on ${s.c1 || "[Concept]"} among ${s.p || "[Population]"} within ${s.c2 || "[Context]"}?`,
    buildQuestionZh: (s) =>
      `现有研究如何在 ${s.c2 || "[情境]"} 背景下探讨 ${s.p || "[对象]"} 的 ${s.c1 || "[核心概念]"}，其知识结构与研究空白是什么？`,
  },
  {
    id: "pico",
    code: "PICO",
    nameVi: "PICO (Population – Intervention – Comparison – Outcome)",
    nameEn: "PICO (Population – Intervention – Comparison – Outcome)",
    nameZh: "PICO（对象 – 干预 – 对照 – 结果）",
    bestForVi: "Thực nghiệm, Can thiệp Chính sách & Phân tích Tổng hợp (Meta-Analysis)",
    bestForEn: "Experiments, Policy Interventions & Meta-Analysis",
    bestForZh: "实验研究、政策干预与元分析（Meta-Analysis）",
    citation: "Richardson et al. (1995); Cochrane Handbook",
    glossarySlug: "pico",
    slots: [
      {
        key: "p",
        badge: "P",
        required: true,
        labelVi: "Population (Quần thể / Mẫu)",
        labelEn: "Population / Sample",
        labelZh: "Population（研究对象）",
        placeholderVi: "VD: doanh nghiệp niêm yết, người lao động, sinh viên...",
        placeholderEn: "e.g., listed firms, retail investors, university students...",
        placeholderZh: "例：上市公司、劳动者、大学生...",
        accent: "blue",
      },
      {
        key: "i",
        badge: "I",
        required: true,
        labelVi: "Intervention (Can thiệp / Tác nhân)",
        labelEn: "Intervention / Exposure",
        labelZh: "Intervention（干预措施）",
        placeholderVi: "VD: công bố ESG bắt buộc, gợi ý bằng AI, chính sách thuế xanh...",
        placeholderEn: "e.g., mandatory ESG reporting, AI personalization, carbon tax...",
        placeholderZh: "例：强制 ESG 披露、AI 个性化推荐、碳税政策...",
        accent: "purple",
      },
      {
        key: "c",
        badge: "C",
        labelVi: "Comparison (Nhóm đối chứng)",
        labelEn: "Comparison / Control",
        labelZh: "Comparison（对照组）",
        placeholderVi: "VD: công bố tự nguyện, gợi ý thủ công, trước cải cách...",
        placeholderEn: "e.g., voluntary reporting, non-AI baseline, pre-policy...",
        placeholderZh: "例：自愿披露、人工推荐、政策实施前...",
        accent: "amber",
      },
      {
        key: "o",
        badge: "O",
        required: true,
        labelVi: "Outcome (Kết quả đo lường)",
        labelEn: "Outcome",
        labelZh: "Outcome（结果指标）",
        placeholderVi: "VD: chi phí vốn, tỷ lệ chuyển đổi, năng suất lao động...",
        placeholderEn: "e.g., cost of capital, conversion rate, firm profitability...",
        placeholderZh: "例：资本成本、转化率、企业绩效...",
        accent: "teal",
      },
    ],
    buildQuestionVi: (s) =>
      `Đối với ${s.p || "[Đối tượng]"}, việc áp dụng ${s.i || "[Can thiệp]"}${s.c ? ` so với ${s.c}` : ""} tác động như thế nào đến ${s.o || "[Kết quả]"}?`,
    buildQuestionEn: (s) =>
      `Among ${s.p || "[Population]"}, how does ${s.i || "[Intervention]"}${s.c ? ` compared to ${s.c}` : ""} affect ${s.o || "[Outcome]"}?`,
    buildQuestionZh: (s) =>
      `针对 ${s.p || "[对象]"}，实施 ${s.i || "[干预]"}${s.c ? `（相较于 ${s.c}）` : ""} 对 ${s.o || "[结果]"} 产生何种影响？`,
  },
  {
    id: "peco",
    code: "PECO",
    nameVi: "PECO (Population – Exposure – Comparator – Outcome)",
    nameEn: "PECO (Population – Exposure – Comparator – Outcome)",
    nameZh: "PECO（对象 – 暴露/冲击 – 对照 – 结果）",
    bestForVi: "Nghiên cứu Quan sát, Kinh tế lượng (DID/RDD/IV) & Chính sách công",
    bestForEn: "Observational, Quasi-Experimental & Policy Reviews (Morgan et al.)",
    bestForZh: "观察性研究、准自然实验与公共政策综述（Morgan et al.）",
    citation: "Morgan et al. (2018), Environment Int.",
    glossarySlug: "peco-framework",
    slots: [
      {
        key: "p",
        badge: "P",
        required: true,
        labelVi: "Population (Quần thể / Doanh nghiệp)",
        labelEn: "Population / Units",
        labelZh: "Population（研究对象）",
        placeholderVi: "VD: doanh nghiệp sản xuất, ngân hàng thương mại, hộ gia đình...",
        placeholderEn: "e.g., manufacturing firms, commercial banks, households...",
        placeholderZh: "例：制造企业、商业银行、居民家庭...",
        accent: "blue",
      },
      {
        key: "e",
        badge: "E",
        required: true,
        labelVi: "Exposure (Phơi nhiễm / Cú sốc chính sách)",
        labelEn: "Exposure / Exogenous Shock",
        labelZh: "Exposure（暴露因素/外生冲击）",
        placeholderVi: "VD: thuế carbon, biến động tỷ giá, quy định công bố ESG...",
        placeholderEn: "e.g., carbon tax shock, ESG mandate, algorithmic pricing...",
        placeholderZh: "例：碳税冲击、ESG 强制披露、算法定价...",
        accent: "purple",
      },
      {
        key: "c",
        badge: "C",
        labelVi: "Comparator (Nhóm đối chứng / Trước cú sốc)",
        labelEn: "Comparator / Unexposed Group",
        labelZh: "Comparator（未暴露对照组）",
        placeholderVi: "VD: doanh nghiệp không chịu thuế, giai đoạn trước chính sách...",
        placeholderEn: "e.g., non-regulated firms, pre-policy period...",
        placeholderZh: "例：未受监管企业、政策实施前阶段...",
        accent: "amber",
      },
      {
        key: "o",
        badge: "O",
        required: true,
        labelVi: "Outcome (Kết quả đo lường)",
        labelEn: "Outcome",
        labelZh: "Outcome（结果变量）",
        placeholderVi: "VD: năng suất TFP, đổi mới xanh, chi phí vốn...",
        placeholderEn: "e.g., TFP, green patents, cost of equity, crash risk...",
        placeholderZh: "例：全要素生产率、绿色专利、权益资本成本...",
        accent: "teal",
      },
    ],
    buildQuestionVi: (s) =>
      `Ở nhóm ${s.p || "[Đối tượng]"}, mức độ phơi nhiễm / cú sốc ${s.e || "[Tác nhân]"}${s.c ? ` (so với ${s.c})` : ""} liên hệ nhân quả như thế nào với ${s.o || "[Kết quả]"}?`,
    buildQuestionEn: (s) =>
      `Among ${s.p || "[Population]"}, how is exposure to ${s.e || "[Exposure]"}${s.c ? ` compared to ${s.c}` : ""} associated with ${s.o || "[Outcome]"}?`,
    buildQuestionZh: (s) =>
      `在 ${s.p || "[研究对象]"} 中，暴露于 ${s.e || "[暴露/冲击]"}${s.c ? `（相较于 ${s.c}）` : ""} 与 ${s.o || "[结果指标]"} 存在何种因果关联？`,
  },
  {
    id: "cimo",
    code: "CIMO",
    nameVi: "CIMO (Context – Intervention – Mechanism – Outcome)",
    nameEn: "CIMO (Context – Intervention – Mechanism – Outcome)",
    nameZh: "CIMO（情境 – 干预 – 机制 – 结果）",
    bestForVi: "Quản trị Kinh doanh, Chiến lược & Tổ chức (BJM / AMR)",
    bestForEn: "Management, Strategy & Organization Studies (Denyer et al.)",
    bestForZh: "工商管理、战略与组织研究（Denyer et al.）",
    citation: "Denyer, Tranfield & van Aken (2008)",
    glossarySlug: "cimo-logic-context-intervention-mechanism-outcome",
    slots: [
      {
        key: "c",
        badge: "C",
        required: true,
        labelVi: "Context (Bối cảnh tổ chức / thị trường)",
        labelEn: "Context",
        labelZh: "Context（组织/市场情境）",
        placeholderVi: "VD: chuỗi cung ứng toàn cầu biến động, SME tại ASEAN...",
        placeholderEn: "e.g., turbulent global supply chains, emerging-market SMEs...",
        placeholderZh: "例：动荡的全球供应链、新兴市场中小企业...",
        accent: "teal",
      },
      {
        key: "i",
        badge: "I",
        required: true,
        labelVi: "Intervention (Can thiệp quản trị)",
        labelEn: "Intervention",
        labelZh: "Intervention（管理干预）",
        placeholderVi: "VD: ứng dụng blockchain truy xuất, làm việc kết hợp (hybrid)...",
        placeholderEn: "e.g., blockchain traceability, hybrid work design...",
        placeholderZh: "例：区块链溯源、混合办公模式...",
        accent: "purple",
      },
      {
        key: "m",
        badge: "M",
        labelVi: "Mechanism (Cơ chế trung gian)",
        labelEn: "Mechanism",
        labelZh: "Mechanism（作用机制）",
        placeholderVi: "VD: minh bạch thông tin, niềm tin tâm lý, năng lực động...",
        placeholderEn: "e.g., information transparency, psychological safety, dynamic capabilities...",
        placeholderZh: "例：信息透明度、心理安全感、动态能力...",
        accent: "amber",
      },
      {
        key: "o",
        badge: "O",
        required: true,
        labelVi: "Outcome (Kết quả tổ chức)",
        labelEn: "Outcome",
        labelZh: "Outcome（组织结果）",
        placeholderVi: "VD: khả năng phục hồi chuỗi cung ứng, đổi mới sáng tạo...",
        placeholderEn: "e.g., supply chain resilience, innovation performance...",
        placeholderZh: "例：供应链韧性、创新绩效...",
        accent: "blue",
      },
    ],
    buildQuestionVi: (s) =>
      `Trong bối cảnh ${s.c || "[Bối cảnh]"}, ${s.i || "[Can thiệp]"} kích hoạt cơ chế ${s.m || "[Cơ chế]"} như thế nào để tạo ra ${s.o || "[Kết quả]"}?`,
    buildQuestionEn: (s) =>
      `In ${s.c || "[Context]"}, how and through which mechanism (${s.m || "[Mechanism]"}) does ${s.i || "[Intervention]"} lead to ${s.o || "[Outcome]"}?`,
    buildQuestionZh: (s) =>
      `在 ${s.c || "[情境]"} 下，${s.i || "[干预]"} 如何通过 ${s.m || "[机制]"} 促成 ${s.o || "[结果]"}？`,
  },
  {
    id: "spider",
    code: "SPIDER",
    nameVi: "SPIDER (Sample – Phenomenon – Design – Evaluation – Research type)",
    nameEn: "SPIDER (Sample – Phenomenon – Design – Evaluation – Research type)",
    nameZh: "SPIDER（样本 – 现象 – 设计 – 评估 – 研究类型）",
    bestForVi: "Tổng quan Định tính (Qualitative) & Phương pháp Hỗn hợp (Mixed-Methods)",
    bestForEn: "Qualitative & Mixed-Methods Evidence Synthesis",
    bestForZh: "质性综述与混合方法证据合成",
    citation: "Cooke, Smith & Booth (2012)",
    glossarySlug: "spider",
    slots: [
      {
        key: "s",
        badge: "S",
        required: true,
        labelVi: "Sample (Mẫu nghiên cứu)",
        labelEn: "Sample",
        labelZh: "Sample（样本群体）",
        placeholderVi: "VD: giảng viên đại học, nhà sáng lập startup nữ...",
        placeholderEn: "e.g., university faculty, female startup founders...",
        placeholderZh: "例：高校教师、女性创业者...",
        accent: "blue",
      },
      {
        key: "pi",
        badge: "PI",
        required: true,
        labelVi: "Phenomenon of Interest (Hiện tượng quan tâm)",
        labelEn: "Phenomenon of Interest",
        labelZh: "Phenomenon of Interest（关注现象）",
        placeholderVi: "VD: ứng dụng AI tạo sinh trong giảng dạy, kiệt sức nghề nghiệp...",
        placeholderEn: "e.g., generative AI adoption in teaching, algorithmic management...",
        placeholderZh: "例：生成式 AI 教学采纳、算法管理...",
        accent: "purple",
      },
      {
        key: "d",
        badge: "D",
        labelVi: "Design (Thiết kế nghiên cứu)",
        labelEn: "Design",
        labelZh: "Design（研究设计）",
        placeholderVi: "VD: phỏng vấn sâu, case study, dân tộc học...",
        placeholderEn: "e.g., semi-structured interviews, grounded theory, case study...",
        placeholderZh: "例：半结构化访谈、扎根理论、案例研究...",
        accent: "amber",
      },
      {
        key: "e",
        badge: "E",
        required: true,
        labelVi: "Evaluation (Trải nghiệm / Nhận thức)",
        labelEn: "Evaluation (Perceptions / Attitudes)",
        labelZh: "Evaluation（感知/态度评估）",
        placeholderVi: "VD: nhận thức rủi ro, rào cản chấp nhận, bản sắc nghề nghiệp...",
        placeholderEn: "e.g., perceived barriers, trust, lived experience...",
        placeholderZh: "例：感知障碍、信任感、切身体验...",
        accent: "teal",
      },
    ],
    buildQuestionVi: (s) =>
      `Nhóm ${s.s || "[Mẫu]"} nhận thức và trải nghiệm như thế nào (${s.e || "[Đánh giá]"}) đối với hiện tượng ${s.pi || "[Hiện tượng]"}${s.d ? ` trong các nghiên cứu ${s.d}` : ""}?`,
    buildQuestionEn: (s) =>
      `How do ${s.s || "[Sample]"} experience and evaluate ${s.e || "[Evaluation]"} regarding ${s.pi || "[Phenomenon]"}${s.d ? ` across ${s.d} studies` : ""}?`,
    buildQuestionZh: (s) =>
      `${s.s || "[样本]"} 如何看待与体验 ${s.pi || "[现象]"} 相关的 ${s.e || "[评估维度]"}${s.d ? `（基于 ${s.d} 研究）` : ""}？`,
  },
  {
    id: "tccm",
    code: "TCCM",
    nameVi: "TCCM (Theory – Context – Characteristics – Methodology)",
    nameEn: "TCCM (Theory – Context – Characteristics – Methodology)",
    nameZh: "TCCM（理论 – 情境 – 特征 – 方法）",
    bestForVi: "Domain-based SLR chuẩn Q1 ngành Kinh doanh & Quản trị (Paul & Rosado-Serrano)",
    bestForEn: "Domain-Based Systematic Reviews in Business & Management",
    bestForZh: "商科与管理学领域系统综述（Paul & Rosado-Serrano）",
    citation: "Paul & Rosado-Serrano (2019), IMR",
    glossarySlug: "tccm-framework",
    slots: [
      {
        key: "t",
        badge: "T",
        labelVi: "Theory (Lý thuyết nền tảng)",
        labelEn: "Theory (Theoretical lenses)",
        labelZh: "Theory（理论视角）",
        placeholderVi: "VD: RBV, Institutional Theory, SOR, TAM/UTAUT...",
        placeholderEn: "e.g., RBV, Institutional Theory, S-O-R, UTAUT...",
        placeholderZh: "例：资源基础观、制度理论、SOR 模型...",
        accent: "purple",
      },
      {
        key: "c1",
        badge: "C",
        required: true,
        labelVi: "Context (Bối cảnh / Chủ đề trọng tâm)",
        labelEn: "Context / Focal Domain",
        labelZh: "Context（核心领域与情境）",
        placeholderVi: "VD: chuyển đổi xanh SME, FinTech ngân hàng số...",
        placeholderEn: "e.g., green innovation in SMEs, digital banking FinTech...",
        placeholderZh: "例：中小企业绿色创新、数字银行金融科技...",
        accent: "teal",
      },
      {
        key: "c2",
        badge: "C",
        labelVi: "Characteristics (Biến số & Mối quan hệ)",
        labelEn: "Characteristics (Antecedents / Outcomes)",
        labelZh: "Characteristics（核心变量特征）",
        placeholderVi: "VD: ESG performance, hiệu quả tài chính, rủi ro tín dụng...",
        placeholderEn: "e.g., ESG performance, financial performance, credit risk...",
        placeholderZh: "例：ESG 绩效、财务绩效、信用风险...",
        accent: "blue",
      },
      {
        key: "m",
        badge: "M",
        labelVi: "Methodology (Phương pháp)",
        labelEn: "Methodology",
        labelZh: "Methodology（研究方法）",
        placeholderVi: "VD: dữ liệu bảng DID, PLS-SEM, thực nghiệm...",
        placeholderEn: "e.g., panel DID, PLS-SEM, fsQCA, field experiments...",
        placeholderZh: "例：面板 DID、PLS-SEM、fsQCA...",
        accent: "amber",
      },
    ],
    buildQuestionVi: (s) =>
      `Tổng quan hệ thống theo khung TCCM về ${s.c1 || "[Chủ đề/Bối cảnh]"}: những lý thuyết (${s.t || "Theory"}), đặc điểm biến số (${s.c2 || "Characteristics"}) và phương pháp (${s.m || "Methodology"}) nào đang chi phối và đâu là khoảng trống tương lai?`,
    buildQuestionEn: (s) =>
      `Using the TCCM framework for ${s.c1 || "[Context]"}, which theories (${s.t || "T"}), construct characteristics (${s.c2 || "C"}), and methodologies (${s.m || "M"}) dominate the literature, and where do future research gaps lie?`,
    buildQuestionZh: (s) =>
      `基于 TCCM 框架系统综述 ${s.c1 || "[领域情境]"}：哪些理论（${s.t || "T"}）、变量特征（${s.c2 || "C"}）与方法（${s.m || "M"}）占主导，未来研究议程是什么？`,
  },
  {
    id: "ado",
    code: "ADO",
    nameVi: "ADO (Antecedents – Decisions – Outcomes)",
    nameEn: "ADO (Antecedents – Decisions – Outcomes)",
    nameZh: "ADO（前因 – 决策 – 结果）",
    bestForVi: "Tổng hợp Mô hình Khái niệm & Mạng lưới Biến số (Paul & Benito, 2018)",
    bestForEn: "Nomological Network & Conceptual Model Synthesis (Paul & Benito)",
    bestForZh: "概念模型与变量因果链综合（Paul & Benito, 2018）",
    citation: "Paul & Benito (2018), APBR",
    glossarySlug: "ado-framework",
    slots: [
      {
        key: "a",
        badge: "A",
        required: true,
        labelVi: "Antecedents (Tiền tố thúc đẩy / cản trở)",
        labelEn: "Antecedents (Drivers / Barriers)",
        labelZh: "Antecedents（驱动/阻碍前因）",
        placeholderVi: "VD: niềm tin thuật toán, nhận thức rủi ro, áp lực thể chế...",
        placeholderEn: "e.g., algorithmic trust, perceived risk, institutional pressure...",
        placeholderZh: "例：算法信任、感知风险、制度压力...",
        accent: "blue",
      },
      {
        key: "d",
        badge: "D",
        required: true,
        labelVi: "Decisions (Quyết định / Hành vi trung tâm)",
        labelEn: "Decisions (Focal Behavior / Strategy)",
        labelZh: "Decisions（核心决策/行为）",
        placeholderVi: "VD: chấp nhận AI tạo sinh, mua sắm bốc đồng, quốc tế hóa SME...",
        placeholderEn: "e.g., generative AI adoption, impulse buying, SME internationalization...",
        placeholderZh: "例：生成式 AI 采纳、冲动购买、中小企业国际化...",
        accent: "purple",
      },
      {
        key: "o",
        badge: "O",
        required: true,
        labelVi: "Outcomes (Kết quả cá nhân / tổ chức)",
        labelEn: "Outcomes (Performance / Welfare)",
        labelZh: "Outcomes（个体/组织结果）",
        placeholderVi: "VD: lòng trung thành thương hiệu, hiệu quả tài chính, gắn kết nhân viên...",
        placeholderEn: "e.g., brand loyalty, firm performance, employee engagement...",
        placeholderZh: "例：品牌忠诚度、企业绩效、员工敬业度...",
        accent: "teal",
      },
    ],
    buildQuestionVi: (s) =>
      `Những tiền tố nào (${s.a || "[Antecedents]"}) thúc đẩy quyết định ${s.d || "[Decisions]"}, và quyết định này dẫn đến các kết quả ${s.o || "[Outcomes]"} nào trong y văn hiện có?`,
    buildQuestionEn: (s) =>
      `What antecedents (${s.a || "[Antecedents]"}) shape ${s.d || "[Decisions]"}, and what outcomes (${s.o || "[Outcomes]"}) result from these decisions across prior empirical studies?`,
    buildQuestionZh: (s) =>
      `现有实证研究中，哪些前因（${s.a || "[前因]"}）驱动 ${s.d || "[核心决策]"}，并进一步带来何种结果（${s.o || "[结果]"}）？`,
  },
];

export const RESEARCH_DOMAINS: ResearchDomainConfig[] = [
  {
    id: "marketing",
    shortVi: "Marketing",
    shortEn: "Marketing",
    shortZh: "市场营销",
    nameVi: "Marketing & Hành vi Người tiêu dùng",
    nameEn: "Marketing & Consumer Behavior",
    nameZh: "市场营销与消费者行为",
    accent: "purple",
    recommendedDatabases: ["Scopus", "Web of Science", "Business Source Complete (EBSCO)", "OpenAlex"],
    journalBenchmarks: ["ABDC A*/A", "AJG/ABS 4*/4/3", "FT50 Marketing", "Scopus Q1"],
    samplePrompts: [
      {
        id: "mkt-live",
        labelVi: "Livestream & Mua sắm bốc đồng Gen Z",
        labelEn: "Gen Z Impulse Buying in Live Commerce",
        labelZh: "直播电商与 Z 世代冲动购买",
        textVi: "Tác động của tương tác người xem livestream đến hành vi mua sắm bốc đồng của Gen Z trên TikTok Shop",
        textEn: "Impact of livestream viewer interaction on Gen Z impulse buying behavior in live commerce",
        textZh: "直播电商中观众互动对 Z 世代冲动购买行为的影响",
        defaultSlots: { p: "Gen Z livestream shoppers", c1: "impulse buying behavior", c2: "live-streaming commerce" },
      },
      {
        id: "mkt-green",
        labelVi: "Greenwashing & Niềm tin thương hiệu",
        labelEn: "Greenwashing & Brand Trust",
        labelZh: "漂绿行为与品牌信任",
        textVi: "Hoài nghi greenwashing ảnh hưởng thế nào đến niềm tin thương hiệu và ý định mua xanh",
        textEn: "How greenwashing skepticism affects brand trust and green purchase intention",
        textZh: "漂绿质疑如何影响品牌信任与绿色购买意愿",
        defaultSlots: { p: "eco-conscious consumers", c1: "greenwashing skepticism and brand trust", c2: "sustainable retail" },
      },
    ],
    quickConcepts: [
      { labelVi: "Mua sắm bốc đồng", labelEn: "Impulse buying", labelZh: "冲动购买", terms: ['"impulse buy*"', '"impulsive buying"', '"unplanned purchas*"'] },
      { labelVi: "Niềm tin thương hiệu", labelEn: "Brand trust", labelZh: "品牌信任", terms: ['"brand trust"', '"brand credibility"', '"consumer trust"'] },
      { labelVi: "Greenwashing", labelEn: "Greenwashing", labelZh: "漂绿行为", terms: ['"greenwash*"', '"green skepticism"', '"environmental claim*"'] },
    ],
    quickPopulations: [
      { labelVi: "Người tiêu dùng Gen Z", labelEn: "Gen Z consumers", labelZh: "Z 世代消费者", terms: ['"Gen Z"', '"Generation Z"', '"young consumer*"'] },
      { labelVi: "Khách hàng trực tuyến", labelEn: "Online shoppers", labelZh: "网购消费者", terms: ['"online shopper*"', '"e-commerce consumer*"', '"digital buyer*"'] },
    ],
    quickContexts: [
      { labelVi: "Thương mại phát trực tiếp", labelEn: "Live commerce", labelZh: "直播电商", terms: ['"live commerce"', '"live-streaming commerce"', '"social commerce"'] },
      { labelVi: "Mạng xã hội", labelEn: "Social media", labelZh: "社交媒体", terms: ['"social media"', '"TikTok"', '"Instagram"'] },
    ],
  },
  {
    id: "finance",
    shortVi: "Tài chính & ESG",
    shortEn: "Finance & ESG",
    shortZh: "金融与 ESG",
    nameVi: "Tài chính, Ngân hàng, ESG & FinTech",
    nameEn: "Finance, Banking, ESG & FinTech",
    nameZh: "金融、银行、ESG 与金融科技",
    accent: "blue",
    recommendedDatabases: ["Scopus", "Web of Science", "SSRN", "EconLit", "OpenAlex"],
    journalBenchmarks: ["FT50 Finance", "ABDC A*/A", "AJG/ABS 4*/4/3", "Scopus Q1"],
    samplePrompts: [
      {
        id: "fin-esg",
        labelVi: "ESG Disclosure & Chi phí vốn",
        labelEn: "ESG Disclosure & Cost of Capital",
        labelZh: "ESG 信息披露与资本成本",
        textVi: "Ảnh hưởng của công bố thông tin ESG đến chi phí vốn và rủi ro sụp đổ giá cổ phiếu của doanh nghiệp niêm yết tại thị trường mới nổi",
        textEn: "Effect of ESG disclosure on cost of capital and stock price crash risk among listed firms in emerging markets",
        textZh: "新兴市场上市公司 ESG 信息披露对资本成本与股价崩盘风险的影响",
        defaultSlots: { p: "listed firms", c1: "ESG disclosure and cost of capital", c2: "emerging capital markets", i: "mandatory ESG reporting", o: "cost of capital" },
      },
      {
        id: "fin-fintech",
        labelVi: "FinTech & Tài chính toàn diện",
        labelEn: "FinTech & Financial Inclusion",
        labelZh: "金融科技与普惠金融",
        textVi: "Vai trò của công nghệ tài chính FinTech và ngân hàng số đối với tài chính toàn diện và rủi ro tín dụng tại Đông Nam Á",
        textEn: "Role of FinTech and digital banking in financial inclusion and credit risk across Southeast Asia",
        textZh: "金融科技与数字银行对东南亚普惠金融与信用风险的作用",
        defaultSlots: { p: "unbanked households and SMEs", c1: "FinTech adoption and financial inclusion", c2: "Southeast Asian banking" },
      },
    ],
    quickConcepts: [
      { labelVi: "Công bố ESG", labelEn: "ESG disclosure", labelZh: "ESG 信息披露", terms: ['"ESG disclosure*"', '"ESG performance"', '"corporate sustainability reporting"'] },
      { labelVi: "Rủi ro sụp đổ giá cổ phiếu", labelEn: "Stock price crash risk", labelZh: "股价崩盘风险", terms: ['"crash risk"', '"stock price crash*"', '"tail risk"'] },
      { labelVi: "Tài chính toàn diện", labelEn: "Financial inclusion", labelZh: "普惠金融", terms: ['"financial inclusion"', '"digital financial inclusion"', '"fintech*"'] },
    ],
    quickPopulations: [
      { labelVi: "Doanh nghiệp niêm yết", labelEn: "Listed firms", labelZh: "上市公司", terms: ['"listed firm*"', '"publicly traded compan*"', '"corporate*"'] },
      { labelVi: "Ngân hàng thương mại", labelEn: "Commercial banks", labelZh: "商业银行", terms: ['"commercial bank*"', '"banking sector"', '"financial institution*"'] },
    ],
    quickContexts: [
      { labelVi: "Thị trường mới nổi", labelEn: "Emerging markets", labelZh: "新兴市场", terms: ['"emerging market*"', '"developing econom*"', '"ASEAN"'] },
      { labelVi: "Tài chính xanh", labelEn: "Green finance", labelZh: "绿色金融", terms: ['"green finance"', '"green bond*"', '"sustainable finance"'] },
    ],
  },
  {
    id: "economics",
    shortVi: "Kinh tế & Chính sách",
    shortEn: "Economics",
    shortZh: "经济与政策",
    nameVi: "Kinh tế học, Thương mại & Chính sách công",
    nameEn: "Economics, Trade & Public Policy",
    nameZh: "经济学、贸易与公共政策",
    accent: "teal",
    recommendedDatabases: ["Scopus", "Web of Science", "EconLit", "RePEc / IDEAS", "OpenAlex"],
    journalBenchmarks: ["Top 5 Economics", "ABDC A*/A", "AJG/ABS 4*/4/3", "Scopus Q1"],
    samplePrompts: [
      {
        id: "eco-carbon",
        labelVi: "Thuế Carbon & Đổi mới Xanh",
        labelEn: "Carbon Pricing & Green Innovation",
        labelZh: "碳定价与绿色创新",
        textVi: "Tác động nhân quả của chính sách định giá carbon đến đổi mới công nghệ xanh và năng suất doanh nghiệp sản xuất",
        textEn: "Causal impact of carbon pricing policies on green innovation and manufacturing productivity",
        textZh: "碳定价政策对制造业绿色技术创新与全要素生产率的因果影响",
        defaultSlots: { p: "manufacturing firms", c1: "carbon pricing and green innovation", c2: "emission trading systems", i: "carbon tax or ETS", o: "green patents and TFP" },
      },
      {
        id: "eco-fdi",
        labelVi: "FDI & Lan tỏa Năng suất",
        labelEn: "FDI Spillovers & Productivity",
        labelZh: "FDI 溢出与生产率",
        textVi: "Hiệu ứng lan tỏa của vốn đầu tư trực tiếp nước ngoài FDI đến năng suất doanh nghiệp nội địa tại các nước đang phát triển",
        textEn: "Foreign direct investment spillovers on domestic firm productivity in developing economies",
        textZh: "发展中国家外商直接投资（FDI）对本土企业生产率的溢出效应",
        defaultSlots: { p: "domestic manufacturing firms", c1: "FDI productivity spillovers", c2: "developing economies" },
      },
    ],
    quickConcepts: [
      { labelVi: "Định giá Carbon / ETS", labelEn: "Carbon pricing / ETS", labelZh: "碳定价 / 碳交易", terms: ['"carbon pric*"', '"carbon tax*"', '"emissions trading"'] },
      { labelVi: "Năng suất nhân tố tổng hợp (TFP)", labelEn: "Total factor productivity", labelZh: "全要素生产率", terms: ['"total factor productivity"', '"firm productivity"', '"TFP"'] },
      { labelVi: "Lan tỏa FDI", labelEn: "FDI spillovers", labelZh: "FDI 溢出效应", terms: ['"foreign direct investment"', '"FDI spillover*"', '"technology spillover*"'] },
    ],
    quickPopulations: [
      { labelVi: "Doanh nghiệp sản xuất", labelEn: "Manufacturing firms", labelZh: "制造企业", terms: ['"manufacturing firm*"', '"industrial enterprise*"', '"domestic firm*"'] },
      { labelVi: "Hộ gia đình / Lao động", labelEn: "Households / Workers", labelZh: "家庭/劳动力", terms: ['"household*"', '"labor market*"', '"worker*"'] },
    ],
    quickContexts: [
      { labelVi: "Kinh tế tuần hoàn / Xanh", labelEn: "Green transition", labelZh: "绿色转型", terms: ['"green transition"', '"circular economy"', '"decarbonization"'] },
      { labelVi: "Châu Á - Thái Bình Dương", labelEn: "Asia-Pacific", labelZh: "亚太地区", terms: ['"Asia-Pacific"', '"ASEAN"', '"developing countr*"'] },
    ],
  },
  {
    id: "management",
    shortVi: "Quản trị & HRM",
    shortEn: "Management & HRM",
    shortZh: "管理与人力",
    nameVi: "Quản trị Chiến lược, Nhân sự (HRM) & Tổ chức",
    nameEn: "Strategy, HRM & Organizational Behavior",
    nameZh: "战略管理、人力资源与组织行为",
    accent: "amber",
    recommendedDatabases: ["Scopus", "Web of Science", "Business Source Complete (EBSCO)", "PsycINFO", "OpenAlex"],
    journalBenchmarks: ["FT50 Management", "AJG/ABS 4*/4/3", "ABDC A*/A", "Scopus Q1"],
    samplePrompts: [
      {
        id: "mgt-hybrid",
        labelVi: "Lãnh đạo & Làm việc Hybrid",
        labelEn: "Leadership in Hybrid Work",
        labelZh: "混合办公与领导力",
        textVi: "Phong cách lãnh đạo chuyển đổi và an toàn tâm lý ảnh hưởng thế nào đến sự gắn kết nhân viên trong mô hình làm việc kết hợp hybrid",
        textEn: "How transformational leadership and psychological safety drive employee engagement in hybrid work environments",
        textZh: "混合办公环境下变革型领导与心理安全感如何驱动员工敬业度",
        defaultSlots: { p: "knowledge workers", c1: "transformational leadership and psychological safety", c2: "hybrid work organizations", m: "psychological safety", o: "employee engagement" },
      },
      {
        id: "mgt-dynamic",
        labelVi: "Năng lực động & Chuyển đổi số SME",
        labelEn: "Dynamic Capabilities in SME Digitalization",
        labelZh: "动态能力与中小企业数字化",
        textVi: "Vai trò của năng lực động trong chuyển đổi số và hiệu quả đổi mới sáng tạo của doanh nghiệp nhỏ và vừa SME",
        textEn: "Role of dynamic capabilities in digital transformation and innovation performance of SMEs",
        textZh: "动态能力在中小企业数字化转型与创新绩效中的作用",
        defaultSlots: { p: "small and medium enterprises", c1: "dynamic capabilities and digital transformation", c2: "emerging economies" },
      },
    ],
    quickConcepts: [
      { labelVi: "An toàn tâm lý", labelEn: "Psychological safety", labelZh: "心理安全感", terms: ['"psychological safety"', '"team trust"', '"employee voice"'] },
      { labelVi: "Năng lực động", labelEn: "Dynamic capabilities", labelZh: "动态能力", terms: ['"dynamic capabilit*"', '"absorptive capacity"', '"strategic agility"'] },
      { labelVi: "Quản trị thuật toán", labelEn: "Algorithmic management", labelZh: "算法管理", terms: ['"algorithmic management"', '"AI-assisted HRM"', '"gig work*"'] },
    ],
    quickPopulations: [
      { labelVi: "Doanh nghiệp nhỏ & vừa (SME)", labelEn: "SMEs", labelZh: "中小企业", terms: ['"SME*"', '"small and medium enterprise*"', '"small business*"'] },
      { labelVi: "Nhân viên tri thức", labelEn: "Knowledge workers", labelZh: "知识型员工", terms: ['"knowledge worker*"', '"employee*"', '"remote team*"'] },
    ],
    quickContexts: [
      { labelVi: "Làm việc kết hợp (Hybrid)", labelEn: "Hybrid work", labelZh: "混合办公", terms: ['"hybrid work*"', '"remote work*"', '"telework*"'] },
      { labelVi: "Khởi nghiệp đổi mới", labelEn: "Entrepreneurship", labelZh: "创业与创新", terms: ['"startup*"', '"entrepreneurial ecosystem*"', '"new venture*"'] },
    ],
  },
  {
    id: "scm",
    shortVi: "Chuỗi cung ứng",
    shortEn: "Supply Chain",
    shortZh: "供应链运营",
    nameVi: "Chuỗi cung ứng, Logistics & Quản trị Vận hành",
    nameEn: "Supply Chain, Logistics & Operations",
    nameZh: "供应链、物流与运营管理",
    accent: "emerald",
    recommendedDatabases: ["Scopus", "Web of Science", "ScienceDirect", "IEEE Xplore", "OpenAlex"],
    journalBenchmarks: ["UTD24 / FT50 Ops", "AJG/ABS 4*/4/3", "ABDC A*/A", "Scopus Q1"],
    samplePrompts: [
      {
        id: "scm-resilience",
        labelVi: "AI & Khả năng phục hồi Chuỗi cung ứng",
        labelEn: "AI & Supply Chain Resilience",
        labelZh: "人工智能与供应链韧性",
        textVi: "Ứng dụng trí tuệ nhân tạo và phân tích dữ liệu lớn nâng cao khả năng phục hồi chuỗi cung ứng trước gián đoạn toàn cầu như thế nào",
        textEn: "How artificial intelligence and big data analytics enhance supply chain resilience against global disruptions",
        textZh: "人工智能与大数据分析如何提升全球中断背景下的供应链韧性",
        defaultSlots: { p: "global manufacturing supply chains", c1: "AI-enabled supply chain resilience", c2: "global supply disruptions" },
      },
    ],
    quickConcepts: [
      { labelVi: "Phục hồi chuỗi cung ứng", labelEn: "Supply chain resilience", labelZh: "供应链韧性", terms: ['"supply chain resilien*"', '"disruption recovery"', '"supply chain agility"'] },
      { labelVi: "Truy xuất Blockchain", labelEn: "Blockchain traceability", labelZh: "区块链溯源", terms: ['"blockchain*"', '"supply chain traceabilit*"', '"distributed ledger"'] },
      { labelVi: "Logistics xanh", labelEn: "Green logistics", labelZh: "绿色物流", terms: ['"green logistics"', '"sustainable supply chain*"', '"reverse logistics"'] },
    ],
    quickPopulations: [
      { labelVi: "Nhà cung cấp & Doanh nghiệp Logistics", labelEn: "Logistics providers & suppliers", labelZh: "物流企业与供应商", terms: ['"logistics provider*"', '"tier-1 supplier*"', '"supply chain partner*"'] },
    ],
    quickContexts: [
      { labelVi: "Gián đoạn chuỗi cung ứng", labelEn: "Supply disruptions", labelZh: "供应链中断", terms: ['"supply chain disruption*"', '"geopolitical risk"', '"post-pandemic"'] },
    ],
  },
  {
    id: "mis-ai",
    shortVi: "MIS & AI",
    shortEn: "MIS & AI",
    shortZh: "信息系统与 AI",
    nameVi: "Hệ thống Thông tin Quản lý (MIS), AI & Chuyển đổi số",
    nameEn: "Information Systems (MIS), AI & Digital Transformation",
    nameZh: "管理信息系统、AI 与数字化转型",
    accent: "cyan",
    recommendedDatabases: ["Scopus", "Web of Science", "AIS eLibrary", "IEEE Xplore", "ACM DL", "OpenAlex"],
    journalBenchmarks: ["AIS Basket of 11", "FT50 IS", "AJG/ABS 4*/4/3", "Scopus Q1"],
    samplePrompts: [
      {
        id: "mis-genai",
        labelVi: "Niềm tin AI tạo sinh & Cộng tác Người–AI",
        labelEn: "Human–GenAI Collaboration & Trust",
        labelZh: "人机协同与生成式 AI 信任",
        textVi: "Các yếu tố quyết định niềm tin và hiệu suất cộng tác giữa con người và AI tạo sinh (LLM) trong ra quyết định doanh nghiệp",
        textEn: "Determinants of trust and performance in human–generative AI collaboration for organizational decision-making",
        textZh: "企业决策中人机协同与生成式 AI 信任及绩效的影响因素",
        defaultSlots: { p: "organizational decision-makers", c1: "human-AI collaboration and algorithmic trust", c2: "generative AI enterprise systems" },
      },
    ],
    quickConcepts: [
      { labelVi: "Cộng tác Người–AI", labelEn: "Human-AI collaboration", labelZh: "人机协同", terms: ['"human-AI collaboration"', '"human-AI teaming"', '"algorithmic advice"'] },
      { labelVi: "AI có thể giải thích (XAI)", labelEn: "Explainable AI (XAI)", labelZh: "可解释人工智能", terms: ['"explainable AI"', '"XAI"', '"algorithmic transparency"'] },
      { labelVi: "Chuyển đổi số", labelEn: "Digital transformation", labelZh: "数字化转型", terms: ['"digital transformation"', '"digitalization"', '"enterprise AI"'] },
    ],
    quickPopulations: [
      { labelVi: "Người dùng hệ thống doanh nghiệp", labelEn: "Enterprise users", labelZh: "企业系统用户", terms: ['"enterprise user*"', '"knowledge professional*"', '"decision-maker*"'] },
    ],
    quickContexts: [
      { labelVi: "AI Tạo sinh & LLM", labelEn: "Generative AI & LLMs", labelZh: "生成式 AI 与大模型", terms: ['"generative AI"', '"large language model*"', '"ChatGPT"'] },
    ],
  },
  {
    id: "social-edu",
    shortVi: "Giáo dục & XH",
    shortEn: "Education & Social",
    shortZh: "教育与社科",
    nameVi: "Giáo dục, Du lịch – Khách sạn & Khoa học Xã hội",
    nameEn: "Education, Hospitality & Social Sciences",
    nameZh: "教育、旅游酒店与社会科学",
    accent: "rose",
    recommendedDatabases: ["Scopus", "Web of Science", "ERIC", "PsycINFO", "OpenAlex"],
    journalBenchmarks: ["SSCI Q1", "ABDC A*/A (Hospitality)", "AJG/ABS", "Scopus Q1"],
    samplePrompts: [
      {
        id: "edu-ai",
        labelVi: "AI Tạo sinh trong Giáo dục Đại học",
        labelEn: "Generative AI in Higher Education",
        labelZh: "高等教育中的生成式 AI",
        textVi: "Ứng dụng AI tạo sinh trong giáo dục đại học ảnh hưởng thế nào đến tư duy phản biện và liêm chính học thuật của sinh viên",
        textEn: "How generative AI in higher education affects student critical thinking and academic integrity",
        textZh: "高等教育中生成式 AI 的应用如何影响大学生批判性思维与学术诚信",
        defaultSlots: { p: "higher education students", c1: "generative AI adoption and academic integrity", c2: "university teaching and learning" },
      },
    ],
    quickConcepts: [
      { labelVi: "Liêm chính học thuật", labelEn: "Academic integrity", labelZh: "学术诚信", terms: ['"academic integrity"', '"plagiarism"', '"AI ethics in education"'] },
      { labelVi: "Du lịch bền vững", labelEn: "Sustainable tourism", labelZh: "可持续旅游", terms: ['"sustainable tourism"', '"ecotourism"', '"pro-environmental tourist*"'] },
    ],
    quickPopulations: [
      { labelVi: "Sinh viên & Giảng viên", labelEn: "Students & Faculty", labelZh: "高校师生", terms: ['"higher education student*"', '"university student*"', '"educator*"'] },
      { labelVi: "Du khách quốc tế", labelEn: "Tourists", labelZh: "游客群体", terms: ['"tourist*"', '"traveler*"', '"hospitality guest*"'] },
    ],
    quickContexts: [
      { labelVi: "Giáo dục Đại học", labelEn: "Higher education", labelZh: "高等教育", terms: ['"higher education"', '"universit*"', '"tertiary education"'] },
      { labelVi: "Khách sạn & Du lịch", labelEn: "Hospitality & Tourism", labelZh: "酒店与旅游业", terms: ['"hospitality"', '"tourism"', '"hotel industry"'] },
    ],
  },
];

export function getResearchDomain(id: string | undefined): ResearchDomainConfig {
  return RESEARCH_DOMAINS.find((d) => d.id === id) || RESEARCH_DOMAINS[0];
}

export function getQuestionFramework(id: string | undefined): QuestionFrameworkSpec {
  return QUESTION_FRAMEWORKS.find((f) => f.id === id) || QUESTION_FRAMEWORKS[0];
}

export interface FinerAuditResult {
  overall: number;
  scores: {
    key: "F" | "I" | "N" | "E" | "R";
    labelVi: string;
    labelEn: string;
    labelZh: string;
    score: number;
    tipVi: string;
    tipEn: string;
    tipZh: string;
  }[];
}

export function auditQuestionFiner(
  question: string,
  filledSlotsCount: number,
  totalSlotsCount: number
): FinerAuditResult {
  const q = question.trim();
  const words = q.split(/\s+/).filter(Boolean).length;
  const hasPlaceholders = /\[[^\]]+\]/.test(q);
  const ratio = totalSlotsCount > 0 ? filledSlotsCount / totalSlotsCount : 0;

  const feasible = Math.min(100, Math.round((hasPlaceholders ? 35 : 65) + ratio * 35 - (words > 42 ? 15 : 0)));
  const interesting = Math.min(100, Math.round(55 + (words >= 12 ? 25 : words * 2) + (filledSlotsCount >= 2 ? 20 : 0)));
  const novel = Math.min(100, Math.round(50 + (filledSlotsCount >= 3 ? 35 : filledSlotsCount * 12) + (/gap|mechanism|how|tác động|cơ chế|như thế nào|如何|机制/i.test(q) ? 15 : 0)));
  const ethical = Math.min(100, q.length > 10 ? 92 : 60);
  const relevant = Math.min(100, Math.round((hasPlaceholders ? 40 : 70) + ratio * 30));

  const scores: FinerAuditResult["scores"] = [
    {
      key: "F",
      labelVi: "Feasible (Khả thi)",
      labelEn: "Feasible",
      labelZh: "Feasible（可行性）",
      score: Math.max(20, feasible),
      tipVi: hasPlaceholders ? "Điền đủ các thành phần khung để thu hẹp phạm vi khả thi." : words > 42 ? "Câu hỏi hơi dài; cân nhắc rút gọn còn 18–32 từ." : "Phạm vi rõ ràng, đủ khả thi để xây dựng chuỗi tìm kiếm.",
      tipEn: hasPlaceholders ? "Fill remaining framework slots to bound search scope." : words > 42 ? "Slightly long; consider tightening to 18–32 words." : "Well-bounded scope suitable for systematic retrieval.",
      tipZh: hasPlaceholders ? "请补全框架要素以界定检索范围。" : words > 42 ? "问题略长，建议精简至核心要素。" : "范围明确，具备系统检索可行性。",
    },
    {
      key: "I",
      labelVi: "Interesting (Hấp dẫn)",
      labelEn: "Interesting",
      labelZh: "Interesting（学术吸引力）",
      score: Math.max(20, interesting),
      tipVi: "Kết hợp ít nhất 2 trụ cột (Khái niệm + Đối tượng/Bối cảnh) để tăng sức hút học thuật.",
      tipEn: "Linking core constructs with a distinct population/context strengthens scholarly interest.",
      tipZh: "将核心概念与特定对象/情境结合可提升期刊吸引力。",
    },
    {
      key: "N",
      labelVi: "Novel (Mới mẻ)",
      labelEn: "Novel",
      labelZh: "Novel（创新性）",
      score: Math.max(20, novel),
      tipVi: "Kiểm tra không trùng lặp trên OSF/PROSPERO và Scopus trước khi chốt đề tài.",
      tipEn: "Verify non-duplication on OSF/PROSPERO and Scopus before locking the protocol.",
      tipZh: "锁定方案前请在 OSF/PROSPERO 与 Scopus 核查是否已有同类综述。",
    },
    {
      key: "E",
      labelVi: "Ethical (Đạo đức)",
      labelEn: "Ethical",
      labelZh: "Ethical（伦理合规）",
      score: ethical,
      tipVi: "Nghiên cứu thứ cấp (SLR/Bibliometrics) có rủi ro đạo đức thấp; cần minh bạch quy trình PRISMA & khai báo AI.",
      tipEn: "Secondary reviews carry low ethical risk; ensure transparent PRISMA & AI disclosure.",
      tipZh: "二次文献综述伦理风险低，需确保 PRISMA 流程与 AI 使用透明披露。",
    },
    {
      key: "R",
      labelVi: "Relevant (Ý nghĩa)",
      labelEn: "Relevant",
      labelZh: "Relevant（理论与实践价值）",
      score: Math.max(20, relevant),
      tipVi: "Chỉ rõ hàm ý lý thuyết (Theory) hoặc hàm ý quản trị/chính sách cho đối tượng mục tiêu.",
      tipEn: "Clarify theoretical contribution and managerial/policy relevance for the target group.",
      tipZh: "明确对目标群体的理论贡献与管理/政策启示。",
    },
  ];

  const overall = Math.round(scores.reduce((acc, s) => acc + s.score, 0) / scores.length);
  return { overall, scores };
}
