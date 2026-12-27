import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";

interface PlanRequest {
  mode: "plan";
  topic: string;
  discipline?: string;
  researchType: "quantitative" | "qualitative" | "mixed" | "slr";
  stageId: "ideation" | "literature" | "methods" | "writing" | "review" | "ethics";
  privacyLevel: "public" | "deidentified" | "sensitive";
  outputGoal: "q1" | "thesis" | "conference" | "domestic";
  language: "vi" | "en";
}

interface RunPromptRequest {
  mode: "run_prompt";
  promptText: string;
  promptTitle?: string;
  language: "vi" | "en";
}

type AdvisorRequest = PlanRequest | RunPromptRequest;

interface PlanResult {
  executiveSummary: string;
  actionSteps: string[];
  gapAngles: string[];
  riskWarnings: string[];
  recommendedPromptTips: string[];
  engine: "gemini" | "rule-engine";
  modelUsed?: string;
}

interface RunPromptResult {
  output: string;
  verificationReminders: string[];
  engine: "gemini" | "rule-engine";
  modelUsed?: string;
}

function clampText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.trim().slice(0, maxLen);
}

async function callGemini(
  systemInstruction: string,
  userPrompt: string,
  jsonMode: boolean
): Promise<{ text: string; model: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const requestedModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const modelsToTry = [
    requestedModel,
    "gemini-2.5-flash",
    "gemini-2.0-flash",
  ].filter((m, i, arr) => Boolean(m) && arr.indexOf(m) === i);

  for (const model of modelsToTry) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 2048,
            ...(jsonMode ? { responseMimeType: "application/json" } : {}),
          },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === "string" && text.trim()) {
          return { text: text.trim(), model };
        }
      }
      if (res.status !== 404) {
        break;
      }
    } catch {
      continue;
    }
  }
  return null;
}

function buildRuleEnginePlan(req: PlanRequest): PlanResult {
  const isEn = req.language === "en";
  const topic = req.topic || (isEn ? "your research topic" : "đề tài của bạn");
  const disc =
    req.discipline || (isEn ? "Business / Social Sciences" : "Kinh tế / Quản trị / KHXH");

  const typeLabelMap = {
    quantitative: isEn ? "Quantitative (SEM / Econometrics)" : "Định lượng (SEM / Kinh tế lượng)",
    qualitative: isEn ? "Qualitative (Gioia / Case Study)" : "Định tính (Gioia / Nghiên cứu tình huống)",
    mixed: isEn ? "Mixed-Methods" : "Phương pháp hỗn hợp",
    slr: isEn ? "Systematic / Scoping Review (PRISMA 2020)" : "Tổng quan hệ thống / Scoping (PRISMA 2020)",
  };

  const goalLabelMap = {
    q1: isEn ? "Q1/Q2 International Journal" : "Tạp chí quốc tế Q1/Q2",
    thesis: isEn ? "Master's / Doctoral Thesis" : "Luận văn Thạc sĩ / Luận án Tiến sĩ",
    conference: isEn ? "Academic Conference" : "Hội thảo khoa học",
    domestic: isEn ? "Domestic Journal (HĐGSNN)" : "Tạp chí trong nước (HĐGSNN)",
  };

  const privacyWarning =
    req.privacyLevel === "sensitive"
      ? isEn
        ? "HIGH PRIVACY ALERT: Do NOT upload raw participant surveys, identifiable transcripts, or confidential datasets to public LLMs. Use local scripts or anonymized schemas only."
        : "CẢNH BÁO BẢO MẬT CAO: Tuyệt đối KHÔNG tải dữ liệu khảo sát gốc, phỏng vấn chưa ẩn danh hoặc dữ liệu mật lên AI công khai. Chỉ gửi tên biến (schema) hoặc chạy công cụ cục bộ (ASReview / R / Python)."
      : req.privacyLevel === "deidentified"
        ? isEn
          ? "De-identified data detected: Confirm IRB/consent coverage and disable model training opt-in before uploading excerpts."
          : "Dữ liệu đã ẩn danh: Xác nhận phạm vi cho phép của IRB/phiếu đồng thuận và tắt tính năng dùng dữ liệu để huấn luyện mô hình trước khi xử lý."
        : isEn
          ? "Public data tier: Safe to explore with DOI-grounded tools, while still verifying every citation and number manually."
          : "Tầng dữ liệu công khai: An toàn để khai thác cùng các công cụ gắn DOI thật; vẫn bắt buộc kiểm chứng thủ công từng số liệu và trích dẫn.";

  const gapAngles = isEn
    ? [
        `Mechanism gap for "${topic}": Move beyond testing direct associations by probing boundary conditions (moderators) or underlying processes (mediators) recognized in ${disc}.`,
        `Measurement / identification gap: Verify whether prior ${typeLabelMap[req.researchType]} studies suffer from cross-sectional bias, weak proxies, or unaddressed endogeneity.`,
        `Contextual theory extension: Explain theoretically why the specific setting of "${topic}" alters an established relationship rather than merely claiming it was "not studied here."`,
      ]
    : [
        `Khoảng trống cơ chế cho "${topic}": Vượt ra khỏi việc kiểm định tác động trực tiếp để làm rõ biến điều tiết (moderator) hoặc cơ chế trung gian (mediator) trong lĩnh vực ${disc}.`,
        `Khoảng trống phương pháp/định danh: Kiểm tra xem các nghiên cứu ${typeLabelMap[req.researchType]} trước đó có bị hạn chế về dữ liệu cắt ngang, thang đo yếu hay chưa xử lý nội sinh.`,
        `Mở rộng lý thuyết theo bối cảnh: Lý giải rõ vì sao đặc thù của "${topic}" làm thay đổi mối quan hệ lý thuyết đã biết, thay vì chỉ lập luận "chưa ai làm tại Việt Nam".`,
      ];

  const actionSteps = isEn
    ? [
        `Frame 1 sharp research question for "${topic}" using PCC/PICO, then verify 5–8 core construct synonyms in Marketing Lab / Scopus.`,
        `Run DOI-grounded discovery (Semantic Scholar, Elicit, or Consensus) to collect 15–25 verified seed papers and store canonical BibTeX in Zotero.`,
        req.researchType === "qualitative"
          ? `Manually code 2–3 de-identified transcripts first, then use AI strictly as a secondary 1st-order sanity check.`
          : req.researchType === "slr"
            ? `Lock your Boolean string + PRISMA-S search log, and use ASReview LAB locally for reproducible title/abstract screening.`
            : `Use AI to scaffold and debug reproducible R/Python/Stata scripts using variable names only (no raw rows), checking HTMT / VIF / endogeneity assumptions.`,
        `Draft an AI Disclosure statement matching ${goalLabelMap[req.outputGoal]} requirements and run a simulated Reviewer 2 check before submission.`,
      ]
    : [
        `Chốt 1 câu hỏi nghiên cứu sắc gọn cho "${topic}" theo khung PCC/PICO và mở rộng 5–8 từ khóa đồng nghĩa học thuật trên Scopus/WoS.`,
        `Tìm kiếm trên nền tảng gắn DOI thật (Semantic Scholar, Elicit, Consensus) để gom 15–25 bài hạt giống và lưu chuẩn BibTeX vào Zotero.`,
        req.researchType === "qualitative"
          ? `Tự mã hóa thủ công 2–3 bản gỡ băng đã ẩn danh trước, sau đó chỉ dùng AI làm bước đối chiếu mã sơ bộ (1st-order).`
          : req.researchType === "slr"
            ? `Khóa chuỗi Boolean + nhật ký tìm kiếm PRISMA-S, rồi chạy ASReview LAB cục bộ để sàng lọc tiêu đề/tóm tắt có thể tái lập.`
            : `Dùng AI viết và gỡ lỗi script R/Python/Stata dựa trên tên biến (không dán dữ liệu thật), kiểm tra đầy đủ HTMT / VIF / nội sinh.`,
        `Soạn sẵn tuyên bố AI Disclosure phù hợp mục tiêu ${goalLabelMap[req.outputGoal]} và chạy phản biện giả lập Reviewer 2 trước khi nộp.`,
      ];

  const riskWarnings = isEn
    ? [
        privacyWarning,
        "Never copy citations directly from ungrounded chatbot replies — verify every DOI and claim faithfulness against the original PDF.",
        `For ${goalLabelMap[req.outputGoal]}, never list an AI tool as co-author or outsource core Discussion arguments.`,
      ]
    : [
        privacyWarning,
        "Tuyệt đối không chép trích dẫn từ chatbot đa năng khi chưa tự mở DOI kiểm chứng tính tồn tại và nội dung claim.",
        `Với mục tiêu ${goalLabelMap[req.outputGoal]}, không liệt kê AI làm đồng tác giả và không giao phó phần lập luận cốt lõi (Thảo luận / Đóng góp).`,
      ];

  const recommendedPromptTips = isEn
    ? [
        `Include "Do NOT invent authors, years, or DOIs" in every prompt about "${topic}".`,
        `Use the Global Context Bar in Prompt Studio to auto-fill "${topic}" into the PCC, Gap Stress-Test, and Reviewer 2 templates.`,
      ]
    : [
        `Luôn gắn ràng buộc "KHÔNG bịa tên tác giả, năm hay DOI" trong mọi prompt về "${topic}".`,
        `Dùng thanh Bối cảnh dùng chung ở Xưởng Prompt để tự động điền "${topic}" vào các mẫu PCC, Stress-test Gap và Reviewer 2.`,
      ];

  return {
    executiveSummary: isEn
      ? `Structured AI-assisted research plan for "${topic}" (${typeLabelMap[req.researchType]}, target: ${goalLabelMap[req.outputGoal]}). Generated via local Academic Rule Engine — add GEMINI_API_KEY on server for live LLM synthesis.`
      : `Lộ trình ứng dụng AI có trách nhiệm cho đề tài "${topic}" (${typeLabelMap[req.researchType]}, mục tiêu: ${goalLabelMap[req.outputGoal]}). Sinh từ Bộ máy Quy tắc Học thuật tức thì (cấu hình GEMINI_API_KEY trên máy chủ để bật phân tích trực tiếp qua Gemini AI).`,
    actionSteps,
    gapAngles,
    riskWarnings,
    recommendedPromptTips,
    engine: "rule-engine",
  };
}

function buildRuleEnginePromptRun(req: RunPromptRequest): RunPromptResult {
  const isEn = req.language === "en";
  const title = req.promptTitle || (isEn ? "Academic Prompt" : "Mẫu prompt học thuật");
  const hasAntiHallucination =
    /không bịa|do not invent|don't invent|không suy đoán|do not fabricate|only use/i.test(
      req.promptText
    );
  const lengthWords = req.promptText.split(/\s+/).filter(Boolean).length;

  const output = isEn
    ? `### Interactive Prompt Sandbox Preview (Local Rule Engine)
**Template:** ${title}
**Word count:** ~${lengthWords} words | **Anti-hallucination guard:** ${hasAntiHallucination ? "Detected ✓" : "Recommended to add"}

To run this prompt with **live generative AI output**, configure \`GEMINI_API_KEY\` in the server environment (Vercel / \`.env.local\`) — or click **Copy Prompt** and run it directly in Claude, ChatGPT, or Gemini.

#### Immediate Structural Readiness Review:
1. **Prompt Clarity:** ${lengthWords >= 45 ? "Strong structured framing with concrete instructions." : "Consider adding more context (target journal, sample, or variable schema) to sharpen responses."}
2. **Citation Safety:** ${hasAntiHallucination ? "Guardrail rule detected — significantly reduces fabricated DOIs." : "Add: \"Do NOT invent author names, publication years, or DOIs.\""}
3. **Recommended Next Step:** Execute this prompt, then verify every factual claim and run the output through the **Quick Auditor (Tab 5)** to catch AI clichés or missing citations.`
    : `### Kết quả Chạy thử & Kiểm định Prompt (Bộ máy Nội bộ)
**Mẫu prompt:** ${title}
**Độ dài:** ~${lengthWords} từ | **Ràng buộc chống bịa nguồn:** ${hasAntiHallucination ? "Đã có ✓" : "Nên bổ sung"}

Hiện máy chủ chưa kích hoạt \`GEMINI_API_KEY\` để sinh văn bản AI trực tiếp. Bạn có thể bấm **Chép Prompt** để dán ngay vào Claude / ChatGPT / Gemini — hoặc cấu hình \`GEMINI_API_KEY\` trên Vercel / \`.env.local\` để chạy trực tiếp tại đây.

#### Đánh giá độ sẵn sàng của prompt trước khi chạy:
1. **Cấu trúc ngữ cảnh:** ${lengthWords >= 45 ? "Đầy đủ bối cảnh và yêu cầu đầu ra rõ ràng." : "Nên bổ sung thêm tên đề tài, bối cảnh ngành hoặc cấu trúc biến để kết quả sắc bén hơn."}
2. **An toàn trích dẫn:** ${hasAntiHallucination ? "Đã có câu khóa chống bịa tác giả/DOI — giúp giảm mạnh ảo giác." : "Khuyến nghị thêm câu: \"KHÔNG bịa tên tác giả, năm xuất bản hay DOI.\""}
3. **Bước kiểm chứng tiếp theo:** Sau khi nhận kết quả từ AI, hãy dán văn bản vào **Công cụ Kiểm tra Nhanh (Tab Cẩm nang)** để soi sáo ngữ AI và kiểm chứng DOI.`;

  return {
    output,
    verificationReminders: isEn
      ? [
          "Verify any cited study directly via https://doi.org/ or Semantic Scholar.",
          "Check statistical claims against your raw R/Python/Stata output.",
        ]
      : [
          "Kiểm chứng mọi bài báo được nhắc tới qua https://doi.org/ hoặc Semantic Scholar.",
          "Đối chiếu mọi kết luận thống kê với bảng output chạy trực tiếp trên R/Python/Stata.",
        ],
    engine: "rule-engine",
  };
}

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-ai-research-advisor",
    limit: 12,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const raw = (await req.json()) as Partial<AdvisorRequest>;
    const mode = raw.mode;
    if (mode === "run_prompt") {
      const promptLimited = checkRateLimit(req, {
        namespace: "api-ai-research-run-prompt",
        limit: 5,
        windowMs: 60_000,
      });
      if (promptLimited) return promptLimited;
    }
    const language: "vi" | "en" = raw.language === "en" ? "en" : "vi";

    if (mode === "plan") {
      const topic = clampText((raw as PlanRequest).topic, 400);
      if (!topic) {
        return NextResponse.json(
          {
            success: false,
            error:
              language === "en"
                ? "Please enter a research topic first."
                : "Vui lòng nhập tên đề tài hoặc chủ đề nghiên cứu.",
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

      const systemInstruction =
        language === "en"
          ? `You are a Senior Academic Methodology Advisor for Q1 journals. Return STRICT JSON only with keys:
{
  "executiveSummary": string,
  "actionSteps": string[] (4 concise concrete steps tailored to the user's topic),
  "gapAngles": string[] (3 credible theoretical/methodological gap angles, NO fake citations),
  "riskWarnings": string[] (3 concrete risks including privacy/IRB and publication ethics),
  "recommendedPromptTips": string[] (2 practical prompt engineering tips)
}
NEVER fabricate author names, years, or DOIs.`
          : `Bạn là Cố vấn Phương pháp Nghiên cứu Cao cấp cho tạp chí Q1. CHỈ trả về JSON hợp lệ với các khóa:
{
  "executiveSummary": string,
  "actionSteps": string[] (4 bước hành động cụ thể gắn đúng đề tài người dùng),
  "gapAngles": string[] (3 hướng khoảng trống lý thuyết/phương pháp khả thi, KHÔNG bịa trích dẫn),
  "riskWarnings": string[] (3 cảnh báo rủi ro cụ thể về dữ liệu/IRB và đạo đức công bố),
  "recommendedPromptTips": string[] (2 mẹo tối ưu prompt thực tế)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay mã DOI.`;

      const userPrompt = JSON.stringify(planReq, null, 2);
      const gem = await callGemini(systemInstruction, userPrompt, true);

      if (gem) {
        try {
          const parsed = JSON.parse(gem.text);
          const result: PlanResult = {
            executiveSummary: clampText(parsed.executiveSummary, 1000) || buildRuleEnginePlan(planReq).executiveSummary,
            actionSteps: Array.isArray(parsed.actionSteps) ? parsed.actionSteps.slice(0, 6).map(String) : [],
            gapAngles: Array.isArray(parsed.gapAngles) ? parsed.gapAngles.slice(0, 5).map(String) : [],
            riskWarnings: Array.isArray(parsed.riskWarnings) ? parsed.riskWarnings.slice(0, 5).map(String) : [],
            recommendedPromptTips: Array.isArray(parsed.recommendedPromptTips)
              ? parsed.recommendedPromptTips.slice(0, 4).map(String)
              : [],
            engine: "gemini",
            modelUsed: gem.model,
          };
          return NextResponse.json({ success: true, result });
        } catch {
          // Fall through to rule engine if JSON parsing fails
        }
      }

      return NextResponse.json({
        success: true,
        result: buildRuleEnginePlan(planReq),
      });
    }

    if (mode === "run_prompt") {
      const promptText = clampText((raw as RunPromptRequest).promptText, 6000);
      if (!promptText) {
        return NextResponse.json(
          {
            success: false,
            error:
              language === "en"
                ? "Prompt text cannot be empty."
                : "Nội dung prompt không được để trống.",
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

      const systemInstruction =
        language === "en"
          ? "You are a rigorous academic research assistant. Follow the user's prompt faithfully, use clean Markdown, preserve scholarly hedging, and NEVER fabricate authors, publication years, statistics, or DOIs."
          : "Bạn là trợ lý nghiên cứu học thuật nghiêm cẩn chuẩn Q1. Thực hiện đúng yêu cầu prompt của người dùng bằng Markdown rõ ràng, giữ giọng văn học thuật và TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản, số liệu hay mã DOI.";

      const gem = await callGemini(systemInstruction, promptText, false);
      if (gem) {
        const result: RunPromptResult = {
          output: gem.text,
          verificationReminders:
            language === "en"
              ? [
                  "Independently verify any named concepts, citations, or DOIs before citing.",
                  "Ensure final scholarly arguments reflect your own analysis.",
                ]
              : [
                  "Kiểm chứng độc lập mọi khái niệm, trích dẫn hoặc DOI trước khi đưa vào bài viết.",
                  "Đảm bảo lập luận học thuật cuối cùng xuất phát từ phân tích của chính bạn.",
                ],
          engine: "gemini",
          modelUsed: gem.model,
        };
        return NextResponse.json({ success: true, result });
      }

      return NextResponse.json({
        success: true,
        result: buildRuleEnginePromptRun(runReq),
      });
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
