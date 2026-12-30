import type { SupportedLanguage } from "@/lib/i18n";
import type { AcademySectionId } from "@/lib/dictionary-links";

export interface TriText {
  vi: string;
  en: string;
  zh: string;
}

export function pickAcademyTri(lang: SupportedLanguage, text: TriText): string {
  if (lang === "zh") return text.zh;
  if (lang === "en") return text.en;
  return text.vi;
}

export type AcademyLevel = "undergrad" | "masters" | "phd" | "q1-scholar";

export type AcademyParadigm =
  | "foundations"
  | "quantitative"
  | "causal"
  | "qualitative"
  | "synthesis"
  | "publishing";

export interface AcademySectionMeta {
  id: AcademySectionId;
  href: string;
  code: string;
  title: TriText;
  shortLabel: TriText;
  subtitle: TriText;
  metricBadge: TriText;
}

export const ACADEMY_SECTIONS: AcademySectionMeta[] = [
  {
    id: "roadmap",
    href: "/hoc-vien/lo-trinh",
    code: "01",
    shortLabel: {
      vi: "01. Lộ trình Học tập",
      en: "01. Learning Paths",
      zh: "01. 学习路线",
    },
    title: {
      vi: "Lộ trình Học tập & Chẩn đoán Năng lực Nghiên cứu",
      en: "Structured Learning Paths & Research Competency Diagnostic",
      zh: "分层科研学习路线与研究能力诊断",
    },
    subtitle: {
      vi: "4 lộ trình chuẩn hóa từ Khóa luận Đại học, Thạc sĩ, Tiến sĩ đến Công bố Scopus Q1 kết nối trực tiếp hệ thống Lab",
      en: "4 structured tracks from Undergraduate Thesis to Master's, Doctoral, and Scopus Q1 Publication integrated with interactive labs",
      zh: "涵盖本科毕业论文、硕士、博士至 Scopus Q1 发表的 4 条进阶路线，无缝衔接全站交互实验室",
    },
    metricBadge: {
      vi: "4 Cấp độ · Chẩn đoán 5 câu",
      en: "4 Tracks · 5-Q Diagnostic",
      zh: "4 大阶段 · 5 题能力测评",
    },
  },
  {
    id: "courses",
    href: "/hoc-vien/khoa-hoc",
    code: "02",
    shortLabel: {
      vi: "02. Khóa học Mở",
      en: "02. Open Courses",
      zh: "02. 方法课程",
    },
    title: {
      vi: "Các Khóa học Mở về Phương pháp Nghiên cứu Khoa học (LMS v2.2)",
      en: "Open Interactive Courses in Scientific Research Methodology (LMS v2.2)",
      zh: "科学研究方法开放式学术课程体系 (VNEconomics LMS v2.2)",
    },
    subtitle: {
      vi: "12 khóa học mở chuẩn VNEconomics LMS v2.2 (78 chủ đề, 249 hoạt động, Quiz tính giờ, Flashcards, Rubric & Chứng nhận PDF) kèm 8 khóa MIT/Stanford/Harvard",
      en: "12 open courses on VNEconomics LMS v2.2 (78 topics, 249 activities, timed quizzes, flashcards, rubrics & PDF certificates) plus 8 MIT/Stanford/Harvard MOOCs",
      zh: "12 门 VNEconomics LMS v2.2 开放课程（78 个主题、249 项活动、计时测验、闪卡、量表实训与 PDF 证书）及 8 门国际公开课",
    },
    metricBadge: {
      vi: "12 Khóa LMS · 249 Mục · Chứng chỉ",
      en: "12 LMS Courses · 249 Items · Cert",
      zh: "12 门公开课 · 249 项 · 结业证书",
    },
  },
  {
    id: "books",
    href: "/hoc-vien/sach",
    code: "03",
    shortLabel: {
      vi: "03. Thư viện Sách",
      en: "03. Book Library",
      zh: "03. 方法书库",
    },
    title: {
      vi: "Thư viện Sách Kinh điển, Tủ sách Cá nhân & Học liệu Mở Toàn cầu",
      en: "Methodology Book Library, Personal Bookshelf & Open Monograph Hub",
      zh: "研究方法经典书库、个人学术书架与全球开放教材名录",
    },
    subtitle: {
      vi: "24 giáo trình & sách mở kinh điển (chương trọng tâm, trang chi tiết PDP, giỏ trích dẫn APA/BibTeX), Tủ sách Cá nhân kèm Nhiệm vụ Đọc EXP & 12 kho sách OER toàn cầu",
      en: "24 canonical & open-access monographs (must-read chapters, full PDP, APA/BibTeX citation cart), Personal Bookshelf with Daily Reading Quests & 12 global OER repositories",
      zh: "24 部权威教材与开放专著（必读章节、专著详情页、APA/BibTeX 批量引文车）、带每日阅读任务的个人书架及 12 大全球开放教材库",
    },
    metricBadge: {
      vi: "24 Sách · Tủ sách · 12 Kho OER",
      en: "24 Books · Bookshelf · 12 OER",
      zh: "24 部专著 · 个人书架 · 12 开放库",
    },
  },
  {
    id: "practice",
    href: "/hoc-vien/luyen-tap",
    code: "04",
    shortLabel: {
      vi: "04. Đấu trường Luyện tập",
      en: "04. Practice Arena",
      zh: "04. 演练场",
    },
    title: {
      vi: "Đấu trường Luyện tập Phương pháp Nghiên cứu (FSRS-6, Brier & Thi thử)",
      en: "Scientific Methodology Practice Arena (FSRS-6, Brier Calibration & Mock Exam)",
      zh: "科研方法综合演练场（FSRS-6、自信校准与模拟考试）",
    },
    subtitle: {
      vi: "7 chế độ chuẩn khoa học nhận thức: Phiên hôm nay 10 câu, Trắc nghiệm tự tin & Blitz 60s, 8 dạng Bài tính số mới, 8 Case Reviewer 2, Thẻ FSRS-6, Kho câu sai 3 ngày & Thi thử tính giờ",
      en: "7 evidence-based modes: Today's 10-Q session, Confidence Quiz & 60s Blitz, 8 seeded Calculation Problems, 8 Reviewer-2 flaws, FSRS-6 Flashcards, 3-day Mistake Vault & Timed Mock Exam",
      zh: "7 大认知科学实训模式：今日十题、自信测验与 60 秒速答、8 类新数字计算题、8 个审稿挑错、FSRS-6 记忆卡、3 天错题库与限时模考",
    },
    metricBadge: {
      vi: "7 Chế độ · FSRS-6 · Thi thử",
      en: "7 Modes · FSRS-6 · Mock Exam",
      zh: "7 大模式 · FSRS-6 · 模考",
    },
  },
  {
    id: "articles",
    href: "/hoc-vien/bai-viet",
    code: "05",
    shortLabel: {
      vi: "05. Chuyên san AI Nghiên cứu",
      en: "05. AI Research Journal",
      zh: "05. AI 科研专刊",
    },
    title: {
      vi: "Chuyên san Học thuật Chuyên sâu về AI trong Nghiên cứu Khoa học",
      en: "Scholarly Monographs on AI in Scientific Research",
      zh: "人工智能与科学研究方法深度专刊",
    },
    subtitle: {
      vi: "12 chuyên khảo chuẩn Q1/COPE chia 6 chuyên mục (Chính sách NXB, RAG/PRISMA, Prompt tái lập, LLM-as-a-Coder, Silicon Sampling, Red-Team R2 & ESL) chuẩn SEO/AEO/GEO",
      en: "12 Q1/COPE-aligned monographs across 6 categories (Publisher Policies, RAG/PRISMA, Reproducible Prompting, LLM-as-a-Coder, Silicon Sampling, Red-Teaming & ESL) with JSON-LD",
      zh: "12 篇 Q1/COPE 标准专著覆盖 6 大专栏（出版政策、RAG/PRISMA、可复现提示词、LLM 质性编码、硅基样本与审稿模拟），全面遵循 SEO/AEO/GEO 规范",
    },
    metricBadge: {
      vi: "12 Chuyên khảo AI · 6 Chuyên mục",
      en: "12 AI Monographs · 6 Categories",
      zh: "12 篇 AI 专著 · 6 大专栏",
    },
  },
  {
    id: "anatomy",
    href: "/hoc-vien/giai-phau-q1",
    code: "06",
    shortLabel: {
      vi: "06. Giải phẫu Bài Q1",
      en: "06. Q1 Paper Anatomy",
      zh: "06. 顶刊论文解剖",
    },
    title: {
      vi: "Phòng Giải phẫu X-Ray Cấu trúc Bài báo Quốc tế Chuẩn Q1 (6 Khuôn mẫu)",
      en: "Q1 Manuscript X-Ray Dissection Studio (6 Empirical & Review Genres)",
      zh: "Q1 国际顶刊论文 X-Ray 逐段解剖工作室（6 大范式）",
    },
    subtitle: {
      vi: "Mổ xẻ 6 phần IMRaD trên 6 khuôn mẫu Q1 (SEM, DID/IV, Gioia, SLR, Thí nghiệm Đa nghiên cứu, Hỗn hợp fsQCA) kèm so sánh Bad vs Q1, bảng biểu bắt buộc, bản đồ 15 phút Editor & xuất khung .md",
      en: "Dissect 6 IMRaD sections across 6 Q1 genres (SEM, DID/IV, Gioia, SLR, Multi-Study Experiments, Mixed/fsQCA) with prose diffs, mandatory exhibits, 15-min editor triage & .md export",
      zh: "覆盖 6 大 Q1 范式（SEM、因果计量、Gioia、系统综述、多研究实验、混合与 fsQCA）的 36 模块解剖，含范句对比、必备图表、主编 15 分钟初审路线图与骨架导出",
    },
    metricBadge: {
      vi: "6 Khuôn mẫu Q1 · 36 Trạm X-Ray",
      en: "6 Q1 Genres · 36 X-Ray Stations",
      zh: "6 大顶刊范式 · 36 个解剖模块",
    },
  },
  {
    id: "templates",
    href: "/hoc-vien/mau-bieu",
    code: "07",
    shortLabel: {
      vi: "07. Mẫu biểu & Bảo vệ",
      en: "07. Templates & Viva",
      zh: "07. 模板与答辩",
    },
    title: {
      vi: "Xưởng 9 Mẫu biểu Cá nhân hóa, Rubric Tự Kiểm toán & Tập Bảo vệ 90 Giây",
      en: "9 Customizable Research Templates, Readiness Rubric & 90s Mock Viva Studio",
      zh: "9 套可定制科研模板、自查量表与 90 秒限时答辩模拟工作室",
    },
    subtitle: {
      vi: "9 mẫu chuẩn tự động điền thông tin (Đề cương, OSF PAP, IRB, CRediT + AI Disclosure, R&R, 12 Slide), Rubric 12 mục xuất báo cáo & 14 câu hỏi bảo vệ tính giờ 90s",
      en: "9 auto-fill Markdown templates (Proposal, OSF PAP, IRB, CRediT + AI Disclosure, R&R, 12-Slide Deck), exportable 12-item Rubric & 14-question 90s Mock Viva",
      zh: "9 套可在线填充模板（含 OSF 预注册、IRB、CRediT 与 AI 披露、12 页答辩脚本）、可导出 12 项自查量表与 14 题 90 秒模拟答辩",
    },
    metricBadge: {
      vi: "9 Mẫu · Rubric 100đ · 14 Viva 90s",
      en: "9 Templates · Rubric · 14 Viva 90s",
      zh: "9 套模板 · 自查量表 · 14 题 90s 答辩",
    },
  },
];

export const LEVEL_LABELS: Record<AcademyLevel, TriText> = {
  undergrad: {
    vi: "Đại học & Khóa luận",
    en: "Undergraduate & Honors Thesis",
    zh: "本科科研与毕业论文",
  },
  masters: {
    vi: "Cao học & Luận văn Thạc sĩ",
    en: "Master's Thesis",
    zh: "硕士学位论文",
  },
  phd: {
    vi: "Nghiên cứu sinh Tiến sĩ",
    en: "Doctoral Dissertation (PhD)",
    zh: "博士学位论文",
  },
  "q1-scholar": {
    vi: "Công bố Quốc tế Scopus Q1 / SSCI",
    en: "Scopus Q1 / SSCI Publication",
    zh: "Scopus Q1 / SSCI 顶刊发表",
  },
};

export const PARADIGM_LABELS: Record<AcademyParadigm, TriText> = {
  foundations: {
    vi: "Triết lý & Thiết kế Nền tảng",
    en: "Philosophy & Research Design",
    zh: "科学哲学与研究设计",
  },
  quantitative: {
    vi: "Định lượng, Thang đo & SEM",
    en: "Quantitative, Psychometrics & SEM",
    zh: "定量测量与结构方程 (SEM)",
  },
  causal: {
    vi: "Kinh tế lượng & Suy luận Nhân quả",
    en: "Econometrics & Causal Inference",
    zh: "计量经济学与因果推断",
  },
  qualitative: {
    vi: "Nghiên cứu Định tính & Hỗn hợp",
    en: "Qualitative & Mixed Methods",
    zh: "质性研究与混合方法",
  },
  synthesis: {
    vi: "Tổng quan Hệ thống & Trắc lượng",
    en: "Systematic Review & Bibliometrics",
    zh: "系统综述与文献计量",
  },
  publishing: {
    vi: "Viết Học thuật, Phản biện & Đạo đức",
    en: "Academic Writing, Peer Review & Ethics",
    zh: "学术写作、审稿回复与科研伦理",
  },
};

export interface LearningPathStep {
  stepNumber: number;
  title: TriText;
  objective: TriText;
  deliverable: TriText;
  dictionarySlugs: string[];
  academyActionHref: string;
  academyActionLabel: TriText;
  labHref: string;
  labLabel: TriText;
}

export interface LearningPathTrack {
  id: AcademyLevel;
  durationWeeks: string;
  targetAudience: TriText;
  finalOutcome: TriText;
  coreSkills: TriText[];
  recommendedCourseIds: string[];
  recommendedBookIds: string[];
  steps: LearningPathStep[];
}

export const LEARNING_PATHS: LearningPathTrack[] = [
  {
    id: "undergrad",
    durationWeeks: "8–12",
    targetAudience: {
      vi: "Sinh viên năm 3–4 làm Nghiên cứu khoa học sinh viên (NCKH), chuyên đề tốt nghiệp hoặc khóa luận cử nhân",
      en: "Junior/Senior undergraduates completing student research competitions or an honors bachelor's thesis",
      zh: "准备大学生科研立项或撰写本科毕业论文的高年级本科生",
    },
    finalOutcome: {
      vi: "Hoàn thành Đề cương chuẩn mực, thu thập & làm sạch dữ liệu khảo sát/thứ cấp không dính lỗi cơ bản, bảo vệ xuất sắc trước hội đồng khoa",
      en: "Deliver a coherent research proposal, collect and clean survey/secondary data free of fatal flaws, and defend confidently",
      zh: "完成逻辑严密的开题报告，规范收集并清洗问卷或二手数据，顺利通过院系答辩",
    },
    coreSkills: [
      {
        vi: "Chuyển hóa chủ đề thực tiễn thành Câu hỏi Nghiên cứu khả thi theo tiêu chuẩn FINER",
        en: "Translate broad practical topics into feasible FINER research questions",
        zh: "运用 FINER 标准将宽泛现实话题转化为可执行的研究问题",
      },
      {
        vi: "Kế thừa thang đo gốc chuẩn quốc tế (không tự bịa câu hỏi Likert thiếu kiểm định)",
        en: "Adapt validated measurement scales rather than inventing unvalidated Likert items",
        zh: "规范改编国际成熟测量量表，杜绝凭主观臆造未验证问卷题项",
      },
      {
        vi: "Kiểm định Cronbach's Alpha, EFA/CFA, hồi quy OLS hoặc PLS-SEM cơ bản và trình bày chuẩn APA 7th",
        en: "Run reliability, factor analysis, OLS or baseline PLS-SEM and report in APA 7th format",
        zh: "掌握信效度检验、多元回归或基础 PLS-SEM，并按 APA 7th 格式规范报告",
      },
    ],
    recommendedCourseIds: ["course-foundations-design", "course-survey-pls-sem"],
    recommendedBookIds: ["saunders-2023", "bhattacherjee-2012", "hair-pls-2022"],
    steps: [
      {
        stepNumber: 1,
        title: {
          vi: "Định hình Đề tài, Lược khảo Tài liệu & Khung Khái niệm",
          en: "Topic Scoping, Literature Search & Conceptual Framework",
          zh: "选题聚焦、文献检索与概念模型构建",
        },
        objective: {
          vi: "Phân biệt câu hỏi quản trị với câu hỏi nghiên cứu học thuật; tìm 25–40 bài báo gốc có bình duyệt để dựng mô hình giả thuyết.",
          en: "Distinguish managerial problems from academic research questions and synthesize 25–40 peer-reviewed papers into hypotheses.",
          zh: "区分管理实践问题与学术研究问题，精读 25–40 篇同行评审文献并构建假设模型。",
        },
        deliverable: {
          vi: "Đề cương Khóa luận (Chương 1 & Chương 2) + Bảng tổng hợp thang đo gốc",
          en: "Thesis Proposal (Chapters 1–2) + Validated Construct & Scale Matrix",
          zh: "开题报告（第 1–2 章）及成熟构念量表来源对照表",
        },
        dictionarySlugs: ["research-proposal", "research-gap", "finer-criteria"],
        academyActionHref: "/hoc-vien/mau-bieu",
        academyActionLabel: {
          vi: "Lấy Mẫu Đề cương",
          en: "Get Proposal Template",
          zh: "获取开题报告模板",
        },
        labHref: "/mo-phong",
        labLabel: {
          vi: "Thực hành tại Lab Mô phỏng 8 bước",
          en: "Practice in 8-Step Simulation Lab",
          zh: "前往 8 步科研全流程模拟器",
        },
      },
      {
        stepNumber: 2,
        title: {
          vi: "Tính Cỡ mẫu Tiền định & Thiết kế Bảng hỏi Chống Nhiễu",
          en: "A-Priori Sample Size & Bias-Resistant Questionnaire Design",
          zh: "事前样本量计算与防偏差问卷设计",
        },
        objective: {
          vi: "Tính cỡ mẫu tối thiểu bằng Power Analysis (tránh quy tắc 5× lỗi thời) và cài câu hỏi gạn lọc chú ý (Attention Check).",
          en: "Compute minimum required N via statistical power analysis and embed attention checks and back-translation.",
          zh: "基于统计功效计算最小样本量（告别过时的经验法则），嵌入注意力检验题与回译流程。",
        },
        deliverable: {
          vi: "Bảng hỏi khảo sát đã Pilot (n = 30) & thuyết minh chọn mẫu",
          en: "Pilot-tested questionnaire (n = 30) & sampling justification",
          zh: "完成预测试（n = 30）的正式问卷与抽样设计说明",
        },
        dictionarySlugs: [
          "sample-size-determination-via-power-analysis",
          "attention-check-instructed-response-item",
        ],
        academyActionHref: "/hoc-vien/khoa-hoc",
        academyActionLabel: {
          vi: "Học Khóa Khảo sát & SEM",
          en: "Open Survey & SEM Course",
          zh: "学习问卷与 SEM 课程",
        },
        labHref: "/phuong-phap-nghien-cuu/tinh-co-mau",
        labLabel: {
          vi: "Mở Máy tính Cỡ mẫu G*Power",
          en: "Open Sample Size Calculator",
          zh: "打开 G*Power 样本量计算器",
        },
      },
      {
        stepNumber: 3,
        title: {
          vi: "Làm sạch Dữ liệu, Kiểm định Mô hình & Chuẩn bị Bảo vệ",
          en: "Data Screening, Model Estimation & Viva Defense Prep",
          zh: "数据清洗、模型检验与毕业答辩演练",
        },
        objective: {
          vi: "Loại phiếu trả lời thẳng hàng (Straightlining), kiểm tra VIF, Cronbach's Alpha, HTMT và luyện trả lời hội đồng.",
          en: "Screen out straightlining, audit VIF, Cronbach's alpha, and HTMT, and rehearse committee defense questions.",
          zh: "剔除直线敷衍作答，核验 VIF、信度与 HTMT 判别效度，演练答辩高频提问。",
        },
        deliverable: {
          vi: "Bảng kết quả chuẩn APA 7th + Slide bảo vệ khóa luận",
          en: "APA 7th statistical tables + Thesis defense deck",
          zh: "符合 APA 7th 规范的统计结果表与答辩陈述方案",
        },
        dictionarySlugs: ["cronbachs-alpha", "discriminant-validity-htmt"],
        academyActionHref: "/hoc-vien/luyen-tap",
        academyActionLabel: {
          vi: "Luyện Trắc nghiệm & Bảo vệ",
          en: "Practice Quiz & Viva Q&A",
          zh: "进入题库与答辩问答实训",
        },
        labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
        labLabel: {
          vi: "Quét dữ liệu tại Lab Kiểm toán CSV",
          en: "Audit Data in CSV Forensic Lab",
          zh: "使用 CSV 数据法医审计工具",
        },
      },
    ],
  },
  {
    id: "masters",
    durationWeeks: "14–20",
    targetAudience: {
      vi: "Học viên Cao học (Thạc sĩ định hướng Nghiên cứu hoặc Ứng dụng) cần mô hình có biến trung gian, điều tiết hoặc dữ liệu hỗn hợp",
      en: "Master's candidates designing empirical theses with mediation, moderation, panel data, or mixed-methods integration",
      zh: "需要构建中介、调节、面板数据或混合方法模型的学术型与应用型硕士研究生",
    },
    finalOutcome: {
      vi: "Luận văn Thạc sĩ chặt chẽ về khung lý thuyết, kiểm soát được Common Method Bias / đa cộng tuyến, đủ chất lượng nâng cấp thành bài báo hội thảo quốc tế hoặc tạp chí HĐGSNN / Scopus",
      en: "A theoretically grounded Master's thesis controlling CMB and model assumptions, ready for international conference or journal submission",
      zh: "产出理论扎实、严格控制共同方法偏差的高质量硕士论文，具备转化发表国际会议或核心期刊的潜力",
    },
    coreSkills: [
      {
        vi: "Tích hợp Lý thuyết nền (Grand/Mid-range Theory) giải thích cơ chế nhân quả thay vì chỉ liệt kê giả thuyết rời rạc",
        en: "Anchor every hypothesis in an overarching theoretical mechanism rather than ad-hoc empirical correlations",
        zh: "运用中层或核心理论阐明变量间作用机制，避免拼凑缺乏理论根基的孤立假设",
      },
      {
        vi: "Thực hiện thành thạo Bootstrap gián tiếp (Mediation), Tương tác Điều tiết (Moderation / Floodlight) hoặc Hồi quy Dữ liệu Bảng (FE/RE)",
        en: "Execute bootstrapped mediation, moderated interaction slopes, or panel fixed/random effects models",
        zh: "熟练执行 Bootstrap 中介检验、调节简单斜率分析或面板固定/随机效应回归",
      },
      {
        vi: "Kiểm định tính bất biến đo lường (MICOM/MGA) hoặc kiểm soát Common Method Bias bằng thiết kế và thống kê",
        en: "Apply procedural and statistical Common Method Bias controls and multi-group invariance checks",
        zh: "实施程序性与统计性共同方法偏差（CMB）控制及跨群组测量不变性检验",
      },
    ],
    recommendedCourseIds: [
      "course-foundations-design",
      "course-survey-pls-sem",
      "course-slr-prisma",
    ],
    recommendedBookIds: ["creswell-2023", "hair-pls-2022", "kline-sem-2023", "wooldridge-2020"],
    steps: [
      {
        stepNumber: 1,
        title: {
          vi: "Tổng quan Hệ thống (Mini-SLR) & Định vị Khoảng trống Lý thuyết",
          en: "Structured Literature Synthesis & Theoretical Gap Positioning",
          zh: "系统化文献梳理与理论空白精准定位",
        },
        objective: {
          vi: "Dùng truy vấn Boolean và ma trận khái niệm (TCCM / ADO) để chứng minh khoảng trống cơ chế hoặc điều kiện biên.",
          en: "Use Boolean queries and TCCM/ADO synthesis matrices to isolate a mechanism or boundary-condition gap.",
          zh: "利用布尔检索与 TCCM/ADO 矩阵锁定作用机制空白或边界条件冲突。",
        },
        deliverable: {
          vi: "Chương Tổng quan Tài liệu có Sơ đồ PRISMA rút gọn & Mô hình Trung gian – Điều tiết",
          en: "Literature Review chapter with PRISMA flow & Moderated-Mediation framework",
          zh: "附带 PRISMA 筛选流程与有调节的中介模型之文献综述章节",
        },
        dictionarySlugs: [
          "systematic-literature-review",
          "conceptual-framework-vs-theoretical-framework",
        ],
        academyActionHref: "/hoc-vien/bai-viet",
        academyActionLabel: {
          vi: "Đọc Chuyên khảo Gap & Mediator",
          en: "Read Gap & Mediation Essays",
          zh: "阅读研究空白与中介调节专栏",
        },
        labHref: "/research-lab",
        labLabel: {
          vi: "Mở Research Lab (Boolean & PRISMA)",
          en: "Open Research Lab (PRISMA)",
          zh: "打开系统综述实验室 (PRISMA)",
        },
      },
      {
        stepNumber: 2,
        title: {
          vi: "Lựa chọn Kiểm định Chính xác & Kiểm soát CMB / Giả định Mô hình",
          en: "Exact Test Selection, CMB Remedies & Assumption Diagnostics",
          zh: "统计检验精准匹配、CMB 控制与前提假设诊断",
        },
        objective: {
          vi: "Đối chiếu CB-SEM vs PLS-SEM hoặc FE vs RE vs GMM; triển khai kiểm soát CMB tiền thu thập và kiểm định Kock (2015) Full Collinearity VIF.",
          en: "Compare CB-SEM vs PLS-SEM or FE vs RE; implement ex-ante CMB separation and ex-post Full Collinearity VIF checks.",
          zh: "严谨对比 CB-SEM 与 PLS-SEM 或面板估计量，落实事前程序隔离与事后全共线性 VIF 检验。",
        },
        deliverable: {
          vi: "Chương Phương pháp Nghiên cứu hoàn chỉnh kèm kiểm định độ tin cậy & giá trị hội tụ/phân biệt",
          en: "Defensible Methodology chapter with convergent/discriminant validity & CMB diagnostics",
          zh: "论证严密的研究方法章节（含聚敛效度、区分效度及 CMB 诊断报告）",
        },
        dictionarySlugs: ["common-method-bias", "partial-least-squares-sem-pls-sem"],
        academyActionHref: "/hoc-vien/luyen-tap",
        academyActionLabel: {
          vi: "Thử sức Bắt lỗi Phương pháp",
          en: "Try Flaw-Spotting Cases",
          zh: "挑战方法论挑错案例",
        },
        labHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
        labLabel: {
          vi: "Tra Cây Quyết định 21 Kiểm định",
          en: "Use 21-Test Decision Tree",
          zh: "使用 21 项统计检验决策树",
        },
      },
      {
        stepNumber: 3,
        title: {
          vi: "Phân tích Sâu (PLSpredict / Robustness) & Hoàn thiện Bản thảo",
          en: "Out-of-Sample Prediction, Robustness & Manuscript Polish",
          zh: "样本外预测评估、稳健性检验与论文定稿",
        },
        objective: {
          vi: "Bổ sung đánh giá năng lực dự báo ngoài mẫu (PLSpredict) hoặc kiểm định phi tuyến/nhóm phụ để nâng tầm luận văn.",
          en: "Add out-of-sample predictive checks (PLSpredict) or subgroup robustness to elevate analytical rigor.",
          zh: "补充样本外预测检验（PLSpredict）或子样本稳健性分析，显著提升论文方法学含金量。",
        },
        deliverable: {
          vi: "Luận văn hoàn chỉnh đạt ≥ 85/100 điểm Rubric Tự Kiểm toán",
          en: "Complete thesis scoring >= 85/100 on the Pre-Submission Rubric",
          zh: "自查量表得分 >= 85/100 的高质量硕士学位论文定稿",
        },
        dictionarySlugs: ["mediating-variable", "moderating-variable"],
        academyActionHref: "/hoc-vien/mau-bieu",
        academyActionLabel: {
          vi: "Chấm điểm bằng Rubric 12 mục",
          en: "Score with 12-Item Rubric",
          zh: "使用 12 项自查量表评分",
        },
        labHref: "/tap-chi",
        labLabel: {
          vi: "Tra cứu Tạp chí HĐGSNN & Scopus",
          en: "Verify Scopus & National Journals",
          zh: "检索核验目标学术期刊",
        },
      },
    ],
  },
  {
    id: "phd",
    durationWeeks: "36–52+",
    targetAudience: {
      vi: "Nghiên cứu sinh Tiến sĩ (PhD Candidates) xây dựng luận án đa nghiên cứu (3-Essay hoặc Monograph), phát triển thang đo mới hoặc thiết kế định danh nhân quả",
      en: "Doctoral candidates crafting a 3-essay or monograph dissertation involving theory building, scale development, or causal identification",
      zh: "攻读博士学位的研究生，致力于三篇论文制或专著型博士论文、新量表开发、理论构建或严格因果识别",
    },
    finalOutcome: {
      vi: "Luận án Tiến sĩ có đóng góp lý thuyết nguyên bản (Original Theoretical Contribution), kết hợp đa phương pháp hoặc chuỗi thực nghiệm/dữ liệu dọc, vượt qua phản biện độc lập khắt khe",
      en: "A dissertation demonstrating original theoretical contribution via multi-study, longitudinal, experimental, or causal econometric evidence",
      zh: "具备原创性理论贡献的博士学位论文，融合多研究设计、纵向追踪或准实验因果识别，经得起严苛盲审",
    },
    coreSkills: [
      {
        vi: "Định vị lập trường Triết học Khoa học (Positivism, Critical Realism, Interpretivism, Pragmatism) nhất quán với bản thể luận và phương pháp luận",
        en: "Align ontology, epistemology, and methodology across Positivism, Critical Realism, Interpretivism, or Pragmatism",
        zh: "在本体论、认识论与方法论层面实现实证主义、批判实在论、阐释主义或实用主义的内在一致",
      },
      {
        vi: "Làm chủ Chiến lược Định danh Nhân quả (DAGs, IV/2SLS, Staggered DID, RDD, Thực nghiệm 2×2 đa nghiên cứu) hoặc Định tính Quy nạp Gioia",
        en: "Master causal identification (DAGs, 2SLS, Staggered DID, RDD, multi-study experiments) or Gioia inductive theory building",
        zh: "精通因果识别策略（DAG、2SLS、交错 DID、断点回归、多实验链条）或 Gioia 归纳式理论构建",
      },
      {
        vi: "Phát triển & chuẩn hóa thang đo mới (DeVellis 8 bước, CVI, EFA -> CFA -> IRT, bất biến đo lường đa nhóm)",
        en: "Execute full psychometric scale development (DeVellis 8-step, CVI, Parallel Analysis, CFA, IRT, invariance)",
        zh: "完整执行心理测量学量表开发八步法（内容效度 CVI、平行分析、CFA、IRT 与跨群组不变性）",
      },
    ],
    recommendedCourseIds: [
      "course-causal-econometrics",
      "course-qualitative-gioia",
      "course-experimental-design",
      "course-q1-publishing-rr",
    ],
    recommendedBookIds: [
      "angrist-pischke-2009",
      "cunningham-mixtape-2021",
      "devellis-2021",
      "yin-2018",
      "shadish-cook-campbell-2002",
    ],
    steps: [
      {
        stepNumber: 1,
        title: {
          vi: "Kiến trúc Luận án 3 Bài báo & Sơ đồ Nhân quả DAG",
          en: "Three-Paper Dissertation Architecture & Causal DAG Audit",
          zh: "三篇论文制博士架构设计与因果图 (DAG) 审计",
        },
        objective: {
          vi: "Thiết kế 3 nghiên cứu bổ trợ nhau (vd: Bài 1 SLR/Định tính khám phá -> Bài 2 Khảo sát dọc/Thang đo -> Bài 3 Thực nghiệm/Kinh tế lượng nhân quả) và khóa các đường đi gây nhiễu (Backdoor paths).",
          en: "Architect 3 complementary studies (e.g., SLR/Qualitative -> Scale/Longitudinal Survey -> Causal Experiment/DID) and audit DAG backdoor paths.",
          zh: "规划三项互补子研究（如综述/质性探索 -> 纵向调查/量表 -> 因果实验/准实验），并通过 DAG 阻断后门混杂路径。",
        },
        deliverable: {
          vi: "Thuyết minh Tổng thể Luận án Tiến sĩ (Dissertation Prospectus) & Tiền đăng ký OSF",
          en: "Approved Dissertation Prospectus & OSF / AsPredicted Preregistration",
          zh: "博士论文开题总方案（Prospectus）及 OSF 预注册档案",
        },
        dictionarySlugs: [
          "research-onion",
          "critical-realism",
          "preregistration",
        ],
        academyActionHref: "/hoc-vien/khoa-hoc",
        academyActionLabel: {
          vi: "Học Khóa Nhân quả & Định tính",
          en: "Study Causal & Qualitative Courses",
          zh: "进修因果推断与质性研究课程",
        },
        labHref: "/phuong-phap-nghien-cuu/so-do-dag",
        labLabel: {
          vi: "Vẽ & Kiểm toán Sơ đồ Nhân quả DAG",
          en: "Audit Identification in Causal DAG Lab",
          zh: "在因果 DAG 实验室验证识别策略",
        },
      },
      {
        stepNumber: 2,
        title: {
          vi: "Triển khai Đa Nghiên cứu, Thực nghiệm hoặc Kinh tế lượng Hiện đại",
          en: "Multi-Study Execution: Experiments, Staggered DID, or Gioia Coding",
          zh: "多研究推进：系列实验、交错双重差分或 Gioia 三阶编码",
        },
        objective: {
          vi: "Vận hành thí nghiệm kiểm chứng cơ chế (Libby Boxes, cỡ mẫu tương tác 16×) hoặc ước lượng Callaway & Sant'Anna DID / System GMM / fsQCA.",
          en: "Run mechanism experiments (Libby Boxes, 16x interaction power) or heterogeneity-robust DID, System GMM, or configurational fsQCA.",
          zh: "执行机制验证实验（Libby 效度框图、16 倍交互样本量）或异质性稳健 DID、系统 GMM 与组态分析。",
        },
        deliverable: {
          vi: "Bộ mã tái lập (R / Stata / Python) + Phụ lục Kiểm định Độ nhạy (Sensitivity Bounds)",
          en: "Reproducible R/Stata/Python replication package + Sensitivity Appendices",
          zh: "可复现 R/Stata/Python 代码包与敏感性边界检验附录",
        },
        dictionarySlugs: ["endogeneity", "difference-in-differences", "gioia-methodology"],
        academyActionHref: "/hoc-vien/sach",
        academyActionLabel: {
          vi: "Tra Tủ sách Kinh tế lượng & Thực nghiệm",
          en: "Consult Econometrics & Design Books",
          zh: "查阅计量与实验经典专著",
        },
        labHref: "/thi-nghiem",
        labLabel: {
          vi: "Thiết kế tại Studio Thí nghiệm KHXH",
          en: "Design in Social Experiment Studio",
          zh: "进入社会科学实验设计工作室",
        },
      },
      {
        stepNumber: 3,
        title: {
          vi: "Bảo vệ Luận án Cấp Trường & Chuyển hóa Công bố Quốc tế",
          en: "Doctoral Viva Voce Defense & Q1 Journal Conversion",
          zh: "博士论文正式答辩与国际顶刊转化投稿",
        },
        objective: {
          vi: "Chuẩn bị lập luận bảo vệ đóng góp lý thuyết gốc trước 5–7 phản biện và tách từng chương thành bản thảo tạp chí Q1/Q2.",
          en: "Defend original theoretical contributions before external examiners and unbundle dissertation chapters into Q1/Q2 submissions.",
          zh: "面向校内外盲审与答辩委员清晰论证原创理论贡献，并将子章节拆解转化为 Q1/Q2 期刊投稿。",
        },
        deliverable: {
          vi: "Luận án Tiến sĩ bảo vệ thành công & 1–2 bản thảo đang bình duyệt Scopus/SSCI",
          en: "Successfully defended PhD dissertation & 1–2 under-review SSCI/Scopus papers",
          zh: "通过答辩的博士学位论文及 1–2 篇在审 SSCI/Scopus 论文",
        },
        dictionarySlugs: ["falsificationism", "rebuttal-response-to-reviewers"],
        academyActionHref: "/hoc-vien/giai-phau-q1",
        academyActionLabel: {
          vi: "Soi Giải phẫu Bài báo Q1",
          en: "Inspect Q1 Paper Anatomy",
          zh: "对照 Q1 顶刊论文解剖台",
        },
        labHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
        labLabel: {
          vi: "Mô phỏng Phản biện tại Studio R2",
          en: "Simulate Defense in R2 Studio",
          zh: "在 R2 审稿答辩工作室模拟质询",
        },
      },
    ],
  },
  {
    id: "q1-scholar",
    durationWeeks: "Continuous",
    targetAudience: {
      vi: "Giảng viên đại học, nghiên cứu viên sau tiến sĩ (Postdoc) và nhóm nghiên cứu hướng tới công bố Scopus Q1, WoS SSCI/SCIE, ABDC A*/A, ABS 3/4",
      en: "Faculty members, postdoctoral fellows, and research teams targeting Scopus Q1, Web of Science SSCI/SCIE, ABDC A*/A, and ABS 3/4 journals",
      zh: "致力于发表 Scopus Q1、WoS SSCI/SCIE、ABDC A*/A 与 ABS 3/4 星国际期刊的高校教师与博士后学者",
    },
    finalOutcome: {
      vi: "Bản thảo vượt qua vòng sàng lọc Desk-Reject của Tổng biên tập, xử lý thuyết phục các vòng Major Revision (R&R) và tuân thủ chuẩn Open Science / AI Governance",
      en: "Manuscripts that clear Editor-in-Chief desk screening, navigate Major Revision rounds persuasively, and meet Open Science & AI Governance mandates",
      zh: "手稿顺利通过主编初审（免于 Desk-Reject），高效攻克大修（Major Revision）审稿意见，全面符合开放科学与 AI 合规披露准则",
    },
    coreSkills: [
      {
        vi: "Viết Mở bài theo cấu trúc Hook – Tension – Theoretical Gap – Contribution trong đúng 3–4 trang đầu để vượt ải Desk-Reject",
        en: "Craft a 3-page Hook–Tension–Gap–Contribution introduction that survives 15-minute Editor-in-Chief screening",
        zh: "在开篇 3 页内精准完成“切入—理论张力—文献空白—核心贡献”四步论证，跨越主编初审关",
      },
      {
        vi: "Thiết kế chuỗi Kiểm định Độ vững (Robustness Checks: ước lượng thay thế, Placebo test, HonestDiD, Gaussian Copula, Endogeneity IV)",
        en: "Build bulletproof Robustness & Sensitivity sections (placebo tests, HonestDiD, Gaussian Copula, alternative estimators)",
        zh: "构建无懈可击的稳健性与敏感性检验体系（安慰剂检验、HonestDiD、高斯 Copula、替换估计量）",
      },
      {
        vi: "Quản trị AI có trách nhiệm (CRediT, AI Disclosure APA/Elsevier, Statcheck, kiểm tra trung thực trích dẫn)",
        en: "Enforce responsible AI governance (CRediT roles, publisher AI disclosures, Statcheck consistency, citation faithfulness)",
        zh: "严格执行负责任 AI 科研治理（CRediT 贡献声明、出版商 AI 披露、Statcheck 核验与引文忠实度审计）",
      },
    ],
    recommendedCourseIds: [
      "course-causal-econometrics",
      "course-experimental-design",
      "course-q1-publishing-rr",
    ],
    recommendedBookIds: [
      "huntington-klein-2022",
      "cunningham-mixtape-2021",
      "higgins-cochrane-2023",
      "apa-manual-2020",
    ],
    steps: [
      {
        stepNumber: 1,
        title: {
          vi: "Khớp Tạp chí Mục tiêu & Kiểm tra Chống Tạp chí Săn mồi / Bị loại Scopus",
          en: "Journal Fit Calibration & Delisted / Predatory Journal Screening",
          zh: "目标期刊匹配度校准与剔除/掠夺性期刊排查",
        },
        objective: {
          vi: "Xác minh trạng thái Scopus/SSCI/ABDC mới nhất, đọc 5 bài gần nhất trên tạp chí mục tiêu để căn chỉnh cuộc đối thoại lý thuyết.",
          en: "Verify active Scopus/SSCI/ABDC indexing and study 5 recent target-journal articles to join its ongoing conversation.",
          zh: "核验目标期刊最新 Scopus/SSCI/ABDC 收录状态，研读该刊近期 5 篇代表作以对齐学术对话语境。",
        },
        deliverable: {
          vi: "Danh sách 3 tạp chí mục tiêu (Target / Fallback 1 / Fallback 2) + Cover Letter",
          en: "3-tier journal submission strategy + tailored Editor Cover Letter",
          zh: "三级目标期刊梯队清单及定制化主编投稿信（Cover Letter）",
        },
        dictionarySlugs: ["desk-rejection-desk-reject", "publication-bias"],
        academyActionHref: "/hoc-vien/giai-phau-q1",
        academyActionLabel: {
          vi: "Phân tích Cấu trúc Bài Q1 Mẫu",
          en: "Analyze Q1 Manuscript Anatomy",
          zh: "剖析 Q1 顶刊论文范式",
        },
        labHref: "/tap-chi",
        labLabel: {
          vi: "Thẩm định 31.700+ Tạp chí tại /tap-chi",
          en: "Verify 31,700+ Journals in Verifier",
          zh: "使用 31,700+ 国际期刊核验系统",
        },
      },
      {
        stepNumber: 2,
        title: {
          vi: "Tổng Kiểm toán Trước Nộp (Statcheck, Trích dẫn & Khai báo AI)",
          en: "Pre-Submission Forensic Audit (Statcheck, Citations & AI Disclosure)",
          zh: "投稿前综合法医审计（Statcheck、引文核验与 AI 合规披露）",
        },
        objective: {
          vi: "Rà soát khớp số liệu p-value theo bậc tự do, xác thực DOI từng tài liệu tham khảo và đính kèm tuyên bố AI chuẩn NXB.",
          en: "Audit test-statistic/p-value consistency, verify every reference DOI live, and attach publisher-compliant AI disclosure.",
          zh: "全面核查统计量与 p 值一致性，逐条校验参考文献 DOI 真实性，生成符合出版商规范的 AI 声明。",
        },
        deliverable: {
          vi: "Gói Bản thảo Sạch Lỗi Kỹ thuật + Tuyên bố CRediT & AI Disclosure",
          en: "Audit-clean manuscript package + CRediT & AI Disclosure statements",
          zh: "零技术硬伤投稿包及标准化 CRediT 与 AI 披露声明",
        },
        dictionarySlugs: [
          "manuscript-pre-submission-audit",
          "statcheck-statistical-consistency",
          "jars-quant-reporting-standards",
        ],
        academyActionHref: "/hoc-vien/mau-bieu",
        academyActionLabel: {
          vi: "Chạy Bảng kiểm Chống Desk-Reject",
          en: "Run Anti-Desk-Reject Checklist",
          zh: "执行防直接拒稿自查清单",
        },
        labHref: "/ai-nghien-cuu/cam-nang",
        labLabel: {
          vi: "Quét Bản thảo tại Trạm Kiểm toán AI",
          en: "Audit Manuscript in AI Audit Suite",
          zh: "前往 AI 投稿前审计工作台",
        },
      },
      {
        stepNumber: 3,
        title: {
          vi: "Điều phối Chiến lược Major Revision & Ma trận Trả lời Phản biện (R&R)",
          en: "Navigating Major Revision & Point-by-Point Rebuttal Matrix",
          zh: "攻克大修意见（Major Revision）与逐点审稿回复矩阵",
        },
        objective: {
          vi: "Phân loại từng bình luận của Reviewer 1/2/3, chạy kiểm định bổ sung và trình bày bảng đối chiếu thay đổi rõ ràng từng dòng.",
          en: "Triage every reviewer comment, run requested sensitivity checks, and present a courteous, evidence-backed rebuttal matrix.",
          zh: "拆解审稿人每条质询，补充实证稳健性检验，撰写礼貌、严谨且标明修改位置的逐点回复矩阵。",
        },
        deliverable: {
          vi: "Tài liệu Response to Reviewers (R&R) chuẩn Q1 & Bản thảo R1 chấp nhận đăng",
          en: "Q1-grade Response-to-Reviewers document & Revised R1 manuscript",
          zh: "高水准审稿回复信（R&R）与修订版手稿",
        },
        dictionarySlugs: ["rebuttal-response-to-reviewers", "imrad-structure"],
        academyActionHref: "/hoc-vien/bai-viet",
        academyActionLabel: {
          vi: "Đọc Cẩm nang Chiến thuật R&R",
          en: "Read R&R Strategy Essay",
          zh: "阅读审稿回复策略专栏",
        },
        labHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
        labLabel: {
          vi: "Soạn Ma trận R&R tại Studio Phương pháp",
          en: "Draft Rebuttal in R2 Methods Studio",
          zh: "前往研究方法与审稿答辩工作室",
        },
      },
    ],
  },
];

export interface DiagnosticQuestion {
  id: string;
  question: TriText;
  options: {
    label: TriText;
    scoreByTrack: Record<AcademyLevel, number>;
  }[];
}

export const COMPETENCY_DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "diag-1",
    question: {
      vi: "1. Mục tiêu học thuật trọng tâm hiện tại của bạn là gì?",
      en: "1. What is your primary scholarly milestone right now?",
      zh: "1. 您当前最核心的学术研究目标是什么？",
    },
    options: [
      {
        label: {
          vi: "Hoàn thành đề tài NCKH sinh viên hoặc Khóa luận tốt nghiệp Đại học",
          en: "Completing an undergraduate research project or honors thesis",
          zh: "完成大学生科研项目或本科毕业论文",
        },
        scoreByTrack: { undergrad: 5, masters: 1, phd: 0, "q1-scholar": 0 },
      },
      {
        label: {
          vi: "Bảo vệ Luận văn Thạc sĩ hoặc viết bài báo khoa học đầu tay trong nước",
          en: "Defending a Master's thesis or writing a first domestic journal article",
          zh: "完成硕士学位论文或撰写第一篇学术期刊论文",
        },
        scoreByTrack: { undergrad: 1, masters: 5, phd: 1, "q1-scholar": 0 },
      },
      {
        label: {
          vi: "Xây dựng Luận án Tiến sĩ đa nghiên cứu hoặc phát triển lý thuyết / thang đo mới",
          en: "Developing a multi-study doctoral dissertation, new theory, or validated scale",
          zh: "规划多子研究博士学位论文、理论构建或新量表开发",
        },
        scoreByTrack: { undergrad: 0, masters: 1, phd: 5, "q1-scholar": 2 },
      },
      {
        label: {
          vi: "Nộp bản thảo và vượt qua bình duyệt tại tạp chí Scopus Q1 / SSCI / ABDC A",
          en: "Submitting and surviving peer review at Scopus Q1 / SSCI / ABDC A journals",
          zh: "向 Scopus Q1 / SSCI / ABDC A 级国际期刊投稿并应对同行评审",
        },
        scoreByTrack: { undergrad: 0, masters: 0, phd: 2, "q1-scholar": 5 },
      },
    ],
  },
  {
    id: "diag-2",
    question: {
      vi: "2. Mức độ quen thuộc của bạn với phân tích dữ liệu và kiểm định thống kê / định tính?",
      en: "2. How familiar are you with statistical estimation or qualitative coding?",
      zh: "2. 您目前对统计建模或质性编码方法的掌握程度如何？",
    },
    options: [
      {
        label: {
          vi: "Mới bắt đầu: Đang làm quen thống kê mô tả, Cronbach's Alpha, EFA và hồi quy OLS cơ bản",
          en: "Beginner: Learning descriptives, Cronbach's alpha, EFA, and baseline OLS regression",
          zh: "刚起步：正在学习描述性统计、Cronbach's α 信度、EFA 与基础线性回归",
        },
        scoreByTrack: { undergrad: 4, masters: 1, phd: 0, "q1-scholar": 0 },
      },
      {
        label: {
          vi: "Trung cấp: Đã biết chạy PLS-SEM / CB-SEM, kiểm định Trung gian – Điều tiết hoặc FE/RE",
          en: "Intermediate: Comfortable running PLS-SEM/CB-SEM, mediation/moderation, or panel FE/RE",
          zh: "进阶水平：能够运行 PLS-SEM/CB-SEM、中介调节检验或面板固定/随机效应",
        },
        scoreByTrack: { undergrad: 1, masters: 4, phd: 2, "q1-scholar": 1 },
      },
      {
        label: {
          vi: "Nâng cao: Đang nghiên cứu chiến lược định danh nhân quả (IV, DID, RDD, RCT) hoặc Gioia / SLR chuẩn mực",
          en: "Advanced: Designing causal identification (IV, DID, RDD, RCT) or rigorous Gioia / PRISMA studies",
          zh: "高级水平：正在设计因果识别策略（IV、DID、RDD、RCT）或规范 Gioia 质性/系统综述研究",
        },
        scoreByTrack: { undergrad: 0, masters: 1, phd: 4, "q1-scholar": 3 },
      },
      {
        label: {
          vi: "Chuyên sâu: Tập trung vào Robustness Checks, Sensitivity Bounds và phản biện Reviewer 2",
          en: "Expert: Focused on sensitivity bounds, robustness suites, and Reviewer-2 rebuttal strategy",
          zh: "资深水平：聚焦敏感性边界分析、全方位稳健性检验与高难度审稿意见回复",
        },
        scoreByTrack: { undergrad: 0, masters: 0, phd: 2, "q1-scholar": 4 },
      },
    ],
  },
  {
    id: "diag-3",
    question: {
      vi: "3. Khó khăn lớn nhất bạn đang gặp phải trong quá trình làm nghiên cứu là gì?",
      en: "3. What is your biggest methodological bottleneck right now?",
      zh: "3. 您在当前科研推进中遇到的最大方法论瓶颈是什么？",
    },
    options: [
      {
        label: {
          vi: "Chưa biết cách thu hẹp đề tài, viết đề cương và thiết kế bảng hỏi đúng chuẩn",
          en: "Struggling to narrow a topic, structure a proposal, and design a clean questionnaire",
          zh: "难以聚焦选题、搭建规范开题报告框架及设计无偏差调查问卷",
        },
        scoreByTrack: { undergrad: 4, masters: 2, phd: 0, "q1-scholar": 0 },
      },
      {
        label: {
          vi: "Lúng túng khi chọn đúng mô hình kiểm định và biện luận khung lý thuyết cho giả thuyết",
          en: "Unsure how to justify theoretical mechanisms and pick the right statistical model",
          zh: "不确定如何夯实假设背后的理论机制，或在多种统计模型间难以抉择",
        },
        scoreByTrack: { undergrad: 1, masters: 4, phd: 2, "q1-scholar": 0 },
      },
      {
        label: {
          vi: "Lo ngại vấn đề nội sinh (Endogeneity), thiên lệch chọn mẫu hoặc thiếu đóng góp lý thuyết gốc",
          en: "Worried about endogeneity, selection bias, or demonstrating original theoretical contribution",
          zh: "担忧内生性困扰、样本选择偏误，或难以提炼原创性理论贡献",
        },
        scoreByTrack: { undergrad: 0, masters: 1, phd: 4, "q1-scholar": 3 },
      },
      {
        label: {
          vi: "Bản thảo từng bị Desk-Reject hoặc đang phải giải trình các câu hỏi gắt gao từ Reviewer",
          en: "Facing journal desk rejections or tough Major Revision critiques from reviewers",
          zh: "曾遭遇期刊直接拒稿（Desk-Reject），或正面临棘手的审稿人返修质询",
        },
        scoreByTrack: { undergrad: 0, masters: 0, phd: 2, "q1-scholar": 5 },
      },
    ],
  },
];

export interface CourseLessonModule {
  id: string;
  lessonNumber: number;
  title: TriText;
  durationMin: number;
  lectureSummary: TriText;
  keyTakeaways: TriText[];
  goldenRule: string;
  dictionarySlugs: string[];
  practiceLabHref: string;
  practiceLabLabel: TriText;
}

export interface AcademyCourse {
  id: string;
  code: string;
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  estimatedHours: number;
  title: TriText;
  subtitle: TriText;
  learningOutcomes: TriText[];
  modules: CourseLessonModule[];
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: "course-foundations-design",
    code: "RM-101",
    paradigm: "foundations",
    level: "undergrad",
    estimatedHours: 6,
    title: {
      vi: "Nền tảng Thiết kế Nghiên cứu Khoa học & Tư duy Nhân quả",
      en: "Foundations of Scientific Research Design & Scholarly Thinking",
      zh: "科学研究设计基础与学术思维范式",
    },
    subtitle: {
      vi: "Từ Mô hình Củ hành Nghiên cứu (Saunders), khả năng bác bỏ (Popper) đến xác lập Research Gap và Đề cương chuẩn mực",
      en: "From Saunders' Research Onion and Popperian falsificationism to establishing defensible Research Gaps and Proposals",
      zh: "从 Saunders 研究洋葱模型、可证伪性原则到研究空白确立与规范开题报告撰写",
    },
    learningOutcomes: [
      {
        vi: "Phân biệt rõ 4 hệ hình triết học (Positivism, Critical Realism, Interpretivism, Pragmatism) để không mâu thuẫn phương pháp",
        en: "Align research paradigms (Positivism, Critical Realism, Interpretivism, Pragmatism) with data and methods",
        zh: "厘清四大科学哲学范式（实证主义、批判实在论、阐释主义、实用主义）与方法选择的一致性",
      },
      {
        vi: "Biết cách chuyển một hiện tượng kinh tế – xã hội thành Câu hỏi Nghiên cứu kiểm định được và có đóng góp lý thuyết",
        en: "Transform real-world phenomena into falsifiable research questions with clear theoretical tension",
        zh: "将社会经济现实问题转化为具有理论张力且可证伪的学术研究问题",
      },
    ],
    modules: [
      {
        id: "rm101-m1",
        lessonNumber: 1,
        title: {
          vi: "Mô hình Củ hành Nghiên cứu (Research Onion) & Khả năng Bác bỏ",
          en: "Saunders' Research Onion & Popperian Falsificationism",
          zh: "研究洋葱模型（Research Onion）与波普尔可证伪性",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Mọi thiết kế nghiên cứu chặt chẽ đều đi từ lớp vỏ ngoài vào tâm theo Saunders et al. (2023): Triết lý khoa học -> Cách tiếp cận suy diễn/quy nạp/hồi tố -> Chiến lược (Thực nghiệm, Khảo sát, Case Study, SLR) -> Lựa chọn đơn/đa phương pháp -> Lát cắt thời gian (Cross-sectional vs Longitudinal) -> Kỹ thuật thu thập & phân tích. Theo Karl Popper, một giả thuyết chỉ mang tính khoa học khi nó có khả năng bị bác bỏ bằng bằng chứng thực nghiệm (Falsifiability), tuyệt đối không viết giả thuyết hiển nhiên đúng.",
          en: "Rigorous research peels inward through Saunders' Research Onion: Philosophy -> Reasoning Approach (Deductive, Inductive, Abductive) -> Methodological Strategy -> Mono/Mixed Choice -> Time Horizon -> Data Procedures. Under Popperian falsificationism, an academic hypothesis is scientific only if empirical evidence could conceivably refute it; tautological claims carry zero scientific value.",
          zh: "严谨的研究设计遵循 Saunders 研究洋葱模型由外向内展开：科学哲学 -> 推理路径（演绎、归纳、溯因）-> 研究策略 -> 单一或混合方法 -> 时间维度（截面或纵向）-> 数据采集与分析。依据波普尔可证伪性原则，科学假设必须具备被实证证据证伪的可能，同义反复的常识陈述不具备学术价值。",
        },
        keyTakeaways: [
          {
            vi: "Không chọn phần mềm trước khi xác định bản chất câu hỏi và chiến lược nghiên cứu",
            en: "Never pick statistical software before locking your research question and design layer",
            zh: "切勿在明确研究问题与设计层级之前先行决定统计软件",
          },
          {
            vi: "Nghiên cứu định lượng kiểm định lý thuyết dùng Suy diễn (Deduction); định tính xây dựng lý thuyết dùng Quy nạp (Induction)",
            en: "Theory-testing quantitative work relies on Deduction; theory-building qualitative work uses Induction or Abduction",
            zh: "检验理论的定量研究通常采用演绎法，构建新理论的质性研究多采用归纳法或溯因法",
          },
        ],
        goldenRule: "Philosophy -> Approach -> Strategy -> Time Horizon -> Estimation",
        dictionarySlugs: ["research-onion", "falsificationism", "positivism"],
        practiceLabHref: "/mo-phong",
        practiceLabLabel: {
          vi: "Thực hành Thiết kế tại Lab Mô phỏng",
          en: "Practice Design in Simulation Lab",
          zh: "在科研模拟器中演练设计流程",
        },
      },
      {
        id: "rm101-m2",
        lessonNumber: 2,
        title: {
          vi: "Xác lập Khoảng trống Nghiên cứu (Research Gap) & Tiêu chuẩn FINER",
          en: "Establishing Theoretical Research Gaps & FINER Feasibility",
          zh: "确立理论研究空白（Research Gap）与 FINER 评估准则",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Câu nói 'Chưa có ai nghiên cứu đề tài này tại địa phương X' là một khoảng trống bối cảnh yếu và rất dễ bị tạp chí quốc tế từ chối nếu bối cảnh X không làm thay đổi cơ chế lý thuyết. Một Research Gap mạnh phải thuộc 1 trong 4 dạng: (1) Mâu thuẫn thực nghiệm chưa có lời giải (Inconsistent findings), (2) Hộp đen cơ chế trung gian chưa được mở (Unexplained mechanism), (3) Điều kiện biên làm đảo chiều/suy yếu lý thuyết cũ (Boundary condition), hoặc (4) Thiên lệch phương pháp ở các nghiên cứu trước.",
          en: "Claiming 'no study has tested X in location Y' is a weak contextual gap regularly rejected by international journals unless Y alters the underlying theoretical mechanism. High-impact gaps resolve: (1) Contradictory empirical findings, (2) Unopened mediating black-box mechanisms, (3) Boundary conditions where incumbent theories break down, or (4) Methodological/endogeneity flaws in prior work.",
          zh: "仅声称“某地区尚未开展某项测试”属于薄弱的情境空白，若该情境未能改变底层理论机制，极易遭国际期刊直接拒稿。高质量研究空白通常聚焦于：（1）既有实证结论的矛盾冲突；（2）尚未揭示的黑箱中介机制；（3）导致经典理论失效的边界条件；或（4）前人研究的方法论与内生性缺陷。",
        },
        keyTakeaways: [
          {
            vi: "Luôn kiểm tra câu hỏi nghiên cứu qua bộ lọc FINER: Feasible, Interesting, Novel, Ethical, Relevant",
            en: "Screen every candidate question against FINER: Feasible, Interesting, Novel, Ethical, Relevant",
            zh: "使用 FINER 五维准则审视每个研究问题：可行、有趣、新颖、合乎伦理、切题",
          },
          {
            vi: "Bối cảnh quốc gia mới chỉ có giá trị Q1 khi gắn liền với một đặc trưng thể chế hoặc văn hóa làm biến đổi lý thuyết",
            en: "A new national setting earns Q1 merit only when tied to an institutional or cultural moderator that reshapes theory",
            zh: "唯有当新国家/行业情境蕴含能够重塑理论边界的制度或文化调节机制时，才具备顶刊贡献",
          },
        ],
        goldenRule: "Gap = What We Know + Tension/Contradiction -> Why Theory Needs Extension",
        dictionarySlugs: ["research-gap", "finer-criteria"],
        practiceLabHref: "/research-lab/frameworks",
        practiceLabLabel: {
          vi: "Kiểm định FINER tại Frameworks Lab",
          en: "Run FINER Audit in Frameworks Lab",
          zh: "前往研究框架实验室运行 FINER 评估",
        },
      },
      {
        id: "rm101-m3",
        lessonNumber: 3,
        title: {
          vi: "Phân biệt Khung Lý thuyết (Theoretical) và Khung Khái niệm (Conceptual)",
          en: "Theoretical Framework vs. Conceptual Framework",
          zh: "理论框架（Theoretical）与概念框架（Conceptual）辨析",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Khung Lý thuyết (Theoretical Framework) là học thuyết gốc đã được giới học thuật kiểm chứng dùng làm thấu kính giải thích tại sao biến A tác động biến B (ví dụ: Lý thuyết Hành vi có Kế hoạch TPB, Lý thuyết Nguồn lực RBV, Lý thuyết Trao đổi Xã hội SET). Ngược lại, Khung Khái niệm (Conceptual Framework) là sơ đồ mô hình nghiên cứu cụ thể do chính tác giả tổng hợp và đề xuất cho bài báo của mình, thể hiện các biến độc lập, trung gian, điều tiết, kiểm soát và các mũi tên giả thuyết H1, H2...",
          en: "A Theoretical Framework is the established foundational theory (e.g., Resource-Based View, Social Exchange Theory, Signaling Theory) providing the explanatory lens for WHY constructs relate. A Conceptual Framework is the researcher's bespoke model diagram specifying the exact focal constructs, mediators, moderators, controls, and directional hypotheses tested in the study.",
          zh: "理论框架（Theoretical Framework）是学界公认的基础或中层理论（如资源基础观 RBV、社会交换理论 SET、信号理论），用于提供解释变量间“为何产生因果联系”的底层逻辑；概念框架（Conceptual Framework）则是研究者针对本研究构建的具体构念关系模型图，明确标示自变量、中介、调节、控制变量及假设路径。",
        },
        keyTakeaways: [
          {
            vi: "Tránh ghép quá 3 lý thuyết nền không tương thích giả định hành vi trong cùng một mô hình khảo sát",
            en: "Avoid stitching together 4+ incompatible grand theories with conflicting behavioral assumptions",
            zh: "切忌在同一模型中生硬拼凑三个以上行为假设相互冲突的宏大理论",
          },
          {
            vi: "Mỗi mũi tên giả thuyết H_i trên Conceptual Framework phải được bảo chứng bởi ít nhất một cơ chế từ Theoretical Framework",
            en: "Every arrow H_i in your Conceptual Framework must be explained by a mechanism from your Theoretical Framework",
            zh: "概念模型图中的每一条假设箭头都必须有明确的理论机制加以支撑",
          },
        ],
        goldenRule: "Theory explains WHY; Conceptual Model specifies WHAT & HOW to test",
        dictionarySlugs: ["conceptual-framework-vs-theoretical-framework", "construct-validity"],
        practiceLabHref: "/mo-phong",
        practiceLabLabel: {
          vi: "Lắp ráp Mô hình tại Lab Mô phỏng",
          en: "Assemble Model in Simulation Lab",
          zh: "在科研模拟器中组装概念模型",
        },
      },
      {
        id: "rm101-m4",
        lessonNumber: 4,
        title: {
          vi: "Hệ thống 4 Trụ cột Độ giá trị (Validity) trong Nghiên cứu Thực nghiệm",
          en: "The Four Pillars of Validity: Construct, Internal, External & Statistical",
          zh: "实证研究四大效度支柱：构念、内部、外部与统计结论效度",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Theo hệ thống kinh điển của Shadish, Cook & Campbell (2002), mọi nghiên cứu thực nghiệm đều được chấm điểm trên 4 trụ cột: (1) Statistical Conclusion Validity — cỡ mẫu đủ lực thống kê (Power ≥ 0.80) và không vi phạm giả định phân phối; (2) Internal Validity — biến đổi của Y thực sự do X gây ra chứ không phải biến nhiễu Z; (3) Construct Validity — công cụ đo lường phản ánh đúng khái niệm trừu tượng mà không lẫn tạp; (4) External Validity — kết quả khái quát hóa được sang quần thể và bối cảnh thực tế khác.",
          en: "Following Shadish, Cook, and Campbell (2002), empirical rigor rests on four pillars: (1) Statistical Conclusion Validity (adequate power >= 0.80, valid standard errors), (2) Internal Validity (ruling out confounders so X truly causes Y), (3) Construct Validity (operational measures faithfully capture latent constructs), and (4) External Validity (generalizability across populations, settings, and time).",
          zh: "依据 Shadish, Cook 与 Campbell（2002）的经典体系，实证研究质量取决于四大效度：（1）统计结论效度（功效 >= 0.80 且满足统计前提）；（2）内部效度（排除混杂干扰以确立真实因果）；（3）构念效度（操作化指标精准反映抽象理论构念）；（4）外部效度（结论跨人群与跨情境的可推广性）。",
        },
        keyTakeaways: [
          {
            vi: "Luôn có sự đánh đổi giữa Internal Validity (cao nhất ở Thí nghiệm phòng lab) và External Validity (cao ở dữ liệu thực địa)",
            en: "Recognize the inherent trade-off between Internal Validity (maximized in lab RCTs) and External Validity (field data)",
            zh: "深刻理解实验室高内部效度与实地数据高外部效度之间的权衡关系，常需多研究互补",
          },
          {
            vi: "Cỡ mẫu lớn không cứu được nghiên cứu có Internal Validity bằng 0 (bị nội sinh hoặc sai lệch chọn mẫu)",
            en: "Big N cannot rescue zero Internal Validity—large biased samples only estimate the wrong parameter more precisely",
            zh: "大样本无法挽救内部效度缺陷——存在严重内生性的超大样本只会“更精确地算出错误结论”",
          },
        ],
        goldenRule: "Rigor = Statistical Power × Construct Fidelity × Causal Identification × Generalizability",
        dictionarySlugs: ["construct-validity", "internal-validity", "external-validity"],
        practiceLabHref: "/phuong-phap-nghien-cuu/so-sanh",
        practiceLabLabel: {
          vi: "So sánh Độ giá trị các Phương pháp",
          en: "Compare Method Validities on Radar",
          zh: "在六维雷达实验室对比各方法效度",
        },
      },
    ],
  },
  {
    id: "course-survey-pls-sem",
    code: "RM-201",
    paradigm: "quantitative",
    level: "masters",
    estimatedHours: 8,
    title: {
      vi: "Thiết kế Khảo sát, Đo lường Thang đo & Mô hình Cấu trúc (CB-SEM / PLS-SEM)",
      en: "Survey Design, Psychometric Measurement & Structural Equation Modeling",
      zh: "问卷调查设计、心理测量量表与结构方程模型 (CB-SEM / PLS-SEM)",
    },
    subtitle: {
      vi: "Làm chủ quy trình từ thích ứng thang đo, kiểm soát Common Method Bias đến thẩm định mô hình đo lường và cấu trúc theo chuẩn Hair et al. & Kline",
      en: "End-to-end mastery from scale adaptation and CMB prevention to measurement and structural model assessment per Hair et al. and Kline",
      zh: "全面掌握量表跨文化调适、共同方法偏差控制以及基于 Hair 与 Kline 标准的测量与结构模型检验",
    },
    learningOutcomes: [
      {
        vi: "Phân biệt chính xác thang đo Kết quả (Reflective) với thang đo Nguyên nhân (Formative) để không áp nhầm chỉ số kiểm định",
        en: "Distinguish Reflective vs. Formative measurement models and apply the right validity criteria to each",
        zh: "准确区分反映型（Reflective）与形成型（Formative）测量模型，避免误用检验指标",
      },
      {
        vi: "Thực hiện đầy đủ quy trình 2 bước đánh giá SEM: Độ tin cậy tổng hợp, AVE, HTMT, VIF, hệ số đường dẫn Bootstrap, f² và PLSpredict",
        en: "Execute two-stage SEM evaluation: Composite Reliability, AVE, HTMT, VIF, bootstrapped paths, f², and PLSpredict",
        zh: "规范执行 SEM 两阶段评估：组合信度、AVE、HTMT、共线性 VIF、Bootstrap 路径显著性与 PLSpredict",
      },
    ],
    modules: [
      {
        id: "rm201-m1",
        lessonNumber: 1,
        title: {
          vi: "Thích ứng Thang đo Đa văn hóa & Phân biệt Reflective vs Formative",
          en: "Cross-Cultural Scale Adaptation & Reflective vs. Formative Models",
          zh: "跨文化量表回译调适与反映型/形成型构念辨析",
        },
        durationMin: 45,
        lectureSummary: {
          vi: "Khi sử dụng thang đo tiếng Anh sang bối cảnh khác, bắt buộc thực hiện Dịch xuôi – Dịch ngược độc lập (Back-Translation - Brislin, 1970) kết hợp phỏng vấn nhận thức (Cognitive Interviewing) 5–10 đáp viên để đảm bảo tương đương ngữ nghĩa. Đặc biệt, phải xác định rõ bản chất khái niệm: Thang đo Reflective (mũi tên từ Khái niệm ra Biến quan sát — các câu hỏi tương quan cao, bỏ 1 câu không đổi nghĩa khái niệm) khác hoàn toàn với Thang đo Formative (mũi tên từ các Biến quan sát hợp thành Khái niệm — kiểm định bằng Redundancy Analysis, Outer VIF < 3.3 và trọng số Outer Weights, tuyệt đối không tính Cronbach's Alpha cho Formative!).",
          en: "Cross-cultural surveys require blind Back-Translation (Brislin, 1970) and cognitive pre-testing. Crucially, distinguish Reflective constructs (arrows flow from latent construct to interchangeable correlated indicators; evaluated via loadings >= 0.708, CR, AVE, HTMT) from Formative constructs (arrows flow from composite indicators forming the construct; evaluated via convergent redundancy analysis, outer VIF < 3.3, and outer weights—never Cronbach's alpha!).",
          zh: "跨语境问卷调查须执行盲法回译（Back-Translation, Brislin, 1970）与认知访谈预测试。同时必须厘清测量方向：反映型构念（箭头由潜变量指向可互换的高相关题项，检验载荷 >= 0.708、CR、AVE 与 HTMT）与形成型构念（箭头由互补题项指向潜变量，须检验冗余度分析、外模型 VIF < 3.3 与外部权重，严禁对形成型量表计算 Cronbach's α！）。",
        },
        keyTakeaways: [
          {
            vi: "Bỏ nhầm một chỉ báo quan trọng trong thang đo Formative sẽ làm khuyết mất một phần ý nghĩa của khái niệm gốc",
            en: "Dropping an indicator from a Formative construct alters the conceptual domain of the construct itself",
            zh: "随意删减形成型量表中的题项会直接改变甚至割裂目标构念的理论内涵",
          },
          {
            vi: "Dùng McDonald's Omega hoặc rho_A song hành với Cronbach's Alpha để tránh giả định tương đương tau cứng nhắc",
            en: "Report McDonald's omega or rho_A alongside Cronbach's alpha to relax strict tau-equivalence assumptions",
            zh: "建议同时报告 McDonald's ω 或 rho_A 与 Cronbach's α，以放宽严苛的 tau 等价假设",
          },
        ],
        goldenRule: "Reflective: Loadings >= 0.708, AVE >= 0.50, HTMT < 0.85 | Formative: Outer VIF < 3.3",
        dictionarySlugs: [
          "back-translation-cross-cultural-adaptation",
          "mcdonalds-omega-vs-alpha",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/scale-development-psychometrics",
        practiceLabLabel: {
          vi: "Mở Trạm Phát triển Thang đo",
          en: "Open Scale Psychometrics Guide",
          zh: "查看量表开发与心理测量指南",
        },
      },
      {
        id: "rm201-m2",
        lessonNumber: 2,
        title: {
          vi: "Kiểm soát Sai lệch Phương pháp Chung (CMB) Tiền & Hậu Khảo sát",
          en: "Procedural & Statistical Remedies for Common Method Bias (CMB)",
          zh: "共同方法偏差（CMB）的事前程序控制与事后统计检验",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Thu thập cả biến độc lập X và biến phụ thuộc Y từ cùng một người trả lời tại cùng một thời điểm tạo ra nguy cơ Common Method Bias (Podsakoff et al., 2003, 2024) làm thổi phồng giả tạo hệ số hồi quy. Phản biện tạp chí Q1 không còn chấp nhận việc chỉ chạy duy nhất Harman's Single-Factor Test vì độ nhạy quá thấp. Chuẩn mực hiện nay yêu cầu kết hợp: (1) Tiền khảo sát — tách nguồn trả lời (Dyadic data), tách thời điểm đo X và Y (Time-lagged wave 1 & wave 2), hoặc đổi định dạng thang đo; và (2) Hậu khảo sát — Kiểm định Biến đánh dấu (ULMC / Measured Latent Marker Variable) hoặc Full Collinearity VIF < 3.3 (Kock, 2015).",
          en: "Collecting X and Y from the same respondent in a single cross-sectional wave invites Common Method Bias (Podsakoff et al., 2003, 2024). Q1 reviewers reject standalone Harman's single-factor tests due to low statistical sensitivity. Combine procedural remedies (multi-source dyads, time-lagged waves separating predictors and outcomes, psychological separation) with rigorous statistical diagnostics (Measured Marker Variable or Kock's Full Collinearity VIF < 3.3).",
          zh: "由同一受访者在同一时点填答自变量与因变量极易引发共同方法偏差（CMB，Podsakoff et al., 2003, 2024）。国际 Q1 审稿人已不再接受仅报告低敏感度的 Harman 单因子检验。高标准研究须结合事前程序控制（配对多源数据、多波次时滞采集、心理隔离设计）与事后统计诊断（测量标记变量法 Marker Variable 或全共线性 VIF < 3.3）。",
        },
        keyTakeaways: [
          {
            vi: "Thiết kế khảo sát tách 2 đợt (cách nhau 2–4 tuần giữa biến X và biến Y) là lá chắn mạnh nhất chống Desk-Reject vì CMB",
            en: "A 2-wave time-lagged survey separating X (T1) and Y (T2) is far more persuasive than any post-hoc statistical fix",
            zh: "将自变量（T1）与因变量（T2）分两波次时滞采集，比任何事后统计补救都更具说服力",
          },
          {
            vi: "Cài sẵn 1 biến Marker không liên quan lý thuyết (3–4 câu ngắn) ngay từ lúc thiết kế bảng hỏi",
            en: "Include a theoretically unrelated 3-item Marker Variable in your survey BEFORE launching data collection",
            zh: "务必在正式发放问卷前预先嵌入一组理论上无关的标记变量（Marker Variable，3–4 题）",
          },
        ],
        goldenRule: "Best CMB Defense = Ex-Ante Temporal/Source Separation + Ex-Post Marker Variable",
        dictionarySlugs: ["common-method-bias", "total-survey-error-tse"],
        practiceLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
        practiceLabLabel: {
          vi: "Kiểm tra VIF & Harman tại Lab CSV",
          en: "Audit VIF & CMB in CSV Lab",
          zh: "在 CSV 审计实验室检测共线性与 CMB",
        },
      },
      {
        id: "rm201-m3",
        lessonNumber: 3,
        title: {
          vi: "Đánh giá Mô hình Đo lường & Giá trị Phân biệt HTMT Chuẩn Q1",
          en: "Measurement Model Rigor & HTMT Discriminant Validity",
          zh: "测量模型严谨性评估与 HTMT 区分效度标准",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Trong bước 1 của SEM, tuyệt đối không diễn giải bất kỳ hệ số giả thuyết cấu trúc nào nếu mô hình đo lường chưa đạt chuẩn. Với mô hình Reflective: (1) Outer loadings ≥ 0.708 (chỉ giữ mức 0.40–0.70 nếu xóa đi không làm tăng AVE/CR và cần giữ giá trị nội dung); (2) Độ tin cậy nhất quán nội tại CR (rho_c, rho_A) nằm trong vùng 0.70–0.95 (trên 0.95 cảnh báo câu hỏi lặp ý dư thừa!); (3) Giá trị hội tụ AVE ≥ 0.50; (4) Giá trị phân biệt bắt buộc báo cáo tỷ số HTMT < 0.85 (hoặc < 0.90 cho khái niệm gần) kèm cận trên khoảng tin cậy Bootstrap 95% nhỏ hơn 1 (hoặc < 0.85/0.90 theo Franke & Sarstedt, 2019).",
          en: "Never interpret structural paths until the measurement model passes all four gates: (1) Indicator loadings >= 0.708, (2) Internal consistency reliability rho_A / CR between 0.70 and 0.95 (values > 0.95 signal semantic redundancy!), (3) Convergent validity AVE >= 0.50, and (4) Discriminant validity via HTMT < 0.85 (strict) or < 0.90 with one-sided 95% bootstrap CI upper bound below threshold (Henseler et al., 2015; Hair et al., 2022).",
          zh: "在测量模型全面达标前，严禁解读任何结构路径假设。反映型测量模型须依次通过四道关卡：（1）指标载荷 >= 0.708；（2）内部一致性信度 CR / rho_A 介于 0.70–0.95 之间（> 0.95 提示题项语义高度重复冗余！）；（3）聚敛效度 AVE >= 0.50；（4）区分效度 HTMT < 0.85（严格）或 < 0.90，且 Bootstrap 95% 置信区间上限低于阈值。",
        },
        keyTakeaways: [
          {
            vi: "Composite Reliability > 0.95 không phải là 'quá tốt' mà là dấu hiệu các câu hỏi chỉ chép lại cùng một ý bằng từ đồng nghĩa",
            en: "Composite Reliability > 0.95 is a red flag for redundant items inflating error correlations, not a badge of honor",
            zh: "组合信度 CR > 0.95 并非“信度极佳”，而是题项同义反复导致误差相关的危险信号",
          },
          {
            vi: "Luôn chạy 10.000 mẫu lặp Bootstrap (BCa hoặc Percentile) theo khuyến nghị Hair et al. (2022)",
            en: "Use 10,000 bootstrap subsamples (Percentile CI) for final publication inference per Hair et al. (2022)",
            zh: "正式投稿分析应按照 Hair 等（2022）建议设置 10,000 次 Bootstrap 抽样与百分位置信区间",
          },
        ],
        goldenRule: "0.70 <= CR <= 0.95 | AVE >= 0.50 | HTMT_upper95 < 0.85 (or 0.90)",
        dictionarySlugs: [
          "discriminant-validity-htmt",
          "partial-least-squares-sem-pls-sem",
          "covariance-based-sem-cb-sem",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
        practiceLabLabel: {
          vi: "Khám phá Studio CB-SEM & PLS-SEM",
          en: "Open CB-SEM & PLS-SEM Studio",
          zh: "打开 CB-SEM 与 PLS-SEM 方法专页",
        },
      },
      {
        id: "rm201-m4",
        lessonNumber: 4,
        title: {
          vi: "Mô hình Cấu trúc, Trung gian Bootstrap, PLSpredict & Gaussian Copula",
          en: "Structural Paths, Bootstrapped Mediation, PLSpredict & Endogeneity",
          zh: "结构路径、Bootstrap 中介、PLSpredict 预测与高斯 Copula 内生性检验",
        },
        durationMin: 45,
        lectureSummary: {
          vi: "Ở bước 2 đánh giá mô hình cấu trúc hiện đại: (1) Kiểm tra đa cộng tuyến cấu trúc Inner VIF < 3.0; (2) Kiểm định hệ số đường dẫn β, khoảng tin cậy 95% CI và độ lớn hiệu ứng f² (0.02 nhỏ, 0.15 vừa, 0.35 lớn); (3) Với giả thuyết trung gian, thay thế hoàn toàn quy trình Baron & Kenny (1986) cũ bằng kiểm định trực tiếp hiệu ứng gián tiếp a×b qua Bootstrap CI (Zhao, Lynch & Chen, 2010); (4) Báo cáo năng lực dự báo ngoài mẫu bằng PLSpredict / CVPAT (RMSE_PLS < RMSE_LM) và kiểm tra tính nội sinh không dùng biến công cụ bằng Gaussian Copula (Park & Gupta, 2012; Hult et al., 2018).",
          en: "Modern structural evaluation requires: (1) Inner VIF < 3.0; (2) Path coefficients with 95% CIs and f² effect sizes (0.02, 0.15, 0.35); (3) Bootstrapped indirect effects a*b replacing legacy Baron-Kenny sequential steps (Zhao, Lynch, & Chen, 2010); (4) Out-of-sample predictive power via PLSpredict/CVPAT rather than R² alone; and (5) Gaussian Copula tests to rule out regressor endogeneity in PLS-SEM (Hult et al., 2018).",
          zh: "现代结构模型评估涵盖五项核心动作：（1）内模型 VIF < 3.0；（2）报告路径系数、95% 置信区间及效应量 f²（0.02、0.15、0.35）；（3）摒弃传统 Baron-Kenny 分步法，直接通过 Bootstrap 检验间接效应 a×b 显著性（Zhao et al., 2010）；（4）补充 PLSpredict / CVPAT 样本外预测检验；（5）运用高斯 Copula 排查潜变量内生性（Hult et al., 2018）。",
        },
        keyTakeaways: [
          {
            vi: "R² cao chỉ phản ánh độ khớp trong mẫu (In-sample explanatory power), cần PLSpredict để chứng minh khả năng dự báo ngoài mẫu",
            en: "High R² only measures in-sample fit; pair it with PLSpredict/CVPAT to demonstrate out-of-sample predictive validity",
            zh: "高 R² 仅代表样本内解释力，必须配合 PLSpredict/CVPAT 证明模型的样本外预测能力",
          },
          {
            vi: "Hiệu ứng trực tiếp c' không có ý nghĩa thống kê KHÔNG ngăn cản sự tồn tại của trung gian toàn phần (Indirect-only mediation)",
            en: "A non-significant total or direct effect does NOT preclude valid indirect-only mediation when a*b is significant",
            zh: "总效应或直接效应不显著并不妨碍间接效应成立（全中介或竞争性中介），核心看 a×b 的置信区间是否不含 0",
          },
        ],
        goldenRule: "Mediation = Bootstrap 95% CI(a × b) excludes 0 | Prediction = RMSE_PLS < RMSE_LM",
        dictionarySlugs: ["pls-predict", "gaussian-copula", "mediating-variable"],
        practiceLabHref: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
        practiceLabLabel: {
          vi: "Thực hành tại Studio SEM",
          en: "Launch SEM Method Studio",
          zh: "进入 SEM 方法工作室实战",
        },
      },
    ],
  },
  {
    id: "course-causal-econometrics",
    code: "RM-301",
    paradigm: "causal",
    level: "phd",
    estimatedHours: 10,
    title: {
      vi: "Kinh tế lượng Ứng dụng & Chiến lược Định danh Nhân quả Hiện đại",
      en: "Applied Econometrics & Modern Causal Identification Strategies",
      zh: "应用计量经济学与现代因果识别策略（Credibility Revolution）",
    },
    subtitle: {
      vi: "Làm chủ Cuộc cách mạng Độ tin cậy: Sơ đồ DAG, Biến công cụ (2SLS), Staggered DID, Đứt gãy Hồi quy (RDD) và Dữ liệu Bảng Động",
      en: "Master the Credibility Revolution: Causal DAGs, 2SLS Instrumental Variables, Staggered DID, RDD, and Dynamic Panel GMM",
      zh: "掌握可信度革命核心武器：因果图 DAG、工具变量 2SLS、交错 DID、断点回归 RDD 与动态面板 GMM",
    },
    learningOutcomes: [
      {
        vi: "Nhận diện chính xác 3 nguồn gốc gây nội sinh (Bỏ sót biến, Nhân quả đồng thời hai chiều, Sai số đo lường) và bẫy Bad Controls",
        en: "Diagnose omitted variables, simultaneity, measurement error, and collider/post-treatment Bad Controls",
        zh: "精准识别遗漏变量、双向因果与测量误差三大内生性来源，规避坏控制变量（Bad Controls）陷阱",
      },
      {
        vi: "Áp dụng đúng ước lượng DID hiện đại (Callaway & Sant'Anna, HonestDiD), kiểm định IV mạnh và kiểm định McCrary cho RDD",
        en: "Deploy heterogeneity-robust staggered DID, strong-IV diagnostics, and MSE-optimal RDD bandwidths",
        zh: "正确部署异质性稳健交错 DID、强工具变量检验与 MSE 最优带宽断点回归",
      },
    ],
    modules: [
      {
        id: "rm301-m1",
        lessonNumber: 1,
        title: {
          vi: "Tính Nội sinh (Endogeneity), Sơ đồ DAG & Bẫy Biến Kiểm soát Xấu",
          en: "Endogeneity, Causal DAGs & The Bad Controls Trap",
          zh: "内生性根源、因果图（DAG）与坏控制变量陷阱",
        },
        durationMin: 50,
        lectureSummary: {
          vi: "Trong dữ liệu quan sát, ước lượng OLS bị chệch khi Cov(X, u) ≠ 0. Nhiều nhà nghiên cứu mắc sai lầm 'ném càng nhiều biến kiểm soát vào phương trình càng tốt'. Sơ đồ nhân quả có hướng không chu trình (DAG - Judea Pearl; Cinelli, Forney & Pearl, 2022) chứng minh rằng: chỉ được kiểm soát biến Nhiễu tiền định (Confounder: X <- Z -> Y) để đóng đường đi cửa sau (Backdoor path). Nếu kiểm soát nhầm biến Trung gian hậu can thiệp (X -> M -> Y) bạn sẽ chặn mất hiệu ứng cần đo (Overcontrol bias); nếu kiểm soát biến Va chạm (Collider: X -> C <- Y) bạn sẽ tự tay mở ra mối tương quan giả tạo!",
          en: "In observational data, OLS fails whenever Cov(X, u) != 0. Contrary to folk wisdom, 'throwing in more control variables' often worsens bias. Causal DAGs (Pearl, 2009; Cinelli et al., 2022) prove we must condition on pre-treatment Confounders (X <- Z -> Y) to block backdoor paths, while NEVER conditioning on post-treatment Mediators (overcontrol bias) or Colliders (X -> C <- Y, which opens spurious correlation paths).",
          zh: "在观察性数据中，只要解释变量与误差项相关（Cov(X, u) != 0），OLS 即产生偏误。“控制变量越多越稳健”是常见误区。因果有向无环图（DAG，Pearl, 2009）严格证明：只能控制前定混杂变量（X <- Z -> Y）以阻断后门路径；一旦错误控制处理后中介变量会导致过度控制偏误，而控制对撞变量（X -> C <- Y）更会人为制造虚假相关！",
        },
        keyTakeaways: [
          {
            vi: "Mọi biến kiểm soát đưa vào mô hình hồi quy nhân quả tốt nhất phải được đo lường TRƯỚC thời điểm xảy ra biến điều trị X",
            en: "Safe control variables in causal regressions should be measured PRIOR to treatment realization",
            zh: "因果回归中的安全控制变量原则上应当在干预/解释变量发生之前进行测量",
          },
          {
            vi: "Fixed Effects theo đơn vị và thời gian chỉ khử được biến bỏ sót bất biến theo thời gian, không khử được biến bỏ sót biến thiên theo cả i và t",
            en: "Unit and time Fixed Effects absorb time-invariant heterogeneity, NOT time-varying omitted confounders",
            zh: "个体与时间双向固定效应仅能吸收不随时间变化的异质性，无法消除随个体与时间同时演变的遗漏混杂",
          },
        ],
        goldenRule: "Control Confounders (X <- Z -> Y) | NEVER Control Colliders (X -> C <- Y)",
        dictionarySlugs: [
          "endogeneity",
          "directed-acyclic-graphs-dags",
          "bad-controls-causal-inference",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
        practiceLabLabel: {
          vi: "Mô phỏng Collider Bias tại Lab DAG",
          en: "Simulate Collider Bias in DAG Lab",
          zh: "在因果 DAG 实验室模拟对撞偏误",
        },
      },
      {
        id: "rm301-m2",
        lessonNumber: 2,
        title: {
          vi: "Biến Công cụ (IV / 2SLS): Điều kiện Độ mạnh & Ràng buộc Loại trừ",
          en: "Instrumental Variables (2SLS): Relevance & Exclusion Restriction",
          zh: "工具变量法（IV / 2SLS）：相关性检验与排他性约束",
        },
        durationMin: 45,
        lectureSummary: {
          vi: "Một biến công cụ Z hợp lệ cho biến nội sinh X phải thỏa mãn đồng thời 2 điều kiện sắt đá: (1) Relevance — Z tác động đủ mạnh lên X ở phương trình giai đoạn 1 (Cov(Z, X) ≠ 0), kiểm định bằng thống kê Kleibergen-Paap / Olea-Pflueger Effective F > 23.1 (hoặc tF critical value F ≥ 104.7 theo Lee et al., 2022 nếu không chỉnh sai số chuẩn, vượt xa ngưỡng F > 10 cũ của Stock & Yogo); (2) Exclusion Restriction — Z chỉ tác động đến Y duy nhất thông qua kênh X (Cov(Z, u) = 0). Lưu ý sống còn: Ràng buộc loại trừ KHÔNG thể chứng minh tuyệt đối bằng thống kê (kiểm định Hansen J chỉ kiểm tra tính nhất quán tương đối khi số công cụ nhiều hơn số biến nội sinh), mà phải biện luận sâu bằng kiến thức thể chế/tự nhiên!",
          en: "A valid instrument Z requires two pillars: (1) Relevance—strong first-stage power on X, verified via Olea-Pflueger effective F > 23.1 (or Lee et al. 2022 tF adjustment, moving beyond naive F > 10 rules); and (2) Exclusion Restriction—Z affects Y ONLY through X, Cov(Z, u) = 0. Remember: Exclusion can never be proven purely statistically (Hansen J only tests overidentifying coherence when m > k); it demands airtight institutional or natural-experiment theory.",
          zh: "有效工具变量 Z 必须同时满足两大铁律：（1）相关性（Relevance）——第一阶段对内生变量 X 具有足够解释力，建议报告 Olea-Pflueger 有效 F 统计量（> 23.1）或 Lee 等（2022）tF 调整临界值；（2）排他性约束（Exclusion Restriction）——Z 仅通过 X 这一唯一渠道影响 Y。切记：排他性无法单靠统计检验完全证明（Hansen J 检验仅在过度识别时检验工具间相容性），必须依托扎实的制度背景或自然实验逻辑加以论证。",
        },
        keyTakeaways: [
          {
            vi: "Tránh dùng biến trễ của chính X (Lagged X) làm biến công cụ đơn giản nếu sai số có tự tương quan chuỗi (Bellemare et al., 2017)",
            en: "Avoid naive lagged-X instruments ('lagged explanatory variables') when unobserved shocks persist over time (Bellemare et al., 2017)",
            zh: "当不可观测冲击具有跨期持续性时，切忌简单使用解释变量滞后项充当工具变量（Bellemare et al., 2017）",
          },
          {
            vi: "Luôn giải thích rõ ước lượng 2SLS đang đo hiệu ứng LATE (Local Average Treatment Effect trên nhóm Compliers) chứ không phải ATE toàn dân số",
            en: "Clarify whether your 2SLS estimate identifies LATE (for compliers) rather than population-wide ATE",
            zh: "在论文中须明确交代 2SLS 识别的是依从者局部平均处理效应（LATE），而非总体平均效应（ATE）",
          },
        ],
        goldenRule: "Valid IV = Strong First Stage (Effective F) + Institutional Exclusion Story",
        dictionarySlugs: [
          "two-stage-least-squares",
          "exclusion-restriction",
          "weak-instruments-problem",
        ],
        practiceLabHref: "/mo-phong",
        practiceLabLabel: {
          vi: "Thực hành tại Lab Mô phỏng Định lượng",
          en: "Explore Quantitative Simulation Lab",
          zh: "进入科研模拟实验室体验",
        },
      },
      {
        id: "rm301-m3",
        lessonNumber: 3,
        title: {
          vi: "Sai phân Kép Hiện đại (Staggered DID) & Độ nhạy Xu hướng Song song",
          en: "Modern Staggered Difference-in-Differences & HonestDiD Sensitivity",
          zh: "现代交错双重差分（Staggered DID）与平行趋势敏感性分析",
        },
        durationMin: 50,
        lectureSummary: {
          vi: "Khi chính sách hoặc cú sốc diễn ra ở nhiều thời điểm khác nhau giữa các địa phương/doanh nghiệp (Staggered Adoption) và hiệu ứng thay đổi theo thời gian, hồi quy TWFE truyền thống dùng nhóm đã chịu can thiệp sớm làm nhóm đối chứng cho nhóm chịu can thiệp muộn ('Forbidden comparisons'), sinh ra trọng số âm có thể đảo ngược dấu hệ số ước lượng (Goodman-Bacon, 2021). Giải pháp chuẩn Q1 hiện nay: (1) Phân rã Goodman-Bacon để chẩn đoán; (2) Dùng ước lượng bền vững với dị biệt Callaway & Sant'Anna (2021), Sun & Abraham (2021) hoặc Wooldridge ETWFE; (3) Vẽ đồ thị Event-Study động và chạy kiểm định độ nhạy Rambachan & Roth (2023 - HonestDiD) cho phép xu hướng song song lệch nhẹ tới ngưỡng M-bar.",
          en: "Under staggered treatment timing with dynamic effects, conventional Two-Way Fixed Effects (TWFE) uses early-treated units as controls for late-treated units, generating negative weights that can flip coefficient signs (Goodman-Bacon, 2021). Q1 best practice: run Goodman-Bacon diagnostics, estimate group-time ATTs via Callaway & Sant'Anna (2021) or Sun & Abraham (2021), plot dynamic event-study leads/lags, and report HonestDiD breakdown bounds (Rambachan & Roth, 2023).",
          zh: "在交错政策冲击且处理效应随时间动态演变的情境下，传统双向固定效应（TWFE）会将早受干预个体充当晚受干预个体的对照组，产生负权重甚至令估计符号反转（Goodman-Bacon, 2021）。当前顶刊标准做法：报告 Goodman-Bacon 分解，采用 Callaway & Sant'Anna（2021）或 Sun & Abraham（2021）稳健估计量，绘制动态事件研究图，并补充 HonestDiD 平行趋势敏感性边界（Rambachan & Roth, 2023）。",
        },
        keyTakeaways: [
          {
            vi: "Hệ số pre-trend không có ý nghĩa thống kê chưa đảm bảo 100% xu hướng song song do lực thống kê thấp (Roth, 2022) — hãy bổ sung HonestDiD",
            en: "Insignificant pre-trend leads do not prove parallel trends due to low power (Roth, 2022)—always pair event studies with HonestDiD",
            zh: "事前趋势系数不显著并不等同于证明了平行趋势（可能源于低功效，Roth, 2022），务必配合 HonestDiD 敏感性检验",
          },
          {
            vi: "Luôn gom cụm sai số chuẩn (Cluster-robust SEs) ở cấp độ đơn vị nhận chính sách (ví dụ: cấp tỉnh hoặc cấp ngành)",
            en: "Cluster standard errors at the level of treatment assignment (e.g., state, industry, or firm) to prevent serial-correlation overrejection",
            zh: "标准误必须聚类到政策分配层级（如省份、行业或企业），防止序列相关导致虚假显著",
          },
        ],
        goldenRule: "Staggered Timing -> Callaway & Sant'Anna / Sun & Abraham + Event-Study + HonestDiD",
        dictionarySlugs: [
          "difference-in-differences",
          "callaway-santanna-staggered-did",
          "honestdid-parallel-trends-sensitivity",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/difference-in-differences",
        practiceLabLabel: {
          vi: "Mở Trạm Chuyên sâu DID",
          en: "Open Staggered DID Method Studio",
          zh: "打开双重差分 (DID) 专项实验室",
        },
      },
      {
        id: "rm301-m4",
        lessonNumber: 4,
        title: {
          vi: "Đứt gãy Hồi quy (RDD) & Bảng Động System GMM",
          en: "Regression Discontinuity (RDD) & Dynamic Panel System GMM",
          zh: "断点回归设计（RDD）与动态面板系统 GMM",
        },
        durationMin: 45,
        lectureSummary: {
          vi: "Khi quyền nhận can thiệp được quyết định bởi một ngưỡng điểm cắt trên biến liên tục (Running variable X ≥ c), RDD khai thác tính ngẫu nhiên cục bộ quanh ngưỡng c. Bắt buộc kiểm tra: (1) Kiểm định mật độ McCrary / Cattaneo-Jansson-Ma (p > 0.05 chứng tỏ đối tượng không thao túng điểm số để nhảy qua ngưỡng); (2) Chọn băng thông tối ưu MSE (Calonico, Cattaneo & Titiunik) dùng đa thức bậc 1 hoặc bậc 2 cục bộ (tránh đa thức bậc cao toàn cục theo Gelman & Imbens, 2019). Với dữ liệu bảng ngắn (N lớn, T nhỏ) có biến phụ thuộc trễ Y_{i,t-1}, dùng System GMM (Blundell & Bond, 1998) nhưng bắt buộc báo cáo AR(2) p > 0.05, Hansen J p nằm trong vùng hợp lý (0.10–0.80) và số biến công cụ nhỏ hơn số đơn vị N (Roodman, 2009).",
          en: "When treatment triggers at a known cutoff c on a continuous running variable, RDD identifies local causal effects near c—requiring McCrary/CJM density tests (p > 0.05 ruling out sorting manipulation), covariate smoothness checks, and MSE-optimal local linear bandwidths (avoid high-order global polynomials per Gelman & Imbens, 2019). For short dynamic panels (large N, small T) with lagged Y_{i,t-1}, System GMM demands AR(2) p > 0.05, bounded instrument count < N, and non-trivial Hansen J p-values (Roodman, 2009).",
          zh: "当干预由连续配置变量跨越阈值 c 触发时，RDD 利用断点邻域局部随机化识别因果效应：须通过 McCrary/CJM 密度检验（p > 0.05 排除人为操纵跨线）、协变量平滑性检验及 MSE 最优带宽局部线性拟合（避免高阶全局多项式）。对于大 N 小 T 动态面板，采用系统 GMM 时须严格报告 AR(2) p > 0.05、工具变量总数小于个体数 N 且 Hansen J 检验处于合理区间（Roodman, 2009）。",
        },
        keyTakeaways: [
          {
            vi: "Trong System GMM, Hansen J p = 1.000 là dấu hiệu cảnh báo đỏ của hiện tượng quá nhiều biến công cụ (Instrument proliferation) chứ không phải mô hình hoàn hảo!",
            en: "In System GMM, a Hansen J p-value of 1.000 is a classic red flag of instrument proliferation weakening the test—collapse lags!",
            zh: "在系统 GMM 中，Hansen J 检验 p = 1.000 绝非“完美通过”，而是工具变量过多导致检验失效的典型警报！",
          },
          {
            vi: "Trong RDD, luôn chạy Placebo cutoffs (dịch ngưỡng giả sang trái/phải) và Donut-hole RDD để chứng minh độ vững",
            en: "Run placebo cutoffs and donut-hole exclusions around the threshold to prove RDD robustness",
            zh: "在 RDD 中应补充虚构断点安慰剂检验（Placebo cutoffs）与甜甜圈剔除检验以强化稳健性",
          },
        ],
        goldenRule: "RDD: CJM Density p > 0.05 + Local Linear | GMM: Instruments < N + AR(2) p > 0.05",
        dictionarySlugs: [
          "regression-discontinuity-design-rdd",
          "mccrary-density-test",
          "blundell-bond-system-gmm",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/regression-discontinuity-design",
        practiceLabLabel: {
          vi: "Khám phá Trạm RDD & Panel GMM",
          en: "Explore RDD & Panel Method Guides",
          zh: "查看断点回归与动态面板方法指南",
        },
      },
    ],
  },
  {
    id: "course-experimental-design",
    code: "RM-302",
    paradigm: "causal",
    level: "phd",
    estimatedHours: 7,
    title: {
      vi: "Thiết kế Thực nghiệm Khoa học Xã hội & Hành vi Chuẩn Tạp chí Q1",
      en: "Experimental Design for Behavioral & Social Sciences (Q1 Standard)",
      zh: "社会与行为科学实验设计实战（Q1 顶刊标准）",
    },
    subtitle: {
      vi: "Khung hiệu lực Libby Boxes, quy tắc cỡ mẫu tương tác 16×, kiểm soát kích thích Ceteris Paribus, CONSORT-SPI và Floodlight Johnson-Neyman",
      en: "Libby Boxes validity, 16x interaction power, Ceteris Paribus stimuli, CONSORT-SPI attrition, and Johnson-Neyman Floodlight",
      zh: "涵盖 Libby 效度框图、16 倍交互样本量法则、刺激材料控制、CONSORT-SPI 与泛光灯交互分析",
    },
    learningOutcomes: [
      {
        vi: "Thiết kế chuỗi đa thực nghiệm (Multi-study package) vừa chứng minh cơ chế trung gian vừa mở rộng độ giá trị sinh thái",
        en: "Architect multi-study experimental packages combining lab mechanism tests with incentive-compatible behavioral outcomes",
        zh: "构建兼具心理机制验证与激励相容真实行为测量的多实验递进证据链",
      },
      {
        vi: "Tránh được hai lỗi chí mạng khiến bài thực nghiệm bị loại ngay: Loại đáp viên trượt Manipulation Check sau ngẫu nhiên hóa và Cỡ mẫu tương tác quá nhỏ",
        en: "Eliminate fatal experimental flaws: post-randomization exclusion of manipulation-check failures and underpowered 2x2 interactions",
        zh: "杜绝两大实验拒稿硬伤：随机化后剔除操纵检验未通过样本、以及 2x2 交互设计统计功效严重不足",
      },
    ],
    modules: [
      {
        id: "rm302-m1",
        lessonNumber: 1,
        title: {
          vi: "Khung Libby Boxes & Quy tắc Cỡ mẫu Tương tác 4× / 16×",
          en: "Libby Boxes Predictive Validity & The 4x / 16x Interaction Power Rule",
          zh: "Libby Boxes 效度框架与 4 倍 / 16 倍交互样本量铁律",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Khung Libby, Bloomfield & Nelson (2002) tách thí nghiệm thành tầng Khái niệm (X -> Y) và tầng Vận hành (Thao túng x -> Đo lường y) cùng các biến nhiễu cần khóa chặt bằng ngẫu nhiên hóa. Khi chuyển từ kiểm định hiệu ứng chính sang kiểm định tương tác 2×2: Simonsohn (2014) chứng minh tương tác triệt tiêu hoàn toàn (Knockout interaction) cần cỡ mẫu mỗi ô gấp 4 LẦN (4×), còn Gelman (2018) chỉ ra tương tác suy giảm một nửa (50% attenuation) cần tổng cỡ mẫu gấp tới 16 LẦN (16×) để đạt cùng lực thống kê 80%!",
          en: "Libby Boxes separate conceptual constructs from operational manipulations and measures while highlighting rival confounds. Critically, testing 2x2 interactions requires far larger samples than main effects: Simonsohn (2014) proved a knockout interaction needs 4x the per-cell N of a main effect, and Gelman (2018) showed a 50% partial-attenuation interaction requires 16x sample size to achieve 80% power.",
          zh: "Libby 效度框图将抽象理论层与实验操作层清晰分离。在样本量规划上，检验 2×2 交互效应所需样本远超主效应：Simonsohn（2014）证明完全消除型交互每组需主效应 4 倍样本量，而 Gelman（2018）证明效应减半型部分衰减交互更需高达 16 倍样本量才能维持 80% 统计功效！",
        },
        keyTakeaways: [
          {
            vi: "Thiết kế 2×2 chỉ có 30 người/ô (N = 120) gần như luôn thiếu lực thống kê nghiêm trọng trừ khi hiệu ứng cực lớn",
            en: "Legacy n = 30 per cell (N = 120) 2x2 designs are severely underpowered for realistic social-science interactions",
            zh: "传统每格 n = 30（总 N = 120）的 2×2 实验在面对真实社科交互效应时统计功效极度匮乏",
          },
          {
            vi: "Kết hợp Moderation-of-Process (thao túng trực tiếp biến trung gian ở Study 2) thuyết phục hơn chỉ chạy PROCESS Model 4 trên biến đo lường",
            en: "Pair measurement-of-mediation with experimental Moderation-of-Process designs across multiple studies",
            zh: "结合“过程调节设计”（在后续子实验中直接操纵中介机制），比单纯对测量中介跑回归更具因果说服力",
          },
        ],
        goldenRule: "Knockout Interaction = 4× Main-Effect N | 50% Attenuation = 16× Main-Effect N",
        dictionarySlugs: [
          "predictive-validity-framework-libby-boxes",
          "attenuation-interaction-power-rule",
          "factorial-design",
        ],
        practiceLabHref: "/thi-nghiem/ma-tran-thiet-ke",
        practiceLabLabel: {
          vi: "Tính Cỡ mẫu 16× tại Studio Thí nghiệm",
          en: "Compute 16x Power in Experiment Studio",
          zh: "前往实验工作室计算 16 倍交互样本量",
        },
      },
      {
        id: "rm302-m2",
        lessonNumber: 2,
        title: {
          vi: "Kiểm soát Kích thích Ceteris Paribus, Đạo đức IRB & Thứ tự Bảng hỏi",
          en: "Ceteris Paribus Stimulus Control, Flow Order & IRB Ethics Traditions",
          zh: "刺激材料逐词控制（Ceteris Paribus）、问卷顺序与伦理规范",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Hai kịch bản tình huống (Vignettes) giữa nhóm Thực nghiệm và Đối chứng phải giống hệt nhau về độ dài, giọng điệu, thông tin nền và chỉ khác đúng duy nhất yếu tố được thao túng (Ceteris Paribus). Trong bảng hỏi thực nghiệm, luôn đo Biến phụ thuộc chính Y TRƯỚC câu hỏi Kiểm tra thao túng (Manipulation Check) để tránh làm lộ mục đích thí nghiệm (Experimenter Demand Effects). Về đạo đức: Tâm lý học/Marketing cho phép che giấu mục tiêu tạm thời nếu có giải thích sau thí nghiệm (Debriefing), nhưng Kinh tế học thực nghiệm áp dụng luật Zero-Deception (tuyệt đối không lừa dối đáp viên!).",
          en: "Experimental vignettes must preserve strict Ceteris Paribus lexical parity—varying ONLY the focal manipulation while holding length, tone, and background constant. Measure the primary Dependent Variable BEFORE Manipulation Checks to prevent demand effects. Respect disciplinary ethics: Psychology/Consumer research permits benign cover stories with mandatory debriefing, whereas Experimental Economics enforces a strict Zero-Deception rule.",
          zh: "实验情境材料须严格遵守“其他条件不变（Ceteris Paribus）”原则，除核心操纵词句外保持字数、语气与背景信息高度一致。问卷流程上应先测量核心因变量 Y，再放置操纵检验题，以免触发实验者需求效应。伦理上需注意学科差异：心理学允许无害掩护故事加事后解盲，而实验经济学严守“零欺骗（Zero-Deception）”铁律。",
        },
        keyTakeaways: [
          {
            vi: "Bổ sung ít nhất 1 biến phụ thuộc hành vi thực hoặc tương thích khuyến khích (Incentive-compatible choice) thay vì chỉ hỏi ý định 7 mức",
            en: "Include at least one incentive-compatible or real behavioral DV alongside self-reported Likert intentions",
            zh: "除李克特自我报告意愿题外，至少纳入一项激励相容或真实行为选择指标",
          },
          {
            vi: "Với thiết kế Within-Subjects, bắt buộc đảo thứ tự bằng Williams Balanced Latin Square để khử hiệu ứng mệt mỏi/chuyển tiếp",
            en: "In within-subjects designs, rotate stimulus order via Williams Balanced Latin Squares to neutralize carryover",
            zh: "在被试内设计中必须采用 Williams 平衡拉丁方轮换呈现顺序以消除残留效应",
          },
        ],
        goldenRule: "Stimulus -> Primary DV -> Mediator -> Manipulation Check -> Demographics -> Debrief",
        dictionarySlugs: [
          "experimental-vignette-methodology-evm",
          "manipulation-check-measure",
          "counterbalancing-latin-square",
        ],
        practiceLabHref: "/thi-nghiem/kich-thich-irb",
        practiceLabLabel: {
          vi: "Soi Ceteris Paribus tại Trạm 03",
          en: "Audit Stimulus Parity in Station 03",
          zh: "在实验第 03 站逐词审计刺激材料",
        },
      },
      {
        id: "rm302-m3",
        lessonNumber: 3,
        title: {
          vi: "Hao hụt Mẫu Lệch (Differential Attrition), ITT vs LATE & CONSORT-SPI",
          en: "Differential Attrition, ITT vs. CACE/LATE & CONSORT-SPI Reporting",
          zh: "差异化样本流失、意向性分析（ITT）与 CONSORT-SPI 报告",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Một cái bẫy chết người trong thí nghiệm trực tuyến: Nếu điều kiện Treatment khó hơn khiến 22% đáp viên bỏ cuộc giữa chừng trong khi nhóm Control chỉ bỏ cuộc 4%, việc phân tích trên những người còn lại đã phá vỡ hoàn toàn phân bổ ngẫu nhiên ban đầu (Differential Attrition Bias)! Tương tự, việc tự ý xóa những người trả lời sai Manipulation Check khỏi mẫu phân tích chính sẽ gây thiên lệch chọn mẫu hậu ngẫu nhiên hóa (Aronow, Baron & Pinson, 2019). Chuẩn mực Q1 yêu cầu báo cáo ước lượng Intention-to-Treat (ITT) trên toàn mẫu đã phân nhóm, dùng biến phân nhóm làm IV để ước lượng CACE/LATE nếu cần, và vẽ sơ đồ luồng CONSORT-SPI 2018.",
          en: "If a demanding treatment causes 22% dropout versus 4% in control, analyzing completers destroys random assignment (Differential Attrition). Likewise, dropping post-randomization manipulation-check failures induces conditioning bias (Aronow et al., 2019). Always report Intention-to-Treat (ITT) as the primary benchmark, use random assignment as an instrument for CACE/LATE compliance, and disclose participant flow via CONSORT-SPI 2018.",
          zh: "在线实验常见致命陷阱：若高难度处理组中途退出率达 22% 而对照组仅 4%，仅分析完答样本将彻底破坏随机分组平衡（差异化流失偏误）！同理，随机分组后擅自剔除操纵检验未通过者也会引入事后选择偏误（Aronow et al., 2019）。顶刊要求以全随机样本的意向性分析（ITT）为主基准，必要时以随机分配作工具变量估计 CACE/LATE，并绘制 CONSORT-SPI 2018 流程图。",
        },
        keyTakeaways: [
          {
            vi: "Chỉ được lọc loại đáp viên bằng câu hỏi sàng lọc chú ý đặt TRƯỚC bước phân nhóm ngẫu nhiên!",
            en: "Filter inattentive respondents via pre-randomization attention screener items, NEVER post-treatment",
            zh: "注意力筛查剔除必须在随机分组触发之前完成，严禁在处理刺激呈现后选择性删样本",
          },
          {
            vi: "Luôn chạy kiểm định Chi-bình phương kiểm tra tỷ lệ rớt mẫu có khác biệt giữa các ô thực nghiệm hay không",
            en: "Always report a Chi-square test of attrition parity across all experimental cells",
            zh: "必须在正文中报告各实验组间流失率是否存在显著差异的卡方检验结果",
          },
        ],
        goldenRule: "Screen BEFORE Randomization | Analyze Full Sample via ITT + CONSORT-SPI",
        dictionarySlugs: [
          "consort-spi-2018-statement",
          "intention-to-treat-analysis",
          "differential-attrition-experiments",
        ],
        practiceLabHref: "/thi-nghiem/thu-thap-consort",
        practiceLabLabel: {
          vi: "Mô phỏng Hao hụt & Xuất CONSORT SVG",
          en: "Simulate Attrition & CONSORT SVG",
          zh: "模拟样本流失并导出 CONSORT 流程图",
        },
      },
      {
        id: "rm302-m4",
        lessonNumber: 4,
        title: {
          vi: "Phân tích Simple Slopes, Floodlight (Johnson-Neyman) & Báo cáo JARS-Quant",
          en: "Simple Slopes, Johnson-Neyman Floodlight & JARS-Quant Packaging",
          zh: "简单斜率、Johnson-Neyman 泛光灯分析与 JARS-Quant 规范成稿",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Khi biến điều tiết W là một biến liên tục (ví dụ: tuổi, mức độ lo âu, kiến thức tài chính), tuyệt đối KHÔNG cắt đôi biến liên tục theo trung vị (Median split) thành nhóm Cao/Thấp vì làm mất tới 38% lực thống kê và có thể tạo ra tương tác giả tạo (Spiller et al., 2013)! Thay vào đó, hãy giữ nguyên biến liên tục và chạy phân tích Floodlight (kỹ thuật Johnson-Neyman) để tìm chính xác miền giá trị ngưỡng W* nơi hiệu ứng của X lên Y chuyển từ không có ý nghĩa sang có ý nghĩa thống kê (p < 0.05).",
          en: "When a moderator W is continuous, NEVER dichotomize it via a median split—doing so discards power and fabricates spurious results (Spiller et al., 2013). Keep W continuous in your interaction regression and apply Johnson-Neyman Floodlight analysis to identify the exact threshold region(s) W* where the simple effect of X on Y becomes statistically significant, reporting full APA JARS-Quant effect sizes and 95% CIs.",
          zh: "当调节变量 W 为连续变量时，严禁按中位数一刀切（Median split）人为拆成高低两组——这不仅损失大量统计功效，还可能制造虚假显著（Spiller et al., 2013）！正确做法是保留连续交互项并运行 Johnson-Neyman 泛光灯分析（Floodlight），精确标定处理效应达到显著水平的临界阈值区间 W*，同时遵循 JARS-Quant 完整报告效应量与置信区间。",
        },
        keyTakeaways: [
          {
            vi: "Dùng Spotlight (±1 SD) khi chỉ muốn minh họa tại 2 điểm tiêu biểu, dùng Floodlight (JN) để vẽ toàn bộ miền ý nghĩa",
            en: "Use Spotlight (+/-1 SD) for illustrative point estimates and Floodlight (Johnson-Neyman) to map the full significance region",
            zh: "聚光灯分析（±1 SD）用于特定代表点展示，泛光灯分析（JN）则揭示全量程显著性边界",
          },
          {
            vi: "Báo cáo đầy đủ F, bậc tự do (df1, df2), p chính xác, partial eta-squared và Cohen's d cho từng cặp đối chiếu kế hoạch",
            en: "Report F(df1, df2), exact p, partial eta-squared, and Cohen's d with 95% CIs for every planned contrast",
            zh: "每项计划对比均须完整报告 F(df1, df2)、精确 p 值、偏 η² 与 Cohen's d 及其 95% 置信区间",
          },
        ],
        goldenRule: "Continuous Moderator -> NO Median Split -> Run Johnson-Neyman Floodlight",
        dictionarySlugs: [
          "johnson-neyman-technique",
          "spotlight-analysis",
          "jars-quant-reporting-standards",
        ],
        practiceLabHref: "/thi-nghiem/phan-tich-tuong-tac",
        practiceLabLabel: {
          vi: "Vẽ Đồ thị Floodlight tại Trạm 05",
          en: "Plot JN Floodlight in Station 05",
          zh: "在实验第 05 站绘制 JN 泛光灯曲线",
        },
      },
    ],
  },
  {
    id: "course-qualitative-gioia",
    code: "RM-303",
    paradigm: "qualitative",
    level: "phd",
    estimatedHours: 7,
    title: {
      vi: "Nghiên cứu Định tính Xây dựng Lý thuyết: Gioia, Case Study & Thematic Analysis",
      en: "Qualitative Theory Building: Gioia, Case Study & Reflexive Thematic Analysis",
      zh: "质性研究与理论构建：Gioia 方法、案例研究与反思性主题分析",
    },
    subtitle: {
      vi: "Vượt qua định kiến 'định tính thiếu khách quan' bằng quy trình lấy mẫu lý thuyết, bão hòa dữ liệu, cấu trúc 3 tầng Gioia và đối chiếu đa tình huống",
      en: "Overcome qualitative skepticism via theoretical sampling, saturation audits, 3-tier Gioia data structures, and cross-case replication",
      zh: "通过理论抽样、饱和度透明检验、Gioia 三层数据结构与跨案例复制逻辑确立高水准质性严谨度",
    },
    learningOutcomes: [
      {
        vi: "Phân biệt khi nào dùng Gioia (xây dựng khái niệm quy nạp sâu), Eisenhardt/Yin (so sánh đa tình huống) và Braun & Clarke (Reflexive TA)",
        en: "Select appropriately among Gioia inductive coding, Yin/Eisenhardt comparative cases, and Braun & Clarke Reflexive TA",
        zh: "准确匹配 Gioia 归纳法、Yin/Eisenhardt 多案例比较与 Braun & Clarke 反思性主题分析的适用场景",
      },
      {
        vi: "Biết cách chuyển hóa Sơ đồ Cấu trúc Dữ liệu (Data Structure) tĩnh thành Mô hình Lý thuyết Động (Dynamic Process Model)",
        en: "Transform a static three-column Data Structure into a dynamic, arrow-driven grounded theory model",
        zh: "将静态的三列数据结构图（Data Structure）升华为包含动态机制箭头的扎根理论过程模型",
      },
    ],
    modules: [
      {
        id: "rm303-m1",
        lessonNumber: 1,
        title: {
          vi: "Lấy mẫu Lý thuyết (Theoretical Sampling) & Chứng minh Độ Bão hòa",
          en: "Theoretical Sampling, Information Power & Proving Saturation",
          zh: "理论抽样（Theoretical Sampling）、信息效能与理论饱和度证明",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Nghiên cứu định tính KHÔNG dùng lấy mẫu ngẫu nhiên đại diện thống kê mà dùng Lấy mẫu có chủ đích / Lấy mẫu lý thuyết (Theoretical Sampling): thu thập và mã hóa song song, dùng kết quả phỏng vấn ca trước để chọn ca tiếp theo giúp làm rõ hoặc phản biện các nhánh lý thuyết đang hình thành. Khi viết bài Q1, không được chỉ tuyên bố suông 'chúng tôi dừng ở phỏng vấn thứ 24 vì đạt bão hòa' — hãy lập bảng/đồ thị theo dõi số mã bậc 1 mới phát sinh qua từng đợt phỏng vấn (Guest, Bunce & Johnson, 2006) chứng minh 3–4 cuộc cuối không xuất hiện thêm chủ đề lý thuyết mới!",
          en: "Qualitative inquiry relies on purposive and Theoretical Sampling rather than statistical representativeness—iteratively sampling cases that illuminate or challenge emerging conceptual categories. Never assert 'saturation was reached at N = 24' without evidence: present a code-emergence tracking table showing zero new second-order themes across the final 3–4 interviews alongside Malterud's Information Power criteria.",
          zh: "质性研究不追求统计代表性随机抽样，而是采用目的性抽样与理论抽样：边采集边编码，依据初步浮现的概念线索选择下一位受访者或极端案例。投稿顶刊时切忌空口声称“访谈至第 24 人达到饱和”，应附上新编码浮现追踪表，实证展示最后 3–4 场访谈不再产生新的二阶理论主题。",
        },
        keyTakeaways: [
          {
            vi: "Tam giác đạc dữ liệu (Triangulation): Kết hợp phỏng vấn sâu + quan sát hiện trường + tài liệu lưu trữ nội bộ để tránh lệ thuộc lời kể hồi tưởng",
            en: "Triangulate semi-structured interviews with archival documents and field observations to counter retrospective sensemaking bias",
            zh: "通过深度访谈、内部档案文献与现场观察的三角互证（Triangulation），克服事后回忆偏差",
          },
          {
            vi: "Cỡ mẫu định tính phụ thuộc vào Information Power (độ hẹp mục tiêu, tính đặc thù mẫu, chất lượng đối thoại) chứ không có con số cố định máy móc",
            en: "Qualitative sample adequacy depends on Information Power (aim specificity, dialogue quality, case depth), not a rigid universal magic number",
            zh: "质性样本充足性取决于信息效能（研究聚焦度、对话深度、理论支撑度），而非机械的固定人数",
          },
        ],
        goldenRule: "Sample for Theoretical Insight + Track New Code Decay to Prove Saturation",
        dictionarySlugs: [
          "theoretical-sampling",
          "data-saturation-vs-theoretical-saturation",
          "triangulation",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/tinh-co-mau",
        practiceLabLabel: {
          vi: "Ước lượng Cỡ mẫu Định tính tại Lab",
          en: "Estimate Qualitative N in Power Lab",
          zh: "在样本量实验室评估质性信息效能",
        },
      },
      {
        id: "rm303-m2",
        lessonNumber: 2,
        title: {
          vi: "Phương pháp Gioia: Từ Khái niệm Bậc 1 đến Mô hình Lý thuyết Động",
          en: "The Gioia Methodology: 3-Tier Data Structure to Dynamic Theory",
          zh: "Gioia 方法论：从三层数据结构到动态过程理论模型",
        },
        durationMin: 45,
        lectureSummary: {
          vi: "Hệ phương pháp Gioia, Corley & Hamilton (2013) giải quyết bài toán cân bằng giữa trải nghiệm người trong cuộc và khái quát hóa khoa học qua Cấu trúc dữ liệu 3 tầng: (1) 1st-Order Concepts — giữ sát từ vựng và cách diễn đạt thực tế của người trả lời; (2) 2nd-Order Themes — nhà nghiên cứu bước lùi lại để đặt tên ở tầm khái niệm lý thuyết trừu tượng; (3) Aggregate Dimensions — gom thành các chiều kích cấu trúc cốt lõi. CẢNH BÁO TỪ CHÍNH GIOIA: Rất nhiều bài báo bị loại vì dừng lại ở hình vẽ các hộp chữ nhật Data Structure tĩnh! Data Structure mới chỉ là 'bức ảnh chụp giải phẫu tĩnh', bạn BẮT BUỘC phải vẽ tiếp một Mô hình Lý thuyết Động (Grounded Theory Process Model) có các mũi tên giải thích các chiều kích đó tương tác, thúc đẩy nhau theo thời gian như thế nào!",
          en: "Gioia, Corley, and Hamilton (2013) structure inductive rigor across three tiers: (1) Informant-centric 1st-Order Concepts preserving lived vocabulary, (2) Researcher-centric 2nd-Order Theoretical Themes, and (3) Aggregate Dimensions. CRITICAL WARNING: Do not confuse the static Data Structure box diagram with your theory! You MUST translate those boxes into a dynamic Grounded Theory Model with relational arrows explaining process mechanisms over time.",
          zh: "Gioia 等（2013）通过三层数据结构平衡受访者视角与理论抽象：（1）保留受访者原话语境的一阶概念；（2）研究者理论升华的二阶主题；（3）顶层聚合维度。核心警示：静态的三列数据结构图绝非理论本身！研究者必须进一步绘制包含因果/演进箭头的动态扎根过程模型，阐明各维度如何随时间互动演化。",
        },
        keyTakeaways: [
          {
            vi: "Trình bày song song Bảng trích dẫn minh chứng (Proof Quotes Table) cho từng 2nd-Order Theme để tăng tính minh bạch ngoài chính văn",
            en: "Pair narrative prose with a structured Representative Quotes Table supporting every 2nd-Order Theme",
            zh: "正文叙事之外应配套“二阶主题代表性访谈引语证据表”，大幅增强审稿人信任度",
          },
          {
            vi: "Tránh lạm dụng khuôn mẫu Gioia một cách máy móc nếu bài toán của bạn là phân tích diễn ngôn hoặc hiện tượng học sâu (Pratt et al., 2020)",
            en: "Avoid forcing boilerplate Gioia templates onto phenomenological or discourse studies where other traditions fit better (Pratt et al., 2020)",
            zh: "避免机械套用模板（Pratt et al., 2020），若研究聚焦深层生活体验或话语权力，应选用现象学或话语分析",
          },
        ],
        goldenRule: "Data Structure (Static Anatomy) + Relational Arrows (Physiology) = Grounded Theory",
        dictionarySlugs: [
          "gioia-methodology",
          "grounded-theory",
          "constant-comparative-method",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/gioia-grounded-theory",
        practiceLabLabel: {
          vi: "Mở Trạm Gioia & Grounded Theory",
          en: "Open Gioia & Grounded Theory Studio",
          zh: "打开 Gioia 与扎根理论专页",
        },
      },
      {
        id: "rm303-m3",
        lessonNumber: 3,
        title: {
          vi: "Nghiên cứu Đa Tình huống (Yin & Eisenhardt) vs Reflexive Thematic Analysis",
          en: "Comparative Case Studies (Yin/Eisenhardt) vs. Reflexive TA (Braun & Clarke)",
          zh: "多案例比较研究（Yin/Eisenhardt）与反思性主题分析（Braun & Clarke）",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Trong nghiên cứu Đa tình huống (4–10 cases theo Eisenhardt, 1989; Yin, 2018), logic khái quát hóa là Khái quát hóa phân tích (Analytic Generalization) qua nhân bản theo nghĩa đen (Literal replication — các ca giống nhau cho kết quả giống nhau) và nhân bản theo lý thuyết (Theoretical replication — các ca đối cực Polar types cho kết quả trái ngược đúng như lý thuyết dự đoán). Trong khi đó, nếu làm Thematic Analysis theo Braun & Clarke (2006, 2019), cần phân biệt rõ trường phái Coding Reliability (dùng codebook cố định và tính Krippendorff's Alpha / Cohen's Kappa giữa 2 người mã hóa) với trường phái Reflexive TA (đề cao tính phản tư chủ quan của nhà nghiên cứu — không ép tính Kappa cơ học cho Reflexive TA!).",
          en: "Multi-case theory building (4–10 polar or matched cases per Eisenhardt, 1989; Yin, 2018) relies on Analytic Generalization through within-case analysis followed by cross-case pattern matching. Meanwhile, in Thematic Analysis, Braun & Clarke (2019) warn against muddling paradigms: Coding-Reliability TA uses a structured codebook and intercoder Krippendorff's alpha, whereas Reflexive TA treats researcher subjectivity as an analytic resource rather than 'error' to be normed via kappa.",
          zh: "多案例理论构建（通常选取 4–10 个极化或配对案例，Eisenhardt, 1989; Yin, 2018）依托案例内深描与跨案例模式匹配的“分析性推广”逻辑。而在主题分析中，Braun & Clarke（2019）强调切勿混淆流派：编码信度取向采用结构化编码簿并计算 Krippendorff's α，而反思性主题分析（Reflexive TA）视研究者反思性为核心资源，不应生搬硬套评分者一致性系数。",
        },
        keyTakeaways: [
          {
            vi: "Chọn các tình huống đối cực (Polar cases: 3 doanh nghiệp chuyển đổi số thành công rực rỡ vs 3 doanh nghiệp thất bại nặng nề) giúp cơ chế nổi bật rõ nhất",
            en: "Sampling polar-type cases (high-performing vs. failed trajectories) sharpens theoretical contrast in Eisenhardt designs",
            zh: "选取极化对比案例（如高成功组与典型失败组对照）最有助于凸显核心因果机制差异",
          },
          {
            vi: "Báo cáo rõ 4 tiêu chuẩn độ tin cậy định tính của Lincoln & Guba: Credibility, Transferability, Dependability, Confirmability",
            en: "Document Lincoln & Guba's four trustworthiness criteria: Credibility, Transferability, Dependability, and Confirmability",
            zh: "规范交代质性可信度四准则（Lincoln & Guba）：真实性、可迁移性、可靠性与可确认性",
          },
        ],
        goldenRule: "Eisenhardt/Yin = Replication Logic | Braun & Clarke = Don't Mix Reflexive TA with Positivist Kappa",
        dictionarySlugs: [
          "case-study",
          "reflexive-thematic-analysis-braun-clarke-2019",
          "trustworthiness",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/case-study-research",
        practiceLabLabel: {
          vi: "Khám phá Trạm Case Study & TA",
          en: "Explore Case Study Method Studio",
          zh: "查看案例研究方法指南",
        },
      },
      {
        id: "rm303-m4",
        lessonNumber: 4,
        title: {
          vi: "Thiết kế Hỗn hợp (Mixed Methods) & Bảng Tích hợp Joint Display",
          en: "Mixed Methods Integration & Joint Display Architecture",
          zh: "混合方法研究设计与联合展示表（Joint Display）整合",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Một nghiên cứu đặt cạnh nhau 1 phần định tính và 1 phần định lượng mà hai phần không đối thoại với nhau chỉ là Multi-method rời rạc chứ chưa phải Mixed Methods chuẩn mực (Creswell & Plano Clark, 2018). Có 3 kiến trúc cốt lõi: (1) Exploratory Sequential (QUAL -> quan: phỏng vấn khám phá để xây dựng thang đo mới rồi khảo sát diện rộng kiểm định); (2) Explanatory Sequential (QUAN -> qual: khảo sát phát hiện kết quả bất ngờ rồi phỏng vấn sâu giải thích tại sao); (3) Convergent Parallel (QUAN + QUAL thu thập đồng thời rồi đối chiếu). Vũ khí ăn điểm Q1 của Mixed Methods là Bảng Joint Display đặt song song số liệu thống kê và trích dẫn định tính tương ứng để rút ra Meta-inferences!",
          en: "Running qualitative and quantitative studies side by side without analytical integration is parallel multi-method work, NOT true Mixed Methods (Creswell & Plano Clark, 2018). Choose among Exploratory Sequential (QUAL -> quan for instrument building), Explanatory Sequential (QUAN -> qual to unpack surprising paths), or Convergent designs—and anchor integration in an explicit Joint Display table generating meta-inferences.",
          zh: "将质性与定量部分简单并列而缺乏深度对话仅属多方法拼盘，并非真正的混合方法研究（Creswell & Plano Clark, 2018）。须明确采用探索性顺序（QUAL -> quan，用于开发新工具）、解释性顺序（QUAN -> qual，用于深挖异常路径）或收敛并行设计，并通过联合展示表（Joint Display）将统计证据与质性引语同框对映以提炼元推论。",
        },
        keyTakeaways: [
          {
            vi: "Ghi rõ ký hiệu viết hoa/viết thường (ví dụ: QUAN -> qual) để chỉ nhánh nào đóng vai trò trọng tâm trong bài báo",
            en: "Use standard Morse notation (e.g., QUAN -> qual vs. QUAL -> quan) to signal priority and sequence clearly",
            zh: "使用标准大小写符号（如 QUAN -> qual）清晰交代主导方法权重与执行先后次序",
          },
          {
            vi: "Joint Display giúp Reviewer nhìn thấy ngay giá trị cộng hưởng 1 + 1 > 2 của hai nguồn dữ liệu chỉ trong một bảng duy nhất",
            en: "A well-crafted Joint Display table visually proves 1 + 1 > 2 synergy to skeptical reviewers",
            zh: "一张精良的联合展示表（Joint Display）能让审稿人一眼看到定量与质性证据“1 + 1 > 2”的整合价值",
          },
        ],
        goldenRule: "True Mixed Methods = Intentional Sequencing + Joint Display + Meta-Inferences",
        dictionarySlugs: [
          "mixed-methods-research",
          "joint-display",
          "pragmatism",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/mixed-methods-research",
        practiceLabLabel: {
          vi: "Mở Trạm Mixed Methods",
          en: "Open Mixed Methods Studio",
          zh: "打开混合方法研究专页",
        },
      },
    ],
  },
  {
    id: "course-slr-prisma",
    code: "RM-204",
    paradigm: "synthesis",
    level: "masters",
    estimatedHours: 6,
    title: {
      vi: "Tổng quan Tài liệu Hệ thống (SLR), Trắc lượng Thư mục & Meta-Analysis",
      en: "Systematic Literature Reviews (PRISMA 2020), Bibliometrics & Meta-Analysis",
      zh: "系统文献综述（PRISMA 2020）、文献计量与元分析",
    },
    subtitle: {
      vi: "Xuất bản bài báo tổng quan chuẩn Q1 theo giao thức PRISMA 2020, SPAR-4-SLR, kiểm toán truy vấn PRESS 2015 và tổng hợp khung TCCM / ADO",
      en: "Publish standalone Q1 review articles using PRISMA 2020, SPAR-4-SLR, PRESS 2015 Boolean audits, and TCCM/ADO synthesis frameworks",
      zh: "运用 PRISMA 2020、SPAR-4-SLR 协议、PRESS 2015 检索审计与 TCCM/ADO 框架撰写可独立发表的 Q1 综述论文",
    },
    learningOutcomes: [
      {
        vi: "Xây dựng chuỗi Boolean tái lập 100% trên Scopus/WoS, sàng lọc đôi độc lập có Cohen's Kappa và lập lưu đồ PRISMA 2020",
        en: "Construct reproducible Scopus/WoS Boolean strings, run dual-reviewer screening with Cohen's kappa, and generate PRISMA 2020 diagrams",
        zh: "构建 100% 可复现的 Scopus/WoS 布尔检索式，执行双人独立筛选 Kappa 核验并生成 PRISMA 2020 流程图",
      },
      {
        vi: "Vượt qua lỗi 'chỉ mô tả đồ thị VOSviewer' bằng cách kết hợp tổng hợp nội dung theo khung TCCM / ADO và chương trình nghiên cứu tương lai",
        en: "Move beyond descriptive VOSviewer plots by pairing bibliometrics with TCCM/ADO thematic synthesis and testable future agendas",
        zh: "告别“看图说话式”纯计量描述，将知识图谱与 TCCM/ADO 深度内容合成及未来可检验命题紧密结合",
      },
    ],
    modules: [
      {
        id: "rm204-m1",
        lessonNumber: 1,
        title: {
          vi: "Chọn Đúng Loại hình Tổng quan: SLR, Scoping Review, Bibliometrics hay Meta-Analysis?",
          en: "Choosing Your Review Genre: SLR, Scoping, Bibliometrics, or Meta-Analysis",
          zh: "精准匹配综述类型：系统综述、范围综述、文献计量还是元分析？",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Theo Paul & Criado (2020) và Snyder (2019), chọn sai loại hình tổng quan sẽ dẫn tới Desk-Reject: (1) Domain/Framework-based SLR phù hợp với tập 40–150 bài đồng nhất chủ đề cần đào sâu Lý thuyết – Bối cảnh – Đặc điểm – Phương pháp (TCCM) hoặc Tiền tố – Quyết định – Kết quả (ADO); (2) Bibliometric Analysis phù hợp khi kho tài liệu lớn (500–3.000+ bài) cần vẽ cấu trúc tri thức vĩ mô (Co-citation, Bibliographic coupling), nhưng tạp chí Q1 hiện yêu cầu phải kết hợp phân tích nội dung các cụm chủ đề; (3) Meta-Analysis dùng khi có ≥ 15–20 nghiên cứu định lượng đo cùng một cặp quan hệ r hoặc d để gộp hiệu ứng và tìm biến điều tiết giải thích dị biệt I².",
          en: "Match review method to corpus size and goal (Paul & Criado, 2020): Framework/Theme-based SLR suits 40–150 focused articles synthesized via TCCM or ADO; Bibliometric analysis maps macro intellectual structure across 500–3,000+ records (best hybridized with content synthesis for Q1); Scoping Reviews (PRISMA-ScR) map emerging concepts; and Meta-Analysis statistically pools effect sizes (r, d, OR) and heterogeneity (I²) across quantitative studies.",
          zh: "综述体裁须与文献规模及研究目标精准匹配（Paul & Criado, 2020）：框架/主题型 SLR 适合 40–150 篇聚焦文献的深度 TCCM/ADO 整合；文献计量适合 500–3,000+ 篇大规模文献的宏观知识结构测绘（冲击顶刊需融合集群内容深度综述）；范围综述（PRISMA-ScR）适合新兴交叉概念测绘；元分析则用于定量合并效应量并通过元回归解释异质性 I²。",
        },
        keyTakeaways: [
          {
            vi: "Các tạp chí Q1 Quản trị/Marketing ngày nay thường từ chối bài Bibliometrics thuần mô tả 'tác giả nào/quốc gia nào đăng nhiều bài nhất'",
            en: "Top business journals routinely desk-reject purely descriptive bibliometric papers that merely list top authors, countries, and journals",
            zh: "主流经管 Q1 期刊普遍直接拒稿仅罗列高产作者、国家与期刊排名的纯描述性文献计量稿件",
          },
          {
            vi: "Đăng ký trước giao thức tổng quan trên OSF hoặc PROSPERO để chứng minh không chọn lọc tài liệu thiên kiến",
            en: "Preregister your review protocol on OSF or PROSPERO before final screening to establish methodological transparency",
            zh: "在正式筛选前于 OSF 或 PROSPERO 注册综述方案，证明检索与纳入标准客观透明",
          },
        ],
        goldenRule: "40-150 papers -> Framework SLR | 500+ papers -> Hybrid Bibliometric-SLR | Effect Sizes -> Meta-Analysis",
        dictionarySlugs: [
          "systematic-literature-review",
          "scoping-review",
          "bibliometric-analysis",
        ],
        practiceLabHref: "/research-lab/frameworks",
        practiceLabLabel: {
          vi: "Chọn Khung PCC / TCCM tại Research Lab",
          en: "Select Review Framework in Research Lab",
          zh: "在系统综述实验室配置研究框架",
        },
      },
      {
        id: "rm204-m2",
        lessonNumber: 2,
        title: {
          vi: "Thiết kế Chuỗi Truy vấn Boolean, Kiểm định Seed Recall & Lưu đồ PRISMA 2020",
          en: "Boolean Search Engineering, Seed-Paper Recall & PRISMA 2020 Flow",
          zh: "布尔检索式构建、种子文献召回验证与 PRISMA 2020 流程图",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Một chiến lược tìm kiếm chuẩn PRISMA-S & PRESS 2015 phải công bố đầy đủ chuỗi truy vấn chính xác từng cơ sở dữ liệu (Scopus TITLE-ABS-KEY vs Web of Science TS=), ngày truy xuất, bộ lọc ngôn ngữ/loại tài liệu. Trước khi chốt chuỗi Boolean, hãy lập danh sách 5–10 bài báo kinh điển bắt buộc phải có (Gold-standard Seed Papers): nếu chuỗi Boolean của bạn không gọi ra được 100% tập Seed này, chứng tỏ từ khóa đồng nghĩa đang bị thiếu! Sau khi khử trùng lặp và sàng lọc Tiêu đề/Tóm tắt -> Toàn văn bởi 2 người độc lập (Cohen's κ ≥ 0.70), bổ sung tìm kiếm truy ngược/xuôi trích dẫn (Backward & Forward Snowballing) và kiểm tra bài bị rút lại (Retracted papers)!",
          en: "Under PRISMA-S and PRESS 2015, report exact database syntax (Scopus vs. WoS), query date, and inclusion/exclusion rules. Validate your Boolean string against 5–10 gold-standard Seed Papers (100% recall required before freezing the search), deduplicate records, conduct dual-reviewer screening (Cohen's kappa >= 0.70), run backward/forward Snowballing, and purge any retracted articles via Crossref/Retraction Watch.",
          zh: "遵循 PRISMA-S 与 PRESS 2015 准则，论文须完整披露各数据库精确检索式、检索日期与纳排标准。冻结检索式前须以 5–10 篇领域奠基种子文献验证 100% 召回率；去重后执行双人独立筛选（Cohen's κ >= 0.70），补充前后向滚雪球引文追踪，并严格剔除已撤稿文献（Retracted papers）。",
        },
        keyTakeaways: [
          {
            vi: "Trích dẫn một bài báo đã bị rút lại (Retracted paper) làm bằng chứng chính trong SLR là lỗi thẩm định nghiêm trọng",
            en: "Inadvertently synthesizing a retracted study in your SLR undermines the credibility of the entire review",
            zh: "在综述证据表中不慎纳入已被撤稿的问题文献会严重损害整篇综述的学术公信力",
          },
          {
            vi: "Ở bước đọc toàn văn (Full-text eligibility), PRISMA 2020 bắt buộc thống kê số lượng bài bị loại theo TỪNG lý do cụ thể",
            en: "PRISMA 2020 mandates exact exclusion counts broken down by specific reason at the full-text eligibility stage",
            zh: "PRISMA 2020 强制要求在全文评估阶段按具体排除理由分类报告精确剔除篇数",
          },
        ],
        goldenRule: "100% Seed Recall + Dual Screening (Kappa >= 0.70) + Retraction Audit + PRISMA 2020 SVG",
        dictionarySlugs: [
          "boolean-search-strategy",
          "prisma-2020-statement",
          "spar-4-slr-protocol",
        ],
        practiceLabHref: "/research-lab/boolean",
        practiceLabLabel: {
          vi: "Dịch 6 CSDL & Vẽ PRISMA tại Research Lab",
          en: "Build Boolean & PRISMA in Research Lab",
          zh: "在系统综述实验室生成检索式与 PRISMA 图",
        },
      },
      {
        id: "rm204-m3",
        lessonNumber: 3,
        title: {
          vi: "Tổng hợp Khung TCCM / ADO & Thiết lập Chương trình Nghiên cứu Tương lai",
          en: "TCCM / ADO Synthesis & Crafting Propositional Future Research Agendas",
          zh: "TCCM / ADO 结构化合成与可检验未来研究议程设计",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Phần đóng góp quyết định 60% giá trị của một bài báo SLR trên tạp chí Q1 không nằm ở phần thống kê quá khứ, mà nằm ở Chương trình Nghiên cứu Tương lai (Future Research Agenda - chiếm ít nhất 20–25% dung lượng bài!). Sử dụng khung TCCM (Theory – Context – Characteristics – Methodology của Paul & Rosado-Serrano, 2019) hoặc ADO (Antecedents – Decisions – Outcomes) để chỉ ra cụ thể: Lý thuyết nào đang bị lạm dụng, lý thuyết mới nào cần đưa vào; biến trung gian/điều tiết nào còn bỏ ngỏ; phương pháp nào cần thay thế khảo sát cắt ngang — kèm Bảng Câu hỏi Nghiên cứu hoặc Mệnh đề (Testable Propositions P1, P2...) có thể kiểm định ngay!",
          en: "Up to 60% of a Q1 review paper's editorial value resides in its forward-looking synthesis and Future Research Agenda (at least 20–25% of manuscript length). Organize findings via TCCM (Theory, Context, Characteristics, Methodology) or ADO (Antecedents, Decisions, Outcomes), culminating in concrete research questions and falsifiable theoretical propositions (P1, P2...) rather than vague calls for 'more longitudinal research.'",
          zh: "一篇顶刊综述 60% 的核心价值在于前瞻性整合与“未来研究议程”（应占全文 20%–25% 篇幅）。借助 TCCM（理论—情境—特征—方法）或 ADO（前因—决策—结果）框架系统揭示现有文献盲区，并提炼出具体的研究问题清单与可证伪理论命题（Propositions），切忌仅写“未来应多做纵向研究”之类的空泛套话。",
        },
        keyTakeaways: [
          {
            vi: "Mỗi hướng nghiên cứu tương lai nên gắn rõ: Khoảng trống hiện tại -> Lý thuyết đề xuất -> Câu hỏi/Mệnh đề cụ thể -> Thiết kế dữ liệu gợi ý",
            en: "Map every future research avenue across four columns: Current Gap -> Candidate Theory -> Specific RQ/Proposition -> Suggested Method",
            zh: "每条未来研究建议最好采用四列矩阵呈现：现有缺口 -> 推荐理论视角 -> 具体命题 -> 建议识别方法",
          },
        ],
        goldenRule: "Great SLR = Critical Past Synthesis (TCCM/ADO) + Actionable Future Propositions",
        dictionarySlugs: ["tccm-framework", "ado-framework"],
        practiceLabHref: "/research-lab/synthesis",
        practiceLabLabel: {
          vi: "Lập Ma trận TCCM tại Synthesis Lab",
          en: "Build TCCM Matrix in Synthesis Lab",
          zh: "前往合成实验室构建 TCCM 矩阵",
        },
      },
      {
        id: "rm204-m4",
        lessonNumber: 4,
        title: {
          vi: "Nhập môn Phân tích Gộp (Meta-Analysis): Hiệu ứng Ngẫu nhiên, Dị biệt I² & Thiên lệch Công bố",
          en: "Meta-Analysis Essentials: Random Effects, I² Heterogeneity & Publication Bias",
          zh: "元分析核心精要：随机效应、异质性 I² 与发表偏倚校正",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Trong Khoa học Xã hội, các nghiên cứu sơ cấp khác nhau về bối cảnh quốc gia, thang đo và quần thể mẫu nên hầu như luôn phải dùng Mô hình Hiệu ứng Ngẫu nhiên (Random-Effects Meta-Analysis, ước lượng REML) thay vì Fixed-Effect. Khi một nghiên cứu báo cáo nhiều hệ số tương quan trên cùng một mẫu, phải dùng Robust Variance Estimation (RVE) hoặc Meta-Analysis đa cấp để tránh nhân đôi cỡ mẫu ảo. Cuối cùng, bắt buộc đánh giá độ dị biệt thực (Q, I², khoảng dự báo 95% Prediction Interval), chạy Meta-Regression tìm biến điều tiết giải thích dị biệt, và kiểm tra Thiên lệch công bố (File-drawer problem) bằng đồ thị phễu Funnel Plot, kiểm định Egger và hiệu chỉnh PET-PEESE / Selection Models!",
          en: "In social sciences, true effect sizes vary across populations and instruments, mandating Random-Effects models (REML) over Fixed-Effect pooling, plus Robust Variance Estimation (RVE) or multilevel modeling when studies report dependent effect sizes. Always report Cochran's Q, I², and the 95% Prediction Interval, explain heterogeneity via subgroup/meta-regression moderators, and audit publication bias via Funnel Plots, Egger's test, and PET-PEESE.",
          zh: "社会科学各原始研究在人群与测量工具上存在固有差异，通常须采用随机效应模型（REML），并在同一样本贡献多个效应量时使用稳健方差估计（RVE）或多层元分析处理依赖性。务必报告异质性 Q、I² 与 95% 预测区间，通过元回归寻找调节变量，并运用漏斗图、Egger 检验与 PET-PEESE 评估发表偏倚。",
        },
        keyTakeaways: [
          {
            vi: "I² cho biết tỷ lệ % biến thiên quan sát được là do dị biệt thực chứ không phải chỉ số tuyệt đối về độ phân tán — hãy báo cáo kèm τ² và Prediction Interval",
            en: "I² is a relative proportion of variance, not an absolute spread measure—always report tau-squared and the 95% Prediction Interval alongside I²",
            zh: "I² 仅反映真实异质性占总变异的相对比例，必须同时报告绝对异质性方差 τ² 与 95% 预测区间",
          },
        ],
        goldenRule: "Social Meta-Analysis = Random-Effects (REML) + RVE + Moderator Meta-Regression + PET-PEESE",
        dictionarySlugs: [
          "fixed-effect-vs-random-effects-meta-analysis",
          "heterogeneity-in-meta-analysis",
          "publication-bias",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/meta-analysis",
        practiceLabLabel: {
          vi: "Mở Trạm Meta-Analysis Chuyên sâu",
          en: "Open Meta-Analysis Method Studio",
          zh: "打开元分析方法专项指南",
        },
      },
    ],
  },
  {
    id: "course-q1-publishing-rr",
    code: "RM-401",
    paradigm: "publishing",
    level: "q1-scholar",
    estimatedHours: 6,
    title: {
      vi: "Viết Học thuật IMRaD, Vượt ải Desk-Reject & Chiến thuật Phản biện Q1",
      en: "IMRaD Scholarly Writing, Surviving Desk Screening & Q1 Rebuttal Strategy",
      zh: "IMRaD 顶刊写作、跨越主编初审与审稿意见回复（R&R）策略",
    },
    subtitle: {
      vi: "Giải mã góc nhìn của Tổng biên tập (Editor-in-Chief) và Phản biện quốc tế: cấu trúc mở bài 4 đoạn, quản trị AI minh bạch và ma trận R&R",
      en: "Decode how Editors-in-Chief and Reviewers evaluate manuscripts: the 4-move introduction, responsible AI compliance, and R&R diplomacy",
      zh: "深度解析主编与审稿人视角：引言四步法、负责任 AI 披露规范与高说服力返修回复矩阵",
    },
    learningOutcomes: [
      {
        vi: "Viết Abstract và Introduction sắc gọn truyền tải ngay đóng góp lý thuyết gốc chỉ trong 10 phút đọc lướt của Editor",
        en: "Write razor-sharp Abstracts and 4-paragraph Introductions that communicate theoretical value within an Editor's 10-minute triage",
        zh: "撰写真正打动主编的紧凑摘要与四段式引言，在 10 分钟初审窗口内清晰传递理论增量",
      },
      {
        vi: "Làm chủ tâm thế và kỹ thuật xây dựng tài liệu Response to Reviewers (R&R) biến Major Revision thành thư Chấp nhận đăng",
        en: "Turn high-stakes Major Revision letters into conditional acceptances using structured, evidence-driven rebuttal matrices",
        zh: "掌握建设性审稿回复策略，借助结构化证据矩阵将高难度大修（Major Revision）转化为录用通知",
      },
    ],
    modules: [
      {
        id: "rm401-m1",
        lessonNumber: 1,
        title: {
          vi: "10 Lý do Khiến Tổng biên tập Desk-Reject Bản thảo trong 15 Phút Đầu",
          en: "Why Editors Desk-Reject 60-80% of Submissions in 15 Minutes",
          zh: "主编在 15 分钟内直接拒稿（Desk-Reject）60%–80% 来稿的十大根源",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Tại các tạp chí Q1, 60%–80% bản thảo bị từ chối ngay trên bàn biên tập (Desk Rejection) mà không được gửi đi bình duyệt. Ba nguyên nhân hàng đầu gồm: (1) Lệch phạm vi tạp chí (Out of Scope — không trích dẫn và không tham gia vào cuộc thảo luận học thuật hiện tại của tạp chí đó); (2) Không có Đóng góp Lý thuyết rõ ràng ('So What?' — chỉ thay đổi địa điểm khảo sát hoặc chạy lại mô hình quen thuộc mà không mở rộng hay thách thức lý thuyết nào); (3) Lỗi Thiết kế Phương pháp Không thể Cứu vãn (Fatal methodological flaw — khảo sát cắt ngang đơn nguồn tự nhận nhân quả mà không kiểm soát nội sinh/CMB, cỡ mẫu quá nhỏ, hoặc đạo văn/bịa nguồn AI).",
          en: "At leading Q1 journals, 60–80% of manuscripts are desk-rejected before peer review. Three fatal triggers dominate: (1) Conversation Mismatch—ignoring the target journal's aims and ongoing theoretical debates; (2) Missing 'So What?' Theoretical Contribution—mere replication in a new locale without extending mechanisms or boundary conditions; and (3) Unfixable Design Flaws—causal claims from unvalidated single-wave surveys, severe underpowering, or fabricated AI citations.",
          zh: "在国际 Q1 期刊中，60%–80% 的投稿在送审前即遭主编直接拒稿（Desk-Reject）。三大首要死因是：（1）偏离期刊对话语境——未回应目标期刊近期核心学术讨论；（2）缺乏“那又怎样（So What?）”的理论贡献——仅更换抽样地区重复已知关系而未拓展理论机制或边界；（3）不可逆的方法论硬伤——单波次横截面自评问卷妄称因果且无内生性/CMB 控制，或存在虚假 AI 引文。",
        },
        keyTakeaways: [
          {
            vi: "Đọc kỹ Editorial (Thư ban biên tập) của tạp chí mục tiêu trong 3 năm gần nhất trước khi đặt bút viết Introduction",
            en: "Read recent Editorials published in your target journal—editors explicitly list what gets desk-rejected in their field!",
            zh: "动笔前务必精读目标期刊近三年主编社论（Editorials），主编往往已在其中明确列出了直接拒稿清单",
          },
        ],
        goldenRule: "Join the Journal's Conversation + Answer 'So What?' on Page 2 + Zero Fatal Design Flaws",
        dictionarySlugs: ["desk-rejection-desk-reject", "imrad-structure"],
        practiceLabHref: "/tap-chi",
        practiceLabLabel: {
          vi: "Khớp Tạp chí Phù hợp tại /tap-chi",
          en: "Match Target Journals at /tap-chi",
          zh: "在期刊检索系统匹配目标期刊",
        },
      },
      {
        id: "rm401-m2",
        lessonNumber: 2,
        title: {
          vi: "Công thức Mở bài 5 Đoạn (Grant & Pollock) & Cấu trúc Đồng hồ Cát IMRaD",
          en: "The 5-Paragraph Q1 Introduction (Grant & Pollock) & IMRaD Hourglass",
          zh: "顶刊五段式引言写法（Grant & Pollock）与 IMRaD 沙漏逻辑",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Bài xã luận kinh điển của Grant & Pollock (2011, Academy of Management Journal) đúc kết cấu trúc Mở bài chuẩn Q1 chỉ gói gọn trong 2.5–3.5 trang qua 5 câu hỏi tuần tự: (1) Who cares? — Hiện tượng và cuộc đối thoại học thuật nào đang quan trọng?; (2) What do we know? — Các học giả đi trước đã thống nhất được điều gì?; (3) What don't we know (and why does it matter)? — Sự bất đồng, nghịch lý hoặc khoảng trống lý thuyết nguy hiểm nào đang tồn tại?; (4) How will we find out? — Khung lý thuyết và thiết kế dữ liệu độc đáo của bài báo này giải quyết ra sao?; (5) What do we contribute? — 2–3 đóng góp lý thuyết cụ thể làm thay đổi nhận thức của giới nghiên cứu như thế nào?",
          en: "Grant and Pollock's (2011, AMJ) classic blueprint structures a compelling 3-page Q1 Introduction around five crisp moves: (1) Who cares? (hook & phenomenon), (2) What do we know? (consensus baseline), (3) What don't we know—and why is that problematic? (theoretical tension/puzzle), (4) How do we tackle it? (theoretical lens & empirical design), and (5) So what changes? (2–3 explicit theoretical contributions to named literature streams).",
          zh: "Grant 与 Pollock（2011, AMJ）总结的顶刊引言黄金五步法，在约 3 页篇幅内依次回答五个问题：（1）谁在乎？（重要现象与学术对话切入）；（2）学界已知什么？（既有共识基线）；（3）尚不知什么且为何棘手？（核心理论悖论或缺口）；（4）本文如何破解？（理论透镜与独特实证设计）；（5）带来了什么改变？（明确点出对特定文献流的 2–3 项理论增量）。",
        },
        keyTakeaways: [
          {
            vi: "Không viết đóng góp theo kiểu 'Bài báo này đóng góp bằng cách lấp đầy khoảng trống' — hãy nói rõ bài báo làm THAY ĐỔI cách giới học giả hiểu về cơ chế X như thế nào!",
            en: "Never write 'Our contribution is filling a gap'—state explicitly how your findings CHANGE what scholars previously assumed about mechanism X",
            zh: "切勿只写“本文贡献在于填补了空白”，而要明确指出你的发现如何改变、修正或拓展了学界对某机制的既有认知",
          },
        ],
        goldenRule: "Who Cares -> What We Know -> Theoretical Puzzle -> Our Design -> How Literature Changes",
        dictionarySlugs: ["imrad-structure", "research-gap"],
        practiceLabHref: "/hoc-vien/giai-phau-q1",
        practiceLabLabel: {
          vi: "Xem Mẫu Mở bài tại Trạm Giải phẫu Q1",
          en: "Inspect Sample Intros in Q1 Anatomy",
          zh: "前往 Q1 论文解剖台查看引言范例",
        },
      },
      {
        id: "rm401-m3",
        lessonNumber: 3,
        title: {
          vi: "Đạo đức AI, Tuyên bố CRediT & Rà soát Trung thực Trích dẫn",
          en: "Responsible AI Governance, CRediT Authorship & Citation Integrity",
          zh: "负责任 AI 治理、CRediT 作者贡献与引文真实性核验",
        },
        durationMin: 35,
        lectureSummary: {
          vi: "Theo quy định cập nhật của COPE, ICMJE, Elsevier, Springer Nature, Wiley và SAGE: (1) Các mô hình LLM (ChatGPT, Claude, Gemini) TUYỆT ĐỐI không đủ tư cách đứng tên đồng tác giả vì không thể chịu trách nhiệm pháp lý và đạo đức; (2) Nếu dùng AI vượt quá mức kiểm tra chính tả đơn thuần (ví dụ: biên tập văn phong tiếng Anh, hỗ trợ viết mã R/Python, sàng lọc sơ bộ), bắt buộc khai báo minh bạch tên mô hình, phiên bản, mục đích và sự kiểm chứng của con người trong mục riêng cuối bài; (3) Tuyệt đối không tải dữ liệu phỏng vấn/khảo sát chứa thông tin định danh cá nhân (PII) chưa ẩn danh lên AI đám mây công cộng; và (4) Kiểm chứng sống 100% DOI để ngăn chặn trích dẫn ma (AI Hallucinated Citations).",
          en: "Under COPE, ICMJE, Elsevier, Springer Nature, and APA policies: (1) Generative AI tools can NEVER be listed as co-authors; (2) Any substantive AI assistance (language polishing, code drafting, workflow ideation) must be transparently disclosed with model name, purpose, and human verification; (3) Raw human-subjects PII must be redacted or processed under Zero-Data-Retention before any LLM contact; and (4) Every citation DOI and claim faithfulness must be verified against original PDFs.",
          zh: "依据 COPE、ICMJE 及各大国际出版商现行规范：（1）生成式 AI 绝不可列为共同作者；（2）凡使用 AI 润色语言、辅助编写代码或梳理框架，均须在文末专门章节透明披露模型名称、用途与人工核验责任；（3）涉人原始隐私数据严禁直接上传公共云端大模型；（4）所有参考文献 DOI 与论点归属必须逐篇核对原文以杜绝 AI 幻觉引文。",
        },
        keyTakeaways: [
          {
            vi: "Một trích dẫn không có thật do AI bịa ra lọt vào bản thảo gửi tạp chí có thể dẫn tới từ chối vĩnh viễn và cảnh báo đạo đức học thuật",
            en: "Even a single AI-hallucinated reference in a submitted manuscript destroys reviewer trust and triggers editorial misconduct flags",
            zh: "投稿手稿中哪怕混入一条 AI 虚构的假参考文献，也会瞬间摧毁审稿人信任并触发学术不端核查",
          },
        ],
        goldenRule: "Human Accountability + Zero PII Leakage + 100% Live DOI Check + Explicit AI Disclosure",
        dictionarySlugs: [
          "ai-disclosure-statement",
          "credit-contributor-roles-taxonomy",
          "ai-hallucination",
        ],
        practiceLabHref: "/ai-nghien-cuu/khai-bao",
        practiceLabLabel: {
          vi: "Tạo AI Disclosure tại Trung tâm AI",
          en: "Generate AI Disclosure in AI Hub",
          zh: "前往 AI 科研中心生成合规披露声明",
        },
      },
      {
        id: "rm401-m4",
        lessonNumber: 4,
        title: {
          vi: "Chiến thuật Trả lời Phản biện (Response to Reviewers): Hóa giải Major Revision",
          en: "Mastering the Response-to-Reviewers (R&R) Matrix",
          zh: "审稿意见回复（R&R）实战艺术：将大修转化为录用",
        },
        durationMin: 40,
        lectureSummary: {
          vi: "Nhận được quyết định 'Major Revision' ở tạp chí Q1 là một tin MỪNG lớn (tỷ lệ đỗ cuối cùng thường tăng từ <10% lên 50–70% nếu giải trình xuất sắc!). Ba quy tắc vàng khi viết thư R&R: (1) Tách nhỏ từng ý kiến của từng Reviewer thành mã số rõ ràng (R1.C1, R1.C2, R2.C1...) và trả lời đầy đủ 100% không bỏ sót ý nhỏ nào; (2) Tuân thủ cấu trúc 3 tầng cho mỗi câu trả lời: [Cảm ơn & Tóm tắt đúng mối quan ngại] -> [Hành động giải quyết cụ thể / Kết quả kiểm định mới đã chạy] -> [Trích dẫn nguyên văn đoạn văn mới đã sửa trong bản thảo kèm Số trang & Số dòng chính xác]; (3) Ngay cả khi bất đồng học thuật với Reviewer, hãy dùng dữ liệu kiểm định bổ sung và tài liệu kinh điển để đối thoại lễ độ, tuyệt đối không tranh cãi cảm tính.",
          en: "Receiving a 'Major Revision' at a Q1 journal is a major victory—your acceptance odds jump dramatically if you execute the R&R well. Follow three iron rules: (1) Atomize every reviewer letter into numbered items (R1.C1, R1.C2...) leaving zero sub-points unanswered; (2) Structure every reply in three blocks: Courteous Acknowledgment -> Concrete Empirical/Theoretical Action Taken -> Verbatim Revised Excerpt with exact Page & Line numbers so the reviewer needn't hunt through the manuscript; and (3) Disarm disagreements with extra robustness checks rather than defensive rhetoric.",
          zh: "收到 Q1 期刊的“大修（Major Revision）”通知实际上是重大突破！撰写高水准回复信（R&R）须恪守三条黄金法则：（1）将每位审稿人的意见逐句拆解编号（如 R1.C1、R2.C1），确保 100% 零遗漏回应；（2）每条回复严格采用三段式结构：[诚挚致谢并准确复述审稿人关切] -> [说明已补充的实证检验或理论重构] -> [直接粘贴修改后的正文段落并标明精确页码与行号]，让审稿人无需费力翻找；（3）即便存在学术分歧，也应以补充稳健性数据与权威文献礼貌回应，绝不情绪化争辩。",
        },
        keyTakeaways: [
          {
            vi: "Tài liệu R&R của một vòng Major Revision chuẩn Q1 thường dài tương đương hoặc dài hơn chính bài báo gốc (15–30 trang chi tiết)!",
            en: "A thorough Q1 Major Revision response letter is an independent scholarly document—often 15–30 pages with embedded sensitivity tables",
            zh: "一篇高质量 Q1 大修回复信本身就是一份严谨的学术文档，篇幅往往长达 15–30 页并内嵌补充检验表格",
          },
        ],
        goldenRule: "R&R Item = Courteous Summary + New Empirical/Theoretical Action + Verbatim Quote (Page/Line)",
        dictionarySlugs: [
          "rebuttal-response-to-reviewers",
          "manuscript-pre-submission-audit",
        ],
        practiceLabHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
        practiceLabLabel: {
          vi: "Thực hành Ma trận R&R tại Studio",
          en: "Build Rebuttal Matrix in R2 Studio",
          zh: "前往 R2 审稿答辩工作室演练",
        },
      },
    ],
  },
];

export interface ExternalOpenCourse {
  id: string;
  title: TriText;
  institution: string;
  instructors: string;
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  accessNote: TriText;
  url: string;
  highlight: TriText;
}

export const EXTERNAL_OPEN_COURSES: ExternalOpenCourse[] = [
  {
    id: "ext-mit-14-32",
    title: {
      vi: "MIT 14.32 — Econometric Data Science & Causal Inference",
      en: "MIT 14.32 — Econometric Data Science & Causal Inference",
      zh: "MIT 14.32 — 计量经济学数据科学与因果推断公开课",
    },
    institution: "MIT OpenCourseWare",
    instructors: "Prof. Joshua Angrist & MIT Economics Faculty",
    paradigm: "causal",
    level: "phd",
    accessNote: {
      vi: "100% Học liệu mở miễn phí (Bài giảng, Bài tập & Đề thi)",
      en: "100% Free OpenCourseWare (Lecture notes, problem sets & exams)",
      zh: "100% 免费开放课程（含完整讲义、习题集与试卷）",
    },
    url: "https://ocw.mit.edu/courses/14-32-econometric-data-science-spring-2023/",
    highlight: {
      vi: "Bài giảng gốc từ chủ nhân Giải Nobel Kinh tế Joshua Angrist về RCT, Hồi quy, IV, DID và RDD.",
      en: "Original MIT curriculum from Nobel Laureate Joshua Angrist covering RCTs, regression, IV, DID, and RDD.",
      zh: "诺贝尔经济学奖得主 Joshua Angrist 领衔的 MIT 核心计量课程，系统讲授 RCT、回归、IV、DID 与 RDD。",
    },
  },
  {
    id: "ext-stanford-causal",
    title: {
      vi: "Stanford / Brady Neal — Introduction to Causal Inference",
      en: "Introduction to Causal Inference (DAGs, Potential Outcomes & ML)",
      zh: "现代因果推断导论（潜在结果框架与因果图 DAG）",
    },
    institution: "CausalCourse.com (Open Academic Course)",
    instructors: "Brady Neal",
    paradigm: "causal",
    level: "phd",
    accessNote: {
      vi: "Miễn phí toàn bộ Video bài giảng + Sách giáo trình PDF mở",
      en: "100% Free Full Video Lectures + Open PDF Textbook",
      zh: "全套高清教学视频与开放 PDF 教材完全免费",
    },
    url: "https://www.bradyneal.com/causal-inference-course",
    highlight: {
      vi: "Kết nối hoàn hảo khung Potential Outcomes (Rubin) với Sơ đồ Nhân quả DAG (Judea Pearl).",
      en: "Bridges Rubin's Potential Outcomes framework with Pearl's Directed Acyclic Graphs (DAGs) step by step.",
      zh: "将 Rubin 潜在结果框架与 Pearl 因果有向无环图（DAG）深度打通的经典开源课程。",
    },
  },
  {
    id: "ext-amsterdam-quant",
    title: {
      vi: "University of Amsterdam — Quantitative Methods for Social Sciences",
      en: "Quantitative Methods for Social & Behavioral Research",
      zh: "阿姆斯特丹大学 — 社会与行为科学定量研究方法",
    },
    institution: "University of Amsterdam (Coursera Audit)",
    instructors: "Dr. Matthijs Rooduijn",
    paradigm: "foundations",
    level: "undergrad",
    accessNote: {
      vi: "Học dự thính (Audit) miễn phí toàn bộ video học thuật",
      en: "Free to Audit full academic video modules",
      zh: "支持免费旁听（Audit）全部核心教学视频模块",
    },
    url: "https://www.coursera.org/learn/quantitative-methods",
    highlight: {
      vi: "Xây dựng nền tảng cực kỳ vững chắc về triết lý thực chứng, đo lường, chọn mẫu, thiết kế thực nghiệm và đạo đức.",
      en: "Crystal-clear foundation in scientific philosophy, operationalization, sampling, validity, and research ethics.",
      zh: "系统夯实科学哲学、构念操作化、抽样理论、内部/外部效度与科研伦理基础。",
    },
  },
  {
    id: "ext-amsterdam-qual",
    title: {
      vi: "University of Amsterdam — Qualitative Research Methods",
      en: "Qualitative Research Methods (Interviewing, Ethnography & Coding)",
      zh: "阿姆斯特丹大学 — 质性研究方法（深度访谈、民族志与编码）",
    },
    institution: "University of Amsterdam (Coursera Audit)",
    instructors: "Dr. Gerben Moerman",
    paradigm: "qualitative",
    level: "masters",
    accessNote: {
      vi: "Học dự thính (Audit) miễn phí toàn bộ bài giảng",
      en: "Free to Audit full video lectures",
      zh: "支持免费旁听（Audit）完整教学视频",
    },
    url: "https://www.coursera.org/learn/qualitative-methods",
    highlight: {
      vi: "Hướng dẫn thực chiến kỹ thuật đặt câu hỏi phỏng vấn sâu, quan sát tham dự, mã hóa Grounded Theory và tính phản tư.",
      en: "Hands-on training in semi-structured interviewing, participant observation, grounded coding, and reflexivity.",
      zh: "深入讲解半结构化访谈提问技巧、参与式观察、扎根编码及研究者反思性。",
    },
  },
  {
    id: "ext-jhu-slr",
    title: {
      vi: "Johns Hopkins University — Introduction to Systematic Review and Meta-Analysis",
      en: "Introduction to Systematic Review and Meta-Analysis",
      zh: "约翰斯·霍普金斯大学 — 系统文献综述与元分析导论",
    },
    institution: "Johns Hopkins University (Coursera Audit)",
    instructors: "Prof. Tianjing Li & Cochrane Collaborators",
    paradigm: "synthesis",
    level: "masters",
    accessNote: {
      vi: "Học dự thính (Audit) miễn phí từ chuyên gia Cochrane",
      en: "Free to Audit from Cochrane Methodologists",
      zh: "支持免费旁听 Cochrane 方法学专家授课",
    },
    url: "https://www.coursera.org/learn/systematic-review",
    highlight: {
      vi: "Chuẩn hóa toàn bộ quy trình đặt câu hỏi PICO, tìm kiếm đa cơ sở dữ liệu, đánh giá Risk of Bias và gộp hiệu ứng.",
      en: "Rigorous walkthrough of protocol registration, database search, risk-of-bias appraisal, and random-effects pooling.",
      zh: "完整拆解方案注册、多库检索、偏倚风险评估与随机效应元分析合并流程。",
    },
  },
  {
    id: "ext-stanford-writing",
    title: {
      vi: "Stanford University — Writing in the Sciences",
      en: "Stanford University — Writing in the Sciences",
      zh: "斯坦福大学 — 科学论文写作规范与编辑艺术",
    },
    institution: "Stanford Online / Coursera Audit",
    instructors: "Prof. Kristin Sainani",
    paradigm: "publishing",
    level: "q1-scholar",
    accessNote: {
      vi: "Học dự thính (Audit) miễn phí — hơn 600.000 học giả theo học",
      en: "Free to Audit — acclaimed by 600,000+ researchers worldwide",
      zh: "支持免费旁听 — 全球逾 60 万科研人员推崇的写作经典课",
    },
    url: "https://www.coursera.org/learn/sciwrite",
    highlight: {
      vi: "Rèn kỹ năng cắt bỏ văn phong rườm rà, viết IMRaD sắc bén, trình bày bảng biểu và đạo đức bình duyệt quốc tế.",
      en: "Eliminates turgid academic prose and teaches crisp IMRaD structuring, table design, and peer-review ethics.",
      zh: "精准消除冗长晦涩的学术套话，系统训练 IMRaD 篇章结构、图表呈现与同行评审伦理。",
    },
  },
  {
    id: "ext-cos-open-science",
    title: {
      vi: "Center for Open Science (OSF) — Reproducible Research & Preregistration Guides",
      en: "OSF Guides — Preregistration, Registered Reports & Open Data",
      zh: "开放科学中心（OSF）— 研究预注册、注册报告与可复现工作流",
    },
    institution: "Center for Open Science (OSF.io)",
    instructors: "OSF Methodology Team",
    paradigm: "publishing",
    level: "phd",
    accessNote: {
      vi: "100% Tài nguyên mở miễn phí cho cộng đồng học thuật",
      en: "100% Free Open Science documentation & templates",
      zh: "100% 免费开放科学实践指南与预注册模板库",
    },
    url: "https://help.osf.io/",
    highlight: {
      vi: "Hướng dẫn chính thức cách tiền đăng ký giả thuyết, chia sẻ mã tái lập ẩn danh cho bình duyệt mù đôi (Blind peer-review links).",
      en: "Official guides on preregistering analysis plans and creating anonymized view-only links for double-blind peer review.",
      zh: "官方指导如何进行研究预注册，以及如何生成仅供双盲审稿人查看的匿名复现代码包链接。",
    },
  },
  {
    id: "ext-harvard-stats-r",
    title: {
      vi: "HarvardX PH525.1x — Statistics and R for Scientific Research",
      en: "HarvardX — Statistics and R for Scientific Research",
      zh: "哈佛大学 HarvardX — 科学研究统计推断与 R 语言实战",
    },
    institution: "Harvard University (edX Audit)",
    instructors: "Prof. Rafael Irizarry & Prof. Michael Love",
    paradigm: "quantitative",
    level: "masters",
    accessNote: {
      vi: "Học dự thính (Audit) miễn phí kèm sách trực tuyến mã nguồn mở",
      en: "Free Audit track + Open-Source R companion book",
      zh: "支持免费旁听，配套开源 R 语言在线教材",
    },
    url: "https://www.edx.org/learn/r-programming/harvard-university-statistics-and-r",
    highlight: {
      vi: "Thực hành trực tiếp kiểm định giả thuyết, khoảng tin cậy, mô phỏng Monte Carlo và suy diễn thống kê tái lập trên R.",
      en: "Hands-on training in hypothesis testing, confidence intervals, Monte Carlo simulations, and reproducible R scripts.",
      zh: "手把手训练假设检验、置信区间、蒙特卡洛模拟及可复现 R 语言统计脚本编写。",
    },
  },
];
