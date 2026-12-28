import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const SYNTHESIS_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "systematic-literature-review": {
    methodSlug: "systematic-literature-review",
    accent: "sky",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Tổng quan Hệ thống (SLR — PRISMA 2020 / SPAR-4-SLR) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Systematic Literature Review (PRISMA 2020 / SPAR-4-SLR) in the AI Era",
      zh: "旗舰专项升级：AI 时代的系统文献综述 (PRISMA 2020 / SPAR-4-SLR) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến SLR & ASReview/PRISMA · Kiểm toán Recall & Screening · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: SLR Protocol & ASReview Code · PRISMA/Recall Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：SLR 协议与 ASReview 代码 · PRISMA/召回率审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "systematic-literature-review", label: "SLR ↗" },
      { slug: "prisma-2020-statement", label: "PRISMA 2020 ↗" },
      { slug: "spar-4-slr-protocol", label: "SPAR-4-SLR ↗" },
      { slug: "active-learning-screening-tfidf", label: "ASReview AL ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Giao thức SLR & Script Sàng lọc", en: "1. SLR Protocol & Screening Code", zh: "1. SLR 协议与筛选脚本" },
      auditor: { vi: "2. Kiểm toán PRISMA, Recall & ROB", en: "2. PRISMA & Recall Auditor", zh: "2. PRISMA 与召回率审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Tổng quan hệ thống các cơ chế tạo giá trị và rủi ro quản trị của AI tạo sinh trong quản trị chuỗi cung ứng (2020–2026)",
      en: "Systematic review of value-creation mechanisms and governance risks of generative AI in supply chain management",
      zh: "生成式 AI 在供应链管理中的价值创造机制与治理风险系统综述 (PRISMA 2020)",
    },
    auditReportPrefix: "slr-prisma-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Tổng quan Hệ thống Chuẩn PRISMA 2020 & SPAR-4-SLR (Q1)",
      en: "Q1 Systematic Literature Review Audit (PRISMA 2020 / SPAR-4-SLR)",
      zh: "Q1 系统文献综述质量审计报告 (PRISMA 2020 / SPAR-4-SLR)",
    },
    routerScenarios: [
      {
        id: "prisma-asreview",
        label: { vi: "Domain / Theory SLR (PRISMA 2020 + ASReview Active Learning)", en: "Domain/Theory SLR (PRISMA 2020 + ASReview)", zh: "领域/理论系统综述 (PRISMA 2020 + 主动学习)" },
        summary: {
          vi: "Tìm kiếm đa cơ sở dữ liệu (Scopus + WoS + EBSCO/OpenAlex), sàng lọc ưu tiên bằng ASReview SAFE Rule và tổng hợp khung lý thuyết TCM / ADO.",
          en: "Multi-database search (Scopus + WoS + OpenAlex), active-learning prioritization via ASReview SAFE Rule, and TCM/ADO synthesis.",
          zh: "多库检索（Scopus+WoS+OpenAlex），采用 ASReview 主动学习 SAFE 规则优先筛选，并以 TCM/ADO 框架整合理论。",
        },
        recommendedEstimator: {
          vi: "PRISMA 2020 + SPAR-4-SLR (Paul et al., 2021) + ASReview SAFE Stopping Rule + TCCM / ADO Framework",
          en: "PRISMA 2020 + SPAR-4-SLR (Paul et al., 2021) + ASReview SAFE Stopping Rule + TCCM / ADO",
          zh: "PRISMA 2020 + SPAR-4-SLR 协议 + ASReview SAFE 停止规则 + TCCM / ADO 综合框架",
        },
        robustnessPair: {
          vi: "Kiểm định chéo 2 người sàng lọc (Cohen's κ >= 0.80) + Truy tìm ngược/xuôi (Backward & Forward Snowballing) + MMAT/ROBIS Quality Appraisal",
          en: "Dual independent screening (Cohen's κ >= 0.80) + Backward/Forward Snowballing + MMAT/ROBIS Appraisal",
          zh: "双人独立盲筛 (Cohen κ >= 0.80) + 前向/后向滚雪球检索 + MMAT/ROBIS 质量评价",
        },
        rationale: {
          vi: "Tạp chí Q1 (IJMR, JBR, Technovation) yêu cầu SLR không chỉ tóm tắt bài cũ mà phải có giao thức tái lập tuyệt đối, đánh giá chất lượng nghiên cứu gốc và xây dựng khung lý thuyết tương lai.",
          en: "Q1 review journals require strict reproducibility, formal quality appraisal, and forward-looking theory/agenda synthesis — never a descriptive bibliography.",
          zh: "顶刊综述要求检索与筛选完全可复现、包含原始研究质量评估，并提出前瞻性理论框架与研究议程。",
        },
        pitfallWarning: {
          vi: "Chỉ tìm trên 1 cơ sở dữ liệu duy nhất (chỉ Scopus hoặc chỉ Google Scholar) hoặc để AI tự loại bài mà không có quy tắc dừng SAFE / human-in-the-loop.",
          en: "Searching a single database alone or letting an LLM auto-exclude abstracts without SAFE stopping rules and human verification.",
          zh: "仅检索单一数据库，或未经人机协同与 SAFE 停止规则即让 AI 自动剔除文献。",
        },
        glossaryLinks: [
          { slug: "prisma-2020-statement", label: "PRISMA 2020 ↗" },
          { slug: "active-learning-screening-tfidf", label: "ASReview AL ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (synthesisr Deduplication + PRISMA2020)",
            code: `# Q1 SLR Deduplication & PRISMA 2020 Flow Diagram
library(synthesisr)
library(PRISMA2020)

# 1. Import & deduplicate Scopus + WoS RIS/BibTeX exports
raw_refs <- read_refs(c("scopus_export.bib", "wos_export.bib"))
dedup_refs <- deduplicate(raw_refs, match_by = "title", method = "string_osa")
write_refs(dedup_refs, format = "ris", file = "for_asreview_screening.ris")

# 2. Export reproducible PRISMA 2020 diagram
# (Fill official PRISMA2020 CSV template with exact counts)
# data <- PRISMA_data(read.csv("prisma_counts.csv"))
# PRISMA_flowdiagram(data, interactive = FALSE)`,
          },
          {
            id: "python",
            label: "Python (ASReview CLI + Screening Recall)",
            code: `# Open-source Human-in-the-Loop Active Learning Screening
# pip install asreview
# Launch local ASReview LAB:
#   asreview lab
# SAFE Stopping Rule (Boetje & van de Schoot, 2024):
#   1. Screen random sample + prior relevant keys
#   2. Stop only after >= 200 consecutive irrelevant records (adjust to corpus size)
#   3. Run secondary model (e.g., RoBERTa / MPNet) check on borderline abstracts`,
          },
        ],
      },
      {
        id: "framework-tccm",
        label: { vi: "Framework-Based Review (TCCM / ADO / 6W — Paul & Criado)", en: "Framework-Based Review (TCCM / ADO)", zh: "框架导向系统综述 (TCCM / ADO)" },
        summary: {
          vi: "Cấu trúc hóa toàn bộ bằng chứng theo Theory–Context–Characteristics–Methodology (TCCM) hoặc Antecedents–Decisions–Outcomes (ADO) để tối đa hóa trích dẫn Q1.",
          en: "Organizes evidence systematically across Theory–Context–Characteristics–Methodology (TCCM) or Antecedents–Decisions–Outcomes (ADO).",
          zh: "依据理论-情境-特征-方法 (TCCM) 或前因-决策-结果 (ADO) 结构化整合文献并定位空白。",
        },
        recommendedEstimator: {
          vi: "SPAR-4-SLR Protocol (Assembling -> Arranging -> Assessing) + TCCM / ADO Matrix + Future Research Propositions",
          en: "SPAR-4-SLR Protocol + TCCM / ADO Synthesis Matrix + Testable Future Propositions",
          zh: "SPAR-4-SLR 三步协议 + TCCM / ADO 综合矩阵 + 可检验未来研究命题",
        },
        robustnessPair: {
          vi: "Kiểm định độ tin cậy trích xuất dữ liệu (Dual Extraction trên 20% bài gốc) + Tích hợp phân tích khoảng trống theo từng ô ma trận",
          en: "Dual data extraction check on 20% of included papers + Matrix-cell gap mapping",
          zh: "20% 纳入文献双人独立数据提取核对 + 矩阵单元格空白映射",
        },
        rationale: {
          vi: "Các bài tổng quan dựa trên khung TCCM/ADO có tỷ lệ được chấp nhận tại JBR, IJCS, IMR cao vượt trội vì tạo ngay bản đồ tri thức có cấu trúc.",
          en: "Framework-based reviews consistently outperform narrative summaries at top journals by delivering structured, actionable knowledge maps.",
          zh: "框架导向综述凭借结构化知识图谱与清晰研究议程，在经管顶刊中录用率与引用率显著更高。",
        },
        pitfallWarning: {
          vi: "Dùng AI tóm tắt từng bài báo một cách rời rạc mà không tổng hợp xuyên suốt (cross-study synthesis) và không kiểm chứng lại PDF gốc.",
          en: "Generating paper-by-paper AI summaries without true cross-study synthesis or primary PDF verification.",
          zh: "仅用 AI 逐篇堆砌文献摘要，缺乏跨研究整合与原文 PDF 核实。",
        },
        glossaryLinks: [
          { slug: "spar-4-slr-protocol", label: "SPAR-4-SLR ↗" },
          { slug: "prisma-flow-diagram", label: "PRISMA Flow ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "TCCM / ADO Extraction Schema",
            code: `# SPAR-4-SLR EXTRACTION SCHEMA: [TOPIC]
| Study ID | Year | Journal (ABS/JCR) | Theory (T) | Context (C) | Antecedents/Char (C) | Method/Sample (M) | Key Finding | ROB Score |
# Mandatory Verification: Every extracted cell must link to exact page/table in original PDF.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "db_count",
        kind: "number",
        label: { vi: "Số cơ sở dữ liệu học thuật độc lập được tìm kiếm", en: "Independent Academic Databases Searched", zh: "独立学术检索数据库数量" },
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 3,
        benchmarkLabel: ">= 2–3 (Scopus + WoS + Domain DB)",
        evaluate: (v) =>
          v >= 3
            ? { status: "pass", note: { vi: "Độ phủ tài liệu xuất sắc (>= 3 cơ sở dữ liệu), giảm tối đa thiên lệch chỉ mục.", en: "Comprehensive multi-database coverage (>= 3), minimizing indexing bias.", zh: "多库覆盖全面（>= 3 个数据库），大幅降低索引遗漏偏误。" } }
            : v === 2
              ? { status: "warn", note: { vi: "Mức tối thiểu chấp nhận được (Scopus + WoS); nên bổ sung Snowballing để không sót bài mới.", en: "Minimum standard (Scopus + WoS); add backward/forward snowballing.", zh: "达到最低标准（Scopus+WoS），建议补充滚雪球检索。" } }
              : { status: "fail", note: { vi: "Chỉ tìm 1 nguồn duy nhất: nguy cơ bị Reviewer bác bài vì bỏ sót văn liệu hệ thống!", en: "Single database search risks immediate rejection for incomplete coverage.", zh: "仅检索单一数据库：系统遗漏风险极高，易遭拒稿！" } },
      },
      {
        id: "screening_kappa",
        kind: "number",
        label: { vi: "Hệ số đồng thuận sàng lọc độc lập (Cohen's κ)", en: "Dual-Reviewer Screening Agreement (Cohen's κ)", zh: "双盲文献筛选一致性 (Cohen's κ)" },
        min: 0.4,
        max: 1.0,
        step: 0.02,
        defaultValue: 0.86,
        benchmarkLabel: "κ >= 0.80 (strong agreement)",
        evaluate: (v) =>
          v >= 0.8
            ? { status: "pass", note: { vi: "Độ đồng thuận xuất sắc (κ >= 0.80): tiêu chí chọn/loại rất sắc nét và tái lập.", en: "Strong screening reliability (κ >= 0.80): crisp eligibility criteria.", zh: "筛选一致性优异（κ >= 0.80），纳入排除标准清晰严谨。" } }
            : v >= 0.65
              ? { status: "warn", note: { vi: "Mức khá (0.65–0.79): cần thảo luận phân xử bằng người thứ 3 và làm rõ tiêu chí biên.", en: "Moderate agreement: use third-reviewer adjudication and clarify edge criteria.", zh: "一致性中等：需引入第三位评审裁决并细化边界标准。" } }
              : { status: "fail", note: { vi: "Đồng thuận thấp (κ < 0.65): tiêu chí chọn/loại đang mơ hồ, cần hiệu chuẩn lại ngay!", en: "Low agreement (< 0.65): eligibility criteria are ambiguous; recalibrate immediately.", zh: "一致率过低（< 0.65）：纳入标准模糊，请立即重新校准！" } },
      },
      {
        id: "prereg_protocol",
        kind: "boolean",
        label: { vi: "Đã đăng ký Giao thức (PROSPERO / OSF) & lưu toàn bộ chuỗi truy vấn Boolean", en: "Protocol Registered (OSF/PROSPERO) & Exact Boolean Strings Saved", zh: "已完成协议预注册 (OSF/PROSPERO) 并留存完整检索式" },
        defaultValue: true,
        benchmarkLabel: "PRISMA 2020 Mandatory",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn PRISMA 2020: người khác có thể tái lập 100% quy trình tìm kiếm của bạn.", en: "Full PRISMA 2020 transparency and search reproducibility.", zh: "完全符合 PRISMA 2020 透明与可复现检索规范。" } }
            : { status: "warn", note: { vi: "Nên đăng ký ngay giao thức trên OSF và lưu chính xác ngày tìm + chuỗi Boolean từng CSDL.", en: "Register your protocol on OSF and archive exact database-specific Boolean strings.", zh: "建议立即在 OSF 预注册协议并归档各库精确检索式与日期。" } },
      },
      {
        id: "rob_appraisal",
        kind: "boolean",
        label: { vi: "Đã đánh giá Chất lượng / Rủi ro Thiên lệch bài gốc (MMAT / ROBIS / JBI)", en: "Formal Quality / Risk-of-Bias Appraisal Performed (MMAT/ROBIS)", zh: "已完成纳入文献的质量与偏倚风险评价 (MMAT/ROBIS)" },
        defaultValue: true,
        benchmarkLabel: "Mandatory for Q1 SLR",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đảm bảo không đánh đồng bài kém chất lượng với nghiên cứu thực nghiệm chặt chẽ.", en: "Prevents weak primary studies from distorting overall review conclusions.", zh: "防止低质量原始研究扭曲系统综述整体结论。" } }
            : { status: "fail", note: { vi: "Thiếu đánh giá chất lượng bài gốc: điểm yếu hàng đầu khiến SLR bị bác ở tạp chí Q1.", en: "Missing quality appraisal is a leading cause of Q1 SLR rejection.", zh: "缺少原始研究质量评价是系统综述被顶刊拒稿的首要原因。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI để \"tìm\" hoặc \"bịa\" tài liệu tham khảo thay CSDL chính thống", en: "No Using LLMs as Primary Search Engines (Hallucinated Citations)", zh: "严禁直接用大模型“检索”文献替代正规数据库" }, detail: { vi: "Mọi nguồn tài liệu phải xuất trực tiếp từ Scopus, WoS, PubMed, OpenAlex với DOI đã xác minh.", en: "All candidate records must originate from auditable academic databases with verified DOIs.", zh: "所有候选文献必须源自可审计的正规学术数据库并核验 DOI。" } },
      { zone: "red", title: { vi: "Cấm để LLM tự động loại bài ở khâu Full-Text mà không có con người duyệt", en: "No Unaudited Autonomous Full-Text Exclusion by AI", zh: "严禁让 LLM 无人复核即自动剔除全文文献" }, detail: { vi: "AI dễ bỏ sót sắc thái phương pháp luận; quyết định loại bài cuối cùng phải do con người chịu trách nhiệm.", en: "LLMs misread nuanced methodology; final full-text inclusion/exclusion must remain human-verified.", zh: "AI 易误判复杂方法细节，全文最终纳排必须由人工把关。" } },
      { zone: "red", title: { vi: "Cấm dùng bảng trích xuất AI mà không đối chiếu PDF gốc", en: "No Unverified AI Data Extraction Tables", zh: "严禁未经 PDF 原文核对直接采用 AI 提取表" }, detail: { vi: "LLM thường nhầm cỡ mẫu, năm khảo sát hoặc chiều hệ số khi đọc PDF nhiều cột.", en: "LLMs frequently misread sample sizes, years, or signs in multi-column PDFs.", zh: "大模型阅读多栏 PDF 时常错读样本量、年份或系数正负号。" } },
      { zone: "yellow", title: { vi: "Sàng lọc ưu tiên Human-in-the-Loop (ASReview Active Learning)", en: "Human-in-the-Loop Active Learning (ASReview)", zh: "人机协同主动学习筛选 (ASReview)" }, detail: { vi: "Được chấp nhận rộng rãi tại Q1 khi công bố rõ mô hình xếp hạng, tiêu chí dừng SAFE và kiểm tra recall ngẫu nhiên.", en: "Widely accepted when disclosing the active-learning classifier, SAFE stopping rule, and random-recall audit.", zh: "公开分类模型、SAFE 停止规则与随机召回审计即可获顶刊广泛认可。" } },
      { zone: "yellow", title: { vi: "LLM hỗ trợ sàng lọc tiêu đề/tóm tắt vai trò Reviewer thứ 2", en: "LLM as Calibrated Second Title/Abstract Screener", zh: "LLM 作为经校准的第二标题/摘要初筛员" }, detail: { vi: "Chỉ chấp nhận khi hiệu chuẩn đạt sensitivity >= 95% trên tập mẫu kiểm định do con người gắn nhãn trước.", en: "Valid only after calibrating >= 95% recall/sensitivity on a human-labeled benchmark subset.", zh: "仅在人工金标准子集上验证召回率 >= 95% 后方可使用。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ mở rộng từ khóa đồng nghĩa cho chuỗi Boolean", en: "Boolean Search Synonym Expansion", zh: "布尔检索式同义词拓展" }, detail: { vi: "AI giúp gợi ý biến thể thuật ngữ, nhưng phải kiểm thử lại trên Scopus/WoS với 10 bài 'gold benchmark papers'.", en: "Expand synonym lists with AI, then verify that the Boolean query captures 100% of 10 known gold benchmark papers.", zh: "用 AI 拓展同义词后，须验证检索式能 100% 检出 10 篇已知标杆文献。" } },
      { zone: "green", title: { vi: "Tự động khử trùng lặp RIS/BibTeX & vẽ sơ đồ PRISMA 2020", en: "Automated Deduplication & PRISMA 2020 Diagrams", zh: "自动去重脚本与 PRISMA 2020 流程图" }, detail: { vi: "Dùng script R (`synthesisr`, `PRISMA2020`) khử trùng lặp minh bạch và xuất biểu đồ chuẩn mực.", en: "Automate reproducible deduplication and official PRISMA 2020 flowcharts in R/Python.", zh: "用 R/Python 脚本实现透明去重并自动生成标准 PRISMA 流程图。" } },
      { zone: "green", title: { vi: "Kiểm tra đầy đủ 27 mục Checklist PRISMA 2020", en: "27-Item PRISMA 2020 Compliance Check", zh: "PRISMA 2020 27 项清单完整性自查" }, detail: { vi: "Rà soát sót mục báo cáo từ tiêu đề, tóm tắt có cấu trúc đến xung đột lợi ích trước khi nộp bài.", en: "Verify every PRISMA 2020 item before manuscript submission.", zh: "投稿前逐条自查 PRISMA 2020 全部 27 项报告要素。" } },
      { zone: "green", title: { vi: "Chuẩn hóa bảng ma trận TCCM / ADO & lộ trình nghiên cứu tương lai", en: "TCCM / ADO Matrix Formatting", zh: "TCCM / ADO 综合矩阵排版" }, detail: { vi: "Tổ chức gọn gàng các bảng tổng hợp đã được tác giả kiểm chứng 100% từ bài gốc.", en: "Format verified cross-study synthesis tables cleanly for journal layout.", zh: "将经作者 100% 核实的数据规范排版为期刊级综合表。" } },
    ],
    disclosureTemplate: {
      vi: "Tổng quan hệ thống này tuân thủ chặt chẽ PRISMA 2020 và SPAR-4-SLR. Công cụ học chủ động mã nguồn mở (ASReview) chỉ được dùng để ưu tiên thứ tự sàng lọc có con người quyết định (human-in-the-loop) theo quy tắc dừng SAFE; toàn bộ quyết định chọn/loại toàn văn, trích xuất dữ liệu từ PDF gốc và đánh giá chất lượng đều do hai tác giả kiểm chứng độc lập.",
      en: "This Systematic Literature Review strictly followed PRISMA 2020 and SPAR-4-SLR. Open-source active learning (ASReview) was used solely for human-in-the-loop screening prioritization under the SAFE stopping rule; all full-text eligibility decisions, PDF data extractions, and quality appraisals were verified independently by two human reviewers.",
      zh: "本系统综述严格遵循 PRISMA 2020 与 SPAR-4-SLR 规范。开源主动学习工具 (ASReview) 仅用于在 SAFE 停止规则下辅助人机协同初筛排序；全部全文纳排决策、PDF 原文数据提取及质量评价均由两位作者独立核验完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Chuỗi Truy vấn Boolean & Tiêu chí PICO/SPIDER", en: "Boolean Query & PICO/SPIDER Criteria", zh: "布尔检索式与 PICO/SPIDER 标准" }, goal: { vi: "Xây dựng chiến lược tìm kiếm đa CSDL có độ nhạy cao và tái lập", en: "Build high-recall, reproducible Scopus & WoS Boolean strings", zh: "构建高召回率、可复现的 Scopus 与 WoS 检索式" }, prompt: { vi: "Cho đề tài SLR [TOPIC], hãy thiết kế: (1) Khung PICO hoặc SPIDER xác định tiêu chí Inclusion/Exclusion rõ ràng; (2) Chuỗi truy vấn Boolean chính xác cú pháp cho cả Scopus (TITLE-ABS-KEY) và Web of Science (TS=); (3) Cách kiểm thử độ phủ bằng 10 bài báo chuẩn vàng (gold benchmark papers).", en: "For an SLR on [TOPIC], create: (1) explicit PICO/SPIDER inclusion/exclusion criteria; (2) syntax-exact Boolean queries for both Scopus (TITLE-ABS-KEY) and WoS (TS=); (3) a 10-paper gold-benchmark recall check.", zh: "请为系统综述 [TOPIC] 设计：(1) 清晰的 PICO/SPIDER 纳排标准；(2) Scopus 与 WoS 精确语法布尔检索式；(3) 10 篇已知标杆文献召回校验方案。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Lập Giao thức Đăng ký OSF / PROSPERO & Quy tắc SAFE", en: "OSF Protocol & SAFE Stopping Rule", zh: "OSF 预注册协议与 SAFE 停止规则" }, goal: { vi: "Khóa chặt giao thức tránh thiên lệch hậu nghiệm và thiết lập ASReview", en: "Lock protocol a priori and configure ASReview SAFE rule", zh: "事前锁定协议并配置 ASReview 主动学习规则" }, prompt: { vi: "Soạn bản nháp Giao thức đăng ký OSF chuẩn PRISMA-P cho đề tài [TOPIC], quy định rõ quy trình khử trùng lặp, sàng lọc ưu tiên bằng ASReview với quy tắc dừng SAFE, và cách phân xử bất đồng giữa 2 người sàng lọc.", en: "Draft a PRISMA-P compliant OSF registration protocol for [TOPIC], specifying deduplication, ASReview active-learning SAFE stopping rules, and dual-reviewer conflict resolution.", zh: "请按 PRISMA-P 规范为 [TOPIC] 起草 OSF 预注册协议，写明去重、ASReview SAFE 停止规则与双人分歧裁决流程。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Thiết kế Biểu mẫu Trích xuất Dữ liệu (TCCM / ADO)", en: "TCCM / ADO Data Extraction Form", zh: "TCCM / ADO 数据提取表设计" }, goal: { vi: "Chuẩn hóa các cột dữ liệu cần trích xuất đồng bộ từ mọi bài gốc", en: "Standardize structured extraction fields across primary studies", zh: "标准化所有纳入文献的提取字段" }, prompt: { vi: "Thiết kế bảng Data Extraction Schema gồm 12 cột theo khung TCCM + ADO cho đề tài [TOPIC], kèm hướng dẫn chấm điểm chất lượng nghiên cứu gốc bằng công cụ MMAT (Mixed Methods Appraisal Tool).", en: "Design a 12-column TCCM + ADO Data Extraction Schema for [TOPIC], paired with an MMAT quality appraisal rubric for primary studies.", zh: "请为 [TOPIC] 设计 12 列 TCCM + ADO 数据提取表，并配套 MMAT 原始研究质量评价细则。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Viết Mã Khử Trùng lặp & Sơ đồ PRISMA 2020 (R)", en: "Deduplication & PRISMA 2020 R Script", zh: "文献去重与 PRISMA 2020 绘图代码" }, goal: { vi: "Tự động hóa khâu xử lý dữ liệu thư mục minh bạch 100%", en: "Automate reproducible bibliographic deduplication and flowcharts", zh: "实现可复现的题录去重与流程图生成" }, prompt: { vi: "Viết script R hoàn chỉnh sử dụng `synthesisr`, `irr` và `PRISMA2020` cho đề tài [TOPIC] để gộp tệp BibTeX từ Scopus + WoS, khử trùng lặp, tính Cohen's κ giữa 2 người sàng lọc và xuất sơ đồ PRISMA 2020.", en: "Write a complete R script using `synthesisr`, `irr`, and `PRISMA2020` for [TOPIC] to merge Scopus+WoS exports, deduplicate, compute dual-screener Cohen's κ, and render the PRISMA 2020 flowchart.", zh: "请为 [TOPIC] 编写完整 R 脚本（`synthesisr`、`irr`、`PRISMA2020`），合并 Scopus+WoS 去重、计算双筛 Cohen's κ 并绘制 PRISMA 2020 流程图。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Chuyển hóa Tổng hợp thành Khung Lý thuyết & Mệnh đề Mới", en: "From Synthesis to Integrative Framework", zh: "从文献汇总升华为整合理论框架" }, goal: { vi: "Nâng tầm bài SLR từ 'liệt kê mô tả' lên 'kiến tạo lý thuyết' chuẩn IJMR/JBR", en: "Elevate SLR from descriptive summary to theory-building synthesis", zh: "将综述从描述性罗列升华为理论建构型综述" }, prompt: { vi: "Hướng dẫn cách viết mục 'Integrative Framework & Future Research Agenda' cho bài SLR về [TOPIC]: cấu trúc 4 hướng nghiên cứu tương lai gắn trực tiếp với các khoảng trống trong ma trận TCCM/ADO và đề xuất 4 câu hỏi nghiên cứu cụ thể.", en: "Structure an 'Integrative Framework & Future Research Agenda' section for [TOPIC], linking 4 concrete future research questions directly to verified gaps in the TCCM/ADO matrix.", zh: "请为 [TOPIC] 规划“整合理论框架与未来研究议程”章节，将 4 个具体未来研究问题直接锚定到 TCCM/ADO 矩阵空白。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn IJMR / JBR / PRISMA 2020", en: "Reviewer-2 SLR Rigor Audit", zh: "综述顶刊审稿人 2 号质询" }, goal: { vi: "Kiểm tra trước 5 lý do desk-reject phổ biến nhất của bài tổng quan hệ thống", en: "Pre-empt the top 5 Q1 SLR rejection reasons", zh: "提前应对系统综述 5 大拒稿主因" }, prompt: { vi: "Đóng vai Reviewer 2 khó tính của IJMR/JBR thẩm định bản thảo SLR về [TOPIC]. Nêu 5 chỉ trích nặng nhất (chỉ mô tả thiếu lý thuyết mới, bỏ sót CSDL/từ khóa, thiếu đánh giá chất lượng bài gốc, thiếu minh bạch sàng lọc AI) và cách khắc phục.", en: "Act as a strict IJMR/JBR Reviewer 2 auditing an SLR manuscript on [TOPIC]. Highlight the 5 sharpest critiques (descriptive summary lacking new theory, narrow search, missing quality appraisal, opaque AI screening) and fixes.", zh: "请扮演 IJMR/JBR 2 号审稿人评审 [TOPIC] 系统综述，指出 5 大致命短板（流于描述缺新理论、检索偏窄、缺质量评价、AI 筛选不透明）及修改策略。" } },
    ],
  },

  "scoping-review": {
    methodSlug: "scoping-review",
    accent: "sky",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Tổng quan Phạm vi (Scoping Review — PRISMA-ScR) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Scoping Review (PRISMA-ScR / JBI) in the AI Era",
      zh: "旗舰专项升级：AI 时代的范围综述 (Scoping Review / PRISMA-ScR) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến PCC & Evidence Gap Map · Kiểm toán PRISMA-ScR · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: JBI PCC & Gap-Map Router · PRISMA-ScR Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：JBI PCC 与证据空白图选型 · PRISMA-ScR 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "scoping-review", label: "Scoping Review ↗" },
      { slug: "jbi-pcc-framework", label: "JBI PCC ↗" },
      { slug: "prisma-s-search-reporting", label: "PRISMA-S ↗" },
      { slug: "prisma-flow-diagram", label: "PRISMA Flow ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Khung JBI PCC & Bản đồ Khoảng trống", en: "1. JBI PCC & Gap-Map Router", zh: "1. JBI PCC 与空白图选型" },
      auditor: { vi: "2. Kiểm toán PRISMA-ScR & Phủ Văn liệu Xám", en: "2. PRISMA-ScR & Grey Lit Auditor", zh: "2. PRISMA-ScR 与灰色文献审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Lập bản đồ các khung pháp lý, công cụ kỹ thuật và khoảng trống bằng chứng về đánh giá tác động thuật toán AI trong khu vực công",
      en: "Mapping regulatory frameworks, technical audit tools, and evidence gaps in public-sector AI algorithmic impact assessments",
      zh: "公共部门 AI 算法影响评估的监管框架、技术工具与证据空白映射（范围综述）",
    },
    auditReportPrefix: "scoping-review-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Tổng quan Phạm vi Chuẩn PRISMA-ScR & JBI (Q1)",
      en: "Q1 Scoping Review Rigor Audit (PRISMA-ScR / JBI Manual)",
      zh: "Q1 范围综述质量审计报告 (PRISMA-ScR / JBI)",
    },
    routerScenarios: [
      {
        id: "jbi-pcc-egm",
        label: { vi: "JBI Scoping Review + Evidence & Gap Map (EGM)", en: "JBI Scoping Review + Evidence & Gap Map (EGM)", zh: "JBI 范围综述 + 证据空白图谱 (EGM)" },
        summary: {
          vi: "Lĩnh vực mới nổi, thuật ngữ phân mảnh và có nhiều tài liệu xám (báo cáo chính sách, preprint, chuẩn công nghiệp) cần vẽ bản đồ trực quan.",
          en: "Rapidly evolving field with fragmented terminology and rich grey literature (policy reports, standards, preprints) suited for visual gap mapping.",
          zh: "针对术语分散、含大量灰色文献（政策报告、行业标准、预印本）的新兴领域，构建可视化证据空白图谱。",
        },
        recommendedEstimator: {
          vi: "JBI Scoping Review Protocol (Peters et al., 2020) + PCC Framework + PRISMA-ScR 22-Item Checklist + Bubble Evidence Gap Map",
          en: "JBI Protocol (Peters et al., 2020) + PCC Framework + PRISMA-ScR + Interactive Evidence Gap Map",
          zh: "JBI 范围综述协议 + PCC 框架 + PRISMA-ScR 22 项清单 + 气泡证据空白图",
        },
        robustnessPair: {
          vi: "Thử nghiệm biểu mẫu trích xuất (Pilot Data Charting trên 5–10 nguồn) + Tham vấn bên liên quan (Optional Stage 6 Stakeholder Consultation)",
          en: "Pilot data-charting calibration (5-10 sources) + Stakeholder Consultation (Arksey & O'Malley Stage 6)",
          zh: "预提取表校准（5-10 篇文献试填）+ 利益相关方咨询验证（第 6 阶段）",
        },
        rationale: {
          vi: "Munn et al. (2018) chỉ rõ: dùng Scoping Review khi mục tiêu là lập bản đồ khái niệm, xác định loại bằng chứng và khoảng trống — KHÔNG dùng thay SLR khi muốn ước lượng hiệu quả can thiệp.",
          en: "Per Munn et al. (2018), choose Scoping Review to clarify concepts, map evidence types, and spot gaps — not to estimate clinical/policy effect sizes.",
          zh: "按 Munn 等 (2018)，范围综述旨在厘清概念边界、梳理证据类型与识别空白，而非检验单一因果效应量。",
        },
        pitfallWarning: {
          vi: "Lấy nhãn 'Scoping Review' làm cái cớ để bỏ qua giao thức tìm kiếm minh bạch hoặc bỏ qua văn liệu xám (grey literature).",
          en: "Treating 'Scoping Review' as an excuse for sloppy, non-reproducible searches or omitting critical grey literature.",
          zh: "将“范围综述”当作放松检索严谨性的借口，或遗漏关键灰色政策文献。",
        },
        glossaryLinks: [
          { slug: "scoping-review", label: "Scoping Review ↗" },
          { slug: "jbi-pcc-framework", label: "JBI PCC ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (ggplot2 Evidence & Gap Map Bubble Plot)",
            code: `# Publication-Ready Evidence & Gap Map (EGM) in R
library(ggplot2)
library(dplyr)

egm_counts <- df_charted %>%
  count(intervention_domain, outcome_category, study_design)

ggplot(egm_counts, aes(x = outcome_category, y = intervention_domain,
                       size = n, color = study_design)) +
  geom_point(alpha = 0.75, position = position_dodge(width = 0.4)) +
  scale_size_area(max_size = 14) +
  theme_minimal(base_size = 12) +
  labs(title = "Evidence & Gap Map: [TOPIC]",
       x = "Outcome / Impact Domain", y = "Tool / Governance Mechanism",
       size = "Study Count", color = "Evidence Type")`,
          },
        ],
      },
      {
        id: "concept-clarification",
        label: { vi: "Conceptual Boundary & Taxonomy Mapping", en: "Conceptual Boundary & Taxonomy Mapping", zh: "概念边界澄清与分类体系映射" },
        summary: {
          vi: "Làm rõ các định nghĩa chồng lấn (Jingle-Jangle) giữa nhiều ngành (VD: AI Ethics vs. Responsible AI vs. Trustworthy AI) để xây dựng bảng phân loại thống nhất.",
          en: "Maps overlapping definitions across disciplines (e.g., AI Ethics vs. Responsible vs. Trustworthy AI) to propose a unified taxonomy.",
          zh: "跨学科梳理重叠概念定义（如 AI 伦理、负责任 AI 与可信 AI），构建统一分类体系。",
        },
        recommendedEstimator: {
          vi: "Cross-Disciplinary PCC Search + Iterative Data Charting + Concept-Attribute Matrix",
          en: "Cross-Disciplinary PCC Search + Iterative Charting + Concept-Attribute Taxonomy Matrix",
          zh: "跨学科 PCC 检索 + 迭代式数据图表化 + 构念属性分类矩阵",
        },
        robustnessPair: {
          vi: "Giải trình rõ lý do chọn Scoping Review thay vì SLR (Munn et al., 2018) + Nhật ký tiến hóa biểu mẫu charting",
          en: "Explicit Munn et al. (2018) rationale for Scoping vs. SLR + Iterative charting-form changelog",
          zh: "明确引用 Munn (2018) 论证为何选范围综述而非 SLR + 记录提取表迭代日志",
        },
        rationale: {
          vi: "Biểu mẫu Data Charting của Scoping Review được phép tinh chỉnh lặp lại (iterative) trong quá trình đọc để bắt kịp sự đa dạng khái niệm, miễn là ghi nhận minh bạch thay đổi.",
          en: "Scoping data-charting forms may evolve iteratively as new conceptual dimensions emerge, provided every revision is logged transparently.",
          zh: "范围综述允许在阅读过程中迭代微调提取表以适应新兴概念维度，但须透明记录变更。",
        },
        pitfallWarning: {
          vi: "Đưa ra khuyến nghị thực hành/chính sách mang tính khẳng định mạnh khi chưa thực hiện đánh giá chất lượng (Critical Appraisal) các nghiên cứu gốc.",
          en: "Making strong prescriptive policy recommendations without conducting formal critical appraisal of primary studies.",
          zh: "在未做原始研究质量评价的情况下直接下强因果或强制性政策结论。",
        },
        glossaryLinks: [
          { slug: "scoping-review", label: "Scoping Review ↗" },
          { slug: "prisma-s-search-reporting", label: "PRISMA-S ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "JBI PCC Protocol Schema",
            code: `# JBI PCC SCOPING PROTOCOL: [TOPIC]
- Population (P): Public agencies, policymakers, civil servants
- Concept (C): Algorithmic impact assessment frameworks & audit toolkits
- Context (C): Digital governance globally (OECD + Emerging Economies, 2018-2026)
- Sources: Peer-reviewed journals (Scopus, WoS) + Grey Literature (OECD, UNESCO, EU, arXiv).`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "pcc_defined",
        kind: "boolean",
        label: { vi: "Đã định nghĩa rõ Khung PCC (Population–Concept–Context) & Lý do chọn Scoping", en: "JBI PCC Framework & Munn (2018) Scoping Rationale Defined", zh: "已清晰界定 JBI PCC 框架并论证选择范围综述的理由" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (JBI Manual)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn JBI: tách bạch rành mạch mục tiêu lập bản đồ của Scoping Review với SLR.", en: "Clean JBI alignment distinguishing scoping mapping from effectiveness SLRs.", zh: "完全符合 JBI 规范，清晰区隔范围映射与系统综述目标。" } }
            : { status: "fail", note: { vi: "Thiếu khung PCC hoặc lý do chọn Scoping: Reviewer dễ hỏi 'sao không làm SLR luôn?'", en: "Missing PCC/rationale invites the classic critique: 'Why not a full SLR?'", zh: "缺少 PCC 与方法理由极易被质疑为何不做系统综述。" } },
      },
      {
        id: "grey_lit",
        kind: "boolean",
        label: { vi: "Đã tích hợp Văn liệu Xám có hệ thống (Chính sách, Preprints, Chuẩn ngành)", en: "Systematic Grey Literature Strategy Included", zh: "已纳入系统性灰色文献检索策略（政策、预印本、标准）" },
        defaultValue: true,
        benchmarkLabel: "Key Strength of Scoping",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Bắt kịp thực tiễn AI/chính sách vốn cập nhật nhanh hơn chu kỳ xuất bản tạp chí 1–2 năm.", en: "Captures fast-moving AI/policy developments ahead of lagging journal cycles.", zh: "有效覆盖快节奏 AI 与政策前沿进展，弥补期刊发表时滞。" } }
            : { status: "warn", note: { vi: "Bỏ qua văn liệu xám có thể khiến bản đồ bằng chứng lạc hậu trong các chủ đề công nghệ mới.", en: "Omitting grey literature leaves blind spots in rapidly evolving tech/policy topics.", zh: "遗漏灰色文献可能导致新兴科技领域的证据图谱滞后。" } },
      },
      {
        id: "pilot_charting",
        kind: "number",
        label: { vi: "Số tài liệu thử nghiệm hiệu chuẩn Biểu mẫu Data Charting (Pilot n)", en: "Pilot Data-Charting Calibration Sources (n)", zh: "数据提取表预测试校准篇数 (n)" },
        min: 0,
        max: 20,
        step: 1,
        defaultValue: 8,
        benchmarkLabel: ">= 5–10 sources (2 reviewers)",
        evaluate: (v) =>
          v >= 5
            ? { status: "pass", note: { vi: "Đạt chuẩn JBI: đảm bảo 2 thành viên hiểu thống nhất biểu mẫu trước khi trích xuất đại trà.", en: "Meets JBI pilot-charting standard for consistent extraction.", zh: "符合 JBI 预提取校准标准，保障团队理解一致。" } }
            : { status: "warn", note: { vi: "Nên chạy thử trích xuất độc lập trên 5–10 nguồn đầu tiên rồi họp thống nhất biểu mẫu.", en: "Pilot-test the charting form independently on 5-10 sources before full extraction.", zh: "建议先由双人独立试提 5-10 篇并校准字段定义。" } },
      },
      {
        id: "egm_visual",
        kind: "boolean",
        label: { vi: "Có Trực quan hóa Bản đồ Bằng chứng & Khoảng trống (Evidence & Gap Map)", en: "Visual Evidence & Gap Map (EGM) / Taxonomy Matrix Included", zh: "已呈现可视化证据空白图谱 (EGM) 或分类矩阵" },
        defaultValue: true,
        benchmarkLabel: "High-Impact Q1 Deliverable",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tăng mạnh sức thuyết phục thị giác và khả năng trích dẫn của bài Scoping Review.", en: "Dramatically boosts visual clarity and citation impact.", zh: "大幅提升范围综述的视觉洞察力与学术引用价值。" } }
            : { status: "warn", note: { vi: "Bổ sung biểu đồ Bubble EGM giúp người đọc thấy ngay 'ô dày bằng chứng' và 'ô trống tuyệt đối'.", en: "Adding a bubble EGM makes dense clusters and true evidence voids immediately visible.", zh: "补充气泡图可直观呈现证据密集区与绝对研究空白。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm bỏ qua PRISMA-ScR hoặc bịa danh sách văn liệu xám bằng LLM", en: "No Fabricated Grey Literature or Skipping PRISMA-ScR", zh: "严禁由 LLM 虚构灰色文献或跳过 PRISMA-ScR" }, detail: { vi: "Mọi báo cáo chính sách/preprint phải có URL/DOI và ngày truy cập xác thực.", en: "Every grey-literature report must have an audited URL/DOI and access date.", zh: "每份政策报告或预印本必须具备可核验的链接、DOI 与访问日期。" } },
      { zone: "red", title: { vi: "Cấm kết luận hiệu quả nhân quả khi không có Critical Appraisal", en: "No Causal Effectiveness Claims Without Quality Appraisal", zh: "严禁未做质量评价便下因果有效结论" }, detail: { vi: "Scoping Review chỉ lập bản đồ sự tồn tại của bằng chứng, không đo độ tin cậy hiệu ứng nhân quả.", en: "Scoping maps evidence existence and breadth, not causal efficacy.", zh: "范围综述仅刻画证据分布与广度，不可替代因果效应评估。" } },
      { zone: "red", title: { vi: "Cấm để AI tự gán nhãn phân loại toàn bộ nguồn mà không có mẫu kiểm định", en: "No Unvalidated AI-Only Evidence Charting", zh: "严禁未经抽样核验直接使用 AI 全量图表化" }, detail: { vi: "Mọi phân loại tự động cần kiểm định chéo tối thiểu 20% với con người.", en: "Any AI-assisted charting must be validated against human coding on >= 20% of sources.", zh: "任何 AI 辅助提取均须在至少 20% 样本上与人工双盲核验。" } },
      { zone: "yellow", title: { vi: "Dùng AI gom nhóm cụm thuật ngữ phân mảnh (Taxonomy Discovery)", en: "AI-Assisted Terminology Clustering", zh: "AI 辅助碎片化术语聚类" }, detail: { vi: "Giúp phát hiện sớm các thuật ngữ đồng nghĩa xuyên ngành, nhưng tác giả chốt cuối cùng bảng phân loại.", en: "Helps surface cross-disciplinary synonyms while authors finalize the conceptual taxonomy.", zh: "辅助发现跨学科近义词，最终分类体系由作者定夺。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ trích xuất siêu dữ liệu từ báo cáo chính sách dài", en: "Long Policy-Report Metadata Extraction", zh: "长篇政策报告元数据辅助提取" }, detail: { vi: "Yêu cầu AI trả về kèm số trang gốc của PDF để người nghiên cứu kiểm tra lại trong vài giây.", en: "Require exact PDF page references for every extracted policy attribute for fast human verification.", zh: "强制 AI 附带原文页码以便研究者快速核对。" } },
      { zone: "yellow", title: { vi: "Thiết kế phiên Tham vấn Bên liên quan (Stakeholder Consultation)", en: "Stakeholder Consultation Facilitation", zh: "利益相关方咨询议程辅助" }, detail: { vi: "Chuẩn bị bộ câu hỏi phản hồi bản đồ EGM gửi chuyên gia thực tiễn nhằm xác nhận không sót nguồn trọng yếu.", en: "Draft structured prompts to validate the draft EGM with practitioners.", zh: "起草结构化反馈提纲以请实践专家校验证据空白图初稿。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ Evidence & Gap Map bằng R/Python", en: "Automated EGM Bubble-Plot Scripting", zh: "证据空白气泡图自动绘图脚本" }, detail: { vi: "Tạo nhanh đồ thị `ggplot2` / `plotly` sắc nét thể hiện đa chiều can thiệp x kết quả x thiết kế.", en: "Generate publication-grade multi-dimensional EGM charts in R/Python.", zh: "快速生成高质量多维证据空白气泡图。" } },
      { zone: "green", title: { vi: "Rà soát đủ 22 mục PRISMA-ScR (Tricco et al., 2018)", en: "22-Item PRISMA-ScR Checklist Audit", zh: "PRISMA-ScR 22 项清单自查" }, detail: { vi: "Đảm bảo không thiếu bất kỳ tiêu chí báo cáo bắt buộc nào trước khi gửi tạp chí.", en: "Verify full compliance with all 22 PRISMA-ScR reporting items.", zh: "逐条核验 PRISMA-ScR 全部 22 项规范。" } },
      { zone: "green", title: { vi: "Soạn bản đăng ký OSF Scoping Protocol", en: "OSF Scoping Protocol Drafting", zh: "OSF 范围综述协议起草" }, detail: { vi: "Chuẩn hóa nhanh tài liệu giao thức JBI PCC sẵn sàng đăng ký công khai.", en: "Rapidly format a clean JBI PCC protocol ready for OSF preregistration.", zh: "快速整理符合 JBI 规范的 OSF 预注册文档。" } },
    ],
    disclosureTemplate: {
      vi: "Tổng quan phạm vi này tuân thủ JBI Manual và PRISMA-ScR (Tricco et al., 2018). AI chỉ được dùng hỗ trợ gom nhóm từ khóa mở rộng và sinh mã vẽ biểu đồ Evidence & Gap Map; toàn bộ sàng lọc nguồn, trích xuất dữ liệu (data charting) và xác minh văn liệu xám đều do nhóm tác giả thực hiện và kiểm chứng độc lập.",
      en: "This Scoping Review followed the JBI Manual and PRISMA-ScR (Tricco et al., 2018). AI tools were limited to synonym brainstorming and Evidence & Gap Map plotting scripts; all source screening, data charting, and grey-literature verification were conducted independently by the authors.",
      zh: "本范围综述遵循 JBI 手册与 PRISMA-ScR (Tricco 等, 2018)。AI 仅用于辅助同义词拓展与证据空白图绘图脚本；全部文献筛选、数据图表化与灰色文献核验均由作者独立完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Định nghĩa Khung PCC & Biện luận Scoping vs. SLR", en: "JBI PCC & Scoping Justification", zh: "JBI PCC 界定与范围综述论证" }, goal: { vi: "Chốt rõ Population–Concept–Context và lý do không dùng SLR", en: "Define PCC cleanly and justify Scoping over SLR", zh: "明确 PCC 三要素并论证选用范围综述的合理性" }, prompt: { vi: "Cho đề tài [TOPIC], hãy xây dựng khung JBI PCC (Population, Concept, Context) và viết đoạn lập luận 150 từ theo Munn et al. (2018) giải thích vì sao Scoping Review là lựa chọn tối ưu thay vì SLR truyền thống.", en: "For [TOPIC], define the JBI PCC (Population, Concept, Context) framework and draft a 150-word Munn et al. (2018) rationale for choosing a Scoping Review over a traditional SLR.", zh: "请为 [TOPIC] 构建 JBI PCC 框架，并依据 Munn 等 (2018) 起草 150 字论证说明为何选用范围综述而非传统 SLR。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Chiến lược Tìm kiếm Đa CSDL + Văn liệu Xám", en: "Multi-DB & Grey Literature Strategy", zh: "多库与灰色文献检索策略" }, goal: { vi: "Bao phủ trọn vẹn tạp chí học thuật lẫn báo cáo chính sách/preprint", en: "Cover peer-reviewed databases plus structured grey literature", zh: "全面覆盖学术期刊库与规范灰色文献来源" }, prompt: { vi: "Thiết kế chiến lược tìm kiếm 2 tầng cho Scoping Review [TOPIC]: (1) Chuỗi Boolean cho Scopus & WoS; (2) Danh sách 6 nguồn văn liệu xám có hệ thống (OECD, UN, báo cáo chuẩn ngành, arXiv/SSRN) kèm quy tắc giới hạn trang minh bạch.", en: "Build a 2-tier search plan for [TOPIC]: (1) Scopus & WoS Boolean strings; (2) 6 systematic grey-literature sources (OECD, UN, standards bodies, arXiv/SSRN) with transparent page-limit rules.", zh: "请为 [TOPIC] 制定双层检索策略：(1) Scopus 与 WoS 布尔检索式；(2) 6 个规范灰色文献源及透明检索页数规则。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Thiết kế Biểu mẫu Data Charting & Pilot Test", en: "Iterative Data Charting Form", zh: "迭代式数据图表化表单" }, goal: { vi: "Cấu trúc hóa bảng trích xuất phục vụ vẽ bản đồ khoảng trống EGM", en: "Structure extraction fields to feed directly into an EGM", zh: "设计直接对接证据空白图谱的提取字段" }, prompt: { vi: "Thiết kế biểu mẫu Data Charting gồm 10 trường dữ liệu chuẩn hóa cho đề tài [TOPIC] (bao gồm loại nguồn, bối cảnh địa lý, thiết kế, cơ chế/công cụ, nhóm kết quả và hạn chế), kèm quy trình hiệu chuẩn thử trên 8 nguồn đầu tiên.", en: "Design a 10-field standardized Data Charting form for [TOPIC] (source type, geography, design, mechanism, outcomes, limits) plus an 8-source dual-reviewer pilot calibration plan.", zh: "请为 [TOPIC] 设计 10 字段标准数据图表化表单，并附前 8 篇双人预提取校准流程。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Sinh Mã Vẽ Evidence & Gap Map (Bubble Chart R)", en: "Evidence & Gap Map Visualization Script", zh: "证据空白气泡图 R 脚本" }, goal: { vi: "Tạo biểu đồ EGM sắc nét chỉ rõ điểm nóng và vùng trắng nghiên cứu", en: "Render a publication-grade EGM highlighting evidence voids", zh: "绘制直指研究热点与绝对空白的期刊级气泡图" }, prompt: { vi: "Viết script R (`ggplot2`) vẽ biểu đồ Evidence & Gap Map (Bubble Matrix) cho đề tài [TOPIC], trục tung là nhóm công cụ/can thiệp, trục hoành là nhóm kết quả, kích thước bong bóng là số lượng nghiên cứu và màu sắc là loại thiết kế.", en: "Write an R (`ggplot2`) script plotting an Evidence & Gap Map bubble matrix for [TOPIC] with mechanisms on Y, outcomes on X, bubble size = study count, and color = evidence type.", zh: "请编写 R (`ggplot2`) 脚本为 [TOPIC] 绘制证据空白气泡矩阵图，纵轴为机制/工具，横轴为结果维度，气泡大小代表文献数，颜色区分研究类型。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Thiết kế Phiên Tham vấn Chuyên gia (Stage 6 Consultation)", en: "Stakeholder Consultation Protocol", zh: "利益相关方咨询验证方案" }, goal: { vi: "Kiểm chứng bản đồ khoảng trống với nhà hoạch định chính sách/doanh nghiệp", en: "Validate the draft gap map with domain practitioners", zh: "邀请实践者与政策专家校验空白图初稿" }, prompt: { vi: "Soạn kịch bản phiên tham vấn 45 phút (Arksey & O'Malley Stage 6) với 5–8 chuyên gia thực tiễn cho đề tài [TOPIC] nhằm xác minh độ đầy đủ của bản đồ EGM và xếp hạng ưu tiên các khoảng trống bằng chứng.", en: "Draft a 45-minute Stage-6 Stakeholder Consultation script for 5-8 practitioners on [TOPIC] to validate the draft EGM and prioritize evidence gaps.", zh: "请为 [TOPIC] 设计 45 分钟利益相关方咨询（5-8 位实践专家）提纲，校验证据空白图完整度并排序优先空白。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn PRISMA-ScR", en: "Reviewer-2 PRISMA-ScR Audit", zh: "PRISMA-ScR 审稿人 2 号质询" }, goal: { vi: "Kiểm tra trước 5 lỗi hay gặp khiến Scoping Review bị đánh giá thấp", en: "Pre-empt the top 5 Q1 scoping-review critiques", zh: "提前应对范围综述 5 大常见审稿质疑" }, prompt: { vi: "Đóng vai Reviewer 2 thẩm định bản thảo Scoping Review về [TOPIC] theo chuẩn PRISMA-ScR. Nêu 5 câu hỏi hóc búa nhất (lập luận chọn Scoping yếu, thiếu văn liệu xám, diễn giải quá đà sang nhân quả, thiếu trực quan EGM) và cách xử lý.", en: "Act as Reviewer 2 auditing a PRISMA-ScR manuscript on [TOPIC]. Raise 5 tough critiques (weak Scoping rationale, missing grey lit, causal overclaiming, no visual EGM) and concrete fixes.", zh: "请扮演 2 号审稿人按 PRISMA-ScR 评审 [TOPIC] 范围综述，针对选型理由、灰色文献、过度因果推论与缺空白图提出 5 项质疑及修改策略。" } },
    ],
  },

  "meta-analysis": {
    methodSlug: "meta-analysis",
    accent: "sky",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Tổng hợp (Meta-Analysis — RVE / MASEM) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Meta-Analysis (REML / RVE / Selection Models) in the AI Era",
      zh: "旗舰专项升级：AI 时代的元分析 (REML / RVE / 偏倚选择模型) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Meta/RVE & Sinh Code metafor · Kiểm toán I²/PI/Egger · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Meta/RVE Router & metafor Code · Heterogeneity/Bias Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：元分析/RVE 选型与代码 · 异质性与偏倚审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "fixed-effect-vs-random-effects-meta-analysis", label: "Random-Effects ↗" },
      { slug: "heterogeneity-in-meta-analysis", label: "I² & Tau² ↗" },
      { slug: "robust-variance-estimation-rve", label: "RVE (CR2) ↗" },
      { slug: "pet-peese-meta-regression", label: "PET-PEESE ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Mô hình Meta / RVE & Sinh Code", en: "1. Meta / RVE Router & Code", zh: "1. 元分析/RVE 选型与代码" },
      auditor: { vi: "2. Kiểm toán I², Prediction Interval & Bias", en: "2. Heterogeneity & Bias Auditor", zh: "2. 异质性与发表偏倚审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Phân tích tổng hợp tác động của sự đồng sáng tạo với AI lên hiệu suất công việc và niềm tin của người dùng (k = 65 nghiên cứu)",
      en: "Meta-analysis of human-AI collaboration effects on task performance and user trust across 65 empirical studies",
      zh: "人机协同对任务绩效与用户信任影响的元分析（多层级 RVE 与发表偏倚检验）",
    },
    auditReportPrefix: "meta-analysis-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Tổng hợp Chuẩn metafor / RVE / PRISMA (Q1)",
      en: "Q1 Meta-Analysis Rigor, Heterogeneity & Publication-Bias Audit",
      zh: "Q1 元分析异质性、RVE 与发表偏倚审计报告",
    },
    routerScenarios: [
      {
        id: "rve-che-meta",
        label: { vi: "Dependent Effect Sizes (Multilevel CHE + RVE `clubSandwich`)", en: "Dependent Effect Sizes (Multilevel CHE + RVE)", zh: "相依效应量（多层级 CHE + 稳健方差估计 RVE）" },
        summary: {
          vi: "Hầu hết bài Meta-Analysis xã hội/quản trị có nhiều hiệu ứng lấy từ cùng 1 bài báo gốc -> bắt buộc dùng CHE working model + RVE (CR2).",
          en: "Most business/social meta-analyses extract multiple correlated effect sizes per paper -> requires CHE working model + CR2 RVE.",
          zh: "绝大多数经管与社科元分析会从同一篇论文提取多个相依效应量，必须采用 CHE 工作模型配合 CR2 稳健方差估计。",
        },
        recommendedEstimator: {
          vi: "REML Three-Level CHE Model (`metafor::rma.mv`) + CR2 Robust Variance Estimation (`clubSandwich`) + 95% Prediction Interval",
          en: "REML CHE Model (`metafor::rma.mv`) + CR2 RVE (`clubSandwich`) + 95% Prediction Interval",
          zh: "REML 相关层级模型 (`metafor::rma.mv`) + CR2 稳健方差估计 (`clubSandwich`) + 95% 预测区间",
        },
        robustnessPair: {
          vi: "Độ nhạy rho = (0.4, 0.6, 0.8) + Vevea-Hedges Selection Model / PET-PEESE + Meta-Regression giải thích dị biệt",
          en: "Rho sensitivity (0.4, 0.6, 0.8) + Selection Models / PET-PEESE + Moderator Meta-Regression",
          zh: "rho 敏感性检验 (0.4/0.6/0.8) + 选择模型/PET-PEESE 偏倚检验 + 调节变量元回归",
        },
        rationale: {
          vi: "Pustejovsky & Tipton (2022) chứng minh CHE + RVE vừa giữ được tối đa thông tin thống kê (không phải vứt bớt hiệu ứng) vừa kiểm soát chặt sai lầm loại I kể cả khi không biết chính xác tương quan nội bài.",
          en: "Pustejovsky & Tipton (2022) prove CHE + RVE preserves all effect sizes without inflating Type-I error, even when within-study correlations are unknown.",
          zh: "Pustejovsky & Tipton (2022) 证明 CHE + RVE 既保留全部效应量信息又严格控制一类错误。",
        },
        pitfallWarning: {
          vi: "Chỉ báo cáo 95% Confidence Interval mà quên 95% Prediction Interval (PI), hoặc coi nhiều hiệu ứng từ cùng 1 bài là độc lập.",
          en: "Omitting the 95% Prediction Interval (which shows true dispersion across settings) or treating nested effects as independent.",
          zh: "仅报告均值置信区间而遗漏反映跨情境真实波动的 95% 预测区间，或将同文多效应视为独立。",
        },
        glossaryLinks: [
          { slug: "robust-variance-estimation-rve", label: "RVE (CR2) ↗" },
          { slug: "heterogeneity-in-meta-analysis", label: "I² & Tau² ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (metafor + clubSandwich + weightr)",
            code: `# Q1 Dependent Meta-Analysis (CHE + CR2 RVE + Prediction Interval + Bias)
library(metafor)
library(clubSandwich)

# 1. Construct approximate variance-covariance matrix (rho = 0.6)
V <- impute_covariance_matrix(vi = df$vi, cluster = df$study_id, r = 0.6)

# 2. Fit Correlated & Hierarchical Effects (CHE) model via REML
che_fit <- rma.mv(yi, V, random = ~ 1 | study_id / es_id, data = df, method = "REML")

# 3. Small-sample CR2 Robust Variance Estimation (verify Satterthwaite df >= 4)
coef_test(che_fit, vcov = "CR2")
conf_int(che_fit, vcov = "CR2")

# 4. Report 95% Prediction Interval & Egger-type RVE precision test
predict(che_fit)
egger_rve <- rma.mv(yi ~ sqrt(vi), V, random = ~ 1 | study_id / es_id, data = df)
coef_test(egger_rve, vcov = "CR2")`,
          },
          {
            id: "stata",
            label: "Stata (meta summarize + bias)",
            code: `* Standard Random-Effects REML Meta-Analysis in Stata 18
meta set yi sei, studylabel(study_id)
meta summarize, random(reml) predinterval
meta forestplot, random(reml)
meta bias, egger
meta trimfill, estimator(run)`,
          },
        ],
      },
      {
        id: "masem-tssem",
        label: { vi: "Meta-Analytic Structural Equation Modeling (MASEM / TSSEM)", en: "Meta-Analytic SEM (TSSEM / `metaSEM`)", zh: "元分析结构方程模型 (MASEM / TSSEM)" },
        summary: {
          vi: "Tổng hợp ma trận tương quan đa biến từ hàng chục nghiên cứu để kiểm định mô hình trung gian/cấu trúc toàn cục.",
          en: "Pools correlation matrices across dozens of studies to test full mediation and structural path models simultaneously.",
          zh: "汇总数十项原始研究的相关矩阵，同步检验完整中介与结构方程路径模型。",
        },
        recommendedEstimator: {
          vi: "Two-Stage SEM (Cheung, 2015 — `metaSEM::tssem1` & `tssem2`) hoặc OSMASEM (One-Stage MASEM cho biến điều tiết liên tục)",
          en: "Two-Stage SEM (Cheung, 2015 — `metaSEM`) or One-Stage MASEM (OSMASEM) for continuous moderators",
          zh: "两阶段元分析 SEM (`metaSEM::tssem1/tssem2`) 或支持连续调节变量的一阶段 OSMASEM",
        },
        robustnessPair: {
          vi: "Kiểm tra số nghiên cứu tối thiểu mỗi ô ma trận (k >= 3–5) + Cỡ mẫu điều hòa (Harmonic Mean N) + Kiểm định độ đồng nhất Q",
          en: "Verify minimum cell count (k >= 3-5 per correlation cell) + Random-effects TSSEM Stage 1",
          zh: "核查相关矩阵每单元格最少文献数 (k >= 3-5) + 一阶段随机效应 TSSEM",
        },
        rationale: {
          vi: "TSSEM khắc phục nhược điểm cũ của Viswesvaran & Ones (dùng harmonic mean cố định và bỏ qua sai số lấy mẫu của ma trận tương quan).",
          en: "TSSEM replaces outdated harmonic-mean MASEM by properly weighting pooled correlation matrices by their asymptotic covariance.",
          zh: "TSSEM 用渐近协方差矩阵加权替代过时的调和均值法，显著提升路径推断精度。",
        },
        pitfallWarning: {
          vi: "Chạy MASEM khi nhiều ô trong ma trận tương quan chỉ có k = 1 hoặc k = 2 nghiên cứu gốc.",
          en: "Fitting MASEM when several correlation-matrix cells rely on only k = 1 or k = 2 studies.",
          zh: "相关矩阵中存在大量仅含 1-2 篇原始研究的稀疏单元格时强行拟合 MASEM。",
        },
        glossaryLinks: [
          { slug: "fixed-effect-vs-random-effects-meta-analysis", label: "Random-Effects ↗" },
          { slug: "publication-bias", label: "Publication Bias ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (metaSEM::tssem1 + tssem2)",
            code: `library(metaSEM)
# Stage 1: Pool correlation matrices via Random-Effects TSSEM
s1 <- tssem1(cor_list, n_vec, method = "REM", RE.type = "Diag")
summary(s1)

# Stage 2: Fit structural mediation model (X -> M -> Y)
# s2 <- tssem2(s1, Amatrix = A1, Smatrix = S1, Fmatrix = F1, diag.constraints = TRUE)
# summary(s2)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "k_studies",
        kind: "number",
        label: { vi: "Số nghiên cứu độc lập (k independent studies)", en: "Number of Independent Primary Studies (k)", zh: "独立原始研究数量 (k)" },
        min: 5,
        max: 150,
        step: 1,
        defaultValue: 48,
        benchmarkLabel: "k >= 20 (ideal >= 30 for meta-reg)",
        evaluate: (v) =>
          v >= 30
            ? { status: "pass", note: { vi: "Cỡ mẫu k vững chắc cho ước lượng REML, kiểm định thiên lệch xuất bản và Meta-Regression.", en: "Strong k for REML estimation, publication-bias models, and meta-regression.", zh: "独立研究数充足，稳健支撑 REML、偏倚检验与元回归。" } }
            : v >= 15
              ? { status: "warn", note: { vi: "k trung bình (15–29): cẩn trọng với quá nhiều biến điều tiết trong Meta-Regression (giữ >= 10 nghiên cứu / 1 moderator).", en: "Moderate k (15-29): keep meta-regression sparse (>= 10 studies per moderator).", zh: "k 值适中：元回归须精简调节变量（每变量至少 10 项研究）。" } }
              : { status: "fail", note: { vi: "k quá nhỏ (< 15): kiểm định Egger/Selection Model rất yếu và ước lượng tau² dễ bất ổn.", en: "Small k (< 15): bias tests are underpowered and tau² is imprecise.", zh: "k 过小（< 15）：发表偏倚检验功效不足且 tau² 估计不稳。" } },
      },
      {
        id: "i_squared",
        kind: "number",
        label: { vi: "Chỉ số Dị biệt (Heterogeneity I² %)", en: "Heterogeneity Statistic (I² %)", zh: "异质性指标 (I² %)" },
        min: 0,
        max: 99,
        step: 1,
        defaultValue: 74,
        benchmarkLabel: "I² > 50% -> Mandatory Moderators & PI",
        evaluate: (v) =>
          v <= 50
            ? { status: "pass", note: { vi: "Dị biệt thấp–trung bình: hiệu ứng tổng hợp có tính nhất quán cao giữa các bối cảnh.", en: "Low-to-moderate heterogeneity: pooled effect is relatively consistent across studies.", zh: "异质性偏低至中等，合并效应跨情境一致性较好。" } }
            : { status: "warn", note: { vi: "Dị biệt cao (I² > 50%): BẮT BUỘC báo cáo 95% Prediction Interval và chạy Meta-Regression/Subgroup để giải thích nguồn dị biệt!", en: "Substantial heterogeneity (> 50%): MUST report 95% Prediction Interval and moderator meta-regression.", zh: "高度异质（> 50%）：必须报告 95% 预测区间并开展调节变量元回归！" } },
      },
      {
        id: "rve_df",
        kind: "number",
        label: { vi: "Bậc tự do Satterthwaite của RVE (df)", en: "RVE Satterthwaite Degrees of Freedom (df)", zh: "RVE Satterthwaite 自由度 (df)" },
        min: 1,
        max: 60,
        step: 1,
        defaultValue: 18,
        benchmarkLabel: "df >= 4 (Tipton, 2015)",
        evaluate: (v) =>
          v >= 4
            ? { status: "pass", note: { vi: "Đạt ngưỡng Tipton (2015) (df >= 4): p-value và khoảng tin cậy RVE hoàn toàn đáng tin cậy.", en: "Passes Tipton (2015) threshold (df >= 4): RVE p-values and CIs are reliable.", zh: "满足 Tipton (2015) 标准（df >= 4），RVE 推断有效。" } }
            : { status: "fail", note: { vi: "CẢNH BÁO (df < 4): p-value RVE bị phồng sai lầm loại I mạnh — cần gộp cấp độ điều tiết hoặc dùng ngưỡng p < 0.01!", en: "WARNING (df < 4): RVE p-values are unreliable — simplify moderator contrasts or tighten alpha.", zh: "高危警告（df < 4）：RVE p 值严重不可靠，请精简分组或收紧显著性门槛！" } },
      },
      {
        id: "bias_suite",
        kind: "boolean",
        label: { vi: "Đã chạy Bộ 3 Kiểm định Thiên lệch Xuất bản (Egger/PET-PEESE + Selection Model + Grey Lit)", en: "Multi-Method Publication Bias Suite Run (Egger/PET-PEESE + Selection Model)", zh: "已完成多方法发表偏倚组合检验（Egger/PET-PEESE + 选择模型）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Q1 (Carter et al., 2019)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Carter et al. (2019): không chỉ dựa vào 1 bài test đơn lẻ như Classic Fail-Safe N.", en: "Meets Carter et al. (2019): triangulates multiple modern bias sensitivity methods.", zh: "符合 Carter 等 (2019) 多重偏倚三角检验规范。" } }
            : { status: "fail", note: { vi: "Thiếu bộ kiểm định thiên lệch hiện đại: đừng chỉ dùng Rosenthal Fail-Safe N đã lỗi thời!", en: "Add modern bias checks (PET-PEESE, selection models) — avoid obsolete Fail-Safe N alone.", zh: "缺少现代发表偏倚检验，切忌仅报告过时的失安全系数！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng số liệu hiệu ứng trích xuất tự động bằng AI mà không kiểm 100% thủ công", en: "No Unverified AI Extraction of Effect Sizes / Sample Sizes", zh: "严禁未经 100% 人工核对直接采用 AI 提取的效应量" }, detail: { vi: "Một lỗi nhầm SE thành SD hoặc nhầm dấu âm/dương từ AI sẽ làm hỏng toàn bộ kết quả Meta-Analysis.", en: "A single LLM confusion between SE vs. SD or sign flip corrupts the pooled estimate.", zh: "AI 极易混淆标准误与标准差或反转符号，单点错误即可毁掉整篇元分析。" } },
      { zone: "red", title: { vi: "Cấm chỉ báo cáo Classic Fail-Safe N để khẳng định không có Publication Bias", en: "No Relying Solely on Obsolete Fail-Safe N", zh: "严禁仅凭过时的失安全系数宣称无发表偏倚" }, detail: { vi: "Các tạp chí Q1 yêu cầu bộ kiểm định hiện đại: Contour-enhanced Funnel Plot, Egger/PET-PEESE và Selection Models.", en: "Q1 journals require modern bias diagnostics: contour-enhanced funnel plots, PET-PEESE, and selection models.", zh: "顶刊要求采用轮廓增强漏斗图、PET-PEESE 与权重选择模型组合诊断。" } },
      { zone: "red", title: { vi: "Cấm gộp nhiều hiệu ứng phụ thuộc nhau mà không dùng RVE / Multilevel", en: "No Treating Dependent Within-Study Effects as Independent", zh: "严禁将同文相依效应量当作独立观测合并" }, detail: { vi: "Vi phạm giả định độc lập làm thu hẹp giả tạo sai số chuẩn và thổi phồng ý nghĩa thống kê.", en: "Violates independence, artificially shrinking SEs and inflating false positives.", zh: "违背独立性假设会人为压缩标准误并制造虚假显著。" } },
      { zone: "yellow", title: { vi: "AI hỗ trợ trích xuất nháp (AI-as-Second-Extractor) + Đối chiếu 100%", en: "AI as Second Extractor with 100% Human Verification", zh: "AI 作为第二提取员（须 100% 人工逐项核验）" }, detail: { vi: "Người nghiên cứu tự trích xuất 100%, dùng AI trích xuất song song để bắt lỗi gõ nhầm (typo catching), mọi sai khác đều đối chiếu PDF gốc.", en: "Human extracts 100%, AI runs in parallel solely to catch transcription typos; every mismatch is checked against the PDF.", zh: "人工独立提取后用 AI 并行比对捉错，所有差异均回归原始 PDF 裁决。" } },
      { zone: "yellow", title: { vi: "Chuyển đổi đa dạng chỉ số thống kê sang Effect Size chung (r / g / log-OR)", en: "Automated Effect-Size Conversion Auditing", zh: "多类统计量向统一效应量转换核验" }, detail: { vi: "Dùng AI viết script `esc` / `metafor::escalc` chuyển t, F, chi-square sang Hedges' g hoặc Fisher's z, sau đó kiểm thử lại trên 5 bài mẫu.", en: "Scaffold `escalc` conversions from t/F/chi-square to Hedges' g or Fisher's z and unit-test on 5 hand-checked papers.", zh: "生成 `escalc` 效应量转换脚本，并用 5 篇手算样本做单元测试。" } },
      { zone: "yellow", title: { vi: "Phân tích Outlier & Leave-One-Out Influence Diagnostics", en: "Influence & Leave-One-Out Outlier Scripting", zh: "离群研究与留一敏感性诊断脚本" }, detail: { vi: "Sinh script Cook's distance và Leave-One-Out để kiểm tra xem kết quả có bị dẫn dắt bởi 1 bài ngoại lai không.", en: "Run Cook's distance and leave-one-out checks to ensure no single study drives the pooled mean.", zh: "运行 Cook 距离与留一检验，确保合并效应不被单一极端研究主导。" } },
      { zone: "green", title: { vi: "Sinh mã R `metafor` + `clubSandwich` + `orchaRd` hoàn chỉnh", en: "Reproducible metafor / clubSandwich / orchaRd Code", zh: "规范 metafor / clubSandwich / orchaRd 脚本" }, detail: { vi: "Tạo nhanh pipeline phân tích hoàn chỉnh từ CHE-RVE, Meta-Regression đến biểu đồ Orchard Plot chuẩn xuất bản.", en: "Scaffold full CHE-RVE pipelines, moderator regressions, and publication-grade Orchard/Forest plots.", zh: "一键生成 CHE-RVE 完整流程、调节元回归与顶刊级 Orchard/森林图。" } },
      { zone: "green", title: { vi: "Vẽ Contour-Enhanced Funnel Plot & Orchard Plot chuẩn Q1", en: "Orchard & Contour-Enhanced Funnel Plots", zh: "Orchard 图与轮廓增强漏斗图绘制" }, detail: { vi: "Trực quan hóa đồng thời hiệu ứng trung bình, 95% CI, 95% Prediction Interval và từng điểm nghiên cứu gốc.", en: "Display pooled mean, 95% CI, 95% PI, and individual study bubbles cleanly in one figure.", zh: "一图同时呈现合并均值、95% 置信区间、95% 预测区间与原始研究分布。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist MARS (APA) & PRISMA-2020", en: "APA MARS & PRISMA-2020 Reporting Audit", zh: "APA MARS 与 PRISMA-2020 报告清单自查" }, detail: { vi: "Đảm bảo báo cáo đủ k, m (số hiệu ứng), tau², I², 95% PI, df Satterthwaite và độ nhạy rho.", en: "Verify complete reporting of k, m, tau², I², 95% PI, Satterthwaite df, and rho sensitivity.", zh: "逐项核验 k、m、tau²、I²、95% PI、自由度与 rho 敏感性报告。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Phân tích Tổng hợp này áp dụng mô hình CHE kết hợp Ước lượng Phương sai Vững (RVE CR2) trên R (`metafor`, `clubSandwich`). Toàn bộ kích thước hiệu ứng, cỡ mẫu và biến điều tiết đều được hai tác giả trích xuất và đối chiếu độc lập 100% từ bài báo gốc; AI chỉ được dùng hỗ trợ viết mã R kiểm định độ nhạy và định dạng đồ thị.",
      en: "This Meta-Analysis employed a Correlated-and-Hierarchical Effects (CHE) model with CR2 Robust Variance Estimation in R (`metafor`, `clubSandwich`). All effect sizes, sample sizes, and moderators were independently double-extracted and verified from primary PDFs; AI was used solely for R diagnostic scripting and figure formatting.",
      zh: "本元分析在 R (`metafor`, `clubSandwich`) 中采用相关层级模型 (CHE) 与 CR2 稳健方差估计。全部效应量、样本量与调节变量均由两位作者对照原始 PDF 100% 独立双提核验；AI 仅用于辅助编写 R 敏感性脚本与图表排版。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn Loại Effect Size & Công thức Quy đổi (escalc)", en: "Effect Size Metric & Conversion Plan", zh: "效应量指标选择与转换方案" }, goal: { vi: "Thống nhất Hedges' g, Fisher's z hay log-OR và xử lý dữ liệu thiếu SD", en: "Standardize Hedges' g / Fisher's z and missing-SD conversions", zh: "统一 Hedges' g 或 Fisher's z 并处理缺失统计量转换" }, prompt: { vi: "Cho đề tài Meta-Analysis [TOPIC], hãy xác định: (1) Thước đo hiệu ứng tối ưu (Hedges' g, Fisher's z hay log-OR); (2) Bảng công thức quy đổi từ t, F, p-value, beta hồi quy sang hiệu ứng chung; (3) Cách xử lý tương quan nội bài khi 1 bài có nhiều thước đo.", en: "For a meta-analysis on [TOPIC], specify: (1) the optimal effect-size metric (Hedges' g, Fisher's z, or log-OR); (2) conversion formulas from t/F/p/regression betas; (3) how to handle multiple dependent effects per paper.", zh: "请为元分析 [TOPIC] 制定：(1) 最优效应量指标（Hedges' g / Fisher's z / log-OR）；(2) t/F/p 与回归系数转换公式；(3) 同文多效应量依赖处理方案。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã R CHE + CR2 RVE (`metafor` + `clubSandwich`)", en: "CHE + CR2 RVE R Pipeline", zh: "CHE + CR2 RVE 完整 R 脚本" }, goal: { vi: "Ước lượng chuẩn Pustejovsky & Tipton (2022) kèm Prediction Interval", en: "Run Pustejovsky & Tipton (2022) CHE-RVE with 95% PI", zh: "运行符合 Pustejovsky & Tipton (2022) 的 CHE-RVE 与预测区间" }, prompt: { vi: "Viết script R hoàn chỉnh dùng `metafor` và `clubSandwich` cho đề tài [TOPIC] để: (1) Chạy mô hình CHE-RVE với rho = 0.6; (2) Tính 95% CI, 95% Prediction Interval, I² theo từng tầng và Satterthwaite df; (3) Kiểm định độ nhạy rho = 0.4 và 0.8.", en: "Write a complete R script (`metafor` + `clubSandwich`) for [TOPIC] fitting a CHE-RVE model (rho = 0.6), reporting 95% CI, 95% PI, multilevel I², Satterthwaite df, and rho = 0.4/0.8 sensitivity.", zh: "请为 [TOPIC] 编写完整 R 脚本（`metafor` + `clubSandwich`），拟合 CHE-RVE 模型并输出 95% CI、95% 预测区间、分层 I²、Satterthwaite 自由度及 rho=0.4/0.8 敏感性检验。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Bộ Kiểm định Thiên lệch Xuất bản (Egger / PET-PEESE / Selection)", en: "Multi-Method Publication Bias Suite", zh: "多方法发表偏倚组合检验脚本" }, goal: { vi: "Triangulate thiên lệch xuất bản chuẩn Carter et al. (2019)", en: "Triangulate bias via funnel, PET-PEESE, and selection models", zh: "联合漏斗图、PET-PEESE 与选择模型评估发表偏倚" }, prompt: { vi: "Viết mã R cho đề tài [TOPIC] chạy đồng thời: (1) Contour-enhanced Funnel Plot; (2) Egger's sandwich test (RVE); (3) PET-PEESE; (4) Vevea-Hedges Weight-Function Selection Model (`weightr` hoặc `metafor::selmodel`) và so sánh kết quả.", en: "Write R code for [TOPIC] running: (1) Contour-enhanced Funnel Plot; (2) Egger's RVE sandwich test; (3) PET-PEESE; and (4) a Selection Model (`selmodel`) side-by-side.", zh: "请为 [TOPIC] 编写 R 脚本并行运行轮廓增强漏斗图、Egger RVE 检验、PET-PEESE 与权重选择模型 (`selmodel`)。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Thiết kế Meta-Regression Giải thích Dị biệt (I² cao)", en: "Theory-Driven Moderator Meta-Regression", zh: "理论驱动调节变量元回归" }, goal: { vi: "Tránh đào biến điều tiết (moderator fishing), ưu tiên giả thuyết lý thuyết", en: "Test pre-specified theoretical and methodological moderators", zh: "检验事前理论与方法学调节变量，避免数据挖掘" }, prompt: { vi: "Đề xuất 4 biến điều tiết lý thuyết (context/population) và 3 biến điều tiết phương pháp (study design, published vs. grey, measurement) cho Meta-Regression của đề tài [TOPIC], kèm mã R kiểm định Wald đa biến bằng `clubSandwich::Wald_test`.", en: "Propose 4 theoretical moderators and 3 methodological moderators for [TOPIC], with R code for joint Wald tests via `clubSandwich::Wald_test`.", zh: "请为 [TOPIC] 提出 4 个理论调节变量与 3 个方法调节变量，并附 `clubSandwich::Wald_test` 联合检验 R 代码。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Phân tích Độ nhạy Outlier & Vẽ Orchard Plot Chuẩn Q1", en: "Outlier Diagnostics & Orchard Plot", zh: "离群诊断与顶刊级 Orchard 绘图" }, goal: { vi: "Kiểm tra Cook's distance, Leave-One-Out và trực quan hóa hiện đại", en: "Run leave-one-out checks and render modern Orchard plots", zh: "执行留一敏感性检验并绘制现代 Orchard 图" }, prompt: { vi: "Viết mã R kiểm tra Cook's distance, Leave-One-Out sensitivity theo từng study_id và vẽ biểu đồ Orchard Plot (hiển thị 95% CI + 95% Prediction Interval) cho đề tài [TOPIC].", en: "Write R code for study-level Cook's distance, Leave-One-Out sensitivity, and a publication-ready Orchard Plot showing both 95% CI and 95% Prediction Interval for [TOPIC].", zh: "请为 [TOPIC] 编写研究层级 Cook 距离、留一敏感性及含 95% CI 与 95% 预测区间的 Orchard Plot R 代码。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn Psychological Bulletin / JAP", en: "Reviewer-2 Meta-Analysis Audit", zh: "顶刊审稿人 2 号元分析质询" }, goal: { vi: "Chuẩn bị sẵn câu trả lời cho các chỉ trích về táo-và-cam, RVE và bias", en: "Pre-empt apples-and-oranges, dependency, and bias critiques", zh: "提前化解异质性混合、效应依赖与偏倚质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của JAP/Psychological Bulletin thẩm định bài Meta-Analysis về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (apples-and-oranges heterogeneity, dependent effect sizes, low Satterthwaite df, publication bias, grey literature) và cách phản hồi.", en: "Act as a JAP/Psych Bulletin Reviewer 2 auditing a Meta-Analysis on [TOPIC]. Pose 5 sharp critiques (apples-and-oranges, dependent effects, low df, publication bias, grey lit) with empirical rebuttals.", zh: "请扮演 JAP/Psychological Bulletin 2 号审稿人评审 [TOPIC] 元分析，针对苹果与橘子混并、相依效应、自由度偏低、发表偏倚与灰色文献提出 5 大质疑及回应方案。" } },
    ],
  },

  "bibliometric-analysis": {
    methodSlug: "bibliometric-analysis",
    accent: "sky",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Thư mục (Bibliometric Analysis) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Bibliometric Analysis (Bibliometrix / VOSviewer / OpenAlex) in the AI Era",
      zh: "旗舰专项升级：AI 时代的文献计量分析 (Bibliometrix / VOSviewer) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Bibliometrix/VOSviewer · Kiểm toán Làm sạch & Giải trùng · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Bibliometric Router & R Code · Disambiguation & Rigor Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：文献计量选型与代码 · 数据清洗消歧审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "bibliometric-analysis", label: "Bibliometrics ↗" },
      { slug: "co-citation-analysis", label: "Co-Citation ↗" },
      { slug: "bibliographic-coupling", label: "Bib. Coupling ↗" },
      { slug: "thematic-map-callons-centrality-density", label: "Thematic Map ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Kỹ thuật Mạng & Sinh Mã R", en: "1. Bibliometric Router & R Code", zh: "1. 计量网络选型与代码" },
      auditor: { vi: "2. Kiểm toán Làm sạch, Giải trùng & Chiều sâu", en: "2. Cleaning & Depth Auditor", zh: "2. 清洗消歧与深度审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Cấu trúc tri thức, tiến hóa chủ đề và mặt trận nghiên cứu mới về Trí tuệ Nhân tạo Bền vững (Sustainable AI) giai đoạn 2015–2026",
      en: "Intellectual structure, thematic evolution, and research fronts in Sustainable AI (2015–2026)",
      zh: "2015-2026 年可持续人工智能 (Sustainable AI) 的知识结构、主题演化与前沿图谱",
    },
    auditReportPrefix: "bibliometric-rigor-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Thư mục Chuẩn Donthu et al. (2021) / JBR (Q1)",
      en: "Q1 Bibliometric Analysis Rigor Audit (Donthu et al., 2021)",
      zh: "Q1 文献计量分析严谨性审计报告 (Donthu 等, 2021)",
    },
    routerScenarios: [
      {
        id: "intellectual-fronts",
        label: { vi: "Co-Citation (Quá khứ) + Bibliographic Coupling (Mặt trận Hiện tại)", en: "Co-Citation (Foundations) + Bib. Coupling (Fronts)", zh: "共被引（知识基础）+ 文献耦合（当前前沿）" },
        summary: {
          vi: "Kết hợp cặp đôi vàng chuẩn Donthu et al. (2021): Co-Citation giải mã nền tảng kinh điển, còn Bibliographic Coupling bắt trọn mặt trận nghiên cứu 3–5 năm gần nhất.",
          en: "Gold-standard pairing per Donthu et al. (2021): Co-Citation maps foundational schools while Bibliographic Coupling captures recent 3-5 year research fronts.",
          zh: "遵循 Donthu 等 (2021) 黄金组合：共被引揭示学科奠基流派，文献耦合捕捉近 3-5 年新兴前沿。",
        },
        recommendedEstimator: {
          vi: "Donthu et al. (2021) Pipeline: Scopus+WoS Merge + Thesaurus Disambiguation + Co-Citation + Bib. Coupling + Callon Thematic Map",
          en: "Scopus+WoS Merge + Thesaurus Disambiguation + Co-Citation + Bib. Coupling + Callon Thematic Map",
          zh: "Scopus+WoS 合并清洗 + 词表消歧 + 共被引 + 文献耦合 + Callon 战略坐标图",
        },
        robustnessPair: {
          vi: "Bắt buộc kèm Tổng hợp Nội dung Sâu (Hybrid Bibliometric-Content Review) trên top bài đại diện mỗi cụm — không dừng ở đếm tần suất",
          en: "Mandatory deep content synthesis of anchor papers per cluster (Hybrid Bibliometric-SLR) — never stop at raw counts",
          zh: "必须对每个聚类核心代表文献进行深度内容综合（计量+内容混合综述），绝不止步于频次罗列",
        },
        rationale: {
          vi: "Các tạp chí Q1 hiện nay desk-reject hàng loạt bài 'bấm nút VOSviewer/Biblioshiny thuần túy'. Phải chứng minh làm sạch từ điển đồng nghĩa (thesaurus), giải trùng tên tác giả và chuyển hóa cụm mạng thành khung lý thuyết.",
          en: "Q1 journals routinely desk-reject 'push-button VOSviewer' papers. Winning studies combine rigorous thesaurus cleaning with deep theoretical synthesis of each cluster.",
          zh: "顶刊已普遍直接拒稿“一键出图式”文献计量论文；高水平研究必须具备严谨词表消歧与聚类深度理论提炼。",
        },
        pitfallWarning: {
          vi: "Để nguyên từ khóa trùng nghĩa ('AI', 'artificial intelligence', 'A.I.') hay số ít/số nhiều làm méo mó hoàn toàn mạng đồng xuất hiện.",
          en: "Leaving unmerged synonyms ('AI', 'artificial intelligence', 'A.I.') or singular/plural duplicates in keyword networks.",
          zh: "未合并同义词（如 AI 与 artificial intelligence）或单复数即直接画共现图，导致聚类严重失真。",
        },
        glossaryLinks: [
          { slug: "co-citation-analysis", label: "Co-Citation ↗" },
          { slug: "bibliographic-coupling", label: "Bib. Coupling ↗" },
          { slug: "thematic-map-callons-centrality-density", label: "Thematic Map ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (bibliometrix Clean Merge + Thematic Map)",
            code: `# Q1 Bibliometric Pipeline (Donthu et al., 2021)
library(bibliometrix)

# 1. Import & cleanly merge Scopus + WoS without duplicates
S <- convert2df("scopus.bib", dbsource = "scopus", format = "bibtex")
W <- convert2df("wos.bib", dbsource = "wos", format = "bibtex")
M <- mergeDbSources(S, W, remove.duplicated = TRUE)

# 2. Apply mandatory keyword synonym thesaurus before mapping
synonyms <- c("artificial intelligence; ai; a.i.",
              "large language models; llm; llms; generative ai")
Map <- thematicMap(M, field = "DE", n = 250, minfreq = 5,
                   synonyms = synonyms, stemming = FALSE)
plot(Map$map)

# 3. Bibliographic Coupling for Recent Research Fronts (last 4 years)
M_recent <- subset(M, PY >= 2022)
Net_bc <- biblioNetwork(M_recent, analysis = "coupling", network = "references", sep = ";")`,
          },
          {
            id: "python",
            label: "Python (OpenAlex API + Thesaurus Cleaning)",
            code: `# Clean keyword normalization & thesaurus export for VOSviewer
import pandas as pd

THESAURUS = {
    "ai": "artificial intelligence",
    "llms": "large language model",
    "large language models": "large language model",
    "esg performance": "esg",
}
# Export VOSviewer-compatible thesaurus_terms.txt (label<TAB>replace by)
pd.DataFrame(list(THESAURUS.items()), columns=["label", "replace by"]).to_csv(
    "thesaurus_terms.txt", sep="\\t", index=False
)`,
          },
        ],
      },
      {
        id: "hybrid-biblio-tccm",
        label: { vi: "Hybrid Bibliometric + Content Review (TCCM / Future Agenda)", en: "Hybrid Bibliometric + Content Review", zh: "文献计量 + 深度内容混合综述" },
        summary: {
          vi: "Dùng Bibliometrics làm kính viễn vọng (macro structure: 500–2,000 bài) kết hợp Content Analysis làm kính hiển vi (50–80 bài trụ cột của các cụm mới nổi).",
          en: "Uses bibliometrics as a macro telescope (500–2,000 papers) paired with deep content reading of 50–80 anchor papers in emergent clusters.",
          zh: "以文献计量作为宏观望远镜（500-2000 篇），结合对前沿聚类 50-80 篇核心文献的微观深度精读。",
        },
        recommendedEstimator: {
          vi: "Macro Performance & Science Mapping + Micro Content Synthesis of Top-Cited & Recent-Front Cluster Papers",
          en: "Macro Science Mapping + Micro Content Synthesis of Cluster Anchor Papers",
          zh: "宏观科学图谱映射 + 聚类核心锚点文献微观精读综合",
        },
        robustnessPair: {
          vi: "Định chuẩn trích dẫn theo tuổi bài báo (Normalized Citations / FWCI) để không thiên vị bài cũ khi nhận diện bài đột phá mới",
          en: "Use age-normalized citations (FWCI / citations per year) so recent breakthrough papers are not overshadowed by old classics",
          zh: "采用年龄标准化引文率 (FWCI/年均被引)，防止近期突破性文献被早期经典淹没",
        },
        rationale: {
          vi: "Kết hợp vĩ mô + vi mô giải quyết triệt để điểm yếu 'chỉ đếm số mà không hiểu nội dung' của thư mục học cổ điển.",
          en: "Bridging macro clusters with micro close-reading eliminates the classic critique that bibliometrics counts papers without reading them.",
          zh: "宏微观结合彻底解决传统文献计量“只计数不读文”的致命软肋。",
        },
        pitfallWarning: {
          vi: "Chỉ liệt kê Top 10 tác giả/quốc gia/tạp chí dài hàng trang giấy mà không giải thích ý nghĩa khoa học hay khoảng trống lý thuyết.",
          en: "Filling pages with descriptive Top-10 author/country/journal tables devoid of conceptual insight.",
          zh: "通篇堆砌前十作者、国家与期刊排名表，缺乏实质理论洞察与研究空白提炼。",
        },
        glossaryLinks: [
          { slug: "bibliometric-analysis", label: "Bibliometrics ↗" },
          { slug: "vosviewer-software", label: "VOSviewer ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Hybrid Cluster-to-Agenda Blueprint",
            code: `# HYBRID BIBLIOMETRIC-CONTENT SYNTHESIS TABLE: [TOPIC]
| Cluster (Coupling) | n Papers | Mean Year | Normalized Cit. | Core Theoretical Lens | Dominant Methods | Verified Research Gaps |
|---|---|---|---|---|---|---|
| C1: AI Governance | 142 | 2024.1 | 18.4/yr | Institutional Theory | Case / Policy | Lack of longitudinal audit metrics |`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "corpus_n",
        kind: "number",
        label: { vi: "Quy mô tập dữ liệu thư mục sau lọc (Final Corpus N)", en: "Final Cleaned Bibliometric Corpus Size (N)", zh: "清洗后最终文献计量样本量 (N)" },
        min: 30,
        max: 5000,
        step: 20,
        defaultValue: 680,
        benchmarkLabel: "N >= 300–500 (Donthu et al., 2021)",
        evaluate: (v) =>
          v >= 300
            ? { status: "pass", note: { vi: "Quy mô lý tưởng cho phân tích thư mục (Donthu et al., 2021): quá lớn để đọc thủ công toàn bộ nhưng đủ dày để phân cụm mạng ổn định.", en: "Ideal bibliometric scale (>= 300): justifies algorithmic science mapping with stable clusters.", zh: "样本量非常理想（>= 300），充分论证采用文献计量图谱的必要性且聚类稳定。" } }
            : v >= 150
              ? { status: "warn", note: { vi: "Quy mô hơi nhỏ (150–299): bắt buộc kết hợp Content Analysis sâu (Hybrid Review) nếu không dễ bị hỏi 'sao không làm SLR?'", en: "Borderline small (150-299): pair with deep content review so reviewers don't demand a standard SLR.", zh: "样本偏小（150-299）：须结合深度内容综合，否则易被质疑为何不做传统 SLR。" } }
              : { status: "fail", note: { vi: "Quá nhỏ (< 150 bài): không phù hợp Bibliometric Analysis thuần túy — hãy chuyển sang SLR!", en: "Too small (< 150 papers): switch to a full Systematic Literature Review instead.", zh: "样本过小（< 150 篇）：不适合纯文献计量，建议改做系统文献综述！" } },
      },
      {
        id: "thesaurus_clean",
        kind: "boolean",
        label: { vi: "Đã xây dựng tệp Thesaurus gộp từ đồng nghĩa & giải trùng tên tác giả", en: "Keyword Synonym Thesaurus & Author Disambiguation Applied", zh: "已建立同义词消歧词表 (Thesaurus) 并处理作者重名" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Q1 Cleaning",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đảm bảo chất lượng mạng sạch, tránh tách đôi khái niệm và sai lệch độ trung tâm.", en: "Ensures clean network topology and accurate centrality/cluster metrics.", zh: "保障网络拓扑干净与中心度指标准确。" } }
            : { status: "fail", note: { vi: "Chưa làm sạch thesaurus: lỗi số 1 khiến biểu đồ VOSviewer bị bác ngay vòng kiểm tra đầu!", en: "Skipping thesaurus cleaning is the #1 flaw causing immediate VOSviewer rejection.", zh: "未做词表消歧是文献计量图谱被首轮拒稿的头号硬伤！" } },
      },
      {
        id: "hybrid_content",
        kind: "boolean",
        label: { vi: "Có Đọc sâu Nội dung (Micro Content Synthesis) các bài trụ cột từng cụm", en: "Deep Content Synthesis of Anchor Papers per Cluster Included", zh: "已对各聚类核心代表文献开展深度内容精读综合" },
        defaultValue: true,
        benchmarkLabel: "Required to Beat Desk-Reject",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Vượt xa mức 'bấm nút vẽ hình': chuyển hóa cụm mạng thành đóng góp lý thuyết và lộ trình tương lai thực chất.", en: "Transcends push-button bibliometrics into genuine theoretical and agenda-setting value.", zh: "超越一键画图，实现实质性理论梳理与未来议程贡献。" } }
            : { status: "fail", note: { vi: "Chỉ mô tả bảng đếm & hình vẽ: tỷ lệ desk-reject ở tạp chí Q1 hiện nay lên tới > 90%!", en: "Purely descriptive count tables and plots face > 90% desk-rejection at Q1 journals.", zh: "仅堆砌频次表与可视化图目前在顶刊的直接拒稿率超过 90%！" } },
      },
      {
        id: "age_norm_cit",
        kind: "boolean",
        label: { vi: "Đã dùng Trích dẫn Chuẩn hóa theo Năm (Citations/Year hoặc FWCI) + Bib. Coupling", en: "Age-Normalized Citations & Bibliographic Coupling Included", zh: "已报告年均标准化引文率与文献耦合（捕捉最新前沿）" },
        defaultValue: true,
        benchmarkLabel: "Modern Q1 Standard",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Khắc phục hoàn toàn thiên lệch thời gian (age bias) của tổng trích dẫn thô.", en: "Neutralizes publication-age bias inherent in raw citation counts.", zh: "有效消除原始总被引次数偏向老文献的时间偏误。" } }
            : { status: "warn", note: { vi: "Nên bổ sung Bibliographic Coupling và Citations/Year để không bỏ sót các nghiên cứu AI đột phá 2024–2026.", en: "Add Bibliographic Coupling and Citations/Year to capture recent 2024-2026 breakthroughs.", zh: "建议补充文献耦合与年均被引率以捕捉近两年突破性研究。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI bịa số liệu trích dẫn, h-index hay tên bài báo trong cụm", en: "No LLM-Estimated Citations, H-Index, or Cluster Counts", zh: "严禁由 LLM 估算被引次数、H 指数或聚类文献数" }, detail: { vi: "Mọi chỉ số thư mục bắt buộc xuất trực tiếp từ `bibliometrix`, VOSviewer, CiteSpace hoặc OpenAlex/Scopus.", en: "All bibliometric indicators must come strictly from software outputs on verified database exports.", zh: "所有计量指标必须严格来自正规软件对数据库导出文件的计算结果。" } },
      { zone: "red", title: { vi: "Cấm nộp bài 'bấm nút VOSviewer' mô tả Top 10 tác giả/quốc gia hời hợt", en: "No Push-Button Descriptive Top-10 Ranking Papers", zh: "严禁撰写仅罗列前十排名的流水账计量文章" }, detail: { vi: "Không dùng AI viết văn mô tả lặp đi lặp lại các bảng đếm tần suất mà thiếu phân tích lý thuyết sâu.", en: "Never pad manuscripts with AI-narrated recitations of country/author count tables.", zh: "切忌用 AI 对国家/作者频次表做毫无洞察的机械复述。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua bước kiểm tra thủ công các bài nhiễu ngoài chủ đề (Off-Topic Noise)", en: "No Skipping Manual Off-Topic Filtering", zh: "严禁跳过人工排查偏题噪声文献步骤" }, detail: { vi: "Tìm từ khóa rộng luôn lẫn 10–30% bài sai ngành; phải rà soát loại bỏ trước khi dựng mạng.", en: "Broad queries inevitably pull 10-30% off-topic records that must be pruned before network mapping.", zh: "宽泛检索式常混入 10-30% 跨界噪声文献，绘图前必须人工清洗。" } },
      { zone: "yellow", title: { vi: "Dùng AI tạo bản nháp tệp Thesaurus gộp từ khóa đồng nghĩa", en: "AI-Drafted Keyword Synonym Thesaurus", zh: "AI 辅助起草关键词同义词消歧表" }, detail: { vi: "Đưa danh sách 200 từ khóa tần suất cao cho AI đề xuất nhóm gộp (số ít/nhiều, viết tắt), rồi tác giả duyệt 100% trước khi nạp vào VOSviewer/Bibliometrix.", en: "Feed top-200 raw keywords to AI for synonym grouping, then manually approve every merge rule.", zh: "将高频关键词交由 AI 归并单复数与缩写，由作者 100% 审核后导入软件。" } },
      { zone: "yellow", title: { vi: "Gợi ý đặt tên cụm mạng (Cluster Labeling) từ tiêu đề/tóm tắt bài trụ cột", en: "Cluster Naming & Theme Synthesis Assistance", zh: "基于核心文献标题/摘要辅助提炼聚类命名" }, detail: { vi: "Sau khi thuật toán phân cụm xong, dùng AI hỗ trợ đối chiếu 15 bài trọng tâm nhất mỗi cụm để tinh chỉnh tên cụm sắc nét.", en: "After algorithmic clustering, use AI to cross-read the top-15 anchor abstracts per cluster to sharpen labels.", zh: "算法聚类后借助 AI 辅助对照各聚类前 15 篇核心摘要以提炼精准命名。" } },
      { zone: "yellow", title: { vi: "Kết hợp BERTopic / Embeddings song song với Co-Word Network", en: "Hybrid BERTopic + Co-Word Cross-Validation", zh: "BERTopic 语义主题与共词网络交叉验证" }, detail: { vi: "So sánh cụm từ khóa tác giả (author keywords) với cụm ngữ nghĩa từ tóm tắt để phát hiện chủ đề ẩn chưa có từ khóa chuẩn.", en: "Cross-check author-keyword clusters against abstract-level semantic embeddings to catch nascent themes.", zh: "将作者关键词聚类与摘要语义聚类对照，发现尚未定名的新兴主题。" } },
      { zone: "green", title: { vi: "Sinh mã R `bibliometrix` gộp Scopus + WoS & vẽ Callon Thematic Map", en: "Reproducible `bibliometrix` R Pipelines", zh: "可复现 `bibliometrix` 合并与绘图脚本" }, detail: { vi: "Tự động hóa khâu gộp dữ liệu đa nguồn, khử trùng lặp, áp dụng thesaurus và xuất đồ thị độ phân giải cao.", en: "Automate multi-database merging, thesaurus cleaning, and high-DPI network/thematic figures.", zh: "自动化多库合并、词表清洗与高清战略坐标图输出。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist Donthu et al. (2021, JBR)", en: "Donthu et al. (2021) JBR Compliance Audit", zh: "Donthu 等 (2021) JBR 规范自查" }, detail: { vi: "Đảm bảo cân bằng giữa Performance Analysis, Science Mapping và Enrichment (Network metrics).", en: "Verify balanced coverage of performance analysis, science mapping, and network enrichment.", zh: "核查绩效分析、科学图谱与网络指标增强三部分的完整平衡。" } },
      { zone: "green", title: { vi: "Tài liệu hóa gói tái lập (Query + Thesaurus + R Script)", en: "Replication Package (Query + Thesaurus + Script)", zh: "复现包整理（检索式+消歧表+脚本）" }, detail: { vi: "Đóng gói file `thesaurus_terms.txt` và script R để nộp kèm Online Appendix tăng uy tín mạnh với Reviewer.", en: "Package `thesaurus_terms.txt` and R scripts as an Online Appendix to impress reviewers.", zh: "将消歧词表与 R 脚本打包作为网络附录提交，大幅提升审稿信任度。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu phân tích thư mục này tuân thủ quy trình Donthu et al. (2021) trên dữ liệu xuất trực tiếp từ Scopus/WoS, xử lý bằng R (`bibliometrix`) và VOSviewer kèm tệp giải trùng từ khóa (thesaurus) công khai. AI chỉ hỗ trợ đề xuất nhóm từ khóa đồng nghĩa (được tác giả duyệt 100%) và sinh mã R; mọi chỉ số mạng và tổng hợp nội dung các cụm đều do nhóm tác giả thực hiện.",
      en: "This bibliometric study followed Donthu et al. (2021) on verified Scopus/WoS exports analyzed via R (`bibliometrix`) and VOSviewer with a published synonym thesaurus. AI tools were restricted to preliminary synonym grouping (100% author-verified) and R scripting; all metrics and cluster syntheses were performed by the authors.",
      zh: "本文献计量研究遵循 Donthu 等 (2021) 流程，基于 Scopus/WoS 原始导出数据，在 R (`bibliometrix`) 与 VOSviewer 中配合公开消歧词表完成分析。AI 仅用于辅助初拟同义词归并（经作者 100% 审定）与 R 脚本编写；全部网络指标与聚类内容综合均由作者完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Chiến lược Truy vấn & Kiểm tra Độ Sạch Corpus", en: "Search Strategy & Corpus Hygiene", zh: "检索策略与语料清洗规范" }, goal: { vi: "Xây dựng tập dữ liệu 400–2,000 bài sạch, không nhiễm bài ngoài ngành", en: "Curate a clean 400-2,000 paper corpus free of cross-field noise", zh: "构建干净、无跨界噪声的 400-2000 篇计量语料" }, prompt: { vi: "Cho đề tài phân tích thư mục [TOPIC], hãy viết chuỗi truy vấn Scopus & WoS sắc nét, quy tắc lọc loại bài (chỉ giữ peer-reviewed articles/reviews, giới hạn lĩnh vực) và quy trình kiểm tra ngẫu nhiên 100 bài để đo tỷ lệ nhiễu (off-topic noise rate).", en: "For a bibliometric study on [TOPIC], craft precise Scopus & WoS queries, document-type/subject filters, and a 100-paper random audit to estimate off-topic noise.", zh: "请为文献计量主题 [TOPIC] 撰写精确的 Scopus 与 WoS 检索式、文献类型与学科过滤规则，以及 100 篇随机抽样噪声率核查流程。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Xây dựng Tệp Thesaurus Giải trùng Từ khóa & Tác giả", en: "Keyword Thesaurus & Disambiguation", zh: "关键词消歧词表与作者规范化" }, goal: { vi: "Tạo file `thesaurus_terms.txt` chuẩn VOSviewer & `bibliometrix`", en: "Build a clean VOSviewer/bibliometrix synonym thesaurus", zh: "构建标准 VOSviewer/bibliometrix 同义词消歧表" }, prompt: { vi: "Hãy tạo khung tệp `thesaurus_terms.txt` (2 cột: label, replace by) mẫu gồm 20 cặp từ đồng nghĩa/viết tắt/số ít-nhiều thường gặp nhất trong lĩnh vực [TOPIC] để nạp vào VOSviewer và `bibliometrix`.", en: "Create a starter 20-pair `thesaurus_terms.txt` (label, replace by) covering common acronyms, singular/plural forms, and spelling variants in [TOPIC] for VOSviewer and `bibliometrix`.", zh: "请为 [TOPIC] 生成包含 20 组高频缩写、单复数与拼写变体的 `thesaurus_terms.txt` 初始消歧模板。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã R `bibliometrix` Gộp Dữ liệu & Vẽ Thematic Map", en: "Full `bibliometrix` R Pipeline", zh: "完整 `bibliometrix` 合并与图谱代码" }, goal: { vi: "Chạy đồng bộ Co-Citation, Bibliographic Coupling và Callon Thematic Map", en: "Run Co-Citation, Bib. Coupling, and Callon Thematic Map in R", zh: "在 R 中同步运行共被引、文献耦合与战略坐标图" }, prompt: { vi: "Viết script R `bibliometrix` hoàn chỉnh cho đề tài [TOPIC] để: (1) gộp Scopus + WoS và khử trùng lặp; (2) áp dụng danh sách synonyms; (3) vẽ Callon Thematic Map (Motor, Niche, Basic, Emerging/Declining); (4) phân tích Bibliographic Coupling giai đoạn 2022–2026.", en: "Write a complete `bibliometrix` R script for [TOPIC] to merge Scopus+WoS, apply synonyms, plot Callon's Thematic Map, and run 2022-2026 Bibliographic Coupling.", zh: "请为 [TOPIC] 编写完整 `bibliometrix` R 脚本，完成 Scopus+WoS 合并去重、应用同义词表、绘制 Callon 战略坐标图及 2022-2026 年文献耦合分析。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Thiết kế Ma trận Hybrid (Macro Network -> Micro Content)", en: "Macro-to-Micro Hybrid Synthesis Table", zh: "宏观网络至微观内容混合综合表" }, goal: { vi: "Vượt qua bẫy 'bấm nút vẽ hình' bằng đọc sâu 10–15 bài trụ cột mỗi cụm", en: "Pair each bibliometric cluster with deep anchor-paper synthesis", zh: "将每个聚类与 10-15 篇核心文献精读深度结合" }, prompt: { vi: "Thiết kế bảng tổng hợp Hybrid Bibliometric-Content cho đề tài [TOPIC]: với mỗi cụm Bibliographic Coupling, xác định tiêu chí chọn 10 bài đại diện (dựa trên Normalized Citations + Total Link Strength) và 5 chiều nội dung cần đọc sâu để rút ra khoảng trống.", en: "Design a Hybrid Bibliometric-Content table for [TOPIC]: specify how to select 10 anchor papers per cluster (Normalized Citations + Link Strength) and 5 conceptual dimensions to synthesize.", zh: "请为 [TOPIC] 设计计量-内容混合综合表：界定按标准化被引与连接强度筛选每聚类 10 篇锚点文献的标准及 5 个精读综合维度。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Xây dựng Lộ trình Nghiên cứu Tương lai Theo Từng Cụm", en: "Cluster-Anchored Future Research Agenda", zh: "锚定各聚类的未来研究议程" }, goal: { vi: "Biến các chủ đề Emerging/Niche thành câu hỏi nghiên cứu cụ thể có thể kiểm định", en: "Convert Emerging/Niche themes into concrete testable RQs", zh: "将新兴/边缘主题转化为具体可检验研究问题" }, prompt: { vi: "Dựa trên 4 góc phần tư của Callon Thematic Map (Motor, Basic, Niche, Emerging) cho đề tài [TOPIC], hãy hướng dẫn cách viết mục 'Future Research Agenda' gồm 4 chủ đề ưu tiên kèm câu hỏi nghiên cứu và phương pháp đề xuất.", en: "Using Callon's 4 Thematic Map quadrants for [TOPIC], outline a 'Future Research Agenda' with 4 priority streams, concrete RQs, and recommended empirical methods.", zh: "基于 Callon 战略坐标图四象限，为 [TOPIC] 规划 4 条优先未来研究路径、具体研究问题及建议实证方法。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JBR / Scientometrics", en: "Reviewer-2 Bibliometrics Audit", zh: "JBR / Scientometrics 审稿人质询" }, goal: { vi: "Chặn trước 5 lý do desk-reject phổ biến nhất của bài phân tích thư mục", en: "Pre-empt the top 5 desk-reject triggers for bibliometric papers", zh: "提前应对文献计量论文 5 大直接拒稿雷区" }, prompt: { vi: "Đóng vai Reviewer 2 của Journal of Business Research (JBR) thẩm định bài Bibliometric Analysis về [TOPIC]. Nêu 5 chỉ trích sắc bén nhất (quá mô tả kiểu bấm nút, chưa làm sạch thesaurus, thiên lệch tuổi bài báo, thiếu đóng góp lý thuyết mới) và cách khắc phục.", en: "Act as a JBR Reviewer 2 auditing a bibliometric paper on [TOPIC]. Raise 5 sharpest critiques (push-button descriptiveness, dirty thesaurus, citation age bias, weak theory agenda) and exact fixes.", zh: "请扮演 JBR 2 号审稿人评审 [TOPIC] 文献计量稿件，针对流水账描述、词表未清洗、引文年龄偏误与缺理论贡献提出 5 大质疑及改进方案。" } },
    ],
  },
};
