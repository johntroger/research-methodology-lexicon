import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";
import {
  callUserLlm,
  extractJsonText,
  parseUserAiHeaders,
} from "@/lib/ai-provider-client";
import {
  getMethodBySlug,
  MethodGoalTag,
  MethodDataTag,
  AiPreference,
} from "@/lib/research-methods-data";
import {
  getMethodEnrichment,
  scoreMethodsFromText,
} from "@/lib/research-methods-enrichment";

type SupportedLang = "vi" | "en" | "zh";

interface RecommendBody {
  mode: "recommend";
  topicText: string;
  goal: MethodGoalTag;
  dataType: MethodDataTag;
  aiPref: AiPreference;
  language: SupportedLang;
}

interface ApplyMethodBody {
  mode: "apply_method";
  methodSlug: string;
  userTopic: string;
  userDataNote?: string;
  language: SupportedLang;
}

type AdvisorBody = RecommendBody | ApplyMethodBody;

function clamp(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, max);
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

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-research-methods-advisor",
    limit: 15,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = (await req.json()) as Partial<AdvisorBody>;
    const language = normalizeLang(body.language);
    const isVi = language === "vi";
    const aiOverride = parseUserAiHeaders(req);

    if (body.mode === "recommend") {
      const topicText = clamp(body.topicText, 800);
      if (!topicText) {
        return NextResponse.json(
          {
            success: false,
            error: pickLang(
              language,
              "Vui lòng nhập mô tả đề tài hoặc dữ liệu bạn đang có.",
              "Please enter your topic or data description.",
              "请输入您的研究主题或现有数据说明。"
            ),
          },
          { status: 400 }
        );
      }

      const goal: MethodGoalTag = body.goal || "test-model";
      const dataType: MethodDataTag = body.dataType || "survey";
      const aiPref: AiPreference = body.aiPref || "balanced";

      const top = scoreMethodsFromText(topicText, goal, dataType, aiPref);

      // Option 1: Website Algorithm
      if (aiOverride.mode === "algorithm") {
        return NextResponse.json(
          {
            success: true,
            result: {
              summary: pickLang(
              language,
              `Dựa trên mô tả đề tài ("${topicText.slice(0, 100)}"), dưới đây là 3 phương pháp phù hợp nhất cùng cách tích hợp AI an toàn chuẩn Q1. (Sinh tức thì từ Thuật toán Website.)`,
              `Based on your description ("${topicText.slice(0, 100)}"), here are the 3 best-matched methods and how AI elevates each design. (Generated via Website Algorithm.)`,
              `根据您的研究描述（"${topicText.slice(0, 100)}"），以下为匹配度最高的 3 种研究方法及 Q1 合规 AI 融合思路。（由网站内置算法即时生成。）`
            ),
            recommended: top.map((m) => {
              const enr = getMethodEnrichment(m.slug);
              return {
                slug: m.slug,
                name: isVi ? m.nameVi : m.nameEn,
                matchScore: m.matchScore,
                whyFit: isVi ? m.whenToUseVi : m.whenToUseEn,
                aiRoleForTopic: isVi ? m.aiBreakthroughVi : m.aiBreakthroughEn,
                keyRisk: isVi ? enr.benchmarksVi[0] : enr.benchmarksEn[0],
              };
            }),
            designSuggestions: top.map((m) => {
              const enr = getMethodEnrichment(m.slug);
              return `${isVi ? m.nameVi : m.shortName}: ${
                isVi ? enr.sampleAndDataVi : enr.sampleAndDataEn
              }`;
            }),
            engine: "rule-engine",
          },
        }, { headers: { "Cache-Control": "no-store" } });
      }

      // Option 2: User's own AI API Key (BYOK)
      const sysPrompt = pickLang(
        language,
        `Bạn là Cố vấn Phương pháp Nghiên cứu chuẩn Q1. Dựa trên đề tài người dùng và 3 phương pháp ứng viên, CHỈ trả về JSON hợp lệ:
{
  "summary": string,
  "items": [{ "slug": string, "whyFit": string, "aiRoleForTopic": string, "keyRisk": string }],
  "designSuggestions": string[] (3 gợi ý cụ thể về cỡ mẫu / biến đo / chiến lược định danh)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay DOI.`,
        `You are a Q1 research methodology advisor. Based on the user's topic and our top 3 candidate methods, return STRICT JSON:
{
  "summary": string,
  "items": [{ "slug": string, "whyFit": string, "aiRoleForTopic": string, "keyRisk": string }],
  "designSuggestions": string[] (3 concrete suggestions on sample/variables/identification)
}
NEVER fabricate author names, years, or DOIs.`,
        `你是 Q1 级研究方法顾问。请根据用户的研究主题和 3 个候选方法，仅返回严格合法的 JSON（使用简体中文）：
{
  "summary": string,
  "items": [{ "slug": string, "whyFit": string, "aiRoleForTopic": string, "keyRisk": string }],
  "designSuggestions": string[] (关于样本量 / 变量测量 / 识别策略的 3 条具体建议)
}
严禁虚构作者姓名、发表年份或 DOI。`
      );

      const llm = await callUserLlm({
        override: aiOverride,
        systemInstruction: sysPrompt,
        userPrompt: JSON.stringify(
          {
            topicText,
            goal,
            dataType,
            aiPref,
            candidates: top.map((m) => ({
              slug: m.slug,
              name: isVi ? m.nameVi : m.nameEn,
              summary: isVi ? m.summaryVi : m.summaryEn,
              aiBreakthrough: isVi ? m.aiBreakthroughVi : m.aiBreakthroughEn,
            })),
          },
          null,
          2
        ),
        jsonMode: true,
        temperature: 0.3,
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
        const parsed = JSON.parse(extractJsonText(llm.text)) as Record<string, unknown>;
        const items = Array.isArray(parsed.items)
          ? (parsed.items as Record<string, unknown>[])
          : [];
        return NextResponse.json({
          success: true,
          result: {
            summary: String(parsed.summary || ""),
            recommended: top.map((m) => {
              const found = items.find((it) => it.slug === m.slug);
              return {
                slug: m.slug,
                name: isVi ? m.nameVi : m.nameEn,
                matchScore: m.matchScore,
                whyFit: String(
                  found?.whyFit || (isVi ? m.whenToUseVi : m.whenToUseEn)
                ),
                aiRoleForTopic: String(
                  found?.aiRoleForTopic ||
                    (isVi ? m.aiBreakthroughVi : m.aiBreakthroughEn)
                ),
                keyRisk: String(
                  found?.keyRisk || (isVi ? m.q1PitfallsVi[0] : m.q1PitfallsEn[0])
                ),
              };
            }),
            designSuggestions: Array.isArray(parsed.designSuggestions)
              ? parsed.designSuggestions.slice(0, 4).map(String)
              : [],
            engine: "byok",
            providerUsed: llm.provider,
            modelUsed: llm.model,
          },
        }, { headers: { "Cache-Control": "no-store" } });
      } catch {
        return NextResponse.json(
          {
            success: false,
            code: "UPSTREAM_ERROR",
            error: pickLang(
              language,
              "Mô hình AI không trả về JSON hợp lệ. Vui lòng thử lại hoặc đổi model.",
              "The AI model did not return valid JSON. Please retry or switch models.",
              "AI 模型未返回合法 JSON，请重试或切换其他模型。"
            ),
          },
          { status: 502 }
        );
      }
    }

    if (body.mode === "apply_method") {
      const methodSlug = clamp(body.methodSlug, 100);
      const userTopic = clamp(body.userTopic, 600);
      const userDataNote = clamp(body.userDataNote, 400);
      const method = getMethodBySlug(methodSlug);

      if (!method) {
        return NextResponse.json(
          { success: false, error: "Method not found." },
          { status: 404 }
        );
      }
      if (!userTopic) {
        return NextResponse.json(
          {
            success: false,
            error: pickLang(
              language,
              "Vui lòng nhập tên đề tài hoặc câu hỏi nghiên cứu.",
              "Please enter your topic or research question.",
              "请输入您的研究主题或研究问题。"
            ),
          },
          { status: 400 }
        );
      }

      const enr = getMethodEnrichment(method.slug);
      const filledPrompt = (
        isVi ? enr.aiPromptTemplateVi : enr.aiPromptTemplateEn
      ).replace("[ĐỀ TÀI]", userTopic);

      // Option 1: Website Algorithm
      if (aiOverride.mode === "algorithm") {
        const dataNoteStr = userDataNote
          ? pickLang(
              language,
              ` (dữ liệu dự kiến của bạn: ${userDataNote})`,
              ` (your planned data: ${userDataNote})`,
              `（您计划使用的数据：${userDataNote}）`
            )
          : "";

        return NextResponse.json({
          success: true,
          result: {
            fitScore: 84,
            fitVerdict: pickLang(
              language,
              `${method.nameVi} là lựa chọn rất phù hợp cho đề tài "${userTopic.slice(0, 120)}"${dataNoteStr}, miễn là bạn đáp ứng đủ các ngưỡng kiểm định chuẩn Q1 dưới đây.`,
              `${method.nameEn} is a strong candidate for "${userTopic.slice(0, 120)}"${dataNoteStr}, provided you meet its core sample and identification benchmarks.`,
              `${method.nameEn} 非常适合应用于 "${userTopic.slice(0, 120)}"${dataNoteStr}，前提是满足下列 Q1 核心样本量与识别基准。`
            ),
            tailoredDesignSteps: isVi
              ? [
                  `Xác định rõ khái niệm/biến trọng tâm cho "${userTopic.slice(0, 90)}" và đối chiếu với tài liệu gốc có DOI.`,
                  `Chuẩn bị dữ liệu đạt chuẩn: ${enr.sampleAndDataVi}`,
                  `Chạy phân tích chính bằng ${method.traditionalTools.slice(0, 2).join(" hoặc ")} và bám ngưỡng: ${enr.benchmarksVi[0]}`,
                  `Kiểm định độ bền và hoàn thiện báo cáo theo: ${enr.benchmarksVi[enr.benchmarksVi.length - 1]}`,
                ]
              : [
                  `Clarify your focal variables/phenomenon for "${userTopic.slice(0, 90)}" and map them to verified primary literature.`,
                  `Prepare data meeting the benchmark: ${enr.sampleAndDataEn}`,
                  `Execute core estimation/analysis using ${method.traditionalTools.slice(0, 2).join(" or ")} with strict reporting: ${enr.benchmarksEn[0]}`,
                  `Document robustness checks and limitations explicitly against: ${enr.benchmarksEn[enr.benchmarksEn.length - 1]}`,
                ],
            aiIntegrationSteps: isVi
              ? [
                  ...method.workflowComparison.map(
                    (w) => `${w.phaseVi}: ${w.aiAugmentedVi}`
                  ),
                  `Ghi rõ tên công cụ AI, phiên bản và mục đích sử dụng trong mục AI Disclosure.`,
                ]
              : [
                  ...method.workflowComparison.map(
                    (w) => `${w.phaseEn}: ${w.aiAugmentedEn}`
                  ),
                  `Document AI tool name, version, and purpose in your AI Disclosure statement.`,
                ],
            starterCodeOrPrompt: filledPrompt,
            likelyReviewerQuestions: isVi
              ? [
                  `Vì sao ${method.shortName} phù hợp hơn các phương pháp thay thế cho đề tài "${userTopic.slice(0, 70)}"?`,
                  ...method.q1PitfallsVi
                    .slice(0, 2)
                    .map((p) => `Bạn xử lý rủi ro sau như thế nào: ${p}`),
                ]
              : [
                  `Why is ${method.shortName} superior to alternative designs for "${userTopic.slice(0, 70)}"?`,
                  ...method.q1PitfallsEn
                    .slice(0, 2)
                    .map((p) => `How did you rule out this risk: ${p}`),
                ],
            engine: "rule-engine",
          },
        }, { headers: { "Cache-Control": "no-store" } });
      }

      // Option 2: User's own AI API Key (BYOK)
      const sysPrompt = pickLang(
        language,
        `Bạn là phản biện tạp chí Q1 chuyên sâu về phương pháp ${method.nameVi}. CHỈ trả về JSON hợp lệ:
{
  "fitScore": number (40-98),
  "fitVerdict": string,
  "tailoredDesignSteps": string[] (4 bước thiết kế áp dụng riêng cho đề tài),
  "aiIntegrationSteps": string[] (3 bước tích hợp AI an toàn cho đề tài),
  "likelyReviewerQuestions": string[] (3 câu hỏi phản biện Q1 khắt khe)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay DOI.`,
        `You are a Q1 peer reviewer specializing in ${method.nameEn}. Return STRICT JSON:
{
  "fitScore": number (40-98),
  "fitVerdict": string,
  "tailoredDesignSteps": string[] (4 concrete steps tailored to the user's topic),
  "aiIntegrationSteps": string[] (3 safe AI steps matching the topic),
  "likelyReviewerQuestions": string[] (3 tough Q1 reviewer questions)
}
NEVER invent author names, years, or DOIs.`,
        `你是专攻 ${method.nameEn} 方法的 Q1 期刊审稿人。请仅返回严格合法的 JSON（使用简体中文）：
{
  "fitScore": number (40-98),
  "fitVerdict": string,
  "tailoredDesignSteps": string[] (针对该研究主题的 4 步研究设计方案),
  "aiIntegrationSteps": string[] (针对该研究主题的 3 条合规 AI 融合步骤),
  "likelyReviewerQuestions": string[] (3 个犀利的 Q1 审稿人提问)
}
严禁虚构作者姓名、发表年份或 DOI。`
      );

      const llm = await callUserLlm({
        override: aiOverride,
        systemInstruction: sysPrompt,
        userPrompt: JSON.stringify(
          {
            method: isVi ? method.nameVi : method.nameEn,
            userTopic,
            userDataNote,
            benchmarks: isVi ? enr.benchmarksVi : enr.benchmarksEn,
          },
          null,
          2
        ),
        jsonMode: true,
        temperature: 0.3,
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
        const parsed = JSON.parse(extractJsonText(llm.text)) as Record<string, unknown>;
        return NextResponse.json({
          success: true,
          result: {
            fitScore: Math.max(40, Math.min(98, Number(parsed.fitScore) || 82)),
            fitVerdict: String(parsed.fitVerdict || ""),
            tailoredDesignSteps: Array.isArray(parsed.tailoredDesignSteps)
              ? parsed.tailoredDesignSteps.slice(0, 5).map(String)
              : [],
            aiIntegrationSteps: Array.isArray(parsed.aiIntegrationSteps)
              ? parsed.aiIntegrationSteps.slice(0, 4).map(String)
              : [],
            starterCodeOrPrompt: filledPrompt,
            likelyReviewerQuestions: Array.isArray(parsed.likelyReviewerQuestions)
              ? parsed.likelyReviewerQuestions.slice(0, 4).map(String)
              : [],
            engine: "byok",
            providerUsed: llm.provider,
            modelUsed: llm.model,
          },
        }, { headers: { "Cache-Control": "no-store" } });
      } catch {
        return NextResponse.json(
          {
            success: false,
            code: "UPSTREAM_ERROR",
            error: pickLang(
              language,
              "Mô hình AI không trả về JSON hợp lệ. Vui lòng thử lại hoặc đổi model.",
              "The AI model did not return valid JSON. Please retry or switch models.",
              "AI 模型未返回合法 JSON，请重试或切换其他模型。"
            ),
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      { success: false, error: "Unsupported mode." },
      { status: 400 }
    );
  } catch (err) {
    console.error("[research-methods/advisor] Error:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process methodology advisor request." },
      { status: 500 }
    );
  }
}
