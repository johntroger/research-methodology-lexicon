import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const QUALITATIVE_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "case-study-research": {
    methodSlug: "case-study-research",
    accent: "violet",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Nghiên cứu Tình huống (Case Study) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Case Study Research (Yin / Eisenhardt) in the AI Era",
      zh: "旗舰专项升级：AI 时代的案例研究法 (Yin / Eisenhardt) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Case Study & Khung Mã hóa · Kiểm toán Yin/Triangulation · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Case Design Router · Yin/Triangulation Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：案例设计选型 · Yin/三角验证审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "case-study", label: "Case Study ↗" },
      { slug: "theoretical-sampling", label: "Theoretical Sampling ↗" },
      { slug: "triangulation", label: "Triangulation ↗" },
      { slug: "trustworthiness", label: "Trustworthiness ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Thiết kế Case & Khung Giao thức", en: "1. Case Router & Protocol", zh: "1. 案例设计与协议" },
      auditor: { vi: "2. Kiểm toán Yin & Chuỗi Bằng chứng", en: "2. Rigor & Evidence Auditor", zh: "2. 效度与证据链审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Cách các doanh nghiệp sản xuất SME tái cấu trúc chuỗi cung ứng xanh dưới áp lực CBAM châu Âu",
      en: "How manufacturing SMEs reconfigure green supply chains under EU CBAM compliance pressure",
      zh: "制造型中小企业如何在欧盟碳边境调节机制压力下重构绿色供应链",
    },
    auditReportPrefix: "case-study-rigor-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Độ tin cậy Nghiên cứu Tình huống (Yin / Eisenhardt)",
      en: "Q1 Case Study Rigor & Chain-of-Evidence Audit (Yin / Eisenhardt)",
      zh: "Q1 案例研究严谨性与证据链审计报告",
    },
    routerScenarios: [
      {
        id: "eisenhardt-multi",
        label: { vi: "Multiple-Case Theory Building (Eisenhardt, 4–10 Cases)", en: "Multiple-Case Theory Building (Eisenhardt, 4–10 Cases)", zh: "多案例理论构建 (Eisenhardt 4-10 案例)" },
        summary: {
          vi: "Chọn mẫu phân cực (polar types: thành công vs. thất bại) để xây dựng mệnh đề lý thuyết tổng quát hóa phân tích.",
          en: "Theoretical polar-type sampling (high vs. low performers) to induce testable theoretical propositions via replication logic.",
          zh: "采用极化理论抽样（成功 vs 失败），通过复制逻辑归纳可检验的理论命题。",
        },
        recommendedEstimator: {
          vi: "Eisenhardt (1989, 2021) Polar-Type Multiple-Case + Cross-Case Replication Matrix",
          en: "Eisenhardt (1989, 2021) Polar-Type Multiple-Case + Cross-Case Replication Matrix",
          zh: "Eisenhardt 极化多案例设计 + 跨案例复制对比矩阵",
        },
        robustnessPair: {
          vi: "Tam giác hóa dữ liệu (Phỏng vấn + Hồ sơ lưu trữ + Quan sát) + Bảng trích dẫn gốc (Power Quotes) & Rival Explanations",
          en: "Multi-source triangulation (Interviews + Archives + Observation) + Rival Explanation Testing",
          zh: "多源三角互证（访谈+档案+观察）+ 竞争性解释检验",
        },
        rationale: {
          vi: "Số lượng 4–10 tình huống cân bằng giữa độ sâu cơ chế và sức mạnh so sánh chéo. Dùng logic tái lập (literal & theoretical replication) chứ không phải logic chọn mẫu thống kê.",
          en: "4–10 cases balance mechanism depth with cross-case replication power. Generalization is analytic (to theory), never statistical.",
          zh: "4-10 个案例在机制深度与跨案例复制力之间取得平衡，追求分析性推广而非统计推广。",
        },
        pitfallWarning: {
          vi: "Mô tả từng trường hợp rời rạc như báo cáo tư vấn mà không rút ra bảng so sánh chéo và mệnh đề lý thuyết (Propositions).",
          en: "Writing descriptive case narratives without a structured cross-case display or explicit theoretical propositions.",
          zh: "仅平铺直叙各案例故事，缺乏跨案例证据矩阵与明确理论命题。",
        },
        glossaryLinks: [
          { slug: "theoretical-sampling", label: "Theoretical Sampling ↗" },
          { slug: "triangulation", label: "Triangulation ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Cross-Case Matrix Protocol",
            code: `# Q1 EISENHARDT MULTIPLE-CASE PROTOCOL: [TOPIC]
1. Sampling Design (Polar Types):
   - High-adaptation cases (n = 3-4) vs. Low-adaptation / stalled cases (n = 3-4)
   - Hold industry/region constant to isolate focal theoretical mechanism.
2. Triangulation Sources per Case:
   - Semi-structured interviews (Executive + Middle Manager + Operations; 5-8 per case)
   - Archival records (Annual reports, ESG filings, internal memos, press releases)
   - Direct observation / site visit field notes
3. Cross-Case Display Columns:
   | Case ID | Polar Type | Trigger Event | Mechanism A (Verbatim Quote + Doc ID) | Outcome | Rival Check |
4. AI-Assisted Audit Rule:
   - De-identify transcripts locally before any LLM summarization.
   - Require exact [Interview_ID:Line] citation for every cell in the matrix.`,
          },
          {
            id: "python",
            label: "Python (Local De-identification)",
            code: `# Local PII Scrubbing Before Any AI/LLM Analysis (Zero External Leakage)
import re, pathlib

PII_MAP = {
    r"\\b(Company Alpha|Cong ty A)\\b": "[FIRM_01]",
    r"\\b(Nguyen Van A|John Doe)\\b": "[EXEC_01]",
    r"[\\w.-]+@[\\w.-]+": "[EMAIL_REDACTED]",
}

def scrub_transcript(text: str) -> str:
    for pattern, token in PII_MAP.items():
        text = re.sub(pattern, token, text, flags=re.IGNORECASE)
    return text`,
          },
        ],
      },
      {
        id: "yin-single",
        label: { vi: "Single-Case Revelatory / Longitudinal (Yin / Langley)", en: "Single-Case Revelatory / Longitudinal (Yin / Langley)", zh: "单案例启示性/纵向过程研究 (Yin / Langley)" },
        summary: {
          vi: "Theo dõi sâu một tổ chức điển hình hiếm có qua nhiều giai đoạn thời gian (Temporal Bracketing) để giải mã tiến trình biến đổi.",
          en: "Deep longitudinal tracking of a rare, revelatory organization across distinct phases using Langley's temporal bracketing.",
          zh: "深度纵向追踪单个罕见或极具启示性的组织，运用 Langley 时间分段法剖析演进过程。",
        },
        recommendedEstimator: {
          vi: "Yin (2018) Revelatory Single-Case + Langley (1999) Temporal Bracketing & Event Timeline",
          en: "Yin (2018) Revelatory Single-Case + Langley (1999) Temporal Bracketing & Process Map",
          zh: "Yin 启示性单案例 + Langley 时间分段与过程事件图谱",
        },
        robustnessPair: {
          vi: "Đối chiếu hồi tưởng phỏng vấn với tài liệu thời gian thực (real-time archives) để khử thiên lệch hồi cố (retrospective bias)",
          en: "Cross-check retrospective interviews against real-time archival records to neutralize hindsight bias",
          zh: "将回溯访谈与实时档案交叉核对，消除事后回忆偏误",
        },
        rationale: {
          vi: "Single-case chỉ được tạp chí Q1 (AMJ, ASQ, SMJ) chấp nhận khi bối cảnh thật sự hiếm/bộc lộ rõ cơ chế (revelatory) và có chuỗi dữ liệu dọc dày đặc.",
          en: "Top journals (AMJ, ASQ, SMJ) accept single-case studies only when the setting is unusually revelatory and backed by dense longitudinal evidence.",
          zh: "顶刊仅在研究情境极为罕见且具备高密度纵向数据时才接受单案例研究。",
        },
        pitfallWarning: {
          vi: "Chỉ dựa vào phỏng vấn hồi tưởng sau sự kiện mà thiếu tài liệu lưu trữ theo mốc thời gian thực.",
          en: "Relying purely on post-hoc retrospective interviews without contemporaneous archival timestamps.",
          zh: "完全依赖事后追忆访谈而缺乏同期实时档案佐证。",
        },
        glossaryLinks: [
          { slug: "case-study", label: "Case Study ↗" },
          { slug: "member-checking", label: "Member Checking ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Temporal Bracketing Template",
            code: `# LONGITUDINAL SINGLE-CASE EVENT LOG: [TOPIC]
Phase 1 (T0 - T1): Pre-shock Equilibrium -> Archival evidence + Baseline interviews
Phase 2 (T1 - T2): Crisis / Trigger -> Real-time meeting minutes + Press logs
Phase 3 (T2 - T3): Reconfiguration -> Operational KPIs + Stakeholder interviews
Phase 4 (T3 - T4): Institutionalization -> Member-checking validation memo`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "sources_count",
        kind: "number",
        label: { vi: "Số nguồn dữ liệu độc lập tam giác hóa (Triangulation Sources)", en: "Independent Triangulation Data Sources", zh: "独立三角互证数据来源数量" },
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 3,
        benchmarkLabel: ">= 3 sources",
        evaluate: (v) =>
          v >= 3
            ? { status: "pass", note: { vi: "Đạt chuẩn Yin/Eisenhardt: kết hợp phỏng vấn, tài liệu lưu trữ và quan sát/dữ liệu thứ cấp.", en: "Meets Yin/Eisenhardt standard: interviews, archival documents, and observation/secondary records.", zh: "符合 Yin/Eisenhardt 标准：访谈、档案与观察多源互证。" } }
            : v === 2
              ? { status: "warn", note: { vi: "Nên bổ sung nguồn thứ 3 (như tài liệu nội bộ, báo cáo công khai hoặc phỏng vấn bên liên quan ngoài) để khử thiên lệch tự báo cáo.", en: "Add a 3rd independent source (archival filings or external stakeholders) to curb self-report bias.", zh: "建议补充第 3 类独立数据来源以降低自陈偏误。" } }
              : { status: "fail", note: { vi: "Chỉ có 1 nguồn dữ liệu (mono-source): không đạt yêu cầu tam giác hóa của tạp chí Q1!", en: "Single-source evidence fails Q1 triangulation standards.", zh: "单一数据来源无法通过 Q1 案例研究的三角互证审查！" } },
      },
      {
        id: "interviews_n",
        kind: "number",
        label: { vi: "Tổng số cuộc phỏng vấn sâu (Semi-Structured Interviews)", en: "Total In-Depth Interviews Conducted", zh: "深度半结构化访谈总数" },
        min: 5,
        max: 80,
        step: 1,
        defaultValue: 28,
        benchmarkLabel: ">= 20–30 interviews",
        evaluate: (v) =>
          v >= 25
            ? { status: "pass", note: { vi: "Độ dày dữ liệu phỏng vấn vững chắc cho bài báo Q1 (AMJ/SMJ/JMS).", en: "Strong interview depth suitable for top management journals.", zh: "访谈样本厚度充足，达到顶刊标准。" } }
            : v >= 15
              ? { status: "warn", note: { vi: "Chấp nhận được nếu kèm khối lượng tài liệu lưu trữ dọc rất dày; cân nhắc phỏng vấn thêm đa cấp bậc.", en: "Acceptable if paired with rich archival data; consider adding multi-level informants.", zh: "若配套档案极为丰富则可接受，建议补充多层级受访者。" } }
              : { status: "fail", note: { vi: "Dữ liệu phỏng vấn quá mỏng (< 15): khó chứng minh độ bão hòa lý thuyết.", en: "Thin interview base (< 15): difficult to defend theoretical saturation.", zh: "访谈数量过少（< 15）：难以论证理论饱和。" } },
      },
      {
        id: "chain_evidence",
        kind: "boolean",
        label: { vi: "Đã thiết lập Case Protocol, Chuỗi bằng chứng & Member Checking", en: "Case Protocol, Chain of Evidence & Member Checking Verified", zh: "已建立案例方案、证据链与受访者核验" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Yin, 2018)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn minh bạch: phản biện có thể truy ngược mọi mệnh đề về đúng trích dẫn gốc.", en: "Full audit trail: reviewers can trace every proposition back to verbatim evidence.", zh: "审计追踪完整：审稿人可将每条命题回溯至原始证据。" } }
            : { status: "fail", note: { vi: "Thiếu chuỗi bằng chứng hoặc kiểm chứng thành viên (member checking): dễ bị bác vì thiếu độ tin cậy.", en: "Missing chain of evidence or member checking weakens trustworthiness severely.", zh: "缺少证据链或受访者核验将严重削弱可信度。" } },
      },
      {
        id: "pii_scrubbed",
        kind: "boolean",
        label: { vi: "Đã ẩn danh hóa hoàn toàn (PII Scrubbing) trước khi dùng AI hỗ trợ", en: "Full Local PII Anonymization Before Any AI Assistance", zh: "使用 AI 辅助前已完成本地去标识化处理" },
        defaultValue: true,
        benchmarkLabel: "Mandatory IRB / Ethics",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tuân thủ nghiêm ngặt đạo đức nghiên cứu (IRB) và bảo mật NDA doanh nghiệp.", en: "Compliant with IRB confidentiality and corporate NDA agreements.", zh: "严格符合伦理审查 (IRB) 与企业保密协议要求。" } }
            : { status: "fail", note: { vi: "CẢNH BÁO ĐẠO ĐỨC: Tuyệt đối không tải bản ghi phỏng vấn chứa tên thật lên AI đám mây!", en: "ETHICS BREACH RISK: Never upload identifiable transcripts to cloud LLMs.", zh: "伦理高危警告：严禁将含真实姓名的访谈原文上传至云端大模型！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm tải bản ghi chứa danh tính (PII/NDA) lên Cloud LLM", en: "No Uploading Identifiable/NDA Transcripts to Cloud LLMs", zh: "严禁上传未脱敏访谈至云端 AI" }, detail: { vi: "Vi phạm nghiêm trọng đạo đức IRB và cam kết bảo mật với doanh nghiệp/người trả lời.", en: "Directly violates IRB confidentiality protocols and corporate non-disclosure agreements.", zh: "严重违反 IRB 伦理保密承诺与企业保密协议。" } },
      { zone: "red", title: { vi: "Cấm dùng AI bịa trích dẫn (Synthetic Quotes)", en: "No AI-Fabricated Informant Quotes", zh: "严禁由 AI 虚构受访者原话" }, detail: { vi: "Mọi trích dẫn nguyên văn trong bài báo phải khớp 100% với tệp ghi âm/biên bản gốc.", en: "Every verbatim quote must match the primary audio/transcript record word-for-word.", zh: "文中所有原话引用必须与原始录音及逐字稿完全一致。" } },
      { zone: "red", title: { vi: "Cấm giao khoán toàn bộ diễn giải lý thuyết cho AI", en: "No Delegating Theoretical Abstraction to AI", zh: "严禁将核心理论抽象外包给 AI" }, detail: { vi: "AI không hiểu bối cảnh ngầm (tacit context); việc xây dựng cơ chế lý thuyết là trách nhiệm trí tuệ cốt lõi của tác giả.", en: "LLMs miss tacit organizational context; theoretical sensemaking must remain human-led.", zh: "AI 缺乏对组织隐性情境的洞察，核心理论建构必须由研究者主导。" } },
      { zone: "yellow", title: { vi: "Tóm tắt hồ sơ lưu trữ công khai & lập dòng thời gian", en: "Public Archive Summarization & Timeline Extraction", zh: "公开档案摘要与时间线梳理" }, detail: { vi: "Dùng AI (như NotebookLM) tổng hợp báo cáo thường niên/báo chí công khai, nhưng phải đối chiếu lại số liệu và ngày tháng gốc.", en: "Use AI to organize public annual reports into event timelines, verifying every date and figure manually.", zh: "可用 AI 整理公开年报与新闻时间线，但须逐条核对原始日期与数据。" } },
      { zone: "yellow", title: { vi: "Kiểm tra giải thích cạnh tranh (Rival Explanations)", en: "Rival Explanation Stress-Testing", zh: "竞争性解释排查" }, detail: { vi: "Nhờ AI đóng vai phản biện đề xuất 3 giải thích thay thế cho mô hình hiện tại, rồi kiểm chứng lại bằng dữ liệu trường hợp.", en: "Prompt AI to challenge your propositions with alternative explanations, then test them against case data.", zh: "让 AI 提出替代理论解释，再回到案例原始证据中逐一证伪。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ xây dựng bảng so sánh chéo (Cross-Case Display)", en: "Cross-Case Table Structuring", zh: "跨案例证据表结构化" }, detail: { vi: "AI giúp sắp xếp ma trận bằng chứng đã ẩn danh, nhưng tác giả phải kiểm tra từng ô trích dẫn tránh sai ngữ cảnh.", en: "AI can structure anonymized cross-case tables, while authors verify contextual fidelity of every cell.", zh: "AI 可辅助排版脱敏后的跨案例矩阵，但作者必须逐格核验语境准确性。" } },
      { zone: "green", title: { vi: "Gỡ băng phỏng vấn cục bộ (Local Whisper) & chuẩn hóa định dạng", en: "Local Speech-to-Text (Whisper) & Formatting", zh: "本地语音转写 (Whisper) 与排版" }, detail: { vi: "Chạy Whisper cục bộ offline để gỡ băng nhanh, giữ tuyệt đối an toàn dữ liệu phỏng vấn.", en: "Run offline Whisper transcription locally to accelerate prep with zero cloud exposure.", zh: "离线运行本地 Whisper 快速转写访谈，实现零数据外泄。" } },
      { zone: "green", title: { vi: "Thiết kế bảng hỏi phỏng vấn bán cấu trúc", en: "Semi-Structured Interview Guide Drafting", zh: "半结构化访谈提纲起草" }, detail: { vi: "Soạn bộ câu hỏi mở không định hướng (non-leading) và các câu hỏi đào sâu (probing questions) theo khung lý thuyết.", en: "Draft non-leading open questions and follow-up probes mapped to research sub-questions.", zh: "起草非引导式开放访谈提纲与追问清单。" } },
      { zone: "green", title: { vi: "Viết nhật ký kiểm toán (Audit Trail) & kiểm tra tiêu chí Yin", en: "Audit Trail & Yin Quality Checklist", zh: "审计追踪与 Yin 质量自查" }, detail: { vi: "Rà soát tính đầy đủ của 4 tiêu chí độ giá trị và độ tin cậy trước khi gửi tạp chí.", en: "Systematically verify construct, internal, external validity, and reliability documentation.", zh: "投稿前系统自查构念、内部、外部效度与信度记录。" } },
    ],
    disclosureTemplate: {
      vi: "Trong nghiên cứu tình huống này, mọi biên bản phỏng vấn đều được gỡ băng và ẩn danh hóa cục bộ trước khi phân tích. Công cụ AI chỉ được dùng hỗ trợ lập dòng thời gian từ tài liệu công khai và kiểm tra tính nhất quán bảng so sánh chéo; toàn bộ mã hóa lý thuyết, tam giác hóa và diễn giải cơ chế do nhóm tác giả thực hiện độc lập.",
      en: "In this case study, all interview transcripts were transcribed and fully de-identified locally. AI tools were used strictly to organize public archival timelines and audit cross-case table structure; all theoretical coding, triangulation, and mechanism synthesis were performed independently by the authors.",
      zh: "在本案例研究中，所有访谈均在本地完成转写与彻底脱敏。AI 工具仅用于辅助整理公开档案时间线与跨案例表格结构核查；全部理论编码、三角互证与机制提炼均由作者独立完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Chiến lược Chọn mẫu Phân cực (Polar Types)", en: "Polar-Type Theoretical Sampling", zh: "极化理论抽样设计" }, goal: { vi: "Xác định tiêu chí chọn 4–8 tình huống tối đa hóa tương phản lý thuyết", en: "Select 4-8 cases maximizing theoretical contrast", zh: "制定最大化理论对比的 4-8 个案例筛选标准" }, prompt: { vi: "Cho đề tài nghiên cứu tình huống [TOPIC], hãy thiết kế chiến lược chọn mẫu lý thuyết (Eisenhardt) gồm 6 tình huống phân cực: tiêu chí chọn nhóm thành công vs. nhóm chậm thích nghi, biến giữ cố định để kiểm soát nhiễu bối cảnh, và bảng ma trận đặc điểm 6 case.", en: "For a multiple-case study on [TOPIC], design an Eisenhardt polar-type sampling matrix of 6 cases: selection criteria for high vs. low performers, contextual constants held fixed, and a case-profile table.", zh: "请为案例研究 [TOPIC] 设计 Eisenhardt 极化抽样方案（6 个案例）：明确高/低绩效对比标准、保持恒定的行业情境变量与案例特征矩阵。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Soạn Giao thức Case Study & Bảng hỏi Bán cấu trúc", en: "Case Protocol & Interview Guide", zh: "案例研究方案与访谈提纲" }, goal: { vi: "Tạo bộ câu hỏi không dẫn dắt cho đa cấp bậc (Lãnh đạo, Quản lý, Vận hành)", en: "Create non-leading multi-level interview guides", zh: "编写多层级非引导式访谈提纲" }, prompt: { vi: "Xây dựng Case Study Protocol (Yin, 2018) và bộ 12 câu hỏi phỏng vấn bán cấu trúc không dẫn dắt cho đề tài [TOPIC], phân tách riêng cho 3 nhóm: Ban lãnh đạo, Quản lý cấp trung và Nhân sự vận hành, kèm câu hỏi đào sâu sự cố thực tế (critical incidents).", en: "Build a Yin (2018) Case Study Protocol and a 12-question non-leading interview guide for [TOPIC], tailored to executives, middle managers, and frontline staff using critical-incident probes.", zh: "请为 [TOPIC] 构建 Yin (2018) 案例研究方案及 12 道非引导式访谈提纲，分别面向高管、中层与一线员工，融入关键事件追问法。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Kế hoạch Tam giác hóa & Kiểm soát Thiên lệch Hồi cố", en: "Triangulation & Retrospective Bias Plan", zh: "三角互证与回忆偏误防控" }, goal: { vi: "Đối chiếu phỏng vấn với hồ sơ lưu trữ thực tế theo mốc thời gian", en: "Cross-verify interviews against archival timestamps", zh: "将访谈与同期档案交叉核验" }, prompt: { vi: "Liệt kê bảng kế hoạch tam giác hóa dữ liệu cho đề tài [TOPIC]: từng khái niệm nghiên cứu sẽ được kiểm chứng bằng những nguồn tài liệu lưu trữ công khai/nội bộ và quan sát thực địa nào để khắc phục thiên lệch hồi cố?", en: "Create a triangulation matrix for [TOPIC] mapping each core construct to specific archival documents, secondary records, and observational checks to counter retrospective bias.", zh: "请为 [TOPIC] 设计数据三角互证表，将每个核心构念对应至具体的公开/内部档案与实地观察来源以消除回忆偏误。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Khung Bảng So sánh Chéo (Cross-Case Display)", en: "Cross-Case Evidence Display", zh: "跨案例证据对比矩阵" }, goal: { vi: "Thiết kế bảng chứng cứ chuẩn AMJ/SMJ kết nối thẳng trích dẫn gốc", en: "Design an AMJ/SMJ-ready cross-case evidence table", zh: "设计符合 AMJ/SMJ 规范的跨案例证据表" }, prompt: { vi: "Thiết kế cấu trúc bảng Cross-Case Evidence Display (chuẩn AMJ/SMJ) cho đề tài [TOPIC] thể hiện rõ: cấu trúc điều kiện ban đầu, cơ chế trung gian, trích dẫn nguyên văn (power quote + proof quotes) và kết quả biến đổi giữa các nhóm case.", en: "Design an AMJ/SMJ-style Cross-Case Evidence Display template for [TOPIC] showing initial conditions, mechanisms, power/proof quotes, and divergent outcomes across cases.", zh: "请为 [TOPIC] 设计符合 AMJ/SMJ 规范的跨案例证据表模板，清晰呈现初始条件、核心机制、典型原话与差异化结果。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Xây dựng Mệnh đề Lý thuyết & Giải thích Cạnh tranh", en: "Propositions & Rival Explanations", zh: "理论命题与竞争性解释" }, goal: { vi: "Chuyển hóa mẫu hình thực nghiệm thành mệnh đề có thể kiểm định", en: "Convert empirical patterns into testable propositions", zh: "将实证模式转化为可检验理论命题" }, prompt: { vi: "Dựa trên bối cảnh [TOPIC], hãy hướng dẫn cách viết 4 Mệnh đề lý thuyết (Propositions P1–P4) nêu rõ điều kiện biên (boundary conditions) và đề xuất 3 giải thích cạnh tranh (rival explanations) cần bác bỏ bằng dữ liệu.", en: "For [TOPIC], outline how to formulate 4 testable theoretical propositions (P1-P4) with explicit boundary conditions, plus 3 rival explanations to rule out empirically.", zh: "针对 [TOPIC]，请指导如何撰写 4 条带边界条件的理论命题 (P1-P4)，并列出 3 个需用案例证据排除的竞争性解释。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn AMJ / ASQ", en: "Reviewer-2 Case Study Audit", zh: "顶刊审稿人 2 号模拟质询" }, goal: { vi: "Rà soát 5 lý do khiến bài Case Study hay bị từ chối ở tạp chí Q1", en: "Pre-empt the top 5 Q1 rejection reasons for case studies", zh: "提前排查案例研究被顶刊拒稿的 5 大主因" }, prompt: { vi: "Đóng vai Reviewer 2 của AMJ/ASQ phản biện bản thảo Case Study về [TOPIC]. Chỉ ra 5 rủi ro lớn nhất (chọn mẫu thiên lệch, thiếu bằng chứng dọc, mệnh đề hiển nhiên, thiếu giải thích cạnh tranh, đứt gãy chuỗi bằng chứng) và cách khắc phục.", en: "Act as an AMJ/ASQ Reviewer 2 auditing a case study on [TOPIC]. Identify the 5 sharpest flaws (selection bias, weak longitudinal evidence, obvious propositions, missing rivals, broken evidence chain) and how to fix them.", zh: "请扮演 AMJ/ASQ 2 号审稿人审查 [TOPIC] 案例研究，指出 5 大高危短板（抽样偏误、纵向证据不足、命题平庸、缺少竞争解释、证据链断裂）及改进路径。" } },
    ],
  },

  "gioia-grounded-theory": {
    methodSlug: "gioia-grounded-theory",
    accent: "violet",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Gioia Methodology & Lý thuyết Nền (Grounded Theory) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Gioia Methodology & Grounded Theory in the AI Era",
      zh: "旗舰专项升级：AI 时代的 Gioia 方法论与扎根理论实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Gioia/Charmaz · Kiểm toán Bão hòa & Data Structure · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Gioia/GT Router · Saturation & Data-Structure Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：Gioia/扎根选型 · 饱和度与数据结构审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "gioia-methodology", label: "Gioia Method ↗" },
      { slug: "grounded-theory", label: "Grounded Theory ↗" },
      { slug: "data-saturation-vs-theoretical-saturation", label: "Saturation ↗" },
      { slug: "constant-comparative-method", label: "Constant Comp. ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Trường phái GT & Khung Data Structure", en: "1. GT Router & Data Structure", zh: "1. 扎根流派与数据结构" },
      auditor: { vi: "2. Kiểm toán Bão hòa & Độ chặt Gioia", en: "2. Gioia & Saturation Auditor", zh: "2. Gioia 与饱和度审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Quá trình hình thành bản sắc nghề nghiệp của nhân viên sáng tạo khi cộng tác hàng ngày với AI tạo sinh",
      en: "How creative professionals renegotiate occupational identity while collaborating daily with generative AI",
      zh: "创意工作者在日常与生成式 AI 协作过程中如何重构职业认同",
    },
    auditReportPrefix: "gioia-gt-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Gioia Data Structure & Bão hòa Lý thuyết (Q1)",
      en: "Q1 Gioia Methodology & Grounded Theory Rigor Audit",
      zh: "Q1 Gioia 方法论与扎根理论严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "gioia-3tier",
        label: { vi: "Gioia Methodology (1st-Order -> 2nd-Order -> Aggregate Dimensions)", en: "Gioia Methodology (3-Tier Data Structure)", zh: "Gioia 三层数据结构范式" },
        summary: {
          vi: "Chuẩn mực hàng đầu của AMJ/ASQ/OMJ: giữ nguyên ngôn từ người trong cuộc (informant-centric) ở tầng 1 rồi nâng lên lý thuyết ở tầng 2–3.",
          en: "Flagship AMJ/ASQ standard: preserve informant-centric voice in 1st-order concepts before lifting to researcher-centric 2nd-order themes and aggregate dimensions.",
          zh: "AMJ/ASQ 顶刊标杆：一阶保留受访者原生态语言，二阶与聚合维度逐级抽象为理论构念。",
        },
        recommendedEstimator: {
          vi: "Gioia, Corley & Hamilton (2013) 3-Tier Data Structure + Dynamic Grounded Theory Model (Box-and-Arrows)",
          en: "Gioia, Corley & Hamilton (2013) 3-Tier Data Structure + Dynamic Process Model",
          zh: "Gioia 三层静态数据结构 + 动态扎根理论过程模型",
        },
        robustnessPair: {
          vi: "Tách bạch rõ Data Structure tĩnh (Hình 1) và Process Model động (Hình 2) + Bảng trích dẫn minh chứng đầy đủ",
          en: "Separate static Data Structure (Fig 1) from dynamic Process Model (Fig 2) + Comprehensive Evidence Table",
          zh: "严格区分静态数据结构（图 1）与动态过程模型（图 2），并附完整原话证据表",
        },
        rationale: {
          vi: "Cấu trúc 3 tầng giúp phản biện thấy ngay bước nhảy minh bạch từ dữ liệu thô lên lý thuyết mới, tránh bị chê là \"hộp đen định tính\".",
          en: "The 3-tier visual tree makes the abductive leap from raw informant language to novel theory completely auditable.",
          zh: "三层树状结构使原始语料向新理论跃迁的溯因过程完全透明可核查。",
        },
        pitfallWarning: {
          vi: "Dừng lại ở Hình 1 (Data Structure tĩnh) mà quên xây dựng Hình 2 (Mô hình quá trình động thể hiện mối quan hệ giữa các chiều tổng hợp).",
          en: "Stopping at a static Data Structure (Fig 1) without building a dynamic Grounded Theory Model (Fig 2) showing arrows and mechanisms.",
          zh: "止步于静态三层数据结构，未进一步构建揭示聚合维度动态关联的过程模型。",
        },
        glossaryLinks: [
          { slug: "gioia-methodology", label: "Gioia Method ↗" },
          { slug: "constant-comparative-method", label: "Constant Comp. ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Gioia 3-Tier Structure Template",
            code: `# GIOIA DATA STRUCTURE TEMPLATE: [TOPIC]
[1st-Order Concepts (Informant Voice)]       [2nd-Order Themes (Theory)]        [Aggregate Dimensions]
- "AI drafts my first 3 ideas in seconds" --> Algorithmic Ideation Offloading --+
- "I spend less time on blank-page fear"  -->                                   |--> AUGMENTED CRAFTING
- "I feel like an editor, not an author"  --> Authorship Boundary Tension ------+
- "Clients question if the work is mine"  --> Legitimacy & Credit Anxiety ------+--> IDENTITY RE-ANCHORING

# Mandatory Companion: Figure 2 (Dynamic Process Model)
# Connect [AUGMENTED CRAFTING] --(triggering)--> [IDENTITY RE-ANCHORING] --(feedback)--> [NEW HYBRID ROUTINES]`,
          },
        ],
      },
      {
        id: "charmaz-constructivist",
        label: { vi: "Constructivist Grounded Theory (Charmaz)", en: "Constructivist Grounded Theory (Charmaz)", zh: "建构主义扎根理论 (Charmaz)" },
        summary: {
          vi: "Nhấn mạnh mã hóa động từ (gerund coding: -ing), viết memo liên tục và phản tư vai trò đồng kiến tạo của nhà nghiên cứu.",
          en: "Emphasizes action-oriented gerund coding (-ing), iterative memo-writing, and explicit researcher reflexivity.",
          zh: "强调动名词过程编码、持续理论备忘录撰写及研究者的显性反思性。",
        },
        recommendedEstimator: {
          vi: "Initial Gerund Coding -> Focused Coding -> Theoretical Coding + Iterative Theoretical Sampling & Memoing",
          en: "Initial Gerund Coding -> Focused Coding -> Theoretical Coding + Reflexive Memoing",
          zh: "初始过程编码 -> 聚焦编码 -> 理论编码 + 反思性备忘录",
        },
        robustnessPair: {
          vi: "Phân tích trường hợp âm tính (Negative Case Analysis) + Nhật ký tiến hóa Memo (Memo Audit Trail)",
          en: "Negative Case Analysis + Chronological Memo Evolution Audit Trail",
          zh: "反例分析 (Negative Case Analysis) + 备忘录演进审计日志",
        },
        rationale: {
          vi: "Mã hóa bằng động từ giúp tránh rơi vào phân loại chủ đề tĩnh và buộc nhà nghiên cứu tập trung vào hành động, xung đột và chuyển hóa xã hội.",
          en: "Gerund coding prevents static topic labeling and forces analytical focus onto social actions, tensions, and change processes.",
          zh: "动名词编码可防止退化为静态主题罗列，迫使分析聚焦于行动、张力与社会过程。",
        },
        pitfallWarning: {
          vi: "Thu thập xong 100% phỏng vấn rồi mới bắt đầu mã hóa một lần duy nhất (vi phạm nguyên tắc thu thập-phân tích đan xen của GT).",
          en: "Collecting all interviews first before starting any coding — violating Grounded Theory's iterative theoretical sampling core.",
          zh: "一次性采完所有访谈后才开始编码，违背扎根理论边收集边分析的理论抽样铁律。",
        },
        glossaryLinks: [
          { slug: "grounded-theory", label: "Grounded Theory ↗" },
          { slug: "data-saturation-vs-theoretical-saturation", label: "Saturation ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Constant Comparison Wave Log",
            code: `# ITERATIVE THEORETICAL SAMPLING LOG: [TOPIC]
Wave 1 (n = 8): Open gerund coding -> Emergent tension: "Negotiating creative credit"
Memo #04 -> Adjust interview protocol to probe client-facing credit negotiations
Wave 2 (n = 10): Focused coding -> Sample senior vs. junior creators (contrast)
Wave 3 (n = 8): Negative cases (creators rejecting AI) -> Refine boundary conditions
Wave 4 (n = 4): Confirm zero new theoretical properties -> Theoretical Saturation reached.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "waves_count",
        kind: "number",
        label: { vi: "Số đợt thu thập-mã hóa đan xen (Theoretical Sampling Waves)", en: "Iterative Coding & Sampling Waves", zh: "边收集边编码的理论抽样轮次" },
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 3,
        benchmarkLabel: ">= 3 iterative waves",
        evaluate: (v) =>
          v >= 3
            ? { status: "pass", note: { vi: "Đạt chuẩn Constant Comparison: bảng hỏi được điều chỉnh linh hoạt sau từng đợt mã hóa.", en: "Genuine constant comparison: protocol evolved iteratively across waves.", zh: "符合持续比较法规范：每轮编码后动态调整访谈提纲。" } }
            : v === 2
              ? { status: "warn", note: { vi: "Mức tối thiểu (2 đợt): nên chứng minh rõ sự thay đổi câu hỏi giữa đợt 1 và đợt 2 trong phần Phương pháp.", en: "Minimum iterative depth: explicitly document how Wave 1 reshaped Wave 2.", zh: "达到最低标准：须在方法部分写明第一轮如何重塑第二轮提纲。" } }
              : { status: "fail", note: { vi: "Chỉ thu thập 1 đợt duy nhất: không phải Grounded Theory thực thụ mà là phân tích chủ đề sau thu thập!", en: "Single-wave collection violates core Grounded Theory iterative sampling.", zh: "单轮一次性采集不符合扎根理论的迭代抽样核心要求！" } },
      },
      {
        id: "first_order_n",
        kind: "number",
        label: { vi: "Số lượng 1st-Order Concepts (Trước khi gom 2nd-Order Themes)", en: "Number of 1st-Order Informant Concepts", zh: "一阶概念 (1st-Order Concepts) 数量" },
        min: 4,
        max: 45,
        step: 1,
        defaultValue: 18,
        benchmarkLabel: "12–28 (balanced granularity)",
        evaluate: (v) =>
          v >= 12 && v <= 30
            ? { status: "pass", note: { vi: "Độ mịn tối ưu: đủ chi tiết giữ giọng nói người tham gia nhưng vẫn gọn cho sơ đồ Data Structure.", en: "Optimal granularity: rich informant fidelity without cluttering the Data Structure.", zh: "颗粒度适中：既保留受访者原声又保证数据结构图清晰。" } }
            : { status: "warn", note: { vi: "Quá ít (< 12) dễ mất chiều sâu; quá nhiều (> 30) làm sơ đồ rối — nên gộp các mã trùng nghĩa bằng constant comparison.", en: "Too few (< 12) loses nuance; too many (> 30) clutters the figure — consolidate overlapping codes.", zh: "过少（< 12）易显单薄，过多（> 30）图形杂乱，建议通过持续比较合并同义码。" } },
      },
      {
        id: "process_model",
        kind: "boolean",
        label: { vi: "Đã xây dựng Hình 2 (Mô hình Quá trình Động — Dynamic Process Model)", en: "Dynamic Grounded Theory Model (Figure 2) Built", zh: "已构建动态过程模型（图 2）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Gioia et al., 2013)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: chuyển hóa thành công từ cấu trúc tĩnh sang lý thuyết cơ chế động.", en: "Q1 benchmark met: bridges static data structure to dynamic theoretical relationships.", zh: "达标：成功从静态编码树跃升至动态机制理论模型。" } }
            : { status: "fail", note: { vi: "Thiếu mô hình động: Reviewer AMJ/OMJ sẽ nhận xét bài viết mới chỉ mô tả chứ chưa xây dựng lý thuyết.", en: "Missing dynamic model: reviewers will judge the study purely descriptive.", zh: "缺少动态模型：审稿人易判定为纯描述性总结而非理论建构。" } },
      },
      {
        id: "negative_cases",
        kind: "boolean",
        label: { vi: "Đã thực hiện Negative Case Analysis & Theoretical Saturation Log", en: "Negative Case Analysis & Saturation Log Documented", zh: "已完成反例分析与理论饱和度日志" },
        defaultValue: true,
        benchmarkLabel: "Required for Q1",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tăng độ thuyết phục vượt trội: chứng minh giới hạn lý thuyết và thời điểm dừng thu thập có căn cứ.", en: "Strong credibility: proves boundary conditions and non-arbitrary saturation.", zh: "可信度高：清晰呈现理论边界与非主观的饱和判定依据。" } }
            : { status: "warn", note: { vi: "Nên bổ sung ít nhất 2–3 trường hợp ngoại lệ (negative cases) để làm sắc nét điều kiện biên lý thuyết.", en: "Add 2-3 negative/deviant cases to sharpen theoretical boundary conditions.", zh: "建议补充 2-3 个反例以明确理论边界条件。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI tạo sẵn toàn bộ cây Gioia từ đầu đến cuối", en: "No One-Shot AI-Generated Gioia Trees", zh: "严禁让 AI 一键生成整棵 Gioia 编码树" }, detail: { vi: "LLM có xu hướng tạo các 2nd-order themes sáo rỗng, chung chung và đánh mất phát hiện lý thuyết mới lạ.", en: "One-shot LLM coding produces generic textbook labels and erases novel theoretical discovery.", zh: "一键 AI 编码会产生空洞套话标签，抹杀真正的新理论发现。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua việc đọc sâu toàn văn biên bản phỏng vấn", en: "No Skipping Deep Human Immersion in Transcripts", zh: "严禁跳过研究者对逐字稿的深度沉浸阅读" }, detail: { vi: "Bản chất của Grounded Theory là sự nhạy cảm lý thuyết (theoretical sensitivity) hình thành qua đối thoại trực tiếp với dữ liệu.", en: "Grounded Theory relies on human theoretical sensitivity developed through deep transcript immersion.", zh: "扎根理论的核心在于研究者与原始语料深度对话所产生的理论敏感性。" } },
      { zone: "red", title: { vi: "Cấm tuyên bố bão hòa lý thuyết dựa vào độ giống cosine của AI", en: "No Claiming Saturation via Embedding Cosine Alone", zh: "严禁仅凭 AI 向量相似度宣称理论饱和" }, detail: { vi: "Bão hòa lý thuyết là sự hoàn thiện các thuộc tính khái niệm chứ không chỉ là lặp lại từ khóa bề mặt.", en: "Theoretical saturation means conceptual properties are fully fleshed out, not merely lexical repetition.", zh: "理论饱和指构念属性与边界已完备，而非表面词汇重复。" } },
      { zone: "yellow", title: { vi: "Dùng AI đóng vai \"Peer Debriefer\" phản biện mã hóa", en: "AI as Critical Peer Debriefer", zh: "以 AI 作为批判性同行评议助手" }, detail: { vi: "Sau khi người tự mã hóa, đưa danh sách 1st/2nd-order ẩn danh để AI chỉ ra các mã chồng lấn hoặc thiên lệch xác nhận.", en: "After human coding, ask AI to flag overlapping 2nd-order themes or confirmation bias in your memos.", zh: "在人工编码后让 AI 审查二阶主题重叠或确认偏误，供作者复核。" } },
      { zone: "yellow", title: { vi: "Tìm kiếm trích dẫn phản chứng (Negative Evidence Search)", en: "Negative-Case & Disconfirming Quote Search", zh: "检索反例与证伪语料" }, detail: { vi: "Dùng tìm kiếm ngữ nghĩa cục bộ quét lại toàn bộ biên bản đã ẩn danh để tìm đoạn nào đi ngược lại mệnh đề của tác giả.", en: "Use local semantic search across de-identified transcripts to surface quotes that contradict your emerging model.", zh: "使用本地语义检索在脱敏语料中主动搜寻与当前模型相悖的片段。" } },
      { zone: "yellow", title: { vi: "Kiểm tra Jingle-Jangle với văn liệu hiện hữu (Abduction)", en: "Literature Abduction & Jingle-Jangle Check", zh: "文献溯因对照与构念辨析" }, detail: { vi: "Đối chiếu các 2nd-order themes mới nổi với thuật ngữ kinh điển để tránh \"đặt tên mới cho rượu cũ\".", en: "Compare emergent 2nd-order themes against established literature to avoid reinventing existing constructs.", zh: "将新浮现的二阶主题与经典文献构念对照，避免新瓶装旧酒。" } },
      { zone: "green", title: { vi: "Chuẩn hóa sơ đồ Gioia (Mermaid / TikZ / SVG)", en: "Gioia Data Structure Diagram Rendering", zh: "Gioia 三层数据结构图渲染" }, detail: { vi: "Chuyển đổi bảng mã hóa đã chốt của tác giả thành sơ đồ cây 3 tầng sắc nét chuẩn tạp chí.", en: "Convert finalized human coding tables into crisp publication-ready 3-tier vector diagrams.", zh: "将定稿的人工编码表转为期刊级矢量三层结构图。" } },
      { zone: "green", title: { vi: "Tổ chức hệ thống Memo theo ngày & chủ đề", en: "Chronological Memo Indexing", zh: "理论备忘录时间索引整理" }, detail: { vi: "Hỗ trợ lập mục lục theo dõi sự tiến hóa khái niệm từ Wave 1 đến Wave cuối cho phần Phụ lục.", en: "Index theoretical memos across waves to document methodological transparency for reviewers.", zh: "按时间线索引各轮备忘录，形成清晰的方法透明附录。" } },
      { zone: "green", title: { vi: "Trình bày bảng bằng chứng (Proof Quotes Table)", en: "Proof-Quote Table Formatting", zh: "证明引文表规范排版" }, detail: { vi: "Sắp xếp sạch sẽ cột 2nd-Order Theme và các trích dẫn gốc đã chọn lọc theo đúng chuẩn AMJ.", en: "Format clean representative-quote tables aligned to AMJ/ASQ presentation standards.", zh: "按 AMJ/ASQ 风格规范排版代表性原话表格。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu áp dụng Gioia Methodology với toàn bộ quy trình mã hóa 3 tầng, viết memo lý thuyết và chọn mẫu đan xen do nhóm tác giả thực hiện trực tiếp. Công cụ AI chỉ được sử dụng trên dữ liệu đã ẩn danh hóa để rà soát trích dẫn phản chứng (negative cases) và chuẩn hóa sơ đồ cấu trúc dữ liệu.",
      en: "This Gioia Methodology study conducted all 3-tier coding, theoretical memoing, and iterative sampling manually by the research team. AI tools were used strictly on de-identified records for negative-case searching and diagram formatting.",
      zh: "本 Gioia 扎根理论研究的三层编码、理论备忘录与迭代抽样均由研究团队人工独立完成。AI 工具仅在彻底脱敏的语料上用于辅助检索反例片段与绘制数据结构图。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Kiểm tra Tính Mới & Câu hỏi Nghiên cứu \"How\"", en: "Novelty & Process-Oriented RQ Audit", zh: "理论新颖性与过程研究问题审查" }, goal: { vi: "Định khung câu hỏi mở \"How/Why\" phù hợp xây dựng lý thuyết mới", en: "Frame open-ended process RQs fit for theory building", zh: "构建契合理论建构的开放式过程研究问题" }, prompt: { vi: "Tôi muốn dùng Gioia Methodology nghiên cứu về [TOPIC]. Hãy giúp tôi: (1) Chuyển đổi chủ đề thành 2 câu hỏi nghiên cứu dạng 'How' sắc nét chuẩn AMJ; (2) Chỉ ra vì sao lý thuyết hiện có chưa giải thích đủ hiện tượng này (mystery/gap).", en: "I plan to apply the Gioia Methodology to [TOPIC]. Help me: (1) sharpen the topic into 2 AMJ-style 'How' research questions; (2) articulate why extant theory fails to explain this phenomenon.", zh: "我拟运用 Gioia 方法论研究 [TOPIC]。请协助：(1) 提炼 2 个符合 AMJ 风格的“如何 (How)”研究问题；(2) 阐明现有理论为何不足以解释该现象。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Thiết kế Lộ trình Chọn mẫu Lý thuyết 3–4 Đợt", en: "Multi-Wave Theoretical Sampling Plan", zh: "多轮理论抽样路线图" }, goal: { vi: "Lập kế hoạch thu thập đan xen tránh bẫy phỏng vấn một lần", en: "Plan iterative sampling waves with protocol adaptation", zh: "规划动态演进的迭代抽样与提纲调整策略" }, prompt: { vi: "Thiết kế kế hoạch Theoretical Sampling 3 đợt cho đề tài [TOPIC]: Đợt 1 phỏng vấn ai để khám phá mở? Tiêu chí lý thuyết nào dẫn dắt việc chọn mẫu đối lập ở Đợt 2? Và cách tìm Negative Cases ở Đợt 3 để chốt bão hòa lý thuyết?", en: "Design a 3-wave Theoretical Sampling plan for [TOPIC]: initial exploratory informants in Wave 1, contrast criteria for Wave 2, and negative-case sampling in Wave 3 to confirm saturation.", zh: "请为 [TOPIC] 设计 3 轮理论抽样方案：第 1 轮探索受访者、第 2 轮理论对比抽样标准、第 3 轮反例抽样与饱和判定标准。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Phản biện Cây Gioia 3 Tầng (Peer Debriefing)", en: "3-Tier Data Structure Peer Debrief", zh: "三层数据结构同行评议" }, goal: { vi: "Kiểm tra tính nhất quán giữa giọng người trong cuộc và khái niệm lý thuyết", en: "Audit informant fidelity vs. theoretical abstraction", zh: "核查一阶原声保真度与二阶理论抽象度" }, prompt: { vi: "Tôi sẽ dán bảng 1st-order concepts và 2nd-order themes (đã ẩn danh) cho đề tài [TOPIC]. Hãy đóng vai Peer Debriefer kiểm tra: (1) Mã tầng 1 có bị nhiễm thuật ngữ hàn lâm quá sớm không? (2) Các chủ đề tầng 2 có chồng lấn nhau không? (3) Có dấu hiệu 'đặt tên mới cho khái niệm cũ' không?", en: "I will paste my anonymized 1st-order concepts and 2nd-order themes for [TOPIC]. Act as a Peer Debriefer checking: (1) premature academic jargon in 1st-order codes, (2) overlapping 2nd-order themes, and (3) Jingle-Jangle overlap with prior constructs.", zh: "我将粘贴 [TOPIC] 脱敏后的一阶与二阶编码表。请作为同行评议员审查：(1) 一阶编码是否过早混入学术术语？(2) 二阶主题是否重叠？(3) 是否存在构念重造问题？" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Chuyển từ Data Structure Tĩnh sang Process Model Động", en: "Static Tree to Dynamic Process Model", zh: "从静态结构跃迁至动态过程模型" }, goal: { vi: "Xây dựng Hình 2 thể hiện mũi tên nhân quả, vòng lặp phản hồi và điều kiện biên", en: "Construct Figure 2 with dynamic arrows and feedback loops", zh: "构建含因果箭头、反馈回路与边界条件的图 2" }, prompt: { vi: "Giúp tôi thiết kế Hình 2 (Dynamic Grounded Theory Model) cho đề tài [TOPIC] bằng sơ đồ Mermaid, thể hiện rõ cơ chế kích hoạt (triggers), mũi tên tương tác giữa các Aggregate Dimensions và vòng lặp phản hồi theo thời gian.", en: "Help me architect Figure 2 (Dynamic Grounded Theory Model) for [TOPIC] in Mermaid syntax, specifying triggers, directional mechanisms between Aggregate Dimensions, and temporal feedback loops.", zh: "请用 Mermaid 语法为 [TOPIC] 构建图 2（动态扎根理论过程模型），清晰展示触发条件、聚合维度间的作用机制与时间反馈回路。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Viết Phần Findings Chuẩn \"Show, Don't Just Tell\"", en: "Findings Narrative (Show, Don't Tell)", zh: "研究发现章节叙事架构" }, goal: { vi: "Đan xen mạch lạc câu chuyện lý thuyết với Power Quotes và Proof Quotes", en: "Weave theoretical narrative with power and proof quotes", zh: "将理论主线与核心原话自然交织" }, prompt: { vi: "Lập dàn ý phần Findings cho bài báo Gioia về [TOPIC] theo chuẩn Pratt (2009): cách phân bổ Power Quotes ngay trong mạch văn và đưa Proof Quotes vào bảng phụ lục để giữ mạch lý thuyết sắc gọn.", en: "Outline the Findings section for a Gioia paper on [TOPIC] following Pratt (2009): balancing in-text Power Quotes with tabular Proof Quotes to maintain theoretical momentum.", zh: "请按 Pratt (2009) 规范为 [TOPIC] 规划 Findings 章节大纲，合理分配正文核心引文 (Power Quotes) 与表格佐证引文 (Proof Quotes)。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn AMJ / Organization Science", en: "Reviewer-2 Grounded Theory Audit", zh: "顶刊审稿人 2 号模拟质询" }, goal: { vi: "Chuẩn bị sẵn câu trả lời cho các chỉ trích kinh điển với bài Gioia", en: "Pre-empt classic Q1 critiques of Gioia/GT manuscripts", zh: "提前应对 Gioia 论文常见顶刊质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của AMJ phản biện bản thảo Gioia về [TOPIC]. Hãy đặt 5 câu hỏi hóc búa nhất về: tính cơ học của khuôn mẫu Gioia, bằng chứng bão hòa lý thuyết, trường hợp ngoại lệ và đóng góp lý thuyết mới so với văn liệu cũ.", en: "Act as an AMJ Reviewer 2 critiquing a Gioia manuscript on [TOPIC]. Pose the 5 sharpest critiques on boilerplate Gioia mechanics, saturation proof, negative cases, and incremental vs. novel theory.", zh: "请扮演 AMJ 2 号审稿人评审 [TOPIC] 的 Gioia 稿件，针对模板化风险、饱和度证据、反例处理与理论增量提出 5 个尖锐问题及回应策略。" } },
    ],
  },

  "thematic-content-analysis": {
    methodSlug: "thematic-content-analysis",
    accent: "violet",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Chủ đề & Nội dung (TA / CA) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Thematic & Content Analysis (TA / CA) in the AI Era",
      zh: "旗舰专项升级：AI 时代的主题分析与内容分析 (TA / CA) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Reflexive TA vs. CA · Kiểm toán Krippendorff Alpha · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: TA vs. CA Router · Krippendorff Alpha Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：反思性主题/内容分析选型 · Krippendorff Alpha 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "reflexive-thematic-analysis-braun-clarke-2019", label: "Reflexive TA ↗" },
      { slug: "qualitative-content-analysis-mayring", label: "Content Analysis ↗" },
      { slug: "krippendorffs-alpha", label: "Krippendorff α ↗" },
      { slug: "intercoder-agreement", label: "Intercoder Agr. ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Reflexive TA vs. Content Analysis", en: "1. TA vs. CA Router & Code", zh: "1. TA/CA 选型与脚本" },
      auditor: { vi: "2. Kiểm toán Codebook & Độ tin cậy α", en: "2. Reliability & Codebook Auditor", zh: "2. 编码本与信度审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Phân tích diễn ngôn và mức độ minh bạch cam kết phát thải ròng bằng 0 trong báo cáo ESG của ngân hàng",
      en: "Analyzing net-zero commitment framing and greenwashing signals in corporate ESG disclosures",
      zh: "商业银行 ESG 报告中净零承诺话语框架与漂绿信号的内容分析",
    },
    auditReportPrefix: "thematic-content-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Chủ đề / Nội dung (Braun & Clarke / Krippendorff)",
      en: "Q1 Thematic & Content Analysis Rigor Audit",
      zh: "Q1 主题分析与内容分析严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "content-analysis-krippendorff",
        label: { vi: "Deductive / Hybrid Content Analysis (Đo lường độ tin cậy Krippendorff α)", en: "Deductive/Hybrid Content Analysis (Krippendorff α)", zh: "演绎/混合内容分析 (Krippendorff α)" },
        summary: {
          vi: "Mã hóa tập tài liệu lớn (báo cáo ESG, chính sách, bình luận mạng xã hội) theo codebook rõ ràng, có thể kết hợp LLM làm bộ mã hóa phụ sau khi hiệu chuẩn.",
          en: "Systematic coding of structured corpora (ESG filings, policies, reviews) with an explicit codebook and calibrated human-LLM intercoder reliability.",
          zh: "依据严谨编码本对大规模文本（ESG 报告、政策、评论）进行系统编码，可结合经校准的 LLM 辅助复核。",
        },
        recommendedEstimator: {
          vi: "Mayring / Krippendorff Content Analysis + Dual-Human Gold Standard (15–20% sample) + Krippendorff's α >= 0.80",
          en: "Krippendorff Content Analysis + Dual-Human Calibration (15–20% sample) + Krippendorff's α >= 0.80",
          zh: "Krippendorff 内容分析 + 双人金标准校准（15-20% 样本）+ Krippendorff α >= 0.80",
        },
        robustnessPair: {
          vi: "Kiểm định Human-Human α trước, sau đó mới đo Human-LLM α và hiệu chỉnh DSL (Egami et al., 2024) nếu chạy hồi quy",
          en: "Verify Human-Human α first, then benchmark Human-LLM α and apply DSL correction if running downstream regressions",
          zh: "先验证人-人信度 α，再核验人-机信度 α；若接入回归须采用 DSL 校正",
        },
        rationale: {
          vi: "Krippendorff's α vượt trội hơn tỷ lệ đồng thuận thô (%) vì hiệu chỉnh đồng thuận ngẫu nhiên và xử lý được dữ liệu thiếu, đa người mã hóa và thang đo thứ bậc/định danh.",
          en: "Krippendorff's α outperforms raw percent agreement by correcting for chance agreement across nominal/ordinal scales and multiple coders.",
          zh: "Krippendorff α 校正了随机一致率，并支持多编码员、缺失值及定类/定序变量，显著优于简单一致率。",
        },
        pitfallWarning: {
          vi: "Chỉ báo cáo phần trăm trùng khớp thô (% agreement) hoặc dùng LLM mã hóa 100% tập dữ liệu mà không có mẫu kiểm định chéo độc lập của con người.",
          en: "Reporting raw percent agreement alone, or letting an LLM code 100% of texts without an independent human-coded validation set.",
          zh: "仅报告简单百分比一致率，或未经人工独立校验集便直接采用 100% LLM 编码结果。",
        },
        glossaryLinks: [
          { slug: "krippendorffs-alpha", label: "Krippendorff α ↗" },
          { slug: "qualitative-content-analysis-mayring", label: "Content Analysis ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (irr::kripp.alpha)",
            code: `# Q1 Intercoder Reliability Audit (Human1, Human2, LLM)
library(irr)

# Rows = coders (Human1, Human2, LLM), Columns = coded text units
mat_hh <- rbind(df_val$human1, df_val$human2)
mat_hl <- rbind(df_val$human_gold, df_val$llm_pred)

cat("Human-Human Krippendorff alpha:\\n")
print(kripp.alpha(mat_hh, method = "nominal"))

cat("Human-LLM Krippendorff alpha:\\n")
print(kripp.alpha(mat_hl, method = "nominal"))`,
          },
          {
            id: "python",
            label: "Python (krippendorff + F1)",
            code: `# pip install krippendorff scikit-learn
import krippendorff
from sklearn.metrics import classification_report

alpha_hh = krippendorff.alpha(reliability_data=[human1, human2], level_of_measurement="nominal")
alpha_hl = krippendorff.alpha(reliability_data=[human_gold, llm_pred], level_of_measurement="nominal")
print(f"Human-Human alpha: {alpha_hh:.3f} | Human-LLM alpha: {alpha_hl:.3f}")
print(classification_report(human_gold, llm_pred))`,
          },
        ],
      },
      {
        id: "reflexive-ta",
        label: { vi: "Reflexive Thematic Analysis (Braun & Clarke, 2019/2022)", en: "Reflexive Thematic Analysis (Braun & Clarke)", zh: "反思性主题分析 (Braun & Clarke)" },
        summary: {
          vi: "Phân tích diễn giải sâu (Big Q) tập trung vào ý nghĩa tiềm ẩn (latent themes) và tính phản tư của tác giả — KHÔNG tính hệ số đồng thuận ICR.",
          en: "Interpretive 'Big Q' analysis focused on latent shared-meaning themes and researcher reflexivity — intentionally rejects positivist ICR scores.",
          zh: "深度阐释型（Big Q）主题分析，聚焦潜层共享意义与研究者反思性，明确不追求实证主义编码员一致率。",
        },
        recommendedEstimator: {
          vi: "Braun & Clarke 6-Phase Reflexive TA (Familiarization -> Latent Coding -> Theme Generation -> Reflexive Review)",
          en: "Braun & Clarke 6-Phase Reflexive TA + Reflexivity Journal & Thematic Map",
          zh: "Braun & Clarke 六阶段反思性主题分析 + 反思日志与主题图谱",
        },
        robustnessPair: {
          vi: "Tránh lẫn lộn nhận thức luận (không gán ICR/codebook cứng vào Reflexive TA) + Phân biệt rõ Theme (ý nghĩa trung tâm) vs. Topic Summary",
          en: "Maintain epistemological coherence (no positivist ICR in Reflexive TA) + Distinguish central-meaning Themes from flat Topic Summaries",
          zh: "保持认识论一致（不在反思性 TA 中硬套 ICR）+ 严格区分核心意义主题与浅层话题摘要",
        },
        rationale: {
          vi: "Braun & Clarke (2022) liên tục cảnh báo lỗi phổ biến nhất khiến bài TA bị bác là trộn lẫn thuật ngữ định lượng (inter-rater reliability) vào Reflexive TA hoặc chỉ liệt kê \"chủ đề tóm tắt câu hỏi\".",
          en: "Braun & Clarke (2022) warn that mixing positivist ICR into Reflexive TA or reporting mere topic summaries is the #1 desk-reject trigger.",
          zh: "Braun & Clarke (2022) 反复强调，将实证信度硬套入反思性 TA 或仅输出浅层话题摘要是首要拒稿原因。",
        },
        pitfallWarning: {
          vi: "Dùng AI sinh chủ đề theo đúng câu hỏi phỏng vấn (Domain Summaries) thay vì khai phá cấu trúc ý nghĩa tiềm ẩn xuyên suốt dữ liệu.",
          en: "Letting AI output flat domain summaries mirroring interview questions instead of deep latent meaning patterns.",
          zh: "让 AI 按访谈问题顺序输出浅层摘要，而非提炼贯穿语料的深层意义主题。",
        },
        glossaryLinks: [
          { slug: "reflexive-thematic-analysis-braun-clarke-2019", label: "Reflexive TA ↗" },
          { slug: "thematic-analysis", label: "Thematic Analysis ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Reflexive TA 6-Phase Checklist",
            code: `# BRAUN & CLARKE (2022) REFLEXIVE TA PROTOCOL: [TOPIC]
Phase 1: Deep Familiarization (read/re-read transcripts + initial reflexive notes)
Phase 2: Semantic & Latent Coding (human-led, iterative, no rigid pre-set codebook)
Phase 3: Generating Candidate Themes (central organizing concept, NOT topic buckets)
Phase 4: Developing & Reviewing Themes (check coherence against full dataset)
Phase 5: Refining, Defining & Naming Themes (evocative analytical names)
Phase 6: Writing Up (analytic narrative + vivid extracts, epistemological coherence).`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "kripp_alpha",
        kind: "number",
        label: { vi: "Hệ số đồng thuận Krippendorff's α (Cho Content Analysis / Coding Reliability)", en: "Krippendorff's α (Content Analysis / Coding Reliability)", zh: "Krippendorff α 编码信度（内容分析适用）" },
        min: 0.4,
        max: 1.0,
        step: 0.02,
        defaultValue: 0.84,
        benchmarkLabel: "α >= 0.80 (tentative >= 0.67)",
        evaluate: (v) =>
          v >= 0.8
            ? { status: "pass", note: { vi: "Đạt chuẩn vàng Krippendorff (>= 0.80): codebook đủ sắc nét để tin cậy kết quả mã hóa.", en: "Meets Krippendorff gold standard (>= 0.80): codebook definitions are crisp and reliable.", zh: "达到 Krippendorff 黄金标准（>= 0.80），编码本清晰可靠。" } }
            : v >= 0.67
              ? { status: "warn", note: { vi: "Mức chấp nhận tạm thời (0.67–0.79): chỉ nên rút kết luận thận trọng, cần tinh chỉnh định nghĩa biên trong codebook.", en: "Tentative reliability (0.67-0.79): refine boundary rules and anchor examples in codebook.", zh: "处于暂可接受区间（0.67-0.79）：须细化编码本边界规则与正反示例。" } }
              : { status: "fail", note: { vi: "Độ tin cậy quá thấp (α < 0.67): dừng mã hóa đại trà, họp hiệu chuẩn lại giữa các mã hóa viên ngay!", en: "Unacceptable reliability (< 0.67): halt full coding and recalibrate coders immediately.", zh: "信度过低（< 0.67）：请立即暂停大规模编码并重新校准！" } },
      },
      {
        id: "val_share",
        kind: "number",
        label: { vi: "Tỷ lệ mẫu kiểm định chéo độc lập của con người (% Corpus)", en: "Independent Human Double-Coded Validation Share (%)", zh: "人工独立双盲校验样本占比 (%)" },
        min: 0,
        max: 50,
        step: 5,
        defaultValue: 20,
        benchmarkLabel: ">= 15–20% (or >= 200 units)",
        evaluate: (v) =>
          v >= 15
            ? { status: "pass", note: { vi: "Đủ mẫu kiểm định chéo chuẩn Q1 (15–20%+ hoặc tối thiểu 200 đơn vị ngẫu nhiên).", en: "Solid Q1 validation sample (>= 15-20% or >= 200 random units).", zh: "达到 Q1 校验比例标准（>= 15-20% 或 200 条以上随机样本）。" } }
            : v >= 10
              ? { status: "warn", note: { vi: "Mức tối thiểu (10%): ổn nếu tập dữ liệu rất lớn (> 3,000 văn bản), nên tăng lên 15% cho cỡ mẫu nhỏ.", en: "Borderline (10%): acceptable for very large corpora (> 3,000), increase to 15% for smaller sets.", zh: "偏低（10%）：超大语料尚可，中小样本建议提升至 15% 以上。" } }
              : { status: "fail", note: { vi: "Thiếu kiểm định chéo (< 10%): không thể chứng minh độ ổn định của codebook hay phân loại LLM.", en: "Insufficient validation (< 10%): cannot substantiate coding or LLM accuracy.", zh: "校验样本严重不足（< 10%）：无法证明编码或 AI 分类可靠性。" } },
      },
      {
        id: "epistemic_fit",
        kind: "boolean",
        label: { vi: "Nhất quán nhận thức luận (Không trộn ICR cứng vào Reflexive TA)", en: "Epistemological Coherence Verified (No Hybrid TA Confusion)", zh: "已核验认识论一致性（未混用实证 ICR 与反思性 TA）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Braun & Clarke, 2022)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Nhất quán hoàn hảo giữa mục tiêu nghiên cứu, trường phái TA/CA và tiêu chí đánh giá chất lượng.", en: "Clean alignment across research questions, TA/CA school, and quality criteria.", zh: "研究问题、TA/CA 流派与质量评估标准高度一致。" } }
            : { status: "fail", note: { vi: "Lỗi kinh điển bị Reviewer bác bài: hãy chốt rõ theo Reflexive TA hay Coding-Reliability Content Analysis.", en: "Classic desk-reject error: commit clearly to either Reflexive TA or Coding-Reliability CA.", zh: "经典拒稿雷区：请明确选择反思性 TA 或编码信度内容分析。" } },
      },
      {
        id: "anchor_examples",
        kind: "boolean",
        label: { vi: "Codebook có đủ Định nghĩa, Quy tắc loại trừ & Ví dụ ranh giới", en: "Codebook Includes Inclusion/Exclusion Rules & Boundary Examples", zh: "编码本包含纳入/排除规则与边界示例" },
        defaultValue: true,
        benchmarkLabel: "Required for Replication",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đảm bảo khả năng tái lập cao cho cả mã hóa viên người lẫn prompt LLM.", en: "Ensures high reproducibility for both human annotators and LLM prompts.", zh: "同时保障人工编码员与 LLM 提示词的高复现性。" } }
            : { status: "warn", note: { vi: "Bổ sung ví dụ ranh giới (edge cases) giúp giảm mạnh sai lệch mã hóa.", en: "Adding edge-case counterexamples sharply improves coding consistency.", zh: "补充边界反例可显著降低编码分歧。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng LLM thay hoàn toàn con người trong Reflexive TA", en: "No AI-Only Reflexive Thematic Analysis", zh: "严禁用 AI 完全替代反思性主题分析" }, detail: { vi: "Reflexive TA đòi hỏi chủ thể tính và sự diễn giải bối cảnh sâu của nhà nghiên cứu — AI chỉ tạo ra tóm tắt bề mặt.", en: "Reflexive TA requires human subjectivity and latent contextual interpretation; LLMs only produce surface summaries.", zh: "反思性 TA 依赖研究者的主体阐释，AI 仅能生成浅层语义归纳。" } },
      { zone: "red", title: { vi: "Cấm báo cáo kết quả mã hóa LLM mà không kiểm định với Gold Standard", en: "No Unvalidated LLM Content Coding", zh: "严禁未经金标准校验直接发表 LLM 编码" }, detail: { vi: "Mọi phân loại bằng LLM bắt buộc phải đo Krippendorff's α / F1 trên tập ngẫu nhiên do chuyên gia gán nhãn độc lập.", en: "Every LLM classification pipeline must report Krippendorff's α / class-level F1 against an independent human gold set.", zh: "所有 LLM 分类必须对照独立人工金标准报告 α 与各类别 F1。" } },
      { zone: "red", title: { vi: "Cấm sửa đổi Codebook sau khi đã nhìn kết quả để ép α tăng giả tạo", en: "No Post-Hoc Codebook Tuning on Test Set", zh: "严禁在测试集上事后调优编码本凑信度" }, detail: { vi: "Phải tách riêng tập phát triển codebook (dev set) và tập kiểm định độ tin cậy cuối cùng (held-out test set).", en: "Strictly separate codebook-tuning samples from the held-out reliability test sample.", zh: "必须将编码本调试集与最终信度测试集严格隔离。" } },
      { zone: "yellow", title: { vi: "Dùng LLM làm mã hóa viên phụ (AI-as-Second-Coder) cho Content Analysis", en: "LLM as Calibrated Second Coder (CA)", zh: "以校准后的 LLM 作为内容分析第二编码员" }, detail: { vi: "Khả thi khi codebook rõ ràng, temperature = 0, chạy lặp kiểm tra ổn định và con người phân xử mọi trường hợp bất đồng.", en: "Valid for explicit codebooks at temperature = 0 with stability runs and mandatory human adjudication of disagreements.", zh: "在编码本清晰、temperature=0 且人工裁决所有分歧的前提下可行。" } },
      { zone: "yellow", title: { vi: "Phát hiện độ trôi mã hóa (Codebook Drift) theo thời gian", en: "Automated Codebook Drift Auditing", zh: "编码本漂移自动排查" }, detail: { vi: "Dùng AI so sánh các đoạn mã hóa đầu kỳ và cuối kỳ để phát hiện khi mã hóa viên tự thay đổi tiêu chí ngầm.", en: "Use AI to compare early vs. late coded excerpts to catch subtle human coder drift.", zh: "利用 AI 对比前后期编码片段，及时发现人工编码标准漂移。" } },
      { zone: "yellow", title: { vi: "Chuẩn hóa prompt phân loại đa ngôn ngữ", en: "Multilingual Classification Calibration", zh: "多语种分类校准" }, detail: { vi: "Khi mã hóa văn bản tiếng Việt/Trung/Anh bằng LLM, phải đo F1 riêng cho từng ngôn ngữ tránh thiên lệch ngôn ngữ.", en: "Evaluate LLM accuracy separately by language when coding multilingual corpora.", zh: "处理多语种语料时，须按语种分别核验 LLM 分类精度。" } },
      { zone: "green", title: { vi: "Viết mã tính Krippendorff α, Cohen κ và Ma trận nhầm lẫn", en: "Reliability & Confusion Matrix Scripts", zh: "信度计算与混淆矩阵脚本" }, detail: { vi: "Sinh nhanh script R/Python tính đủ α, κ, Precision/Recall/F1 theo từng mã.", en: "Generate reproducible R/Python scripts for α, κ, and per-code confusion matrices.", zh: "一键生成 R/Python 信度与逐类别混淆矩阵脚本。" } },
      { zone: "green", title: { vi: "Tinh chỉnh cấu trúc bảng Codebook chuẩn phụ lục Q1", en: "Publication-Ready Codebook Formatting", zh: "期刊附录级编码本排版" }, detail: { vi: "Định dạng bảng gồm Tên mã, Định nghĩa lý thuyết, Quy tắc bao gồm/loại trừ và Ví dụ gốc.", en: "Format structured codebook tables with code names, definitions, inclusion/exclusion rules, and exemplars.", zh: "规范排版编码名称、定义、纳入排除规则与原话示例表。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ Thematic Map & phân bố tần suất mã", en: "Thematic Map & Code-Frequency Visuals", zh: "主题图谱与码频可视化" }, detail: { vi: "Tạo nhanh đồ thị trực quan hóa quan hệ giữa các chủ đề chính và chủ đề phụ.", en: "Build clean visual thematic maps and code-distribution charts.", zh: "绘制清晰的主题关系图谱与编码频次分布图。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu áp dụng Phân tích Chủ đề / Nội dung với codebook do nhóm tác giả xây dựng và hiệu chuẩn độc lập trên mẫu kiểm định chéo (Krippendorff's α >= 0.80). Nếu có sử dụng LLM hỗ trợ gắn mã sơ bộ, toàn bộ tham số (model, phiên bản, temperature = 0, prompt) và kết quả đối chiếu với chuẩn vàng của con người được công bố đầy đủ trong Phụ lục.",
      en: "This Thematic / Content Analysis study developed and calibrated its codebook independently on a human double-coded validation sample (Krippendorff's α >= 0.80). Any LLM-assisted coding used fixed prompts (temperature = 0) with full model-version disclosure and human gold-standard benchmarking in the Appendix.",
      zh: "本主题/内容分析研究的编码本由作者团队构建并在人工双盲校验集上独立校准（Krippendorff α >= 0.80）。任何 LLM 辅助编码均固定提示词与 temperature=0，并在附录完整披露模型版本及人工金标准对比指标。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn Trường phái TA vs. CA & Nhận thức luận", en: "TA vs. CA Epistemology Selection", zh: "TA 与 CA 流派及认识论选型" }, goal: { vi: "Tránh lỗi trộn lẫn Reflexive TA với Content Analysis định lượng", en: "Avoid epistemological mismatch between TA and CA", zh: "避免反思性 TA 与定量内容分析混用" }, prompt: { vi: "Cho đề tài [TOPIC], hãy so sánh xem nên áp dụng Reflexive Thematic Analysis (Braun & Clarke) hay Deductive/Hybrid Content Analysis (Krippendorff/Mayring), và liệt kê bộ tiêu chí đánh giá chất lượng tương ứng để không bị lỗi trộn lẫn nhận thức luận.", en: "For [TOPIC], compare Reflexive Thematic Analysis (Braun & Clarke) vs. Content Analysis (Krippendorff/Mayring) and list the epistemologically coherent quality criteria for the recommended choice.", zh: "针对 [TOPIC]，请对比反思性主题分析与内容分析的适用性，并列出与所选流派认识论完全一致的质量评估标准。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Xây dựng Codebook Chuẩn Q1 (Quy tắc Biên & Ví dụ)", en: "Q1 Codebook Architecture", zh: "Q1 级编码本架构设计" }, goal: { vi: "Thiết kế bộ mã có ranh giới sắc nét và ví dụ ranh giới chống mơ hồ", en: "Build crisp code definitions with inclusion/exclusion edge cases", zh: "制定边界清晰、含正反例的编码本" }, prompt: { vi: "Xây dựng khung Codebook chuẩn Q1 gồm 6–8 mã chính cho đề tài [TOPIC]. Mỗi mã bắt buộc có 5 cột: (1) Tên mã, (2) Định nghĩa khái niệm, (3) Quy tắc đưa vào (Inclusion), (4) Quy tắc loại trừ (Exclusion), (5) Ví dụ ranh giới (Edge case).", en: "Draft a Q1-ready 6-8 code Codebook for [TOPIC] with 5 columns per code: Name, Conceptual Definition, Inclusion Rule, Exclusion Rule, and Boundary Edge-Case Example.", zh: "请为 [TOPIC] 构建 6-8 个核心编码的 Q1 编码本，每项包含名称、概念定义、纳入规则、排除规则与边界示例。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Thiết kế Prompt Hiệu chuẩn LLM-as-Second-Coder", en: "Calibrated LLM-as-Second-Coder Prompt", zh: "LLM 第二编码员校准提示词" }, goal: { vi: "Ép đầu ra JSON có cấu trúc kèm trích dẫn bằng chứng nguyên văn", en: "Enforce structured JSON coding with verbatim evidence spans", zh: "强制输出结构化 JSON 与原文依据片段" }, prompt: { vi: "Viết system prompt chuẩn hóa (temperature = 0, đầu ra JSON) để thử nghiệm LLM làm bộ mã hóa phụ cho đề tài [TOPIC], yêu cầu mô hình luôn trả về mã dự đoán, mức tự tin và đoạn trích nguyên văn từ văn bản nguồn để con người kiểm tra.", en: "Write a deterministic (temperature = 0, JSON output) system prompt for piloting an LLM as a second coder on [TOPIC], requiring code label, confidence, and exact verbatim evidence spans for human auditing.", zh: "请为 [TOPIC] 编写确定性（temperature=0，JSON 输出）LLM 第二编码员提示词，强制返回预测标签、置信度与原文依据片段以供人工复核。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Viết Mã Kiểm định Krippendorff α & Ma trận Nhầm lẫn", en: "Krippendorff α & Confusion Matrix Script", zh: "Krippendorff α 与混淆矩阵代码" }, goal: { vi: "Đo lường khách quan độ đồng thuận Người–Người và Người–AI", en: "Quantify Human-Human and Human-LLM agreement rigorously", zh: "量化人-人与人-机编码一致率" }, prompt: { vi: "Viết script Python/R tính Krippendorff's α, Cohen's κ và báo cáo Precision/Recall/F1 theo từng lớp mã giữa 2 chuyên gia và LLM trên tập mẫu kiểm định 20% cho đề tài [TOPIC].", en: "Write a Python/R script computing Krippendorff's α, Cohen's κ, and per-class Precision/Recall/F1 across two human coders and an LLM on a 20% validation set for [TOPIC].", zh: "请为 [TOPIC] 编写 Python/R 脚本，在 20% 校验集上计算双人及人机之间的 Krippendorff α、Cohen κ 与逐类 F1。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Nâng cấp từ Topic Summary lên Latent Themes (Reflexive TA)", en: "Elevating Topic Summaries to Latent Themes", zh: "从浅层摘要升华为潜层主题" }, goal: { vi: "Đáp ứng tiêu chuẩn khắt khe nhất của Braun & Clarke (2022)", en: "Meet Braun & Clarke's (2022) latent-meaning standard", zh: "达到 Braun & Clarke (2022) 深层意义标准" }, prompt: { vi: "Giúp tôi kiểm tra danh sách chủ đề dự kiến cho đề tài [TOPIC]: chỉ ra chủ đề nào mới chỉ là 'tóm tắt bề mặt' (topic summary) và gợi ý cách tái đặt tên, tái cấu trúc thành 'chủ đề ý nghĩa tiềm ẩn' (central organizing concept).", en: "Audit my candidate themes for [TOPIC]: flag any flat 'topic summaries' and show how to reframe them into rich latent themes anchored by a central organizing concept.", zh: "请审查我为 [TOPIC] 拟定的候选主题：标出流于表面的话题摘要，并指导重构为具有核心组织概念的潜层主题。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 về Độ tin cậy & Minh bạch AI", en: "Reviewer-2 TA/CA & AI Audit", zh: "审稿人信度与 AI 透明性质询" }, goal: { vi: "Chuẩn bị lập luận bảo vệ codebook, mẫu kiểm định và tuyên bố AI", en: "Prepare rigorous defenses for coding reliability and AI disclosure", zh: "准备编码信度与 AI 透明声明答辩" }, prompt: { vi: "Đóng vai Reviewer 2 thẩm định bài viết TA/CA có ứng dụng AI cho đề tài [TOPIC]. Liệt kê 5 câu hỏi khắt khe nhất về thiên lệch phân loại AI, độ trôi mã hóa, tính nhất quán nhận thức luận và cách trả lời bằng bằng chứng.", en: "Act as Reviewer 2 auditing an AI-assisted TA/CA manuscript on [TOPIC]. List the 5 sharpest critiques regarding LLM classification bias, coder drift, and epistemological coherence, with evidence-based rebuttals.", zh: "请扮演 2 号审稿人评审 [TOPIC] 的 AI 辅助 TA/CA 稿件，列出关于 AI 分类偏误、编码漂移与认识论一致性的 5 大质疑及回应策略。" } },
    ],
  },

  "phenomenology-narrative": {
    methodSlug: "phenomenology-narrative",
    accent: "violet",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Hiện tượng học & Tự sự (Phenomenology / IPA / Narrative) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Phenomenology (IPA) & Narrative Inquiry in the AI Era",
      zh: "旗舰专项升级：AI 时代的现象学 (IPA) 与叙事探究实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến IPA/Hermeneutic/Narrative · Kiểm toán Epoche & Độ sâu Trải nghiệm · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: IPA/Narrative Router · Epoche & Depth Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：IPA/叙事选型 · 悬置与深度审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "phenomenology", label: "Phenomenology ↗" },
      { slug: "hermeneutic-phenomenology", label: "Hermeneutic ↗" },
      { slug: "bracketing-epoche", label: "Bracketing / Epoché ↗" },
      { slug: "narrative-research", label: "Narrative Inquiry ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn IPA / Hiện tượng học / Tự sự", en: "1. IPA / Narrative Router", zh: "1. 现象学与叙事选型" },
      auditor: { vi: "2. Kiểm toán Epoche & Độ sâu Idiographic", en: "2. Epoche & Rigor Auditor", zh: "2. 悬置与深度审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Trải nghiệm sống (lived experience) về kiệt sức cảm xúc và mất ý nghĩa nghề nghiệp của nhân sự công nghệ sau làn sóng sa thải AI",
      en: "The lived experience of identity loss and emotional recovery among tech workers displaced by AI restructuring",
      zh: "科技从业者在 AI 重组裁员后经历职业失落与意义重构的生活体验研究",
    },
    auditReportPrefix: "phenomenology-narrative-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Độ sâu Hiện tượng học & Tự sự (Smith / van Manen / Riessman)",
      en: "Q1 Phenomenology & Narrative Inquiry Rigor Audit",
      zh: "Q1 现象学与叙事探究严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "ipa-smith",
        label: { vi: "Interpretative Phenomenological Analysis (IPA — Smith et al., 2022)", en: "Interpretative Phenomenological Analysis (IPA)", zh: "阐释现象学分析 (IPA)" },
        summary: {
          vi: "Mẫu nhỏ đồng nhất (n = 4–10) đi sâu tối đa vào từng cá nhân (idiographic) trước khi tìm nhóm chủ đề trải nghiệm chung (GETs).",
          en: "Small homogeneous sample (n = 4–10) prioritizing deep case-by-case idiographic analysis before synthesizing Group Experiential Themes (GETs).",
          zh: "小规模同质样本（n=4-10），先逐案深度特质分析 (PETs)，再综合群体体验主题 (GETs)。",
        },
        recommendedEstimator: {
          vi: "Smith, Flowers & Larkin (2022) Updated IPA: Exploratory Notes -> Experiential Statements -> PETs -> GETs",
          en: "Updated IPA (Smith et al., 2022): Exploratory Notes -> PETs (Personal) -> GETs (Group)",
          zh: "新版 IPA 流程（Smith 等, 2022）：探索性批注 -> 个体体验主题 (PETs) -> 群体体验主题 (GETs)",
        },
        robustnessPair: {
          vi: "Double Hermeneutic (tác giả diễn giải cách người tham gia diễn giải trải nghiệm của họ) + Nhật ký phản tư (Reflexive Journal)",
          en: "Explicit Double Hermeneutic + Reflexive Audit Trail preserving convergent and divergent individual voices",
          zh: "显性双重阐释循环 + 反思性审计日志（保留个体趋同与分歧声音）",
        },
        rationale: {
          vi: "Phiên bản IPA 2022 đổi thuật ngữ sang PETs (Personal Experiential Themes) và GETs (Group Experiential Themes) để nhấn mạnh tính đặc thù cá nhân không bị hòa tan vào trung bình nhóm.",
          en: "Updated IPA (2022) uses PETs and GETs to protect idiographic depth so individual lived realities are never flattened into generic group averages.",
          zh: "2022 版 IPA 改用 PETs 与 GETs 术语，强调个体独特体验绝不可被群体均值抹平。",
        },
        pitfallWarning: {
          vi: "Phỏng vấn 25–30 người quá hời hợt (nhầm cỡ mẫu survey/GT sang IPA) làm mất sạch bản sắc idiographic.",
          en: "Interviewing 25-30 participants superficially, which destroys IPA's idiographic commitment.",
          zh: "盲目追求 25-30 例大样本却浅尝辄止，彻底丧失 IPA 的特质深度。",
        },
        glossaryLinks: [
          { slug: "phenomenology", label: "Phenomenology ↗" },
          { slug: "hermeneutic-circle", label: "Hermeneutic Circle ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "IPA 2022 Analysis Protocol",
            code: `# UPDATED IPA (SMITH ET AL., 2022) WORKFLOW: [TOPIC]
Step 1: Complete Case #1 fully before opening Case #2 (Idiographic discipline)
  - Left margin: Exploratory Notes (Descriptive, Linguistic, Conceptual)
  - Right margin: Experiential Statements -> Cluster into PETs (Personal Experiential Themes)
Step 2: Repeat independently for Cases #2..#N (bracketing prior case themes)
Step 3: Cross-case synthesis -> Group Experiential Themes (GETs)
  - Show BOTH convergence AND divergence across named pseudonyms.`,
          },
        ],
      },
      {
        id: "narrative-riessman",
        label: { vi: "Narrative Inquiry (Riessman / Clandinin & Connelly)", en: "Narrative Inquiry (Structural & Thematic)", zh: "叙事探究 (Riessman / Clandinin)" },
        summary: {
          vi: "Giữ nguyên mạch truyện hoàn chỉnh theo thời gian (plot, bước ngoặt, giọng kể) thay vì cắt vụn thành các mảnh mã rời rạc.",
          en: "Preserves intact chronological stories (plot, turning points, narrator positioning) rather than fracturing text into isolated codes.",
          zh: "保留完整时间叙事脉络（情节、转折点、叙事者定位），而非将文本切碎为孤立编码片段。",
        },
        recommendedEstimator: {
          vi: "Riessman (2008) Thematic + Structural Narrative Analysis (Labov Plot Elements & Turning-Point Restorying)",
          en: "Riessman (2008) Thematic & Structural Narrative Analysis (Plot Arcs & Epiphanies)",
          zh: "Riessman 主题与结构叙事分析（情节弧线与顿悟转折点）",
        },
        robustnessPair: {
          vi: "Phân tích 3 chiều không gian tự sự (Temporality, Sociality, Place) + Kiểm chứng câu chuyện với chính người kể (Restorying Check)",
          en: "3D Narrative Space (Temporality, Sociality, Place) + Participant Restorying Validation",
          zh: "三维叙事空间（时间性、社会性、场所）+ 受访者叙事重构核验",
        },
        rationale: {
          vi: "Khác với TA cắt nhỏ văn bản, Narrative Inquiry coi chính cách con người sắp xếp câu chuyện (đoạn nhấn mạnh, khoảng lặng, ẩn dụ) là dữ liệu cốt lõi.",
          en: "Unlike fragmenting coding methods, Narrative Inquiry treats story structure, silences, and metaphors as primary analytical evidence.",
          zh: "与切片式编码不同，叙事探究将讲述顺序、停顿留白与隐喻本身视为核心分析证据。",
        },
        pitfallWarning: {
          vi: "Cắt nát câu chuyện bằng phần mềm/AI thành từng câu rời làm đứt gãy mạch tự sự và bối cảnh tiểu sử.",
          en: "Chunking stories via AI/software into isolated sentences, destroying biographical sequence and voice.",
          zh: "用 AI 将完整故事切碎成孤立短句，彻底破坏传记脉络与叙事声音。",
        },
        glossaryLinks: [
          { slug: "narrative-research", label: "Narrative Inquiry ↗" },
          { slug: "bracketing-epoche", label: "Bracketing ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Narrative Structural Log",
            code: `# NARRATIVE INQUIRY STRUCTURAL LOG (RIESSMAN): [TOPIC]
- Abstract & Orientation: Who, when, where does the story begin?
- Complicating Action / Epiphany: Turning-point crisis or disruption
- Linguistic & Metaphor Markers: Repeated metaphors, hesitations, shifts in pronoun ("I" vs "we")
- Resolution & Coda: How narrator reconciles past experience with present identity.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "sample_homog",
        kind: "number",
        label: { vi: "Cỡ mẫu đồng nhất chuyên sâu (IPA: 4–10; Phenomenology: 5–15)", en: "Purposive Homogeneous Sample Size (n)", zh: "目的性同质深度样本量 (n)" },
        min: 1,
        max: 30,
        step: 1,
        defaultValue: 8,
        benchmarkLabel: "4–12 (deep idiographic)",
        evaluate: (v) =>
          v >= 4 && v <= 15
            ? { status: "pass", note: { vi: "Cỡ mẫu lý tưởng cho độ sâu hiện tượng học/IPA chuẩn Q1.", en: "Ideal sample window for deep idiographic phenomenological rigor.", zh: "非常适合深度现象学/IPA 研究的样本区间。" } }
            : v < 4
              ? { status: "warn", note: { vi: "Cỡ mẫu rất nhỏ (1–3): chỉ phù hợp nghiên cứu tiểu sử dọc nhiều vòng phỏng vấn sâu (3+ vòng/người).", en: "Very small n (1-3): viable only with multi-interview longitudinal biographical depth.", zh: "极小样本（1-3）：仅适合每人多轮深度纵向传记访谈。" } }
              : { status: "warn", note: { vi: "Cỡ mẫu lớn (> 15): cảnh giác nguy cơ phân tích nông, đánh mất chiều sâu từng trường hợp cá nhân.", en: "Large n (> 15): guard against sacrificing idiographic case-by-case depth.", zh: "样本偏大（> 15）：须警惕退化为浅层归纳而丧失个案深度。" } },
      },
      {
        id: "bracketing_done",
        kind: "boolean",
        label: { vi: "Đã thực hiện Nhật ký Bracketing (Epoche) / Phản tư vị thế tác giả", en: "Bracketing (Epoche) / Reflexive Positionality Log Kept", zh: "已完整记录悬置 (Epoche) 或反思立场日志" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Husserl / van Manen)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chứng minh rõ tác giả chủ động kiểm soát định kiến cá nhân trước và trong khi diễn giải.", en: "Demonstrates disciplined reflexivity regarding researcher preconceptions.", zh: "清晰展现研究者对先入之见的自觉悬置与反思。" } }
            : { status: "fail", note: { vi: "Thiếu tuyên bố phản tư/Epoche: bài hiện tượng học gần như chắc chắn bị yêu cầu chỉnh sửa lớn.", en: "Missing bracketing/reflexivity documentation triggers major revisions.", zh: "缺少悬置或反思记录将几乎必然导致大修。" } },
      },
      {
        id: "verbatim_depth",
        kind: "boolean",
        label: { vi: "Bảo toàn khoảng lặng, cảm xúc & phân tích ngôn ngữ trong biên bản", en: "Transcripts Preserve Pauses, Emotion & Linguistic Nuance", zh: "逐字稿完整保留停顿、情感与隐喻细节" },
        defaultValue: true,
        benchmarkLabel: "Mandatory for IPA / Narrative",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn: giữ nguyên sắc thái ngôn ngữ giúp tầng phân tích linguistic notes thật sự có chiều sâu.", en: "High fidelity: preserves linguistic texture essential for IPA and narrative analysis.", zh: "高保真语料：为语言层与隐喻层阐释提供坚实支撑。" } }
            : { status: "fail", note: { vi: "Biên bản đã bị AI \"làm sạch\" mất ngữ điệu/khoảng lặng: làm hỏng dữ liệu hiện tượng học!", en: "Over-cleaned AI transcripts erase pauses and hesitation cues vital to phenomenology.", zh: "经 AI 过度润色的逐字稿会抹去停顿与犹豫线索，损害现象学证据！" } },
      },
      {
        id: "divergence_shown",
        kind: "boolean",
        label: { vi: "Trình bày cả Sự hội tụ (Convergence) lẫn Dị biệt cá nhân (Divergence)", en: "Both Cross-Case Convergence and Individual Divergence Shown", zh: "同时呈现跨个案趋同与个体差异张力" },
        defaultValue: true,
        benchmarkLabel: "Q1 IPA Standard (Nizza et al., 2021)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn 4 tiêu chí xuất sắc của Nizza, Farr & Smith (2021).", en: "Satisfies Nizza, Farr & Smith's (2021) four quality indicators of excellent IPA.", zh: "符合 Nizza 等 (2021) 卓越 IPA 四大质量标准。" } }
            : { status: "warn", note: { vi: "Bổ sung đoạn so sánh dị biệt giữa các cá nhân để tránh cảm giác ép đồng nhất trải nghiệm.", en: "Highlight individual divergence alongside shared themes to honor lived complexity.", zh: "建议补充个体分歧对比，避免强行拉平生活体验。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI \"làm mượt\" hoặc tóm tắt thay việc đọc từng dòng biên bản", en: "No AI Smoothing or Summarizing Away Lived Nuance", zh: "严禁用 AI 润色清洗或摘要替代逐行阅读" }, detail: { vi: "Khoảng lặng, lặp từ, ngập ngừng và ẩn dụ là linh hồn của dữ liệu hiện tượng học và tự sự.", en: "Hesitations, repetitions, and raw metaphors are core phenomenological evidence, not noise to clean away.", zh: "停顿、重复、迟疑与原生态隐喻本身就是核心现象学证据。" } },
      { zone: "red", title: { vi: "Cấm dùng AI đóng vai trải nghiệm sống thay con người", en: "No Synthetic AI Personas for Lived Experience", zh: "严禁用 AI 虚拟人格替代人类生活体验" }, detail: { vi: "AI không có thân thể, ký ức hay trải nghiệm sống thực thụ — dữ liệu phỏng vấn ảo là ngụy tạo khoa học.", en: "LLMs have no embodied lived experience; synthetic interviews constitute data fabrication.", zh: "大模型不具备具身生活体验，虚拟访谈属于学术造假。" } },
      { zone: "red", title: { vi: "Cấm tải câu chuyện tiểu sử nhạy cảm lên LLM đám mây", en: "No Cloud Upload of Sensitive Biographical Stories", zh: "严禁将敏感传记故事上传云端大模型" }, detail: { vi: "Dữ liệu tự sự mang tính nhận diện cá nhân rất cao kể cả khi đã xóa tên thật.", en: "Biographical narratives remain indirectly identifiable even after stripping proper names.", zh: "即便删去姓名，个人传记叙事仍具有极高间接可识别风险。" } },
      { zone: "yellow", title: { vi: "Rà soát dấu hiệu thiên kiến trong Nhật ký Bracketing", en: "Reflexive Bracketing Mirror Check", zh: "反思日志偏见镜像自查" }, detail: { vi: "Tác giả viết đoạn phản tư vị thế cá nhân rồi nhờ AI chỉ ra các giả định ngầm chưa được gọi tên.", en: "Share your own positionality memo (not raw participant data) for AI to surface unexamined assumptions.", zh: "仅将作者自身的立场备忘录交由 AI 提示未察觉的隐含预设。" } },
      { zone: "yellow", title: { vi: "Đối chiếu thuật ngữ triết học (Husserl / Heidegger / Merleau-Ponty)", en: "Philosophical Grounding Cross-Check", zh: "现象学哲学根基核对" }, detail: { vi: "Dùng AI tra cứu phân biệt mô tả (Husserl) và diễn giải (Heidegger/Gadamer), sau đó đối chiếu nguồn gốc.", en: "Verify distinctions between descriptive (Husserl) and hermeneutic (Heidegger) traditions against primary texts.", zh: "核对胡塞尔描述现象学与海德格尔阐释现象学差异，并对照原著确认。" } },
      { zone: "yellow", title: { vi: "Kiểm tra tính mạch lạc giữa PETs và GETs (IPA 2022)", en: "PET-to-GET Coherence Check", zh: "PET 至 GET 逻辑连贯性核查" }, detail: { vi: "Kiểm tra xem tên chủ đề nhóm (GETs) có phản ánh đúng bản chất trải nghiệm chứ không biến thành nhãn hành chính khô cứng.", en: "Audit whether Group Experiential Theme names remain evocative and experiential rather than clinical labels.", zh: "核查群体体验主题命名是否保持体验感而非沦为干瘪行政标签。" } },
      { zone: "green", title: { vi: "Gỡ băng nguyên văn cục bộ giữ nguyên dấu ngắt (Offline Whisper)", en: "Verbatim Offline Transcription", zh: "本地离线原真转写" }, detail: { vi: "Dùng Whisper offline tạo bản nháp thô rồi tác giả nghe lại bổ sung ký hiệu khoảng lặng, tiếng thở dài, nhấn giọng.", en: "Run offline Whisper for a first pass, then manually annotate pauses, laughter, and emphasis.", zh: "本地离线生成初稿后，由作者回听录音补标停顿与语气。" } },
      { zone: "green", title: { vi: "Thiết kế câu hỏi phỏng vấn gợi mở trải nghiệm (Lived-Experience Prompts)", en: "Phenomenological Interview Prompt Design", zh: "生活体验式访谈提纲设计" }, detail: { vi: "Chuyển các câu hỏi \"tại sao\" mang tính lý thuyết thành câu hỏi \"hãy kể lại khoảnh khắc cụ thể đó\" chuẩn hiện tượng học.", en: "Convert abstract 'why' questions into concrete 'walk me through that exact moment' phenomenological prompts.", zh: "将抽象追问转化为聚焦具体瞬间的现象学体验式提问。" } },
      { zone: "green", title: { vi: "Kiểm tra 4 tiêu chí chất lượng IPA (Nizza et al., 2021)", en: "Nizza et al. (2021) IPA Quality Checklist", zh: "Nizza 等 (2021) IPA 质量自查" }, detail: { vi: "Rà soát bố cục bài viết: mạch truyện thuyết phục, trích dẫn mạnh, phân tích ngôn ngữ sâu và hội tụ/dị biệt rõ.", en: "Verify compelling narrative, vigorous experiential quotes, close analytic reading, and convergence/divergence.", zh: "对照四大指标自查叙事张力、深度引文、细读阐释与趋同/分歧呈现。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu hiện tượng học / tự sự này được thực hiện thủ công hoàn toàn ở các bước nghe lại băng ghi âm, đánh dấu sắc thái ngôn ngữ, phân tích trường hợp (PETs/GETs) và phản tư Epoche. Không có dữ liệu nhạy cảm của người tham gia nào được tải lên công cụ AI đám mây; AI chỉ hỗ trợ kiểm tra ngữ pháp học thuật bản thảo cuối.",
      en: "All verbatim annotation, idiographic case-by-case interpretation (PETs/GETs), and reflexive bracketing in this phenomenological/narrative study were conducted entirely by the authors. No participant narratives were uploaded to cloud AI systems; AI was restricted to final academic language polishing.",
      zh: "本现象学/叙事研究的所有原声标注、逐案特质阐释（PETs/GETs）与悬置反思均由作者全程人工独立完成。未将任何受访者叙事上传至云端 AI，AI 仅用于终稿学术语言润色。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn Trường phái Hiện tượng học / Tự sự Chuẩn Triết học", en: "Philosophical Tradition Alignment", zh: "现象学哲学流派精准对齐" }, goal: { vi: "Phân biệt rõ Husserl (Descriptive), Heidegger/van Manen (Hermeneutic), IPA và Narrative", en: "Align research goal with Husserl, Heidegger, IPA, or Narrative", zh: "匹配胡塞尔、海德格尔、IPA 或叙事探究传统" }, prompt: { vi: "Cho đề tài [TOPIC], hãy so sánh 3 hướng: (1) Descriptive Phenomenology (Husserl/Giorgi), (2) Updated IPA (Smith et al., 2022), và (3) Narrative Inquiry (Riessman). Đề xuất 1 lựa chọn phù hợp nhất kèm giải trình nhận thức luận.", en: "For [TOPIC], compare Descriptive Phenomenology (Giorgi), Updated IPA (Smith et al., 2022), and Narrative Inquiry (Riessman), recommending the strongest fit with philosophical rationale.", zh: "针对 [TOPIC]，对比描述现象学、新版 IPA (2022) 与叙事探究的适用性，推荐最契合路径并给出哲学认识论依据。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Soạn Câu hỏi Phỏng vấn Khơi gợi Khoảnh khắc Sống", en: "Lived-Experience Interview Guide", zh: "生活体验式深度访谈提纲" }, goal: { vi: "Tránh câu hỏi trừu tượng, đi thẳng vào ký ức cảm giác và bước ngoặt", en: "Elicit concrete sensory memories and turning points", zh: "激发具体情境记忆与情感转折" }, prompt: { vi: "Thiết kế 8 câu hỏi phỏng vấn sâu chuẩn hiện tượng học / tự sự cho đề tài [TOPIC], tập trung gợi mở khoảnh khắc cụ thể, cảm nhận cơ thể/cảm xúc và bước ngoặt nhận thức (tuyệt đối tránh câu hỏi chứa thuật ngữ lý thuyết).", en: "Draft 8 phenomenological/narrative interview questions for [TOPIC] focused on concrete moments, bodily/emotional experience, and turning points (zero academic jargon).", zh: "请为 [TOPIC] 设计 8 道现象学/叙事深度访谈题，聚焦具体瞬间、具身感受与认知转折，避免任何学术术语。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Viết Nhật ký Bracketing (Epoche) & Vị thế Tác giả", en: "Bracketing & Positionality Statement", zh: "悬置日志与研究者立场声明" }, goal: { vi: "Gọi tên các giả định ngầm của tác giả để kiểm soát trong quá trình diễn giải", en: "Surface researcher preconceptions transparently", zh: "透明呈现并反思研究者先入之见" }, prompt: { vi: "Hướng dẫn cấu trúc một đoạn Reflexivity & Bracketing Statement (200 từ) cho đề tài [TOPIC], chỉ rõ 4 câu hỏi tác giả cần tự chất vấn về định kiến cá nhân trước khi bước vào phỏng vấn.", en: "Provide a 200-word Reflexivity & Bracketing framework for [TOPIC], listing 4 critical self-interrogation questions to document before fieldwork.", zh: "请为 [TOPIC] 提供 200 字的反思性与悬置声明结构，并列出田野前作者必须自问的 4 个核心预设审查问题。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Khung Phân tích 3 Tầng IPA (Descriptive / Linguistic / Conceptual)", en: "IPA 3-Layer Exploratory Note Rubric", zh: "IPA 三层探索批注指南" }, goal: { vi: "Giúp phân tích sâu ngôn từ, ẩn dụ và ngữ điệu thay vì tóm tắt thô", en: "Deepen linguistic and conceptual close reading", zh: "深化描述、语言与概念三层细读" }, prompt: { vi: "Xây dựng bảng hướng dẫn thực hành 3 lớp ghi chú IPA (Descriptive, Linguistic, Conceptual) cho đề tài [TOPIC], minh họa cách đọc ẩn dụ, khoảng lặng và sự chuyển đổi đại từ để nâng lên Experiential Statements.", en: "Build a practical rubric for IPA's 3 exploratory note layers (Descriptive, Linguistic, Conceptual) tailored to [TOPIC], illustrating how metaphors and pronoun shifts inform Experiential Statements.", zh: "请为 [TOPIC] 制定 IPA 三层探索批注（描述、语言、概念）实操指南，示范如何从隐喻与人称转换中提炼体验陈述。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Cấu trúc Trình bày GETs / Mạch Tự sự Chuẩn Q1", en: "GETs / Narrative Results Structure", zh: "GETs 与叙事发现章节布局" }, goal: { vi: "Thể hiện song song hội tụ nhóm và sắc thái riêng từng cá nhân", en: "Balance group themes with individual idiographic voice", zh: "兼顾群体主题与个体独特声音" }, prompt: { vi: "Lập dàn ý phần Kết quả cho bài IPA/Narrative về [TOPIC] đáp ứng 4 tiêu chí Nizza et al. (2021): cách trình bày bảng hiện diện chủ đề theo từng nhân vật (bút danh) và kết hợp trích dẫn sâu.", en: "Outline the Results section for an IPA/Narrative paper on [TOPIC] meeting Nizza et al. (2021): include a participant-by-GET presence table and deep analytical commentary.", zh: "请按 Nizza 等 (2021) 标准为 [TOPIC] 规划结果章节，含受访者（化名）-GET 分布表与深度阐释结构。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 (Qualitative Research / QHR)", en: "Reviewer-2 Phenomenology Audit", zh: "质性顶刊审稿人 2 号质询" }, goal: { vi: "Chặn trước các lỗi thường gặp về cỡ mẫu, độ sâu diễn giải và đạo đức", en: "Pre-empt critiques on sample depth, interpretation, and ethics", zh: "提前应对样本深度、阐释层次与伦理质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Qualitative Health Research / Organization Studies phản biện bản thảo hiện tượng học về [TOPIC]. Chỉ ra 5 điểm yếu chí mạng (diễn giải hời hợt, thiếu sắc thái cá nhân, lẫn lộn trường phái, đạo đức ẩn danh) và cách khắc phục.", en: "Act as a QHR/Organization Studies Reviewer 2 critiquing a phenomenological paper on [TOPIC]. Highlight 5 fatal weaknesses (shallow description, lost idiographic voice, tradition mixing, anonymity risks) and fixes.", zh: "请扮演质性顶刊 2 号审稿人评审 [TOPIC] 现象学稿件，指出 5 大高危问题（浅层描述、个体声音淹没、流派混用、匿名风险）及修改建议。" } },
    ],
  },

  "ethnography-netnography": {
    methodSlug: "ethnography-netnography",
    accent: "violet",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Dân tộc học & Dân tộc học Mạng (Ethnography / Netnography) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Ethnography & Netnography (Kozinets) in the AI Era",
      zh: "旗舰专项升级：AI 时代的民族志与网络民族志 (Kozinets) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Ethnography/Netnography · Kiểm toán Immersion & Đạo đức · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Ethnography Router · Immersion & Ethics Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：民族志/网络民族志选型 · 沉浸度与伦理审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "ethnography", label: "Ethnography ↗" },
      { slug: "netnography", label: "Netnography ↗" },
      { slug: "thick-description", label: "Thick Description ↗" },
      { slug: "reflexivity", label: "Reflexivity ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Dân tộc học Thực địa / Mạng", en: "1. Ethnography / Netnography Router", zh: "1. 民族志/网络民族志选型" },
      auditor: { vi: "2. Kiểm toán Đắm mình & Đạo đức Dữ liệu", en: "2. Immersion & Ethics Auditor", zh: "2. 沉浸度与伦理审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Văn hóa tiêu dùng và nghi thức cộng đồng của người dùng bản địa số trong các nhóm đánh giá sản phẩm bền vững trên Reddit/TikTok",
      en: "Digital consumer rituals and communal norm policing in sustainable-living communities on Reddit and TikTok",
      zh: "小红书/Reddit 可持续生活社区中的数字消费仪式与社群规范维护（网络民族志）",
    },
    auditReportPrefix: "ethnography-netnography-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Dân tộc học & Netnography Chuẩn Kozinets (2020) / JCR",
      en: "Q1 Ethnography & Netnography Rigor & Ethics Audit (Kozinets, 2020)",
      zh: "Q1 民族志与网络民族志严谨性与伦理审计报告",
    },
    routerScenarios: [
      {
        id: "kozinets-netnography",
        label: { vi: "Netnography 3.0 (Kozinets, 2020 — Cộng đồng Số & Đa phương thức)", en: "Netnography 3.0 (Kozinets, 2020 — Digital & Multimodal)", zh: "网络民族志 3.0 (Kozinets, 2020)" },
        summary: {
          vi: "Nghiên cứu văn hóa trực tuyến kết hợp dữ liệu điều tra (investigative), tương tác (interactive) và nhật ký đắm mình (immersive journal).",
          en: "Cultural study of online communities integrating investigative traces, interactive engagement, and an immersive researcher journal.",
          zh: "融合调查型痕迹数据、互动型参与数据与沉浸日志的在线文化研究。",
        },
        recommendedEstimator: {
          vi: "Kozinets (2020) 6-Movement Netnography + Immersion Journal + Cloaking/Fabrication Ethics for Quotes",
          en: "Kozinets (2020) 6-Movement Netnography + Immersion Journal + Ethical Quote Cloaking",
          zh: "Kozinets 六步网络民族志 + 沉浸日志 + 引文伦理隐匿 (Cloaking)",
        },
        robustnessPair: {
          vi: "Phân tích đa phương thức (văn bản + meme/video ngắn + bình luận) + Kiểm tra chống truy ngược Google (Reverse-Search Test)",
          en: "Multimodal cultural analysis (text + memes/short video + comments) + Reverse-Search Anonymity Test",
          zh: "多模态文化解读（文本+梗图/短视频+评论）+ 反向搜索匿名核验",
        },
        rationale: {
          vi: "Netnography KHÔNG PHẢI là cạo dữ liệu (web scraping) + chạy sentiment analysis. Nó đòi hỏi sự đắm mình văn hóa kéo dài (prolonged engagement) và mô tả dày (thick description).",
          en: "Netnography is NOT automated web scraping plus sentiment scores — it requires prolonged cultural immersion and Geertzian thick description.",
          zh: "网络民族志绝非爬虫加情感打分，其核心在于持续文化沉浸与格尔茨式深描。",
        },
        pitfallWarning: {
          vi: "Trích dẫn nguyên văn bài đăng công khai trên diễn đàn khiến bất kỳ ai cũng có thể tìm ra danh tính thật của người dùng chỉ bằng 1 lệnh Google.",
          en: "Quoting public forum posts verbatim so anyone can deanonymize the user via a single Google search.",
          zh: "直接原文照引公开论坛帖子，导致任何人都可通过搜索引擎反向定位发帖人真实身份。",
        },
        glossaryLinks: [
          { slug: "netnography", label: "Netnography ↗" },
          { slug: "thick-description", label: "Thick Description ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Kozinets 6-Movement Protocol",
            code: `# KOZINETS (2020) NETNOGRAPHY PROTOCOL: [TOPIC]
1. Initiation: Cultural research question + Ethics/IRB review (Public vs. Semi-private groups)
2. Investigation: Systematic site selection (relevance, activity, interactivity, richness)
3. Immersion: Prolonged immersion journal (minimum 3-6 months; document memes, slang, rituals)
4. Interaction: Optional disclosed participation / online depth interviews with core members
5. Integration: Hermeneutic interpretation (move beyond counts to cultural meanings)
6. Incarnation: Thick description write-up + Reverse-Search Quote Cloaking check.`,
          },
        ],
      },
      {
        id: "org-ethnography",
        label: { vi: "Organizational / Hybrid Ethnography (Thực địa + Kênh số nội bộ)", en: "Organizational / Hybrid Ethnography (Field + Slack/Teams)", zh: "组织/混合民族志（实地 + 数字协作平台）" },
        summary: {
          vi: "Kết hợp quan sát tham dự trực tiếp tại văn phòng/nhà máy với theo dõi tương tác trên Slack, Teams và công cụ AI nội bộ.",
          en: "Combines physical participant observation in offices/factories with digital traces on Slack, Teams, and internal AI workflows.",
          zh: "结合办公室/工厂实地参与观察与 Slack、Teams 及企业内部 AI 工作流数字追踪。",
        },
        recommendedEstimator: {
          vi: "Prolonged Fieldwork (6–12+ months) + Jottings-to-Full Fieldnotes + Reflexive Ethnographic Vignettes",
          en: "Prolonged Hybrid Fieldwork + Daily Fieldnotes + Thick Ethnographic Vignettes",
          zh: "长期混合田野观察 + 每日田野笔记 + 深度民族志情境片段",
        },
        robustnessPair: {
          vi: "Đối chiếu \"nói gì\" (phỏng vấn) với \"làm gì\" (quan sát thực tế) — phát hiện say-do gap",
          en: "Contrast 'what people say' (interviews) with 'what people actually do' (observation) to expose say-do gaps",
          zh: "对比“言”（访谈）与“行”（实地观察），揭示言行落差机制",
        },
        rationale: {
          vi: "Sức mạnh độc tôn của dân tộc học tổ chức là nắm bắt thực hành ngầm, xung đột quyền lực và khoảng cách giữa chính sách trên giấy với hành vi hằng ngày.",
          en: "Organizational ethnography uniquely captures tacit workarounds, power dynamics, and the gap between formal policy and daily practice.",
          zh: "组织民族志的独特优势在于捕捉隐性变通、权力互动以及正式制度与日常实践的张力。",
        },
        pitfallWarning: {
          vi: "Dùng công cụ tóm tắt cuộc họp AI thay cho việc tự viết nhật ký thực địa chi tiết ngay trong ngày (24h rule).",
          en: "Substituting automated AI meeting summaries for disciplined same-day human ethnographic fieldnotes.",
          zh: "用 AI 会议纪要替代研究者当日亲笔撰写的细节田野笔记。",
        },
        glossaryLinks: [
          { slug: "ethnography", label: "Ethnography ↗" },
          { slug: "reflexivity", label: "Reflexivity ↗" },
        ],
        codeSnippets: [
          {
            id: "protocol",
            label: "Daily Fieldnote Structure",
            code: `# HYBRID ETHNOGRAPHY FIELDNOTE LOG: [TOPIC]
Date / Site / Channel: [YYYY-MM-DD | Physical Site / Slack #channel]
1. Descriptive Observation (Who, spatial setup, exact artifacts, body language / emojis)
2. Verbatim Snippets & Workarounds (Say-Do Gaps observed)
3. Reflexive Commentary (My emotional reaction, role tension, emerging cultural questions)
4. Ethical Check: Consent verified? Sensitive identifiers pseudonymized?`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "immersion_months",
        kind: "number",
        label: { vi: "Thời lượng đắm mình thực địa / cộng đồng (Tháng)", en: "Prolonged Cultural Immersion Duration (Months)", zh: "持续田野/社区沉浸时长（月）" },
        min: 1,
        max: 24,
        step: 1,
        defaultValue: 6,
        benchmarkLabel: ">= 4–6 months (prolonged)",
        evaluate: (v) =>
          v >= 6
            ? { status: "pass", note: { vi: "Đạt chuẩn đắm mình dài hạn: đủ thời gian quan sát chu kỳ văn hóa và vượt qua ấn tượng bề nổi.", en: "Strong prolonged engagement: captures cultural cycles and deeper communal norms.", zh: "长期沉浸达标：足以捕捉文化周期与深层社群规范。" } }
            : v >= 3
              ? { status: "warn", note: { vi: "Mức trung bình (3–5 tháng): cần chứng minh mật độ tương tác và độ dày Nhật ký thực địa (Immersion Journal) rất cao.", en: "Moderate duration (3-5 mo): substantiate with dense daily immersion-journal logs.", zh: "中等时长：需以高密度每日沉浸日志佐证研究深度。" } }
              : { status: "fail", note: { vi: "Quá ngắn (< 3 tháng): dễ bị phản biện bác vì là 'blitzkrieg ethnography' (dân tộc học chớp nhoáng).", en: "Too brief (< 3 mo): vulnerable to 'blitzkrieg ethnography' rejection.", zh: "沉浸过短（< 3 个月）：极易被审稿人批评为“闪电式民族志”！" } },
      },
      {
        id: "fieldnotes_pages",
        kind: "number",
        label: { vi: "Độ dày Nhật ký Thực địa / Immersion Journal (Trang chuẩn)", en: "Fieldnotes / Immersion Journal Volume (Pages)", zh: "田野笔记 / 沉浸日志篇幅（页）" },
        min: 10,
        max: 300,
        step: 10,
        defaultValue: 80,
        benchmarkLabel: ">= 50–80 pages",
        evaluate: (v) =>
          v >= 50
            ? { status: "pass", note: { vi: "Độ dày bằng chứng mô tả vững chắc cho bài Q1 (JCR / Organization Science).", en: "Rich descriptive archive supporting publication-grade thick description.", zh: "田野资料厚度扎实，足以支撑顶刊级深描。" } }
            : { status: "warn", note: { vi: "Nhật ký còn mỏng (< 50 trang): hãy ghi chép chi tiết hơn về bối cảnh, nghi thức, ngôn ngữ lóng và phản tư cá nhân.", en: "Relatively thin fieldnotes (< 50 pages): deepen contextual, ritual, and reflexive entries.", zh: "笔记偏薄（< 50 页）：建议丰富情境细节、仪式互动与自我反思记录。" } },
      },
      {
        id: "reverse_search_cloak",
        kind: "boolean",
        label: { vi: "Đã kiểm tra ẩn danh & chống truy ngược Google (Ethical Cloaking)", en: "Ethical Cloaking & Reverse-Search Anonymity Verified", zh: "已完成伦理隐匿与搜索引擎反向追踪核验" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (AoIR / Kozinets)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tuân thủ chuẩn đạo đức AoIR 3.0 & Kozinets: bảo vệ tuyệt đối người dùng cộng đồng mạng.", en: "Compliant with AoIR 3.0 & Kozinets digital ethics: protects online informants.", zh: "符合 AoIR 3.0 与 Kozinets 数字伦理标准，充分保护社区成员隐私。" } }
            : { status: "fail", note: { vi: "Rủi ro lộ danh tính nghiêm trọng: hãy ẩn danh/diễn giải lại (heavy cloaking) và kiểm thử tìm kiếm ngược!", en: "High deanonymization risk: apply ethical cloaking and test quotes via search engines.", zh: "存在严重暴露隐私风险：必须执行引文隐匿并做反向搜索测试！" } },
      },
      {
        id: "bot_audit",
        kind: "boolean",
        label: { vi: "Đã rà soát lọc tài khoản Bot / AI Astroturfing trong cộng đồng số", en: "Bot & AI-Astroturfing Contamination Audit Conducted", zh: "已排查在线社区中的机器人与 AI 水军账号" },
        defaultValue: true,
        benchmarkLabel: "Essential in AI Era (2024+)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Điểm cộng lớn thời đại AI: đảm bảo văn hóa quan sát là của con người thật chứ không phải bot/seeding.", en: "Major AI-era rigor signal: ensures observed discourse reflects authentic human culture.", zh: "AI 时代重要加分项：确保观察到的社群文化来自真实人类而非水军。" } }
            : { status: "warn", note: { vi: "Trong kỷ nguyên AI, cộng đồng mạng chứa nhiều nội dung bot/seeding — cần nêu rõ quy trình lọc kiểm chứng.", en: "Online forums increasingly contain AI bots; document how you filtered synthetic astroturfing.", zh: "当前网络社区充斥 AI 生成水军内容，建议补充账号真实性排查流程。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm coi Web Scraping + Sentiment AI là Netnography", en: "No Equating Web Scraping + Sentiment AI with Netnography", zh: "严禁将爬虫加情感分析冒充网络民族志" }, detail: { vi: "Cạo 50,000 bình luận rồi chạy LLM tóm tắt không tạo ra mô tả dày hay thấu hiểu văn hóa (Kozinets, 2020).", en: "Scraping 50,000 posts into an LLM summary lacks cultural immersion and fails netnographic standards.", zh: "抓取数万评论让 AI 总结缺乏文化沉浸与深描，绝非真正的网络民族志。" } },
      { zone: "red", title: { vi: "Cấm thu thập dữ liệu nhóm kín mà không có đồng thuận (Consent)", en: "No Covert Scraping of Private/Closed Groups", zh: "严禁未经同意潜伏抓取私密社群数据" }, detail: { vi: "Vi phạm nghiêm trọng điều khoản nền tảng và đạo đức nghiên cứu AoIR 3.0.", en: "Violates both IRB/AoIR 3.0 ethical mandates and platform privacy boundaries.", zh: "严重违背 AoIR 3.0 数字研究伦理与隐私边界。" } },
      { zone: "red", title: { vi: "Cấm để AI viết hộ Nhật ký Thực địa (Fieldnotes)", en: "No AI-Written Ethnographic Fieldnotes", zh: "严禁用 AI 代写田野笔记" }, detail: { vi: "Nhật ký thực địa phản ánh giác quan, trực giác và sự hiện diện thực thể của nhà nghiên cứu.", en: "Fieldnotes capture embodied sensory observation and researcher reflexivity that AI cannot experience.", zh: "田野笔记凝结研究者的具身观察与反思，AI 无法替代。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ dịch thuật tiếng lóng / meme đa văn hóa", en: "Slang & Meme Reference Cross-Checking", zh: "亚文化俚语与梗图背景查证" }, detail: { vi: "AI có thể gợi ý nghĩa tiếng lóng mạng mới, nhưng phải kiểm chứng lại trong chính ngữ cảnh cộng đồng đang nghiên cứu.", en: "AI can suggest internet-slang origins, but always verify local community usage in situ.", zh: "可用 AI 初查网络俚语出处，但必须在目标社区语境中实地验证。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ phát hiện tài khoản Bot / AI Seeding", en: "Bot & Synthetic Account Screening", zh: "机器人与 AI 水军账号辅助筛查" }, detail: { vi: "Dùng script/AI phát hiện mẫu đăng bài tự động bất thường để làm sạch dữ liệu điều tra, sau đó kiểm tra thủ công.", en: "Use anomaly scripts to flag suspected bot accounts, verifying edge cases manually.", zh: "用脚本筛查异常发帖模式以识别水军，并人工复核边界账号。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ diễn đạt lại trích dẫn chống truy ngược (Cloaking)", en: "Ethical Quote Cloaking Assistance", zh: "引文伦理隐匿改写辅助" }, detail: { vi: "Nhờ AI gợi ý phương án cloaking giữ nguyên sắc thái văn hóa nhưng không tìm thấy trên Google, rồi tác giả tự kiểm chứng.", en: "Draft ethically cloaked paraphrases that preserve cultural tone while passing reverse-search checks.", zh: "辅助起草保留文化语气的隐匿改写，并由作者做反向搜索核验。" } },
      { zone: "green", title: { vi: "Lập danh mục phân loại đa phương thức (Metadata Index)", en: "Multimodal Field Archive Indexing", zh: "多模态田野档案元数据索引" }, detail: { vi: "Tổ chức gọn gàng mốc thời gian, nền tảng, loại tài liệu (ảnh chụp, video, ghi chú) cho nhật ký kiểm toán.", en: "Organize dates, sites, and artifact types into a searchable ethnographic audit log.", zh: "高效整理日期、平台与图文视频档案元数据。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist Đạo đức AoIR 3.0", en: "AoIR 3.0 Internet Research Ethics Audit", zh: "AoIR 3.0 网络研究伦理自查" }, detail: { vi: "Rà soát đầy đủ phân cấp rủi ro riêng tư, quyền rút lui và ẩn danh cộng đồng.", en: "Audit privacy expectations, informed consent, and community-level anonymization.", zh: "全面自查隐私预期、知情同意与社区级匿名保护。" } },
      { zone: "green", title: { vi: "Chuẩn hóa cấu trúc trình bày Ethnographic Vignettes", en: "Ethnographic Vignette Polishing", zh: "民族志情境片段语言打磨" }, detail: { vi: "Tinh chỉnh độ rõ ràng ngôn ngữ tiếng Anh học thuật mà vẫn giữ nguyên chất liệu sống động của mô tả dày.", en: "Polish academic prose clarity while keeping thick-description vignettes vivid and faithful.", zh: "在保留深描生动质感的前提下打磨英文学术表达。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Dân tộc học / Netnography này tuân thủ hướng dẫn đạo đức AoIR 3.0 và Kozinets (2020), thực hiện đắm mình trực tiếp và ghi chép Nhật ký thực địa thủ công. AI chỉ được dùng hỗ trợ sàng lọc tài khoản bot/seeding và kiểm thử ẩn danh chống truy ngược (cloaking); toàn bộ phân tích văn hóa và mô tả dày do nhóm tác giả thực hiện.",
      en: "This Ethnography / Netnography adhered to AoIR 3.0 and Kozinets (2020) ethics with human-led prolonged immersion and fieldnotes. AI tools were limited to bot-contamination screening and reverse-search quote cloaking checks; all cultural interpretation and thick description were performed by the authors.",
      zh: "本民族志/网络民族志严格遵循 AoIR 3.0 与 Kozinets (2020) 伦理规范，全程由作者开展长期沉浸与手写田野笔记。AI 仅用于辅助筛查水军账号与引文反向搜索匿名核验；全部文化阐释与深描均由作者独立完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Tiêu chí Chọn Địa điểm Số & Đánh giá Đạo đức AoIR", en: "Field-Site Selection & AoIR Ethics", zh: "田野选点标准与 AoIR 伦理评估" }, goal: { vi: "Chọn cộng đồng giàu văn hóa và thiết lập ranh giới riêng tư chuẩn IRB", en: "Select rich cultural sites with airtight AoIR privacy rules", zh: "遴选高文化密度社群并设定严格隐私规则" }, prompt: { vi: "Cho đề tài Netnography/Ethnography [TOPIC], hãy thiết kế: (1) Bảng chấm điểm chọn 2–3 nền tảng/cộng đồng theo 5 tiêu chí Kozinets (relevance, activity, interactivity, diversity, richness); (2) Khung đánh giá rủi ro đạo đức AoIR 3.0 (công khai vs. bán công khai, đồng thuận, cloaking).", en: "For a Netnography/Ethnography on [TOPIC], build: (1) a Kozinets 5-criteria site-selection scorecard; (2) an AoIR 3.0 ethics matrix covering public vs. semi-private norms, consent, and cloaking.", zh: "请为 [TOPIC] 的网络民族志构建：(1) Kozinets 五维选点评分表；(2) 涵盖公开/半私密界定、知情同意与隐匿策略的 AoIR 3.0 伦理矩阵。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Thiết kế Cấu trúc Nhật ký Đắm mình (Immersion Journal)", en: "Immersion Journal Architecture", zh: "沉浸日志结构设计" }, goal: { vi: "Chuẩn hóa ghi chép nghi thức, ngôn ngữ lóng, meme và cảm nhận phản tư", en: "Structure daily logs for rituals, slang, memes, and reflexivity", zh: "规范记录仪式、俚语、梗图与自我反思" }, prompt: { vi: "Tạo mẫu Immersion Journal chuẩn Kozinets (2020) cho đề tài [TOPIC] bao gồm các mục: quan sát tương tác đa phương thức (văn bản/video/meme), nghi thức cộng đồng, xung đột chuẩn mực và ghi chú phản tư vị thế người nghiên cứu.", en: "Create a Kozinets (2020) Immersion Journal template for [TOPIC] capturing multimodal artifacts (text/video/memes), communal rituals, norm policing, and researcher reflexivity.", zh: "请为 [TOPIC] 制作 Kozinets (2020) 沉浸日志模板，包含多模态素材、社群仪式、规范冲突与研究者反思栏目。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Quy trình Lọc Bot & AI Astroturfing Trong Cộng đồng Số", en: "Bot & AI-Astroturfing Filter Protocol", zh: "社区机器人与 AI 水军排查流程" }, goal: { vi: "Đảm bảo tính chân thực văn hóa con người trong kỷ nguyên AI", en: "Safeguard authentic human cultural traces in the AI era", zh: "在 AI 时代保障社群文化语料的真实人类来源" }, prompt: { vi: "Đề xuất quy trình 4 bước nhận diện và loại trừ nội dung bot / AI seeding / astroturfing trong dữ liệu cộng đồng mạng cho đề tài [TOPIC], kèm cách báo cáo ngắn gọn quy trình làm sạch này trong mục Methodology.", en: "Propose a 4-step protocol to detect and exclude bot/AI-astroturfing posts in online community data for [TOPIC], plus a concise Methodology paragraph documenting the audit.", zh: "请为 [TOPIC] 提出 4 步网络社区机器人/AI 水军识别与剔除流程，并起草写入方法章节的简明说明。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Khung Phân tích Văn hóa Đa phương thức (Text + Visual)", en: "Multimodal Cultural Interpretation", zh: "多模态文化阐释框架" }, goal: { vi: "Giải mã biểu tượng, ẩn dụ thị giác và thực hành cộng đồng sâu sắc", en: "Decode visual symbols, memes, and communal practices", zh: "解码视觉符号、梗图与社群实践意义" }, prompt: { vi: "Xây dựng khung phân tích đa phương thức (văn bản + hình ảnh/meme + bình luận tương tác) cho đề tài [TOPIC] để đi từ quan sát bề mặt tới giải mã quy tắc văn hóa ngầm (cultural codes).", en: "Design a multimodal interpretive framework (text + visual/memes + comment threads) for [TOPIC] moving from surface observations to underlying cultural codes.", zh: "请为 [TOPIC] 设计融合文本、图片/梗图与评论互动的多模态阐释框架，从表层现象深入解码深层文化符码。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Kỹ thuật Viết Thick Description & Ethnographic Vignettes", en: "Thick Description & Vignette Craft", zh: "深描与民族志情境片段写作" }, goal: { vi: "Viết những lát cắt thực địa sống động gắn chặt với đóng góp lý thuyết", en: "Craft vivid field vignettes tightly linked to theory", zh: "撰写紧扣理论贡献的生动田野情境片段" }, prompt: { vi: "Hướng dẫn cách viết 2 Ethnographic Vignettes chuẩn tạp chí JCR / Organization Science cho đề tài [TOPIC]: cân bằng giữa mô tả bối cảnh sống động, bảo mật cloaking và chuyển mạch mượt sang lập luận lý thuyết.", en: "Show how to craft 2 JCR/Organization Science-grade Ethnographic Vignettes for [TOPIC], balancing vivid contextual detail, ethical cloaking, and tight theoretical anchoring.", zh: "请指导如何为 [TOPIC] 撰写 2 段符合 JCR/Organization Science 风格的民族志情境片段，兼顾生动细节、伦理隐匿与理论紧扣。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 (JCR / Journal of Marketing)", en: "Reviewer-2 Netnography Audit", zh: "顶刊审稿人 2 号模拟质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa về đắm mình, đạo đức và khái quát hóa", en: "Pre-empt tough critiques on immersion, ethics, and transferability", zh: "提前应对沉浸度、伦理与可迁移性质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của JCR phản biện bản thảo Netnography/Ethnography về [TOPIC]. Nêu 5 câu hỏi sắc bén nhất về độ dài đắm mình, nguy cơ lộ danh tính người dùng, nhiễm dữ liệu bot và đóng góp lý thuyết vượt ra ngoài 1 nền tảng.", en: "Act as a JCR Reviewer 2 auditing a Netnography/Ethnography on [TOPIC]. Pose the 5 sharpest critiques on immersion depth, user deanonymization, bot contamination, and theoretical transferability beyond one platform.", zh: "请扮演 JCR 2 号审稿人评审 [TOPIC] 网络民族志，针对沉浸时长、用户隐私暴露、水军污染与跨平台理论可迁移性提出 5 个尖锐质疑及回应方案。" } },
    ],
  },
};
