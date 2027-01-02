import type { SupportedLanguage } from "@/lib/i18n";
import {
  pickAcademyTri,
  type AcademyLevel,
  type AcademyParadigm,
  type TriText,
} from "./academy-types-roadmap.ts";

export interface AcademyBook {
  id: string;
  title: string;
  titleLocalized?: TriText;
  subtitleOrZhNote: TriText;
  authors: string;
  authorsLocalized?: TriText;
  year: number;
  edition: string;
  publisher: string;
  publisherLocalized?: TriText;
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  isOpenAccess: boolean;
  origin?: "international" | "vietnam";
  pages?: number;
  licenseLabel?: string;
  relatedCourseCode?: string;
  relatedLabHref?: string;
  officialUrl: string;
  summary: TriText;
  coreChapters: TriText[];
  whenToCite: TriText;
  apaCitation: string;
  bibtex: string;
  dictionarySlugs: string[];
}

export interface OpenBookRepository {
  id: string;
  name: string;
  url: string;
  license: string;
  category: "textbooks" | "monographs" | "courseware" | "library";
  categoryLabel: TriText;
  description: TriText;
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
    dictionarySlugs: ["construct-validity", "popper-s-falsifiability-criterion", "conceptual-framework-vs-theoretical-framework"],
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
      "sem-pls",
      "heterotrait-monotrait-ratio-of-correlations-htmt",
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
      "back-door-criterion",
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
  {
    id: "nguyen-van-tuan-2020",
    title: "Handbook of Scientific Research: From Idea to International Publication",
    titleLocalized: {
      vi: "Cẩm nang Nghiên cứu Khoa học: Từ Ý tưởng đến Công bố",
      en: "Handbook of Scientific Research: From Idea to International Publication",
      zh: "科学研究实战手册：从最初构思到国际期刊发表",
    },
    subtitleOrZhNote: {
      vi: "Cẩm nang tiếng Việt thực chiến bậc nhất về tư duy khoa học, đạo đức & viết bài báo quốc tế",
      en: "Flagship Vietnamese monograph guiding scholars from research ideation to international peer-reviewed publication",
      zh: "来自 VNEconomics 馆藏的科研实战名著：从选题构思、统计思维到国际期刊发表全流程指南",
    },
    authors: "Nguyen Van Tuan",
    authorsLocalized: {
      vi: "GS. TS. Nguyễn Văn Tuấn",
      en: "Prof. Nguyen Van Tuan",
      zh: "Nguyen Van Tuan 教授",
    },
    year: 2020,
    edition: "1st ed.",
    publisher: "Ho Chi Minh City General Publishing House",
    publisherLocalized: {
      vi: "NXB Tổng hợp TP. Hồ Chí Minh",
      en: "HCMC General Publishing House",
      zh: "胡志明市综合出版社",
    },
    paradigm: "publishing",
    level: "masters",
    isOpenAccess: false,
    origin: "vietnam",
    pages: 440,
    licenseLabel: "Library Catalog",
    relatedCourseCode: "PUBQ01",
    relatedLabHref: "/hoc-vien/giai-phau-q1",
    officialUrl: "https://phucvu.thuvientphcm.gov.vn/Item/ItemDetail/666164",
    summary: {
      vi: "Đúc kết hàng chục năm kinh nghiệm công bố quốc tế và biên tập tạp chí Q1 của GS. Nguyễn Văn Tuấn: hướng dẫn cách tìm ý tưởng nghiên cứu có giá trị, thiết kế mẫu, diễn giải p-value & khoảng tin cậy đúng chuẩn, viết cấu trúc IMRaD, chọn tạp chí tránh bẫy săn mồi và trả lời phản biện.",
      en: "Synthesizes decades of international Q1 publishing and editorial leadership by Prof. Nguyen Van Tuan, covering hypothesis formulation, proper p-value and effect-size interpretation, IMRaD writing, predatory-journal avoidance, and peer-review rebuttals.",
      zh: "凝聚 Nguyen Van Tuan 教授数十年国际顶刊发表与编委经验，系统讲授高价值选题孵化、p 值与效应量正确解读、IMRaD 论文结构打磨、掠夺性期刊识别及审稿回复策略。",
    },
    coreChapters: [
      {
        vi: "Phần I & II: Bản chất của Nghiên cứu Khoa học, cách đọc bài báo phê phán và phát triển Ý tưởng gốc",
        en: "Parts I & II: The Nature of Scientific Inquiry, Critical Paper Appraisal & Idea Generation",
        zh: "第一与第二部分：科学探索的本质、文献批判性精读与原创研究构想孵化",
      },
      {
        vi: "Phần III: Cấu trúc Bài báo Quốc tế IMRaD — Cách viết Title, Abstract, Introduction và Discussion sắc gọn",
        en: "Part III: Mastering IMRaD Architecture — Razor-Sharp Titles, Abstracts, Introductions & Discussions",
        zh: "第三部分：精通国际论文 IMRaD 架构——标题、结构化摘要、引言与讨论写作技法",
      },
      {
        vi: "Phần IV: Quy trình Bình duyệt (Peer Review), Đạo đức Đứng tên Tác giả và Nhận diện Tạp chí Dỏm",
        en: "Part IV: Navigating Peer Review, Authorship Ethics, and Predatory Journal Screening",
        zh: "第四部分：同行评审应对艺术、作者署名伦理规范与掠夺性期刊防骗甄别",
      },
    ],
    whenToCite: {
      vi: "Đọc gối đầu giường cho sinh viên, học viên cao học và nghiên cứu sinh Việt Nam khi chuẩn bị bản thảo tiếng Anh đầu tiên gửi tạp chí Scopus / Web of Science.",
      en: "Essential practical companion for early-career researchers preparing their first Scopus or Web of Science manuscript.",
      zh: "青年学者与硕博研究生筹备首篇 Scopus / Web of Science 国际期刊投稿的必读实战指南。",
    },
    apaCitation:
      "Nguyen, V. T. (2020). Handbook of scientific research: From idea to publication. Ho Chi Minh City General Publishing House.",
    bibtex: `@book{nguyenvantuan2020handbook,
  title={Handbook of Scientific Research: From Idea to Publication},
  author={Nguyen, Van Tuan},
  year={2020},
  publisher={Ho Chi Minh City General Publishing House}
}`,
    dictionarySlugs: [
      "imrad-structure",
      "rebuttal-response-to-reviewers",
      "p-value",
    ],
  },
  {
    id: "vu-cao-dam-2018",
    title: "Textbook of Scientific Research Methodology",
    titleLocalized: {
      vi: "Giáo trình Phương pháp luận Nghiên cứu Khoa học",
      en: "Textbook of Scientific Research Methodology",
      zh: "科学研究方法论基础教程",
    },
    subtitleOrZhNote: {
      vi: "Giáo trình nền tảng kinh điển tại các trường đại học Việt Nam về logic luận cứ & giả thuyết",
      en: "Classic Vietnamese university textbook on scientific argumentation, hypothesis logic & thesis structure",
      zh: "VNEconomics 馆藏高校经典方法论教材：科学论证逻辑、假设检验结构与学位论文规范",
    },
    authors: "Vu Cao Dam",
    authorsLocalized: {
      vi: "GS. Vũ Cao Đàm",
      en: "Prof. Vu Cao Dam",
      zh: "Vu Cao Dam 教授",
    },
    year: 2018,
    edition: "Revised ed.",
    publisher: "Vietnam Education Publishing House",
    publisherLocalized: {
      vi: "NXB Giáo dục Việt Nam",
      en: "Vietnam Education Publishing House",
      zh: "越南教育出版社",
    },
    paradigm: "foundations",
    level: "undergrad",
    isOpenAccess: false,
    origin: "vietnam",
    pages: 212,
    licenseLabel: "Library Catalog",
    relatedCourseCode: "CRIT01",
    relatedLabHref: "/mo-phong",
    officialUrl: "https://phucvu.thuvientphcm.gov.vn/Item/ItemDetail/754619",
    summary: {
      vi: "Hệ thống hóa cực kỳ chặt chẽ cấu trúc logic của một công trình khoa học: phân biệt rõ Luận đề (Giả thuyết), Luận cứ (Lý thuyết & Thực tiễn) và Luận chứng (Phương pháp chứng minh/bác bỏ), giúp người mới bắt đầu xây dựng đề cương NCKH mạch lạc.",
      en: "Establishes a clear logical grammar for scientific inquiry—distinguishing the Thesis/Hypothesis, Theoretical & Empirical Evidence, and Methodological Proof—ideal for undergraduate research projects.",
      zh: "以严密的逻辑体系拆解科研工作结构：厘清核心论点（研究假设）、论据（理论与实证证据）与论证方法（证明或证伪推理），帮助初学者搭建清晰的开题框架。",
    },
    coreChapters: [
      {
        vi: "Chương 2 & 3: Vấn đề khoa học, Giả thuyết nghiên cứu và Khung logic Luận đề – Luận cứ – Luận chứng",
        en: "Ch. 2 & 3: Scientific Problems, Hypotheses, and the Claim-Evidence-Reasoning Architecture",
        zh: "第 2 与第 3 章：科学问题界定、研究假设构建及“论题—论据—论证”三维逻辑框架",
      },
      {
        vi: "Chương 4 & 5: Các phương pháp thu thập thông tin phi thực nghiệm, thực nghiệm và tổ chức thực hiện đề tài",
        en: "Ch. 4 & 5: Non-Experimental vs. Experimental Evidence Collection & Project Execution",
        zh: "第 4 与第 5 章：非实验观察法、实验操控法以及科研项目组织实施规范",
      },
    ],
    whenToCite: {
      vi: "Tham khảo và trích dẫn trong đề cương NCKH sinh viên hoặc khóa luận cử nhân bằng tiếng Việt khi trình bày cấu trúc phương pháp luận nền tảng.",
      en: "Cite in foundational undergraduate proposals when framing hypothesis-evidence argumentation logic.",
      zh: "适用于本科生科研立项与基础方法论写作中阐述研究假设与论证逻辑结构。",
    },
    apaCitation:
      "Vu, C. D. (2018). Textbook of scientific research methodology. Vietnam Education Publishing House.",
    bibtex: `@book{vucaodam2018methodology,
  title={Textbook of Scientific Research Methodology},
  author={Vu, Cao Dam},
  year={2018},
  publisher={Vietnam Education Publishing House}
}`,
    dictionarySlugs: [
      "research-proposal",
      "popper-s-falsifiability-criterion",
      "directional-hypothesis",
    ],
  },
  {
    id: "nguyen-dinh-tho-2014",
    title: "Scientific Research Methods in Business",
    titleLocalized: {
      vi: "Phương pháp Nghiên cứu Khoa học trong Kinh doanh",
      en: "Scientific Research Methods in Business",
      zh: "商科与管理学科学研究方法",
    },
    subtitleOrZhNote: {
      vi: "Sách giáo trình tiếng Việt được trích dẫn nhiều nhất về Đo lường Thang đo, EFA, CFA & SEM",
      en: "The most widely cited Vietnamese business methodology textbook bridging theory, EFA/CFA, and SEM",
      zh: "商科经管领域极具影响力的系统教材：贯通构念测量、EFA、CFA 与结构方程模型",
    },
    authors: "Nguyen Dinh Tho",
    authorsLocalized: {
      vi: "GS. TS. Nguyễn Đình Thọ",
      en: "Prof. Nguyen Dinh Tho",
      zh: "Nguyen Dinh Tho 教授",
    },
    year: 2014,
    edition: "2nd ed.",
    publisher: "Finance Publishing House",
    publisherLocalized: {
      vi: "NXB Tài chính",
      en: "Finance Publishing House",
      zh: "财政出版社",
    },
    paradigm: "quantitative",
    level: "masters",
    isOpenAccess: false,
    origin: "vietnam",
    pages: 594,
    licenseLabel: "Academic Textbook",
    relatedCourseCode: "RESM01",
    relatedLabHref: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
    officialUrl: "https://scholar.google.com/scholar?q=Nguyen+Dinh+Tho+Phuong+phap+nghien+cuu+khoa+hoc+trong+kinh+doanh",
    summary: {
      vi: "Kết nối mạch lạc giữa nghiên cứu hàn lâm và nghiên cứu ứng dụng trong quản trị kinh doanh: từ bản chất khái niệm đơn hướng/đa hướng, quy trình thiết kế & thẩm định thang đo sơ bộ (Cronbach's Alpha, EFA) đến thẩm định chính thức bằng CFA và mô hình cấu trúc tuyến tính SEM.",
      en: "Connects academic theory testing and applied business research across unidimensional/multidimensional constructs, preliminary scale screening (Cronbach's alpha, EFA), confirmatory factor analysis (CFA), and SEM.",
      zh: "系统衔接理论检验与商科实证应用：详述单维与高阶多维构念设计、预试信度与探索性因子分析（EFA）、验证性因子分析（CFA）及结构方程模型（SEM）。",
    },
    coreChapters: [
      {
        vi: "Chương 6–8: Bản chất Đo lường, Khái niệm Đơn hướng vs Đa hướng bậc cao và Thiết kế Thang đo Likert",
        en: "Ch. 6–8: Construct Measurement, Higher-Order Multidimensional Constructs & Likert Scaling",
        zh: "第 6–8 章：构念测量理论、一阶与高阶多维构念界定及李克特量表设计",
      },
      {
        vi: "Chương 11–13: Đánh giá Thang đo bằng Cronbach's Alpha, EFA, CFA và Kiểm định Mô hình Lý thuyết SEM",
        en: "Ch. 11–13: Psychometric Validation via Cronbach's Alpha, EFA, CFA, and Structural SEM",
        zh: "第 11–13 章：通过 Cronbach's α、EFA、CFA 检验信效度及完整 SEM 路径模型估计",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn phổ biến trong khóa luận đại học và luận văn thạc sĩ khối ngành Kinh tế – Quản trị – Marketing tại Việt Nam (nên kết hợp thêm Hair et al., 2022 & Kline, 2023 cho các ngưỡng HTMT/PLSpredict mới nhất).",
      en: "Widely cited in business and marketing theses (pair with Hair et al., 2022 and Kline, 2023 for contemporary HTMT and PLSpredict thresholds).",
      zh: "适用于经管与营销实证学位论文的量表与因子分析流程论证（建议同时配合引用 Hair 等 2022 最新标准）。",
    },
    apaCitation:
      "Nguyen, D. T. (2014). Scientific research methods in business (2nd ed.). Finance Publishing House.",
    bibtex: `@book{nguyendinhtho2014business,
  title={Scientific Research Methods in Business},
  author={Nguyen, Dinh Tho},
  edition={2nd},
  year={2014},
  publisher={Finance Publishing House}
}`,
    dictionarySlugs: [
      "cronbachs-alpha",
      "exploratory-factor-analysis",
      "confirmatory-factor-analysis",
    ],
  },
  {
    id: "wickham-r4ds-2023",
    title: "R for Data Science: Import, Tidy, Transform, Visualize, and Model Data",
    subtitleOrZhNote: {
      vi: "Sách Mở (Open-Access) tiêu chuẩn vàng về làm sạch dữ liệu, trực quan hóa ggplot2 & tái lập bằng Quarto",
      en: "The definitive Open-Access handbook on tidyverse data wrangling, ggplot2 visualization & Quarto reproducibility",
      zh: "《R 数据科学（第 2 版）》——数据清洗、ggplot2 科研绘图与 Quarto 可复现报告免费开放圣经",
    },
    authors: "Hadley Wickham, Mine Cetinkaya-Rundel, & Garrett Grolemund",
    year: 2023,
    edition: "2nd ed. (O'Reilly + Open Web Edition)",
    publisher: "O'Reilly Media",
    paradigm: "quantitative",
    level: "undergrad",
    isOpenAccess: true,
    origin: "international",
    pages: 576,
    licenseLabel: "CC BY-NC-ND 3.0",
    relatedCourseCode: "BIGD01",
    relatedLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    officialUrl: "https://r4ds.hadley.nz/",
    summary: {
      vi: "Đọc miễn phí 100% trực tuyến: cung cấp quy trình chuẩn hóa dữ liệu gọn gàng (Tidy Data — mỗi biến một cột, mỗi quan sát một dòng), xử lý dữ liệu thiếu, ghép bảng đa nguồn, vẽ đồ thị khoa học chuẩn xuất bản bằng `ggplot2` và đóng gói báo cáo tái lập bằng `Quarto`.",
      en: "100% free online: teaches the complete reproducible data-science workflow—Tidy Data principles, relational joins, missing-data diagnostics, publication-grade `ggplot2` graphics, and literate reproducible manuscripts with `Quarto`.",
      zh: "全书合法免费在线开放：系统讲授整洁数据（Tidy Data）范式、多源数据合并、缺失值诊断、出版级 `ggplot2` 学术图表绘制以及 `Quarto` 可复现研究工作流。",
    },
    coreChapters: [
      {
        vi: "Chương 1–5: Trực quan hóa dữ liệu bằng ggplot2 và Quy chuẩn Dữ liệu Gọn gàng (Data Tidying with tidyr)",
        en: "Ch. 1–5: Data Visualization with ggplot2 and Tidy Data Principles",
        zh: "第 1–5 章：基于 ggplot2 的图层化科研绘图与整洁数据（Tidy Data）重塑规范",
      },
      {
        vi: "Chương 18 & 19: Xử lý Giá trị Thiếu (Missing Values) và Khớp nối Dữ liệu Đa Bảng (Joins)",
        en: "Ch. 18 & 19: Missing Value Mechanisms and Relational Multi-Table Joins",
        zh: "第 18 与第 19 章：缺失值模式排查与多表关系型面板数据连接（Joins）",
      },
      {
        vi: "Chương 28: Xuất bản Báo cáo Khoa học Tái lập (Reproducible Research) với Quarto",
        en: "Ch. 28: Reproducible Scientific Communication and Replication Reports with Quarto",
        zh: "第 28 章：使用 Quarto 一键生成代码与正文合一的可复现学术报告",
      },
    ],
    whenToCite: {
      vi: "Đọc trực tuyến miễn phí và trích dẫn khi xây dựng gói mã lệnh tái lập (Replication Package) bằng R / tidyverse / Quarto nộp kèm bản thảo Q1.",
      en: "Read free online and cite when building tidy R / Quarto replication pipelines and publication graphics.",
      zh: "可免费在线阅读，构建 R 语言与 Quarto 可复现代码包及绘制高质量论文图表时的权威参考。",
    },
    apaCitation:
      "Wickham, H., Cetinkaya-Rundel, M., & Grolemund, G. (2023). R for data science: Import, tidy, transform, visualize, and model data (2nd ed.). O'Reilly Media.",
    bibtex: `@book{wickham2023r4ds,
  title={R for Data Science: Import, Tidy, Transform, Visualize, and Model Data},
  author={Wickham, Hadley and Cetinkaya-Rundel, Mine and Grolemund, Garrett},
  edition={2nd},
  year={2023},
  publisher={O'Reilly Media},
  url={https://r4ds.hadley.nz/}
}`,
    dictionarySlugs: [
      "reproducible-research-workflow",
      "ordinary-least-squares-ols",
    ],
  },
  {
    id: "hanck-econometrics-r-2024",
    title: "Introduction to Econometrics with R",
    subtitleOrZhNote: {
      vi: "Giáo trình Mở (Open-Access) tương tác chạy trực tiếp mã R cho OLS, Dữ liệu Bảng, IV/2SLS & DID",
      en: "Interactive Open-Access econometrics textbook with runnable R code for OLS, Panel FE, 2SLS & Time Series",
      zh: "《R 语言计量经济学导论》——支持浏览器交互运行代码的免费开放计量教材（OLS、面板、2SLS）",
    },
    authors: "Christoph Hanck, Martin Arnold, Alexander Gerber, & Martin Schmelzer",
    year: 2024,
    edition: "Open Interactive Web Edition",
    publisher: "University of Duisburg-Essen",
    paradigm: "causal",
    level: "masters",
    isOpenAccess: true,
    origin: "international",
    pages: 480,
    licenseLabel: "Open Academic OER",
    relatedCourseCode: "CAUS01",
    relatedLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
    officialUrl: "https://www.econometrics-with-r.org/",
    summary: {
      vi: "Giáo trình mở của Đại học Duisburg-Essen (Đức) đồng hành cùng cấu trúc kinh tế lượng chuẩn Stock & Watson: từng định lý OLS, sai số chuẩn bền vững HC1/Clustered, hồi quy dữ liệu bảng hai chiều, biến công cụ 2SLS và thí nghiệm quasi-experiment đều có mã R thực thi và đồ thị mô phỏng trực quan.",
      en: "Developed at the University of Duisburg-Essen as an interactive companion to Stock & Watson's econometrics curriculum, pairing every theorem on robust SEs, panel fixed effects, 2SLS, and quasi-experiments with executable R scripts.",
      zh: "由德国杜伊斯堡-埃森大学开发的交互式开放教材，与 Stock & Watson 计量体系深度配套，为异方差/聚类标准误、双向固定效应、2SLS 工具变量与准实验提供完整可运行 R 代码。",
    },
    coreChapters: [
      {
        vi: "Chương 6–9: Hồi quy Bội, Độ chệch Bỏ sót Biến và Đánh giá Độ giá trị Nội tại / Ngoại tại của Mô hình",
        en: "Ch. 6–9: Multiple Regression, Omitted Variable Bias, and Assessing Internal/External Validity",
        zh: "第 6–9 章：多元回归、遗漏变量偏误实证演示与计量模型内外部效度评估",
      },
      {
        vi: "Chương 10 & 12: Hồi quy Dữ liệu Bảng (Entity & Time Fixed Effects) và Hồi quy Biến Công cụ (2SLS) trên R",
        en: "Ch. 10 & 12: Panel Data Fixed Effects and Instrumental Variables (2SLS) Regression in R",
        zh: "第 10 与第 12 章：双向固定效应面板回归与两阶段最小二乘法（2SLS）R 语言实现",
      },
    ],
    whenToCite: {
      vi: "Học miễn phí trực tuyến khi cần chuyển đổi nhanh công thức kinh tế lượng trên giấy sang mã lệnh R (`lmtest`, `sandwich`, `plm`, `AER`, `fixest`).",
      en: "Ideal free open-access reference when translating econometric specifications into clean R scripts (`sandwich`, `AER`, `plm`).",
      zh: "将纸面计量经济学方程快速转化为规范 R 语言实证脚本（`sandwich`、`AER`、`plm`）的最佳免费案头手册。",
    },
    apaCitation:
      "Hanck, C., Arnold, M., Gerber, A., & Schmelzer, M. (2024). Introduction to econometrics with R. University of Duisburg-Essen. https://www.econometrics-with-r.org/",
    bibtex: `@book{hanck2024econometrics,
  title={Introduction to Econometrics with R},
  author={Hanck, Christoph and Arnold, Martin and Gerber, Alexander and Schmelzer, Martin},
  year={2024},
  publisher={University of Duisburg-Essen},
  url={https://www.econometrics-with-r.org/}
}`,
    dictionarySlugs: [
      "ordinary-least-squares-ols",
      "two-stage-least-squares",
      "fixed-effects-estimator-within-estimator",
    ],
  },
  {
    id: "mcelreath-rethinking-2020",
    title: "Statistical Rethinking: A Bayesian Course with Examples in R and Stan",
    subtitleOrZhNote: {
      vi: "Tuyệt phẩm kết hợp Suy luận Bayes, Mô hình Đa cấp (Multilevel) và Sơ đồ Nhân quả DAG",
      en: "Masterpiece uniting Bayesian inference, causal DAGs, and multilevel hierarchical modeling in R/Stan",
      zh: "《统计反思（第 2 版）》——将贝叶斯推断、因果图 DAG 与多层线性模型融为一体的现代经典",
    },
    authors: "Richard McElreath",
    year: 2020,
    edition: "2nd ed.",
    publisher: "Chapman & Hall / CRC Press",
    paradigm: "quantitative",
    level: "phd",
    isOpenAccess: false,
    origin: "international",
    pages: 612,
    licenseLabel: "CRC Press + Free Lectures",
    relatedCourseCode: "XSTK01",
    relatedLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
    officialUrl: "https://xcelab.net/rm/",
    summary: {
      vi: "Phê phán thói quen chọn kiểm định thống kê như công thức nấu ăn máy móc; hướng dẫn nhà nghiên cứu vẽ mô hình sinh dữ liệu nhân quả (DAG) trước, sau đó ước lượng hậu nghiệm Bayes, mô hình đa cấp (Partial pooling), xử lý sai số đo lường và dữ liệu thiếu một cách nguyên lý.",
      en: "Replaces 'statistical ritual' flowcharts with generative causal modeling: build explicit DAGs first, then estimate Bayesian posteriors, multilevel partial-pooling hierarchies, measurement-error models, and missing-data structures in R and Stan.",
      zh: "彻底告别机械查表式“统计仪式”：倡导先用因果图 DAG 构建数据生成机制，再通过 R 与 Stan 估计贝叶斯后验分布、多水平部分池化模型、测量误差与缺失数据模型。",
    },
    coreChapters: [
      {
        vi: "Chương 5 & 6: Đa tương quan giả tạo, Mặt nạ che khuất (Masked Relationships), Collider Bias và Post-treatment Bias",
        en: "Ch. 5 & 6: The Many Variables & The Haunted DAG (Spurious Waffles, Masked Effects & Collider Bias)",
        zh: "第 5 与第 6 章：多元回归中的虚假关联、遮蔽效应、对撞偏误与处理后偏误剖析",
      },
      {
        vi: "Chương 13 & 14: Mô hình Đa cấp (Multilevel Models — Mặc định nên dùng cho dữ liệu phân cấp!) và Hiệp phương sai Hiệu ứng Ngẫu nhiên",
        en: "Ch. 13 & 14: Models With Memory (Multilevel Partial Pooling) and Adventures in Covariance",
        zh: "第 13 与第 14 章：具有记忆的模型（多水平部分池化收缩估计）与随机斜率协方差结构",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn khi ứng dụng Suy luận Bayes (Credible Intervals, MCMC/Stan), Mô hình Đa cấp (HLM/Multilevel) hoặc phân tích sai số đo lường / dữ liệu thiếu theo sơ đồ DAG.",
      en: "Cite when deploying Bayesian MCMC estimation, hierarchical partial-pooling models, or DAG-informed covariate selection.",
      zh: "适用于采用贝叶斯 MCMC 推断、多水平分层模型（HLM）以及基于 DAG 指导控制变量选择的进阶研究。",
    },
    apaCitation:
      "McElreath, R. (2020). Statistical rethinking: A Bayesian course with examples in R and Stan (2nd ed.). Chapman and Hall/CRC.",
    bibtex: `@book{mcelreath2020statistical,
  title={Statistical Rethinking: A Bayesian Course with Examples in R and Stan},
  author={McElreath, Richard},
  edition={2nd},
  year={2020},
  publisher={Chapman and Hall/CRC}
}`,
    dictionarySlugs: [
      "bayesian-inference-paradigm",
      "bayesian-credible-interval",
      "directed-acyclic-graphs-dags",
    ],
  },
  {
    id: "ragin-fsqca-2008",
    title: "Redesigning Social Inquiry: Fuzzy Sets and Beyond",
    subtitleOrZhNote: {
      vi: "Tác phẩm gốc đặt nền móng cho Phân tích Định tính So sánh Tập mờ (fsQCA) & Bất đối xứng Nhân quả",
      en: "The foundational monograph on Fuzzy-Set Qualitative Comparative Analysis (fsQCA) & configurational causality",
      zh: "《重新设计社会研究：模糊集及其超越》——模糊集定性比较分析（fsQCA）与组态理论奠基原著",
    },
    authors: "Charles C. Ragin",
    year: 2008,
    edition: "1st ed.",
    publisher: "University of Chicago Press",
    paradigm: "qualitative",
    level: "phd",
    isOpenAccess: false,
    origin: "international",
    pages: 240,
    licenseLabel: "University Press",
    relatedCourseCode: "QUAL01",
    relatedLabHref: "/phuong-phap-nghien-cuu/so-sanh",
    officialUrl: "https://press.uchicago.edu/ucp/books/book/chicago/R/bo5973952.html",
    summary: {
      vi: "Mở ra hướng tiếp cận Tổ hợp cấu hình (Configurational Approach) vượt qua tư duy 'hiệu ứng ròng tuyến tính' của hồi quy: giải thích cách hiệu chuẩn tập mờ (Calibration 0.0–1.0), kiểm định Điều kiện Cần (Necessity ≥ 0.90), Bảng Chân lý (Truth Table), Độ nhất quán (Consistency ≥ 0.80), Độ bao phủ (Coverage) và Tính bất đối xứng nhân quả (Equifinality & Causal Asymmetry).",
      en: "Pioneers configurational set-theoretic analysis beyond net-effects regression: detailing fuzzy-set calibration, necessary-condition testing (>= 0.90), truth-table minimization, consistency (>= 0.80) and coverage benchmarks, equifinality, and causal asymmetry.",
      zh: "开创了超越传统回归“净效应思维”的集合论组态视角：详述模糊集锚点校准（0–1）、必要条件检验（>= 0.90）、真值表化简、一致性（>= 0.80）与覆盖度指标，以及殊途同归与因果非对称性。",
    },
    coreChapters: [
      {
        vi: "Chương 3 & 4: Độ nhất quán (Set-Theoretic Consistency), Độ bao phủ (Coverage) và Nghệ thuật Hiệu chuẩn Tập mờ (Calibration)",
        en: "Ch. 3 & 4: Set-Theoretic Consistency, Coverage, and Direct/Indirect Fuzzy-Set Calibration",
        zh: "第 3 与第 4 章：集合论一致性与覆盖度公式，以及理论驱动的模糊集三锚点校准法",
      },
      {
        vi: "Chương 7–9: Phân tích Bảng Chân lý (Truth Table), Phản thực tế (Counterfactuals) và Giải pháp Trung gian / Tiết kiệm",
        en: "Ch. 7–9: Truth Tables, Easy/Difficult Counterfactuals, and Complex, Parsimonious & Intermediate Solutions",
        zh: "第 7–9 章：真值表构建、反事实分析以及复杂解、简约解与中间解的核心/边缘条件区分",
      },
    ],
    whenToCite: {
      vi: "Trích dẫn bắt buộc cho mọi bài báo Q1 sử dụng fsQCA độc lập hoặc kết hợp lai PLS-SEM + fsQCA trong Quản trị chiến lược, Khởi nghiệp, Marketing và Du lịch.",
      en: "Mandatory citation for standalone fsQCA studies or hybrid PLS-SEM + fsQCA manuscripts in management and marketing.",
      zh: "所有采用 fsQCA 组态分析或“PLS-SEM + fsQCA”混合方法冲击经管与营销 Q1 期刊的必引原著。",
    },
    apaCitation:
      "Ragin, C. C. (2008). Redesigning social inquiry: Fuzzy sets and beyond. University of Chicago Press.",
    bibtex: `@book{ragin2008redesigning,
  title={Redesigning Social Inquiry: Fuzzy Sets and Beyond},
  author={Ragin, Charles C},
  year={2008},
  publisher={University of Chicago Press}
}`,
    dictionarySlugs: [
      "consistency-benchmark-in-fsqca",
      "coverage-benchmark-in-fsqca-raw-unique",
      "causal-asymmetry-in-qca",
    ],
  },
  {
    id: "openstax-business-stats-2023",
    title: "Introductory Business Statistics (2e)",
    subtitleOrZhNote: {
      vi: "Giáo trình Mở (CC-BY 4.0) của Đại học Rice về Xác suất, Khoảng tin cậy, Kiểm định Giả thuyết & ANOVA",
      en: "Peer-reviewed OpenStax textbook (CC-BY 4.0, Rice University) on probability, CIs, hypothesis tests & regression",
      zh: "《商业统计学导论（第 2 版）》——莱斯大学 OpenStax 免费开放教材（CC-BY 4.0），夯实假设检验与方差分析",
    },
    authors: "Alexander Holmes, Barbara Illowsky, & Susan Dean",
    year: 2023,
    edition: "2nd ed. (OpenStax CC-BY 4.0)",
    publisher: "OpenStax, Rice University",
    paradigm: "quantitative",
    level: "undergrad",
    isOpenAccess: true,
    origin: "international",
    pages: 730,
    licenseLabel: "CC BY 4.0",
    relatedCourseCode: "STAT01",
    relatedLabHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    officialUrl: "https://openstax.org/details/books/introductory-business-statistics-2e",
    summary: {
      vi: "Giáo trình đại học mở được bình duyệt của Đại học Rice (tải PDF hoàn toàn miễn phí theo giấy phép CC-BY 4.0): trình bày trực quan từ thống kê mô tả, định lý giới hạn trung tâm (CLT), khoảng tin cậy, kiểm định giả thuyết 1 mẫu & 2 mẫu, Chi-square, ANOVA đến hồi quy tuyến tính kèm hàng trăm bài tập kinh doanh thực tế.",
      en: "Peer-reviewed open textbook from Rice University (free PDF & web access under CC-BY 4.0) covering descriptive statistics, Central Limit Theorem, confidence intervals, one- and two-sample hypothesis testing, Chi-square, ANOVA, and linear regression.",
      zh: "美国莱斯大学 OpenStax 同行评审开放教材（CC-BY 4.0 协议，免费在线阅读与下载 PDF），涵盖中心极限定理、置信区间、假设检验、卡方、方差分析与线性回归。",
    },
    coreChapters: [
      {
        vi: "Chương 7 & 8: Định lý Giới hạn Trung tâm (CLT) và Bản chất Xác suất của Khoảng Tin cậy 95%",
        en: "Ch. 7 & 8: The Central Limit Theorem and Correct Probabilistic Interpretation of Confidence Intervals",
        zh: "第 7 与第 8 章：中心极限定理（CLT）与 95% 置信区间的准确频率学派含义",
      },
      {
        vi: "Chương 9–12: Kiểm định Giả thuyết (Sai lầm Loại I α, Loại II β, p-value), Chi-square và Phân tích Phương sai ANOVA",
        en: "Ch. 9–12: Hypothesis Testing (Type I/II Errors, p-Values), Chi-Square Tests, and One-Way F-Test ANOVA",
        zh: "第 9–12 章：假设检验（一类/二类错误与 p 值）、卡方独立性检验与单因素方差分析（ANOVA）",
      },
    ],
    whenToCite: {
      vi: "Tải PDF miễn phí làm sách giáo khoa tự học song hành cùng khóa học LMS `#STAT01` (Thống kê Kinh doanh) và `#XSTK01` (Xác suất Thống kê).",
      en: "Download free PDF as the companion open textbook for LMS courses `#STAT01` (Business Statistics) and `#XSTK01`.",
      zh: "免费下载 PDF 全文，作为本院 LMS 公开课 `#STAT01`（商业统计）与 `#XSTK01`（概率统计）的官方配套开放教材。",
    },
    apaCitation:
      "Holmes, A., Illowsky, B., & Dean, S. (2023). Introductory business statistics (2nd ed.). OpenStax, Rice University. https://openstax.org/details/books/introductory-business-statistics-2e",
    bibtex: `@book{holmes2023openstax,
  title={Introductory Business Statistics},
  author={Holmes, Alexander and Illowsky, Barbara and Dean, Susan},
  edition={2nd},
  year={2023},
  publisher={OpenStax, Rice University},
  url={https://openstax.org/details/books/introductory-business-statistics-2e}
}`,
    dictionarySlugs: [
      "central-limit-theorem-clt",
      "confidence-interval",
      "p-value",
    ],
  },
];

export const OPEN_BOOK_REPOSITORIES: OpenBookRepository[] = [
  {
    id: "oer-openstax",
    name: "OpenStax (Rice University)",
    url: "https://openstax.org/",
    license: "CC BY 4.0",
    category: "textbooks",
    categoryLabel: {
      vi: "Giáo trình Đại học Mở",
      en: "Open Textbooks",
      zh: "高校开放教材",
    },
    description: {
      vi: "Thư viện giáo trình đại học có bình duyệt miễn phí PDF/Web hàng đầu thế giới của Đại học Rice (Thống kê, Kinh tế học, Khoa học dữ liệu).",
      en: "World-leading library of free, peer-reviewed CC-BY university textbooks from Rice University covering Statistics, Economics, and Data Science.",
      zh: "美国莱斯大学主办的全球顶尖同行评审开放教材库（CC BY 4.0），免费提供统计学、经济学与数据科学完整 PDF 教材。",
    },
  },
  {
    id: "oer-libretexts-stats",
    name: "LibreTexts Statistics & Methodology",
    url: "https://stats.libretexts.org/",
    license: "CC BY / Open",
    category: "textbooks",
    categoryLabel: {
      vi: "Thống kê & Toán Mở",
      en: "Statistics OER",
      zh: "统计与计量开放库",
    },
    description: {
      vi: "Liên minh hàng trăm giáo trình mở về Xác suất, Thống kê ứng dụng, R, Python, Kinh tế lượng và Tâm trắc học.",
      en: "Living open-access library of hundreds of university statistics, probability, R/Python, and psychometrics textbooks.",
      zh: "汇集数百部概率论、应用统计、R/Python 数据分析与心理测量学高校开放教材的在线知识库。",
    },
  },
  {
    id: "oer-umn-opentextbooks",
    name: "Open Textbook Library (University of Minnesota)",
    url: "https://open.umn.edu/opentextbooks",
    license: "CC Licenses",
    category: "textbooks",
    categoryLabel: {
      vi: "Giáo trình Có Bình duyệt",
      en: "Faculty-Reviewed OER",
      zh: "教师评议开放教材",
    },
    description: {
      vi: "Danh mục hơn 1.400 sách giáo trình mở quốc tế có nhận xét thẩm định trực tiếp từ các giảng viên đại học.",
      en: "Curated catalog of 1,400+ openly licensed academic textbooks featuring transparent peer reviews by university faculty.",
      zh: "明尼苏达大学维护的 1,400+ 部国际开放教材目录，附带高校一线教授的实名同行评议报告。",
    },
  },
  {
    id: "oer-doab",
    name: "DOAB — Directory of Open Access Books",
    url: "https://www.doabooks.org/",
    license: "Open Access",
    category: "monographs",
    categoryLabel: {
      vi: "Sách Chuyên khảo Bình duyệt",
      en: "Peer-Reviewed Monographs",
      zh: "开放获取学术专著",
    },
    description: {
      vi: "Cơ sở dữ liệu chỉ mục hơn 80.000 sách chuyên khảo học thuật có bình duyệt (Peer-reviewed Academic Books) từ hàng trăm nhà xuất bản đại học.",
      en: "Global discovery index of 80,000+ peer-reviewed open-access academic monographs from university and scholarly presses.",
      zh: "收录全球数百家大学出版社逾 80,000 部同行评审开放获取学术专著（Monographs）的权威检索库。",
    },
  },
  {
    id: "oer-oapen",
    name: "OAPEN Online Library of Academic Books",
    url: "https://library.oapen.org/",
    license: "Open Access",
    category: "monographs",
    categoryLabel: {
      vi: "Chuyên khảo KHXH & Nhân văn",
      en: "SSH Open Monographs",
      zh: "社科人文开放专著",
    },
    description: {
      vi: "Kho lưu trữ toàn văn miễn phí hàng chục nghìn sách chuyên khảo Khoa học Xã hội, Kinh tế, Quản trị và Chính sách công châu Âu & quốc tế.",
      en: "Quality-controlled full-text repository of open-access monographs across Social Sciences, Economics, Management, and Policy.",
      zh: "聚焦社会科学、经济学、管理学与公共政策的欧洲及国际高质量开放获取专著全文智库。",
    },
  },
  {
    id: "oer-mit-ocw",
    name: "MIT OpenCourseWare (OCW Textbooks & Notes)",
    url: "https://ocw.mit.edu/",
    license: "CC BY-NC-SA 4.0",
    category: "courseware",
    categoryLabel: {
      vi: "Bài giảng & Đề cương MIT",
      en: "MIT Courseware",
      zh: "MIT 开放课程讲义",
    },
    description: {
      vi: "Tài liệu bài giảng, tập bài tập kinh tế lượng (14.32, 14.387), thống kê và danh mục đọc bắt buộc từ hơn 2.500 môn học của MIT.",
      en: "Full lecture notes, econometrics problem sets, reading lists, and exams from 2,500+ Massachusetts Institute of Technology courses.",
      zh: "麻省理工学院逾 2,500 门课程的完整讲义、计量经济学习题集与博士必读书单（CC BY-NC-SA 4.0）。",
    },
  },
  {
    id: "oer-nap",
    name: "National Academies Press (Free PDF Reports)",
    url: "https://nap.nationalacademies.org/",
    license: "Free PDF Download",
    category: "monographs",
    categoryLabel: {
      vi: "Báo cáo Hàn lâm Hoa Kỳ",
      en: "Consensus Science Reports",
      zh: "美国国家科学院报告",
    },
    description: {
      vi: "Hơn 10.000 ấn phẩm và báo cáo đồng thuận khoa học (về Tái lập khoa học, Khảo sát, Thống kê, AI & Đạo đức) cho tải PDF miễn phí.",
      en: "10,000+ authoritative consensus reports from the U.S. National Academies on reproducibility, survey methodology, AI, and science policy (free PDFs).",
      zh: "美国国家科学院出版社超 10,000 部关于科研可复现性、统计调查方法、AI 与科学伦理的权威报告（免费下载 PDF）。",
    },
  },
  {
    id: "oer-pressbooks",
    name: "Pressbooks Open Publishing Directory",
    url: "https://pressbooks.directory/",
    license: "CC Licenses",
    category: "textbooks",
    categoryLabel: {
      vi: "Sách Đại học Xuất bản Mở",
      en: "University Pressbooks",
      zh: "高校开源电子教材",
    },
    description: {
      vi: "Tìm kiếm xuyên qua hàng nghìn sách giáo khoa và cẩm nang phương pháp nghiên cứu mở từ hơn 180 mạng xuất bản đại học.",
      en: "Federated index of thousands of open textbooks and research methodology handbooks published across 180+ university networks.",
      zh: "跨 180 余所高校出版网络检索数千部开放电子教材与研究方法实践手册。",
    },
  },
  {
    id: "oer-cochrane",
    name: "Cochrane Handbook & Training Portal",
    url: "https://training.cochrane.org/handbook/current",
    license: "Free Online Access",
    category: "monographs",
    categoryLabel: {
      vi: "Chuẩn Tổng quan Hệ thống",
      en: "Systematic Review Gold Standard",
      zh: "系统综述与元分析手册",
    },
    description: {
      vi: "Cổng đọc trực tuyến miễn phí Cẩm nang Tổng quan Hệ thống & Meta-Analysis của Cochrane cùng bộ tài liệu kiểm định Risk of Bias.",
      en: "Official free portal for the Cochrane Handbook for Systematic Reviews of Interventions and Risk-of-Bias appraisal guides.",
      zh: "Cochrane 官方免费在线手册库，提供全球最权威的系统综述、偏倚风险评估与定量元分析完整规范。",
    },
  },
  {
    id: "oer-merlot",
    name: "MERLOT Peer-Reviewed Learning Repository",
    url: "https://www.merlot.org/",
    license: "CC / Open Educational",
    category: "courseware",
    categoryLabel: {
      vi: "Kho Học liệu Bình duyệt",
      en: "Peer-Reviewed OER",
      zh: "同行评审教学资源",
    },
    description: {
      vi: "Hệ thống học liệu mở, mô phỏng thống kê và bài tập nghiên cứu do Hệ thống Đại học Bang California (CSU) quản trị và bình duyệt.",
      en: "California State University curated collection of peer-reviewed open textbooks, statistical applets, and research assignments.",
      zh: "由加州州立大学系统维护并同行评议的开放教材、统计交互演示与科研实训案例库。",
    },
  },
  {
    id: "oer-osf",
    name: "OSF Preprints, Protocols & Open Science Library",
    url: "https://osf.io/",
    license: "CC0 / CC BY 4.0",
    category: "library",
    categoryLabel: {
      vi: "Kho Tiền ấn bản & Dữ liệu Mở",
      en: "Open Science & Preprints",
      zh: "OSF 开放科学与预印本库",
    },
    description: {
      vi: "Hạ tầng Khoa học Mở lưu trữ bản thảo chuyên khảo, giao thức tiền đăng ký, bộ dữ liệu và mã lệnh tái lập R/Stata/Python.",
      en: "Center for Open Science infrastructure hosting open method preprints, preregistered protocols, datasets, and R/Stata/Python replication packages.",
      zh: "开放科学中心（COS）核心基础设施，托管前沿方法论预印本、预注册方案及完整可复现数据集与代码包。",
    },
  },
  {
    id: "oer-thuvientphcm",
    name: "HCMC General Sciences Library Catalog",
    url: "https://phucvu.thuvientphcm.gov.vn/",
    license: "Public Library OPAC",
    category: "library",
    categoryLabel: {
      vi: "Mục lục Thư viện KHTH TP.HCM",
      en: "Public Academic Library OPAC",
      zh: "公共学术图书馆馆藏目录",
    },
    description: {
      vi: "Cổng tra cứu mục lục sách in, sách chuyên khảo và luận án học thuật tại Thư viện Khoa học Tổng hợp TP. Hồ Chí Minh (tích hợp theo chuẩn VNEconomics).",
      en: "Online public-access catalog (OPAC) of print methodology monographs, Vietnamese academic handbooks, and dissertations at HCMC General Sciences Library.",
      zh: "胡志明市综合科学图书馆在线馆藏检索系统（OPAC，源自 VNEconomics 馆藏对接），便于查阅纸质专著与馆际借阅信息。",
    },
  },
];

const PARADIGM_DEFAULT_COURSE: Record<AcademyParadigm, string> = {
  foundations: "FNDN01",
  quantitative: "Q1SEM1",
  causal: "CAUS01",
  qualitative: "QUAL01",
  synthesis: "SLRP01",
  publishing: "PUBQ01",
};

const PARADIGM_DEFAULT_LAB: Record<AcademyParadigm, string> = {
  foundations: "/mo-phong",
  quantitative: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
  causal: "/phuong-phap-nghien-cuu/so-do-dag",
  qualitative: "/phuong-phap-nghien-cuu/gioia-grounded-theory",
  synthesis: "/research-lab",
  publishing: "/hoc-vien/giai-phau-q1",
};

export function getBookDisplayTitle(
  book: AcademyBook,
  lang: SupportedLanguage,
): string {
  if (book.titleLocalized) {
    return pickAcademyTri(lang, book.titleLocalized);
  }
  return book.title;
}

export function getBookDisplayAuthors(
  book: AcademyBook,
  lang: SupportedLanguage,
): string {
  if (book.authorsLocalized) {
    return pickAcademyTri(lang, book.authorsLocalized);
  }
  return book.authors;
}

export function getBookDisplayPublisher(
  book: AcademyBook,
  lang: SupportedLanguage,
): string {
  if (book.publisherLocalized) {
    return pickAcademyTri(lang, book.publisherLocalized);
  }
  return book.publisher;
}

export function getBookRelatedCourseCode(book: AcademyBook): string {
  return book.relatedCourseCode || PARADIGM_DEFAULT_COURSE[book.paradigm];
}

export function getBookRelatedLabHref(book: AcademyBook): string {
  return book.relatedLabHref || PARADIGM_DEFAULT_LAB[book.paradigm];
}

export function getAcademyBookBySlug(slug: string): AcademyBook | undefined {
  const clean = (slug || "").trim().toLowerCase();
  return ACADEMY_BOOKS.find((b) => b.id.toLowerCase() === clean);
}
