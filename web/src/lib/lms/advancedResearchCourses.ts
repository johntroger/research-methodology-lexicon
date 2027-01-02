import {
  ACADEMY_COURSES,
  pickAcademyTri,
  type AcademyCourse,
  type TriText,
} from "../academy/academy-types-roadmap.ts";
import {
  PRACTICE_MCQ_BANK,
  METHODOLOGY_FLASHCARDS,
  REVIEWER2_FLAW_CASES,
} from "../academy/academy-practice-data.ts";
import type {
  LmsAcademicLevel,
  LmsAnnouncement,
  LmsCapstoneScenario,
  LmsClass,
  LmsCourseBundle,
  LmsCoverTheme,
  LmsFlashcard,
  LmsItem,
  LmsModule,
  LmsPracticeQuestion,
  LmsRelatedLabBridge,
  LmsResearchCategoryId,
  LmsResourcePortal,
  LmsRubricCriterion,
} from "./types.ts";

type SupportedLang = "vi" | "en" | "zh";

interface AdvancedCourseBlueprint {
  legacyCourseId: string;
  joinCode: string;
  courseId: string;
  coverTheme: LmsCoverTheme;
  categoryId: LmsResearchCategoryId;
  academicLevel: LmsAcademicLevel;
  credits: number;
  estimatedHours: number;
  semester: TriText;
  oerTitle: TriText;
  oerSummary: TriText;
  oerUrl: string;
  capstone: {
    title: TriText;
    description: TriText;
    deliverables: TriText[];
  };
  portals: Array<{
    name: TriText;
    url: string;
    category: TriText;
  }>;
  relatedLabs: LmsRelatedLabBridge[];
  workedExamples: TriText[];
  assignmentPrompt: {
    title: TriText;
    summary: TriText;
    aiLevel: "AI-1" | "AI-2";
    body: TriText;
    submissionHint: TriText;
    rubric: Array<{
      criterion: TriText;
      weightPercent: number;
      maxPoints: number;
      description: TriText;
    }>;
  };
  extraQuestions: Array<{
    id: string;
    question: TriText;
    options: [TriText, TriText, TriText, TriText];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: TriText;
  }>;
}

const ADVANCED_BLUEPRINTS: AdvancedCourseBlueprint[] = [
  {
    legacyCourseId: "course-foundations-design",
    joinCode: "FNDN01",
    courseId: "RM-101",
    coverTheme: "emerald-forest",
    categoryId: "FOUNDATIONS_DESIGN",
    academicLevel: "undergrad",
    credits: 2,
    estimatedHours: 90,
    semester: {
      vi: "2 Tín chỉ • 90 giờ • Miễn phí",
      en: "2 Credits • 90 Hours • Free",
      zh: "2 学分 • 90 学时 • 免费",
    },
    oerTitle: {
      vi: "Giáo trình Mở Quốc tế: Social Science Research — Anol Bhattacherjee (CC-BY 3.0)",
      en: "Open Textbook: Social Science Research — Anol Bhattacherjee (CC-BY 3.0)",
      zh: "国际开放教材：Social Science Research — Anol Bhattacherjee (CC-BY 3.0)",
    },
    oerSummary: {
      vi: "Sách giáo khoa đại học mở chuẩn quốc tế (USF Digital Commons) về triết học khoa học, thiết kế nghiên cứu và đo lường.",
      en: "Peer-reviewed open textbook from University of South Florida covering philosophy of science, research design, and validity.",
      zh: "南佛罗里达大学出版的权威开放获取教材，涵盖科学哲学、研究设计、构念操作化与效度体系。",
    },
    oerUrl: "https://digitalcommons.usf.edu/oa_textbooks/3/",
    capstone: {
      title: {
        vi: "Dự án Đề cương Chuẩn FINER & Ma trận Khung Lý thuyết – Khái niệm",
        en: "FINER Research Proposal & Theoretical-Conceptual Alignment Dossier",
        zh: "基于 FINER 标准的开题报告与理论—概念框架对齐档案",
      },
      description: {
        vi: "Chọn một bài toán kinh tế, quản trị hoặc hành vi số thực tiễn; bóc tách từng lớp Mô hình Củ hành (Research Onion), chứng minh Khoảng trống Lý thuyết (Mechanism / Boundary Gap) và thiết lập Mô hình Khái niệm có giả thuyết bác bỏ được theo Karl Popper.",
        en: "Select a real-world management or digital economy phenomenon, peel through Saunders' Research Onion layers, establish a mechanism or boundary-condition gap, and specify falsifiable Popperian hypotheses.",
        zh: "选取一个真实的经管或数字经济现象，逐层梳理 Saunders 研究洋葱模型，确立机制或边界条件研究空白，并构建符合波普尔可证伪性原则的假设模型。",
      },
      deliverables: [
        {
          vi: "Ma trận định vị Research Gap từ 15–25 bài báo bình duyệt",
          en: "Literature Gap Synthesis Matrix across 15-25 peer-reviewed papers",
          zh: "基于 15–25 篇同行评审文献的研究空白定位矩阵",
        },
        {
          vi: "Sơ đồ Conceptual Framework kèm giải thích cơ chế Theoretical Framework",
          en: "Conceptual Framework diagram anchored in an explanatory Theoretical Framework",
          zh: "依托成熟理论机制支撑的概念框架模型图与假设推导",
        },
        {
          vi: "Bảng kiểm toán 4 trụ cột Độ giá trị (Internal, External, Construct, Statistical)",
          en: "Four-Pillar Validity Audit Table (Internal, External, Construct, Statistical)",
          zh: "四大效度支柱（内部、外部、构念、统计结论）风险审计表",
        },
      ],
    },
    portals: [
      {
        name: {
          vi: "Bhattacherjee OER Textbook (USF)",
          en: "Bhattacherjee OER Textbook (USF)",
          zh: "Bhattacherjee 开放教材 (USF)",
        },
        url: "https://digitalcommons.usf.edu/oa_textbooks/3/",
        category: { vi: "Giáo trình OER", en: "OER Textbook", zh: "开放教材" },
      },
      {
        name: {
          vi: "Open Science Framework (OSF Preregistration)",
          en: "Open Science Framework (OSF Preregistration)",
          zh: "OSF 开放科学预注册平台",
        },
        url: "https://osf.io/",
        category: { vi: "Khoa học Mở", en: "Open Science", zh: "开放科学" },
      },
      {
        name: {
          vi: "APA Style 7th Edition",
          en: "APA Style 7th Edition",
          zh: "APA 7th 官方引用规范",
        },
        url: "https://apastyle.apa.org/",
        category: { vi: "Chuẩn trích dẫn", en: "Citation Standard", zh: "引用标准" },
      },
    ],
    relatedLabs: [
      {
        href: "/mo-phong",
        label: {
          vi: "Lab Mô phỏng Thiết kế 8 Bước",
          en: "8-Step Research Simulation Lab",
          zh: "8 步科研全流程模拟实验室",
        },
      },
      {
        href: "/research-lab/frameworks",
        label: {
          vi: "Lab Khung Câu hỏi FINER & PICO",
          en: "FINER & PICO Frameworks Lab",
          zh: "FINER 与研究问题框架实验室",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/so-sanh",
        label: {
          vi: "Radar So sánh 6 Chiều Phương pháp",
          en: "6-Axis Method Comparison Radar",
          zh: "六维研究方法对比雷达实验室",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ thực tiễn: Một sinh viên muốn nghiên cứu 'Ứng dụng AI trong ngân hàng số Việt Nam'. Nếu chạy khảo sát ngay mà chưa chốt lớp Triết lý & Chiến lược trên Research Onion, sinh viên dễ trộn lẫn câu hỏi khám phá 'Tại sao khách hàng sợ AI?' (cần Định tính Quy nạp) với câu hỏi kiểm định 'Minh bạch giải thích XAI tác động bao nhiêu tới ý định dùng?' (cần Định lượng Suy diễn).",
        en: "Worked Case: A researcher studying 'AI in digital banking' who skips the Research Onion layers often mixes an inductive question ('How do users make sense of AI opacity?') with a deductive test ('Does XAI transparency increase adoption intention?'). Aligning paradigm -> reasoning -> strategy prevents fatal design mismatch.",
        zh: "实战解析：研究“数字银行 AI 应用”时，若跳过研究洋葱外层直接发问卷，极易将归纳型探索问题（“用户如何理解算法黑箱？”）与演绎型检验问题（“XAI 透明度对采纳意愿的净效应有多大？”）混为一谈。先锁定哲学与推理路径，才能避免方法错配。",
      },
      {
        vi: "Ví dụ chuyển đổi Gap yếu sang Gap chuẩn Q1: Thay vì viết 'Chưa có nghiên cứu nào đo tác động làm việc từ xa tới năng suất tại TP.HCM' (Contextual gap yếu), hãy nâng cấp thành Boundary-condition Gap: 'Các nghiên cứu trước mâu thuẫn về tác động của làm việc từ xa lên sáng tạo (r dao động từ -0.18 đến +0.31); nghiên cứu này đề xuất Mức độ phụ thuộc lẫn nhau của nhiệm vụ (Task Interdependence) làm biến điều tiết giải thích khi nào hiệu ứng đảo chiều.'",
        en: "Upgrading a Weak Gap to a Q1 Gap: Replace 'No study has tested remote work productivity in City X' with a theoretical boundary-condition tension: 'Prior studies report conflicting effects of remote work on innovation (r = -0.18 to +0.31); we introduce Task Interdependence as the theoretical boundary condition explaining when remote autonomy shifts from asset to liability.'",
        zh: "从薄弱情境空白升级至 Q1 理论空白：摒弃“某城市尚未研究远程办公效率”的表述，改写为理论张力驱动的边界条件空白：“既有研究关于远程办公对创新绩效的影响结论不一（r 介于 -0.18 至 +0.31）；本研究引入‘任务互赖性’作为核心调节边界，阐明远程自主权何时由促进转为抑制。”",
      },
      {
        vi: "Ví dụ đối chiếu Khung Lý thuyết vs Khung Khái niệm: Trong đề tài về Thương mại trực tiếp (Livestream Commerce), Lý thuyết Tín hiệu (Signaling Theory — Spence, 1973) là Theoretical Framework giải thích cách tín hiệu tốn kém giảm bất cân xứng thông tin; còn sơ đồ gồm [Uy tín KOL] & [Chứng nhận bảo hành] -> (Niềm tin nhận thức) -> [Hành vi mua] điều tiết bởi [Độ mơ hồ sản phẩm] chính là Conceptual Framework.",
        en: "Worked Distinction: In a livestream commerce study, Signaling Theory (Spence, 1973) serves as the Theoretical Framework explaining how costly signals reduce information asymmetry, while the author's specific diagram linking [Streamer Credibility] & [Warranty Signal] -> [Cognitive Trust] -> [Purchase] moderated by [Product Ambiguity] is the Conceptual Framework.",
        zh: "实例对照：在直播电商研究中，信号理论（Signaling Theory, Spence, 1973）作为理论框架解释高成本信号如何缓解信息不对称；而作者绘制的“主播专业度 / 质保承诺 -> 认知信任 -> 购买行为（受产品模糊性调节）”假设路径图则是概念框架。",
      },
      {
        vi: "Ví dụ đánh đổi 4 Trụ cột Độ giá trị: Một thí nghiệm phòng lab phân nhóm ngẫu nhiên 200 sinh viên xem 2 giao diện vay vốn có Internal Validity rất cao (khử sạch biến nhiễu), nhưng External Validity hạn chế hơn dữ liệu giao dịch thật của 50.000 khách hàng ngân hàng (vốn giàu tính thực tế nhưng dễ dính nội sinh tự chọn mẫu). Vì vậy nhiều bài báo Q1 kết hợp Study 1 (Dữ liệu thực địa) + Study 2 (Thí nghiệm kiểm chứng cơ chế)!",
        en: "Validity Trade-off Example: A randomized lab vignette with N = 200 students achieves high Internal Validity by eliminating confounders, whereas archival bank records of N = 50,000 borrowers offer high External Validity but suffer self-selection endogeneity. Pairing Study 1 (Field data) + Study 2 (Randomized experiment) achieves full-spectrum validity.",
        zh: "四大效度权衡实例：200 名被试随机分组的实验室情境实验具备极高内部效度，但外部推广性有限；而 5 万名银行借款人的真实交易档案外部效度极强，却面临自选择内生性。因此顶刊常采用“研究一（实地档案数据）+ 研究二（随机对照实验）”实现优势互补。",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn (Capstone): Bản Thuyết minh Thiết kế Nghiên cứu & Kiểm toán 4 Độ Giá trị",
        en: "Capstone Assignment: Research Design Prospectus & Four-Validity Audit",
        zh: "期末综合实训作业：研究设计开题方案与四大效度审计报告",
      },
      summary: {
        vi: "Xây dựng thuyết minh đề tài 1.500–2.500 từ theo chuẩn Research Onion, FINER và Popperian Falsificationism.",
        en: "Author a 1,500-2,500 word research design brief anchored in Saunders' Research Onion, FINER, and falsifiable hypotheses.",
        zh: "撰写一份 1,500–2,500 字的规范研究设计方案，贯彻研究洋葱模型、FINER 准则与可证伪假设推导。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Bài tập Lớn (RM-101 / FNDN01)\n\nThực hành tại [Lab Mô phỏng 8 Bước](/mo-phong) và hoàn thiện hồ sơ Đề cương ngắn gồm 4 phần:\n\n1. **Câu hỏi Nghiên cứu & Kiểm định FINER:** Phát biểu 1–2 câu hỏi nghiên cứu chính và chấm điểm khả thi theo 5 tiêu chí FINER.\n2. **Định vị Khoảng trống Lý thuyết:** Đối chiếu tối thiểu 10 bài báo bình duyệt để chỉ ra mâu thuẫn thực nghiệm, cơ chế hộp đen hoặc điều kiện biên chưa được giải quyết.\n3. **Khung Lý thuyết & Khung Khái niệm:** Trình bày rõ 1–2 lý thuyết nền (Theoretical Framework) và vẽ sơ đồ giả thuyết $H_1, H_2...$ có khả năng bị bác bỏ (Falsifiable).\n4. **Ma trận Kiểm soát 4 Trụ cột Độ giá trị:** Dự báo ít nhất 1 mối đe dọa cho từng trụ cột (Statistical, Internal, Construct, External Validity) và biện pháp khắc phục.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1 — Hỗ trợ tra cứu có khai báo)\n> Được phép dùng công cụ AI hỗ trợ rà soát ngữ pháp hoặc gợi ý từ khóa tìm kiếm, nhưng **nghiêm cấm dùng AI sinh khống danh mục tài liệu tham khảo**. Mọi trích dẫn APA 7 phải có DOI/URL xác thực.",
        en: "## Capstone Assignment Instructions (RM-101 / FNDN01)\n\nUse the [8-Step Research Simulation Lab](/mo-phong) and submit a concise 4-part Research Design Dossier:\n\n1. **Research Question & FINER Audit:** Formulate 1-2 focal research questions and justify them across all 5 FINER dimensions.\n2. **Theoretical Gap Positioning:** Synthesize at least 10 peer-reviewed articles to isolate an unresolved empirical tension, black-box mechanism, or boundary condition.\n3. **Theoretical vs. Conceptual Framework:** Specify your underlying explanatory theory and draw a falsifiable directional Conceptual Model ($H_1, H_2...$).\n4. **Four-Pillar Validity Defense Matrix:** Identify the primary threat to Statistical, Internal, Construct, and External Validity in your design and state concrete remedies.\n\n> [!WARNING] Academic Integrity Policy (Level AI-1 — Disclosed Assistance Only)\n> You may use AI tools for language polishing or keyword brainstorming with explicit disclosure, but **AI-fabricated citations are strictly prohibited**. Every APA 7 reference must include a verifiable DOI.",
        zh: "## 综合实训作业要求 (RM-101 / FNDN01)\n\n结合[8 步科研全流程模拟实验室](/mo-phong)完成一份包含四个核心模块的开题设计档案：\n\n1. **研究问题与 FINER 评估：** 凝练 1–2 个核心研究问题，并按 FINER 五维标准逐项论证可行性与创新性。\n2. **理论研究空白定位：** 梳理至少 10 篇同行评审文献，明确指出既有研究的结论冲突、黑箱机制或边界条件缺口。\n3. **理论框架与概念模型：** 阐明支撑因果机制的基础理论，绘制包含方向性可证伪假设（$H_1, H_2...$）的概念模型图。\n4. **四大效度威胁防御矩阵：** 针对统计结论、内部、构念与外部效度各识别至少一项潜在威胁并给出设计控制方案。\n\n> [!WARNING] 学术诚信与 AI 合规政策（AI-1 级：受限辅助须披露）\n> 允许在明确披露前提下使用 AI 辅助润色或拓展检索词，**严禁使用 AI 编造虚假参考文献**。所有 APA 7 引文须附真实可核验的 DOI。",
      },
      submissionHint: {
        vi: "Dán liên kết Google Docs / OSF / GitHub (chế độ Anyone with the link can view) và tự chấm theo Rubric 10 điểm bên dưới.",
        en: "Paste your Google Docs / OSF / GitHub view link and record your self-assessed rubric score out of 10.",
        zh: "粘贴 Google Docs / OSF / GitHub 公开查看链接，并对照下方 10 分制量表完成自评。",
      },
      rubric: [
        {
          criterion: { vi: "Câu hỏi & Research Gap", en: "RQ & Theoretical Gap", zh: "研究问题与理论空白" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Vượt qua lối mòn 'chưa ai làm ở địa phương X'; chỉ rõ mâu thuẫn lý thuyết hoặc điều kiện biên có trích dẫn chuẩn.",
            en: "Moves beyond naive contextual gaps to articulate a clear theoretical tension, mechanism, or boundary gap.",
            zh: "超越简单地域空白，依托权威文献清晰界定理论冲突、黑箱机制或边界条件。",
          },
        },
        {
          criterion: { vi: "Nhất quán Research Onion", en: "Research Onion Alignment", zh: "研究洋葱层级一致性" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Triết lý nghiên cứu, cách tiếp cận suy diễn/quy nạp và chiến lược thu thập dữ liệu khớp nhau chặt chẽ.",
            en: "Coherent alignment across philosophy, deductive/inductive reasoning, strategy, and time horizon.",
            zh: "科学哲学、推理路径、研究策略与时间维度之间逻辑自洽、无内在冲突。",
          },
        },
        {
          criterion: { vi: "Giả thuyết Bác bỏ được", en: "Falsifiable Hypotheses", zh: "可证伪假设与理论支撑" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Tách bạch đúng Theoretical vs Conceptual Framework; mỗi giả thuyết có chiều hướng rõ và kiểm định được.",
            en: "Clean separation of Theoretical vs. Conceptual Framework; every hypothesis is directional and refutable.",
            zh: "准确区分理论框架与概念模型，每条假设方向明确且具备实证可证伪性。",
          },
        },
        {
          criterion: { vi: "Kiểm toán 4 Độ Giá trị & APA 7", en: "Validity Audit & APA 7", zh: "四大效度审计与引文规范" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Nhận diện trúng rủi ro 4 trụ cột Validity; 100% tài liệu tham khảo đúng chuẩn APA 7th và có DOI thật.",
            en: "Concrete mitigation for all 4 validity pillars; 100% verified APA 7th citations with valid DOIs.",
            zh: "针对四大效度提出切实控制措施；全部参考文献符合 APA 7th 规范且 DOI 真实有效。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "fndn-q4",
        question: {
          vi: "Theo Saunders' Research Onion, trình tự thiết kế nào dưới đây là ĐÚNG chuẩn phương pháp luận?",
          en: "According to Saunders' Research Onion, which sequence follows the proper methodological design order?",
          zh: "依据 Saunders 研究洋葱模型，下列哪项设计顺序符合规范的方法论逻辑？",
        },
        options: [
          {
            vi: "Chọn phần mềm SmartPLS -> Phát bảng hỏi -> Chọn lý thuyết nền -> Đặt câu hỏi nghiên cứu",
            en: "Pick SmartPLS software -> Distribute survey -> Choose grand theory -> Write research question",
            zh: "选定 SmartPLS 软件 -> 发放问卷 -> 寻找基础理论 -> 提出研究问题",
          },
          {
            vi: "Triết lý khoa học -> Tiếp cận Suy diễn/Quy nạp -> Chiến lược nghiên cứu -> Lát cắt thời gian -> Kỹ thuật thu thập & phân tích",
            en: "Philosophy -> Deductive/Inductive Approach -> Research Strategy -> Time Horizon -> Data Collection & Analysis",
            zh: "科学哲学 -> 演绎/归纳路径 -> 研究策略 -> 时间维度 -> 数据采集与分析技术",
          },
          {
            vi: "Thu thập dữ liệu thứ cấp -> Chạy hồi quy -> Xóa biến không có ý nghĩa -> Viết giả thuyết khớp kết quả",
            en: "Download data -> Run regressions -> Drop non-significant variables -> Write hypotheses after results are known",
            zh: "下载二手数据 -> 运行回归 -> 删去不显著变量 -> 根据显著结果反推研究假设",
          },
          {
            vi: "Chọn cỡ mẫu n = 100 -> Chạy Cronbach's Alpha -> Kết luận nhân quả tuyệt đối",
            en: "Pick N = 100 -> Run Cronbach's alpha -> Claim definitive causal proof",
            zh: "设定样本量 N = 100 -> 计算信度系数 -> 直接宣称确立绝对因果关系",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Mô hình Củ hành (Saunders et al., 2023) đi từ tầng nhận thức luận bên ngoài vào kỹ thuật đo lường ở tâm. Phương án C còn vi phạm lỗi HARKing (đặt giả thuyết sau khi biết kết quả).",
          en: "Saunders' Research Onion peels inward from philosophical assumptions and reasoning approach to strategy, time horizon, and concrete analytic procedures. Option C commits HARKing.",
          zh: "Saunders 研究洋葱模型强调由外层哲学假设向内层研究策略、时间维度与具体技术逐层推进；选项 C 则犯了典型 HARKing（事后迎合结果编造假设）错误。",
        },
      },
      {
        id: "fndn-q5",
        question: {
          vi: "Một nghiên cứu khảo sát thu được n = 5.000 phiếu nhưng chỉ khảo sát những khách hàng đang tiếp tục dùng ứng dụng (bỏ qua hoàn toàn nhóm đã xóa ứng dụng). Trụ cột độ giá trị nào bị tổn hại nghiêm trọng nhất?",
          en: "A survey collects N = 5,000 responses exclusively from active app users while ignoring churned users who uninstalled the app. Which validity pillar is most severely compromised?",
          zh: "某调查收集了 N = 5,000 份活跃用户样本，却完全忽略了已卸载流失的用户群体。这最严重损害了哪项效度支柱？",
        },
        options: [
          {
            vi: "Không bị ảnh hưởng gì vì cỡ mẫu n = 5.000 đã vượt xa mọi tiêu chuẩn thống kê.",
            en: "No validity is harmed because N = 5,000 exceeds every sample-size threshold.",
            zh: "没有任何损害，因为 5,000 样本量已远超所有统计学最低门槛。",
          },
          {
            vi: "Độ giá trị nội tại & ngoại tại (Internal & External Validity) do thiên lệch sống sót / chọn mẫu (Survivorship & Selection Bias).",
            en: "Internal and External Validity due to severe Survivorship / Sample Selection Bias.",
            zh: "由于严重的幸存者偏差与样本选择偏误，同时损害内部效度与外部推广效度。",
          },
          {
            vi: "Chỉ ảnh hưởng đến hệ số Cronbach's Alpha của bảng hỏi.",
            en: "It affects only the Cronbach's alpha internal consistency of the Likert items.",
            zh: "仅影响问卷李克特题项的 Cronbach's α 内部一致性系数。",
          },
          {
            vi: "Làm tăng lực thống kê lên quá mức 100%.",
            en: "It pushes statistical power above 100%.",
            zh: "会导致统计检验功效超过 100%。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Cỡ mẫu lớn không cứu được thiết kế chọn mẫu chệch! Chỉ khảo sát người còn ở lại tạo ra Survivorship Bias làm ước lượng chệch hoàn toàn và không thể khái quát hóa cho toàn bộ người dùng.",
          en: "Large N cannot fix selection bias: sampling only survivors truncates the outcome distribution, biasing causal estimates and invalidating population generalization.",
          zh: "大样本无法挽救抽样选择偏误！仅调查留存用户造成严重的幸存者偏差，令参数估计有偏且无法推广至总体用户。",
        },
      },
      {
        id: "fndn-q6",
        question: {
          vi: "Phát biểu Research Gap nào sau đây thuyết phục Tổng biên tập tạp chí quốc tế Q1 nhất?",
          en: "Which Research Gap framing is most compelling to an Editor-in-Chief at a Q1 international journal?",
          zh: "下列哪种研究空白（Research Gap）的表述最能说服国际 Q1 期刊主编？",
        },
        options: [
          {
            vi: "Đề tài này rất mới vì chưa từng được khảo sát tại các doanh nghiệp vừa và nhỏ ở tỉnh Bình Dương.",
            en: "This topic is novel because no survey has been conducted among SMEs in Province X.",
            zh: "该选题非常新颖，因为此前从未在某省中小企业群体中发放过类似问卷。",
          },
          {
            vi: "Các nghiên cứu trước cho kết quả trái ngược về tác động của minh bạch lương lên gắn kết; chúng tôi tích hợp Lý thuyết So sánh Xã hội để chỉ ra Công bằng phân phối điều tiết chiều hướng tác động này.",
            en: "Prior studies show conflicting effects of pay transparency on engagement; drawing on Social Comparison Theory, we identify Distributive Justice Climate as the boundary condition reconciling when transparency motivates versus alienates.",
            zh: "既有文献关于薪酬透明度对敬业度的影响结论相悖；本研究基于社会比较理论，提出“分配公平氛围”作为调和上述矛盾的关键边界条件。",
          },
          {
            vi: "Chúng tôi chạy lại mô hình y hệt bài báo năm 2021 nhưng đổi từ phần mềm SPSS sang SmartPLS 4.",
            en: "We replicate a 2021 survey model verbatim but switch software from SPSS to SmartPLS 4.",
            zh: "我们完全照搬 2021 年某篇论文的变量模型，只是将分析软件从 SPSS 换成了 SmartPLS 4。",
          },
          {
            vi: "Chuyển đổi xanh là chủ đề đang được báo chí nhắc đến rất nhiều trong năm nay.",
            en: "Green transition has been frequently mentioned in news headlines this year.",
            zh: "绿色转型是今年新闻媒体报道热度极高的热门词汇。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Tạp chí Q1 tìm kiếm đóng góp lý thuyết (giải quyết mâu thuẫn học thuật hoặc mở rộng điều kiện biên của lý thuyết), không nhận bài chỉ thay đổi địa điểm khảo sát hoặc đổi phần mềm chạy lại mô hình cũ.",
          en: "Q1 editors prioritize theoretical contribution—resolving scholarly puzzles or establishing boundary conditions—rather than mere geographic replication or software substitution.",
          zh: "Q1 顶刊看重原创理论贡献（化解学术分歧或拓展理论边界），绝不会仅因更换调查地点或统计软件而录用稿件。",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-survey-pls-sem",
    joinCode: "Q1SEM1",
    courseId: "RM-201",
    coverTheme: "ocean-indigo",
    categoryId: "SURVEY_SEM",
    academicLevel: "masters",
    credits: 3,
    estimatedHours: 120,
    semester: {
      vi: "3 Tín chỉ • 120 giờ • Miễn phí",
      en: "3 Credits • 120 Hours • Free",
      zh: "3 学分 • 120 学时 • 免费",
    },
    oerTitle: {
      vi: "Tài liệu Chuẩn Quốc tế: APA JARS-Quant & Thiết kế Đo lường Tâm trắc học",
      en: "International Standard: APA JARS-Quant & Psychometric Reporting Guidelines",
      zh: "国际权威标准：APA JARS-Quant 定量与测量模型报告准则",
    },
    oerSummary: {
      vi: "Chuẩn báo cáo thống kê, độ tin cậy thang đo, CFA/SEM và kiểm soát sai lệch khảo sát theo Hiệp hội Tâm lý học Hoa Kỳ.",
      en: "Official APA Style Journal Article Reporting Standards for psychometric reliability, CFA/SEM fit, and survey design.",
      zh: "美国心理学会官方期刊论文报告标准，规范量表信效度、CFA/SEM 拟合指标与抽样披露。",
    },
    oerUrl: "https://apastyle.apa.org/",
    capstone: {
      title: {
        vi: "Dự án Thẩm định Mô hình Khảo sát 2 Đợt (Time-Lagged) & Kiểm định PLS-SEM / CB-SEM Toàn diện",
        en: "Two-Wave Survey Instrument & Full Measurement/Structural SEM Validation Project",
        zh: "两波次时滞问卷设计与 CB-SEM / PLS-SEM 双阶段完整检验项目",
      },
      description: {
        vi: "Thiết kế bảng hỏi đa khái niệm có thích ứng đa văn hóa (Back-Translation), cài biến Marker chống Common Method Bias, kiểm toán dữ liệu CSV (loại Straightlining, kiểm tra VIF) và thực hiện báo cáo 2 bước SEM: Loadings, CR/rho_A, AVE, HTMT Bootstrap, hiệu ứng gián tiếp Bootstrap 10.000 mẫu, PLSpredict và Gaussian Copula.",
        en: "Design a back-translated multi-construct survey with an embedded CMB marker variable, audit raw CSV responses for straightlining, and report full two-stage SEM diagnostics (Loadings, CR/rho_A, AVE, bootstrapped HTMT, 10,000-sample mediation, PLSpredict, and Gaussian Copula).",
        zh: "设计经过盲法回译并嵌入 CMB 标记变量的多构念问卷，对原始 CSV 数据执行直线作答清洗，并完成两阶段 SEM 报告（载荷、CR/rho_A、AVE、HTMT 置信区间、万次 Bootstrap 中介、PLSpredict 与高斯 Copula）。",
      },
      deliverables: [
        {
          vi: "Ma trận Thang đo gốc (Reflective vs Formative) + Quy trình Back-Translation",
          en: "Construct Operationalization Matrix (Reflective vs. Formative) & Back-Translation Log",
          zh: "构念测量操作化矩阵（区分反映型与形成型）及盲法回译记录",
        },
        {
          vi: "Báo cáo Kiểm toán Dữ liệu & Kiểm soát CMB (Time-lag / Marker Variable / Full Collinearity VIF)",
          en: "Data Screening & CMB Diagnostic Report (Marker Variable & Full Collinearity VIF < 3.3)",
          zh: "数据法医清洗与共同方法偏差诊断报告（标记变量法与全共线性 VIF < 3.3）",
        },
        {
          vi: "Bảng Kết quả Measurement Model & Structural Model + PLSpredict chuẩn APA 7",
          en: "APA 7 Measurement Model, Structural Path, Mediation & PLSpredict Tables",
          zh: "符合 APA 7 规范的测量模型、结构路径、中介效应与 PLSpredict 预测对比表",
        },
      ],
    },
    portals: [
      {
        name: { vi: "APA JARS-Quant Standards", en: "APA JARS-Quant Standards", zh: "APA JARS-Quant 报告标准" },
        url: "https://apastyle.apa.org/",
        category: { vi: "Chuẩn báo cáo", en: "Reporting Standard", zh: "报告规范" },
      },
      {
        name: { vi: "LibreTexts Psychometrics & Stats", en: "LibreTexts Psychometrics & Stats", zh: "LibreTexts 统计与测量开放库" },
        url: "https://stats.libretexts.org/",
        category: { vi: "Thống kê OER", en: "Statistics OER", zh: "开放统计库" },
      },
      {
        name: { vi: "OSF Survey Preregistration", en: "OSF Survey Preregistration", zh: "OSF 问卷研究预注册" },
        url: "https://osf.io/",
        category: { vi: "Khoa học Mở", en: "Open Science", zh: "开放科学" },
      },
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
        label: {
          vi: "Trạm Phương pháp CB-SEM & PLS-SEM",
          en: "CB-SEM & PLS-SEM Method Studio",
          zh: "CB-SEM 与 PLS-SEM 方法专页",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/kiem-toan-csv",
        label: {
          vi: "Lab Kiểm toán Pháp y Dữ liệu CSV",
          en: "CSV Data Forensic Audit Lab",
          zh: "CSV 数据法医审计实验室",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/tinh-co-mau",
        label: {
          vi: "Máy tính Cỡ mẫu G*Power & RMSEA",
          en: "G*Power & RMSEA Sample Size Lab",
          zh: "G*Power 与 SEM 样本量计算器",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ phân biệt Reflective vs Formative: Khái niệm 'Sự hài lòng công việc' là Reflective (3 câu hỏi 'Tôi yêu thích công việc', 'Tôi hài lòng với công việc hiện tại', 'Công việc mang lại niềm vui' phản ánh cùng 1 tâm trạng và tương quan r > 0.70). Ngược lại, 'Chất lượng dịch vụ điện tử (E-S-QUAL)' gồm [Tốc độ tải trang], [Bảo mật thanh toán], [Hỗ trợ đổi trả] là Formative bậc 2: một website tải cực nhanh vẫn có thể rò rỉ thẻ tín dụng — nếu bạn xóa biến [Bảo mật] vì tương quan thấp, bạn đã làm hỏng hoàn toàn khái niệm!",
        en: "Worked Contrast: 'Job Satisfaction' is Reflective (items covary highly and are interchangeable manifestations of one attitude). By contrast, 'E-Service Quality' formed by [Site Speed], [Payment Security], and [Return Logistics] is Formative: fast page load need not correlate with card security, and deleting [Payment Security] due to low item correlation amputates a vital piece of the construct!",
        zh: "实例辨析：“工作满意度”属于反映型构念（各题项高度相关、彼此可互换）；而由“页面加载速度”、“支付安全性”、“退换货物流”共同构成的“电子服务质量”属于形成型构念：网站加载极快不代表支付一定安全，若因题项相关性低而误删“支付安全”，将直接割裂构念完整性！",
      },
      {
        vi: "Ví dụ thiết kế chống CMB đạt chuẩn Q1: Thay vì phát 1 biểu mẫu Google Forms duy nhất hỏi nhân viên cả 'Phong cách lãnh đạo chuyển đổi của sếp' (X) lẫn 'Hiệu suất sáng tạo của bản thân' (Y) trong 5 phút, nhóm nghiên cứu thu thập Đợt 1 (T1): nhân viên đánh giá X + biến kiểm soát + 3 câu Marker Variable ('Sở thích màu xanh dương'); 3 tuần sau ở Đợt 2 (T2): trưởng bộ phận trực tiếp chấm điểm Y của từng nhân viên. Rủi ro CMB giảm xuống gần bằng 0!",
        en: "Q1 CMB Design Case: Instead of one cross-sectional Google Form asking employees to rate both their supervisor's leadership (X) and their own creative performance (Y), collect X and a 3-item Marker Variable from employees at Time 1, then collect Y directly from supervisors 3 weeks later at Time 2. Multi-source + temporal separation neutralizes common rater bias at the root.",
        zh: "顶刊抗 CMB 设计案例：摒弃由员工在同一份问卷中同时自评“上级领导力（X）”与“自身创新绩效（Y）”的做法；改为 T1 时点由员工评定 X 与 3 道无关标记变量题，间隔 3 周后在 T2 时点由直属主管评价员工绩效 Y。多源配对加时滞隔离从根源上消除了同源偏差。",
      },
      {
        vi: "Ví dụ đọc bảng HTMT & CR: Giả sử khái niệm 'Niềm tin thương hiệu' và 'Lòng trung thành' có AVE lần lượt là 0.62 và 0.68, nhưng chỉ số HTMT = 0.93 (khoảng tin cậy Bootstrap 95% là [0.88; 0.98]) và Composite Reliability CR = 0.97. Chẩn đoán: Mô hình VI PHẠM cả hai ngưỡng — CR = 0.97 (> 0.95) báo hiệu câu hỏi lặp từ đồng nghĩa, còn HTMT = 0.93 (> 0.85/0.90) chứng tỏ người trả lời không phân biệt được hai khái niệm này!",
        en: "Diagnostic Calculation: Suppose 'Brand Trust' and 'Brand Loyalty' yield AVE = 0.62 and 0.68, yet HTMT = 0.93 (95% bootstrap CI [0.88, 0.98]) and Composite Reliability CR = 0.97. Verdict: BOTH diagnostics fail—CR > 0.95 reveals redundant item phrasing, and HTMT > 0.90 shows the two constructs lack empirical discriminant validity.",
        zh: "数值诊断实例：假设“品牌信任”与“品牌忠诚”的 AVE 分别为 0.62 与 0.68，但两者 HTMT 高达 0.93（95% Bootstrap CI 为 [0.88, 0.98]），且组合信度 CR = 0.97。结论：两项指标双双亮红灯——CR > 0.95 暴露题项语义高度重复，HTMT > 0.90 说明两构念缺乏区分效度！",
      },
      {
        vi: "Ví dụ báo cáo Mediation & PLSpredict: Đường dẫn X -> M có beta_a = 0.42, M -> Y có beta_b = 0.35 => hiệu ứng gián tiếp a*b = 0.147, 95% Bootstrap CI = [0.082; 0.219] (không chứa 0 -> có trung gian), trong khi đường trực tiếp c' = 0.04 (p = 0.51) => kết luận Trung gian toàn phần (Indirect-only mediation theo Zhao et al., 2010). Đồng thời trên bảng PLSpredict, 4/4 biến quan sát của Y đều có Q²_predict > 0 và RMSE_PLS thấp hơn RMSE_LM -> Năng lực dự báo ngoài mẫu cao!",
        en: "Worked Structural Output: Path X -> M has beta_a = 0.42 and M -> Y has beta_b = 0.35, yielding indirect effect a*b = 0.147 with 95% percentile bootstrap CI [0.082, 0.219] (excludes 0), while direct path c' = 0.04 (p = 0.51)—classified as Indirect-Only (Full) Mediation per Zhao et al. (2010). Meanwhile, all 4 indicators of Y show Q²_predict > 0 and RMSE_PLS < RMSE_LM, confirming high out-of-sample predictive power!",
        zh: "结构模型完整解读：路径 X -> M 系数为 0.42，M -> Y 系数为 0.35，间接效应 a*b = 0.147，万次 Bootstrap 95% CI 为 [0.082, 0.219]（不含 0），而直接效应 c' = 0.04（p = 0.51），按 Zhao 等（2010）判定为完全中介（Indirect-only）。同时 Y 的全部 4 个题项均满足 Q²_predict > 0 且 RMSE_PLS < RMSE_LM，证实模型具备优秀的样本外预测力！",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Hồ sơ Thẩm định Bảng hỏi, Kiểm soát CMB & Báo cáo SEM 2 Giai đoạn",
        en: "Capstone Assignment: Questionnaire Psychometrics, CMB Audit & Two-Stage SEM Report",
        zh: "综合实训作业：问卷心理测量检验、CMB 诊断与两阶段 SEM 完整报告",
      },
      summary: {
        vi: "Kiểm toán bộ dữ liệu khảo sát trên Lab CSV và trình bày trọn bộ bảng Measurement & Structural SEM chuẩn Hair et al. (2022).",
        en: "Audit survey data in the CSV Forensic Lab and compile complete Measurement and Structural SEM tables per Hair et al. (2022).",
        zh: "利用 CSV 法医实验室审计问卷数据，并依据 Hair 等（2022）规范编制完整的测量与结构模型结果表。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Bài tập Thực hành SEM (RM-201 / Q1SEM1)\n\n1. **Thiết kế Thang đo & Tính Cỡ mẫu:** Dùng [Máy tính Cỡ mẫu G*Power](/phuong-phap-nghien-cuu/tinh-co-mau) xác định cỡ mẫu tối thiểu và lập bảng thang đo kế thừa (ghi rõ nguồn gốc, Reflective hay Formative).\n2. **Làm sạch Pháp y Dữ liệu:** Đưa file CSV khảo sát (hoặc dữ liệu mẫu) vào [Lab Kiểm toán CSV](/phuong-phap-nghien-cuu/kiem-toan-csv) để phát hiện đáp viên trả lời thẳng hàng (Straightlining), giá trị ngoại lai và VIF.\n3. **Báo cáo Mô hình Đo lường & CMB:** Lập bảng chuẩn APA 7 báo cáo Outer Loadings, Cronbach's Alpha, $\\rho_A$, CR, AVE, ma trận HTMT kèm cận trên 95% CI và kiểm định Full Collinearity VIF / Marker Variable.\n4. **Báo cáo Mô hình Cấu trúc & Dự báo:** Trình bày hệ số đường dẫn $\\beta$, 95% Bootstrap CI (10.000 mẫu), $f^2$, phân loại trung gian theo Zhao et al. (2010) và bảng so sánh $RMSE_{PLS}$ vs $RMSE_{LM}$.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1)\n> Tuyệt đối không chỉnh sửa tay số liệu thô để ép $p < 0.05$ hoặc ép $HTMT < 0.85$. Mọi quyết định loại biến quan sát phải ghi rõ lý do phương pháp luận.",
        en: "## SEM Capstone Requirements (RM-201 / Q1SEM1)\n\n1. **A-Priori Power & Scale Matrix:** Compute minimum N in the [Sample Size Calculator](/phuong-phap-nghien-cuu/tinh-co-mau) and document all adapted scales (source citation, Reflective vs. Formative specification).\n2. **Forensic Data Screening:** Screen your dataset in the [CSV Forensic Audit Lab](/phuong-phap-nghien-cuu/kiem-toan-csv) to document straightlining removal, missingness, and collinearity.\n3. **Measurement Model & CMB Report:** Present APA 7 tables for Outer Loadings, Alpha, $\\rho_A$, CR, AVE, HTMT with 95% CI upper bounds, and Marker Variable / Full Collinearity VIF diagnostics.\n4. **Structural Paths & PLSpredict:** Report $\\beta$, 10,000-sample percentile bootstrap 95% CIs, $f^2$, Zhao et al. (2010) mediation classification, and $RMSE_{PLS}$ vs. $RMSE_{LM}$.\n\n> [!WARNING] Academic Integrity Policy (Level AI-1)\n> Never fabricate or manually alter raw survey rows to force $p < 0.05$ or $HTMT < 0.85$. Document every indicator deletion transparently.",
        zh: "## SEM 综合实训要求 (RM-201 / Q1SEM1)\n\n1. **事前功效与量表矩阵：** 使用[样本量计算器](/phuong-phap-nghien-cuu/tinh-co-mau)计算最小样本量，列出所有改编量表的原始文献并标明反映型或形成型属性。\n2. **数据法医清洗：** 在[CSV 数据审计实验室](/phuong-phap-nghien-cuu/kiem-toan-csv)检测并记录直线作答剔除、缺失值与共线性指标。\n3. **测量模型与 CMB 报告：** 按 APA 7 规范汇总标准化载荷、Alpha、$\\rho_A$、CR、AVE、HTMT 及其 95% CI 上限，以及全共线性 VIF / 标记变量检验。\n4. **结构路径与样本外预测：** 报告路径系数 $\\beta$、10,000 次 Bootstrap 置信区间、效应量 $f^2$、Zhao 等（2010）中介分类及 PLSpredict 的 $RMSE_{PLS}$ 与 $RMSE_{LM}$ 对比。\n\n> [!WARNING] 学术诚信政策（AI-1 级）\n> 严禁篡改原始问卷数据以凑出显著 $p$ 值或达标 HTMT；任何题项删减均须透明记录方法学依据。",
      },
      submissionHint: {
        vi: "Dán link báo cáo + bảng phụ lục kết quả (Google Docs / OSF / GitHub) và ghi điểm tự đánh giá theo Rubric.",
        en: "Paste your report and statistical appendix link (Google Docs / OSF / GitHub) with your self-assessed rubric score.",
        zh: "粘贴完整分析报告与统计附录链接（Google Docs / OSF / GitHub），并填写量表自评得分。",
      },
      rubric: [
        {
          criterion: { vi: "Thang đo & Làm sạch Dữ liệu", en: "Scale Design & Data Cleaning", zh: "量表规范与数据清洗" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Phân biệt đúng Reflective/Formative, tính cỡ mẫu tiền định chuẩn và minh bạch quy trình lọc phiếu lỗi.",
            en: "Accurate Reflective/Formative specification, a-priori power calculation, and transparent respondent screening.",
            zh: "准确界定反映型/形成型构念，包含事前功效计算与透明的数据清洗记录。",
          },
        },
        {
          criterion: { vi: "Kiểm soát CMB Chặt chẽ", en: "Rigorous CMB Control", zh: "共同方法偏差严谨控制" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Không chỉ dừng ở Harman test; áp dụng tách nguồn/thời điểm hoặc Marker Variable / Full Collinearity VIF < 3.3.",
            en: "Goes beyond standalone Harman's test to implement procedural separation, Marker Variable, or Full Collinearity VIF.",
            zh: "超越单一 Harman 检验，落实程序隔离、标记变量法或全共线性 VIF < 3.3 诊断。",
          },
        },
        {
          criterion: { vi: "Chuẩn Mô hình Đo lường", en: "Measurement Model Rigor", zh: "测量模型达标与严谨解读" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Đầy đủ CR (0.70–0.95), AVE >= 0.50, HTMT kèm khoảng tin cậy Bootstrap 95%.",
            en: "Complete reporting of CR (0.70-0.95), AVE >= 0.50, and HTMT with 95% bootstrap confidence intervals.",
            zh: "完整报告 CR（0.70–0.95）、AVE >= 0.50 及附带 Bootstrap 置信区间的 HTMT 矩阵。",
          },
        },
        {
          criterion: { vi: "Cấu trúc, Trung gian & PLSpredict", en: "Structural Paths & PLSpredict", zh: "结构检验与样本外预测" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Kiểm định Bootstrap gián tiếp đúng chuẩn Zhao et al. (2010), báo cáo f² và đánh giá dự báo ngoài mẫu PLSpredict.",
            en: "Proper bootstrapped mediation per Zhao et al. (2010), f² effect sizes, and out-of-sample PLSpredict comparison.",
            zh: "规范执行 Bootstrap 中介分类、报告效应量 f² 并完成 PLSpredict 样本外预测评估。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "sem-q6",
        question: {
          vi: "Khi một khái niệm được đo lường theo mô hình Nguyên nhân (Formative Measurement Model), chỉ số nào sau đây KHÔNG được phép dùng làm tiêu chí loại biến quan sát?",
          en: "When evaluating a Formative Measurement Model, which diagnostic should NEVER be used to delete indicators?",
          zh: "在评估形成型测量模型（Formative Measurement Model）时，严禁依据下列哪项指标删减题项？",
        },
        options: [
          {
            vi: "Hệ số Cronbach's Alpha thấp (< 0.70) giữa các biến quan sát cấu thành.",
            en: "Low Cronbach's alpha (< 0.70) among the formative indicators.",
            zh: "形成型题项之间的 Cronbach's α 内部一致性系数低于 0.70。",
          },
          {
            vi: "Hệ số phóng đại phương sai Outer VIF > 5.0 báo hiệu đa cộng tuyến nghiêm trọng giữa các chỉ báo.",
            en: "Outer VIF > 5.0 indicating severe indicator multicollinearity.",
            zh: "外模型 VIF > 5.0 提示指标间存在严重多重共线性。",
          },
          {
            vi: "Phân tích dư thừa hội tụ (Convergent Validity via Redundancy Analysis) với một biến tổng quát đơn mục.",
            en: "Convergent validity redundancy analysis against a global single-item measure.",
            zh: "采用全局单题项指标开展的冗余度聚敛效度分析（Redundancy Analysis）。",
          },
          {
            vi: "Ý nghĩa thống kê của trọng số ngoài (Outer Weights) kết hợp tải ngoài (Outer Loadings) qua Bootstrap.",
            en: "Bootstrapped significance of Outer Weights alongside absolute Outer Loadings.",
            zh: "通过 Bootstrap 检验外部权重（Outer Weights）与外部载荷的显著性。",
          },
        ],
        correctIndex: 0,
        explanation: {
          vi: "Các biến quan sát trong thang đo Formative không nhất thiết phải tương quan cao với nhau, nên tính Cronbach's Alpha cho thang đo Formative là sai lầm phương pháp luận kinh điển (Hair et al., 2022).",
          en: "Formative indicators represent distinct facets forming the construct and need not covary; applying internal consistency Cronbach's alpha to formative scales is a classic methodological error (Hair et al., 2022).",
          zh: "形成型指标分别刻画构念的不同侧面，彼此无需高度相关；对形成型量表套用 Cronbach's α 是典型的方法论误用（Hair et al., 2022）。",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-causal-econometrics",
    joinCode: "CAUS01",
    courseId: "RM-301",
    coverTheme: "royal-violet",
    categoryId: "CAUSAL_EXPERIMENTS",
    academicLevel: "phd",
    credits: 3,
    estimatedHours: 150,
    semester: {
      vi: "3 Tín chỉ • 150 giờ • Miễn phí",
      en: "3 Credits • 150 Hours • Free",
      zh: "3 学分 • 150 学时 • 免费",
    },
    oerTitle: {
      vi: "Giáo trình Mở Kinh điển: Causal Inference: The Mixtape — Scott Cunningham & The Effect",
      en: "Open Econometrics Monograph: Causal Inference: The Mixtape — Scott Cunningham",
      zh: "国际经典开放专著：Causal Inference: The Mixtape — Scott Cunningham",
    },
    oerSummary: {
      vi: "Giáo trình mở hàng đầu thế giới về Sơ đồ DAG, Biến công cụ (IV), Staggered DID, RDD và Synthetic Control kèm mã R/Stata/Python.",
      en: "Complete open-access textbook on DAGs, Instrumental Variables, Staggered DID, Regression Discontinuity, and Synthetic Control with R/Stata/Python code.",
      zh: "全球广受推崇的因果推断开放专著，系统讲授 DAG、工具变量、交错 DID、断点回归与合成控制及 R/Stata/Python 实现。",
    },
    oerUrl: "https://mixtape.scunning.com/",
    capstone: {
      title: {
        vi: "Dự án Chiến lược Định danh Nhân quả (Causal Identification & Sensitivity Package)",
        en: "Causal Identification Strategy & Sensitivity Breakdown Replication Package",
        zh: "准实验因果识别策略与平行趋势/排他性敏感性检验复现档案",
      },
      description: {
        vi: "Chọn một chính sách công hoặc quyết định chiến lược doanh nghiệp trên dữ liệu quan sát; vẽ sơ đồ DAG khóa đường đi cửa sau (tránh Bad Controls), triển khai ước lượng Staggered DID (Callaway & Sant'Anna + HonestDiD) hoặc 2SLS / RDD và lập phụ lục kiểm định độ vững (Placebo test, gom cụm sai số chuẩn).",
        en: "Evaluate a policy shock or corporate intervention using observational data: draw a formal DAG avoiding collider/mediator bad controls, estimate heterogeneity-robust DID (Callaway & Sant'Anna + HonestDiD) or 2SLS/RDD, and deliver a full placebo & cluster-SE robustness suite.",
        zh: "基于观察性面板或截面数据评估一项政策或企业战略冲击：绘制规范因果图 DAG 规避坏控制变量，部署异质性稳健交错 DID（含 HonestDiD）或 2SLS/RDD，并完成安慰剂与聚类标准误稳健性检验。",
      },
      deliverables: [
        {
          vi: "Sơ đồ Nhân quả DAG minh định Confounders vs Mediators vs Colliders",
          en: "Formal Causal DAG Audit distinguishing Confounders, Mediators, and Colliders",
          zh: "清晰界定混杂变量、中介变量与对撞变量的因果图 (DAG) 审计报告",
        },
        {
          vi: "Bảng Ước lượng Chính (Callaway-Sant'Anna DID / 2SLS Effective F / Cattaneo RDD)",
          en: "Primary Identification Table (Callaway-Sant'Anna DID, 2SLS Effective F, or MSE-Optimal RDD)",
          zh: "主因果识别结果表（Callaway-Sant'Anna DID、2SLS 有效 F 值或最优带宽 RDD）",
        },
        {
          vi: "Đồ thị Event-Study / McCrary Density & Kiểm định Độ nhạy HonestDiD / Placebo",
          en: "Dynamic Event-Study / McCrary Plot & HonestDiD / Placebo Sensitivity Suite",
          zh: "动态事件研究图 / McCrary 操纵检验图及 HonestDiD / 安慰剂敏感性分析",
        },
      ],
    },
    portals: [
      {
        name: { vi: "Causal Inference: The Mixtape (OER)", en: "Causal Inference: The Mixtape (OER)", zh: "Causal Inference: The Mixtape 开放教材" },
        url: "https://mixtape.scunning.com/",
        category: { vi: "Kinh tế lượng OER", en: "Econometrics OER", zh: "计量开放专著" },
      },
      {
        name: { vi: "The Effect — Nick Huntington-Klein (OER)", en: "The Effect — Nick Huntington-Klein (OER)", zh: "The Effect 因果设计开放专著" },
        url: "https://theeffectbook.net/",
        category: { vi: "Thiết kế Nhân quả", en: "Causal Design OER", zh: "因果设计教材" },
      },
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/so-do-dag",
        label: {
          vi: "Phòng Lab Vẽ & Kiểm toán Sơ đồ DAG",
          en: "Interactive Causal DAG Audit Lab",
          zh: "交互式因果图 (DAG) 识别实验室",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/difference-in-differences",
        label: {
          vi: "Trạm Chuyên sâu Staggered DID",
          en: "Staggered DID Method Studio",
          zh: "交错双重差分 (DID) 专项指南",
        },
      },
      {
        href: "/data",
        label: {
          vi: "Kho 100+ Bộ Dữ liệu Kinh tế & KHXH Mở",
          en: "100+ Open Economics & Social Datasets",
          zh: "100+ 开放经济与社会科学数据库",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ Bẫy Bad Control trên DAG: Bạn muốn đo tác động của 'Học bổng Đại học (X)' lên 'Thu nhập tuổi 30 (Y)'. Nếu bạn đưa 'Nghề nghiệp chuyên môn năm 25 tuổi (M)' làm biến kiểm soát, bạn đã chặn mất kênh cơ chế chính (Overcontrol bias). Nguy hiểm hơn, nếu bạn chỉ ước lượng trên mẫu 'Các quản lý cấp cao (C)' — nơi cả Học bổng X lẫn Tài năng bẩm sinh U đều giúp thăng tiến lên C (X -> C <- U -> Y) — việc cố định biến va chạm C sẽ tạo ra tương quan âm giả tạo giữa X và U!",
        en: "Worked Bad-Control Case: Estimating the effect of College Scholarship (X) on Earnings at Age 30 (Y), controlling for Occupation at Age 25 (M) blocks the causal channel (post-treatment mediator bias). Worse, restricting the sample to Senior Managers (C) where both X and Unobserved Talent (U) drive promotion (X -> C <- U -> Y) conditions on a Collider, manufacturing a spurious correlation!",
        zh: "坏控制变量实例：评估“大学奖学金（X）”对“30 岁收入（Y）”的因果效应时，若控制“25 岁职业类型（M）”会截断核心作用路径（过度控制偏误）；更危险的是，若仅在“高管子样本（C）”中回归，而奖学金 X 与未观测天赋 U 共同促成晋升（X -> C <- U -> Y），控制对撞变量 C 将人为制造虚假负相关！",
      },
      {
        vi: "Ví dụ Biện luận Biến Công cụ (2SLS): Đo tác động của 'Quy mô vốn vay ngân hàng (X)' lên 'Đầu tư R&D doanh nghiệp (Y)', X bị nội sinh vì doanh nghiệp có dự án tốt vừa vay nhiều vừa R&D nhiều. Dùng 'Trễ 1 năm của chính vốn vay X_{t-1}' làm IV là KHÔNG thuyết phục nếu cú sốc năng suất kéo dài qua nhiều năm. Thay vào đó, khai thác cú sốc ngoại sinh từ 'Việc sáp nhập trụ sở hai ngân hàng thương mại ở tỉnh khác làm thay đổi hạn mức tín dụng chi nhánh địa phương (Z)' kèm kiểm định Effective F = 34.8 (> 23.1) sẽ thuyết phục hơn nhiều!",
        en: "2SLS Identification Case: When estimating Credit Access (X) -> Firm R&D (Y), lagged credit X_{t-1} fails Exclusion whenever productivity shocks persist serially. Exploiting an exogenous distant bank-merger shock altering local branch credit supply (Z) with Olea-Pflueger Effective F = 34.8 (> 23.1) and testing direct demand channels provides credible LATE identification.",
        zh: "工具变量（2SLS）论证实例：估计“信贷规模（X）”对“企业研发（Y）”的影响时，由于生产率冲击具有跨期持续性，简单用滞后项 X_{t-1} 作工具变量极易违背排他性。改用“异地银行总部合并引致的本地支行信贷配额外部冲击（Z）”（有效 F = 34.8 > 23.1）并排除需求端直达渠道，方能可靠识别局部平均处理效应（LATE）。",
      },
      {
        vi: "Ví dụ Trọng số Âm TWFE trong Staggered DID: Các tỉnh Việt Nam triển khai Chính phủ điện tử vào 3 đợt 2018, 2020, 2022. Khi hiệu ứng tích lũy tăng dần theo năm, hồi quy TWFE truyền thống lấy nhóm tỉnh đã triển khai từ 2018 làm 'nhóm đối chứng' cho nhóm triển khai năm 2022, khiến phần tăng trưởng muộn của nhóm 2018 bị trừ ngược vào hệ số DID! Chuyển sang ước lượng Callaway & Sant'Anna (2021) chỉ đối chiếu với nhóm 'Chưa bao giờ / Chưa chịu can thiệp (Not-yet-treated)' khắc phục triệt để sai số này.",
        en: "Staggered DID Case: Provinces adopt e-government portals in 2018, 2020, and 2022 with growing dynamic effects over time. Naive TWFE uses 2018 early adopters as 'controls' for 2022 late adopters, subtracting dynamic treatment growth and biasing ATT downward! Callaway & Sant'Anna (2021) restricts comparisons exclusively to never-treated or not-yet-treated cohorts, recovering unbiased group-time ATTs.",
        zh: "交错 DID 负权重实例：各省分 2018、2020、2022 三批上线政务数字化平台，且政策效应逐年递增。传统 TWFE 会拿 2018 年早受干预省份充当 2022 年晚受干预省份的“对照组”，导致动态增长被反向扣减！改用 Callaway & Sant'Anna（2021）仅以“从未受干预/尚未受干预组”作对照，即可彻底消除负权重偏误。",
      },
      {
        vi: "Ví dụ RDD & System GMM: Chính sách hỗ trợ lãi suất chỉ cấp cho doanh nghiệp có doanh thu dưới đúng ngưỡng 50 tỷ đồng. Trước khi chạy hồi quy đa thức bậc 1 cục bộ (Local Linear RDD) với băng thông tối ưu MSE của Cattaneo et al. (2020), bạn BẮT BUỘC vẽ kiểm định mật độ McCrary / Cattaneo `rddensity`: nếu thấy hàng loạt doanh nghiệp tụ tập bất thường ở mức 49,8–49,9 tỷ đồng (khai giảm doanh thu để nhận trợ cấp), giả định không thao túng ngưỡng đã bị phá vỡ!",
        en: "RDD Manipulation Check Case: A subsidy applies strictly to firms below a 50-billion revenue cutoff. Before estimating local-linear MSE-optimal RDD (Cattaneo et al., 2020), run the McCrary/Cattaneo density test around 50B: an abnormal spike of firms bunching at 49.8-49.9B proves strategic sorting/manipulation, invalidating sharp RDD continuity!",
        zh: "断点回归（RDD）操纵检验实例：某贴息政策严格以营收 5000 万元为界。在采用 Cattaneo 等（2020）MSE 最优带宽局部线性估计前，必须运行密度连续性检验：若发现 4980–4990 万元区间出现异常企业堆积（人为压低申报营收套取补贴），则连续性假设破裂，断点识别失效！",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Thiết kế Định danh Nhân quả, Kiểm toán DAG & Chuỗi Kiểm định Độ vững",
        en: "Capstone Assignment: Causal Identification Memo, DAG Audit & Robustness Suite",
        zh: "综合实训作业：因果识别策略备忘录、DAG 审计与稳健性检验方案",
      },
      summary: {
        vi: "Xây dựng chiến lược định danh nhân quả chuẩn Q1 (IV / Staggered DID / RDD) kèm phân tích độ nhạy và kiểm định giả dược (Placebo).",
        en: "Architect a Q1-grade identification strategy (2SLS, Staggered DID, or RDD) complete with DAG proof, sensitivity bounds, and placebo falsification.",
        zh: "设计一套达到 Q1 水准的因果识别方案（2SLS、交错 DID 或 RDD），包含 DAG 路径证明、敏感性边界与安慰剂证伪检验。",
      },
      aiLevel: "AI-2",
      body: {
        vi: "## Yêu cầu Bài tập Kinh tế lượng Nhân quả (RM-301 / CAUS01)\n\n1. **Chẩn đoán Nội sinh & Sơ đồ DAG:** Dựng sơ đồ nhân quả tại [Lab Sơ đồ DAG](/phuong-phap-nghien-cuu/so-do-dag), chỉ rõ nguồn gây nội sinh ($Cov(X, u) \\neq 0$), tập biến cần kiểm soát tối thiểu (Minimal Adjustment Set) và danh sách các biến CẤM kiểm soát (Colliders / Post-treatment Mediators).\n2. **Phương trình Định danh Chính:** Viết tường minh phương trình ước lượng (2SLS hai giai đoạn, Group-time ATT của Callaway & Sant'Anna, hoặc Local Linear RDD), ghi rõ chỉ số dưới $i, t, g$ và cấp độ gom cụm sai số chuẩn (Clustering level).\n3. **Bảo vệ Giả định Nhận dạng:** Trình bày lập luận thể chế + chuỗi kiểm định bảo vệ giả định cốt lõi (Exclusion Restriction, Parallel Trends + HonestDiD, hoặc McCrary Density + Covariate Smoothness).\n4. **Kiểm định Giả dược (Placebo / Falsification Test):** Thiết kế ít nhất 2 bài kiểm tra giả dược (đổi mốc thời gian giả, đổi ngưỡng cắt giả hoặc biến phụ thuộc không chịu tác động lý thuyết) để chứng minh hiệu ứng không phải nhiễu ngẫu nhiên.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-2 — Cho phép hỗ trợ sinh mã R/Stata/Python có kiểm chứng)\n> Được phép dùng AI hỗ trợ viết cú pháp lệnh R (`did`, `HonestDiD`, `rdrobust`, `fixest`) hoặc Stata, nhưng tác giả chịu trách nhiệm 100% về tính đúng đắn của đặc tả kinh tế lượng và dữ liệu.",
        en: "## Causal Econometrics Capstone (RM-301 / CAUS01)\n\n1. **Endogeneity & DAG Proof:** Build your causal graph in the [Causal DAG Audit Lab](/phuong-phap-nghien-cuu/so-do-dag), pinpointing why naive OLS fails ($Cov(X, u) \\neq 0$), your Minimal Adjustment Set, and forbidden Bad Controls.\n2. **Econometric Specification:** Write out the exact estimating equations (two-stage 2SLS, Callaway-Sant'Anna group-time ATT, or MSE-optimal local-linear RDD) with explicit subscripts and standard-error clustering level.\n3. **Identification Assumption Defense:** Pair institutional reasoning with formal diagnostics (Effective F & Exclusion defense, Event-Study + HonestDiD breakdown M-bar, or McCrary density + covariate balance).\n4. **Placebo & Falsification Suite:** Design at least 2 falsification checks (in-time/in-space placebo shocks, fake RDD cutoffs, or theoretically unaffected placebo outcomes).\n\n> [!WARNING] Academic Integrity Policy (Level AI-2 — Code Assistance Permitted with Verification)\n> You may use AI assistants to help draft R (`fixest`, `did`, `HonestDiD`, `rdrobust`) or Stata code with disclosure, while retaining full accountability for econometric validity and reproducible outputs.",
        zh: "## 因果计量综合实训要求 (RM-301 / CAUS01)\n\n1. **内生性诊断与 DAG 证明：** 在[因果 DAG 实验室](/phuong-phap-nghien-cuu/so-do-dag)构建因果图，阐明传统 OLS 偏误来源（$Cov(X, u) \\neq 0$）、最小充分控制集及严禁纳入的坏控制变量。\n2. **计量模型设定：** 完整写出识别方程（两阶段 2SLS、Callaway-Sant'Anna 群组时期 ATT 或局部线性 RDD），明确下标定义与标准误聚类层级。\n3. **核心识别假设辩护：** 结合制度背景与统计诊断捍卫识别前提（有效 F 值与排他性论证、动态事件研究图与 HonestDiD 边界，或 McCrary 密度与协变量平滑性检验）。\n4. **安慰剂与证伪检验：** 至少设计 2 项证伪测试（虚拟政策时点/空间安慰剂、虚拟断点或理论上不受影响的安慰剂结果变量）。\n\n> [!WARNING] 学术诚信政策（AI-2 级：允许辅助编写代码但须复现核验）\n> 允许在披露前提下借助 AI 辅助编写 R（`fixest`、`did`、`HonestDiD`、`rdrobust`）或 Stata 代码，研究者须对模型设定与结果可复现性负全部责任。",
      },
      submissionHint: {
        vi: "Dán link bản thuyết minh + script R/Stata/Python (OSF / GitHub / Google Docs) và tự chấm điểm theo Rubric.",
        en: "Paste your identification memo + R/Stata/Python replication link (OSF / GitHub / Google Docs) and self-score.",
        zh: "粘贴因果识别备忘录及 R/Stata/Python 代码仓库链接（OSF / GitHub / Google Docs）并完成自评。",
      },
      rubric: [
        {
          criterion: { vi: "Chẩn đoán Nội sinh & DAG", en: "Endogeneity & DAG Rigor", zh: "内生性诊断与 DAG 严谨度" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Chỉ rõ nguồn gây chệch OLS; chọn biến kiểm soát tiền định sạch, không vướng Collider hay Mediator.",
            en: "Pinpoints exact OLS bias channels and justifies a clean pre-treatment adjustment set free of bad controls.",
            zh: "精准剖析 OLS 偏误机制，控制变量集严格限定于前定混杂，无对撞或中介污染。",
          },
        },
        {
          criterion: { vi: "Ước lượng Hiện đại & SE", en: "Modern Estimator & Clustering", zh: "现代稳健估计量与聚类标准误" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Dùng đúng ước lượng thế hệ mới (CS-DID, Effective F, MSE-RDD) và gom cụm sai số chuẩn đúng cấp can thiệp.",
            en: "Deploys modern heterogeneity-robust or weak-IV-robust estimators with treatment-level clustered SEs.",
            zh: "正确采用新一代稳健估计量，并将标准误聚类至政策/干预分配层级。",
          },
        },
        {
          criterion: { vi: "Bảo vệ Giả định Nhận dạng", en: "Assumption & Sensitivity Tests", zh: "识别假设论证与敏感性边界" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Kết hợp thuyết phục lập luận thể chế với HonestDiD / McCrary / Hansen-Oster bounds.",
            en: "Integrates institutional domain knowledge with formal HonestDiD, McCrary, or Oster delta/R_max bounds.",
            zh: "将扎实的制度逻辑与 HonestDiD、McCrary 密度或 Oster 边界敏感性检验有机结合。",
          },
        },
        {
          criterion: { vi: "Kiểm định Placebo & Tái lập", en: "Placebo Falsification & Code", zh: "安慰剂证伪检验与代码可复现" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Có ít nhất 2 bài Placebo chặt chẽ và mã lệnh R/Stata/Python rõ ràng, tái lập được.",
            en: "Includes >= 2 informative placebo falsification tests and clean, documented replication code.",
            zh: "包含至少 2 项严谨的安慰剂证伪检验，代码注释清晰且具备完整可复现性。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "caus-q6",
        question: {
          vi: "Trong ước lượng System GMM (Arellano-Bover / Blundell-Bond) cho dữ liệu bảng động (N lớn, T nhỏ), cặp kết quả chẩn đoán nào là BẮT BUỘC để mô hình hợp lệ?",
          en: "In Dynamic Panel System GMM (large N, small T), which diagnostic pair is REQUIRED for valid specification?",
          zh: "在动态面板系统 GMM（大 N 小 T）估计中，下列哪组诊断结果是模型设定有效的必要条件？",
        },
        options: [
          {
            vi: "AR(1) có p < 0.05; AR(2) có p > 0.10; Hansen J có 0.10 <= p <= 0.80 và tổng số biến công cụ nhỏ hơn số đơn vị N.",
            en: "AR(1) p < 0.05; AR(2) p > 0.10; Hansen J p in [0.10, 0.80]; and instrument count strictly below unit count N.",
            zh: "AR(1) 显著（p < 0.05）、AR(2) 不显著（p > 0.10）、Hansen J 的 p 值处于 [0.10, 0.80] 且工具变量总数显著少于截面个体数 N。",
          },
          {
            vi: "AR(2) có p < 0.001 và p-value của Hansen J bằng đúng 1.000.",
            en: "AR(2) p < 0.001 and Hansen J p-value equal to 1.000.",
            zh: "AR(2) 高度显著（p < 0.001）且 Hansen J 检验 p 值恰好等于 1.000。",
          },
          {
            vi: "Số lượng biến công cụ càng lớn hơn số doanh nghiệp N càng tốt.",
            en: "Total number of instruments should exceed the number of firms N by as much as possible.",
            zh: "工具变量个数应当尽可能多地超过截面企业数量 N。",
          },
          {
            vi: "Chỉ cần R² > 0.90 là đủ, không cần kiểm định tự tương quan phần dư sai phân.",
            en: "An R-squared above 0.90 is sufficient without testing differenced residual autocorrelation.",
            zh: "只要拟合优度 R² > 0.90 即可，无需检验差分残差序列相关。",
          },
        ],
        correctIndex: 0,
        explanation: {
          vi: "Theo Roodman (2009), phần dư sai phân bậc 1 không được có tự tương quan bậc 2 (AR(2) p > 0.10), và đặc biệt nếu số công cụ quá nhiều (Instrument proliferation), kiểm định Hansen J bị suy yếu trả về p = 1.000 giả tạo!",
          en: "Per Roodman (2009), valid lagged instruments require no second-order serial correlation in differenced errors (AR(2) p > 0.10) and collapsed/lag-restricted instruments (< N); a Hansen p = 1.000 is a classic red flag of instrument proliferation!",
          zh: "依据 Roodman（2009），有效滞后工具变量要求差分残差不存在二阶自相关（AR(2) p > 0.10），且须控制工具变量数量少于个体数 N；Hansen 检验 p = 1.000 恰恰是工具变量泛滥导致检验失效的危险警报！",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-experimental-design",
    joinCode: "EXPD01",
    courseId: "RM-302",
    coverTheme: "sunset-amber",
    categoryId: "CAUSAL_EXPERIMENTS",
    academicLevel: "phd",
    credits: 2,
    estimatedHours: 100,
    semester: {
      vi: "2 Tín chỉ • 100 giờ • Miễn phí",
      en: "2 Credits • 100 Hours • Free",
      zh: "2 学分 • 100 学时 • 免费",
    },
    oerTitle: {
      vi: "Chuẩn Báo cáo Thực nghiệm Quốc tế: EQUATOR Network & CONSORT-SPI 2018",
      en: "International Trial Standard: EQUATOR Network & CONSORT-SPI 2018 Guidelines",
      zh: "国际实验报告准则：EQUATOR Network 与 CONSORT-SPI 2018 声明",
    },
    oerSummary: {
      vi: "Hệ thống bảng kiểm quốc tế cho thiết kế thử nghiệm ngẫu nhiên có đối chứng (RCT) và can thiệp tâm lý – xã hội.",
      en: "Official EQUATOR Network repository of randomized trial reporting checklists including CONSORT-SPI for social and behavioral interventions.",
      zh: "EQUATOR 国际报告规范库，提供社会与心理行为干预随机对照实验（CONSORT-SPI）完整核查清单。",
    },
    oerUrl: "https://www.equator-network.org/",
    capstone: {
      title: {
        vi: "Dự án Thiết kế Thí nghiệm Nhân tố 2×2 Tiền đăng ký, Kịch bản Ceteris Paribus & Đồ thị Floodlight",
        en: "Preregistered 2x2 Factorial Experiment, Ceteris Paribus Stimuli & Floodlight Package",
        zh: "预注册 2×2 析因实验方案、逐词控制刺激材料与泛光灯交互分析档案",
      },
      description: {
        vi: "Thiết kế một thí nghiệm 2×2 kiểm chứng cơ chế hành vi: vẽ khung Libby Boxes, tính cỡ mẫu tương tác suy giảm (quy tắc 16×), soạn 4 kịch bản kích thích Ceteris Paribus, lập lưu đồ hao hụt CONSORT-SPI và phân tích tương tác Simple Slopes / Johnson-Neyman Floodlight chuẩn JARS-Quant.",
        en: "Design a 2x2 mechanism experiment: map Libby Validity Boxes, compute 16x attenuated-interaction sample size, draft word-matched Ceteris Paribus vignettes, build a CONSORT-SPI participant flow chart, and specify Johnson-Neyman Floodlight contrasts.",
        zh: "设计一项检验心理或经济机制的 2×2 实验：绘制 Libby 效度框图、按 16 倍衰减交互法则核算样本量、编写逐词对等的刺激材料、生成 CONSORT-SPI 流程图并完成 JN 泛光灯分析。",
      },
      deliverables: [
        {
          vi: "Bản Tiền đăng ký AsPredicted / OSF (9 mục) + Khung Libby Boxes",
          en: "9-Item AsPredicted / OSF Preregistration Protocol & Libby Boxes Diagram",
          zh: "AsPredicted / OSF 九项预注册方案与 Libby 效度框图",
        },
        {
          vi: "Bộ Kích thích Ceteris Paribus + Bảng hỏi chuẩn thứ tự DV -> Mediator -> Manipulation Check",
          en: "Lexically Matched Vignettes & Flow-Ordered Instrument (DV before Manipulation Check)",
          zh: "字数语气严格对等的实验刺激材料与防需求效应测量流程",
        },
        {
          vi: "Sơ đồ CONSORT-SPI + Phân tích ITT & Johnson-Neyman Floodlight chuẩn JARS-Quant",
          en: "CONSORT-SPI Flow Diagram, ITT Attrition Audit & JARS-Quant Interaction Write-up",
          zh: "CONSORT-SPI 样本流程图、ITT 流失检验与 JARS-Quant 交互效应规范报告",
        },
      ],
    },
    portals: [
      {
        name: { vi: "EQUATOR Network (CONSORT-SPI)", en: "EQUATOR Network (CONSORT-SPI)", zh: "EQUATOR 报告规范网 (CONSORT-SPI)" },
        url: "https://www.equator-network.org/",
        category: { vi: "Chuẩn RCT", en: "Trial Standard", zh: "实验规范" },
      },
      {
        name: { vi: "OSF Preregistration Registry", en: "OSF Preregistration Registry", zh: "OSF 实验预注册平台" },
        url: "https://osf.io/",
        category: { vi: "Tiền đăng ký", en: "Preregistration", zh: "预注册" },
      },
      {
        name: { vi: "APA JARS-Quant Experimental", en: "APA JARS-Quant Experimental", zh: "APA 实验统计报告标准" },
        url: "https://apastyle.apa.org/",
        category: { vi: "Chuẩn JARS", en: "JARS Standard", zh: "JARS 标准" },
      },
    ],
    relatedLabs: [
      {
        href: "/thi-nghiem",
        label: {
          vi: "Studio Thiết kế Thí nghiệm KHXH 6 Trạm",
          en: "6-Station Social Experiment Studio",
          zh: "六站式社会科学实验设计工作室",
        },
      },
      {
        href: "/thi-nghiem/ma-tran-thiet-ke",
        label: {
          vi: "Trạm Tính Cỡ mẫu Tương tác 4× / 16×",
          en: "4x / 16x Interaction Power Station",
          zh: "4 倍 / 16 倍交互效应样本量工作站",
        },
      },
      {
        href: "/thi-nghiem/phan-tich-tuong-tac",
        label: {
          vi: "Trạm Vẽ Simple Slopes & JN Floodlight",
          en: "Simple Slopes & JN Floodlight Plotter",
          zh: "简单斜率与 JN 泛光灯绘图站",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ Quy tắc Cỡ mẫu Tương tác 16× (Gelman, 2018; Simonsohn, 2014): Nếu cần n = 64/ô (tổng N = 128) để phát hiện hiệu ứng chính d = 0.50 với Power = 80%, thì để phát hiện một tương tác 2×2 dạng 'loại bỏ hoàn toàn' (Knockout interaction) bạn cần 4× cỡ mẫu (N = 512); còn nếu hiệu ứng chỉ giảm 50% ở nhóm điều tiết (50% Attenuation — dạng phổ biến nhất trong KHXH!), bạn cần tới 16× cỡ mẫu (tức khoảng N = 1.000–2.000)! Thí nghiệm 2×2 chỉ có 30 người/ô (N = 120) gần như chắc chắn thiếu lực thống kê trầm trọng!",
        en: "16x Interaction Power Calculation: If detecting a main effect of d = 0.50 at 80% power requires n = 64 per condition (N = 128), detecting a full knockout 2x2 interaction requires 4x total N (N = 512), while detecting a 50% attenuated interaction requires 16x total N (roughly N = 1,000-2,048)! Running a 2x2 factorial study with n = 30 per cell (N = 120) severely underpowers interaction claims.",
        zh: "16 倍交互样本量核算实例：若探测 d = 0.50 的主效应（80% 功效）每组需 64 人（总 N = 128），则探测“完全归零型”2×2 交互效应需 4 倍总样本（N = 512），而探测社科最常见的“效应衰减 50% 型”交互效应竟需 16 倍总样本（约 N = 1,000–2,048）！每格仅招 30 人（总 N = 120）的 2×2 实验几乎注定面临严重功效不足。",
      },
      {
        vi: "Ví dụ Kiểm toán Ceteris Paribus: Nhóm A đọc kịch bản dài 145 từ với tiêu đề giật gân 'CẢNH BÁO RỦI RO KHẨN CẤP!' kèm thông tin giá cả; Nhóm B đọc kịch bản dài 52 từ giọng trung tính không có giá cả. Khi Y khác biệt, Reviewer 2 sẽ bác bỏ ngay vì Confounding: không thể biết Y thay đổi do thông điệp rủi ro, do độ dài văn bản hay do sự xuất hiện của con số giá! Hai kịch bản chuẩn phải khớp nhau ~110 từ và chỉ thay đúng 1 cụm câu thao túng.",
        en: "Ceteris Paribus Audit Case: Cell A reads a 145-word alarmist vignette including product price, while Cell B reads a 52-word neutral blurb omitting price. Reviewer 2 immediately rejects the study for stimulus confounding: length, emotional arousal, and price visibility covary with the treatment! Valid stimuli hold word count, structure, and background facts constant.",
        zh: "刺激材料混杂审计实例：实验组阅读一段 145 字且含价格信息的情绪化文本，对照组仅阅读 52 字不含价格的中性简介。审稿人会立即判定实验操纵混杂（Confounding）：无法区分因变量差异究竟来自核心操纵、字数阅读负荷还是价格锚定！规范刺激须逐句对齐背景信息，仅变动唯一目标要素。",
      },
      {
        vi: "Ví dụ Bẫy Xóa Mẫu Hậu Ngẫu nhiên hóa: Trong thí nghiệm 400 người (200 Treatment, 200 Control), câu Manipulation Check đặt cuối bài có 45 người ở nhóm Treatment trả lời sai và chỉ 8 người ở nhóm Control trả lời sai. Nếu tác giả xóa 53 người này rồi chạy t-test trên 347 người còn lại, nhóm Treatment giờ chỉ còn những người cực kỳ chăm chú và trình độ đọc hiểu cao — phân bổ ngẫu nhiên đã bị phá hủy! Cách làm đúng: Báo cáo ITT trên đủ N = 400, và dùng biến phân nhóm ngẫu nhiên Z làm biến công cụ (IV) để ước lượng CACE/LATE.",
        en: "Post-Randomization Exclusion Trap: In an N = 400 RCT (200 Treatment, 200 Control), 45 treated participants fail an end-of-study manipulation check versus only 8 in control. Dropping those 53 people compares hyper-attentive treated survivors against nearly all controls, destroying randomization! Proper Q1 practice: filter attention BEFORE randomization, report full-sample ITT (N = 400), and estimate CACE/LATE via instrumental variables if needed.",
        zh: "随机后删样本陷阱：在 400 人随机实验中（处理组与对照组各 200 人），处理组有 45 人未通过末尾操纵检验，而对照组仅 8 人未通过。若直接删去这 53 人对剩余 347 人做 t 检验，相当于拿处理组中最专注的高阅读力亚群去对比几乎完整的对照组，随机平衡彻底崩塌！正确做法：随机分组前完成注意力筛查，主分析坚持全样本 ITT（N = 400），辅以随机分配作工具变量估计依从者效应（CACE/LATE）。",
      },
      {
        vi: "Ví dụ Johnson-Neyman Floodlight thay cho Median Split: Tác giả đo biến điều tiết 'Kiến thức Tài chính (W)' trên thang điểm liên tục 0–100. Thay vì cắt thô bạo ở mức trung vị 55 điểm thành 2 nhóm Cao/Thấp, phân tích Johnson-Neyman chỉ ra chính xác: Hiệu ứng cảnh báo rủi ro X lên quyết định đầu tư Y có ý nghĩa thống kê dương ($p < 0.05$) khi và chỉ khi $W \\ge 61.4$ điểm (chiếm 38,5% mẫu khảo sát), và đảo chiều không có ý nghĩa ở nhóm $W < 61.4$!",
        en: "Johnson-Neyman Floodlight Case: Rather than splitting continuous Financial Literacy (0-100) at its median of 55, Johnson-Neyman analysis pinpoints the exact significance boundary $W^* = 61.4$: the risk-disclosure treatment significantly improves portfolio allocation ($p < 0.05$) exclusively for investors scoring 61.4 or higher (38.5% of the sample).",
        zh: "Johnson-Neyman 泛光灯实例：调节变量“金融素养（0–100 分）”为连续变量时，摒弃在中位数 55 分一刀切的做法，运行 JN 泛光灯分析可直接锁定精确显著性临界点 $W^* = 61.4$：风险披露干预仅在金融素养得分 >= 61.4 分的投资者群体（占样本 38.5%）中产生显著正向作用（$p < 0.05$）。",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Hồ sơ Tiền đăng ký Thí nghiệm 2×2, Kích thích Ceteris Paribus & Kế hoạch Phân tích CONSORT / JN",
        en: "Capstone Assignment: Preregistered 2x2 Experiment Protocol, Stimuli & CONSORT/Floodlight Plan",
        zh: "综合实训作业：2×2 实验预注册方案、逐词控制材料与 CONSORT / 泛光灯分析计划",
      },
      summary: {
        vi: "Hoàn thiện hồ sơ thiết kế thực nghiệm 6 trạm tại Studio Thí nghiệm KHXH sẵn sàng nộp IRB và tiền đăng ký OSF.",
        en: "Complete a 6-station experimental design protocol in the Social Experiment Studio ready for IRB review and OSF preregistration.",
        zh: "依托社会科学实验工作室完成可直接用于伦理审查（IRB）与 OSF 预注册的完整实验设计方案。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Hồ sơ Thiết kế Thực nghiệm (RM-302 / EXPD01)\n\nThực hành xuyên suốt 6 trạm tại [Studio Thí nghiệm KHXH](/thi-nghiem) và xuất bản hồ sơ gồm:\n\n1. **Khung Libby Boxes & Tiền đăng ký:** Minh họa rõ lớp Khái niệm $(A, B)$ và lớp Vận hành $(A_{op}, B_{op})$, kèm bản khai tiền đăng ký 9 mục (giả thuyết, biến chính, cỡ mẫu mục tiêu, quy tắc loại mẫu *trước* phân nhóm ngẫu nhiên).\n2. **Tính Cỡ mẫu Tương tác:** Biện luận rõ tương tác dự kiến thuộc dạng Đảo chiều (Crossover), Triệt tiêu (Knockout — $4\\times$) hay Suy giảm (Attenuation — $16\\times$) và tính tổng cỡ mẫu $N$ cần thu thập (đã cộng dự phòng rớt mẫu).\n3. **Bộ Kích thích Ceteris Paribus & Đạo đức IRB:** Trình bày nguyên văn các kịch bản/giao diện của từng ô $2\\times 2$ chứng minh cân bằng độ dài/ngữ điệu, thứ tự đo `Stimulus -> Primary DV -> Mediator -> Manipulation Check`, và tuyên bố tuân thủ IRB (Zero-Deception hoặc Debriefing).\n4. **Kế hoạch Phân tích ITT, CONSORT-SPI & Floodlight:** Mô tả kiểm định $\\chi^2$ cân bằng hao hụt mẫu giữa các ô, phương trình hồi quy tương tác và cách báo cáo Simple Slopes / Johnson-Neyman theo chuẩn JARS-Quant.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1)\n> Có thể dùng AI hỗ trợ rà soát độ cân bằng độ dài từ vựng giữa các kịch bản Vignette, nhưng không được dùng AI tạo dữ liệu trả lời giả để báo cáo như dữ liệu người thật!",
        en: "## Experimental Design Capstone (RM-302 / EXPD01)\n\nWork through the [6-Station Social Experiment Studio](/thi-nghiem) and submit a complete pre-data Experimental Protocol:\n\n1. **Libby Validity Boxes & Preregistration:** Map conceptual constructs to operational manipulations/measures and draft a 9-item AsPredicted/OSF preregistration locking pre-randomization exclusion rules.\n2. **Interaction Power Justification:** Classify your hypothesized 2x2 pattern (crossover, knockout 4x, or attenuation 16x) and compute target sample size $N$ with attrition buffer.\n3. **Ceteris Paribus Stimuli & IRB Compliance:** Present verbatim stimuli across all cells demonstrating lexical parity, verify `Stimulus -> Primary DV -> Mediator -> Manipulation Check` ordering, and specify IRB ethics (Zero-Deception vs. Debriefing).\n4. **CONSORT-SPI, ITT & Floodlight Analysis Plan:** Specify your $\\chi^2$ differential-attrition audit, ITT benchmark estimation, and JARS-Quant Simple Slopes / Johnson-Neyman Floodlight reporting.\n\n> [!WARNING] Academic Integrity Policy (Level AI-1)\n> AI may assist with checking lexical length parity across vignettes, but synthetic LLM responses must NEVER be passed off as human participant data.",
        zh: "## 实验设计综合实训要求 (RM-302 / EXPD01)\n\n结合[六站式社会科学实验设计工作室](/thi-nghiem)提交一份完整的实验预注册与执行方案：\n\n1. **Libby 效度框图与预注册清单：** 清晰绘制概念层与操作层映射关系，完成 9 项 OSF/AsPredicted 预注册条款（严格锁定随机分组前的剔除规则）。\n2. **交互效应样本量论证：** 明确界定交互形态（交叉反转、完全归零 4 倍或部分衰减 16 倍），计算含流失缓冲的目标总样本量 $N$。\n3. **逐词对等刺激材料与伦理合规：** 展示全部实验组的完整刺激文本以证明字数与背景信息对等，确认 `刺激 -> 核心因变量 -> 中介 -> 操纵检验` 测量次序，并阐明伦理规范（零欺骗或事后解盲）。\n4. **CONSORT-SPI、ITT 与泛光灯分析计划：** 设定各组流失率卡方均衡检验、全样本意向性分析（ITT）基准及符合 JARS-Quant 规范的简单斜率/JN 泛光灯报告模板。\n\n> [!WARNING] 学术诚信政策（AI-1 级）\n> 允许借助 AI 核查各组情境材料的字数与句式对等性，**严禁使用大模型生成的虚拟填答数据冒充真人被试样本**！",
      },
      submissionHint: {
        vi: "Dán link hồ sơ thiết kế thí nghiệm + bản nháp tiền đăng ký OSF (Google Docs / OSF) và ghi điểm tự chấm.",
        en: "Paste your experimental protocol and OSF preregistration draft link with your self-assessed rubric score.",
        zh: "粘贴实验设计方案与 OSF 预注册草案链接，并录入量表自评得分。",
      },
      rubric: [
        {
          criterion: { vi: "Libby Boxes & Cỡ mẫu 4×/16×", en: "Libby Boxes & Interaction Power", zh: "Libby 框图与交互样本量" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Khớp chặt khái niệm với thao túng; tính đúng cỡ mẫu cho hiệu ứng tương tác thay vì áp nhầm cỡ mẫu hiệu ứng chính.",
            en: "Tight construct-operation mapping and realistic power calculation accounting for attenuated interactions.",
            zh: "构念与操纵映射严密，准确核算交互效应所需样本量而非误套主效应样本量。",
          },
        },
        {
          criterion: { vi: "Kích thích Ceteris Paribus", en: "Ceteris Paribus & Survey Flow", zh: "刺激对等性与防需求效应" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Các kịch bản không bị lẫn biến nhiễu; đo DV chính trước Manipulation Check; đúng chuẩn đạo đức ngành.",
            en: "Confound-free vignettes, primary DV measured prior to manipulation checks, and sound disciplinary IRB ethics.",
            zh: "各组刺激材料无混杂干扰，核心因变量置于操纵检验之前，完全符合学科伦理铁律。",
          },
        },
        {
          criterion: { vi: "Kiểm soát Rớt mẫu & ITT", en: "Attrition Audit & ITT Plan", zh: "差异化流失控制与 ITT 基准" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Không xóa mẫu hậu ngẫu nhiên hóa; có sơ đồ CONSORT-SPI và kiểm định Chi-square tỷ lệ hao hụt.",
            en: "Zero post-randomization conditioning bias; includes CONSORT-SPI flow and Chi-square attrition parity check.",
            zh: "杜绝随机分组后选择性删样本，配备 CONSORT-SPI 流程与组间流失均衡性检验。",
          },
        },
        {
          criterion: { vi: "Phân tích Floodlight & JARS", en: "JN Floodlight & JARS-Quant", zh: "泛光灯交互分析与 JARS 规范" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Không cắt trung vị biến liên tục; trình bày đúng Johnson-Neyman / Planned Contrasts kèm độ lớn hiệu ứng.",
            en: "Avoids median splits on continuous moderators; specifies Johnson-Neyman regions, CIs, and standardized effect sizes.",
            zh: "不对连续调节变量做中位数切割，规范设定 JN 显著区间、效应量与置信区间报告。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "expd-q1",
        question: {
          vi: "Tại sao trong bảng hỏi thực nghiệm KHXH, Biến phụ thuộc chính (Primary DV) thường phải được đo TRƯỚC câu hỏi Kiểm tra thao túng (Manipulation Check)?",
          en: "Why should the primary Dependent Variable typically be measured BEFORE the Manipulation Check item in a behavioral experiment?",
          zh: "在行为科学实验中，为什么通常必须在测量核心因变量（Primary DV）之后再放置操纵检验题（Manipulation Check）？",
        },
        options: [
          {
            vi: "Để tiết kiệm dung lượng lưu trữ của phần mềm khảo sát.",
            en: "To reduce database storage usage on the survey server.",
            zh: "为了节省在线问卷服务器的数据存储空间。",
          },
          {
            vi: "Vì hỏi Manipulation Check trước sẽ làm lộ giả thuyết nghiên cứu, kích hoạt Hiệu ứng chiều lòng người làm thí nghiệm (Demand Effects) hoặc tự điều chỉnh câu trả lời ở biến Y.",
            en: "Asking manipulation checks first alerts participants to the focal hypothesis, triggering Experimenter Demand Effects or reactive distortion on the primary DV.",
            zh: "先问操纵检验题会向被试暴露实验意图，从而触发“实验者需求效应”或反应性偏差，污染随后的核心因变量作答。",
          },
          {
            vi: "Vì câu hỏi Manipulation Check không bao giờ được phân tích thống kê.",
            en: "Because manipulation check items are never analyzed statistically.",
            zh: "因为操纵检验题在论文中永远不需要进行任何统计检验。",
          },
          {
            vi: "Để làm tăng tỷ lệ bỏ cuộc của nhóm đối chứng.",
            en: "To intentionally increase dropout rates in the control group.",
            zh: "为了刻意提高对照组被试的中途退出率。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Đặt câu hỏi lộ liễu về biến thao túng ngay trước biến Y sẽ gợi ý cho đáp viên đoán ra mục tiêu thí nghiệm (Hauser, Ellsworth & Gonzalez, 2018), làm nhiễm bẩn biến phụ thuộc chính.",
          en: "Placing explicit manipulation probes before the DV primes participants to guess the hypothesis and alter their behavior artificially (Hauser, Ellsworth, & Gonzalez, 2018).",
          zh: "在核心因变量前直白追问操纵内容会提醒被试猜测实验目的并人为调整回答（Hauser et al., 2018），严重污染因变量纯洁性。",
        },
      },
      {
        id: "expd-q2",
        question: {
          vi: "Theo quy tắc lực thống kê cho hiệu ứng tương tác 2×2 (Simonsohn, 2014; Gelman, 2018), nếu hiệu ứng của X lên Y bị suy giảm 50% (50% attenuation) giữa hai mức của biến điều tiết W, tổng cỡ mẫu cần thiết tăng gấp bao nhiêu lần so với kiểm định hiệu ứng chính?",
          en: "Under the attenuated-interaction power rule (Simonsohn, 2014; Gelman, 2018), testing a 2x2 interaction where an effect shrinks by 50% across moderator conditions requires approximately how many times the total sample size of the main effect?",
          zh: "依据交互效应统计功效法则（Simonsohn, 2014; Gelman, 2018），当 X 对 Y 的效应在调节条件下衰减 50%（而非完全反转）时，所需的总样本量约为探测主效应样本量的多少倍？",
        },
        options: [
          { vi: "Bằng đúng cỡ mẫu hiệu ứng chính (1×)", en: "Exactly the same sample size (1x)", zh: "与主效应样本量完全相同（1 倍）" },
          { vi: "Gấp 2 lần (2×)", en: "Twice the sample size (2x)", zh: "2 倍" },
          { vi: "Gấp 4 lần (4×)", en: "Four times the sample size (4x)", zh: "4 倍" },
          { vi: "Gấp 16 lần (16×)", en: "Sixteen times the sample size (16x)", zh: "16 倍" },
        ],
        correctIndex: 3,
        explanation: {
          vi: "Tương tác triệt tiêu hoàn toàn (100% knockout) cần 4× cỡ mẫu, nhưng tương tác suy giảm một nửa (50% attenuation) có độ lớn hiệu ứng bằng 1/2 hiệu ứng chính kèm phương sai gấp đôi, nên đòi hỏi $2 \\times 2^3 = 16\\times$ cỡ mẫu!",
          en: "A 50% attenuated interaction halves the target signal while doubling variance across four cells, requiring $4 \\times 4 = 16\\times$ the main-effect sample size to maintain 80% power!",
          zh: "效应衰减 50% 意味着交互项信号强度减半，同时四格方差翻倍，维持相同 80% 统计功效所需的总样本量高达主效应的 $4 \\times 4 = 16$ 倍！",
        },
      },
      {
        id: "expd-q3",
        question: {
          vi: "Khi nghiên cứu viên cắt đôi một biến điều tiết liên tục theo trung vị (Median Split) thành hai nhóm 'Cao' và 'Thấp' trước khi chạy ANOVA 2×2, hậu quả phương pháp luận nào xảy ra?",
          en: "What methodological harm occurs when a researcher dichotomizes a continuous moderator via a Median Split before running a 2x2 ANOVA?",
          zh: "当研究者将连续型调节变量按中位数一刀切（Median Split）人为拆成“高/低”两组再跑 2×2 方差分析时，会导致什么后果？",
        },
        options: [
          {
            vi: "Làm tăng độ chính xác và lực thống kê của kiểm định tương tác.",
            en: "It increases both estimation precision and statistical power.",
            zh: "能够显著提高交互效应估计精度与统计检验功效。",
          },
          {
            vi: "Đánh mất lượng lớn thông tin phương sai, giảm mạnh lực thống kê (tương đương vứt bỏ ~1/3 mẫu) và có thể tạo ra kết quả dương tính giả khi biến độc lập tương quan (Spiller et al., 2013).",
            en: "It discards variance information, slashes statistical power (equivalent to losing ~1/3 of the sample), and can fabricate spurious Type I errors when predictors correlate (Spiller et al., 2013).",
            zh: "人为丢弃连续变异信息，大幅削弱统计功效（相当于白白损失约三分之一样本），且在预测变量相关时可能制造假阳性显著（Spiller et al., 2013）。",
          },
          {
            vi: "Là yêu cầu bắt buộc của chuẩn báo cáo APA JARS-Quant.",
            en: "It is strictly mandated by APA JARS-Quant standards.",
            zh: "这是 APA JARS-Quant 报告准则强制要求的标准步骤。",
          },
          {
            vi: "Giúp khử hoàn toàn hiện tượng rớt mẫu lệch (Differential Attrition).",
            en: "It automatically eliminates differential attrition bias.",
            zh: "能够自动消除实验组与对照组之间的差异化样本流失偏误。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Spiller et al. (2013, JMR) chứng minh phải giữ nguyên biến điều tiết liên tục trong hồi quy tương tác và dùng phân tích Spotlight / Johnson-Neyman Floodlight thay vì cắt trung vị.",
          en: "Spiller et al. (2013, Journal of Marketing Research) demonstrate that continuous moderators must remain continuous in regression, probed via Spotlight or Johnson-Neyman Floodlight analysis.",
          zh: "Spiller 等（2013, JMR）严格证明必须保留连续调节变量进行回归交互检验，并通过聚光灯或 Johnson-Neyman 泛光灯分析揭示显著区间，绝不可按中位数强行二分。",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-qualitative-gioia",
    joinCode: "QUAL01",
    courseId: "RM-303",
    coverTheme: "emerald-forest",
    categoryId: "QUALITATIVE_SLR",
    academicLevel: "phd",
    credits: 2,
    estimatedHours: 100,
    semester: {
      vi: "2 Tín chỉ • 100 giờ • Miễn phí",
      en: "2 Credits • 100 Hours • Free",
      zh: "2 学分 • 100 学时 • 免费",
    },
    oerTitle: {
      vi: "Chuẩn Báo cáo Định tính & Hỗn hợp: APA JARS-Qual & JARS-Mixed",
      en: "Qualitative & Mixed-Methods Standards: APA JARS-Qual & JARS-Mixed",
      zh: "质性与混合方法报告标准：APA JARS-Qual 与 JARS-Mixed",
    },
    oerSummary: {
      vi: "Hướng dẫn chính thức của APA về tính phản tư, lấy mẫu lý thuyết, bão hòa dữ liệu, cấu trúc mã hóa và bảng tích hợp Joint Display.",
      en: "Official APA reporting guidelines covering researcher reflexivity, theoretical sampling, saturation transparency, coding rigor, and mixed-methods Joint Displays.",
      zh: "APA 官方质性与混合方法论文报告准则，涵盖研究者反思性、理论抽样、饱和度透明披露与联合展示表规范。",
    },
    oerUrl: "https://apastyle.apa.org/",
    capstone: {
      title: {
        vi: "Dự án Xây dựng Lý thuyết Quy nạp: Cấu trúc Dữ liệu Gioia 3 Tầng, Mô hình Động & Joint Display",
        en: "Inductive Theory-Building Dossier: 3-Tier Gioia Data Structure, Process Model & Joint Display",
        zh: "归纳式理论构建档案：Gioia 三层数据结构、动态过程模型与联合展示表",
      },
      description: {
        vi: "Thiết kế giao thức phỏng vấn bán cấu trúc kết hợp tam giác đạc tài liệu, lập bảng theo dõi bão hòa mã mới (Saturation decay table), mã hóa lên Cấu trúc dữ liệu 3 tầng Gioia (1st-order -> 2nd-order -> Aggregate Dimensions) và chuyển hóa thành Mô hình Lý thuyết Động có mũi tên cơ chế.",
        en: "Design a triangulated interview protocol, document code-emergence saturation across waves, construct a 3-tier Gioia Data Structure with a Proof Quotes Table, and transform it into a dynamic arrow-driven Grounded Theory Process Model.",
        zh: "设计多源三角互证的半结构化访谈方案，编制新编码衰减饱和度追踪表，构建附带代表性引语证据表的 Gioia 三层数据结构，并将其升华为动态扎根过程理论模型。",
      },
      deliverables: [
        {
          vi: "Giao thức Phỏng vấn + Bảng Chứng minh Bão hòa Lý thuyết (Code Emergence Log)",
          en: "Semi-Structured Interview Protocol & Code-Emergence Saturation Tracking Table",
          zh: "半结构化访谈提纲与新主题浮现衰减（理论饱和度）证明表",
        },
        {
          vi: "Sơ đồ Cấu trúc Dữ liệu 3 Tầng Gioia + Bảng Trích dẫn Minh chứng (Proof Quotes)",
          en: "3-Tier Gioia Data Structure Diagram & Representative Proof Quotes Matrix",
          zh: "Gioia 三层数据结构图与二阶主题代表性访谈引语证据表",
        },
        {
          vi: "Mô hình Lý thuyết Quá trình Động (Dynamic Grounded Theory Model) hoặc Joint Display",
          en: "Dynamic Grounded Theory Process Model (with causal/temporal arrows) or Mixed-Methods Joint Display",
          zh: "包含时间演化与机制箭头的动态扎根理论模型图（或混合方法联合展示表）",
        },
      ],
    },
    portals: [
      {
        name: { vi: "APA JARS-Qual & JARS-Mixed", en: "APA JARS-Qual & JARS-Mixed", zh: "APA 质性与混合方法标准" },
        url: "https://apastyle.apa.org/",
        category: { vi: "Chuẩn báo cáo", en: "Reporting Standard", zh: "报告规范" },
      },
      {
        name: { vi: "EQUATOR SRQR & COREQ Checklists", en: "EQUATOR SRQR & COREQ Checklists", zh: "EQUATOR SRQR / COREQ 质性清单" },
        url: "https://www.equator-network.org/",
        category: { vi: "Bảng kiểm Định tính", en: "Qualitative Checklists", zh: "质性核查单" },
      },
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/gioia-grounded-theory",
        label: {
          vi: "Trạm Phương pháp Gioia & Grounded Theory",
          en: "Gioia & Grounded Theory Studio",
          zh: "Gioia 与扎根理论方法专页",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/case-study-research",
        label: {
          vi: "Trạm Nghiên cứu Đa Tình huống (Yin / Eisenhardt)",
          en: "Comparative Case Study Studio",
          zh: "多案例比较研究方法专页",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/mixed-methods-research",
        label: {
          vi: "Trạm Nghiên cứu Hỗn hợp & Joint Display",
          en: "Mixed Methods & Joint Display Studio",
          zh: "混合方法与联合展示表专页",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ Bảng Chứng minh Bão hòa (Saturation Tracking): Trong 26 cuộc phỏng vấn giám đốc chuỗi cung ứng, Đợt 1 (Ca 1–8) sinh ra 11/14 chủ đề bậc 2; Đợt 2 (Ca 9–16) bổ sung thêm 3 chủ đề bậc 2 ở nhóm nhà cung ứng nhỏ (Theoretical sampling); Đợt 3 (Ca 17–22) chỉ làm giàu thêm ví dụ mà 0 có chủ đề mới; Đợt 4 xác nhận (Ca 23–26) tiếp tục ghi nhận 0 chủ đề mới -> Bão hòa lý thuyết được chứng minh bằng dữ liệu minh bạch!",
        en: "Saturation Audit Example: Across 26 supply-chain executive interviews, Wave 1 (Interviews 1-8) yielded 11 of 14 second-order themes; Wave 2 theoretical sampling of small-tier suppliers (9-16) added 3 themes; Wave 3 (17-22) and Wave 4 confirmation (23-26) added 0 new themes—transparently proving theoretical saturation!",
        zh: "理论饱和度实证追踪实例：在 26 场供应链高管深访中，第一轮（第 1–8 访）浮现 11 个二阶主题；第二轮针对小微供应商开展理论抽样（第 9–16 访）新增 3 个主题；第三轮（17–22 访）与第四轮验证期（23–26 访）新二阶主题增量连续为 0——用透明数据链条有力证明达到理论饱和！",
      },
      {
        vi: "Ví dụ chuyển Data Structure thành Dynamic Process Model: Nếu bạn chỉ dừng ở 3 cột Gioia gồm [Áp lực chuyển đổi số], [Lúng túng bản sắc nghề nghiệp] và [Tái định hình vai trò], bài báo mới chỉ là 'danh mục phân loại tĩnh'. Khi bạn vẽ Mô hình Động chỉ ra: Cú sốc công nghệ kích hoạt 'Đứt gãy bản sắc' -> buộc nhân viên đi qua hai vòng lặp phản hồi 'Thử nghiệm vi mô an toàn' và 'Thương lượng ranh giới với AI' -> dẫn tới 'Đồng kiến tạo bản sắc lai', bạn mới thực sự có Lý thuyết Quá trình (Process Theory) đăng AMJ / ASQ!",
        en: "From Static Boxes to Dynamic Theory: Listing three Aggregate Dimensions ([Digital Disruption], [Identity Ambiguity], [Role Crafting]) is merely a static taxonomy. Showing how disruption triggers identity threat, setting in motion feedback loops of 'Safe Micro-Experimentation' and 'Boundary Negotiation with AI' that culminate in 'Hybrid Role Co-Creation,' transforms the taxonomy into an AMJ-grade dynamic process theory!",
        zh: "从静态分类到动态过程理论：仅罗列“数字化冲击”、“职业身份迷茫”、“角色重塑”三个聚合维度只是静态分类目录；唯有进一步绘制动态过程模型，揭示技术冲击如何触发身份威胁，进而通过“安全微实验”与“人机边界协商”双反馈回路促成“混合身份共创”，才真正构成顶刊级的扎根过程理论！",
      },
      {
        vi: "Ví dụ Thiết kế Đa tình huống Đối cực (Polar Cases — Eisenhardt): Để lý giải tại sao cùng nhận vốn đầu tư mạo hiểm ngang nhau nhưng có startup AI bứt phá còn startup khác sụp đổ trong 24 tháng, nhóm nghiên cứu chọn 4 cặp đối cực (4 ca tăng trưởng 300% vs 4 ca giải thể cùng ngành, cùng quy mô vốn ban đầu). So sánh chéo (Cross-case pattern matching) làm lộ rõ cơ chế 'Tốc độ xoay trục dựa trên khách hàng mỏ neo' mà khảo sát trung bình đám đông không thể thấy!",
        en: "Polar-Case Eisenhardt Design: To explain why similarly funded AI startups diverge wildly within 24 months, researchers sample 4 matched polar pairs (4 hyper-growth winners vs. 4 shutdowns in identical verticals and seed rounds). Cross-case comparison surfaces 'Anchor-Client Pivot Cadence'—a mechanism invisible in pooled regression averages.",
        zh: "极化多案例设计（Eisenhardt）实例：为解释同等融资规模的 AI 初创企业为何在 24 个月内命运悬殊，研究者配对选取 4 组极化案例（同赛道同轮次的 4 家高增长企业对照 4 家倒闭企业）。跨案例模式匹配清晰揭示出回归均值难以捕捉的“锚定客户驱动转型节奏”核心机制。",
      },
      {
        vi: "Ví dụ Bảng Joint Display trong Mixed Methods (QUAN -> qual): Nghiên cứu khảo sát N = 480 phát hiện kết quả trái kỳ vọng: 'Phúc lợi làm việc linh hoạt' lại làm TĂNG kiệt sức ở nhóm quản lý cấp trung ($\beta = +0.24, p < 0.01$). Giai đoạn 2 phỏng vấn sâu 18 quản lý cấp trung và lập bảng Joint Display đặt cạnh hệ số $\beta = +0.24$ là lời giải thích định tính về 'Nghịch lý luôn phải trực tuyến 24/7 trên nhóm chat nội bộ' -> tạo ra Meta-inference xuất sắc!",
        en: "Explanatory Mixed-Methods Joint Display (QUAN -> qual): A survey of N = 480 reveals a surprising positive path from Flexible Work Policy to Middle-Manager Burnout (beta = +0.24, p < 0.01). Phase 2 interviews 18 middle managers and pairs the statistical row directly with qualitative themes exposing the '24/7 Instant-Messaging Availability Paradox,' yielding a powerful meta-inference!",
        zh: "解释性混合方法联合展示表（QUAN -> qual）实例：第一阶段 N = 480 问卷意外发现“弹性办公制度”反而加剧了中层管理者职业倦怠（beta = +0.24, p < 0.01）。第二阶段深访 18 名中层主管，并在 Joint Display 表中将统计系数与“即时通讯全天候在线悖论”质性引语同框对映，提炼出极具洞察力的元推论！",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Thiết kế Nghiên cứu Định tính Gioia / Đa Tình huống & Bảng Chứng cứ Minh bạch",
        en: "Capstone Assignment: Gioia / Multi-Case Qualitative Protocol, Data Structure & Dynamic Model",
        zh: "综合实训作业：Gioia / 多案例质性研究方案、三层数据结构与动态理论模型",
      },
      summary: {
        vi: "Xây dựng thiết kế định tính hoặc hỗn hợp đạt chuẩn JARS-Qual, gồm chiến lược lấy mẫu lý thuyết, cấu trúc mã hóa 3 tầng và mô hình động.",
        en: "Build a JARS-Qual compliant qualitative or mixed-methods study featuring theoretical sampling, 3-tier coding structure, and a dynamic process model.",
        zh: "构建符合 JARS-Qual 标准的质性或混合方法方案，涵盖理论抽样、饱和度证明、三层数据结构与动态过程模型。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Bài tập Định tính & Hỗn hợp (RM-303 / QUAL01)\n\nTham khảo [Trạm Gioia & Grounded Theory](/phuong-phap-nghien-cuu/gioia-grounded-theory) và nộp hồ sơ gồm:\n\n1. **Lựa chọn Truyền thống Định tính & Lấy mẫu Lý thuyết:** Giải thích rõ vì sao câu hỏi nghiên cứu cần Gioia, Eisenhardt/Yin Multi-Case hay Braun & Clarke Reflexive TA; thiết kế kế hoạch lấy mẫu lý thuyết và tam giác đạc 3 nguồn dữ liệu.\n2. **Chứng minh Bão hòa & Độ tin cậy (Trustworthiness):** Thiết lập bảng theo dõi xuất hiện mã mới qua các đợt thu thập và 4 tiêu chuẩn Lincoln & Guba.\n3. **Cấu trúc Dữ liệu 3 Tầng & Proof Quotes:** Thực hành mã hóa trên 2–3 đoạn phỏng vấn mẫu (hoặc dữ liệu thật của đề tài) từ `1st-Order Concepts` -> `2nd-Order Themes` -> `Aggregate Dimensions` kèm bảng trích dẫn minh chứng.\n4. **Mô hình Quá trình Động / Joint Display:** Vẽ sơ đồ quá trình có mũi tên giải thích cơ chế vận hành theo thời gian (hoặc bảng Joint Display nếu làm Mixed Methods).\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1)\n> Không dùng LLM tự động gán mã toàn bộ phỏng vấn thay cho quá trình đọc sâu phản tư của người nghiên cứu, và tuyệt đối không bịa trích dẫn phỏng vấn giả!",
        en: "## Qualitative & Mixed-Methods Capstone (RM-303 / QUAL01)\n\nConsult the [Gioia & Grounded Theory Studio](/phuong-phap-nghien-cuu/gioia-grounded-theory) and submit a 4-part Qualitative Theory-Building Dossier:\n\n1. **Tradition Fit & Theoretical Sampling:** Justify choosing Gioia inductive theory building, Yin/Eisenhardt comparative cases, or Reflexive TA, and specify your multi-source triangulation and theoretical sampling plan.\n2. **Saturation & Trustworthiness Audit:** Design a wave-by-wave code-emergence saturation table and address Lincoln & Guba's 4 trustworthiness pillars.\n3. **3-Tier Data Structure & Proof Quotes:** Code 2-3 pilot transcripts (or project data) across `1st-Order Informant Concepts` -> `2nd-Order Theoretical Themes` -> `Aggregate Dimensions` with a Proof Quotes Matrix.\n4. **Dynamic Process Model or Joint Display:** Translate your static dimensions into an arrow-driven dynamic process model (or a QUAN + QUAL Joint Display generating meta-inferences).\n\n> [!WARNING] Academic Integrity Policy (Level AI-1)\n> Never fabricate synthetic interview quotes or outsource interpretive coding wholesale to LLMs without human reflexive immersion and disclosure.",
        zh: "## 质性与混合方法综合实训要求 (RM-303 / QUAL01)\n\n参考[Gioia 与扎根理论专页](/phuong-phap-nghien-cuu/gioia-grounded-theory)完成四部分研究档案：\n\n1. **流派匹配与理论抽样方案：** 论证为何选用 Gioia 归纳构建、Yin/Eisenhardt 多案例对比或反思性主题分析，并制定三源数据三角互证与理论抽样计划。\n2. **饱和度追踪与可信度保障：** 设计分轮次新主题衰减饱和度记录表，并落实 Lincoln & Guba 四大可信度准则。\n3. **三层数据结构与引语证据表：** 基于 2–3 份预访谈文本（或真实课题语料）完成一阶概念 -> 二阶主题 -> 聚合维度编码，并配套代表性引语证据矩阵。\n4. **动态过程模型或联合展示表：** 将静态维度转化为含演进箭头的动态机制模型（混合方法课题则编制 Joint Display 联合展示表）。\n\n> [!WARNING] 学术诚信政策（AI-1 级）\n> 严禁伪造虚拟访谈引语，亦不可脱离研究者深度精读将质性诠释编码完全外包给大模型。",
      },
      submissionHint: {
        vi: "Dán link hồ sơ thiết kế & sơ đồ mã hóa (Google Docs / OSF) và nhập điểm tự chấm theo Rubric.",
        en: "Paste your qualitative dossier and coding diagram link (Google Docs / OSF) with your self-score.",
        zh: "粘贴质性研究档案与数据结构图链接（Google Docs / OSF），并记录量表自评分数。",
      },
      rubric: [
        {
          criterion: { vi: "Nhất quán Phương pháp & Lấy mẫu", en: "Tradition Coherence & Sampling", zh: "方法流派一致性与理论抽样" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Không trộn lẫn cơ học Kappa thực chứng vào Reflexive TA; kế hoạch lấy mẫu lý thuyết & tam giác đạc thuyết phục.",
            en: "Paradigm-consistent methodology (no muddling Reflexive TA with positivist kappa) and strong triangulation.",
            zh: "方法流派内在自洽（不将反思性 TA 与机械编码信度混为一谈），理论抽样与三角互证扎实。",
          },
        },
        {
          criterion: { vi: "Bằng chứng Bão hòa Minh bạch", en: "Transparent Saturation Proof", zh: "理论饱和度透明证明" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Có bảng theo dõi suy giảm mã mới rõ ràng thay vì tuyên bố bão hòa cảm tính.",
            en: "Demonstrates saturation via an explicit wave-by-wave code-emergence decay log rather than bare assertion.",
            zh: "提供分批次新编码衰减追踪记录，而非空口宣称达到饱和。",
          },
        },
        {
          criterion: { vi: "Cấu trúc 3 Tầng & Proof Quotes", en: "3-Tier Coding & Proof Quotes", zh: "三层编码抽象度与引语证据" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Mã bậc 1 giữ hơi thở thực tiễn của đáp viên, chủ đề bậc 2 nâng tầm khái niệm lý thuyết sắc sảo.",
            en: "1st-order concepts preserve informant voice while 2nd-order themes achieve genuine theoretical abstraction.",
            zh: "一阶概念忠实保留受访者语境，二阶主题实现严谨的学理抽象并配齐证据表。",
          },
        },
        {
          criterion: { vi: "Mô hình Động / Joint Display", en: "Dynamic Theory / Joint Display", zh: "动态过程模型 / 联合展示整合" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Vượt qua sơ đồ hộp tĩnh để chỉ rõ mũi tên cơ chế quá trình hoặc Meta-inferences sâu sắc.",
            en: "Moves beyond static boxes to specify relational process arrows or synergistic mixed-methods meta-inferences.",
            zh: "超越静态方框罗列，清晰揭示动态过程演化机制或提炼出 1+1>2 的混合元推论。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "qual-q4",
        question: {
          vi: "Trong nghiên cứu Hỗn hợp (Mixed Methods) theo Creswell & Plano Clark (2018), công cụ trình bày nào giúp chứng minh rõ nhất sự tích hợp thực chất giữa dữ liệu định lượng và định tính?",
          en: "In Mixed-Methods Research (Creswell & Plano Clark, 2018), which analytical artifact best demonstrates genuine integration between quantitative and qualitative strands?",
          zh: "在混合方法研究（Creswell & Plano Clark, 2018）中，哪项分析工具最能向审稿人直观证明定量与质性证据实现了深度整合？",
        },
        options: [
          {
            vi: "Tách bài báo thành 2 phần hoàn toàn độc lập không nhắc gì đến nhau.",
            en: "Keeping the quantitative and qualitative sections completely isolated with zero cross-reference.",
            zh: "将定量分析与质性访谈拆成两个完全独立、互不提及的章节。",
          },
          {
            vi: "Bảng Tích hợp Song hành (Joint Display Table) đối chiếu trực tiếp kết quả thống kê với chủ đề/trích dẫn định tính tương ứng để rút ra Meta-inferences.",
            en: "A Joint Display Table aligning statistical findings side-by-side with corresponding qualitative themes/quotes to generate meta-inferences.",
            zh: "编制联合展示表（Joint Display Table），将统计结果与对应质性主题/引语同框并列映射，提炼出超越单一方法的元推论（Meta-inferences）。",
          },
          {
            vi: "Đổi toàn bộ lời phỏng vấn thành số 0 và 1 rồi bỏ hết phần phân tích ngữ nghĩa.",
            en: "Converting every interview transcript into binary 0/1 flags and discarding all narrative meaning.",
            zh: "将所有访谈文本机械转化为 0/1 虚拟变量并完全舍弃语义情境分析。",
          },
          {
            vi: "Chỉ báo cáo phần nào có p < 0.05 và giấu phần định tính nếu kết quả mâu thuẫn.",
            en: "Reporting only p < 0.05 paths and hiding qualitative interviews whenever divergence appears.",
            zh: "仅报告显著统计结果，一旦质性访谈发现分歧便将其隐瞒删除。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Joint Display là cách trình bày được JARS-Mixed khuyến nghị: đặt bằng chứng số liệu và trích dẫn định tính cạnh nhau theo từng chiều kích (kể cả khi hội tụ hay phân kỳ) để tạo ra nhận thức mới (Meta-inference).",
          en: "Joint Displays are recommended under APA JARS-Mixed, visually pairing statistical estimates with qualitative evidence (whether convergent or divergent) to synthesize meta-inferences.",
          zh: "联合展示表（Joint Display）是 APA JARS-Mixed 推崇的核心整合工具，通过同框对映定量估计与质性引语（含收敛与分歧发现）升华出高阶元推论。",
        },
      },
      {
        id: "qual-q5",
        question: {
          vi: "Sự khác biệt cốt lõi giữa Khái quát hóa Thống kê (Statistical Generalization) và Khái quát hóa Phân tích (Analytic Generalization) trong Case Study của Robert Yin (2018) là gì?",
          en: "What distinguishes Analytic Generalization (Yin, 2018) in case study research from Statistical Generalization in surveys?",
          zh: "在殷罗伯特（Yin, 2018）案例研究体系中，“分析性推广（Analytic Generalization）”与问卷调查的“统计性推广”有何本质区别？",
        },
        options: [
          {
            vi: "Case Study với 6 doanh nghiệp dùng để suy rộng tỷ lệ phần trăm chính xác cho 800.000 doanh nghiệp cả nước.",
            en: "A 6-firm case study estimates exact population percentages across 800,000 national enterprises.",
            zh: "6 家企业的案例研究旨在精确推算全国 80 万家企业的总体百分比参数。",
          },
          {
            vi: "Case Study không khái quát hóa từ mẫu lên quần thể dân số, mà khái quát hóa từ bằng chứng tình huống lên các mệnh đề/cơ chế Lý thuyết (qua nhân bản nghĩa đen và nhân bản lý thuyết).",
            en: "Case studies generalize empirical case patterns to theoretical propositions and mechanisms (via literal and theoretical replication), NOT from a sample to population frequencies.",
            zh: "案例研究并非由样本推算总体分布频率，而是通过逐字复制与理论复制逻辑，将案例经验证据抽象推广至理论命题与因果机制。",
          },
          {
            vi: "Khái quát hóa phân tích yêu cầu chọn ngẫu nhiên các tình huống bằng bảng số ngẫu nhiên.",
            en: "Analytic generalization requires selecting cases via simple random lottery.",
            zh: "分析性推广要求必须采用简单随机抽签方式抽取案例企业。",
          },
          {
            vi: "Case Study không cần bất kỳ khung lý thuyết hay giao thức thu thập dữ liệu nào.",
            en: "Case studies require neither a research protocol nor theoretical framing.",
            zh: "案例研究完全不需要事先设计研究草案或任何理论视角。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Theo Yin (2018), mỗi tình huống giống như một thí nghiệm chứ không phải một 'đơn vị mẫu khảo sát'; mục tiêu là mở rộng và kiểm chứng mệnh đề lý thuyết (Analytic Generalization).",
          en: "Yin (2018) emphasizes that cases act like multiple experiments rather than survey sampling units—generalizing to theoretical propositions rather than population proportions.",
          zh: "Yin（2018）强调每个案例犹如一项独立实验而非问卷抽样点，其推广目标是拓展与修正理论命题（分析性推广），而非估计总体统计比例。",
        },
      },
      {
        id: "qual-q6",
        question: {
          vi: "Khi theo trường phái Phân tích Chủ đề Phản tư (Reflexive Thematic Analysis) của Braun & Clarke (2019), lỗi không nhất quán hệ hình nào thường bị chính Braun & Clarke phê bình?",
          en: "In Braun and Clarke's (2019) Reflexive Thematic Analysis, which practice do the authors critique as paradigm incoherence ('mashup')?",
          zh: "在采用 Braun & Clarke（2019）反思性主题分析（Reflexive TA）时，作者严厉批评下列哪种“范式混搭”错误？",
        },
        options: [
          {
            vi: "Viết nhật ký phản tư (Reflexive journal) ghi lại góc nhìn và giả định của người nghiên cứu.",
            en: "Maintaining a reflexive analytic journal documenting researcher positionality.",
            zh: "撰写反思日志，透明记录研究者的立场、预设与诠释演进过程。",
          },
          {
            vi: "Tuyên bố làm Reflexive TA nhưng lại ép tính hệ số đồng thuận cơ học Cohen's Kappa và tuyên bố 'chủ đề tự nổi lên khách quan từ dữ liệu mà không có sự diễn giải của tác giả'.",
            en: "Claiming Reflexive TA while enforcing positivist inter-rater kappa codebooks and asserting that 'themes passively emerged from the data untouched by researcher interpretation.'",
            zh: "声称采用反思性 TA，却生搬硬套实证主义评分者一致性 Kappa，并宣称“主题是未经研究者主观诠释而从数据中自动浮现的”。",
          },
          {
            vi: "Đọc đi đọc lại toàn bộ bản gỡ băng trước khi phát triển chủ đề.",
            en: "Immersive re-reading of full transcripts prior to theme generation.",
            zh: "在提炼主题之前反复沉浸式精读全部访谈转录文本。",
          },
          {
            vi: "Đặt tên chủ đề thể hiện một ý niệm trung tâm gắn kết (Central organizing concept).",
            en: "Naming themes around a shared central organizing concept rather than bare topic buckets.",
            zh: "围绕“核心组织概念”凝练主题，而非仅使用空泛的话题标签。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Braun & Clarke (2019) khẳng định trong Reflexive TA, chủ đề được nhà nghiên cứu chủ động kiến tạo qua đối thoại với dữ liệu; nếu dùng codebook cứng + Kappa thì phải gọi đúng tên là Coding Reliability TA!",
          en: "Braun & Clarke (2019) stress that themes do not 'passively emerge'—researchers actively construct them; if your design requires fixed codebooks and inter-coder kappa, call it Coding Reliability TA rather than Reflexive TA.",
          zh: "Braun & Clarke（2019）指出反思性 TA 中的主题由研究者深度参与积极建构而非“被动自动浮现”；若研究确需固定编码簿与 Kappa 检验，应明确归类为编码信度取向 TA。",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-slr-prisma",
    joinCode: "SLRP01",
    courseId: "RM-204",
    coverTheme: "ocean-indigo",
    categoryId: "QUALITATIVE_SLR",
    academicLevel: "masters",
    credits: 2,
    estimatedHours: 90,
    semester: {
      vi: "2 Tín chỉ • 90 giờ • Miễn phí",
      en: "2 Credits • 90 Hours • Free",
      zh: "2 学分 • 90 学时 • 免费",
    },
    oerTitle: {
      vi: "Giao thức Quốc tế Chính thức: PRISMA 2020 Statement & Lưu đồ Sàng lọc 27 Mục",
      en: "Official Global Standard: PRISMA 2020 Statement, 27-Item Checklist & Flow Diagram",
      zh: "国际权威综述规范：PRISMA 2020 声明、27 项清单与标准流程图",
    },
    oerSummary: {
      vi: "Cổng thông tin chính thức của tuyên bố PRISMA 2020 (Page et al., 2021) cung cấp bảng kiểm 27 mục và mẫu lưu đồ minh bạch hóa tổng quan hệ thống.",
      en: "Official PRISMA 2020 portal (Page et al., 2021) providing the 27-item reporting checklist, PRISMA-S search extension, and flow diagram templates.",
      zh: "PRISMA 2020 官方网站（Page et al., 2021），提供 27 项系统综述核查单、PRISMA-S 检索扩展规范与标准流程图模板。",
    },
    oerUrl: "https://www.prisma-statement.org/",
    capstone: {
      title: {
        vi: "Dự án Giao thức Tổng quan Hệ thống PRISMA 2020, Chuỗi Boolean Đa CSDL & Ma trận TCCM",
        en: "PRISMA 2020 Systematic Review Protocol, Multi-DB Boolean Audit & TCCM Synthesis",
        zh: "PRISMA 2020 系统综述注册方案、多库布尔检索验证与 TCCM 未来议程矩阵",
      },
      description: {
        vi: "Xây dựng giao thức SLR hoàn chỉnh tại Research Lab: định khung PCC/TCCM, thiết kế chuỗi truy vấn Boolean trên Scopus & Web of Science đạt 100% Seed-Paper Recall, chạy sàng lọc đôi độc lập có Cohen's Kappa, xuất lưu đồ PRISMA 2020 SVG và tổng hợp chương trình nghiên cứu tương lai kèm các mệnh đề kiểm định được.",
        en: "Execute a reproducible SLR protocol in Research Lab: frame via PCC/TCCM, engineer Scopus & WoS Boolean strings achieving 100% seed-paper recall, compute dual-reviewer Cohen's kappa, export a PRISMA 2020 flow diagram, and craft a propositional Future Research Agenda.",
        zh: "在系统综述实验室完成全套可复现 SLR 方案：设定 PCC/TCCM 框架、构建通过 100% 种子文献召回验证的 Scopus/WoS 布尔检索式、计算双人筛选 Kappa、生成 PRISMA 2020 流程图并提炼可检验未来研究命题。",
      },
      deliverables: [
        {
          vi: "Chuỗi Truy vấn Boolean Chính xác (Scopus & WoS) + Kiểm định 100% Seed Recall",
          en: "Exact Scopus & WoS Boolean Search Strings + 100% Gold-Standard Seed Recall Audit",
          zh: "Scopus 与 WoS 精确布尔检索式及 100% 奠基种子文献召回验证表",
        },
        {
          vi: "Tiêu chí Đưa vào/Loại ra (Inclusion/Exclusion) + Lưu đồ PRISMA 2020 & Kiểm tra Retraction",
          en: "Inclusion/Exclusion Criteria Table, PRISMA 2020 Flow SVG & Retracted-Paper Audit",
          zh: "纳排标准对照表、PRISMA 2020 标准流程图及撤稿文献排查记录",
        },
        {
          vi: "Ma trận Tổng hợp TCCM / ADO + Chương trình Nghiên cứu Tương lai (Propositions P1..Pn)",
          en: "TCCM / ADO Synthesis Matrix + Testable Future Research Propositions (P1..Pn)",
          zh: "TCCM / ADO 结构化文献合成矩阵与可证伪未来研究命题清单（P1..Pn）",
        },
      ],
    },
    portals: [
      {
        name: { vi: "PRISMA 2020 Official Portal", en: "PRISMA 2020 Official Portal", zh: "PRISMA 2020 官方网站" },
        url: "https://www.prisma-statement.org/",
        category: { vi: "Chuẩn SLR", en: "SLR Standard", zh: "综述规范" },
      },
      {
        name: { vi: "OSF Review Protocol Registry", en: "OSF Review Protocol Registry", zh: "OSF 综述预注册库" },
        url: "https://osf.io/",
        category: { vi: "Đăng ký Giao thức", en: "Protocol Registry", zh: "方案注册" },
      },
      {
        name: { vi: "EQUATOR Reporting Guidelines", en: "EQUATOR Reporting Guidelines", zh: "EQUATOR 综述报告规范" },
        url: "https://www.equator-network.org/",
        category: { vi: "Bảng kiểm", en: "Checklists", zh: "核查清单" },
      },
    ],
    relatedLabs: [
      {
        href: "/research-lab",
        label: {
          vi: "Research Lab — Trạm Tổng quan Hệ thống 6 Bước",
          en: "6-Station Systematic Review Research Lab",
          zh: "六站式系统文献综述实验室",
        },
      },
      {
        href: "/research-lab/boolean",
        label: {
          vi: "Trình Dịch Chuỗi Boolean 6 Cơ sở Dữ liệu",
          en: "6-Database Boolean Query Translator",
          zh: "六大数据库布尔检索式转换器",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/meta-analysis",
        label: {
          vi: "Trạm Chuyên sâu Phân tích Gộp (Meta-Analysis)",
          en: "Meta-Analysis Method Studio",
          zh: "元分析方法专项指南",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ Kiểm định Seed-Paper Recall (PRESS 2015): Trước khi chốt chuỗi Boolean về 'Greenwashing trong báo cáo ESG', nhóm lập danh sách 8 bài báo kinh điển bắt buộc phải có. Lần chạy thử đầu tiên chỉ dùng `\"greenwashing\" AND \"ESG\"` chỉ thu được 5/8 bài Seed (bỏ sót 3 bài dùng thuật ngữ `\"symbolic environmental disclosure\"` và `\"selective sustainability reporting\"`). Sau khi bổ sung cụm từ đồng nghĩa và toán tử `W/3`, độ gọi lại đạt 8/8 (100%)!",
        en: "Seed-Paper Recall Audit: Before freezing a Scopus search on ESG greenwashing, authors list 8 canonical benchmark papers. An initial query `\"greenwashing\" AND \"ESG\"` retrieves only 5/8 seeds—missing 3 classics using `\"symbolic environmental disclosure\"` and `\"selective sustainability reporting\"`. Expanding proximity synonyms raises seed recall to 8/8 (100%)!",
        zh: "种子文献召回验证实例：在锁定“ESG 漂绿”检索式前，预先选定 8 篇领域公认奠基文献。首轮仅搜 `\"greenwashing\" AND \"ESG\"` 仅召回 5/8 篇（漏掉 3 篇使用 `\"symbolic environmental disclosure\"` 等近义术语的经典论文）；补充邻近算符与同义词簇后实现 8/8（100%）完美召回！",
      },
      {
        vi: "Ví dụ Lưu đồ PRISMA 2020 Chuẩn: Truy xuất ban đầu 1.240 bản ghi (Scopus = 710, WoS = 530) -> Khử 390 bản trùng lặp -> Sàng lọc Tiêu đề/Tóm tắt trên 850 bài bởi 2 người độc lập (Cohen's $\\kappa = 0.82$), loại 712 bài -> Đọc toàn văn 138 bài, loại 74 bài (ghi rõ từng lý do: 31 bài không đo biến kết quả tài chính, 24 bài là bài bình luận không có dữ liệu sơ cấp, 17 bài trùng mẫu, 2 bài đã bị Retracted) + Bổ sung 8 bài từ Snowballing -> Tập tổng hợp cuối cùng $N = 72$ bài!",
        en: "Worked PRISMA 2020 Accounting: Initial retrieval = 1,240 records (Scopus 710, WoS 530) -> 390 duplicates removed -> 850 titles/abstracts dual-screened (Cohen's kappa = 0.82), excluding 712 -> 138 full texts assessed, excluding 74 with exact itemized reasons (31 lacked focal outcome, 24 non-empirical editorials, 17 overlapping datasets, 2 retracted articles) + 8 added via citation snowballing -> Final corpus N = 72 studies!",
        zh: "PRISMA 2020 精确台账实例：初检获 1,240 条记录（Scopus 710，WoS 530）-> 去重剔除 390 条 -> 双人独立初筛 850 篇题录摘要（$\\kappa = 0.82$），排除 712 篇 -> 全文精读评估 138 篇，分类记录排除 74 篇的具体原因（31 篇未测核心结果变量、24 篇非实证评论、17 篇重复样本、2 篇已撤稿文献），并通过滚雪球增补 8 篇 -> 最终纳入 $N = 72$ 篇！",
      },
      {
        vi: "Ví dụ Nâng cấp từ Mô tả sang Khung TCCM + Mệnh đề: Thay vì chỉ viết '78% nghiên cứu dùng khảo sát cắt ngang tại Mỹ và Trung Quốc', ma trận TCCM chỉ ra: Về Lý thuyết (T), 70% lệ thuộc TAM/TPB đơn lẻ mà bỏ qua xung đột vai trò tổ chức; về Phương pháp (M), thiếu vắng thiết kế thực nghiệm thực địa -> Từ đó đề xuất Mệnh đề P1 & P2 cụ thể tích hợp Lý thuyết Bảo toàn Nguồn lực (COR) kèm gợi ý thiết kế nhật ký đa cấp (Experience Sampling Method)!",
        en: "TCCM Agenda Upgrade: Rather than stopping at '78% of papers used cross-sectional surveys,' a TCCM matrix diagnoses over-reliance on individual TAM models (Theory) and single-wave self-reports (Methodology), advancing testable Propositions P1-P3 grounded in Conservation of Resources theory paired with multilevel Experience Sampling (ESM) designs!",
        zh: "TCCM 议程升华实例：不止步于“78% 既有研究采用截面问卷”的表层统计，而是运用 TCCM 揭示理论端过度集中于单一 TAM 模型、方法端匮乏纵向因果证据，进而提出基于资源保存理论（COR）的可证伪命题 P1–P3，并配套经验取样法（ESM）多层追踪识别方案！",
      },
      {
        vi: "Ví dụ Đọc Kết quả Meta-Analysis: Gộp 42 nghiên cứu ($K = 42, N = 18.450$) bằng Random-Effects REML cho hệ số tương quan trung bình đã hiệu chỉnh suy giảm đo lường $\\bar{\\rho} = 0.28$ (95% CI $[0.23; 0.33]$), nhưng $I^2 = 84\\%$ và Khoảng dự báo 95% Prediction Interval trải rộng từ $[-0.04; +0.60]$! Điều này có nghĩa hiệu ứng trung bình dương nhưng ở một số bối cảnh hiệu ứng có thể bằng 0; chạy tiếp Meta-Regression phát hiện biến điều tiết 'Chủ nghĩa tập thể văn hóa' giải thích được 41% phương sai giữa các nghiên cứu ($R^2_{meta} = 41\\%$)!",
        en: "Meta-Analysis Interpretation Case: Pooling K = 42 studies (N = 18,450) via REML yields mean corrected correlation rho = 0.28 (95% CI [0.23, 0.33]), with I² = 84% and a 95% Prediction Interval of [-0.04, +0.60]. Rather than ignoring heterogeneity, meta-regression shows Cultural Collectivism accounts for 41% of between-study variance!",
        zh: "元分析结果深度解读：采用 REML 随机效应合并 42 项研究（$N = 18,450$）得平均校正相关系数 $\\bar{\\rho} = 0.28$（95% CI $[0.23, 0.33]$），异质性 $I^2 = 84\\%$，95% 预测区间横跨 $[-0.04, +0.60]$。进一步运行元回归发现“文化集体主义”调节变量成功解释了 41% 的研究间异质性方差！",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Giao thức SLR Chuẩn PRISMA 2020, Kiểm toán Boolean & Chương trình Nghiên cứu TCCM",
        en: "Capstone Assignment: PRISMA 2020 Review Protocol, Boolean Audit & TCCM Research Agenda",
        zh: "综合实训作业：PRISMA 2020 系统综述方案、检索审计与 TCCM 未来研究议程",
      },
      summary: {
        vi: "Thực hành tại Research Lab để thiết lập giao thức SLR tái lập 100% kèm lưu đồ PRISMA 2020 và bảng mệnh đề tương lai.",
        en: "Use Research Lab to engineer a 100% reproducible SLR protocol with PRISMA 2020 accounting and propositional TCCM synthesis.",
        zh: "借助系统综述实验室构建 100% 可复现的 SLR 方案，含 PRISMA 2020 流程核算与 TCCM 命题矩阵。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Bài tập Tổng quan Hệ thống (RM-204 / SLRP01)\n\nThực hành trực tiếp trên [Research Lab 6 Trạm](/research-lab) và nộp báo cáo giao thức gồm:\n\n1. **Định vị Loại hình Tổng quan & Câu hỏi Nghiên cứu:** Giải thích vì sao chọn Framework-based SLR, Hybrid Bibliometric-SLR hay Meta-Analysis; phát biểu 2–3 RQ rõ ràng.\n2. **Chuỗi Truy vấn Boolean & Seed Recall:** Xuất cú pháp chính xác cho Scopus và Web of Science từ [Trạm Boolean](/research-lab/boolean) và kiểm chứng gọi ra 100% danh sách tối thiểu 5 bài Seed kinh điển.\n3. **Bảng Tiêu chí Sàng lọc & Lưu đồ PRISMA 2020:** Lập bảng tiêu chí Đưa vào / Loại ra (Inclusion / Exclusion), quy trình tính Cohen's $\\kappa$ và xuất lưu đồ PRISMA 2020 đầy đủ lý do loại ở bước đọc toàn văn.\n4. **Ma trận Tổng hợp TCCM / ADO & Future Propositions:** Tổng hợp mẫu tối thiểu 15–20 bài cốt lõi theo khung TCCM hoặc ADO và đề xuất ít nhất 4 Mệnh đề tương lai ($P_1..P_4$) kiểm định được.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1)\n> Nghiêm cấm nhờ ChatGPT/LLM tự bịa danh sách bài báo đưa vào SLR; mọi bài báo trong bảng trích xuất dữ liệu phải tồn tại thật trên Scopus/WoS/Crossref và đã kiểm tra không bị Retracted.",
        en: "## Systematic Literature Review Capstone (RM-204 / SLRP01)\n\nUse the [6-Station Research Lab](/research-lab) to produce a publication-ready SLR Protocol & Pilot Synthesis:\n\n1. **Review Genre & RQs:** Justify Framework SLR, Hybrid Bibliometric-SLR, or Meta-Analysis and state 2-3 sharp review RQs.\n2. **Boolean Engineering & Seed Recall:** Export exact Scopus and WoS syntax from the [Boolean Translator](/research-lab/boolean) and demonstrate 100% recall against >= 5 canonical seed articles.\n3. **Screening Criteria & PRISMA 2020 Flow:** Present explicit Inclusion/Exclusion rules, dual-screening Cohen's kappa workflow, retraction audit, and an itemized PRISMA 2020 flow diagram.\n4. **TCCM/ADO Matrix & Propositional Agenda:** Synthesize a pilot corpus of 15-20 studies via TCCM or ADO and formulate >= 4 falsifiable Future Research Propositions ($P_1..P_4$).\n\n> [!WARNING] Academic Integrity Policy (Level AI-1)\n> Never use LLMs to hallucinate study lists; every included article in your extraction matrix must have a real DOI verified against retraction databases.",
        zh: "## 系统文献综述综合实训要求 (RM-204 / SLRP01)\n\n依托[六站式系统综述实验室](/research-lab)提交一份可直接转化为论文的 SLR 方案与预综述报告：\n\n1. **综述体裁定位与研究问题：** 论证选用框架型 SLR、计量—内容混合综述或元分析的依据，凝练 2–3 个清晰综述问题。\n2. **布尔检索式与种子召回验证：** 使用[布尔检索转换器](/research-lab/boolean)导出 Scopus 与 WoS 精确语法，并验证对至少 5 篇领域经典种子文献达到 100% 召回。\n3. **纳排标准与 PRISMA 2020 流程图：** 制定明确的纳入/排除对照表、双人独立筛选 Kappa 流程、撤稿核查步骤及分类标注全文排除理由的 PRISMA 2020 流程图。\n4. **TCCM/ADO 合成矩阵与未来命题：** 对 15–20 篇核心样本文献开展 TCCM 或 ADO 结构化合成，并提出至少 4 条可证伪未来研究命题（$P_1..P_4$）。\n\n> [!WARNING] 学术诚信政策（AI-1 级）\n> 严禁使用大模型编造综述纳入文献清单；数据提取表中的每篇论文均须具备真实可查的 DOI 并通过撤稿排查。",
      },
      submissionHint: {
        vi: "Dán link giao thức SLR + lưu đồ PRISMA + bảng trích xuất (OSF / Google Docs / GitHub) và ghi điểm tự chấm.",
        en: "Paste your SLR protocol, PRISMA flow, and extraction sheet link (OSF / Google Docs / GitHub) with self-score.",
        zh: "粘贴 SLR 方案、PRISMA 流程图与文献提取表链接（OSF / Google Docs / GitHub）并录入自评分。",
      },
      rubric: [
        {
          criterion: { vi: "Chuỗi Boolean & Seed Recall", en: "Boolean Syntax & Seed Recall", zh: "检索式精确度与种子召回" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Cú pháp Scopus/WoS tái lập 100%, bao phủ đầy đủ từ đồng nghĩa và đạt 100% Seed-Paper Recall.",
            en: "100% reproducible database syntax covering synonyms/proximity operators with verified 100% seed recall.",
            zh: "数据库检索语法完全可复现，同义词簇完备并通过 100% 种子文献召回测试。",
          },
        },
        {
          criterion: { vi: "Minh bạch Sàng lọc PRISMA 2020", en: "PRISMA 2020 & Screening Rigor", zh: "PRISMA 2020 与筛选透明度" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Tiêu chí Inclusion/Exclusion khách quan, có kiểm định Kappa, Snowballing, quét bài Retracted và đếm đúng từng lý do loại.",
            en: "Objective inclusion/exclusion rules, dual-reviewer kappa, snowballing, retraction check, and itemized full-text exclusions.",
            zh: "纳排标准客观清晰，涵盖双人 Kappa、滚雪球追踪、撤稿排查及精确的全文排除原因统计。",
          },
        },
        {
          criterion: { vi: "Chiều sâu Tổng hợp TCCM / ADO", en: "Critical TCCM / ADO Synthesis", zh: "TCCM / ADO 批判性整合深度" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Phê phán sâu nền tảng lý thuyết và phương pháp của các bài trước thay vì chỉ liệt kê mô tả ai đăng nhiều bài.",
            en: "Critically synthesizes theoretical tensions and methodological blind spots rather than listing descriptive publication counts.",
            zh: "深度剖析既有文献的理论张力与方法局限，绝非简单罗列发文量排名。",
          },
        },
        {
          criterion: { vi: "Chương trình Tương lai Có Mệnh đề", en: "Actionable Future Propositions", zh: "可检验的未来研究命题议程" },
          weightPercent: 25,
          maxPoints: 2.5,
          description: {
            vi: "Đề xuất các mệnh đề P1..Pn và thiết kế nghiên cứu cụ thể giúp học giả đi sau bắt tay kiểm định được ngay.",
            en: "Delivers concrete, falsifiable propositions mapped to specific theories and empirical identification designs.",
            zh: "提出与具体理论视角及识别设计一一对应的可证伪命题，可供后续学者直接实证检验。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "slrp-q3",
        question: {
          vi: "Trong bước kiểm định chuỗi truy vấn Boolean theo chuẩn PRESS 2015 cho bài báo SLR, 'Kiểm định độ gọi lại bài báo hạt giống (Seed-Paper Recall Test)' có nghĩa là gì?",
          en: "Under PRESS 2015 search validation guidelines for an SLR, what is the 'Gold-Standard Seed-Paper Recall Test'?",
          zh: "在遵循 PRESS 2015 检索审计规范开展系统综述时，“黄金标准种子文献召回测试（Seed-Paper Recall Test）”是指什么？",
        },
        options: [
          {
            vi: "Chỉ đọc đúng 5 bài báo đầu tiên hiện ra trên Google Scholar rồi dừng tìm kiếm.",
            en: "Reading only the top 5 hits on Google Scholar and stopping the literature search.",
            zh: "仅阅读 Google Scholar 排名前 5 的论文便直接结束文献检索。",
          },
          {
            vi: "Lập trước danh sách 5–10 bài báo kinh điển chắc chắn thuộc phạm vi đề tài và kiểm tra xem chuỗi Boolean trên Scopus/WoS có truy xuất ra đủ 100% các bài đó hay không trước khi chốt tìm kiếm.",
            en: "Compiling 5-10 known canonical articles in advance and verifying that your candidate Scopus/WoS Boolean query retrieves 100% of them before freezing the search.",
            zh: "事先列出 5–10 篇公认必选的领域经典文献，在正式冻结检索式前检验候选布尔检索式能否在数据库中 100% 检出这些文献。",
          },
          {
            vi: "Xóa bỏ toàn bộ các bài báo có trên 100 lượt trích dẫn để chỉ giữ bài mới.",
            en: "Deleting all articles with more than 100 citations so only recent papers remain.",
            zh: "删去所有被引超过 100 次的高被引论文，仅保留最新发表的文章。",
          },
          {
            vi: "Tự thêm tay các bài báo của nhóm tác giả vào danh mục dù không khớp tiêu chí.",
            en: "Manually inserting the authors' own unrelated papers regardless of inclusion criteria.",
            zh: "无视纳入标准，强行手动塞入作者本人毫不相关的旧论文。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Nếu chuỗi Boolean không gọi ra nổi những bài báo nền tảng nổi tiếng nhất của chủ đề, chắc chắn từ khóa đồng nghĩa đang bị thiếu hụt nghiêm trọng.",
          en: "If a candidate search string fails to capture known foundational papers in the domain, critical synonym variants are missing and must be added before locking the search.",
          zh: "若候选布尔检索式连领域内最著名的奠基文献都无法检出，说明同义词簇存在严重遗漏，必须在冻结检索前修正完善。",
        },
      },
      {
        id: "slrp-q4",
        question: {
          vi: "Vì sao các tạp chí Q1 lĩnh vực Quản trị & Kinh doanh hiện nay thường Desk-Reject các bài Trắc lượng thư mục (Bibliometrics) thuần mô tả?",
          en: "Why do leading Q1 business and management journals routinely desk-reject purely descriptive Bibliometric manuscripts?",
          zh: "为什么当前经管领域主流 Q1 期刊普遍直接拒稿（Desk-Reject）纯描述性的文献计量（Bibliometrics）稿件？",
        },
        options: [
          {
            vi: "Vì các tạp chí Q1 cấm sử dụng dữ liệu từ Scopus và Web of Science.",
            en: "Because Q1 journals ban bibliographic data from Scopus and Web of Science.",
            zh: "因为 Q1 期刊明令禁止使用 Scopus 与 Web of Science 数据库。",
          },
          {
            vi: "Vì việc chỉ xuất bảng 'quốc gia nào, trường nào đăng nhiều bài nhất' và chụp hình mạng lưới VOSviewer mà không tổng hợp phê phán nội dung lý thuyết (như TCCM/ADO) không tạo ra đóng góp tri thức mới.",
            en: "Because merely listing top-publishing countries/institutions and pasting software-generated VOSviewer maps without deep thematic/theoretical synthesis (e.g., TCCM/ADO) offers zero conceptual contribution.",
            zh: "因为仅罗列高产国家/机构排名并粘贴软件自动生成的知识图谱，却缺乏对集群内部理论机制与方法缺陷的深度批判合成（如 TCCM/ADO），无法贡献任何实质学理增量。",
          },
          {
            vi: "Vì bài tổng quan tài liệu không bao giờ được trích dẫn.",
            en: "Because review articles never receive citations.",
            zh: "因为文献综述类文章从来不会获得任何学术引用。",
          },
          {
            vi: "Vì PRISMA 2020 cấm vẽ sơ đồ.",
            en: "Because PRISMA 2020 forbids all figures and charts.",
            zh: "因为 PRISMA 2020 禁止在论文中出现任何图表。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Theo Mukherjee et al. (2022) và Paul & Criado (2020), công cụ Bibliometrics chỉ là phương tiện lập bản đồ; để đạt chuẩn Q1 bắt buộc phải đọc sâu nội dung từng cụm chủ đề và đề xuất chương trình nghiên cứu lý thuyết mới.",
          en: "Per Mukherjee et al. (2022), bibliometric mapping must be paired with deep intellectual content synthesis and theoretical agenda building rather than superficial performance counting.",
          zh: "正如 Mukherjee 等（2022）所强调，文献计量图谱只是辅助测绘手段，冲击顶刊必须深入研读各知识集群的理论内核并构建前瞻性理论命题。",
        },
      },
      {
        id: "slrp-q5",
        question: {
          vi: "Trong lưu đồ PRISMA 2020 (Page et al., 2021), yêu cầu bắt buộc ở bước 'Đánh giá toàn văn (Full-text reports assessed for eligibility)' khác gì so với bước sàng lọc tiêu đề/tóm tắt?",
          en: "In a PRISMA 2020 flow diagram (Page et al., 2021), what specific disclosure is mandatory at the 'Full-text reports assessed for eligibility' stage?",
          zh: "在 PRISMA 2020 标准流程图（Page et al., 2021）中，“全文资格评估”阶段相比初筛摘要阶段有什么强制披露要求？",
        },
        options: [
          {
            vi: "Không cần ghi số lượng bài bị loại ở bước toàn văn.",
            en: "Authors need not report how many full-text articles were excluded.",
            zh: "全文评估阶段无需报告被剔除文献的数量。",
          },
          {
            vi: "Phải thống kê chính xác số lượng bài bị loại tương ứng với TỪNG lý do loại trừ cụ thể (ví dụ: sai thiết kế = 24, thiếu biến kết quả = 18, trùng mẫu = 7).",
            en: "Authors must report the exact count of excluded full-text reports broken down by each specific exclusion reason (e.g., wrong outcome = 18, non-empirical = 24, duplicate sample = 7).",
            zh: "必须按每一项具体排除理由分类报告精确的全文剔除篇数（如：缺乏核心结果变量 18 篇、非实证评论 24 篇、样本重叠 7 篇）。",
          },
          {
            vi: "Phải chép toàn văn PDF của mọi bài bị loại vào chính văn bài báo.",
            en: "Authors must paste the full PDF text of every excluded study into the main manuscript.",
            zh: "必须把所有被剔除论文的全文一字不漏粘贴进正文。",
          },
          {
            vi: "Chỉ được phép loại đúng 10% số bài đọc toàn văn.",
            en: "Authors are permitted to exclude no more than 10% of assessed full texts.",
            zh: "全文阶段最多只允许剔除 10% 的候选文章。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "PRISMA 2020 Mục 16b yêu cầu minh bạch hóa tuyệt đối bước đọc toàn văn bằng cách đếm rõ số bài bị loại theo từng tiêu chí, kèm danh mục hoặc phụ lục giải trình.",
          en: "PRISMA 2020 Item 16b requires itemized exclusion counts by specific reason at full-text review so readers can audit screening objectivity.",
          zh: "PRISMA 2020 第 16b 条明确规定全文筛选阶段必须按具体排除标准逐项列出剔除篇数，以确保纳排过程高度透明可核查。",
        },
      },
      {
        id: "slrp-q6",
        question: {
          vi: "Khi một nghiên cứu sơ cấp trong Meta-Analysis báo cáo 5 hệ số tương quan khác nhau đều tính trên CÙNG một mẫu khảo sát N = 300 người, xử lý nào sau đây là ĐÚNG chuẩn?",
          en: "When a single primary study in a Meta-Analysis reports 5 effect sizes computed on the SAME N = 300 sample, how should effect-size dependency be handled?",
          zh: "在元分析中，若同一篇原始研究基于同一个 N = 300 样本报告了 5 个相关系数效应量，下列哪种处理符合方法学规范？",
        },
        options: [
          {
            vi: "Coi 5 hệ số đó như 5 nghiên cứu hoàn toàn độc lập (làm cỡ mẫu ảo tăng lên N = 1.500).",
            en: "Treat all 5 correlations as independent studies (inflating virtual N to 1,500).",
            zh: "将这 5 个效应量直接当作 5 项彼此独立的样本输入（虚拟放大样本量至 1,500）。",
          },
          {
            vi: "Chỉ chọn lấy duy nhất 1 hệ số có giá trị lớn nhất để hiệu ứng gộp thật ấn tượng.",
            en: "Cherry-pick only the single largest correlation so the pooled effect looks stronger.",
            zh: "只挑选其中数值最大的那 1 个相关系数纳入，以便让合并效应更显著。",
          },
          {
            vi: "Sử dụng Ước lượng Phương sai Bền vững (Robust Variance Estimation — RVE), Meta-Analysis đa cấp (3-level) hoặc gộp tổ hợp có xét ma trận hiệp phương sai trong nghiên cứu.",
            en: "Apply Robust Variance Estimation (RVE), three-level multilevel meta-analysis, or within-study composite aggregation accounting for covariance.",
            zh: "采用稳健方差估计（RVE）、三层多水平元分析模型，或考虑研究内协方差结构的合成公式妥善处理依赖性。",
          },
          {
            vi: "Loại bỏ luôn mọi bài báo nào báo cáo nhiều hơn 1 bảng kết quả.",
            en: "Exclude every study that reports more than one statistical table.",
            zh: "直接剔除所有报告了超过一张统计表格的原始文献。",
          },
        ],
        correctIndex: 2,
        explanation: {
          vi: "Coi nhiều hiệu ứng trên cùng một mẫu là độc lập sẽ làm sai số chuẩn bị thu hẹp giả tạo và thổi phồng sai lầm Loại I; RVE (Hedges, Tipton & Johnson, 2010) hoặc mô hình 3 cấp là chuẩn xử lý hiện đại.",
          en: "Treating dependent effects from the same sample as independent artificially shrinks standard errors and inflates Type I error; RVE or 3-level meta-analysis properly accounts for within-study clustering.",
          zh: "忽视同源样本依赖性会人为压低标准误并制造假阳性；采用稳健方差估计（RVE）或三层元分析模型是处理效应量嵌套依赖的现代标准方法。",
        },
      },
    ],
  },
  {
    legacyCourseId: "course-q1-publishing-rr",
    joinCode: "PUBQ01",
    courseId: "RM-401",
    coverTheme: "rose-coral",
    categoryId: "Q1_PUBLISHING",
    academicLevel: "q1-scholar",
    credits: 2,
    estimatedHours: 90,
    semester: {
      vi: "2 Tín chỉ • 90 giờ • Miễn phí",
      en: "2 Credits • 90 Hours • Free",
      zh: "2 学分 • 90 学时 • 免费",
    },
    oerTitle: {
      vi: "Cẩm nang Chuẩn Xuất bản Quốc tế: APA Style JARS, CRediT & Open Science",
      en: "International Publishing Standards: APA JARS, CRediT Taxonomy & Open Science",
      zh: "国际学术出版准则：APA JARS、CRediT 贡献分类与开放科学规范",
    },
    oerSummary: {
      vi: "Chuẩn mực cấu trúc bài báo IMRaD, bảng biểu APA 7, vai trò đóng góp tác giả CRediT và minh bạch hóa dữ liệu/AI.",
      en: "Authoritative guidelines on IMRaD manuscript structure, APA 7 statistical tables, CRediT authorship disclosure, and transparent data/AI reporting.",
      zh: "涵盖 IMRaD 论文架构、APA 7 统计三线表、CRediT 作者贡献声明以及数据与生成式 AI 合规披露的国际出版规范。",
    },
    oerUrl: "https://apastyle.apa.org/",
    capstone: {
      title: {
        vi: "Dự án Gói Hồ sơ Nộp Tạp chí Q1: Mở bài 4 Nhịp, Khai báo AI/CRediT & Ma trận Giải trình Phản biện (R&R)",
        en: "Q1 Submission & Revision Dossier: 4-Move Introduction, AI/CRediT Disclosure & Rebuttal Matrix",
        zh: "Q1 顶刊投稿与返修全套档案：四步法引言、AI/CRediT 合规声明与审稿回复矩阵",
      },
      description: {
        vi: "Biên tập lại phần Abstract + Mở bài 3 trang theo công thức Hook – Tension – Theoretical Gap – Contribution chống Desk-Reject, tự kiểm toán bản thảo bằng Rubric 12 tiêu chí, lập tuyên bố CRediT + AI Disclosure chuẩn Elsevier/APA và soạn thư trả lời phản biện (Response to Reviewers Matrix) cho 3 ý kiến Major Revision hóc búa.",
        en: "Polish a 200-word structured Abstract and 3-page Hook-Tension-Gap-Contribution Introduction, audit your manuscript on the 12-item Desk-Reject Rubric, generate CRediT + AI Governance disclosures, and draft a point-by-point Rebuttal Matrix addressing three tough Major Revision critiques.",
        zh: "按“切入—理论张力—文献空白—核心贡献”四步法打磨结构化摘要与 3 页引言，完成 12 项防直接拒稿自查，生成 CRediT 与 AI 合规披露声明，并针对 3 条高难度大修意见撰写点对点回复矩阵。",
      },
      deliverables: [
        {
          vi: "Abstract 200 từ + Mở bài 4 Đoạn (Hook – Tension – Gap – 3 Contributions) + Cover Letter",
          en: "200-Word Abstract, 4-Paragraph Introduction & Editor-Focused Cover Letter",
          zh: "200 字高密度摘要、四步法引言与面向主编的投稿附信（Cover Letter）",
        },
        {
          vi: "Bản Kiểm toán Chống Desk-Reject 12 Mục + Khai báo CRediT, Data Availability & AI Disclosure",
          en: "12-Item Pre-Submission Audit + CRediT, Data Availability & Responsible AI Statements",
          zh: "12 项投稿前自查表及 CRediT、数据可用性与负责任 AI 披露声明",
        },
        {
          vi: "Ma trận Trả lời Phản biện (Point-by-Point R&R Matrix) kèm trích đoạn đã sửa bôi màu",
          en: "Point-by-Point Response-to-Reviewers Matrix with Verbatim Tracked Revisions",
          zh: "点对点审稿意见回复矩阵（附修订位置与高亮修改原文）",
        },
      ],
    },
    portals: [
      {
        name: { vi: "APA Style 7th & JARS", en: "APA Style 7th & JARS", zh: "APA 7th 与 JARS 出版准则" },
        url: "https://apastyle.apa.org/",
        category: { vi: "Chuẩn xuất bản", en: "Publishing Standard", zh: "出版标准" },
      },
      {
        name: { vi: "OSF Replication & Code Archive", en: "OSF Replication & Code Archive", zh: "OSF 复现代码与数据归档" },
        url: "https://osf.io/",
        category: { vi: "Gói tái lập", en: "Replication Archive", zh: "复现归档" },
      },
    ],
    relatedLabs: [
      {
        href: "/hoc-vien/giai-phau-q1",
        label: {
          vi: "Bàn Giải phẫu X-Ray Bài báo Q1",
          en: "X-Ray Q1 Paper Anatomy Workbench",
          zh: "Q1 顶刊论文 X-Ray 解剖工作台",
        },
      },
      {
        href: "/ai-nghien-cuu/khai-bao",
        label: {
          vi: "Trình Tạo Khai báo AI & CRediT Chuẩn Quốc tế",
          en: "AI Disclosure & CRediT Statement Builder",
          zh: "AI 合规披露与 CRediT 声明生成器",
        },
      },
      {
        href: "/tap-chi",
        label: {
          vi: "Tra cứu & Kiểm tra Tạp chí Scopus / HĐGSNN",
          en: "Scopus & Journal Verification Explorer",
          zh: "Scopus 与学术期刊核验检索库",
        },
      },
    ],
    workedExamples: [
      {
        vi: "Ví dụ Chẩn đoán Mở bài Bị Desk-Reject vs Mở bài Đạt Q1: Bản thảo bị loại dành tới 4 trang đầu kể lể chung chung 'Thương mại điện tử phát triển rất nhanh trên thế giới...' rồi đến cuối trang 5 mới nói 'Bài báo này khảo sát 250 sinh viên'. Ngược lại, Mở bài chuẩn Q1 đi thẳng trong 4 nhịp trên 2,5 trang: Đoạn 1 (Hook + tầm quan trọng học thuật) -> Đoạn 2 (Những gì tài liệu đã biết + Mâu thuẫn lý thuyết chưa giải được) -> Đoạn 3 (Cách nghiên cứu này giải quyết mâu thuẫn bằng cơ chế & dữ liệu nào) -> Đoạn 4 (3 đóng góp lý thuyết cụ thể mở rộng tài liệu của Tác giả A, B, C trong chính tạp chí đích!).",
        en: "Introduction Rescue Case: A desk-rejected draft spends 4 pages reciting generic e-commerce industry statistics before announcing a 250-student convenience survey on page 5. A Q1 introduction executes 4 crisp moves in 2.5 pages: (1) Phenomenon & scholarly stakes, (2) Incumbent literature & unresolved theoretical tension, (3) Present study's mechanism and empirical design, and (4) Three explicit theoretical contributions conversing directly with recent articles in the target journal!",
        zh: "引言拯救实例：被主编直接拒稿的初稿往往耗费前 4 页堆砌电商行业宏观统计常识，直至第 5 页末才提及调查了 250 名学生；而顶刊引言在 2.5 页内干净利落完成四步：（1）核心现象与学术紧迫性；（2）既有文献脉络与未解理论张力；（3）本研究的理论透镜与识别设计；（4）直接对话目标期刊近期文献的三项原创理论贡献！",
      },
      {
        vi: "Ví dụ Nhất quán Thống kê (Statcheck Audit): Trong bảng hồi quy ghi $t(198) = 2.15$, nhưng trong đoạn văn tác giả gõ nhầm $p = 0.002$ (thực tế $t = 2.15$ hai phía với $df = 198$ có $p = 0.0328$!). Các tạp chí tâm lý, marketing và quản trị hàng đầu chạy phần mềm tự động `statcheck` ngay khi nộp bài: sai lệch giữa $t/F/\\chi^2$, bậc tự do và $p$-value lập tức bị gắn cờ nghi vấn độ tin cậy số liệu!",
        en: "Statcheck Consistency Case: A regression table lists $t(198) = 2.15$, yet the text claims $p = 0.002$ (whereas two-tailed $t = 2.15$ with $df = 198$ yields exact $p = 0.0328$!). Leading journals run automated `statcheck` scans on submission—mismatches between test statistics, degrees of freedom, and p-values immediately trigger data-integrity scrutiny!",
        zh: "统计自洽性（Statcheck）核查实例：某回归表报告 $t(198) = 2.15$，正文却误写为 $p = 0.002$（实际上双侧 $t = 2.15, df = 198$ 对应的精确 $p$ 值为 $0.0328$！）。众多顶刊在收稿初审时自动运行 `statcheck` 扫描，检验统计量、自由度与 $p$ 值一旦自相矛盾，将立即引发数据可信度质疑！",
      },
      {
        vi: "Ví dụ Thư Trả lời Phản biện (R&R Diplomacy): Khi Reviewer 2 phê bình gay gắt 'Biến X của các bạn hoàn toàn có thể bị đảo ngược nhân quả bởi Y!', phản ứng tự sát là cãi tay đôi 'Reviewer hiểu sai bài chúng tôi rồi, ai cũng dùng OLS như vậy'. Chiến thuật R&R thắng lợi gồm 3 bước: (1) Trân trọng cảm ơn và thừa nhận mối lo ngại nhân quả đồng thời là hoàn toàn xác đáng; (2) Thực hiện ngay kiểm định bổ sung (chạy thêm mô hình trễ / biến công cụ / Gaussian Copula ở Mục 4.5 mới, Bảng 6); (3) Trích nguyên văn đoạn văn và bảng biểu mới ngay trong khung trả lời kèm số trang/dòng để Reviewer không phải lật tìm!",
        en: "Winning R&R Diplomacy Case: When Reviewer 2 critiques 'Your X -> Y link could easily reflect reverse causality!', arguing defensively ('The reviewer misunderstood our paper; everyone uses OLS') invites rejection. The winning 3-part response: (1) Validate the concern courteously, (2) Run new empirical robustness checks (e.g., lagged panel / 2SLS / Gaussian Copula in new Section 4.5, Table 6), and (3) Paste the exact revised excerpt and table directly inside the response letter with page/line numbers so the reviewer sees the fix effortlessly!",
        zh: "高胜率审稿回复（R&R）实例：当审稿人尖锐质疑“X 对 Y 的关系完全可能源于反向因果！”时，情绪化辩解（“审稿人误读了本文，前人都用截面 OLS”）无异于学术自杀。制胜三步法：（1）诚恳致谢并认同反向因果担忧的合理性；（2）扎实补充新实证检验（如在新增第 4.5 节表 6 补充时滞回归 / 工具变量 / 高斯 Copula）；（3）在回复信内直接贴出高亮修改原文与新表并标明页码行号，最大化降低审稿人核验负担！",
      },
      {
        vi: "Ví dụ Khai báo AI Minh bạch Chuẩn COPE / Elsevier: 'Trong quá trình chuẩn bị bản thảo này, nhóm tác giả sử dụng [Tên công cụ/Model] nhằm mục đích rà soát ngữ pháp tiếng Anh học thuật cho bản thảo do tác giả tự viết. Không có dữ liệu, kết quả thống kê hay tài liệu tham khảo nào được sinh bởi AI. Sau khi sử dụng công cụ, các tác giả đã kiểm tra, biên tập lại toàn bộ nội dung và chịu trách nhiệm hoàn toàn về tính chính xác của công trình xuất bản.'",
        en: "COPE / Elsevier Compliant AI Disclosure: 'During the preparation of this work, the authors used [Tool/Model] solely to polish academic English grammar on author-drafted prose. No empirical data, statistical outputs, or bibliographic citations were generated by AI. After using this tool, the authors reviewed and edited the content as needed and take full responsibility for the content of the publication.'",
        zh: "符合 COPE / Elsevier 规范的 AI 披露模板：“在准备本手稿过程中，作者仅使用 [工具/模型名称] 对作者原创撰写的英文初稿进行语法与学术表达润色，未使用生成式 AI 生成任何实证数据、统计结果或参考文献。使用后作者对全文进行了逐句核查与修订，并对出版作品的全部内容承担完全责任。”",
      },
    ],
    assignmentPrompt: {
      title: {
        vi: "Bài tập Lớn: Biên tập Mở bài Chống Desk-Reject, Khai báo AI/CRediT & Giải trình 3 Ý kiến Phản biện",
        en: "Capstone Assignment: Desk-Screen-Proof Introduction, AI/CRediT Statements & R&R Rebuttal Matrix",
        zh: "综合实训作业：防直接拒稿四步法引言、AI/CRediT 声明与大修审稿回复矩阵",
      },
      summary: {
        vi: "Hoàn thiện gói hồ sơ nộp bài và phản biện quốc tế kết hợp Bàn Giải phẫu Q1, Rubric 12 mục và Trình tạo Khai báo AI.",
        en: "Compile a Q1 submission and revision package combining the Q1 Anatomy Workbench, 12-item Rubric, and AI Disclosure Builder.",
        zh: "结合 Q1 论文解剖台、12 项自查量表与 AI 披露生成器，完成一套国际期刊投稿与大修回复实战档案。",
      },
      aiLevel: "AI-1",
      body: {
        vi: "## Yêu cầu Gói Hồ sơ Xuất bản Quốc tế (RM-401 / PUBQ01)\n\nKết hợp đối chiếu trên [Bàn Giải phẫu X-Ray Bài báo Q1](/hoc-vien/giai-phau-q1), [Mẫu biểu & Rubric](/hoc-vien/mau-bieu) và [Trình Tạo Khai báo AI](/ai-nghien-cuu/khai-bao):\n\n1. **Structured Abstract & Mở bài 4 Đoạn:** Viết Abstract 180–220 từ và phần Introduction dài 900–1.200 từ cho bài báo của bạn theo đúng cấu trúc `Hook -> Theoretical Tension -> Gap -> Method & 3 Theoretical Contributions`.\n2. **Cover Letter gửi Tổng biên tập:** Viết thư ngỏ 1 trang giải thích vì sao bản thảo khớp với độc giả của tạp chí mục tiêu (đã kiểm tra trên [Tra cứu Tạp chí](/tap-chi) không phải tạp chí săn mồi hay bị loại khỏi Scopus).\n3. **Gói Minh bạch Khoa học Mở:** Xuất tuyên bố CRediT, Data & Code Availability, Conflict of Interest và Responsible AI Disclosure.\n4. **Ma trận Trả lời Phản biện (R&R Matrix):** Chọn 3 lời phê bình khó nhất đối với bản thảo của bạn (về đóng góp lý thuyết, nội sinh/CMB và kiểm định độ vững) và soạn bảng giải trình 3 cột: `[Ý kiến Reviewer] | [Phản hồi & Phân tích mới đã chạy] | [Đoạn văn đã sửa kèm Trang/Dòng]`.\n\n> [!WARNING] Chính sách Liêm chính Học thuật (Mức AI-1)\n> Tuyệt đối không tải bản thảo chưa công bố của đồng nghiệp hoặc bài đang bình duyệt mật lên các công cụ AI công cộng (vi phạm bảo mật bình duyệt COPE!).",
        en: "## Q1 Publishing & Rebuttal Capstone (RM-401 / PUBQ01)\n\nLeverage the [Q1 Paper Anatomy Workbench](/hoc-vien/giai-phau-q1), [Pre-Submission Rubric](/hoc-vien/mau-bieu), and [AI Disclosure Builder](/ai-nghien-cuu/khai-bao):\n\n1. **Structured Abstract & 4-Move Introduction:** Draft a 180-220 word Abstract and a 900-1,200 word Introduction executing `Hook -> Theoretical Tension -> Gap -> Design & 3 Explicit Theoretical Contributions`.\n2. **Editor-in-Chief Cover Letter:** Write a crisp 1-page Cover Letter demonstrating journal fit for a verified journal checked in the [Journal Explorer](/tap-chi).\n3. **Transparency & Governance Statements:** Include complete CRediT authorship roles, Data/Code Availability, Funding/COI, and a COPE-compliant AI Disclosure.\n4. **Point-by-Point R&R Rebuttal Matrix:** Draft diplomatic, evidence-backed responses to 3 tough simulated (or real) Major Revision critiques using a structured `[Reviewer Comment] | [Action & New Robustness Evidence] | [Verbatim Revised Text & Page/Line]` table.\n\n> [!WARNING] Academic Integrity Policy (Level AI-1)\n> Under COPE confidentiality rules, NEVER upload confidential peer-review manuscripts to public LLM tools.",
        zh: "## 顶刊写作与返修综合实训要求 (RM-401 / PUBQ01)\n\n联动使用[Q1 论文 X-Ray 解剖台](/hoc-vien/giai-phau-q1)、[12 项投稿自查量表](/hoc-vien/mau-bieu)与[AI 合规披露生成器](/ai-nghien-cuu/khai-bao)：\n\n1. **结构化摘要与四步法引言：** 撰写 180–220 字高信息密度摘要及 900–1,200 字规范引言，严格贯彻“现实切入 -> 理论张力 -> 核心空白 -> 识别设计与三项原创理论贡献”。\n2. **致主编投稿附信（Cover Letter）：** 针对在[期刊检索库](/tap-chi)核验无误的目标期刊撰写 1 页投稿信，清晰阐明期刊定位契合度与核心贡献。\n3. **开放科学与合规声明包：** 完整生成 CRediT 作者贡献、数据与代码可用性、利益冲突及符合 COPE 准则的生成式 AI 披露声明。\n4. **点对点大修审稿回复矩阵：** 针对 3 条核心方法或理论质疑（理论增量、内生性/CMB、稳健性），编制包含“[审稿意见] | [礼貌回应与补充实证检验] | [高亮修改原文与精确页码行号]”的三列回复矩阵。\n\n> [!WARNING] 学术诚信政策（AI-1 级）\n> 严守 COPE 审稿保密铁律：在作为审稿人评审他人未发表手稿时，**绝对禁止将保密稿件上传至任何公共大模型工具**！",
      },
      submissionHint: {
        vi: "Dán link gói hồ sơ Mở bài + Cover Letter + R&R Matrix (Google Docs / OSF) và ghi điểm tự chấm.",
        en: "Paste your Introduction, Cover Letter, and R&R Matrix link (Google Docs / OSF) with your self-score.",
        zh: "粘贴引言、投稿信与审稿回复矩阵文档链接（Google Docs / OSF），并记录量表自评得分。",
      },
      rubric: [
        {
          criterion: { vi: "Mở bài 4 Nhịp Chống Desk-Reject", en: "4-Move Desk-Screen-Proof Intro", zh: "四步法防初审拒稿引言" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Truyền tải sắc bén Theoretical Tension và 3 đóng góp lý thuyết ngay trong 3 trang đầu, đối thoại trực tiếp với tạp chí đích.",
            en: "Establishes sharp theoretical tension and 3 explicit contributions within 3 pages in conversation with target-journal scholarship.",
            zh: "在开篇 3 页内精准建立理论张力并亮出三项理论贡献，直接对话目标期刊学术脉络。",
          },
        },
        {
          criterion: { vi: "Nhất quán IMRaD & JARS", en: "IMRaD Coherence & Statcheck", zh: "IMRaD 前后闭环与统计自洽" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Câu hỏi mở bài – Giả thuyết – Kết quả – Thảo luận khớp 1-1; không mắc lỗi Statcheck hay phóng đại nhân quả.",
            en: "1-to-1 alignment across RQs, hypotheses, results, and discussion with zero statcheck inconsistencies or causal overclaiming.",
            zh: "研究问题、假设、结果与讨论一一闭环对应，无统计数值矛盾或因果过度宣称。",
          },
        },
        {
          criterion: { vi: "Minh bạch AI, CRediT & Tạp chí", en: "AI Governance, CRediT & Journal Fit", zh: "AI 合规披露与目标期刊核验" },
          weightPercent: 20,
          maxPoints: 2,
          description: {
            vi: "Tạp chí đích đã kiểm tra an toàn trên Scopus/WoS; đầy đủ CRediT, Data Availability và khai báo AI trung thực.",
            en: "Verified non-predatory target journal plus complete CRediT, Data Availability, and COPE-compliant AI statements.",
            zh: "目标期刊经严格核验排除掠夺性风险，配齐 CRediT、数据可用性与 AI 合规声明。",
          },
        },
        {
          criterion: { vi: "Chiến thuật & Bằng chứng R&R", en: "R&R Diplomacy & New Evidence", zh: "审稿回复专业度与补充实证" },
          weightPercent: 30,
          maxPoints: 3,
          description: {
            vi: "Thái độ cầu thị học thuật, giải quyết triệt để bình luận bằng phân tích mới và trích nguyên văn đoạn sửa kèm dòng/trang.",
            en: "Constructive scholarly tone resolving critiques via concrete new robustness checks and self-contained verbatim excerpts.",
            zh: "态度诚恳专业，以扎实补充检验化解方法质疑，并在回复矩阵内附上自包含修改原文与页码。",
          },
        },
      ],
    },
    extraQuestions: [
      {
        id: "pubq-q3",
        question: {
          vi: "Theo quy tắc đạo đức xuất bản quốc tế của COPE, ICMJE và các nhà xuất bản lớn (Elsevier, Springer Nature, SAGE), hành vi nào sau đây bị NGHIÊM CẤM tuyệt đối khi sử dụng AI tạo sinh?",
          en: "Under COPE, ICMJE, and major publisher policies (Elsevier, Springer Nature, SAGE), which generative-AI practice is STRICTLY PROHIBITED?",
          zh: "依据国际出版伦理委员会（COPE）、ICMJE 及主流出版商（Elsevier、Springer Nature、SAGE）准则，下列哪项生成式 AI 使用行为被绝对禁止？",
        },
        options: [
          {
            vi: "Dùng AI kiểm tra lỗi chính tả tiếng Anh cho đoạn văn do chính tác giả viết và có khai báo ở cuối bài.",
            en: "Using AI to proofread grammar on author-written text with an explicit AI disclosure statement.",
            zh: "使用 AI 对作者原创撰写的英文段落进行语法校对，并在文末如实披露。",
          },
          {
            vi: "Đứng tên ChatGPT/LLM làm đồng tác giả bài báo, hoặc tải bản thảo mật đang bình duyệt ( với tư cách Reviewer ) lên công cụ AI công cộng để nhờ tóm tắt/viết nhận xét.",
            en: "Listing an LLM as a co-author, or uploading a confidential manuscript under peer review into a public AI tool to draft a referee report.",
            zh: "将大模型列为论文共同作者，或在担任审稿人时将未发表的保密送审稿件上传至公共 AI 工具生成审稿意见。",
          },
          {
            vi: "Hỏi AI giải thích thông báo lỗi cú pháp của gói lệnh R `fixest`.",
            en: "Asking an AI assistant to explain a syntax error message from the R `fixest` package.",
            zh: "向 AI 询问 R 语言 `fixest` 包报错信息的语法含义。",
          },
          {
            vi: "Tự kiểm tra lại từng DOI bằng Crossref để đảm bảo không có nguồn trích dẫn ảo.",
            en: "Cross-checking every citation DOI via Crossref to ensure zero hallucinated references.",
            zh: "通过 Crossref 逐条核验参考文献 DOI 以确保零虚假引文。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "AI không thể chịu trách nhiệm pháp lý và đạo đức học thuật nên không bao giờ được đứng tên tác giả; đồng thời tải bản thảo mật của người khác lên AI công cộng là vi phạm nghiêm trọng tính bảo mật bình duyệt!",
          en: "LLMs cannot bear legal or ethical accountability for scholarly claims (banning AI authorship), and uploading confidential peer-review manuscripts to external AI servers breaches peer-review confidentiality.",
          zh: "AI 无法承担学术法律与伦理责任，绝不可署名为作者；同时将他人保密送审手稿上传外部公共 AI 严重违反同行评审保密原则！",
        },
      },
      {
        id: "pubq-q4",
        question: {
          vi: "Trong cấu trúc Mở bài 4 đoạn chuẩn tạp chí Q1 (Grant & Pollock, 2011), mục tiêu cốt lõi của đoạn văn nói về 'Problematization / Theoretical Tension' là gì?",
          en: "In the classic Q1 four-move Introduction structure (Grant & Pollock, 2011), what is the primary job of the 'Problematization / Theoretical Tension' move?",
          zh: "在经典的顶刊引言结构（Grant & Pollock, 2011）中，“问题化 / 理论张力（Problematization）”段落的核心使命是什么？",
        },
        options: [
          {
            vi: "Kể lại toàn bộ lịch sử ngành học từ thế kỷ 19 theo thứ tự thời gian.",
            en: "Reciting a chronological history of the entire discipline since the 19th century.",
            zh: "按时间先后顺序从 19 世纪开始复述整个学科的漫长发展史。",
          },
          {
            vi: "Chỉ ra chính xác cuộc hội thoại hiện tại của các học giả đang mắc kẹt ở đâu (giả định ngầm chưa đúng, hai dòng lý thuyết dự đoán trái ngược hoặc cơ chế bị bỏ ngỏ) khiến tri thức hiện có chưa trả lời được câu hỏi quan trọng.",
            en: "Pinpointing exactly where the current scholarly conversation breaks down—flawed assumptions, competing theoretical predictions, or an unopened mechanism—making your study theoretically necessary.",
            zh: "精准揭示当前学术对话究竟卡在何处（隐含假设失灵、两派理论预测冲突或核心机制悬而未决），从而证明本研究在学理上的不可或缺性。",
          },
          {
            vi: "Trình bày luôn bảng ma trận tương quan và hệ số Cronbach's Alpha.",
            en: "Presenting the full correlation matrix and Cronbach's alpha table.",
            zh: "在引言第二段直接贴出完整的相关系数矩阵和信度检验表。",
          },
          {
            vi: "Chê bai thậm tệ rằng tất cả các học giả đi trước đều làm sai hoàn toàn.",
            en: "Attacking prior scholars disrespectfully and claiming all previous research is worthless.",
            zh: "用贬损语气全盘否定前人研究，宣称既有学者全都做错了。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Grant & Pollock (2011, AMJ) nhấn mạnh phải tôn trọng những gì tài liệu trước đã đóng góp ('What we know'), sau đó làm sắc nét điểm nghẽn lý thuyết ('What we don't know & why it matters') để mở đường cho đóng góp của bài báo.",
          en: "Grant & Pollock (2011, AMJ) show that persuasive introductions honor incumbent literature first, then sharpen a compelling theoretical puzzle that motivates the manuscript's contribution.",
          zh: "Grant & Pollock（2011, AMJ）指出，高水平引言先充分尊重既有文献共识，再精准点破悬而未决的理论张力与知识盲区，顺理成章引出本文贡献。",
        },
      },
      {
        id: "pubq-q5",
        question: {
          vi: "Khi nhận thư 'Major Revision' với 28 bình luận từ 3 Phản biện, nguyên tắc trình bày tài liệu 'Response to Reviewers' nào giúp tăng tối đa cơ hội được chấp nhận đăng?",
          en: "When responding to a Major Revision letter containing 28 comments across 3 reviewers, which Rebuttal Document practice maximizes acceptance odds?",
          zh: "收到包含 3 位审稿人共 28 条意见的大修（Major Revision）通知时，哪种审稿回复（Response Letter）撰写方式最有助于促成录用？",
        },
        options: [
          {
            vi: "Gộp chung 28 bình luận lại thành 1 đoạn văn ngắn 200 từ và viết 'Chúng tôi đã sửa hết trong bài, mời Reviewer tự đọc lại từ đầu'.",
            en: "Bundling all 28 comments into one 200-word paragraph saying 'We fixed everything in the manuscript; please re-read the whole paper.'",
            zh: "把 28 条意见合并成一段 200 字的笼统回复：“我们已在文中全部修改，请审稿人自行重读全文”。",
          },
          {
            vi: "Trả lời từng bình luận một cách độc lập, đánh mã rõ ràng (R1.C1, R1.C2...), thái độ trân trọng, nêu rõ phân tích mới đã làm và trích nguyên văn đoạn văn/bảng biểu đã sửa kèm số trang, số dòng ngay trong thư trả lời.",
            en: "Addressing every single point individually (R1.C1, R1.C2...) in a respectful, self-contained format stating the action taken, new evidence added, and pasting the exact revised text/table with page and line numbers.",
            zh: "对每条意见逐一独立编号回复（R1.C1, R1.C2...），语气尊重诚恳，明确交代补充分析，并将修改后的原文段落与新表附带精确页码行号直接嵌入回复信中，实现“自包含阅读”。",
          },
          {
            vi: "Chỉ trả lời những câu dễ và lờ đi 5 câu hỏi khó nhất của Reviewer 2.",
            en: "Answering only the easy comments while silently ignoring Reviewer 2's 5 hardest methodological critiques.",
            zh: "只挑容易回答的意见作答，对二号审稿人最棘手的 5 条方法质疑装作没看见。",
          },
          {
            vi: "Rút bài ngay lập tức vì Major Revision đồng nghĩa với bị từ chối 100%.",
            en: "Withdrawing the paper immediately because Major Revision means 100% rejection.",
            zh: "收到大修立即撤稿放弃，因为大修等于 100% 拒稿。",
          },
        ],
        correctIndex: 1,
        explanation: {
          vi: "Tại các tạp chí Q1, nhận được Major Revision là một chiến thắng lớn (đã vượt qua 70–85% bài bị loại!). Một thư R&R tự chứa (Self-contained), đánh mã từng điểm và giải quyết triệt để mọi câu hỏi là chìa khóa vàng để Reviewer gật đầu Sign-off.",
          en: "At Q1 journals, earning a Major Revision already places your paper in the top 15-30%! A self-contained, itemized, zero-evasion response letter makes it effortless for reviewers to recommend acceptance.",
          zh: "在 Q1 顶刊收到大修邀请已是重大突破（已淘汰 70%–85% 来稿）！一份编号清晰、绝不回避难点且自包含呈现全部修改证据的回复信，是赢得审稿人最终签字录用的关键。",
        },
      },
      {
        id: "pubq-q6",
        question: {
          vi: "Lỗi nào sau đây trong phần Thảo luận & Kết luận (Discussion) thường bị phản biện phê bình là 'Overclaiming' (Phóng đại kết quả vượt quá thiết kế dữ liệu)?",
          en: "Which statement in a Discussion section triggers a classic Reviewer critique for 'Causal Overclaiming'?",
          zh: "在论文“讨论与结论（Discussion）”部分，下列哪种表述最容易遭审稿人批评为“过度宣称（Causal Overclaiming）”？",
        },
        options: [
          {
            vi: "Dữ liệu khảo sát cắt ngang tại một thời điểm của chúng tôi đã chứng minh mối quan hệ nhân quả tuyệt đối rằng biến X gây ra biến Y, và kết quả này đúng cho mọi quốc gia.",
            en: "Using single-wave cross-sectional survey correlations to proclaim definitive causal proof ('X causes and drives Y universally across all industries and nations').",
            zh: "基于单时点横截面问卷的相关性分析，在结论中宣称“本研究彻底证实了 X 导致 Y 的绝对因果效应，且普适于所有国家与行业”。",
          },
          {
            vi: "Diễn giải cẩn trọng mối liên hệ phù hợp với giả thuyết lý thuyết, đồng thời nêu rõ hạn chế thiết kế cắt ngang và đề xuất nghiên cứu dọc/thực nghiệm tiếp theo.",
            en: "Interpreting findings as associations consistent with the theoretical model while candidly acknowledging cross-sectional causal limitations and proposing longitudinal/experimental extensions.",
            zh: "审慎表述实证关联与理论预期相一致，同时坦诚交代横截面设计的因果局限，并提出纵向追踪或实验验证方向。",
          },
          {
            vi: "Đối chiếu kết quả của bài báo với các công trình trước để làm rõ điểm tương đồng và khác biệt.",
            en: "Situating empirical findings relative to prior studies to explain points of convergence and divergence.",
            zh: "将本文发现与既有文献深入对话，阐明一致之处与分歧原因。",
          },
          {
            vi: "Rút ra hàm ý quản trị cụ thể gắn liền với biên độ hiệu ứng thực tế ước lượng được.",
            en: "Deriving bounded practical implications calibrated to the estimated effect sizes.",
            zh: "紧扣实证估计的效应量大小，提出有边界约束的管理实践启示。",
          },
        ],
        correctIndex: 0,
        explanation: {
          vi: "Ngôn ngữ kết luận phải khớp 100% với sức mạnh định danh của thiết kế nghiên cứu (Calibration of claims): khảo sát cắt ngang không có biến công cụ/thực nghiệm không được dùng động từ khẳng định nhân quả tuyệt đối.",
          en: "Claims must be calibrated to identification strength: correlational cross-sectional designs cannot support unqualified causal verbs without experimental or quasi-experimental identification.",
          zh: "结论措辞必须与研究设计的因果识别强度严格匹配：缺乏随机实验或准实验识别的横截面相关分析，绝不可使用无条件绝对化的因果断言。",
        },
      },
    ],
  },
];

function buildRichLessonMarkdown(
  lang: SupportedLang,
  course: AcademyCourse,
  modIdx: number,
  workedExample: TriText,
): string {
  const mod = course.modules[modIdx];
  const summary = pickAcademyTri(lang, mod.lectureSummary);
  const takeaways = mod.keyTakeaways.map((k) => pickAcademyTri(lang, k));
  const labLabel = pickAcademyTri(lang, mod.practiceLabLabel);
  const worked = pickAcademyTri(lang, workedExample);

  const flawCase = REVIEWER2_FLAW_CASES.find((fc) => fc.paradigm === course.paradigm);

  if (lang === "en") {
    const lines: string[] = [
      `> **Core Methodological Principle:** \`${mod.goldenRule}\``,
      "",
      `## 1. Theoretical Foundation & Methodological Mechanism`,
      "",
      summary,
      "",
      `> [!EXAMPLE] Worked Empirical & Diagnostic Case`,
      `> ${worked}`,
      "",
      `## 2. Key Takeaways & Operational Checklist`,
      "",
      ...takeaways.map((t) => `- ${t}`),
      "",
      `| Assessment Dimension | Standard Q1 Requirement | interactive Lab Bridge |`,
      `| :--- | :--- | :--- |`,
      `| **Golden Rule** | \`${mod.goldenRule}\` | [${labLabel}](${mod.practiceLabHref}) |`,
      `| **Duration & Rigor** | ${mod.durationMin} min focused study + active recall | Verify concepts in Lexicon pills below |`,
    ];
    if (flawCase && modIdx === course.modules.length - 1) {
      lines.push(
        "",
        `> [!WARNING] Reviewer-2 Fatal Flaw Alert: ${pickAcademyTri("en", flawCase.title)}`,
        `> **Flawed Draft:** ${pickAcademyTri("en", flawCase.manuscriptExcerpt)}`,
        `> **Diagnosis:** ${pickAcademyTri("en", flawCase.reviewerVerdict)}`,
        `> **Q1 Fix:** ${pickAcademyTri("en", flawCase.howToFix)}`,
      );
    } else {
      lines.push(
        "",
        `> [!TIP] Hands-On Methodological Practice`,
        `> Apply this module immediately in [${labLabel}](${mod.practiceLabHref}) to test real parameters and export reproducible tables.`,
      );
    }
    return lines.join("\n");
  }

  if (lang === "zh") {
    const lines: string[] = [
      `> **方法学核心铁律：** \`${mod.goldenRule}\``,
      "",
      `## 1. 核心学理机制与方法论规范`,
      "",
      summary,
      "",
      `> [!EXAMPLE] 实证推演与诊断实例详解`,
      `> ${worked}`,
      "",
      `## 2. 关键要点与审稿核查清单`,
      "",
      ...takeaways.map((t) => `- ${t}`),
      "",
      `| 评估维度 | 国际 Q1 顶刊规范要求 | 交互实训实验室衔接 |`,
      `| :--- | :--- | :--- |`,
      `| **核心判定准则** | \`${mod.goldenRule}\` | [${labLabel}](${mod.practiceLabHref}) |`,
      `| **建议精读时长** | ${mod.durationMin} 分钟精读 + 闪卡测验巩固 | 结合下方词典概念标签深度核验 |`,
    ];
    if (flawCase && modIdx === course.modules.length - 1) {
      lines.push(
        "",
        `> [!WARNING] 审稿人高频拒稿警示：${pickAcademyTri("zh", flawCase.title)}`,
        `> **缺陷初稿片段：** ${pickAcademyTri("zh", flawCase.manuscriptExcerpt)}`,
        `> **审稿人诊断：** ${pickAcademyTri("zh", flawCase.reviewerVerdict)}`,
        `> **Q1 修正方案：** ${pickAcademyTri("zh", flawCase.howToFix)}`,
      );
    } else {
      lines.push(
        "",
        `> [!TIP] 实验室即学即练建议`,
        `> 学完本节后建议立即前往 [${labLabel}](${mod.practiceLabHref}) 动手调整参数，体验实证诊断全过程。`,
      );
    }
    return lines.join("\n");
  }

  const lines: string[] = [
    `> **Quy tắc Chuẩn mực / Công thức Cốt lõi:** \`${mod.goldenRule}\``,
    "",
    `## 1. Nền tảng Học thuật & Cơ chế Phương pháp luận`,
    "",
    summary,
    "",
    `> [!EXAMPLE] Ví dụ Thực nghiệm & Chẩn đoán Tình huống`,
    `> ${worked}`,
    "",
    `## 2. Điểm Cốt lõi Cần Nhớ & Bảng Đối chiếu Thực hành`,
    "",
    ...takeaways.map((t) => `- ${t}`),
    "",
    `| Chiều kích Thẩm định | Chuẩn mực Tạp chí Quốc tế Q1 | Phòng Lab Thực hành Trực tiếp |`,
    `| :--- | :--- | :--- |`,
    `| **Quy tắc Vàng** | \`${mod.goldenRule}\` | [${labLabel}](${mod.practiceLabHref}) |`,
    `| **Thời lượng & Chuẩn đầu ra** | ${mod.durationMin} phút nghiên cứu sâu + đối chiếu thuật ngữ | Mở các mục từ Từ điển gắn kèm bên dưới |`,
  ];
  if (flawCase && modIdx === course.modules.length - 1) {
    lines.push(
      "",
      `> [!WARNING] Cảnh báo Lỗi Tử huyệt từ Reviewer 2: ${pickAcademyTri("vi", flawCase.title)}`,
      `> **Đoạn bản thảo mắc lỗi:** ${pickAcademyTri("vi", flawCase.manuscriptExcerpt)}`,
      `> **Phản biện chẩn đoán:** ${pickAcademyTri("vi", flawCase.reviewerVerdict)}`,
      `> **Cách sửa chuẩn Q1:** ${pickAcademyTri("vi", flawCase.howToFix)}`,
    );
  } else {
    lines.push(
      "",
      `> [!TIP] Thực hành Trực tiếp trên Hệ sinh thái Lab`,
      `> Chuyển ngay kiến thức bài này thành kỹ năng thực chiến tại [${labLabel}](${mod.practiceLabHref}) để kiểm chứng tham số và xuất báo cáo chuẩn APA 7.`,
    );
  }
  return lines.join("\n");
}

function buildOrientationGuideMarkdown(
  lang: SupportedLang,
  bp: AdvancedCourseBlueprint,
  course: AcademyCourse,
): string {
  const title = pickAcademyTri(lang, course.title);
  const capTitle = pickAcademyTri(lang, bp.capstone.title);
  const capDesc = pickAcademyTri(lang, bp.capstone.description);

  if (lang === "en") {
    return [
      `> Welcome to **${title}** (\`${bp.courseId}\` • Join Code \`#${bp.joinCode}\`), structured under the **VNEconomics LMS v2.2** open academic standard.`,
      "",
      `## 1. Course Structure & Learning Workflow`,
      "",
      `- **Workload:** ${ pickAcademyTri("en", bp.semester) } — self-paced open enrollment with local browser progress persistence.`,
      `- **4 Core Methodological Chapters:** Each chapter integrates theoretical foundations, worked empirical calculations, Reviewer-2 pitfall callouts, Lexicon links, and direct interactive Lab bridges.`,
      `- **Active Recall & Timed Assessment:** Complete the Terminology Flashcard Deck, pass the full-screen Timed Practice Quiz (missed items sync automatically to your Wrong-Answer Notebook), and complete the Capstone Rubric Assignment.`,
      "",
      `## 2. Semester Capstone Thread`,
      "",
      `**${capTitle}** — ${capDesc}`,
      "",
      `| Assessment Component | Weight | Passing & Certificate Policy |`,
      `| :--- | :--- | :--- |`,
      `| **Timed Practice Quiz** | 50% | Highest attempt score recorded; full rationale review |`,
      `| **Capstone Rubric Dossier** | 30% | Structured 10-point self/instructor rubric |`,
      `| **Activity Completion** | 20% | >= 80% completion & >= 4.0/10 unlocks Certificate PDF |`,
      "",
      `> [!NOTE] Certificate Eligibility`,
      `> Complete at least **80%** of course activities and achieve a weighted score of **>= 4.0/10** to generate your printable Academic Completion Certificate.`,
    ].join("\n");
  }

  if (lang === "zh") {
    return [
      `> 欢迎修读 **${title}**（课程编号 \`${bp.courseId}\` • 专属代码 \`#${bp.joinCode}\`），本课程严格遵循 **VNEconomics LMS v2.2** 开放学术课程标准构建。`,
      "",
      `## 1. 课程架构与自主学习闭环`,
      "",
      `- **学分与学时：** ${pickAcademyTri("zh", bp.semester)} —— 零门槛一键报名，学习进度自动保存在本地浏览器。`,
      `- **四大核心方法章节：** 每章融合学理机制推导、实证诊断例题、审稿人常见拒稿警示、方法学词典内链以及交互实验室直达入口。`,
      `- **主动回忆与计时考核：** 配套核心术语闪卡组、全屏计时练习测验（答错题目自动归入错题本）以及附带 10 分制量表的期末综合实训作业。`,
      "",
      `## 2. 贯穿全课的实战研究主线`,
      "",
      `**${capTitle}** —— ${capDesc}`,
      "",
      `| 考核模块 | 综合权重 | 计分规则与结业证书标准 |`,
      `| :--- | :--- | :--- |`,
      `| **全屏计时测验 (Quiz)** | 50% | 允许多次作答取最高分，交卷即看逐题解析 |`,
      `| **综合实训档案 (Assignment)** | 30% | 对照 4 项结构化评分标准（满分 10 分）核验 |`,
      `| **课时学习完成度** | 20% | 完成度 >= 80% 且综合成绩 >= 4.0/10 即可生成结业证书 |`,
      "",
      `> [!NOTE] 结业证书获取条件`,
      `> 完成 **80%** 及以上学习活动且加权总评达到 **>= 4.0/10**，即可一键预览并打印/导出国际学术风格 PDF 结业证书。`,
    ].join("\n");
  }

  return [
    `> Chào mừng bạn đến với khóa học **${title}** (Mã học phần \`${bp.courseId}\` • Mã lớp \`#${bp.joinCode}\`), biên soạn theo chuẩn **VNEconomics LMS v2.2** kết nối trực tiếp hệ sinh thái Từ điển & Phòng Lab.`,
    "",
    `## 1. Cấu trúc Học liệu & Quy trình Tự học Chủ động`,
    "",
    `- **Quy mô:** ${pickAcademyTri("vi", bp.semester)} — ghi danh miễn phí 1 chạm, tự động lưu toàn bộ tiến độ, điểm Quiz và sổ câu sai ngay trên trình duyệt.`,
    `- **4 Chương Chuyên sâu:** Mỗi chương kết hợp lý thuyết nền tảng, ví dụ chẩn đoán số liệu thực tế (\`[!EXAMPLE]\`), cảnh báo lỗi tử huyệt từ Reviewer 2 (\`[!WARNING]\`), liên kết trực tiếp sang Từ điển Phương pháp luận và nút mở Phòng Lab thực hành.`,
    `- **Ôn tập Chủ động & Đánh giá:** Lật bộ thẻ Flashcards ghi nhớ ngưỡng kiểm định, vào phòng thi toàn màn hình làm Quiz tính giờ (câu sai tự động lưu vào *Sổ câu làm sai*) và thực hiện Dự án Capstone chấm theo Rubric 10 điểm.`,
    "",
    `## 2. Dự án Nghiên cứu Xuyên suốt Khóa học`,
    "",
    `**${capTitle}** — ${capDesc}`,
    "",
    `| Hạng mục Đánh giá | Trọng số | Quy chế Điểm & Chứng nhận Hoàn thành |`,
    `| :--- | :--- | :--- |`,
    `| **Bài kiểm tra Quiz tính giờ** | 50% | Lấy điểm lượt cao nhất; giải thích chi tiết từng phương án |`,
    `| **Bài tập Lớn (Capstone Rubric)** | 30% | Chấm theo bảng tiêu chí 10 điểm chuẩn minh bạch AI |`,
    `| **Tiến độ Hoàn thành Học liệu** | 20% | Đạt >= 80% tiến độ & >= 4.0/10 mở khóa Chứng nhận PDF |`,
    "",
    `> [!NOTE] Điều kiện Nhận Chứng nhận Hoàn thành`,
    `> Hoàn thành tối thiểu **80%** hoạt động học tập và đạt điểm tổng kết có trọng số từ **4.0/10** trở lên để xuất Chứng nhận Hoàn thành Khóa học (In / Lưu PDF).`,
  ].join("\n");
}

export function buildAdvancedResearchLmsCourses(
  lang: SupportedLang = "vi",
  now = "2026-01-01T00:00:00.000Z",
): LmsCourseBundle[] {
  return ADVANCED_BLUEPRINTS.map((bp) => {
    const course = ACADEMY_COURSES.find((c) => c.id === bp.legacyCourseId)!;
    const classId = `rv_lms_${bp.joinCode.toLowerCase()}`;
    const allCourseSlugs = Array.from(
      new Set(course.modules.flatMap((m) => m.dictionarySlugs)),
    );

    const capstoneScenario: LmsCapstoneScenario = {
      title: pickAcademyTri(lang, bp.capstone.title),
      description: pickAcademyTri(lang, bp.capstone.description),
      deliverables: bp.capstone.deliverables.map((d) => pickAcademyTri(lang, d)),
    };

    const resourcePortals: LmsResourcePortal[] = bp.portals.map((p) => ({
      name: pickAcademyTri(lang, p.name),
      url: p.url,
      category: pickAcademyTri(lang, p.category),
    }));

    const weeklySchedule = [
      {
        week:
          lang === "zh"
            ? "导览周"
            : lang === "en"
              ? "Week 0"
              : "Tuần Mở đầu",
        topic:
          lang === "zh"
            ? "课程导学、开放教材与研究主线设定"
            : lang === "en"
              ? "Course Orientation, OER Reference & Capstone Scoping"
              : "Định hướng lộ trình, học liệu OER & xác lập dự án Capstone",
        activity:
          lang === "zh"
            ? "导学讲义 + 权威开放教材"
            : lang === "en"
              ? "Study Guide + OER Reference"
              : "Hướng dẫn học tập + Tài liệu chuẩn mở",
      },
      ...course.modules.map((m, i) => ({
        week:
          lang === "zh"
            ? `第 ${i + 1} 阶段`
            : lang === "en"
              ? `Phase ${i + 1}`
              : `Giai đoạn ${i + 1}`,
        topic: pickAcademyTri(lang, m.title),
        activity:
          lang === "zh"
            ? `深度讲义（${m.durationMin} 分钟）+ 词典核验 + 实验室演练`
            : lang === "en"
              ? `Rich Lecture (${m.durationMin}m) + Lexicon Audit + Interactive Lab`
              : `Bài giảng sâu (${m.durationMin} phút) + Tra cứu Từ điển + Thực hành Lab`,
      })),
      {
        week:
          lang === "zh"
            ? "综合考核周"
            : lang === "en"
              ? "Capstone & Exam"
              : "Tổng kết & Đánh giá",
        topic:
          lang === "zh"
            ? "术语闪卡强化、全屏计时测验与综合实训提交"
            : lang === "en"
              ? "Active-Recall Flashcards, Timed Exam & Capstone Dossier"
              : "Ôn thẻ nhớ Flashcards, Phòng thi Quiz tính giờ & Nộp dự án Capstone",
        activity:
          lang === "zh"
            ? "闪卡 + 计时测验 (50%) + 综合实训 (30%)"
            : lang === "en"
              ? "Flashcards + Timed Quiz (50%) + Rubric Assignment (30%)"
              : "Flashcards + Quiz tính giờ (50%) + Bài tập lớn Rubric (30%)",
      },
    ];

    const lmsClass: LmsClass = {
      id: classId,
      legacyCourseId: bp.legacyCourseId,
      ownerId: "SYSTEM_VNE_RESEARCH_ACADEMY",
      courseId: bp.courseId,
      title: `${pickAcademyTri(lang, course.title)} (${bp.courseId})`,
      description: pickAcademyTri(lang, course.subtitle),
      semester: pickAcademyTri(lang, bp.semester),
      joinCode: bp.joinCode,
      coverTheme: bp.coverTheme,
      enrollmentMode: "OPEN_CATALOG",
      status: "PUBLISHED",
      allowQa: true,
      categoryId: bp.categoryId,
      academicLevel: bp.academicLevel,
      credits: bp.credits,
      estimatedHours: bp.estimatedHours,
      dictionarySlugs: allCourseSlugs,
      relatedLabs: bp.relatedLabs,
      syllabus: {
        instructorName:
          lang === "zh"
            ? "VNEconomics 与研究方法学院编委会"
            : lang === "en"
              ? "VNEconomics & Research Academy Editorial Board"
              : "Ban biên tập VNEconomics & Học viện Nghiên cứu",
        instructorTitle:
          lang === "zh"
            ? "VNEconomics LMS v2.2 开放学术体系"
            : lang === "en"
              ? "VNEconomics LMS v2.2 Open Scholarly Curriculum"
              : "Hệ thống Học tập Mở Chuẩn VNEconomics LMS v2.2",
        contactEmail: "info.vneconomics@gmail.com",
        officeHours: pickAcademyTri(lang, bp.semester),
        learningOutcomes: course.learningOutcomes.map((lo, idx) =>
          `CLO${idx + 1}: ${pickAcademyTri(lang, lo)}`,
        ),
        gradingWeights: {
          quizPercent: 50,
          assignmentPercent: 30,
          completionPercent: 20,
        },
        certificateEnabled: true,
        certificateMinCompletion: 80,
        certificateMinScore10: 4.0,
        weeklySchedule,
        capstoneScenario,
        resourcePortals,
      },
      createdAt: now,
      updatedAt: now,
    };

    const mod0Id = `${bp.joinCode.toLowerCase()}_m00`;
    const assessModId = `${bp.joinCode.toLowerCase()}_m05`;

    const modules: LmsModule[] = [
      {
        id: mod0Id,
        classId,
        title:
          lang === "zh"
            ? `课程导览与学习指南 (${bp.courseId})`
            : lang === "en"
              ? `Course Orientation & Study Roadmap (${bp.courseId})`
              : `Tổng quan & Định hướng học tập (${bp.courseId})`,
        description:
          lang === "zh"
            ? "学习路径、权威开放教材与 50–30–20 结业评价规则"
            : lang === "en"
              ? "Study workflow, open-access reference text, and 50-30-20 grading policy"
              : "Lộ trình tự học, tài liệu chuẩn mở quốc tế và quy chế đánh giá 50–30–20",
        sortOrder: 0,
        isPublished: true,
        dictionarySlugs: allCourseSlugs.slice(0, 3),
        createdAt: now,
        updatedAt: now,
      },
      ...course.modules.map((m, idx): LmsModule => ({
        id: `${bp.joinCode.toLowerCase()}_m0${idx + 1}`,
        classId,
        title:
          lang === "zh"
            ? `第 ${idx + 1} 章：${pickAcademyTri("zh", m.title)}`
            : lang === "en"
              ? `Chapter ${idx + 1}: ${pickAcademyTri("en", m.title)}`
              : `Chương ${idx + 1}: ${pickAcademyTri("vi", m.title)}`,
        description:
          lang === "zh"
            ? `${m.durationMin} 分钟核心讲义 • 实证例题 • 交互实验室衔接`
            : lang === "en"
              ? `${m.durationMin}m core lecture • worked empirical case • lab practice`
              : `${m.durationMin} phút bài giảng sâu • ví dụ thực nghiệm • thực hành Lab`,
        sortOrder: idx + 1,
        isPublished: true,
        dictionarySlugs: m.dictionarySlugs,
        practiceLabHref: m.practiceLabHref,
        practiceLabLabel: m.practiceLabLabel,
        createdAt: now,
        updatedAt: now,
      })),
      {
        id: assessModId,
        classId,
        title:
          lang === "zh"
            ? "综合实训：术语闪卡、计时考场与期末作业"
            : lang === "en"
              ? "Mastery Suite: Flashcards, Timed Quiz & Capstone Assignment"
              : "Tổng ôn & Thực hành: Flashcards, Quiz Tính giờ & Bài tập Lớn",
        description:
          lang === "zh"
            ? "主动回忆闪卡 + 全屏计时测验 (50%) + 结构化量表实训 (30%)"
            : lang === "en"
              ? "Active-recall deck + Timed Exam Room (50%) + Rubric Dossier (30%)"
              : "Bộ thẻ ghi nhớ + Phòng thi Quiz tính giờ (50%) + Bài tập lớn chấm Rubric (30%)",
        sortOrder: course.modules.length + 1,
        isPublished: true,
        dictionarySlugs: allCourseSlugs,
        practiceLabHref: bp.relatedLabs[0]?.href,
        practiceLabLabel: bp.relatedLabs[0]?.label,
        createdAt: now,
        updatedAt: now,
      },
    ];

    const baseItem = {
      classId,
      fileUrl: "",
      fileName: "",
      fileSize: 0,
      fileMime: "",
      isPublished: true,
      createdAt: now,
      updatedAt: now,
    };

    // Build Flashcards (course modules' golden rules + paradigm flashcards)
    const paradigmCards = METHODOLOGY_FLASHCARDS.filter(
      (fc) => fc.paradigm === course.paradigm,
    );
    const flashcards: LmsFlashcard[] = [
      ...course.modules.map((m, idx): LmsFlashcard => ({
        id: `${bp.joinCode.toLowerCase()}_fc_mod_${idx + 1}`,
        front:
          lang === "zh"
            ? `【核心准则】${pickAcademyTri("zh", m.title)} 的方法学铁律与关键要点是什么？`
            : lang === "en"
              ? `[Core Rule] What is the Golden Rule and primary takeaway for "${pickAcademyTri("en", m.title)}"?`
              : `[Quy tắc Vàng] Chuẩn mực cốt lõi của bài "${pickAcademyTri("vi", m.title)}" là gì?`,
        back: `${m.goldenRule}\n\n• ${m.keyTakeaways.map((k) => pickAcademyTri(lang, k)).join("\n• ")}`,
        hint: m.goldenRule.split("|")[0]?.trim(),
        chapterCategory:
          lang === "zh"
            ? `第 ${idx + 1} 章`
            : lang === "en"
              ? `Chapter ${idx + 1}`
              : `Chương ${idx + 1}`,
      })),
      ...paradigmCards.map((fc): LmsFlashcard => ({
        id: `${bp.joinCode.toLowerCase()}_${fc.id}`,
        front: pickAcademyTri(lang, fc.frontTerm),
        back: `${pickAcademyTri(lang, fc.backDefinition)}\n\n• ${pickAcademyTri(lang, fc.benchmarkOrRule)}`,
        hint: pickAcademyTri(lang, fc.pitfallAlert),
        chapterCategory:
          lang === "zh" ? "核心阈值" : lang === "en" ? "Benchmark" : "Ngưỡng chuẩn",
      })),
    ];

    // Build Timed Practice Quiz (paradigm MCQs + blueprint extra questions)
    const paradigmMcqs = PRACTICE_MCQ_BANK.filter((q) => {
      if (bp.joinCode === "CAUS01") {
        return q.paradigm === "causal" && q.id !== "mcq-13";
      }
      if (bp.joinCode === "EXPD01") {
        return q.id === "mcq-13";
      }
      return q.paradigm === course.paradigm;
    });

    const quizQuestions: LmsPracticeQuestion[] = [
      ...paradigmMcqs.map((q): LmsPracticeQuestion => ({
        id: `${bp.joinCode.toLowerCase()}_${q.id}`,
        type: "SINGLE_CHOICE",
        difficulty:
          q.difficulty === "doctoral-q1"
            ? lang === "zh"
              ? "高阶综合"
              : lang === "en"
                ? "Analyze & Evaluate"
                : "Vận dụng cao"
            : lang === "zh"
              ? "实证应用"
              : lang === "en"
                ? "Apply"
                : "Vận dụng",
        content: pickAcademyTri(lang, q.question),
        options: q.options.map((opt, oi) => ({
          id: `opt_${oi}`,
          text: pickAcademyTri(lang, opt),
        })),
        correctOptionIds: [`opt_${q.correctIndex}`],
        explanation: pickAcademyTri(lang, q.explanation),
      })),
      ...bp.extraQuestions.map((eq): LmsPracticeQuestion => ({
        id: `${bp.joinCode.toLowerCase()}_${eq.id}`,
        type: "SINGLE_CHOICE",
        difficulty:
          lang === "zh"
            ? "实证应用"
            : lang === "en"
              ? "Apply"
              : "Vận dụng",
        content: pickAcademyTri(lang, eq.question),
        options: eq.options.map((opt, oi) => ({
          id: `opt_${oi}`,
          text: pickAcademyTri(lang, opt),
        })),
        correctOptionIds: [`opt_${eq.correctIndex}`],
        explanation: pickAcademyTri(lang, eq.explanation),
      })),
    ];

    const rubric: LmsRubricCriterion[] = bp.assignmentPrompt.rubric.map((r) => ({
      criterion: pickAcademyTri(lang, r.criterion),
      weightPercent: r.weightPercent,
      maxPoints: r.maxPoints,
      description: pickAcademyTri(lang, r.description),
    }));

    const items: LmsItem[] = [
      {
        ...baseItem,
        id: `${bp.joinCode.toLowerCase()}_i00_guide`,
        moduleId: mod0Id,
        itemType: "ARTICLE",
        title:
          lang === "zh"
            ? "课程导学路线与 50–30–20 结业评价说明"
            : lang === "en"
              ? "Course Study Guide & 50-30-20 Assessment Policy"
              : "Hướng dẫn lộ trình tự học & Quy chế đánh giá 50–30–20",
        summary:
          lang === "zh"
            ? "了解课程章节结构、交互实验室联动方法及结业证书获取标准。"
            : lang === "en"
              ? "How to combine rich lectures, Lexicon pills, interactive labs, flashcards, and timed quizzes."
              : "Cách kết hợp bài giảng sâu, Từ điển thuật ngữ, Phòng Lab tương tác, Flashcards và Quiz tính giờ.",
        externalUrl: "",
        contentText: buildOrientationGuideMarkdown(lang, bp, course),
        config: {},
        estimatedMinutes: 12,
        sortOrder: 0,
        dictionarySlugs: allCourseSlugs.slice(0, 3),
      },
      {
        ...baseItem,
        id: `${bp.joinCode.toLowerCase()}_i00_oer`,
        moduleId: mod0Id,
        itemType: "DOCUMENT",
        title: pickAcademyTri(lang, bp.oerTitle),
        summary: pickAcademyTri(lang, bp.oerSummary),
        externalUrl: bp.oerUrl,
        contentText: `${pickAcademyTri(lang, bp.oerSummary)}\n\n- [${pickAcademyTri(lang, bp.oerTitle)}](${bp.oerUrl})`,
        config: {},
        estimatedMinutes: 10,
        sortOrder: 1,
      },
      ...course.modules.map((m, idx): LmsItem => ({
        ...baseItem,
        id: m.id,
        moduleId: `${bp.joinCode.toLowerCase()}_m0${idx + 1}`,
        itemType: "ARTICLE",
        title:
          lang === "zh"
            ? `讲义 ${idx + 1}.1：${pickAcademyTri("zh", m.title)}`
            : lang === "en"
              ? `Lecture ${idx + 1}.1: ${pickAcademyTri("en", m.title)}`
              : `Bài giảng ${idx + 1}.1: ${pickAcademyTri("vi", m.title)}`,
        summary: `${m.goldenRule}`,
        externalUrl: "",
        contentText: buildRichLessonMarkdown(
          lang,
          course,
          idx,
          bp.workedExamples[idx] || bp.workedExamples[0],
        ),
        config: {},
        estimatedMinutes: m.durationMin,
        sortOrder: idx + 2,
        dictionarySlugs: m.dictionarySlugs,
        practiceLabHref: m.practiceLabHref,
        practiceLabLabel: m.practiceLabLabel,
      })),
      {
        ...baseItem,
        id: `${bp.joinCode.toLowerCase()}_flashcards`,
        moduleId: assessModId,
        itemType: "FLASHCARDS",
        title:
          lang === "zh"
            ? `主动回忆闪卡组：${bp.courseId} 核心准则与统计阈值（${flashcards.length} 张）`
            : lang === "en"
              ? `Active-Recall Flashcard Deck: ${bp.courseId} Golden Rules & Thresholds (${flashcards.length} cards)`
              : `Bộ Thẻ nhớ Chủ động (Flashcards): Quy tắc Vàng & Ngưỡng Chuẩn ${bp.courseId} (${flashcards.length} thẻ)`,
        summary:
          lang === "zh"
            ? "翻转全部卡片并标记为“已掌握”即可自动完成本项学习活动。"
            : lang === "en"
              ? "Flip and rate all cards as Mastered to auto-complete this active-recall deck."
              : "Lật ôn từng thẻ và đánh dấu 'Đã thuộc' đủ 100% bộ thẻ để tự động hoàn thành mục này.",
        externalUrl: "",
        contentText: "",
        config: { flashcards },
        estimatedMinutes: 15,
        sortOrder: 20,
        dictionarySlugs: allCourseSlugs.slice(0, 4),
      },
      {
        ...baseItem,
        id: `${bp.joinCode.toLowerCase()}_quiz`,
        moduleId: assessModId,
        itemType: "PRACTICE_QUIZ",
        title:
          lang === "zh"
            ? `综合计时测验：${bp.courseId} 方法论诊断考场（${quizQuestions.length} 题）`
            : lang === "en"
              ? `Comprehensive Timed Quiz: ${bp.courseId} Methodological Diagnostics (${quizQuestions.length} Qs)`
              : `Bài Kiểm tra Tính giờ: Chẩn đoán Phương pháp luận ${bp.courseId} (${quizQuestions.length} câu)`,
        summary:
          lang === "zh"
            ? "全屏专注计时测验（及格线 70%），错题自动收录至课程错题本。"
            : lang === "en"
              ? "Full-screen timed exam room (70% passing threshold) with automatic Wrong-Answer Notebook sync."
              : "Phòng thi tập trung toàn màn hình (chuẩn đạt 70%), tự động lưu câu sai vào Sổ câu làm sai.",
        externalUrl: "",
        contentText: "",
        config: {
          questions: quizQuestions,
          passPercent: 70,
          timeLimitMinutes: Math.max(10, quizQuestions.length * 2),
          shuffleQuestions: false,
        },
        estimatedMinutes: Math.max(10, quizQuestions.length * 2),
        sortOrder: 21,
        dictionarySlugs: allCourseSlugs,
      },
      {
        ...baseItem,
        id: `${bp.joinCode.toLowerCase()}_capstone`,
        moduleId: assessModId,
        itemType: "ASSIGNMENT",
        title: pickAcademyTri(lang, bp.assignmentPrompt.title),
        summary: pickAcademyTri(lang, bp.assignmentPrompt.summary),
        externalUrl: "",
        contentText: pickAcademyTri(lang, bp.assignmentPrompt.body),
        config: {
          maxPoints: 10,
          aiPolicyLevel: bp.assignmentPrompt.aiLevel,
          submissionHint: pickAcademyTri(lang, bp.assignmentPrompt.submissionHint),
          rubric,
        },
        estimatedMinutes: 60,
        sortOrder: 22,
        dictionarySlugs: allCourseSlugs.slice(0, 4),
        practiceLabHref: bp.relatedLabs[0]?.href,
        practiceLabLabel: bp.relatedLabs[0]?.label,
      },
    ];

    const announcements: LmsAnnouncement[] = [
      {
        id: `${bp.joinCode.toLowerCase()}_ann_1`,
        classId,
        authorName:
          lang === "zh"
            ? "研究方法学院教务组"
            : lang === "en"
              ? "Research Academy Academic Team"
              : "Ban Học thuật Học viện Nghiên cứu",
        title:
          lang === "zh"
            ? `欢迎进入 #${bp.joinCode} 开放课程 —— 建议联动交互实验室与方法学词典学习`
            : lang === "en"
              ? `Welcome to #${bp.joinCode} — Pair Every Chapter with Interactive Labs & Lexicon Entries`
              : `Chào mừng đến với #${bp.joinCode} — Hãy kết hợp Bài giảng với Phòng Lab & Từ điển Thuật ngữ`,
        content:
          lang === "zh"
            ? "每章讲义底部均配有一键直达的【方法学词典词条】与【交互实训实验室】。完成全课 80% 进度并在计时测验与综合实训中取得 >= 4.0/10 综合成绩，即可在“成绩”或右侧边栏一键导出 PDF 结业证书。"
            : lang === "en"
              ? "Every lecture connects directly to verified Methodology Lexicon entries and hands-on Labs. Reach 80% completion and >= 4.0/10 weighted grade across the Timed Quiz and Capstone Rubric to unlock your printable Academic Completion Certificate."
              : "Mỗi bài giảng đều gắn trực tiếp các mục từ Từ điển Phương pháp luận chuẩn hóa và nút mở Phòng Lab thực hành. Khi đạt từ 80% tiến độ và điểm tổng kết >= 4.0/10, bạn có thể xuất ngay Chứng nhận Hoàn thành Khóa học (PDF).",
        isPinned: true,
        createdAt: now,
      },
    ];

    return {
      lmsClass,
      modules,
      items,
      announcements,
    };
  });
}
