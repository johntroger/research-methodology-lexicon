import type { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * 1. LIVE QUESTIONNAIRE ITEM AUDITOR (7 CLASSIC SURVEY FLAWS, 100% LOCAL)
 * ========================================================================== */

export type ItemFlawCode =
  | "double-barreled"
  | "leading"
  | "double-negative"
  | "vague-quantifier"
  | "too-long"
  | "jargon"
  | "social-desirability";

export interface ItemFlawHit {
  code: ItemFlawCode;
  severity: "high" | "medium";
  labelVi: string;
  labelEn: string;
  labelZh: string;
  fixVi: string;
  fixEn: string;
  fixZh: string;
}

export interface AuditedSurveyItem {
  index: number;
  text: string;
  wordCount: number;
  clarityScore: number;
  flaws: ItemFlawHit[];
}

export const SAMPLE_FLAWED_ITEMS: Record<SupportedLanguage, string> = {
  vi: [
    "Bạn có thấy dịch vụ giao hàng của thương hiệu này nhanh chóng và thân thiện không?",
    "Rõ ràng công nghệ AI tạo sinh mang lại trải nghiệm tuyệt vời cho khách hàng phải không?",
    "Tôi không thể không đồng ý rằng việc mua sắm xanh không hề tốn kém.",
    "Bạn có thường xuyên sử dụng ứng dụng ngân hàng số để thanh toán không?",
    "Mức độ tương tác đa kênh (omnichannel) và khả năng cá nhân hóa theo thời gian thực của nền tảng TMĐT ảnh hưởng như thế nào đến ý định trung thành dài hạn của bạn?",
  ].join("\n"),
  en: [
    "How satisfied are you with the speed and friendliness of our delivery service?",
    "Clearly, generative AI obviously improves customer experience, don't you agree?",
    "I do not disagree that sustainable products are not unaffordable.",
    "How often do you frequently use mobile banking apps?",
    "To what extent does omnichannel real-time hyper-personalization across touchpoints influence your long-term brand loyalty and advocacy intention?",
  ].join("\n"),
  zh: [
    "您认为该品牌的配送速度很快且服务态度非常友好吗？",
    "显然生成式 AI 毫无疑问极大提升了用户体验，您是否同意？",
    "我并非不认同绿色产品并不是完全不可负担的。",
    "您平时是否经常频繁使用手机银行应用？",
    "该平台全渠道实时个性化推荐算法与无缝跨端体验在多大程度上提升了您的长期品牌忠诚度与推荐意愿？",
  ].join("\n"),
};

export function auditSurveyItems(rawText: string): AuditedSurveyItem[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*(\d+[\.\)]\s*|[-•*]\s*)/, "").trim())
    .filter(Boolean)
    .slice(0, 20);

  return lines.map((text, idx) => {
    const lower = text.toLowerCase();
    const isCjk = /[\u4e00-\u9fff]/.test(text);
    const wordCount = isCjk
      ? text.replace(/\s+/g, "").length
      : text.split(/\s+/).filter(Boolean).length;
    const flaws: ItemFlawHit[] = [];

    // 1. Double-barreled
    if (
      /\b(và|hoặc|cũng như|and|or|as well as)\b/i.test(lower) ||
      /(并且|以及|且|和.*以及|并.*且)/.test(text)
    ) {
      flaws.push({
        code: "double-barreled",
        severity: "high",
        labelVi: "Câu hỏi kép (Double-barreled)",
        labelEn: "Double-Barreled Question",
        labelZh: "双重提问（Double-barreled）",
        fixVi: "Tách thành 2 mục hỏi riêng biệt — mỗi câu chỉ đo duy nhất 1 thuộc tính/khái niệm.",
        fixEn: "Split into two separate items—each item must measure a single attribute or construct.",
        fixZh: "拆分为 2 道独立题项，每道题仅测量单一构念或属性。",
      });
    }

    // 2. Leading / Loaded wording
    if (
      /\b(rõ ràng|hiển nhiên|tất nhiên|tuyệt vời|hoàn hảo|phải không|đúng không|clearly|obviously|amazing|excellent|don't you agree|surely)\b/i.test(
        lower
      ) ||
      /(显然|毫无疑问|当然|非常优秀|极大提升)/.test(text)
    ) {
      flaws.push({
        code: "leading",
        severity: "high",
        labelVi: "Từ ngữ dẫn dắt (Leading / Loaded)",
        labelEn: "Leading / Loaded Wording",
        labelZh: "诱导性措辞（Leading Wording）",
        fixVi: "Xóa bỏ tính từ mang định kiến hoặc câu hỏi đuôi ('phải không'); chuyển sang phát biểu trung lập trên thang Likert.",
        fixEn: "Remove evaluative adjectives or tag questions ('don't you agree'); rewrite as a neutral Likert statement.",
        fixZh: "删除带倾向性的副词与反问句，改写为中性客观的 Likert 陈述句。",
      });
    }

    // 3. Double negative
    if (
      /(không\s+\w+\s+không|không thể không|không hề không|not\s+\w+\s+un\w+|do not disagree|not un)/i.test(
        lower
      ) ||
      /(并非不|不是不|无不|不.*不)/.test(text)
    ) {
      flaws.push({
        code: "double-negative",
        severity: "high",
        labelVi: "Phủ định kép (Double Negative)",
        labelEn: "Double Negative",
        labelZh: "双重否定（Double Negative）",
        fixVi: "Viết lại theo thể khẳng định trực diện để giảm tải nhận thức và tránh lỗi mã hóa đảo ngược (reverse-coding error).",
        fixEn: "Rewrite in direct affirmative form to prevent cognitive confusion and reverse-coding noise.",
        fixZh: "改写为直接肯定陈述，避免受访者误读与反向计分误差。",
      });
    }

    // 4. Vague quantifiers
    if (
      /\b(thường xuyên|đôi khi|hiếm khi|nhiều|ít khi|often|frequently|sometimes|rarely|regularly)\b/i.test(
        lower
      ) ||
      /(经常|频繁|有时|偶尔|很多)/.test(text)
    ) {
      flaws.push({
        code: "vague-quantifier",
        severity: "medium",
        labelVi: "Từ định lượng mơ hồ (Vague Quantifier)",
        labelEn: "Vague Quantifier",
        labelZh: "模糊频率词（Vague Quantifier）",
        fixVi: "Thay bằng mốc tần suất cụ thể có khung thời gian (VD: 'Trong 30 ngày qua, bạn sử dụng mấy lần: 0 / 1–2 / 3–5 / >5 lần').",
        fixEn: "Replace with explicit frequency anchors and time windows (e.g., 'In the past 30 days: 0 / 1–2 / 3–5 / >5 times').",
        fixZh: "替换为具体时间窗口与明确频次区间（如“过去 30 天内使用次数：0 / 1–2 / 3–5 / >5 次”）。",
      });
    }

    // 5. Cognitive load / Excessive length
    if ((isCjk && wordCount > 36) || (!isCjk && wordCount > 22)) {
      flaws.push({
        code: "too-long",
        severity: "medium",
        labelVi: `Câu hỏi quá dài (${wordCount} từ — Quá tải nhận thức)`,
        labelEn: `Excessive Length (${wordCount} words — Cognitive Load)`,
        labelZh: `题干过长（${wordCount} 字 — 认知负荷过高）`,
        fixVi: "Rút gọn dưới 18–20 từ; câu dài khiến người trả lời đọc lướt (satisficing) trên màn hình điện thoại.",
        fixEn: "Trim to under 18–20 words; long stems trigger mobile satisficing and drop-off.",
        fixZh: "精简至 25–30 字以内，降低移动端阅读疲劳与敷衍作答风险。",
      });
    }

    // 6. Jargon / Unexplained acronyms
    if (/\b(omnichannel|hyper-personalization|tmđt|esg|roi|kpi|b2b|blockchain)\b/i.test(lower) || /(全渠道|超个性化)/.test(text)) {
      flaws.push({
        code: "jargon",
        severity: "medium",
        labelVi: "Thuật ngữ chuyên ngành / Viết tắt (Jargon)",
        labelEn: "Technical Jargon / Acronym",
        labelZh: "专业术语 / 未解释缩写",
        fixVi: "Thay bằng ngôn ngữ đời thường của đối tượng khảo sát hoặc kèm định nghĩa ngắn 1 dòng trong ngoặc.",
        fixEn: "Replace with plain everyday phrasing or add a brief parenthetical definition.",
        fixZh: "改用受访者日常通俗表达，或在括号内给出简明定义。",
      });
    }

    const penalty = flaws.reduce((sum, f) => sum + (f.severity === "high" ? 26 : 14), 0);
    const clarityScore = Math.max(15, 100 - penalty);

    return { index: idx + 1, text, wordCount, clarityScore, flaws };
  });
}

/* ==========================================================================
 * 2. AI GOVERNANCE TRAFFIC-LIGHT MATRIX (RED / YELLOW / GREEN)
 * ========================================================================== */

export type TrafficZone = "green" | "yellow" | "red";

export interface SurveyAiGovernanceRow {
  id: string;
  zone: TrafficZone;
  taskVi: string;
  taskEn: string;
  taskZh: string;
  ruleVi: string;
  ruleEn: string;
  ruleZh: string;
  q1RequirementVi: string;
  q1RequirementEn: string;
  q1RequirementZh: string;
  dictSlug: string;
}

export const SURVEY_AI_GOVERNANCE: SurveyAiGovernanceRow[] = [
  {
    id: "gov-wording",
    zone: "green",
    taskVi: "Kiểm toán lỗi câu chữ, độ dễ đọc & tính trung lập bảng hỏi",
    taskEn: "Questionnaire wording audit, readability & neutrality checks",
    taskZh: "问卷措辞审计、可读性与中立性检查",
    ruleVi: "Khuyến khích dùng rộng rãi trước khi chạy thử nghiệm nhận thức (Cognitive Interviewing).",
    ruleEn: "Strongly recommended prior to human cognitive interviewing and pilot fielding.",
    ruleZh: "强烈推荐在开展人工认知访谈与正式试测前使用。",
    q1RequirementVi: "Nhà nghiên cứu duyệt cuối mọi chỉnh sửa; bảo toàn nguyên gốc khái niệm đo lường.",
    q1RequirementEn: "Researcher approves final wording to preserve original construct validity.",
    q1RequirementZh: "研究者把关最终定稿，确保不偏离原始构念效度。",
    dictSlug: "construct-validity",
  },
  {
    id: "gov-cleaning-code",
    zone: "green",
    taskVi: "Viết script R/Python làm sạch dữ liệu, lọc bot & tính CMB/Reliability",
    taskEn: "Generating reproducible R/Python scripts for bot screening & CMB",
    taskZh: "编写可复现的 R/Python 数据清洗、防机器人与 CMB 检验脚本",
    ruleVi: "Chuẩn hóa tái lập, giảm sai sót thao tác tay trên Excel/SPSS.",
    ruleEn: "Improves reproducibility and eliminates manual spreadsheet errors.",
    ruleZh: "显著提升可复现性并减少手工处理失误。",
    q1RequirementVi: "Chạy kiểm chứng thực tế trên máy cục bộ (không dán dữ liệu thô chứa PII lên LLM công cộng).",
    q1RequirementEn: "Execute locally on anonymized data; never upload raw PII to public LLMs.",
    q1RequirementZh: "仅在本地匿名数据上运行，严禁向公共 LLM 上传含个人隐私的原始问卷。",
    dictSlug: "total-survey-error-tse",
  },
  {
    id: "gov-silicon-pretest",
    zone: "yellow",
    taskVi: "Tiền kiểm định bằng Mẫu Giả lập (Silicon Sampling / LLM Personas)",
    taskEn: "Pre-testing draft surveys with Silicon Samples (LLM personas)",
    taskZh: "使用硅基样本（Silicon Sampling）进行问卷预测试",
    ruleVi: "CHỈ dùng làm bước tiền kiểm định câu chữ & phát hiện hiểu lầm sơ bộ — bắt buộc chạy pilot người thật sau đó.",
    ruleEn: "Permitted ONLY for wording pre-testing and exploratory piloting—must follow with real human piloting.",
    ruleZh: "仅限用于措辞预测试与初步探索，随后必须开展真实受访者试测。",
    q1RequirementVi: "Khai báo rõ trong mục Pilot; tuyệt đối tách biệt với tập mẫu chính thức (Sarstedt et al., 2024).",
    q1RequirementEn: "Disclose in Pilot subsection; strictly segregate from empirical sample (Sarstedt et al., 2024).",
    q1RequirementZh: "在试测小节透明说明，严禁与正式实证样本混用（Sarstedt et al., 2024）。",
    dictSlug: "silicon-sampling-synthetic-respondents",
  },
  {
    id: "gov-backtranslation",
    zone: "yellow",
    taskVi: "Hỗ trợ Dịch xuôi–ngược (Back-Translation) thang đo đa văn hóa",
    taskEn: "AI-assisted forward/back-translation of cross-cultural scales",
    taskZh: "AI 辅助跨文化量表正译与回译（Back-Translation）",
    ruleVi: "Dùng AI tạo bản dịch đối chiếu nhanh, nhưng BẮT BUỘC có dịch giả song ngữ & hội đồng chuyên gia thẩm định.",
    ruleEn: "Use AI for rapid semantic drift checks, but MUST involve bilingual human translators and expert reconciliation.",
    ruleZh: "可用 AI 快速核对语义漂移，但必须经双语译者与专家小组复核定稿。",
    q1RequirementVi: "Tuân thủ 4 chiều tương đương Beaton et al. (2000) và báo cáo các câu đã điều chỉnh.",
    q1RequirementEn: "Document Beaton et al. (2000) four-dimension equivalence and adjusted items.",
    q1RequirementZh: "遵循 Beaton 等（2000）四维对等标准并披露修订条目。",
    dictSlug: "back-translation-cross-cultural-adaptation",
  },
  {
    id: "gov-open-coding",
    zone: "yellow",
    taskVi: "Mã hóa câu hỏi mở (Open-Ended Verbatims) bằng LLM",
    taskEn: "LLM-assisted coding of open-ended survey responses",
    taskZh: "利用 LLM 辅助编码问卷开放题文本",
    ruleVi: "Hợp lệ khi có Codebook rõ ràng và thẩm định chéo trên tập vàng nhân công ngẫu nhiên.",
    ruleEn: "Valid when paired with an explicit codebook and random human gold-standard validation.",
    ruleZh: "须配合明确编码手册，并在随机人工黄金验证集上检验一致性。",
    q1RequirementVi: "Báo cáo n_gold ≥ 200, Cohen's κ ≥ 0.80, Macro-F1, phiên bản model và temperature = 0.",
    q1RequirementEn: "Report n_gold ≥ 200, Cohen's κ ≥ 0.80, Macro-F1, exact model version, and temperature = 0.",
    q1RequirementZh: "报告人工验证集 n ≥ 200、Cohen's κ ≥ 0.80、Macro-F1、模型版本与 temperature = 0。",
    dictSlug: "llm-as-a-judge",
  },
  {
    id: "gov-synthetic-empirical",
    zone: "red",
    taskVi: "Dùng LLM sinh dữ liệu giả lập thay thế hoặc độn thêm vào mẫu người thật",
    taskEn: "Replacing or padding empirical human samples with LLM synthetic data",
    taskZh: "用 LLM 生成合成数据替代或扩充真实受访者样本",
    ruleVi: "CẤM TUYỆT ĐỐI trong nghiên cứu thực nghiệm — vi phạm đạo đức khoa học nghiêm trọng (Data Fabrication).",
    ruleEn: "STRICTLY PROHIBITED in empirical hypothesis testing—constitutes severe scientific misconduct (data fabrication).",
    ruleZh: "实证研究中严禁使用——属于严重学术不端（数据造假），将直接导致撤稿。",
    q1RequirementVi: "Gây Desk-Reject ngay lập tức hoặc rút bài (Retraction) kèm cấm nộp bài tại các nhà xuất bản lớn.",
    q1RequirementEn: "Triggers immediate desk-rejection or retraction across all Q1 publishers.",
    q1RequirementZh: "将触发 Q1 期刊直接拒稿或撤稿处罚。",
    dictSlug: "silicon-sampling-synthetic-respondents",
  },
  {
    id: "gov-fake-scales",
    zone: "red",
    taskVi: "Nhờ AI tự bịa thang đo gốc, tác giả trích dẫn hoặc nguồn câu hỏi",
    taskEn: "Letting AI fabricate original scales, citations, or psychometric benchmarks",
    taskZh: "让 AI 虚构原始量表题项、文献出处或信效度指标",
    ruleVi: "CẤM TUYỆT ĐỐI — LLM rất hay trộn lẫn câu hỏi từ nhiều bài khác nhau và bịa tên tác giả/năm.",
    ruleEn: "STRICTLY PROHIBITED—LLMs routinely hallucinate composite scales and non-existent citations.",
    ruleZh: "严禁使用——LLM 极易拼凑来源不明的题项并虚构作者与年份。",
    q1RequirementVi: "Mọi thang đo kế thừa bắt buộc trích xuất trực tiếp từ PDF bài gốc có DOI xác thực.",
    q1RequirementEn: "Extract all adapted scale items directly from verified primary PDF articles with DOIs.",
    q1RequirementZh: "所有继承量表必须直接核对带真实 DOI 的原始 PDF 文献。",
    dictSlug: "ai-hallucination",
  },
];

/* ==========================================================================
 * 3. ANTI-BOT, LLM-RESPONDENT & DATA HYGIENE PROTOCOL (8 LAYERS)
 * ========================================================================== */

export interface AntiBotLayer {
  id: string;
  stageVi: string;
  stageEn: string;
  stageZh: string;
  titleVi: string;
  titleEn: string;
  titleZh: string;
  detailVi: string;
  detailEn: string;
  detailZh: string;
}

export const ANTIBOT_LAYERS: AntiBotLayer[] = [
  {
    id: "ab-honeypot",
    stageVi: "Thiết kế Form",
    stageEn: "Form Design",
    stageZh: "问卷配置",
    titleVi: "1. Trường bẫy ẩn (Honeypot) & reCAPTCHA v3 / RelevantID",
    titleEn: "1. Hidden Honeypot Field & reCAPTCHA v3 / RelevantID",
    titleZh: "1. 隐藏蜜罐字段与 reCAPTCHA v3 / RelevantID",
    detailVi: "Chèn 1 câu hỏi ẩn bằng CSS (người thật không thấy, bot tự động điền) kết hợp khóa trùng lặp thiết bị/IP.",
    detailEn: "Embed a CSS-hidden question (invisible to humans, filled by automated scripts) plus duplicate-submission blocking.",
    detailZh: "嵌入人眼不可见的隐藏字段（仅自动脚本会填写），并开启设备与重复提交拦截。",
  },
  {
    id: "ab-paste",
    stageVi: "Thiết kế Form",
    stageEn: "Form Design",
    stageZh: "问卷配置",
    titleVi: "2. Chặn dán văn bản (Disable Paste) ở câu hỏi mở",
    titleEn: "2. Disable Copy/Paste on Open-Ended Boxes",
    titleZh: "2. 禁用开放题输入框的复制粘贴功能",
    detailVi: "Ngăn người tham gia copy đề sang ChatGPT rồi dán câu trả lời AI vào bảng hỏi — chỉ báo phát hiện LLM-respondent cực mạnh.",
    detailEn: "Blocks respondents from pasting ChatGPT-generated paragraphs into open-ended fields—a top LLM-cheating defense.",
    detailZh: "防止受访者将题目复制到 ChatGPT 后直接粘贴回答，是识别 AI 代答的关键防线。",
  },
  {
    id: "ab-iri",
    stageVi: "Trong Bảng hỏi",
    stageEn: "In-Survey",
    stageZh: "问卷内嵌",
    titleVi: "3. Đặt 2 câu Attention Check (IRI) hòa lẫn tự nhiên",
    titleEn: "3. Embed 2 Natural Instructed Response Items (IRIs)",
    titleZh: "3. 自然嵌入 2 道指令性注意力检验题（IRI）",
    detailVi: "Cứ ~25–30 mục Likert chèn 1 câu IRI; không dùng câu bẫy mẹo đánh đố để tránh loại nhầm người trả lời nghiêm túc.",
    detailEn: "Insert 1 IRI per 25–30 Likert items; avoid trick questions that penalize attentive human respondents.",
    detailZh: "每 25–30 道 Likert 题插入 1 道 IRI，避免使用刁钻陷阱题误杀认真受访者。",
  },
  {
    id: "ab-local-open",
    stageVi: "Trong Bảng hỏi",
    stageEn: "In-Survey",
    stageZh: "问卷内嵌",
    titleVi: "4. Câu hỏi mở 1 dòng gắn bối cảnh thực tế / địa phương",
    titleEn: "4. One-Line Localized Experiential Open-Ended Prompt",
    titleZh: "4. 结合真实本地情境的一行开放题验证",
    detailVi: "Yêu cầu nêu 1 trải nghiệm cụ thể ngắn (10–15 từ) — dễ phát hiện văn phong khuôn mẫu kiểu 'As an AI...' hoặc câu trả lời trùng lặp hàng loạt.",
    detailEn: "Ask for a brief concrete experience (10–15 words) to catch templated LLM prose and copy-pasted bot farms.",
    detailZh: "请受访者用 10–15 字描述一次具体体验，极易识破模板化 AI 腔调或批量重复水军。",
  },
  {
    id: "ab-speeding",
    stageVi: "Hậu kiểm dữ liệu",
    stageEn: "Post-Fielding",
    stageZh: "回收清洗",
    titleVi: "5. Ngưỡng tốc độ tối thiểu (Speeding < 2 giây/mục)",
    titleEn: "5. Minimum Speeding Threshold (< 2 Seconds / Item)",
    titleZh: "5. 最低作答时长阈值（< 2 秒/题）",
    detailVi: "Đo thời gian từng trang (page timer); loại phiếu điền nhanh hơn 2 giây/mục hoặc dưới 1/3 thời gian trung vị (median duration).",
    detailEn: "Track page timers; flag responses faster than 2 seconds per item or below one-third of median completion time.",
    detailZh: "记录分页作答耗时，标记快于 2 秒/题或低于中位时长 1/3 的极速敷衍样本。",
  },
  {
    id: "ab-longstring",
    stageVi: "Hậu kiểm dữ liệu",
    stageEn: "Post-Fielding",
    stageZh: "回收清洗",
    titleVi: "6. Chỉ số LongString & Intra-individual SD (Straight-lining)",
    titleEn: "6. LongString & Intra-Individual SD (Straight-Lining)",
    titleZh: "6. LongString 与个体内标准差（直线作答检测）",
    detailVi: "Tính độ lệch chuẩn từng dòng (`row_sd`) và chuỗi đáp án giống hệt nhau liên tiếp (`careless::longstring` trong R).",
    detailEn: "Compute row-level SD and maximum consecutive identical responses (`careless::longstring` in R).",
    detailZh: "计算每行作答标准差与最长连续相同选项长度（R 语言 careless::longstring）。",
  },
  {
    id: "ab-mahalanobis",
    stageVi: "Hậu kiểm dữ liệu",
    stageEn: "Post-Fielding",
    stageZh: "回收清洗",
    titleVi: "7. Ngoại lai đa biến Mahalanobis D² & Isolation Forest",
    titleEn: "7. Multivariate Outliers: Mahalanobis D² & Isolation Forest",
    titleZh: "7. 多元异常值筛查：马氏距离 D² 与孤立森林",
    detailVi: "Phát hiện phiếu trả lời ngẫu nhiên (random clicking) mà straight-lining không thấy được thông qua D² (p < .001) và ML anomaly score.",
    detailEn: "Catches random-clicking patterns invisible to straight-lining checks via Mahalanobis D² (p < .001) and Isolation Forest.",
    detailZh: "利用马氏距离（p < .001）与孤立森林算法捕获直线检测无法发现的随机乱点样本。",
  },
  {
    id: "ab-sensitivity",
    stageVi: "Báo cáo Q1",
    stageEn: "Q1 Reporting",
    stageZh: "Q1 报告规范",
    titleVi: "8. Kiểm tra độ nhạy trước & sau khi lọc (Sensitivity Check)",
    titleEn: "8. Pre- vs. Post-Screening Sensitivity Check",
    titleZh: "8. 清洗前后结果敏感性对比报告",
    detailVi: "Báo cáo minh bạch số lượng loại theo từng tiêu chí và xác nhận kết quả chính không đổi hướng khi chạy trên mẫu chưa lọc.",
    detailEn: "Report exact exclusion counts per rule and confirm substantive results hold with and without screened cases.",
    detailZh: "透明报告各规则剔除人数，并验证保留与剔除样本下核心结论方向一致。",
  },
];

export const ATTENTION_CHECK_TEMPLATES: {
  id: string;
  vi: string;
  en: string;
  zh: string;
}[] = [
  {
    id: "iri-1",
    vi: "Để đảm bảo chất lượng dữ liệu khảo sát, vui lòng chọn mức 'Hoàn toàn đồng ý (5)' cho dòng này.",
    en: "To ensure survey data quality, please select 'Strongly Agree (5)' for this statement.",
    zh: "为确保问卷数据质量，本题请直接选择“非常同意（5）”。",
  },
  {
    id: "iri-2",
    vi: "Dòng kiểm tra độ tập trung: Xin vui lòng đánh dấu vào ô 'Không đồng ý (2)' ở câu này.",
    en: "Attention check item: Please select 'Disagree (2)' to confirm you are reading carefully.",
    zh: "注意力核查题：请在本题勾选“不同意（2）”以确认您正在认真阅读。",
  },
  {
    id: "iri-3",
    vi: "Câu hỏi mở chống bot (1 dòng): Trong 1 câu ngắn, hãy kể tên 1 sản phẩm/dịch vụ bạn vừa mua gần đây và lý do ngắn gọn.",
    en: "Anti-bot open check (1 line): In one short sentence, name a product/service you bought recently and why.",
    zh: "防机器人一行开放题：请用简短一句话说出您最近购买的一款产品/服务及原因。",
  },
];

/* ==========================================================================
 * 4. 6-STAGE AI PROMPT KIT & AAPOR/COPE DISCLOSURE GENERATOR
 * ========================================================================== */

export interface SurveyPromptStage {
  id: string;
  stepLabelVi: string;
  stepLabelEn: string;
  stepLabelZh: string;
  promptVi: string;
  promptEn: string;
  promptZh: string;
}

export const SURVEY_AI_PROMPT_KIT: SurveyPromptStage[] = [
  {
    id: "p1-backtrans",
    stepLabelVi: "1. Dịch ngược & Tương đương Văn hóa",
    stepLabelEn: "1. Back-Translation & Cultural Audit",
    stepLabelZh: "1. 跨文化回译与语义对等审计",
    promptVi: `Bạn là chuyên gia trắc lượng tâm lý đa văn hóa theo khung Beaton et al. (2000). Đề tài: [TOPIC].
Tôi sẽ dán bảng 2 cột gồm (A) Câu hỏi gốc tiếng Anh và (B) Bản dịch tiếng Việt của tôi.
Hãy: (1) Đánh giá độ tương đương trên 4 chiều (Ngữ nghĩa, Thành ngữ, Trải nghiệm, Khái niệm); (2) Chỉ ra các từ dễ gây hiểu nhầm tại bối cảnh Việt Nam; (3) Đề xuất phương án diễn đạt tự nhiên hơn nhưng KHÔNG làm đổi khái niệm gốc. TUYỆT ĐỐI KHÔNG tự bịa thêm mục hỏi hay nguồn trích dẫn mới.`,
    promptEn: `Act as a cross-cultural psychometrics specialist following Beaton et al. (2000). Topic: [TOPIC].
I will paste a 2-column table with (A) original English items and (B) my target-language translation.
Audit equivalence across Semantic, Idiomatic, Experiential, and Conceptual dimensions, flag cultural drift, and suggest natural refinements without altering the underlying construct. NEVER fabricate new items or citations.`,
    promptZh: `请以遵循 Beaton et al. (2000) 框架的跨文化心理测量专家身份工作。研究课题：[TOPIC]。
我将提供（A）英文原题与（B）中文初译对照表。请从语义、习语、经验与概念四个维度核查对等性，指出潜在文化语义漂移并给出更自然的修订建议，但严禁改变原始构念或虚构文献出处。`,
  },
  {
    id: "p2-silicon-pretest",
    stepLabelVi: "2. Tiền kiểm định Silicon Sampling (Chỉ Pilot)",
    stepLabelEn: "2. Silicon Sample Cognitive Pre-Test (Pilot Only)",
    stepLabelZh: "2. 硅基样本认知预测试（仅限试测）",
    promptVi: `Đóng vai 4 hồ sơ người trả lời khác nhau (1 sinh viên Gen Z, 1 nhân viên văn phòng 35 tuổi, 1 quản lý 48 tuổi, 1 người dùng ít rành công nghệ) để tiền kiểm định nhận thức (cognitive pre-test) cho bảng hỏi về đề tài: [TOPIC].
Với từng câu hỏi tôi dán dưới đây, KHÔNG sinh dữ liệu số giả lập — chỉ phân tích: (1) Họ hiểu câu này theo nghĩa nào? (2) Có từ nào mơ hồ, kép, dẫn dắt hay nhạy cảm xã hội không? (3) Gợi ý sửa ngắn gọn dưới 18 từ.`,
    promptEn: `Simulate 4 distinct respondent personas (a Gen Z student, a 35-year-old professional, a 48-year-old manager, and a low-tech user) to run a cognitive wording pre-test for a survey on: [TOPIC].
Do NOT generate synthetic numeric survey data. For each item I paste, report: (1) how each persona interprets it, (2) any ambiguity, double-barreled phrasing, or social desirability triggers, and (3) a concise revision under 18 words.`,
    promptZh: `请模拟 4 类不同背景受访者画像（Z世代学生、35岁职场人士、48岁管理者、低技术熟练度用户），针对课题“[TOPIC]”的问卷初稿开展认知措辞预测试。
严禁生成任何模拟数值样本！仅逐题分析：（1）不同画像如何理解题干含义；（2）是否存在歧义、双重提问或社会期许偏差；（3）给出 25 字以内的精简修订稿。`,
  },
  {
    id: "p3-cmb-antibot",
    stepLabelVi: "3. Thiết kế Chống Bot & Giảm CMB",
    stepLabelEn: "3. Anti-Bot & Procedural CMB Design",
    stepLabelZh: "3. 防机器人与程序化 CMB 控制设计",
    promptVi: `Tôi chuẩn bị chạy khảo sát trực tuyến (n ≈ 350–450) cho đề tài: [TOPIC].
Hãy đề xuất: (1) Thiết kế tách đợt (time-lagged 2 waves) hoặc biến đánh dấu (Marker Variable — không liên quan lý thuyết tới mô hình chính) phù hợp đề tài; (2) 2 câu Instructed Response Item tự nhiên; (3) 1 câu hỏi mở 1 dòng gắn bối cảnh thực tế để nhận diện bot LLM. Không bịa nguồn tài liệu.`,
    promptEn: `I am launching an online survey (n ≈ 350–450) on: [TOPIC].
Recommend: (1) a practical 2-wave time-lagged design or theoretically unrelated Marker Variable for CMB control; (2) 2 natural Instructed Response Items; and (3) 1 concise localized open-ended check to screen LLM survey bots. Do not fabricate references.`,
    promptZh: `我计划针对课题“[TOPIC]”开展线上问卷调查（目标 n ≈ 350–450）。
请建议：（1）可行的两阶段分时采集（time-lagged）或与核心构念理论无关的标记变量（Marker Variable）方案；（2）2 道自然的注意力检验题；（3）1 道用于识破 LLM 问卷机器人的本地情境短开放题。严禁虚构文献。`,
  },
  {
    id: "p4-open-coding",
    stepLabelVi: "4. Mã hóa Câu hỏi Mở + Tập vàng Nhân công",
    stepLabelEn: "4. Open-Ended Coding + Human Gold-Standard",
    stepLabelZh: "4. 开放题 LLM 编码与人工黄金集校验",
    promptVi: `Tôi có 500 câu trả lời mở từ khảo sát về đề tài: [TOPIC].
Hãy giúp tôi xây dựng Codebook 6–8 nhãn chủ đề loại trừ lẫn nhau (kèm định nghĩa tác nghiệp, ví dụ bao gồm & ví dụ loại trừ) và xuất prompt phân loại chặt chẽ dạng JSON (temperature = 0) để tôi kiểm định chéo Cohen's κ trên tập vàng nhân công ngẫu nhiên n = 200 trước khi chạy toàn bộ.`,
    promptEn: `I collected 500 open-ended survey responses on: [TOPIC].
Draft a mutually exclusive 6–8 category Codebook (with operational definitions, inclusion/exclusion exemplars) plus a strict JSON classification prompt (temperature = 0) ready for Cohen's κ validation on a random human gold standard of n = 200.`,
    promptZh: `我在课题“[TOPIC]”问卷中回收了 500 条开放题文本。
请协助制定 6–8 个互斥类别的编码手册（含操作性定义及纳排示例），并输出严格 JSON 分类 Prompt（temperature = 0），以便先在 n = 200 随机人工黄金集上校验 Cohen's κ 与 Macro-F1。`,
  },
  {
    id: "p5-cleaning-script",
    stepLabelVi: "5. Script R / Python Lọc Bot, Mahalanobis & CMB",
    stepLabelEn: "5. R / Python Bot, Mahalanobis & CMB Script",
    stepLabelZh: "5. R / Python 防机器人、马氏距离与 CMB 脚本",
    promptVi: `Viết script R hoàn chỉnh (dùng gói careless, psych, tidyverse) cho bộ dữ liệu khảo sát đề tài [TOPIC] (chỉ dùng tên biến giả định X1..X4, M1..M4, Y1..Y4, duration_sec, iri_1, iri_2, wave) để thực hiện: (1) Lọc speeders (< 2s/item), sai IRI, LongString, Mahalanobis D² (p < .001); (2) In bảng phễu loại phiếu từng bước; (3) Kiểm định Non-response bias (early vs. late) và Full Collinearity VIF.`,
    promptEn: `Write a reproducible R script (using careless, psych, tidyverse) for a survey on [TOPIC] (placeholder columns X1..X4, M1..M4, Y1..Y4, duration_sec, iri_1, iri_2, wave) that: (1) screens speeders (< 2s/item), failed IRIs, LongString, and Mahalanobis D² (p < .001); (2) prints a step-by-step exclusion funnel; and (3) runs early-vs-late non-response bias and Full Collinearity VIF checks.`,
    promptZh: `请为课题“[TOPIC]”的问卷数据编写可复现 R 脚本（使用 careless、psych、tidyverse，占位列名 X1..X4、M1..M4、Y1..Y4、duration_sec、iri_1、iri_2、wave）：（1）依次过滤极速作答、注意力题失败、LongString 直线作答与马氏距离 D²（p < .001）；（2）打印逐步清洗漏斗表；（3）执行早期/晚期无回应偏差检验与全共线性 VIF 检验。`,
  },
  {
    id: "p6-aapor-disclosure",
    stepLabelVi: "6. Mẫu Khai báo Minh bạch AI (AAPOR / COPE)",
    stepLabelEn: "6. AAPOR / COPE AI Disclosure Statement",
    stepLabelZh: "6. AAPOR / COPE 合规 AI 使用披露声明",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI (CHUẨN COPE / ELSEVIER / AAPOR) — Đề tài: [TOPIC]
"Trong quá trình thiết kế và xử lý khảo sát, nhóm tác giả sử dụng [Tên mô hình AI, phiên bản, tháng/năm] ở phạm vi giới hạn cho: (a) kiểm toán độ rõ câu chữ của bảng hỏi trước khi phỏng vấn nhận thức thử nghiệm với người thật, và (b) hỗ trợ viết mã nguồn R/Python tái lập cho bước lọc dữ liệu bất thường. Toàn bộ 100% dữ liệu phân tích thực nghiệm (N = [...]) được thu thập từ người tham gia thật; không có bất kỳ dữ liệu giả lập (synthetic/silicon data) nào được sử dụng trong kiểm định giả thuyết. Mọi quyết định đo lường, làm sạch và diễn giải đều do nhóm tác giả kiểm duyệt và chịu trách nhiệm hoàn toàn."`,
    promptEn: `AI USAGE DISCLOSURE TEMPLATE (COPE / ELSEVIER / AAPOR ALIGNED) — Topic: [TOPIC]
"During survey preparation and data hygiene, the authors used [Model Name, Version, Month/Year] in a strictly bounded assistive role for (a) auditing draft questionnaire clarity prior to human cognitive pre-testing and (b) scaffolding reproducible R/Python anomaly-screening scripts. One hundred percent of empirical responses (N = [...]) were collected from real human participants; no synthetic or silicon-sampled responses were used in hypothesis testing. All measurement, exclusion, and interpretive decisions were independently verified by the authors, who take full responsibility for the integrity of the work."`,
    promptZh: `人工智能使用透明披露声明模板（符合 COPE / Elsevier / AAPOR 规范）— 课题：[TOPIC]
“在问卷设计与数据清洗阶段，作者仅在有限辅助范围内使用了 [AI 模型名称、版本号、年月]：（a）在正式人工认知预测试前核查题项措辞清晰度与歧义；（b）辅助编写可复现的 R/Python 异常样本筛查脚本。全部实证分析数据（N = [...]）100% 采集自真实人类受访者，假设检验中未使用任何合成或硅基模拟样本。所有测量决策、样本剔除与结果阐释均由作者独立审核并承担全部学术责任。”`,
  },
];
