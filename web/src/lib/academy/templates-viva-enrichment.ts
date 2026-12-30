import {
  ACADEMY_TEMPLATES,
  VIVA_DEFENSE_QA,
  type AcademyTemplateDoc,
} from "./academy-articles-anatomy-templates.ts";

export type VivaDefenseQa = (typeof VIVA_DEFENSE_QA)[number];

export const EXTRA_ACADEMY_TEMPLATES: AcademyTemplateDoc[] = [
  {
    id: "tpl-06-osf-preregistration",
    filename: "osf-preregistration-pap.md",
    categoryBadge: {
      vi: "Open Science · Tiền đăng ký",
      en: "Open Science · Preregistration",
      zh: "开放科学 · 预注册方案",
    },
    title: {
      vi: "Mẫu Tiền đăng ký Nghiên cứu & Kế hoạch Phân tích (OSF / AsPredicted PAP)",
      en: "OSF / AsPredicted Preregistration & Pre-Analysis Plan (PAP)",
      zh: "OSF / AsPredicted 研究预注册与预分析计划（PAP）模板",
    },
    description: {
      vi: "Khóa giả thuyết, biến số, cỡ mẫu Power Analysis, tiêu chí loại mẫu và mô hình ước lượng chính trước khi thu thập dữ liệu để chống cáo buộc p-hacking & HARKing.",
      en: "Lock hypotheses, variables, a-priori sample size, exclusion rules, and primary estimators before data collection to prevent p-hacking and HARKing.",
      zh: "在数据采集前锁定研究假设、变量定义、事前样本量、剔除标准与主模型估计量，彻底杜绝 p-hacking 与 HARKing 质疑。",
    },
    markdownContent: {
      vi: `# KẾ HOẠCH TIỀN ĐĂNG KÝ NGHIÊN CỨU (PREREGISTRATION / PAP)
- **Tên đề tài:** {{TITLE}}
- **Nhóm tác giả:** {{AUTHOR}}
- **Tạp chí / Hội đồng mục tiêu:** {{TARGET}}
- **Thiết kế & Cỡ mẫu dự kiến:** {{METHOD}}

## 1. Câu hỏi Nghiên cứu & Giả thuyết Chính (Confirmatory)
- **H1 (Hiệu ứng chính):** ...
- **H2 (Cơ chế trung gian):** ...
- **H3 (Điều kiện biên điều tiết):** ...

## 2. Biến Phụ thuộc (DV) & Đo lường
- Nêu chính xác thang đo gốc (tác giả, năm), số biến quan sát, cách tính điểm tổng hợp.

## 3. Biến Độc lập (IV), Thao túng & Phân nhóm Ngẫu nhiên
- Mô tả chính xác các điều kiện can thiệp / nhóm đối chứng và quy trình ngẫu nhiên hóa.

## 4. Tính Cỡ mẫu Tiền định (A-Priori Power Analysis)
- Cỡ hiệu ứng kỳ vọng (d hoặc f²): ... | Alpha = 0.05 | Power = 0.80 (hoặc 0.90)
- Cỡ mẫu phân tích tối thiểu: N = ... (cộng thêm 15% dự phòng rơi rụng).

## 5. Tiêu chí Loại mẫu Tiền đăng ký (Exclusion Rules)
- Chỉ loại phiếu trượt Attention Check tiền thao túng, thời gian < 1/3 trung vị, hoặc trùng IP.
- Cam kết: KHÔNG loại người trượt Manipulation Check khỏi phân tích ITT chính.

## 6. Mô hình Ước lượng Chính & Phân tích Khám phá
- Mô hình chính: ... (kèm biến kiểm soát cụ thể và cấp độ cluster SE).
- Phân tích phụ / Robustness checks: ...`,
      en: `# STUDY PREREGISTRATION & PRE-ANALYSIS PLAN (OSF / ASPREDICTED)
- **Study Title:** {{TITLE}}
- **Authors:** {{AUTHOR}}
- **Target Outlet / Committee:** {{TARGET}}
- **Design & Planned Sample:** {{METHOD}}

## 1. Confirmatory Hypotheses
- **H1 (Main Effect):** ...
- **H2 (Mediating Mechanism):** ...
- **H3 (Moderating Boundary):** ...

## 2. Primary Dependent Variable(s)
- Exact validated scale (citation), item count, and composite scoring rule.

## 3. Conditions, Randomization & Independent Variables
- Exact arm labels, randomization seed/block structure, and blinding protocol.

## 4. A-Priori Sample Size Justification
- Target effect size (Cohen's d or f2): ... | Alpha = 0.05 | Power >= 0.80
- Analytic target N = ... (+15% attrition buffer).

## 5. Preregistered Exclusion Criteria
- Exclude only pre-treatment attention-check failures, speeders (< 1/3 median duration), or duplicate IDs.
- Commitment: Retain all randomized units in primary ITT analysis (never drop post-treatment manipulation failures).

## 6. Primary Statistical Model & Exploratory Analyses
- Primary estimator, covariates, and standard-error clustering level: ...
- Planned robustness / sensitivity checks: ...`,
      zh: `# 研究预注册与预分析计划（OSF / AsPredicted PAP）
- **研究题目：** {{TITLE}}
- **作者团队：** {{AUTHOR}}
- **目标期刊 / 答辩委员会：** {{TARGET}}
- **设计与计划样本：** {{METHOD}}

## 1. 验证性核心假设
- **H1（主效应）：** ...
- **H2（中介机制）：** ...
- **H3（调节边界）：** ...

## 2. 核心因变量（DV）与测量
- 写明权威量表出处、题项数量与合成计分规则。

## 3. 自变量、实验分组与随机化流程
- 明确实验组与对照组设定、随机种子及盲法控制。

## 4. 事前样本量功效论证（Power Analysis）
- 目标效应量（d 或 f²）：... | α = 0.05 | Power ≥ 0.80
- 最小有效样本量 N = ...（预留 15% 流失缓冲）。

## 5. 预注册样本剔除规则
- 仅剔除干预前注意力检验失败、极速作答（低于中位时长 1/3）或重复提交样本。
- 承诺：主分析严格坚持意向性分析（ITT），绝不事后剔除操纵检验未通过者。

## 6. 主估计模型与稳健性检验
- 主回归/SEM 估计量、控制变量与聚类标准误层级：...`,
    },
    dictionarySlugs: ["preregistration", "preregistered-analysis-plan-pap"],
  },
  {
    id: "tpl-07-irb-consent-privacy",
    filename: "irb-informed-consent-privacy.md",
    categoryBadge: {
      vi: "Đạo đức · Hồ sơ IRB",
      en: "Ethics · IRB Consent",
      zh: "科研伦理 · IRB 知情同意",
    },
    title: {
      vi: "Phiếu Đồng thuận Tham gia Nghiên cứu (IRB Informed Consent) & Cam kết Bảo mật Dữ liệu AI",
      en: "IRB Informed Consent Form & AI Data-Privacy Governance Clause",
      zh: "IRB 受试者知情同意书与 AI 数据隐私合规声明模板",
    },
    description: {
      vi: "Biểu mẫu chuẩn đạo đức nghiên cứu cho khảo sát và phỏng vấn sâu, tích hợp điều khoản bảo mật dữ liệu ẩn danh trước khi xử lý bằng công cụ hỗ trợ AI.",
      en: "Ethics-ready informed consent template for surveys and interviews, including explicit de-identification and AI-privacy safeguards.",
      zh: "适用于问卷调查与深度访谈的标准伦理知情同意书，内置数据去标识化与 AI 处理隐私保护条款。",
    },
    markdownContent: {
      vi: `# PHIẾU THÔNG TIN & ĐỒNG THUẬN THAM GIA NGHIÊN CỨU (IRB)
- **Tên đề tài:** {{TITLE}}
- **Chủ nhiệm đề tài / Tác giả:** {{AUTHOR}}
- **Đơn vị quản lý / Hội đồng:** {{TARGET}}
- **Hình thức thu thập:** {{METHOD}}

## 1. Mục đích Nghiên cứu
Mời Anh/Chị tham gia nghiên cứu học thuật nhằm tìm hiểu ... Thời gian dự kiến: 10–15 phút.

## 2. Quyền Tự nguyện & Quyền Rút lui
Việc tham gia là hoàn toàn tự nguyện. Anh/Chị có quyền bỏ qua bất kỳ câu hỏi nào hoặc dừng tham gia tại bất kỳ thời điểm nào mà không chịu bất kỳ ảnh hưởng hay bất lợi nào.

## 3. Bảo mật Danh tính & Chính sách Xử lý Dữ liệu (Gồm Công cụ Hỗ trợ AI)
- Mọi thông tin định danh cá nhân (họ tên, tổ chức, email) được tách riêng và mã hóa giả danh (\`[P01]\`, \`[ORG_A]\`).
- Dữ liệu chỉ phục vụ mục đích tổng hợp thống kê và công bố khoa học; không chia sẻ dữ liệu định danh cho bên thứ ba hoặc các nền tảng AI công cộng lưu dữ liệu huấn luyện.

## 4. Xác nhận Đồng thuận
- [ ] Tôi đã đọc kỹ thông tin trên, hiểu rõ quyền của mình và tự nguyện đồng ý tham gia nghiên cứu này.`,
      en: `# PARTICIPANT INFORMATION & INFORMED CONSENT FORM (IRB)
- **Study Title:** {{TITLE}}
- **Principal Investigator:** {{AUTHOR}}
- **Institution / Review Board:** {{TARGET}}
- **Data Collection Method:** {{METHOD}}

## 1. Purpose & Duration
You are invited to participate in an academic research study investigating ... Estimated time: 10–15 minutes.

## 2. Voluntary Participation & Right to Withdraw
Participation is strictly voluntary. You may skip any question or withdraw at any time without penalty or loss of benefits.

## 3. Confidentiality & AI Data-Governance Safeguards
- All direct and indirect identifiers are removed and replaced with pseudonym codes (\`[P01]\`, \`[ORG_A]\`).
- Anonymized data are used exclusively for scholarly analysis. No identifiable raw data will ever be uploaded to public AI services that retain inputs for model training.

## 4. Consent Confirmation
- [ ] I have read and understood the above information and voluntarily consent to participate.`,
      zh: `# 研究知情同意书（IRB 伦理规范模板）
- **研究课题：** {{TITLE}}
- **项目负责人：** {{AUTHOR}}
- **伦理审查机构：** {{TARGET}}
- **数据采集方式：** {{METHOD}}

## 1. 研究目的与预计耗时
诚邀您参与本项学术研究，旨在探讨……预计耗时 10–15 分钟。

## 2. 自愿参与与随时退出权
您的参与完全自愿，您有权跳过任何不愿回答的问题，或在任何阶段无条件退出而不会承担任何不利后果。

## 3. 隐私保密与 AI 数据治理承诺
- 所有直接与间接个人标识符均将被彻底剥离并替换为匿名编号（\`[P01]\`、\`[ORG_A]\`）。
- 匿名数据仅用于学术统计分析，绝不将任何可识别原始数据上传至留存训练数据的公共 AI 平台。

## 4. 知情同意确认
- [ ] 我已阅读并充分理解上述说明，自愿同意参与本研究。`,
    },
    dictionarySlugs: [
      "institutional-review-board-ethical-approval",
      "ai-governance-research",
    ],
  },
  {
    id: "tpl-08-credit-ai-disclosure",
    filename: "credit-and-ai-disclosure.md",
    categoryBadge: {
      vi: "Nộp bài Q1 · CRediT & AI",
      en: "Q1 Submission · CRediT & AI",
      zh: "Q1 投稿 · CRediT 与 AI 披露",
    },
    title: {
      vi: "Bộ Tuyên bố Đóng góp Tác giả (CRediT Matrix) + Khai báo AI (Elsevier / Nature / APA 7th)",
      en: "CRediT Author Contribution Statement + Multi-Publisher AI Disclosure Bundle",
      zh: "CRediT 作者贡献声明与六大出版商通用 AI 披露组合模板",
    },
    description: {
      vi: "Bộ tuyên bố hành chính bắt buộc khi nộp bản thảo lên hệ thống Editorial Manager / ScholarOne: phân vai CRediT 14 mục, COI, Data Availability và AI Disclosure.",
      en: "Submission-ready back-matter bundle for Editorial Manager / ScholarOne: 14-role CRediT statement, COI, Data Availability, and COPE-compliant AI Disclosure.",
      zh: "投稿系统必备文末声明组合包：涵盖 14 项 CRediT 贡献分工、利益冲突声明、数据可获取性及 COPE 合规 AI 披露。",
    },
    markdownContent: {
      vi: `# BỘ TUYÊN BỐ HÀNH CHÍNH NỘP BÀI QUỐC TẾ (BACK-MATTER BUNDLE)
- **Bản thảo:** {{TITLE}}
- **Tác giả:** {{AUTHOR}}
- **Tạp chí mục tiêu:** {{TARGET}}

## 1. CRediT Author Statement
- **Author 1 ({{AUTHOR}}):** Conceptualization, Methodology, Formal analysis, Writing – original draft, Project administration.
- **Author 2:** Validation, Data curation, Writing – review & editing, Supervision.

## 2. Declaration of Generative AI and AI-Assisted Technologies
During the preparation of this work, the authors used [Tool Name, Version, Month/Year] solely to improve English readability and verify analysis syntax ({{METHOD}}). All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors, who take full responsibility for the content of the published article.

## 3. Data & Code Availability Statement
Anonymized replication datasets, variable codebooks, and reproducible analysis scripts are openly archived at OSF: https://osf.io/[your-id].

## 4. Declaration of Competing Interests
The authors declare that they have no known competing financial interests or personal relationships that could have appeared to influence the work reported in this paper.`,
      en: `# Q1 MANUSCRIPT SUBMISSION BACK-MATTER STATEMENTS
- **Manuscript:** {{TITLE}}
- **Authors:** {{AUTHOR}}
- **Target Journal:** {{TARGET}}

## 1. CRediT Author Statement
- **Author 1 ({{AUTHOR}}):** Conceptualization, Methodology, Formal analysis, Writing – original draft, Project administration.
- **Author 2:** Validation, Data curation, Writing – review & editing, Supervision.

## 2. Declaration of Generative AI and AI-Assisted Technologies
During the preparation of this work, the authors used [Tool Name, Version, Month/Year] solely to improve English readability and verify analysis syntax ({{METHOD}}). All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors, who take full responsibility for the published work.

## 3. Data & Code Availability Statement
Anonymized replication data, codebooks, and reproducible scripts are openly archived at OSF: https://osf.io/[your-id].

## 4. Declaration of Competing Interests
The authors declare no competing financial interests or personal relationships that could have influenced this work.`,
      zh: `# Q1 国际期刊投稿文末必备合规声明包
- **论文题目：** {{TITLE}}
- **作者团队：** {{AUTHOR}}
- **目标期刊：** {{TARGET}}

## 1. CRediT 作者贡献声明
- **第一作者（{{AUTHOR}}）：** 概念提出、方法设计、正式分析、初稿撰写与项目管理。
- **合作作者：** 结果验证、数据整理、审阅修改与学术指导。

## 2. 生成式 AI 使用披露声明（COPE / Elsevier / APA 合规版）
During the preparation of this work, the authors used [Tool Name, Version, Month/Year] solely to improve English readability and verify analysis syntax ({{METHOD}}). All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors, who take full responsibility for the published work.

## 3. 数据与代码开放获取声明
匿名复现数据集、变量说明与统计脚本已公开归档于 OSF：https://osf.io/[your-id]。

## 4. 利益冲突声明
作者声明不存在任何可能影响本研究客观性的经济利益或个人关系冲突。`,
    },
    dictionarySlugs: [
      "authorship-contributorship-matrix-credit",
      "ai-disclosure-statement",
      "conflict-of-interest-disclosure-coi",
    ],
  },
  {
    id: "tpl-09-viva-12-slides",
    filename: "viva-defense-12-slides-deck.md",
    categoryBadge: {
      vi: "Bảo vệ Hội đồng · 12 Slides",
      en: "Viva Defense · 12 Slides",
      zh: "学位答辩 · 12 页演说大纲",
    },
    title: {
      vi: "Kịch bản 12 Slide Bảo vệ Khóa luận / Luận văn / Luận án trong đúng 15 Phút",
      en: "15-Minute Thesis & Dissertation Viva Defense Deck Outline (12 High-Impact Slides)",
      zh: "15 分钟学位论文答辩 12 页高分 PPT 演说脚本大纲",
    },
    description: {
      vi: "Phân bổ thời gian chuẩn từng phút cho 12 slide cốt lõi giúp trình bày sắc nét, không bị cắt ngang vì cháy giờ và chủ động dẫn dắt câu hỏi hội đồng.",
      en: "Minute-by-minute 12-slide defense storyboard designed to land your contribution crisply without running over time.",
      zh: "精确到分钟的 12 页答辩陈述分镜脚本，助你从容突出核心贡献、严控超时并主动引导评委提问。",
    },
    markdownContent: {
      vi: `# KỊCH BẢN 12 SLIDE BẢO VỆ HỘI ĐỒNG (15 PHÚT CHUẨN)
- **Đề tài:** {{TITLE}}
- **Ứng viên:** {{AUTHOR}}
- **Hội đồng:** {{TARGET}} | **Phương pháp:** {{METHOD}}

- **Slide 01 (0.5 phút) — Trang bìa:** Tên đề tài, ứng viên, GVHD, ngày bảo vệ.
- **Slide 02 (1.5 phút) — Nghịch lý Thực tiễn & Tính cấp thiết:** 1 số liệu chấn động + câu hỏi trung tâm.
- **Slide 03 (1.5 phút) — Tổng quan & Khoảng trống Lý thuyết:** Bảng 3 dòng tài liệu -> 1 lỗ hổng cơ chế rõ nét.
- **Slide 04 (1.5 phút) — Mục tiêu, Câu hỏi Nghiên cứu & Lý thuyết Nền:** Sơ đồ lý thuyết dẫn dắt.
- **Slide 05 (1.5 phút) — Mô hình Nghiên cứu & Giả thuyết:** 1 sơ đồ trực quan gắn mã H1–Hn.
- **Slide 06 (2.0 phút) — Thiết kế Nghiên cứu, Mẫu & Kiểm soát Nhiễu:** {{METHOD}}, Power Analysis, kiểm soát CMB/Nội sinh.
- **Slide 07 (1.5 phút) — Kết quả Đo lường / Độ tin cậy:** Bảng tóm tắt CR, AVE, HTMT (chỉ để 4–5 số mấu chốt).
- **Slide 08 (2.0 phút) — Kết quả Kiểm định Giả thuyết Chính:** Sơ đồ gắn trực tiếp hệ số β, p-value và 95% CI.
- **Slide 09 (1.0 phút) — Kiểm định Độ vững & Phân tích Sâu:** Floodlight / PLSpredict / Placebo / Nhóm phụ.
- **Slide 10 (1.0 phút) — Đóng góp Lý thuyết & Hàm ý Quản trị:** 2 đóng góp lý thuyết + 2 giải pháp thực thi cụ thể.
- **Slide 11 (0.5 phút) — Hạn chế & Hướng Nghiên cứu Tiếp theo:** Chủ động nêu 2 hạn chế cốt lõi (đi trước phản biện 1 bước).
- **Slide 12 (0.5 phút) — Cảm ơn & Slide Dự phòng (Backup Slides):** Chuẩn bị sẵn 3 slide phụ lục số liệu cho phần Q&A.`,
      en: `# 15-MINUTE VIVA DEFENSE STORYBOARD (12 SLIDES)
- **Thesis Title:** {{TITLE}}
- **Candidate:** {{AUTHOR}}
- **Committee:** {{TARGET}} | **Methodology:** {{METHOD}}

- **Slide 01 (0.5 min) — Title Slide:** Title, candidate, supervisor, date.
- **Slide 02 (1.5 min) — Hook & Real-World Tension:** 1 vivid benchmark + core puzzle.
- **Slide 03 (1.5 min) — Literature & Theoretical Gap:** 3 streams -> 1 sharp mechanism/boundary gap.
- **Slide 04 (1.5 min) — Research Questions & Guiding Theory:** Grand/mid-range theoretical lens.
- **Slide 05 (1.5 min) — Conceptual Model & Hypotheses:** Clean diagram mapping H1–Hn.
- **Slide 06 (2.0 min) — Research Design, Sample & Bias Controls:** {{METHOD}}, a-priori power, CMB/endogeneity remedies.
- **Slide 07 (1.5 min) — Measurement & Validity Highlights:** Compact summary of CR, AVE, HTMT / balance checks.
- **Slide 08 (2.0 min) — Core Empirical Results:** Visual model annotated with beta, p-values, and 95% CIs.
- **Slide 09 (1.0 min) — Robustness & Mechanism Checks:** Floodlight / PLSpredict / Placebo / Sensitivity.
- **Slide 10 (1.0 min) — Theoretical & Managerial Takeaways:** 2 theoretical advances + 2 concrete decisions.
- **Slide 11 (0.5 min) — Candid Limitations & Future Agenda:** Proactively own 2 clear boundaries.
- **Slide 12 (0.5 min) — Closing & Backup Appendix Slides:** Keep 3 extra technical tables ready for Q&A.`,
      zh: `# 15 分钟学位论文答辩 12 页核心大纲
- **论文题目：** {{TITLE}}
- **答辩人：** {{AUTHOR}}
- **答辩委员会：** {{TARGET}} | **研究方法：** {{METHOD}}

- **Slide 01（0.5 分钟）— 封面：** 题目、答辩人、导师与日期。
- **Slide 02（1.5 分钟）— 现实痛点与研究切入：** 1 组震撼数据 + 核心问题。
- **Slide 03（1.5 分钟）— 文献脉络与理论空白：** 3 条文献流 -> 1 个精准机制缺口。
- **Slide 04（1.5 分钟）— 研究问题与理论基础：** 核心理论透镜阐释。
- **Slide 05（1.5 分钟）— 概念模型与假设路径：** 清晰标注 H1–Hn 的逻辑图。
- **Slide 06（2.0 分钟）— 研究设计、样本与偏误控制：** {{METHOD}}、功效分析及 CMB/内生性治理。
- **Slide 07（1.5 分钟）— 信效度与平衡性核心摘要：** 精炼呈现 CR、AVE、HTMT 或协变量平衡。
- **Slide 08（2.0 分钟）— 主假设实证检验结果：** 在路径图上直接标注 β、p 值与 95% CI。
- **Slide 09（1.0 分钟）— 稳健性与机制拓展检验：** 泛光灯 / PLSpredict / 安慰剂检验。
- **Slide 10（1.0 分钟）— 理论贡献与管理启示：** 2 点理论增量 + 2 条可落地建议。
- **Slide 11（0.5 分钟）— 坦诚局限与未来展望：** 主动点出 2 项边界条件抢占先机。
- **Slide 12（0.5 分钟）— 致谢与备用附录页：** 预备 3 页技术详表从容应对评委追问。`,
    },
    dictionarySlugs: ["imrad-structure", "research-proposal"],
  },
];

export const EXTRA_VIVA_DEFENSE_QA: VivaDefenseQa[] = [
  {
    id: "viva-11",
    level: "q1-scholar",
    question: {
      vi: "Anh/Chị có sử dụng công cụ AI (ChatGPT, Claude, Copilot) trong quá trình làm luận án không? Làm sao hội đồng tin chắc trích dẫn và số liệu không bị ảo giác AI?",
      en: "Did you use Generative AI tools during this thesis? How can the committee be sure your citations and results contain zero AI hallucinations?",
      zh: "你在论文写作中是否使用了生成式 AI 工具？答辩委员会如何确信引文与统计结果不存在 AI 幻觉？",
    },
    hiddenIntent: {
      vi: "Kiểm tra đạo đức liêm chính học thuật, năng lực kiểm soát quy trình (HITL) và xem ứng viên có thực sự tự chạy số liệu/đọc tài liệu gốc hay không.",
      en: "Tests research integrity, Human-in-the-Loop governance, and whether the candidate genuinely ran analyses and read primary sources.",
      zh: "考察科研诚信、人机核验能力以及候选人是否真正亲自运行分析并精读了原始文献。",
    },
    answerStructure: {
      vi: "Trả lời thẳng thắn theo 3 ý: (1) Khai báo minh bạch phạm vi Vùng Xanh đã dùng (vd: kiểm tra ngữ pháp / sửa cú pháp code) đúng chuẩn COPE/APA; (2) Chứng minh 100% DOI đã xác thực qua Zotero/Crossref và dữ liệu thô + mã R/Stata có thể chạy lại ngay trên máy; (3) Nêu nhanh 1 phát hiện chi tiết trong bài gốc để chứng tỏ đã đọc sâu.",
      en: "Respond transparently in 3 steps: (1) disclose exact Green-Zone scope (e.g., copy-editing or syntax checks) per COPE/APA; (2) show that 100% of DOIs are verified and raw data + R/Stata scripts reproduce locally; (3) cite a nuanced detail from a primary anchor paper.",
      zh: "三步坦诚回应：（1）按 COPE/APA 规范透明说明仅限合规绿区用途（如语言校对或语法排错）；（2）展示 100% DOI 核验记录与本地可一键复现的代码数据；（3）脱口举出一篇核心原文献的具体实证细节以证精读。",
    },
    trapToAvoid: {
      vi: "Chối quanh 'Em không dùng chút nào' khi thực tế có dùng sửa tiếng Anh, hoặc không giải thích nổi một hệ số cơ bản trong bảng kết quả của chính mình.",
      en: "Flatly denying legitimate copy-editing use, or failing to explain basic coefficients in your own Results table.",
      zh: "明明做过语言润色却矢口否认，或连自己结果表中的基础估计系数都解释不清。",
    },
    dictionarySlug: "ai-disclosure-statement",
  },
  {
    id: "viva-12",
    level: "phd",
    question: {
      vi: "Kết quả của bạn có ý nghĩa thống kê (p < 0.01), nhưng hệ số tác động nhỏ (β = 0.09) — liệu nó có ý nghĩa thực tiễn (Practical Significance) hay chỉ do cỡ mẫu lớn?",
      en: "Your effect is statistically significant (p < .01) yet small (beta = 0.09)—is it practically meaningful or merely an artifact of large N?",
      zh: "你的回归系数虽然统计显著（p < 0.01），但效应量很小（β = 0.09）——这究竟有现实意义，还是仅仅因为样本量过大？",
    },
    hiddenIntent: {
      vi: "Kiểm tra xem ứng viên có phân biệt được Statistical Significance (p-value) với Substantive / Economic Significance (Effect Size) không.",
      en: "Probes whether the candidate distinguishes statistical significance (p-values) from substantive/economic effect size.",
      zh: "检验候选人能否清晰区分统计显著性（p 值）与实质经济/管理意义（效应量）。",
    },
    answerStructure: {
      vi: "Thừa nhận thẳng p-value phụ thuộc vào N, sau đó quy đổi hệ số chuẩn hóa sang đơn vị kinh tế thực tế (vd: tăng 1 SD biến X tương ứng tăng X% doanh thu hoặc giảm Y% tỷ lệ nghỉ việc trên quy mô 10.000 khách hàng) và so sánh với chuẩn cỡ hiệu ứng ngành (Funder & Ozer, 2019).",
      en: "Acknowledge that p-values scale with N, translate the coefficient into real economic units (e.g., +1 SD in X equals $Y revenue or Z% churn reduction at scale), and benchmark against field effect-size norms (Funder & Ozer, 2019).",
      zh: "坦然承认 p 值随样本量放大，随即将其换算为真实商业/经济量纲（如 X 提升 1 个标准差对应企业营收或流失率变动），并对照学科效应量基准（Funder & Ozer, 2019）论证其累计价值。",
    },
    trapToAvoid: {
      vi: "Cãi lại rằng 'vì p < 0.001 nên tác động rất mạnh!' — đây là lỗi ngộ nhận cơ bản nhất về p-value.",
      en: "Arguing 'because p < .001 the effect must be huge!'—the classic p-value misconception.",
      zh: "反驳称“因为 p < 0.001 所以影响非常大！”——这是最致命的 p 值认知误区。",
    },
    dictionarySlug: "cohens-d",
  },
  {
    id: "viva-13",
    level: "masters",
    question: {
      vi: "Dữ liệu của bạn thu thập tại một thành phố / một ngành duy nhất — làm sao bạn bảo vệ tính khái quát hóa (External Validity) của kết luận?",
      en: "Your sample comes from a single city or industry—how do you defend the external validity of your findings?",
      zh: "你的样本仅采集自单一城市或单一行业，如何为研究结论的外部效度（External Validity）辩护？",
    },
    hiddenIntent: {
      vi: "Xem ứng viên có phân biệt được Khái quát hóa Thống kê (Statistical Generalization) với Khái quát hóa Lý thuyết (Analytical Generalization) không.",
      en: "Tests whether the candidate distinguishes statistical population generalization from analytical/theoretical generalization.",
      zh: "考察候选人是否理解“统计总体推论”与“理论分析推广（Analytical Generalization）”的本质区别。",
    },
    answerStructure: {
      vi: "Khẳng định 2 điểm: (1) Mục tiêu ưu tiên của nghiên cứu thực nghiệm là Khái quát hóa Lý thuyết (kiểm định cơ chế quan hệ giữa các khái niệm, theo Yin / Calder et al.); (2) Giải thích vì sao bối cảnh chọn mẫu là 'phòng thí nghiệm tự nhiên lý tưởng' nơi cơ chế đó biểu hiện rõ nhất, đồng thời thừa nhận rõ giới hạn khi mở rộng sang ngành khác.",
      en: "Make two crisp points: (1) empirical theory-testing prioritizes analytical generalization of mechanisms over census representativeness; (2) explain why your chosen sector is a theoretically informative setting while candidly noting boundary conditions for other sectors.",
      zh: "分两点从容作答：（1）理论检验型实证研究优先追求机制层面的“理论推广”，而非人口普查式统计推论；（2）阐明所选行业为何是该理论机制最具代表性的理想检验场，同时坦诚界定跨行业外推边界。",
    },
    trapToAvoid: {
      vi: "Khẳng định quá đà rằng 'kết quả này đúng cho toàn bộ doanh nghiệp trên cả nước / toàn cầu'.",
      en: "Overclaiming that results automatically generalize to every firm nationwide or globally.",
      zh: "过度宣称“本研究结论完全适用于全国乃至全球所有行业企业”。",
    },
    dictionarySlug: "external-validity",
  },
  {
    id: "viva-14",
    level: "phd",
    question: {
      vi: "Nếu được cấp thêm 1 năm và nguồn lực không giới hạn, bạn sẽ thiết kế lại nghiên cứu này khác đi ở điểm nào quan trọng nhất?",
      en: "If given one extra year and unlimited resources, what single methodological redesign would you prioritize?",
      zh: "如果再给你一年时间和充足经费，你最优先会在方法设计上做出哪一项核心升级？",
    },
    hiddenIntent: {
      vi: "Đánh giá tầm nhìn học thuật trưởng thành: ứng viên có nhận diện đúng điểm yếu phương pháp lớn nhất của chính mình không.",
      en: "Assesses scholarly maturity: can the candidate diagnose their own study's primary methodological bottleneck?",
      zh: "评估研究者的学术成熟度：能否精准诊断自身研究最核心的方法论瓶颈。",
    },
    answerStructure: {
      vi: "Chọn đúng 1 nâng cấp đắt giá nhất gắn trực tiếp với hạn chế chính của bài (vd: chuyển từ khảo sát cắt ngang sang thiết kế thí nghiệm hiện trường RCT / dữ liệu bảng dọc đa năm kết hợp hành vi thực), giải thích rõ nâng cấp đó giải quyết trực tiếp mối đe dọa nội sinh nào.",
      en: "Pick one high-impact redesign directly tied to your core limitation (e.g., moving from observational survey to a randomized field experiment or multi-year objective panel) and explain the exact causal threat it resolves.",
      zh: "聚焦一项最关键的方法学跃升（如将横截面调查升级为实地随机对照实验或多年客观追踪面板），并阐明其直接化解了哪项核心内生性威胁。",
    },
    trapToAvoid: {
      vi: "Trả lời chung chung kiểu 'Em sẽ tăng cỡ mẫu lên gấp đôi' — tăng N không bao giờ chữa được sai lệch thiết kế hay nội sinh!",
      en: "Saying 'I would double the sample size'—larger N never cures biased design or endogeneity!",
      zh: "笼统回答“把样本量扩大一倍”——单纯增加样本量永远无法治愈设计偏误或内生性！",
    },
    dictionarySlug: "endogeneity",
  },
];

export const ALL_ACADEMY_TEMPLATES: AcademyTemplateDoc[] = [
  ...ACADEMY_TEMPLATES,
  ...EXTRA_ACADEMY_TEMPLATES,
];

export const ALL_VIVA_DEFENSE_QA: VivaDefenseQa[] = [
  ...VIVA_DEFENSE_QA,
  ...EXTRA_VIVA_DEFENSE_QA,
];

export function applyTemplatePlaceholders(
  raw: string,
  fields: { title: string; author: string; target: string; method: string },
): string {
  return raw
    .replaceAll("{{TITLE}}", fields.title.trim() || "[Your Research Title]")
    .replaceAll("{{AUTHOR}}", fields.author.trim() || "[Author Name(s)]")
    .replaceAll("{{TARGET}}", fields.target.trim() || "[Target Journal / Committee]")
    .replaceAll("{{METHOD}}", fields.method.trim() || "[Research Design & Sample N]");
}
