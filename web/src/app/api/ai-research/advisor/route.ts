import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";
import {
  AiProviderId,
  callUserLlm,
  extractJsonText,
  parseUserAiHeaders,
} from "@/lib/ai-provider-client";

type SupportedLang = "vi" | "en" | "zh";

interface PlanRequest {
  mode: "plan";
  topic: string;
  discipline?: string;
  researchType: "quantitative" | "qualitative" | "mixed" | "slr";
  stageId: "ideation" | "literature" | "methods" | "writing" | "review" | "ethics";
  privacyLevel: "public" | "deidentified" | "sensitive";
  outputGoal: "q1" | "thesis" | "conference" | "domestic";
  language: SupportedLang;
}

interface RunPromptRequest {
  mode: "run_prompt";
  promptText: string;
  promptTitle?: string;
  language: SupportedLang;
}

type AdvisorRequest = PlanRequest | RunPromptRequest;

interface PlanResult {
  executiveSummary: string;
  actionSteps: string[];
  gapAngles: string[];
  riskWarnings: string[];
  recommendedPromptTips: string[];
  engine: "byok" | "rule-engine";
  providerUsed?: AiProviderId;
  modelUsed?: string;
}

interface RunPromptResult {
  output: string;
  verificationReminders: string[];
  engine: "byok" | "rule-engine";
  providerUsed?: AiProviderId;
  modelUsed?: string;
}

function clampText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.trim().slice(0, maxLen);
}

function normalizeLang(raw: unknown): SupportedLang {
  if (raw === "en") return "en";
  if (raw === "zh") return "zh";
  return "vi";
}

function pickLang<T>(lang: SupportedLang, vi: T, en: T, zh: T): T {
  if (lang === "zh") return zh;
  if (lang === "en") return en;
  return vi;
}

function buildRuleEnginePlan(req: PlanRequest): PlanResult {
  const lang = req.language;
  const topic =
    req.topic || pickLang(lang, "đề tài của bạn", "your research topic", "您的研究主题");
  const disc =
    req.discipline ||
    pickLang(
      lang,
      "Kinh tế / Quản trị / KHXH",
      "Business / Social Sciences",
      "经济 / 管理 / 社会科学"
    );

  const typeLabelMap = {
    quantitative: pickLang(
      lang,
      "Định lượng (SEM / Kinh tế lượng)",
      "Quantitative (SEM / Econometrics)",
      "定量研究 (SEM / 计量经济学)"
    ),
    qualitative: pickLang(
      lang,
      "Định tính (Gioia / Nghiên cứu tình huống)",
      "Qualitative (Gioia / Case Study)",
      "定性研究 (Gioia / 案例研究)"
    ),
    mixed: pickLang(lang, "Phương pháp hỗn hợp", "Mixed-Methods", "混合研究方法"),
    slr: pickLang(
      lang,
      "Tổng quan hệ thống / Scoping (PRISMA 2020)",
      "Systematic / Scoping Review (PRISMA 2020)",
      "系统性综述 / 范围综述 (PRISMA 2020)"
    ),
  };

  const goalLabelMap = {
    q1: pickLang(lang, "Tạp chí quốc tế Q1/Q2", "Q1/Q2 International Journal", "Q1/Q2 国际期刊"),
    thesis: pickLang(
      lang,
      "Luận văn Thạc sĩ / Luận án Tiến sĩ",
      "Master's / Doctoral Thesis",
      "硕士 / 博士学位论文"
    ),
    conference: pickLang(lang, "Hội thảo khoa học", "Academic Conference", "国际学术会议"),
    domestic: pickLang(
      lang,
      "Tạp chí trong nước (HĐGSNN)",
      "Domestic Journal (HDGSNN)",
      "国内核心期刊 (HDGSNN)"
    ),
  };

  const privacyWarning =
    req.privacyLevel === "sensitive"
      ? pickLang(
          lang,
          "CẢNH BÁO BẢO MẬT CAO: Tuyệt đối KHÔNG tải dữ liệu khảo sát gốc, phỏng vấn chưa ẩn danh hoặc dữ liệu mật lên AI công khai. Chỉ gửi tên biến (schema) hoặc chạy công cụ cục bộ (ASReview / R / Python).",
          "HIGH PRIVACY ALERT: Do NOT upload raw participant surveys, identifiable transcripts, or confidential datasets to public LLMs. Use local scripts or anonymized schemas only.",
          "高隐私风险警告：切勿将原始问卷数据、未脱敏访谈记录或涉密数据集上传至公共 LLM。仅可发送变量结构 (schema) 或使用本地工具 (ASReview / R / Python)。"
        )
      : req.privacyLevel === "deidentified"
        ? pickLang(
            lang,
            "Dữ liệu đã ẩn danh: Xác nhận phạm vi cho phép của IRB/phiếu đồng thuận và tắt tính năng dùng dữ liệu để huấn luyện mô hình trước khi xử lý.",
            "De-identified data detected: Confirm IRB/consent coverage and disable model training opt-in before uploading excerpts.",
            "已脱敏数据：请确认 IRB 与知情同意范围，并在上传片段前关闭模型训练数据收集选项。"
          )
        : pickLang(
            lang,
            "Tầng dữ liệu công khai: An toàn để khai thác cùng các công cụ gắn DOI thật; vẫn bắt buộc kiểm chứng thủ công từng số liệu và trích dẫn.",
            "Public data tier: Safe to explore with DOI-grounded tools, while still verifying every citation and number manually.",
            "公开数据层：可安全配合真实 DOI 工具进行检索，但仍须人工核验每条引用与统计数值。"
          );

  const gapAngles = pickLang(
    lang,
    [
      `Khoảng trống cơ chế cho "${topic}": Vượt ra khỏi việc kiểm định tác động trực tiếp để làm rõ biến điều tiết (moderator) hoặc cơ chế trung gian (mediator) trong lĩnh vực ${disc}.`,
      `Khoảng trống phương pháp/định danh: Kiểm tra xem các nghiên cứu ${typeLabelMap[req.researchType]} trước đó có bị hạn chế về dữ liệu cắt ngang, thang đo yếu hay chưa xử lý nội sinh.`,
      `Mở rộng lý thuyết theo bối cảnh: Lý giải rõ vì sao đặc thù của "${topic}" làm thay đổi mối quan hệ lý thuyết đã biết, thay vì chỉ lập luận "chưa ai làm tại địa phương".`,
    ],
    [
      `Mechanism gap for "${topic}": Move beyond testing direct associations by probing boundary conditions (moderators) or underlying processes (mediators) recognized in ${disc}.`,
      `Measurement / identification gap: Verify whether prior ${typeLabelMap[req.researchType]} studies suffer from cross-sectional bias, weak proxies, or unaddressed endogeneity.`,
      `Contextual theory extension: Explain theoretically why the specific setting of "${topic}" alters an established relationship rather than merely claiming it was "not studied here."`,
    ],
    [
      `围绕 "${topic}" 的机制缺口：超越直接效应检验，深入挖掘 ${disc} 领域中关键的调节变量 (moderator) 或中介机制 (mediator)。`,
      `测量与识别缺口：评估既有 ${typeLabelMap[req.researchType]} 研究是否存在横截面偏差、代理变量薄弱或内生性未处理的问题。`,
      `情境化理论拓展：从理论层面阐明为何 "${topic}" 的特定情境会改变既有关系，而非仅仅主张“该地区尚未研究”。`,
    ]
  );

  const actionSteps = pickLang(
    lang,
    [
      `Chốt 1 câu hỏi nghiên cứu sắc gọn cho "${topic}" theo khung PCC/PICO và mở rộng 5–8 từ khóa đồng nghĩa học thuật trên Scopus/WoS.`,
      `Tìm kiếm trên nền tảng gắn DOI thật (Semantic Scholar, Elicit, Consensus) để gom 15–25 bài hạt giống và lưu chuẩn BibTeX vào Zotero.`,
      req.researchType === "qualitative"
        ? `Tự mã hóa thủ công 2–3 bản gỡ băng đã ẩn danh trước, sau đó chỉ dùng AI làm bước đối chiếu mã sơ bộ (1st-order).`
        : req.researchType === "slr"
          ? `Khóa chuỗi Boolean + nhật ký tìm kiếm PRISMA-S, rồi chạy ASReview LAB cục bộ để sàng lọc tiêu đề/tóm tắt có thể tái lập.`
          : `Dùng AI viết và gỡ lỗi script R/Python/Stata dựa trên tên biến (không dán dữ liệu thật), kiểm tra đầy đủ HTMT / VIF / nội sinh.`,
      `Soạn sẵn tuyên bố AI Disclosure phù hợp mục tiêu ${goalLabelMap[req.outputGoal]} và chạy phản biện giả lập Reviewer 2 trước khi nộp.`,
    ],
    [
      `Frame 1 sharp research question for "${topic}" using PCC/PICO, then verify 5–8 core construct synonyms in Marketing Lab / Scopus.`,
      `Run DOI-grounded discovery (Semantic Scholar, Elicit, or Consensus) to collect 15–25 verified seed papers and store canonical BibTeX in Zotero.`,
      req.researchType === "qualitative"
        ? `Manually code 2–3 de-identified transcripts first, then use AI strictly as a secondary 1st-order sanity check.`
        : req.researchType === "slr"
          ? `Lock your Boolean string + PRISMA-S search log, and use ASReview LAB locally for reproducible title/abstract screening.`
          : `Use AI to scaffold and debug reproducible R/Python/Stata scripts using variable names only (no raw rows), checking HTMT / VIF / endogeneity assumptions.`,
      `Draft an AI Disclosure statement matching ${goalLabelMap[req.outputGoal]} requirements and run a simulated Reviewer 2 check before submission.`,
    ],
    [
      `使用 PCC/PICO 框架为 "${topic}" 凝练 1 个核心研究问题，并在 Scopus/WoS 中扩展 5–8 个学术同义检索词。`,
      `借助带真实 DOI 的检索平台 (Semantic Scholar / Elicit / Consensus) 收集 15–25 篇种子文献，并以标准 BibTeX 存入 Zotero。`,
      req.researchType === "qualitative"
        ? `先人工编码 2–3 份脱敏访谈文本，再仅将 AI 作为一阶编码 (1st-order) 的交叉核对辅助。`
        : req.researchType === "slr"
          ? `锁定 Boolean 检索式与 PRISMA-S 检索日志，并在本地运行 ASReview LAB 完成可复现的标题/摘要筛选。`
          : `仅基于变量名（不粘贴原始样本）编写与调试 R/Python/Stata 脚本，完整检验 HTMT / VIF / 内生性假设。`,
      `撰写符合 ${goalLabelMap[req.outputGoal]} 规范的 AI Disclosure 声明，并在投稿前进行模拟 Reviewer 2 审稿检查。`,
    ]
  );

  const riskWarnings = pickLang(
    lang,
    [
      privacyWarning,
      "Tuyệt đối không chép trích dẫn từ chatbot đa năng khi chưa tự mở DOI kiểm chứng tính tồn tại và nội dung claim.",
      `Với mục tiêu ${goalLabelMap[req.outputGoal]}, không liệt kê AI làm đồng tác giả và không giao phó phần lập luận cốt lõi (Thảo luận / Đóng góp).`,
    ],
    [
      privacyWarning,
      "Never copy citations directly from ungrounded chatbot replies — verify every DOI and claim faithfulness against the original PDF.",
      `For ${goalLabelMap[req.outputGoal]}, never list an AI tool as co-author or outsource core Discussion arguments.`,
    ],
    [
      privacyWarning,
      "切勿直接复制通用聊天机器人生成的引用——必须对照原始 PDF 逐一核实每条 DOI 与论断内容。",
      `针对 ${goalLabelMap[req.outputGoal]} 目标，切勿将 AI 列为共同作者，也不要外包核心讨论与理论贡献论证。`,
    ]
  );

  const recommendedPromptTips = pickLang(
    lang,
    [
      `Luôn gắn ràng buộc "KHÔNG bịa tên tác giả, năm hay DOI" trong mọi prompt về "${topic}".`,
      `Dùng thanh Bối cảnh dùng chung ở Xưởng Prompt để tự động điền "${topic}" vào các mẫu PCC, Stress-test Gap và Reviewer 2.`,
    ],
    [
      `Include "Do NOT invent authors, years, or DOIs" in every prompt about "${topic}".`,
      `Use the Global Context Bar in Prompt Studio to auto-fill "${topic}" into the PCC, Gap Stress-Test, and Reviewer 2 templates.`,
    ],
    [
      `在所有关于 "${topic}" 的 Prompt 中明确加入约束：“严禁虚构作者、年份或 DOI”。`,
      `在 Prompt 实验室中使用全局上下文栏，自动将 "${topic}" 填入 PCC、研究缺口压力测试与 Reviewer 2 模板。`,
    ]
  );

  return {
    executiveSummary: pickLang(
      lang,
      `Lộ trình ứng dụng AI có trách nhiệm cho đề tài "${topic}" (${typeLabelMap[req.researchType]}, mục tiêu: ${goalLabelMap[req.outputGoal]}). Tạo tức thì bằng Thuật toán Website miễn phí — bạn có thể chuyển sang tùy chọn "API Key AI của tôi" để phân tích chuyên sâu trực tiếp bằng Gemini / OpenAI / Claude.`,
      `Structured AI-assisted research plan for "${topic}" (${typeLabelMap[req.researchType]}, target: ${goalLabelMap[req.outputGoal]}). Generated instantly via the Website Algorithm — switch to "My AI API Key" anytime for live LLM synthesis with Gemini, OpenAI, or Claude.`,
      `针对 "${topic}" 的负责任 AI 科研规划（${typeLabelMap[req.researchType]}，目标：${goalLabelMap[req.outputGoal]}）。由网站内置算法即时生成——您可随时切换至“使用我的 AI API Key”以调用 Gemini / OpenAI / Claude 进行实时深度分析。`
    ),
    actionSteps,
    gapAngles,
    riskWarnings,
    recommendedPromptTips,
    engine: "rule-engine",
  };
}

function buildRuleEnginePromptRun(req: RunPromptRequest): RunPromptResult {
  const lang = req.language;
  const title =
    req.promptTitle ||
    pickLang(lang, "Mẫu prompt học thuật", "Academic Prompt", "学术 Prompt 模板");
  const hasAntiHallucination =
    /không bịa|do not invent|don't invent|không suy đoán|do not fabricate|only use|严禁虚构|不得编造/i.test(
      req.promptText
    );
  const lengthWords = req.promptText.split(/\s+/).filter(Boolean).length;

  const output = pickLang(
    lang,
    `### Kết quả Kiểm định Prompt (Thuật toán Website)
**Mẫu prompt:** ${title}
**Độ dài:** ~${lengthWords} từ | **Ràng buộc chống bịa nguồn:** ${hasAntiHallucination ? "Đã có ✓" : "Nên bổ sung"}

Bạn đang chạy ở chế độ **Thuật toán Website** (miễn phí, không cần API key). Để chạy prompt này và nhận phản hồi trực tiếp từ **Gemini / OpenAI / Claude**, hãy chuyển sang chế độ **API Key AI của tôi** ở thanh công cụ phía trên — hoặc bấm **Chép Prompt** để dán vào công cụ AI của bạn.

#### Đánh giá độ sẵn sàng của prompt trước khi chạy:
1. **Cấu trúc ngữ cảnh:** ${lengthWords >= 45 ? "Đầy đủ bối cảnh và yêu cầu đầu ra rõ ràng." : "Nên bổ sung thêm tên đề tài, bối cảnh ngành hoặc cấu trúc biến để kết quả sắc bén hơn."}
2. **An toàn trích dẫn:** ${hasAntiHallucination ? "Đã có câu khóa chống bịa tác giả/DOI — giúp giảm mạnh ảo giác." : "Khuyến nghị thêm câu: \"KHÔNG bịa tên tác giả, năm xuất bản hay DOI.\""}
3. **Bước kiểm chứng tiếp theo:** Sau khi nhận kết quả từ AI, hãy dán văn bản vào **Công cụ Kiểm tra Nhanh (Tab Cẩm nang)** để soi sáo ngữ AI và kiểm chứng DOI.`,
    `### Prompt Readiness Audit (Website Algorithm)
**Template:** ${title}
**Word count:** ~${lengthWords} words | **Anti-hallucination guard:** ${hasAntiHallucination ? "Detected ✓" : "Recommended to add"}

You are running in **Website Algorithm** mode (free, instant, no API key required). To execute this prompt with live **Gemini, OpenAI, or Claude** output directly here, switch to **My AI API Key** above — or click **Copy Prompt** to paste it into your preferred AI chat.

#### Immediate Structural Readiness Review:
1. **Prompt Clarity:** ${lengthWords >= 45 ? "Strong structured framing with concrete instructions." : "Consider adding more context (target journal, sample, or variable schema) to sharpen responses."}
2. **Citation Safety:** ${hasAntiHallucination ? "Guardrail rule detected — significantly reduces fabricated DOIs." : "Add: \"Do NOT invent author names, publication years, or DOIs.\""}
3. **Recommended Next Step:** Execute this prompt, then verify every factual claim and run the output through the **Quick Auditor (Guides tab)** to catch AI clichés or missing citations.`,
    `### Prompt 质量预检结果（网站内置算法）
**模板名称：** ${title}
**词数：** 约 ${lengthWords} 词 | **防幻觉约束：** ${hasAntiHallucination ? "已包含 ✓" : "建议补充"}

当前处于**网站内置算法**模式（免费、无需 API Key）。如需直接调用 **Gemini / OpenAI / Claude** 生成实时结果，请切换至上方的**使用我的 AI API Key** 模式，或点击**复制 Prompt** 粘贴至您常用的 AI 工具中。

#### 运行前结构就绪度评估：
1. **上下文完整度：** ${lengthWords >= 45 ? "指令结构清晰，背景与输出要求明确。" : "建议补充研究主题、目标期刊或变量结构，以获得更精准的学术回复。"}
2. **引用安全性：** ${hasAntiHallucination ? "已检测到防虚构约束，可显著降低虚假 DOI 风险。" : "建议补充：“严禁虚构作者姓名、发表年份或 DOI。”"}
3. **后续核验建议：** 获得 AI 输出后，请务必逐条核验 DOI 与统计数字，并使用指南标签页的快速核查工具排查 AI 套话。`
  );

  return {
    output,
    verificationReminders: pickLang(
      lang,
      [
        "Kiểm chứng mọi bài báo được nhắc tới qua https://doi.org/ hoặc Semantic Scholar.",
        "Đối chiếu mọi kết luận thống kê với bảng output chạy trực tiếp trên R/Python/Stata.",
      ],
      [
        "Verify any cited study directly via https://doi.org/ or Semantic Scholar.",
        "Check statistical claims against your raw R/Python/Stata output.",
      ],
      [
        "通过 https://doi.org/ 或 Semantic Scholar 逐一核实每篇提及的文献。",
        "将所有统计结论与 R/Python/Stata 的原始运行结果交叉核对。",
      ]
    ),
    engine: "rule-engine",
  };
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-ai-research-advisor",
    limit: 15,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const raw = (await req.json()) as Partial<AdvisorRequest>;
    const mode = raw.mode;
    if (mode === "run_prompt") {
      const promptLimited = checkRateLimit(req, {
        namespace: "api-ai-research-run-prompt",
        limit: 8,
        windowMs: 60_000,
      });
      if (promptLimited) return promptLimited;
    }

    const language = normalizeLang(raw.language);
    const aiOverride = parseUserAiHeaders(req);

    if (mode === "plan") {
      const topic = clampText((raw as PlanRequest).topic, 400);
      if (!topic) {
        return NextResponse.json(
          {
            success: false,
            error: pickLang(
              language,
              "Vui lòng nhập tên đề tài hoặc chủ đề nghiên cứu.",
              "Please enter a research topic first.",
              "请先输入研究主题。"
            ),
          },
          { status: 400 }
        );
      }

      const planReq: PlanRequest = {
        mode: "plan",
        topic,
        discipline: clampText((raw as PlanRequest).discipline, 160),
        researchType: (raw as PlanRequest).researchType || "quantitative",
        stageId: (raw as PlanRequest).stageId || "ideation",
        privacyLevel: (raw as PlanRequest).privacyLevel || "public",
        outputGoal: (raw as PlanRequest).outputGoal || "q1",
        language,
      };

      // Option 1: Website Algorithm (fast, deterministic, free)
      if (aiOverride.mode === "algorithm") {
        return NextResponse.json(
          {
            success: true,
            result: buildRuleEnginePlan(planReq),
          },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      // Option 2: User's own AI API Key (BYOK)
      const systemInstruction = pickLang(
        language,
        `Bạn là Cố vấn Phương pháp Nghiên cứu Cao cấp cho tạp chí Q1. CHỈ trả về JSON hợp lệ với các khóa:
{
  "executiveSummary": string,
  "actionSteps": string[] (4 bước hành động cụ thể gắn đúng đề tài người dùng),
  "gapAngles": string[] (3 hướng khoảng trống lý thuyết/phương pháp khả thi, KHÔNG bịa trích dẫn),
  "riskWarnings": string[] (3 cảnh báo rủi ro cụ thể về dữ liệu/IRB và đạo đức công bố),
  "recommendedPromptTips": string[] (2 mẹo tối ưu prompt thực tế)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay mã DOI.`,
        `You are a Senior Academic Methodology Advisor for Q1 journals. Return STRICT JSON only with keys:
{
  "executiveSummary": string,
  "actionSteps": string[] (4 concise concrete steps tailored to the user's topic),
  "gapAngles": string[] (3 credible theoretical/methodological gap angles, NO fake citations),
  "riskWarnings": string[] (3 concrete risks including privacy/IRB and publication ethics),
  "recommendedPromptTips": string[] (2 practical prompt engineering tips)
}
NEVER fabricate author names, years, or DOIs.`,
        `你是 Q1 国际期刊资深科研方法顾问。请仅返回严格合法的 JSON（使用简体中文），包含以下字段：
{
  "executiveSummary": string,
  "actionSteps": string[] (针对用户课题的 4 个具体行动步骤),
  "gapAngles": string[] (3 个可行的理论/方法研究缺口切入点，严禁编造文献),
  "riskWarnings": string[] (3 条涉及数据隐私/IRB与发表伦理的具体风险预警),
  "recommendedPromptTips": string[] (2 条实用 Prompt 优化建议)
}
严禁虚构作者姓名、发表年份或 DOI。`
      );

      const llm = await callUserLlm({
        override: aiOverride,
        systemInstruction,
        userPrompt: JSON.stringify(planReq, null, 2),
        jsonMode: true,
        temperature: 0.35,
        maxOutputTokens: 2048,
      });

      if (!llm.ok) {
        return NextResponse.json(
          {
            success: false,
            code: llm.code,
            error: llm.error,
          },
          { status: llm.code === "MISSING_KEY" ? 400 : llm.code === "AUTH_ERROR" ? 401 : 502 }
        );
      }

      try {
        const parsed = JSON.parse(extractJsonText(llm.text));
        const fallback = buildRuleEnginePlan(planReq);
        const result: PlanResult = {
          executiveSummary:
            clampText(parsed.executiveSummary, 1200) || fallback.executiveSummary,
          actionSteps: Array.isArray(parsed.actionSteps)
            ? parsed.actionSteps.slice(0, 6).map(String)
            : fallback.actionSteps,
          gapAngles: Array.isArray(parsed.gapAngles)
            ? parsed.gapAngles.slice(0, 5).map(String)
            : fallback.gapAngles,
          riskWarnings: Array.isArray(parsed.riskWarnings)
            ? parsed.riskWarnings.slice(0, 5).map(String)
            : fallback.riskWarnings,
          recommendedPromptTips: Array.isArray(parsed.recommendedPromptTips)
            ? parsed.recommendedPromptTips.slice(0, 4).map(String)
            : fallback.recommendedPromptTips,
          engine: "byok",
          providerUsed: llm.provider,
          modelUsed: llm.model,
        };
        return NextResponse.json(
          { success: true, result },
          { headers: { "Cache-Control": "no-store" } }
        );
      } catch {
        return NextResponse.json(
          {
            success: false,
            code: "UPSTREAM_ERROR",
            error: pickLang(
              language,
              "Mô hình AI không trả về JSON hợp lệ. Hãy thử lại hoặc chọn model khác.",
              "The AI model did not return valid JSON. Please retry or try another model.",
              "AI 模型未返回合法 JSON，请重试或切换其他模型。"
            ),
          },
          { status: 502 }
        );
      }
    }

    if (mode === "run_prompt") {
      const promptText = clampText((raw as RunPromptRequest).promptText, 6000);
      if (!promptText) {
        return NextResponse.json(
          {
            success: false,
            error: pickLang(
              language,
              "Nội dung prompt không được để trống.",
              "Prompt text cannot be empty.",
              "Prompt 内容不能为空。"
            ),
          },
          { status: 400 }
        );
      }

      const runReq: RunPromptRequest = {
        mode: "run_prompt",
        promptText,
        promptTitle: clampText((raw as RunPromptRequest).promptTitle, 200),
        language,
      };

      // Option 1: Website Algorithm
      if (aiOverride.mode === "algorithm") {
        return NextResponse.json(
          {
            success: true,
            result: buildRuleEnginePromptRun(runReq),
          },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      // Option 2: User's own AI API Key (BYOK)
      const systemInstruction = pickLang(
        language,
        "Bạn là trợ lý nghiên cứu học thuật nghiêm cẩn chuẩn Q1. Thực hiện đúng yêu cầu prompt của người dùng bằng Markdown rõ ràng, giữ giọng văn học thuật và TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản, số liệu hay mã DOI.",
        "You are a rigorous academic research assistant. Follow the user's prompt faithfully, use clean Markdown, preserve scholarly hedging, and NEVER fabricate authors, publication years, statistics, or DOIs.",
        "你是严谨的 Q1 级学术研究助手。请严格遵循用户的 Prompt 要求，使用清晰的 Markdown 简体中文作答，保持审慎学术语气，严禁虚构作者、发表年份、统计数据或 DOI。"
      );

      const llm = await callUserLlm({
        override: aiOverride,
        systemInstruction,
        userPrompt: promptText,
        jsonMode: false,
        temperature: 0.35,
        maxOutputTokens: 2048,
      });

      if (!llm.ok) {
        return NextResponse.json(
          {
            success: false,
            code: llm.code,
            error: llm.error,
          },
          { status: llm.code === "MISSING_KEY" ? 400 : llm.code === "AUTH_ERROR" ? 401 : 502 }
        );
      }

      const result: RunPromptResult = {
        output: llm.text,
        verificationReminders: pickLang(
          language,
          [
            "Kiểm chứng độc lập mọi khái niệm, trích dẫn hoặc DOI trước khi đưa vào bài viết.",
            "Đảm bảo lập luận học thuật cuối cùng xuất phát từ phân tích của chính bạn.",
          ],
          [
            "Independently verify any named concepts, citations, or DOIs before citing.",
            "Ensure final scholarly arguments reflect your own analysis.",
          ],
          [
            "在引用前独立核实所有概念、文献与 DOI。",
            "确保最终学术论证源自您本人的独立分析。",
          ]
        ),
        engine: "byok",
        providerUsed: llm.provider,
        modelUsed: llm.model,
      };
      return NextResponse.json(
        { success: true, result },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { success: false, error: "Unsupported mode." },
      { status: 400 }
    );
  } catch (err) {
    console.error("[ai-research/advisor] Error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process advisor request.",
      },
      { status: 500 }
    );
  }
}
