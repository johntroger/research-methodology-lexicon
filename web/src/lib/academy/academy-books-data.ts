import type {
  AcademyLevel,
  AcademyParadigm,
  TriText,
} from "./academy-types-roadmap";

export interface AcademyBook {
  id: string;
  title: string;
  subtitleOrZhNote: TriText;
  authors: string;
  year: number;
  edition: string;
  publisher: string;
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  isOpenAccess: boolean;
  officialUrl: string;
  summary: TriText;
  coreChapters: TriText[];
  whenToCite: TriText;
  apaCitation: string;
  bibtex: string;
  dictionarySlugs: string[];
}

export const ACADEMY_BOOKS: AcademyBook[] = [
  {
    id: "creswell-2023",
    title: "Research Design: Qualitative, Quantitative, and Mixed Methods Approaches",
    subtitleOrZhNote: {
      vi: "Sách nhập môn & thiết kế tổng thể kinh điển nhất cho mọi bậc học",
      en: "The gold-standard comparative blueprint across all three methodological traditions",
      zh: "《研究设计：定性、定量与混合方法路径》——全球引用最高的跨范式设计圣经",
    },
    authors: "John W. Creswell & J. David Creswell",
    year: 2023,
    edition: "6th ed.",
    publisher: "SAGE Publications",
    paradigm: "foundations",
    level: "undergrad",
    isOpenAccess: false,
    officialUrl: "https://us.sagepub.com/en-us/nam/research-design/book270550",
    summary: {
      vi: "Đặt song song ba nhánh Định tính, Định lượng và Hỗn hợp từ lập trường triết học (Worldviews), cách tổng quan tài liệu, viết mục tiêu/câu hỏi nghiên cứu cho đến quy trình thu thập dữ liệu và đạo đức.",
      en: "Places qualitative, quantitative, and mixed-methods designs side by side, guiding scholars from philosophical worldviews and literature reviews to research questions, ethical protocols, and validity strategies.",
      zh: "将定性、定量与混合三种研究路径并排对照，从哲学世界观、文献综述、研究问题与假设撰写一直延伸至伦理规范与效度保障。",
    },
    coreChapters: [
      {
        vi: "Chương 1: Ba cách tiếp cận nghiên cứu & Thế giới quan triết học (Postpositivism, Constructivism, Pragmatism)",
        en: "Ch. 1: The Selection of a Research Approach & Philosophical Worldviews",
        zh: "第 1 章：三大研究取向选择与哲学世界观（后实证主义、建构主义、实用主义）",
      },
      {
        vi: "Chương 3 & 7: Sử dụng Lý thuyết (Use of Theory) và công thức viết Câu hỏi / Giả thuyết Nghiên cứu chuẩn mực",
        en: "Ch. 3 & 7: The Use of Theory and Scripted Templates for Research Questions & Hypotheses",
        zh: "第 3 与第 7 章：理论的运用方式及标准化研究问题/假设写作句式模板",
      },
      {
        vi: "Chương 10: Các kiến trúc Phương pháp Hỗn hợp (Convergent, Explanatory Sequential, Exploratory Sequential)",
        en: "Ch. 10: Mixed Methods Procedures (Convergent, Explanatory & Exploratory Sequential)",
        zh: "第 10 章：混合方法核心架构（收敛并行、解释性顺序与探索性顺序设计）",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi biện luận lý do chọn phương pháp Định tính / Định lượng / Hỗn hợp trong Đề cương nghiên cứu hoặc mục Thiết kế tổng thể của luận văn, luận án.",
      en: "Cite when justifying your overarching research design, philosophical worldview, or mixed-methods sequencing in a thesis proposal or manuscript.",
      zh: "适用于在开题报告或学位论文方法论总论中论证为何选择定量、质性或混合方法设计。",
    },
    apaCitation:
      "Creswell, J. W., & Creswell, J. D. (2023). Research design: Qualitative, quantitative, and mixed methods approaches (6th ed.). SAGE Publications.",
    bibtex: `@book{creswell2023research,
  title={Research Design: Qualitative, Quantitative, and Mixed Methods Approaches},
  author={Creswell, John W and Creswell, J David},
  edition={6th},
  year={2023},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: ["research-proposal", "mixed-methods-research", "pragmatism"],
  },
  {
    id: "saunders-2023",
    title: "Research Methods for Business Students",
    subtitleOrZhNote: {
      vi: "Cha đẻ của Mô hình Củ hành Nghiên cứu (Research Onion) trong Kinh tế & Quản trị",
      en: "Originator of the Research Onion framework for Business, Economics & Management",
      zh: "《商科学生研究方法》——经典“研究洋葱模型（Research Onion）”原著",
    },
    authors: "Mark N. K. Saunders, Philip Lewis, & Adrian Thornhill",
    year: 2023,
    edition: "9th ed.",
    publisher: "Pearson Education",
    paradigm: "foundations",
    level: "undergrad",
    isOpenAccess: false,
    officialUrl: "https://www.pearson.com/en-gb/subject-catalog/p/research-methods-for-business-students/P200000008556",
    summary: {
      vi: "Giáo trình nền tảng nhất cho khối ngành Kinh doanh, Kinh tế, Tài chính và Marketing, nổi tiếng toàn cầu với sơ đồ 6 lớp Củ hành Nghiên cứu giúp sinh viên và học viên cao học không bao giờ viết chương Phương pháp bị rời rạc.",
      en: "The flagship textbook for business, management, and marketing scholars, renowned for its 6-layer Research Onion connecting ontology and epistemology down to sampling and survey administration.",
      zh: "经管、金融与市场营销领域最具影响力的研究方法教材，以六层“研究洋葱模型”串联本体论、认识论、推理路径、抽样与数据采集。",
    },
    coreChapters: [
      {
        vi: "Chương 4: Triết lý Nghiên cứu và Sơ đồ 6 lớp Research Onion (Positivism, Critical Realism, Interpretivism)",
        en: "Ch. 4: Understanding Research Philosophy and Approaches to Theory Development (The Research Onion)",
        zh: "第 4 章：理解研究哲学与理论发展路径（六层研究洋葱模型详解）",
      },
      {
        vi: "Chương 7: Chọn mẫu Xác suất (Probability) và Phi xác suất (Non-probability) trong thực tiễn doanh nghiệp",
        en: "Ch. 7: Selecting Samples (Probability and Non-Probability Sampling Decisions)",
        zh: "第 7 章：概率抽样与非概率抽样的决策树及样本代表性评估",
      },
      {
        vi: "Chương 11: Thiết kế Bảng hỏi Khảo sát và kiểm định thử nghiệm (Pilot Testing)",
        en: "Ch. 11: Collecting Primary Data Using Questionnaires & Pilot Testing",
        zh: "第 11 章：调查问卷设计规范、题项措辞禁忌与预测试流程",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi xây dựng cấu trúc Chương 3 (Phương pháp nghiên cứu) theo mô hình Research Onion hoặc khi biện luận phương pháp chọn mẫu thuận tiện / định mức / phân tầng.",
      en: "Cite when structuring a thesis methodology chapter around the Research Onion or justifying probability vs. purposive/quota sampling.",
      zh: "适用于按研究洋葱模型搭建方法论章节结构，或论证概率/非概率抽样方案的合理性。",
    },
    apaCitation:
      "Saunders, M. N. K., Lewis, P., & Thornhill, A. (2023). Research methods for business students (9th ed.). Pearson Education.",
    bibtex: `@book{saunders2023research,
  title={Research Methods for Business Students},
  author={Saunders, Mark NK and Lewis, Philip and Thornhill, Adrian},
  edition={9th},
  year={2023},
  publisher={Pearson Education}
}`,
    dictionarySlugs: ["research-onion", "positivism", "critical-realism"],
  },
  {
    id: "bhattacherjee-2012",
    title: "Social Science Research: Principles, Methods, and Practices",
    subtitleOrZhNote: {
      vi: "Giáo trình Mở (Open-Access) súc tích bậc nhất ở trình độ Sau đại học",
      en: "Concise, doctoral-grade Open-Access textbook on scientific thinking & construct measurement",
      zh: "《社会科学研究：原理、方法与实践》——高质量免费开放获取（Open-Access）硕博教材",
    },
    authors: "Anol Bhattacherjee",
    year: 2012,
    edition: "2nd ed. (Open Textbook)",
    publisher: "University of South Florida Open Access Textbooks",
    paradigm: "foundations",
    level: "masters",
    isOpenAccess: true,
    officialUrl: "https://digitalcommons.usf.edu/oa_textbooks/3/",
    summary: {
      vi: "Được phát hành hoàn toàn miễn phí theo giấy phép Creative Commons bởi Giáo sư Anol Bhattacherjee (USF). Cuốn sách giải thích cực kỳ khúc chiết bản chất của Lý thuyết khoa học, Khái niệm hóa (Conceptualization) vs Vận hành hóa (Operationalization), các loại Độ giá trị và Đạo đức nghiên cứu.",
      en: "Published under an open Creative Commons license, this crisp graduate textbook demystifies theory building, conceptualization vs. operationalization, scale validity, survey/experimental designs, and scientific ethics.",
      zh: "由南佛罗里达大学 Bhattacherjee 教授基于知识共享协议免费公开的经典研究生教材，极其精炼地剖析了理论本质、概念化与操作化、测量效度及科研伦理。",
    },
    coreChapters: [
      {
        vi: "Chương 3 & 4: Tư duy như Nhà nghiên cứu — Lý thuyết, Mệnh đề (Proposition) khác Giả thuyết (Hypothesis) thế nào?",
        en: "Ch. 3 & 4: Theories in Scientific Research — Distinguishing Propositions from Hypotheses",
        zh: "第 3 与第 4 章：科学研究中的理论——精准区分理论层“命题”与实证层“假设”",
      },
      {
        vi: "Chương 6 & 7: Đo lường Khái niệm (Measurement of Constructs) và Độ tin cậy / Độ giá trị thang đo",
        en: "Ch. 6 & 7: Measurement of Constructs, Scale Reliability, and Construct Validity",
        zh: "第 6 与第 7 章：抽象构念的操作化测量、量表信度与四类构念效度",
      },
      {
        vi: "Chương 16: Đạo đức Nghiên cứu Khoa học (IRB, Informed Consent, Plagiarism & HARKing)",
        en: "Ch. 16: Research Ethics, Institutional Review Boards, and Scientific Integrity",
        zh: "第 16 章：科研伦理规范、知情同意、伦理审查与学术诚信准则",
      },
    ],
    whenToCite: {
      vi: "Đọc trực tuyến miễn phí toàn văn để nắm nhanh sự khác biệt giữa Mệnh đề lý thuyết (ở mức Concept) và Giả thuyết thực nghiệm (ở mức Variable), hoặc trích dẫn về đo lường khái niệm.",
      en: "Read legally for free online to master proposition-vs-hypothesis distinction and construct operationalization.",
      zh: "可合法免费在线阅读全文，非常适合快速厘清理论命题与实证假设的层级边界及构念测量逻辑。",
    },
    apaCitation:
      "Bhattacherjee, A. (2012). Social science research: Principles, methods, and practices (2nd ed.). University of South Florida.",
    bibtex: `@book{bhattacherjee2012social,
  title={Social Science Research: Principles, Methods, and Practices},
  author={Bhattacherjee, Anol},
  edition={2nd},
  year={2012},
  publisher={University of South Florida}
}`,
    dictionarySlugs: ["construct-validity", "falsificationism", "conceptual-framework-vs-theoretical-framework"],
  },
  {
    id: "hair-pls-2022",
    title: "A Primer on Partial Least Squares Structural Equation Modeling (PLS-SEM)",
    subtitleOrZhNote: {
      vi: "Sách gối đầu giường bắt buộc cho mọi bài báo dùng SmartPLS / PLS-SEM",
      en: "The definitive methodological standard for variance-based PLS-SEM in Q1 journals",
      zh: "《偏最小二乘结构方程模型（PLS-SEM）导论》——SmartPLS 实证研究权威标准手册",
    },
    authors: "Joseph F. Hair Jr., G. Tomas M. Hult, Christian M. Ringle, & Marko Sarstedt",
    year: 2022,
    edition: "3rd ed.",
    publisher: "SAGE Publications",
    paradigm: "quantitative",
    level: "masters",
    isOpenAccess: false,
    officialUrl: "https://us.sagepub.com/en-us/nam/a-primer-on-partial-least-squares-structural-equation-modeling-pls-sem/book270548",
    summary: {
      vi: "Thiết lập toàn bộ bộ ngưỡng chuẩn hiện đại nhất cho PLS-SEM: phương pháp cỡ mẫu Inverse Square Root thay thế quy tắc 10× cũ, kiểm định phân biệt HTMT, đánh giá thang đo Formative, trung gian Bootstrap và dự báo ngoài mẫu PLSpredict.",
      en: "Establishes modern PLS-SEM reporting rules: inverse-square-root sample sizing (replacing the outdated 10-times rule), rho_A reliability, HTMT discriminant validity, formative redundancy checks, and PLSpredict.",
      zh: "确立了当代 PLS-SEM 全部核心评估标准：逆平方根样本量法（取代过时的 10 倍法则）、rho_A 信度、HTMT 区分效度、形成型量表冗余检验与 PLSpredict 样本外预测。",
    },
    coreChapters: [
      {
        vi: "Chương 4: Đánh giá Mô hình Đo lường Kết quả (Reflective: Loadings ≥ 0.708, CR 0.70–0.95, AVE ≥ 0.50, HTMT)",
        en: "Ch. 4: Assessing PLS-SEM Results Part I — Reflective Measurement Models & HTMT",
        zh: "第 4 章：反映型测量模型评估（载荷 >= 0.708、CR 0.70–0.95、AVE >= 0.50 与 HTMT）",
      },
      {
        vi: "Chương 5: Đánh giá Mô hình Đo lường Nguyên nhân (Formative: Convergent Redundancy, VIF < 3.3, Outer Weights)",
        en: "Ch. 5: Assessing PLS-SEM Results Part II — Formative Measurement Models",
        zh: "第 5 章：形成型测量模型评估（聚敛冗余度分析、VIF < 3.3 与外部权重显著性）",
      },
      {
        vi: "Chương 6 & 7: Mô hình Cấu trúc, Trung gian (Mediation), Điều tiết (Two-Stage Moderation) và PLSpredict",
        en: "Ch. 6 & 7: Structural Model Assessment, PLSpredict, Mediation, and Two-Stage Moderation",
        zh: "第 6 与第 7 章：结构模型检验、PLSpredict 预测力、Bootstrap 中介与两阶段调节法",
      },
    ],
    whenToCite: {
      vi: "Bắt buộc trích dẫn ấn bản 3 (2022) — kết hợp Hair et al. (2019, European Business Review) — mỗi khi báo cáo ngưỡng CR, AVE, HTMT, VIF và PLSpredict trong bài PLS-SEM.",
      en: "Mandatory citation (3rd ed., 2022 alongside Hair et al., 2019) whenever justifying PLS-SEM selection and cutoff thresholds.",
      zh: "凡采用 PLS-SEM 开展实证研究，论证方法适用性及报告 CR、AVE、HTMT 与 PLSpredict 阈值时的必引经典。",
    },
    apaCitation:
      "Hair, J. F., Hult, G. T. M., Ringle, C. M., & Sarstedt, M. (2022). A primer on partial least squares structural equation modeling (PLS-SEM) (3rd ed.). SAGE Publications.",
    bibtex: `@book{hair2022primer,
  title={A Primer on Partial Least Squares Structural Equation Modeling (PLS-SEM)},
  author={Hair, Joseph F and Hult, G Tomas M and Ringle, Christian M and Sarstedt, Marko},
  edition={3rd},
  year={2022},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: [
      "partial-least-squares-sem-pls-sem",
      "discriminant-validity-htmt",
      "pls-predict",
    ],
  },
  {
    id: "kline-sem-2023",
    title: "Principles and Practice of Structural Equation Modeling",
    subtitleOrZhNote: {
      vi: "Chuẩn mực số 1 thế giới về CB-SEM (lavaan, AMOS, Mplus) và Kiểm định Độ khớp Mô hình",
      en: "The authoritative reference on covariance-based SEM (CB-SEM), CFA, and model fit diagnostics",
      zh: "《结构方程模型的原理与实践》——协方差结构方程（CB-SEM）与模型拟合检验最高权威",
    },
    authors: "Rex B. Kline",
    year: 2023,
    edition: "5th ed.",
    publisher: "Guilford Press",
    paradigm: "quantitative",
    level: "phd",
    isOpenAccess: false,
    officialUrl: "https://www.guilford.com/books/Principles-and-Practice-of-Structural-Equation-Modeling/Rex-Kline/9781462551910",
    summary: {
      vi: "Giải thích sâu sắc toán học trực quan đằng sau CB-SEM, điều kiện nhận diện mô hình (Model Identification df ≥ 0), kiểm định CFA, ý nghĩa thực của Chi-square, RMSEA, CFI, SRMR và phản biện việc cắt ngưỡng máy móc.",
      en: "Unpacks the causal and psychometric foundations of CB-SEM (lavaan, Mplus), model identification rules, local vs. global fit testing (Chi-square, RMSEA, CFI, SRMR), and measurement invariance.",
      zh: "深度阐释 CB-SEM（lavaan、Mplus）的因果与测量逻辑、模型可识别条件、局部残差与全局拟合指标（χ²、RMSEA、CFI、SRMR）以及跨群组测量不变性。",
    },
    coreChapters: [
      {
        vi: "Chương 6 & 9: Nhận diện Mô hình (Identification) và Phân tích Nhân tố Khẳng định (CFA)",
        en: "Ch. 6 & 9: Specification, Identification Rules, and Confirmatory Factor Analysis (CFA)",
        zh: "第 6 与第 9 章：模型设定、自由度识别准则与验证性因子分析（CFA）",
      },
      {
        vi: "Chương 10: Kiểm định Độ khớp Mô hình — Tại sao không được lạm dụng Modification Indices để 'chữa cháy' p-value!",
        en: "Ch. 10: Hypothesis Testing & Why Post-Hoc Modification Index Fishing Destroys Inference",
        zh: "第 10 章：模型拟合检验——为何盲目根据修正指数（MI）连线残差会彻底摧毁推论有效性",
      },
      {
        vi: "Chương 16: Kiểm định Bất biến Đo lường Đa nhóm (Configural -> Metric -> Scalar Invariance)",
        en: "Ch. 16: Measurement Invariance Across Groups (Configural, Metric, and Scalar)",
        zh: "第 16 章：跨群组测量不变性递进检验（形态不变性 -> 弱不变性 -> 强不变性）",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi chạy CFA và CB-SEM trên R (lavaan), Mplus, Stata hoặc AMOS, đặc biệt khi biện luận bộ chỉ số độ khớp CFI, TLI, RMSEA, SRMR và bất biến đo lường.",
      en: "Cite for CFA and CB-SEM estimation (lavaan, Mplus, AMOS), global/local fit interpretation, and multi-group invariance.",
      zh: "适用于所有使用 lavaan、Mplus、Stata 或 AMOS 执行 CFA 与 CB-SEM 的论文，尤其是模型拟合度与跨群组比较论证。",
    },
    apaCitation:
      "Kline, R. B. (2023). Principles and practice of structural equation modeling (5th ed.). Guilford Press.",
    bibtex: `@book{kline2023principles,
  title={Principles and Practice of Structural Equation Modeling},
  author={Kline, Rex B},
  edition={5th},
  year={2023},
  publisher={Guilford Press}
}`,
    dictionarySlugs: ["covariance-based-sem-cb-sem", "measurement-invariance"],
  },
  {
    id: "devellis-2021",
    title: "Scale Development: Theory and Applications",
    subtitleOrZhNote: {
      vi: "Quy trình 8 bước chuẩn mực quốc tế khi xây dựng Thang đo Khái niệm mới",
      en: "The canonical 8-step roadmap for developing and validating new psychometric scales",
      zh: "《量表开发：理论与应用》——心理学与管理学新构念量表开发八步法权威指南",
    },
    authors: "Robert F. DeVellis & Carolyn T. Thorpe",
    year: 2021,
    edition: "5th ed.",
    publisher: "SAGE Publications",
    paradigm: "quantitative",
    level: "phd",
    isOpenAccess: false,
    officialUrl: "https://us.sagepub.com/en-us/nam/scale-development/book269114",
    summary: {
      vi: "Cung cấp lộ trình 8 bước chặt chẽ từ định nghĩa biên giới khái niệm (tránh bẫy Jingle-Jangle), tạo bể câu hỏi nháp (Item pool), thẩm định chuyên gia (CVI / Q-sorting), chạy EFA trên mẫu 1, CFA trên mẫu độc lập 2 đến Lý thuyết Ứng đáp Câu hỏi (IRT).",
      en: "Details the 8-step psychometric scale-construction workflow: domain definition, item pool generation, expert content validation, EFA on Sample 1, CFA & nomological validity on Sample 2, and Item Response Theory (IRT).",
      zh: "详述新量表开发的标准八步流程：界定构念内涵边界、生成初始题库、专家内容效度评定（CVI）、样本一探索性因子分析（EFA）、独立样本二验证性因子分析（CFA）及项目反应理论（IRT）。",
    },
    coreChapters: [
      {
        vi: "Chương 5: Quy trình 8 Bước Phát triển Thang đo từ định nghĩa lý thuyết đến thẩm định chuyên gia",
        en: "Ch. 5: Guidelines in Scale Development — The Complete 8-Step Blueprint",
        zh: "第 5 章：量表开发完整八步指南——从构念界定、题项编写准则到专家效度审核",
      },
      {
        vi: "Chương 6: Phân tích Nhân tố (Factor Analysis) và phép Kiểm định Song song Horn's Parallel Analysis",
        en: "Ch. 6: Factor Analysis & Horn's Parallel Analysis for Factor Retention",
        zh: "第 6 章：因子分析原理与采用 Horn 平行分析确定最优因子维度数",
      },
      {
        vi: "Chương 7: Tổng quan Lý thuyết Ứng đáp Câu hỏi (Item Response Theory - IRT)",
        en: "Ch. 7: An Overview of Item Response Theory (IRT) & Item Information Curves",
        zh: "第 7 章：项目反应理论（IRT）与题项信息量曲线在量表精简中的应用",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn bắt buộc khi luận án hoặc bài báo Q1 của bạn tự xây dựng một thang đo mới (Scale Development Paper) hoặc chỉnh sửa sâu cấu trúc nhân tố của thang đo.",
      en: "Essential citation for any scale-development dissertation or psychometric validation study.",
      zh: "凡涉及原创构念新量表开发（Scale Development）或深层心理测量学效度验证研究的必引经典。",
    },
    apaCitation:
      "DeVellis, R. F., & Thorpe, C. T. (2021). Scale development: Theory and applications (5th ed.). SAGE Publications.",
    bibtex: `@book{devellis2021scale,
  title={Scale Development: Theory and Applications},
  author={DeVellis, Robert F and Thorpe, Carolyn T},
  edition={5th},
  year={2021},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: [
      "quy-trinh-8-buoc-phat-trien-thang-do-cua-devellis",
      "content-validity-index-cvi",
      "parallel-analysis-benchmark-horn",
    ],
  },
  {
    id: "angrist-pischke-2009",
    title: "Mostly Harmless Econometrics: An Empiricist's Companion",
    subtitleOrZhNote: {
      vi: "Tuyên ngôn của Cuộc cách mạng Độ tin cậy (Credibility Revolution) trong Kinh tế lượng",
      en: "The landmark econometric manifesto on causal identification, RCTs, IV, DID, and RDD",
      zh: "《基本无害的计量经济学》——诺奖得主奠定“可信度革命”的实证因果识别圣经",
    },
    authors: "Joshua D. Angrist & Jörn-Steffen Pischke",
    year: 2009,
    edition: "1st ed.",
    publisher: "Princeton University Press",
    paradigm: "causal",
    level: "phd",
    isOpenAccess: false,
    officialUrl: "https://press.princeton.edu/books/paperback/9780691120355/mostly-harmless-econometrics",
    summary: {
      vi: "Cuốn sách thay đổi tư duy của cả một thế hệ nhà kinh tế học và quản trị học thực nghiệm: đặt câu hỏi 'Thí nghiệm lý tưởng (Ideal Experiment) nào đứng đằng sau phương trình hồi quy của bạn?' trước khi bàn tới kỹ thuật ước lượng.",
      en: "Transformed empirical social science by centering every regression around its underlying 'Ideal Experiment,' demystifying Potential Outcomes, Bad Controls, 2SLS/LATE, Fixed Effects, DID, RDD, and cluster-robust standard errors.",
      zh: "深刻重塑了当代实证社会科学的方法论思维：在跑任何回归前先追问“背后的理想随机实验是什么”，透彻解析潜在结果框架、坏控制变量、2SLS/LATE、DID、RDD 与聚类稳健标准误。",
    },
    coreChapters: [
      {
        vi: "Chương 2 & 3: Thí nghiệm Lý tưởng, Mô hình Kết quả Tiềm năng Rubin và Bẫy Bad Controls",
        en: "Ch. 2 & 3: The Experimental Ideal, Conditional Independence, and Bad Controls",
        zh: "第 2 与第 3 章：理想实验基准、条件独立假设与坏控制变量（Bad Controls）警示",
      },
      {
        vi: "Chương 4: Biến công cụ trong hành động — Định lý LATE (Local Average Treatment Effect)",
        en: "Ch. 4: Instrumental Variables in Action — Heterogeneous Effects and LATE",
        zh: "第 4 章：工具变量实战——异质性处理效应与局部平均处理效应（LATE）定理",
      },
      {
        vi: "Chương 5 & 8: Dữ liệu Bảng, Sai phân kép (DID) và Sai số chuẩn gom cụm (Clustered Standard Errors)",
        en: "Ch. 5 & 8: Parallel Worlds (Fixed Effects & DID) and Nonstandard Cluster Standard Error Issues",
        zh: "第 5 与第 8 章：平行世界（固定效应与双重差分）及聚类标准误的有限样本陷阱",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi biện luận chiến lược định danh nhân quả (IV/LATE, DID, RDD), giải thích tại sao không đưa biến hậu can thiệp làm biến kiểm soát, hoặc gom cụm sai số chuẩn.",
      en: "Cite when justifying causal identification designs, avoiding post-treatment Bad Controls, interpreting 2SLS as LATE, or clustering SEs.",
      zh: "适用于所有实证因果推断论文，尤其是论证识别策略、排除处理后坏控制变量、阐释 LATE 及聚类标准误设定。",
    },
    apaCitation:
      "Angrist, J. D., & Pischke, J.-S. (2009). Mostly harmless econometrics: An empiricist's companion. Princeton University Press.",
    bibtex: `@book{angrist2009mostly,
  title={Mostly Harmless Econometrics: An Empiricist's Companion},
  author={Angrist, Joshua D and Pischke, J{\"o}rn-Steffen},
  year={2009},
  publisher={Princeton University Press}
}`,
    dictionarySlugs: [
      "potential-outcomes-framework",
      "bad-controls-causal-inference",
      "cluster-robust-standard-errors",
    ],
  },
  {
    id: "cunningham-mixtape-2021",
    title: "Causal Inference: The Mixtape",
    subtitleOrZhNote: {
      vi: "Sách Mở (Open-Access) hiện đại kèm trọn bộ code R, Stata & Python thực chiến",
      en: "Accessible modern causal inference textbook with full open-access R, Stata & Python code",
      zh: "《因果推断：混音带》——配套完整 R / Stata / Python 代码的免费开放获取现代因果名著",
    },
    authors: "Scott Cunningham",
    year: 2021,
    edition: "1st ed. (Yale Press + Open Web Edition)",
    publisher: "Yale University Press",
    paradigm: "causal",
    level: "phd",
    isOpenAccess: true,
    officialUrl: "https://mixtape.scunning.com/",
    summary: {
      vi: "Ấn bản trực tuyến miễn phí hợp pháp của Giáo sư Scott Cunningham (Baylor University) dẫn dắt người học từ Sơ đồ DAG, Matching/Subclassification, IV, RDD đến cuộc cách mạng Staggered DID hiện đại (Goodman-Bacon, Callaway & Sant'Anna) và Synthetic Control.",
      en: "Legally free online alongside its Yale University Press print edition, guiding researchers with humor, rigor, and runnable R/Stata/Python scripts through DAGs, Matching, IV, RDD, Synthetic Control, and modern Staggered DID.",
      zh: "耶鲁大学出版社出版并由作者合法免费公开在线全文，以生动直观的语言配齐可运行 R/Stata/Python 代码，涵盖 DAG、匹配、IV、RDD、合成控制法与最新交错 DID。",
    },
    coreChapters: [
      {
        vi: "Chương 3: Directed Acyclic Graphs (DAGs) — Trực quan hóa đường đi cửa sau và Collider Bias",
        en: "Ch. 3: Directed Acyclic Graphs (DAGs), Backdoor Paths, and Collider Bias",
        zh: "第 3 章：有向无环图（DAG）、后门准则与对撞偏误的可视化推演",
      },
      {
        vi: "Chương 9: Difference-in-Differences — Tại sao TWFE thất bại khi thời điểm can thiệp lệch pha (Staggered DID)",
        en: "Ch. 9: Difference-in-Differences — TWFE Pitfalls and Callaway-Sant'Anna Solutions",
        zh: "第 9 章：双重差分法前沿——交错处理下 TWFE 的负权重危机与稳健估计量代码",
      },
      {
        vi: "Chương 10: Synthetic Control Method (SCM) cho các đánh giá chính sách cấp quốc gia / vùng",
        en: "Ch. 10: Synthetic Control Method (Abadie et al.) & Placebo Inference",
        zh: "第 10 章：合成控制法（SCM）原理与置换安慰剂推断实战",
      },
    ],
    whenToCite: {
      vi: "Đọc miễn phí trực tuyến kèm code mẫu R/Stata/Python khi triển khai Staggered DID, RDD, Propensity Score / Coarsened Exact Matching hoặc Synthetic Control.",
      en: "Read free online with copy-ready R/Stata/Python replication code for Staggered DID, RDD, Matching, and Synthetic Control.",
      zh: "可合法免费在线研读并直接参考其 R/Stata/Python 实证代码实现交错 DID、断点回归与合成控制法。",
    },
    apaCitation:
      "Cunningham, S. (2021). Causal inference: The mixtape. Yale University Press.",
    bibtex: `@book{cunningham2021causal,
  title={Causal Inference: The Mixtape},
  author={Cunningham, Scott},
  year={2021},
  publisher={Yale University Press}
}`,
    dictionarySlugs: [
      "callaway-santanna-staggered-did",
      "goodman-bacon-decomposition",
      "synthetic-control-method",
    ],
  },
  {
    id: "huntington-klein-2022",
    title: "The Effect: An Introduction to Research Design and Causality",
    subtitleOrZhNote: {
      vi: "Sách Mở (Open-Access) xuất sắc nhất giúp nắm vững tư duy thiết kế nhân quả trước khi học công thức",
      en: "Superbly clear Open-Access guide bridging research design intuition with R/Stata/Python code",
      zh: "《效应：研究设计与因果性导论》——公认最通俗透彻的免费开放获取因果设计教材",
    },
    authors: "Nick Huntington-Klein",
    year: 2022,
    edition: "1st ed. (CRC Press + Open Web Edition)",
    publisher: "Chapman & Hall / CRC Press",
    paradigm: "causal",
    level: "masters",
    isOpenAccess: true,
    officialUrl: "https://theeffectbook.net/",
    summary: {
      vi: "Chia làm 2 phần rõ rệt: Phần I xây dựng tư duy thiết kế nghiên cứu và vẽ sơ đồ nhân quả không cần toán phức tạp; Phần II cung cấp hộp công cụ thực chiến (Fixed Effects, Event Studies, DID, IV, RDD) kèm code song ngữ R, Stata và Python.",
      en: "Split into two parts: Part I builds deep conceptual mastery of identification and causal diagrams with minimal math; Part II provides practical estimation chapters (Fixed Effects, Event Studies, DID, IV, RDD) with side-by-side R, Stata, and Python code.",
      zh: "全书分为两大部分：上半部零高深数学门槛培养因果识别与研究设计直觉，下半部系统提供固定效应、事件研究、DID、IV 与 RDD 的 R/Stata/Python 三语言对照实战代码。",
    },
    coreChapters: [
      {
        vi: "Chương 6–8: Vẽ Sơ đồ Nhân quả, Đường đi Mở/Đóng và cách tìm đúng tập biến cần kiểm soát",
        en: "Ch. 6–8: Causal Diagrams, Open/Closed Paths, and Finding Front/Back Doors",
        zh: "第 6–8 章：手绘因果图、路径开闭判定与寻找最小充分控制变量集",
      },
      {
        vi: "Chương 16 & 17: Fixed Effects và Thiết kế Event Studies (Nghiên cứu Sự kiện)",
        en: "Ch. 16 & 17: Fixed Effects Within-Variation and Event Studies",
        zh: "第 16 与第 17 章：固定效应组内变异本质与事件研究法（Event Studies）陷阱",
      },
      {
        vi: "Chương 18 & 20: Difference-in-Differences hiện đại và Regression Discontinuity",
        en: "Ch. 18 & 20: Modern Difference-in-Differences and Regression Discontinuity",
        zh: "第 18 与第 20 章：现代双重差分与断点回归的图形诊断规范",
      },
    ],
    whenToCite: {
      vi: "Tài liệu tự học miễn phí lý tưởng nhất cho học viên Thạc sĩ và Tiến sĩ muốn chuyển từ hồi quy tương quan đơn thuần sang suy luận nhân quả chuẩn Q1.",
      en: "Ideal free self-study companion for Master's and PhD scholars transitioning from correlational regression to causal designs.",
      zh: "硕士生与博士生从传统相关回归迈向 Q1 级因果识别设计最理想的免费在线自修读物。",
    },
    apaCitation:
      "Huntington-Klein, N. (2022). The effect: An introduction to research design and causality. Chapman and Hall/CRC.",
    bibtex: `@book{huntington2022effect,
  title={The Effect: An Introduction to Research Design and Causality},
  author={Huntington-Klein, Nick},
  year={2022},
  publisher={Chapman and Hall/CRC}
}`,
    dictionarySlugs: [
      "backdoor-criterion-pearl",
      "front-door-criterion",
      "fixed-effects-estimator-within-estimator",
    ],
  },
  {
    id: "wooldridge-2020",
    title: "Introductory Econometrics: A Modern Approach",
    subtitleOrZhNote: {
      vi: "Giáo trình Kinh tế lượng nền tảng chuẩn mực tại các trường đại học hàng đầu thế giới",
      en: "The foundational econometrics textbook covering OLS, heteroskedasticity, panel data & time series",
      zh: "《计量经济学导论：现代观点》——全球高校通用计量经济学基石教材",
    },
    authors: "Jeffrey M. Wooldridge",
    year: 2020,
    edition: "7th ed.",
    publisher: "Cengage Learning",
    paradigm: "causal",
    level: "undergrad",
    isOpenAccess: false,
    officialUrl: "https://www.cengage.com/c/introductory-econometrics-a-modern-approach-7e-wooldridge/9781337558860/",
    summary: {
      vi: "Cung cấp nền móng vững chắc nhất về các giả định Gauss–Markov của OLS, phương sai sai số thay đổi (Heteroskedasticity-robust SE), biến phụ thuộc nhị phân Logit/Probit, Tobit, dữ liệu bảng FE/RE/Hausman và chuỗi thời gian.",
      en: "Builds rock-solid mastery of Gauss-Markov assumptions, heteroskedasticity-robust inference, Logit/Probit marginal effects, Tobit/Poisson models, FE/RE panel estimators, and time-series stationarity.",
      zh: "系统夯实 Gauss-Markov 经典假设、异方差稳健标准误、Logit/Probit 平均边际效应、Tobit 截断模型、面板 FE/RE 以及时间序列平稳性检验。",
    },
    coreChapters: [
      {
        vi: "Chương 3, 4 & 8: Giả định OLS, độ chệch do bỏ sót biến (Omitted Variable Bias) và Sai số chuẩn bền vững White",
        en: "Ch. 3, 4 & 8: Omitted Variable Bias Formula and Heteroskedasticity-Robust Inference",
        zh: "第 3、4 与第 8 章：遗漏变量偏误方向推导公式与异方差稳健推断",
      },
      {
        vi: "Chương 13 & 14: Gộp dữ liệu cắt ngang và Dữ liệu Bảng nâng cao (Fixed Effects, Random Effects, Correlated Random Effects)",
        en: "Ch. 13 & 14: Pooled Cross Sections, First Differencing, Fixed Effects & Random Effects",
        zh: "第 13 与第 14 章：混合截面与高级面板数据方法（一阶差分、固定效应与随机效应）",
      },
      {
        vi: "Chương 17: Biến phụ thuộc giới hạn — Logit, Probit, Tobit, Poisson và Heckman Selection",
        en: "Ch. 17: Limited Dependent Variable Models (Logit, Probit, Tobit, Poisson & Sample Selection)",
        zh: "第 17 章：受限因变量模型（Logit、Probit 边际效应、Tobit 与样本选择修正）",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi thiết lập mô hình hồi quy OLS, Logit/Probit (Average Marginal Effects), Tobit, hoặc kiểm định Hausman giữa Fixed Effects và Random Effects.",
      en: "Cite for baseline econometric specifications, OVB sign analysis, Average Marginal Effects in Logit/Probit, Tobit, and FE/RE tests.",
      zh: "适用于论证多元回归设定、Logit/Probit 平均边际效应（AME）、Tobit 模型及面板 Hausman 检验。",
    },
    apaCitation:
      "Wooldridge, J. M. (2020). Introductory econometrics: A modern approach (7th ed.). Cengage Learning.",
    bibtex: `@book{wooldridge2020introductory,
  title={Introductory Econometrics: A Modern Approach},
  author={Wooldridge, Jeffrey M},
  edition={7th},
  year={2020},
  publisher={Cengage Learning}
}`,
    dictionarySlugs: [
      "hausman-specification-test",
      "average-marginal-effects-ame",
      "tobit-model",
    ],
  },
  {
    id: "shadish-cook-campbell-2002",
    title: "Experimental and Quasi-Experimental Designs for Generalized Causal Inference",
    subtitleOrZhNote: {
      vi: "Tác phẩm nền móng định nghĩa 4 Trụ cột Độ giá trị (Validity) trong Khoa học Xã hội",
      en: "The foundational treatise defining Internal, External, Construct, and Statistical Conclusion Validity",
      zh: "《广义因果推断的实验与准实验设计》——四大效度体系与准实验威胁分析奠基巨著",
    },
    authors: "William R. Shadish, Thomas D. Cook, & Donald T. Campbell",
    year: 2002,
    edition: "1st ed.",
    publisher: "Houghton Mifflin",
    paradigm: "causal",
    level: "phd",
    isOpenAccess: false,
    officialUrl: "https://www.cengage.com/",
    summary: {
      vi: "Hệ thống hóa đầy đủ nhất danh mục các mối đe dọa đối với Độ giá trị nội tại (History, Maturation, Testing, Attrition, Selection-Maturation) và cách thiết kế Thí nghiệm ngẫu nhiên lẫn Bán thực nghiệm thực địa để loại trừ chúng.",
      en: "Catalogs every threat to Statistical Conclusion, Internal, Construct, and External Validity, showing how randomized experiments, interrupted time series, and nonequivalent control-group designs neutralize rival explanations.",
      zh: "系统梳理了针对统计结论效度、内部效度、构念效度与外部效度的全部威胁清单，阐明如何通过随机实验、间断时间序列与非等价对照组设计排除竞争性解释。",
    },
    coreChapters: [
      {
        vi: "Chương 2 & 3: Hệ thống phân loại 4 Độ giá trị và 9 mối đe dọa kinh điển tới Độ giá trị Nội tại",
        en: "Ch. 2 & 3: Statistical Conclusion Validity and the Nine Classic Threats to Internal Validity",
        zh: "第 2 与第 3 章：统计结论效度及威胁内部效度的九大经典混淆机制",
      },
      {
        vi: "Chương 5 & 6: Thiết kế Bán thực nghiệm có nhóm đối chứng không tương đương & Chuỗi thời gian gián đoạn (ITS)",
        en: "Ch. 5 & 6: Quasi-Experimental Designs & Interrupted Time-Series Designs",
        zh: "第 5 与第 6 章：非等价对照组准实验设计与间断时间序列分析（ITS）",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn kinh điển trong mục Phương pháp và mục Hạn chế (Limitations) khi bàn về các mối đe dọa đối với Internal Validity, Construct Validity và External Validity.",
      en: "Seminal citation when discussing threats to internal, construct, and external validity in experimental or field research.",
      zh: "在研究方法或局限性章节讨论内部效度、构念效度与外部效度威胁时的殿堂级必引文献。",
    },
    apaCitation:
      "Shadish, W. R., Cook, T. D., & Campbell, D. T. (2002). Experimental and quasi-experimental designs for generalized causal inference. Houghton Mifflin.",
    bibtex: `@book{shadish2002experimental,
  title={Experimental and Quasi-Experimental Designs for Generalized Causal Inference},
  author={Shadish, William R and Cook, Thomas D and Campbell, Donald T},
  year={2002},
  publisher={Houghton Mifflin}
}`,
    dictionarySlugs: ["internal-validity", "external-validity", "experimental-design"],
  },
  {
    id: "yin-2018",
    title: "Case Study Research and Applications: Design and Methods",
    subtitleOrZhNote: {
      vi: "Chuẩn mực số 1 về Nghiên cứu Tình huống (Single & Multiple Case Study)",
      en: "The definitive methodological guide to single- and multiple-case study design & replication logic",
      zh: "《案例研究：设计与方法》——单案例与多案例研究设计及复制逻辑第一权威著作",
    },
    authors: "Robert K. Yin",
    year: 2018,
    edition: "6th ed.",
    publisher: "SAGE Publications",
    paradigm: "qualitative",
    level: "masters",
    isOpenAccess: false,
    officialUrl: "https://us.sagepub.com/en-us/nam/case-study-research-and-applications/book250150",
    summary: {
      vi: "Làm rõ khi nào câu hỏi 'How' và 'Why' đòi hỏi Case Study, ma trận 2×2 các thiết kế (Đơn ca vs Đa ca × Tổng thể vs Nhúng nhiều đơn vị phân tích), quy trình thu thập 6 nguồn minh chứng và 5 kỹ thuật phân tích đối khớp mẫu (Pattern Matching).",
      en: "Explains when 'How' and 'Why' questions demand case studies, details the 2x2 typology (single vs. multiple x holistic vs. embedded designs), six sources of evidence, case study protocols, and pattern-matching analytics.",
      zh: "阐明何时针对“如何（How）”与“为何（Why）”问题采用案例研究，详解 2×2 案例设计矩阵（单/多案例 × 整体/嵌入式）、六大证据来源及模式匹配分析技术。",
    },
    coreChapters: [
      {
        vi: "Chương 2: Thiết kế Case Study — Logic Nhân bản (Replication Logic) khác hoàn toàn Logic Lấy mẫu Thống kê!",
        en: "Ch. 2: Designing Case Studies — Analytic Generalization & Replication Logic vs. Sampling Logic",
        zh: "第 2 章：案例研究设计——深刻区分“分析性推广/复制逻辑”与定量抽样逻辑",
      },
      {
        vi: "Chương 4: Sáu nguồn dữ liệu minh chứng và nguyên tắc xây dựng Chuỗi bằng chứng (Chain of Evidence)",
        en: "Ch. 4: Collecting Case Study Evidence — Triangulating Six Sources & Chain of Evidence",
        zh: "第 4 章：六大证据来源三角互证、案例研究数据库与完整证据链构建",
      },
      {
        vi: "Chương 5: Năm kỹ thuật phân tích Case Study (Pattern Matching, Explanation Building, Time-Series, Logic Models, Cross-Case)",
        en: "Ch. 5: Analyzing Case Study Evidence (Pattern Matching, Explanation Building & Cross-Case Synthesis)",
        zh: "第 5 章：五大案例分析策略（模式匹配、解释构建、时序追踪、逻辑模型与跨案例合成）",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn bắt buộc cho mọi bài báo hoặc luận văn sử dụng phương pháp Nghiên cứu tình huống (Case Study), kết hợp cùng Eisenhardt (1989) nếu mục tiêu là xây dựng lý thuyết mới.",
      en: "Mandatory citation for any single- or multi-case empirical study; pair with Eisenhardt (1989) when building inductive theory.",
      zh: "所有采用单案例或多案例研究方法的论文必引文献；若侧重归纳构建新理论，建议与 Eisenhardt（1989）联合引用。",
    },
    apaCitation:
      "Yin, R. K. (2018). Case study research and applications: Design and methods (6th ed.). SAGE Publications.",
    bibtex: `@book{yin2018case,
  title={Case Study Research and Applications: Design and Methods},
  author={Yin, Robert K},
  edition={6th},
  year={2018},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: ["case-study", "triangulation"],
  },
  {
    id: "miles-huberman-saldana-2019",
    title: "Qualitative Data Analysis: A Methods Sourcebook",
    subtitleOrZhNote: {
      vi: "Kho tàng kỹ thuật Mã hóa Chu kỳ 1 – Chu kỳ 2 & Ma trận Trực quan hóa Dữ liệu Định tính",
      en: "Comprehensive operational playbook for First/Second-Cycle coding and visual qualitative matrices",
      zh: "《质性数据分析：方法资源手册》——一阶/二阶编码与质性矩阵可视化实战宝典",
    },
    authors: "Matthew B. Miles, A. Michael Huberman, & Johnny Saldaña",
    year: 2019,
    edition: "4th ed.",
    publisher: "SAGE Publications",
    paradigm: "qualitative",
    level: "phd",
    isOpenAccess: false,
    officialUrl: "https://us.sagepub.com/en-us/nam/qualitative-data-analysis/book246128",
    summary: {
      vi: "Hướng dẫn cầm tay chỉ việc cách xử lý hàng trăm trang gỡ băng phỏng vấn thông qua 3 luồng hoạt động đồng thời: Cô đọng dữ liệu (Data Condensation), Trình bày dữ liệu bằng ma trận/mạng lưới (Data Display) và Rút ra/Kiểm chứng kết luận.",
      en: "Provides step-by-step operational procedures for transforming hundreds of interview transcript pages via Data Condensation (First- and Second-Cycle Coding), Matrix/Network Data Displays, and Conclusion Verification.",
      zh: "手把手指导如何驾驭数百页访谈逐字稿：通过数据凝练（第一周期与第二周期编码）、矩阵与网络化数据展示（Data Display）以及结论核验三大协同流程提炼规律。",
    },
    coreChapters: [
      {
        vi: "Chương 4: Hơn 25 phương pháp Mã hóa Chu kỳ 1 (In Vivo, Process, Values...) và gom nhóm Chu kỳ 2 (Pattern Coding)",
        en: "Ch. 4: Fundamentals of Qualitative Data Analysis — First-Cycle & Second-Cycle Pattern Coding",
        zh: "第 4 章：25 种以上第一周期编码法（原话编码、过程编码等）与第二周期模式聚类编码",
      },
      {
        vi: "Chương 5–8: Thiết kế Bảng Ma trận So sánh Thời gian, Vai trò và Mạng lưới Nhân quả Định tính",
        en: "Ch. 5–8: Designing Matrix, Network, Time-Ordered, and Case-Ordered Displays",
        zh: "第 5–8 章：构建时序演化矩阵、角色对比矩阵与质性因果网络图",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi mô tả chi tiết quy trình mã hóa dữ liệu phỏng vấn trên NVivo / ATLAS.ti / MAXQDA và cách lập bảng ma trận so sánh trong nghiên cứu định tính.",
      en: "Cite when detailing your two-cycle qualitative coding protocol (NVivo, ATLAS.ti, MAXQDA) and cross-case matrix displays.",
      zh: "适用于在质性研究方法部分详细交代双周期编码流程（如使用 NVivo / MAXQDA）及跨案例对比矩阵构建。",
    },
    apaCitation:
      "Miles, M. B., Huberman, A. M., & Saldaña, J. (2019). Qualitative data analysis: A methods sourcebook (4th ed.). SAGE Publications.",
    bibtex: `@book{miles2019qualitative,
  title={Qualitative Data Analysis: A Methods Sourcebook},
  author={Miles, Matthew B and Huberman, A Michael and Salda{\\~n}a, Johnny},
  edition={4th},
  year={2019},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: ["qualitative-content-analysis-mayring", "thick-description"],
  },
  {
    id: "braun-clarke-2021",
    title: "Thematic Analysis: A Practical Guide",
    subtitleOrZhNote: {
      vi: "Chuẩn hóa 6 Bước Phân tích Chủ đề Phản tư (Reflexive Thematic Analysis) từ chính hai tác giả gốc",
      en: "The definitive guide to 6-phase Reflexive Thematic Analysis by its originators",
      zh: "《主题分析实践指南》——Braun 与 Clarke 亲著反思性主题分析六步法权威更新版",
    },
    authors: "Virginia Braun & Victoria Clarke",
    year: 2021,
    edition: "1st ed.",
    publisher: "SAGE Publications",
    paradigm: "qualitative",
    level: "masters",
    isOpenAccess: false,
    officialUrl: "https://uk.sagepub.com/en-gb/eur/thematic-analysis/book248481",
    summary: {
      vi: "Cập nhật và đính chính hàng loạt hiểu lầm phổ biến kể từ bài báo 2006 (hơn 200.000 trích dẫn): giải thích rõ 6 giai đoạn thực hành Reflexive TA, phân biệt Chủ đề có trục ý nghĩa chung (Shared-meaning theme) với Nhãn tóm tắt câu hỏi phỏng vấn (Topic summary).",
      en: "Clarifies misconceptions surrounding their seminal 2006 paper, walking scholars through the six recursive phases of Reflexive TA while contrasting shared-meaning themes against superficial topic-summary buckets.",
      zh: "系统纠偏学界对 2006 年经典论文的常见误用，完整演示反思性主题分析六阶段迭代流程，严格区分“共享核心意义的深层主题”与浅层“访谈问题话题汇总”。",
    },
    coreChapters: [
      {
        vi: "Chương 2–4: Quy trình 6 pha từ Làm quen dữ liệu, Mã hóa, Hình thành Chủ đề sơ bộ đến Định danh Chủ đề",
        en: "Ch. 2–4: Doing Reflexive TA — The Six Recursive Phases from Familiarization to Theme Naming",
        zh: "第 2–4 章：反思性主题分析六阶段实战——从沉浸熟悉文本、系统编码到主题提炼命名",
      },
      {
        vi: "Chương 8: 15 lỗi sai phổ biến nhất khiến bài Thematic Analysis bị phản biện từ chối",
        en: "Ch. 8: Fifteen Common Pitfalls & Quality Checklist for Reviewing Thematic Analysis",
        zh: "第 8 章：主题分析最常见的十五大误区与高质量投稿自查清单",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn cuốn sách 2021 (cùng bài 2019) thay vì chỉ trích dẫn bài 2006 cũ kỹ để chứng minh với Reviewer bạn nắm vững Reflexive TA hiện đại.",
      en: "Cite alongside Braun & Clarke (2006, 2019) to show reviewers you follow contemporary Reflexive TA standards.",
      zh: "强烈建议与 2006、2019 年论文一同引用，向审稿人展示你掌握当代反思性主题分析最新规范而非机械套用旧版。",
    },
    apaCitation:
      "Braun, V., & Clarke, V. (2021). Thematic analysis: A practical guide. SAGE Publications.",
    bibtex: `@book{braun2021thematic,
  title={Thematic Analysis: A Practical Guide},
  author={Braun, Virginia and Clarke, Victoria},
  year={2021},
  publisher={SAGE Publications}
}`,
    dictionarySlugs: [
      "thematic-analysis",
      "reflexive-thematic-analysis-braun-clarke-2019",
      "reflexivity",
    ],
  },
  {
    id: "higgins-cochrane-2023",
    title: "Cochrane Handbook for Systematic Reviews of Interventions",
    subtitleOrZhNote: {
      vi: "Cẩm nang Mở (Free Online) tiêu chuẩn vàng thế giới về Tổng quan Hệ thống & Meta-Analysis",
      en: "The global gold-standard Open-Access reference on systematic reviews, risk of bias & meta-analysis",
      zh: "《Cochrane 系统综述手册》——全球系统文献综述、偏倚风险评估与元分析最高金标准（免费在线）",
    },
    authors: "Julian P. T. Higgins, James Thomas, Jacqueline Chandler, et al. (Eds.)",
    year: 2023,
    edition: "Version 6.4 (Updated Online) / 2nd Print ed.",
    publisher: "Cochrane / Wiley",
    paradigm: "synthesis",
    level: "phd",
    isOpenAccess: true,
    officialUrl: "https://training.cochrane.org/handbook/current",
    summary: {
      vi: "Cho phép đọc miễn phí toàn bộ trên cổng Cochrane Training: hướng dẫn chi tiết nhất thế giới về thiết lập tiêu chí chọn/loại, tìm kiếm tài liệu xám (Grey literature), đánh giá nguy cơ sai lệch (Risk of Bias), chuyển đổi các thước đo hiệu ứng và xử lý dị biệt trong Meta-Analysis.",
      en: "Freely accessible online via Cochrane Training, providing exhaustive methodological guidance on eligibility criteria, multi-database & grey-literature searching, risk-of-bias appraisal, effect-size conversions, and random-effects meta-analysis.",
      zh: "于 Cochrane 官方平台免费开放全文，提供全球最详尽的纳排标准设定、多库与灰色文献检索、偏倚风险评估、效应量换算公式及异质性处理规范。",
    },
    coreChapters: [
      {
        vi: "Chương 4: Tìm kiếm và Tuyển chọn Nghiên cứu (Searching for and Selecting Studies)",
        en: "Ch. 4: Searching for and Selecting Studies Across Databases & Grey Literature",
        zh: "第 4 章：跨数据库检索策略、灰色文献追踪与独立双人文献筛选流程",
      },
      {
        vi: "Chương 6: Lựa chọn Thước đo Hiệu ứng và Tính toán Sai số Chuẩn từ dữ liệu báo cáo thiếu",
        en: "Ch. 6: Choosing Effect Measures and Computing Standard Errors from Incomplete Reports",
        zh: "第 6 章：效应量指标选择与从不完整原始统计报告中反推标准误的精确公式",
      },
      {
        vi: "Chương 10 & 13: Phân tích Gộp (Meta-Analysis), Dị biệt I² và Kiểm định Thiên lệch Báo cáo",
        en: "Ch. 10 & 13: Undertaking Meta-Analyses, Investigating Heterogeneity, and Reporting Biases",
        zh: "第 10 与第 13 章：执行随机效应元分析、异质性亚组探索与发表偏倚评估",
      },
    ],
    whenToCite: {
      vi: "Đọc miễn phí trực tuyến và trích dẫn khi thực hiện Systematic Literature Review (SLR) hoặc Meta-Analysis, đặc biệt cho công thức gộp hiệu ứng và ngưỡng dị biệt I².",
      en: "Read free online and cite for SLR search protocols, effect-size conversions, and I² heterogeneity benchmarks.",
      zh: "可免费在线查阅，开展系统文献综述（SLR）与定量元分析时关于检索流程、效应量转换与异质性判定的权威引源。",
    },
    apaCitation:
      "Higgins, J. P. T., Thomas, J., Chandler, J., Cumpston, M., Li, T., Page, M. J., & Welch, V. A. (Eds.). (2023). Cochrane handbook for systematic reviews of interventions (Version 6.4). Cochrane.",
    bibtex: `@book{higgins2023cochrane,
  title={Cochrane Handbook for Systematic Reviews of Interventions},
  editor={Higgins, Julian PT and Thomas, James and Chandler, Jacqueline and Cumpston, Miranda and Li, Tianjing and Page, Matthew J and Welch, Vivian A},
  edition={Version 6.4},
  year={2023},
  publisher={Cochrane}
}`,
    dictionarySlugs: [
      "systematic-literature-review",
      "heterogeneity-in-meta-analysis",
      "grey-literature",
    ],
  },
  {
    id: "apa-manual-2020",
    title: "Publication Manual of the American Psychological Association (7th Edition)",
    subtitleOrZhNote: {
      vi: "Quy chuẩn quốc tế về Trình bày Học thuật, Bảng biểu Thống kê, JARS & Trích dẫn APA 7th",
      en: "The universal manual for APA 7th citations, statistical tables, bias-free prose & JARS standards",
      zh: "《美国心理学会出版手册（第 7 版）》——国际社科论文排版、统计表格、JARS 与 APA 7th 引用总规范",
    },
    authors: "American Psychological Association",
    year: 2020,
    edition: "7th ed.",
    publisher: "American Psychological Association",
    paradigm: "publishing",
    level: "undergrad",
    isOpenAccess: false,
    officialUrl: "https://apastyle.apa.org/products/publication-manual-7th-edition",
    summary: {
      vi: "Bộ quy tắc chuẩn mực áp dụng trên hàng nghìn tạp chí Khoa học Xã hội, Kinh tế, Quản trị, Giáo dục và Tâm lý học: từ cấu trúc bài báo JARS-Quant / JARS-Qual / JARS-Mixed, ký hiệu chữ nghiêng thống kê, quy tắc làm tròn chữ số thập phân đến bảng biểu và tài liệu tham khảo có DOI.",
      en: "Governs scholarly formatting across business, psychology, education, and social sciences: JARS-Quant/Qual/Mixed reporting checklists, statistical symbol italicization, decimal precision rules, publication-ready table layouts, and DOI reference syntax.",
      zh: "通行于全球心理学、经管、教育与社会科学数千种期刊的写作总准则：涵盖 JARS 定量/质性/混合报告清单、统计符号斜体与小数位保留规则、三线统计表规范及 DOI 参考文献格式。",
    },
    coreChapters: [
      {
        vi: "Chương 3: Journal Article Reporting Standards (JARS-Quant, JARS-Qual & JARS-Mixed)",
        en: "Ch. 3: Journal Article Reporting Standards (JARS) for Quantitative, Qualitative & Mixed Methods",
        zh: "第 3 章：期刊论文报告标准（JARS-Quant、JARS-Qual 与 JARS-Mixed 披露清单）",
      },
      {
        vi: "Chương 6 & 7: Quy tắc viết số liệu thống kê (p, t, F, r, CI) và thiết kế Bảng biểu (Tables & Figures) chuẩn xuất bản",
        en: "Ch. 6 & 7: Mechanics of Statistical Reporting and Publication-Grade Tables & Figures",
        zh: "第 6 与第 7 章：统计符号与精确 p 值书写细则及出版级学术三线表/图形设计规范",
      },
      {
        vi: "Chương 8–10: Hệ thống Trích dẫn trong bài (In-text Citations, et al. từ 3 tác giả) và Danh mục Tài liệu tham khảo",
        en: "Ch. 8–10: Works Credited in the Text (3+ author et al. rule) and Reference List Examples",
        zh: "第 8–10 章：正文引注规则（三人及以上首引即用 et al.）与各类文献参考条目范例",
      },
    ],
    whenToCite: {
      vi: "Tra cứu hàng ngày khi định dạng bảng hồi quy, ký hiệu thống kê, trích dẫn từ 3 tác giả trở lên ('Author et al., Year' ngay lần đầu theo APA 7!) và rà soát JARS trước khi nộp bài.",
      en: "Reference daily when formatting regression tables, reporting exact p-values and CIs, and verifying APA 7th citations.",
      zh: "日常排版回归结果表、核对统计量斜体与精确 p 值格式、以及校验 APA 7th 参考文献规范的必备案头工具书。",
    },
    apaCitation:
      "American Psychological Association. (2020). Publication manual of the American Psychological Association (7th ed.). https://doi.org/10.1037/0000165-000",
    bibtex: `@book{apa2020publication,
  title={Publication Manual of the American Psychological Association},
  author={{American Psychological Association}},
  edition={7th},
  year={2020},
  publisher={American Psychological Association},
  doi={10.1037/0000165-000}
}`,
    dictionarySlugs: [
      "jars-quant-reporting-standards",
      "imrad-structure",
      "statcheck-statistical-consistency",
    ],
  },
];
