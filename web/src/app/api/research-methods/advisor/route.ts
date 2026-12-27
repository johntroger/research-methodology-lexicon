import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";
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

interface RecommendBody {
  mode: "recommend";
  topicText: string;
  goal: MethodGoalTag;
  dataType: MethodDataTag;
  aiPref: AiPreference;
  language: "vi" | "en";
}

interface ApplyMethodBody {
  mode: "apply_method";
  methodSlug: string;
  userTopic: string;
  userDataNote?: string;
  language: "vi" | "en";
}

type AdvisorBody = RecommendBody | ApplyMethodBody;

function clamp(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, max);
}

async function callGeminiJson(
  systemInstruction: string,
  userPrompt: string
): Promise<{ parsed: Record<string, unknown>; model: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const requested = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const models = [
    requested,
    "gemini-2.5-flash",
    "gemini-2.0-flash",
  ].filter((m, i, a) => Boolean(m) && a.indexOf(m) === i);

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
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
              temperature: 0.3,
              maxOutputTokens: 2048,
              responseMimeType: "application/json",
            },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === "string" && text.trim()) {
          return { parsed: JSON.parse(text), model };
        }
      }
      if (res.status !== 404) break;
    } catch {
      continue;
    }
  }
  return null;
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
    const language: "vi" | "en" = body.language === "en" ? "en" : "vi";
    const isEn = language === "en";

    if (body.mode === "recommend") {
      const topicText = clamp(body.topicText, 800);
      if (!topicText) {
        return NextResponse.json(
          {
            success: false,
            error: isEn
              ? "Please enter your topic or data description."
              : "Vui lòng nhập mô tả đề tài hoặc dữ liệu bạn đang có.",
          },
          { status: 400 }
        );
      }

      const goal: MethodGoalTag = body.goal || "test-model";
      const dataType: MethodDataTag = body.dataType || "survey";
      const aiPref: AiPreference = body.aiPref || "balanced";

      const top = scoreMethodsFromText(topicText, goal, dataType, aiPref);

      // Try Gemini first
      const sysPrompt = isEn
        ? `You are a Q1 research methodology advisor. Based on the user's topic and our top 3 candidate methods, return STRICT JSON:
{
  "summary": string,
  "items": [{ "slug": string, "whyFit": string, "aiRoleForTopic": string, "keyRisk": string }],
  "designSuggestions": string[] (3 concrete suggestions on sample/variables/identification)
}
NEVER fabricate author names, years, or DOIs.`
        : `Bạn là Cố vấn Phương pháp Nghiên cứu chuẩn Q1. Dựa trên đề tài người dùng và 3 phương pháp ứng viên, CHỈ trả về JSON hợp lệ:
{
  "summary": string,
  "items": [{ "slug": string, "whyFit": string, "aiRoleForTopic": string, "keyRisk": string }],
  "designSuggestions": string[] (3 gợi ý cụ thể về cỡ mẫu / biến đo / chiến lược định danh)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay DOI.`;

      const gem = await callGeminiJson(
        sysPrompt,
        JSON.stringify(
          {
            topicText,
            goal,
            dataType,
            aiPref,
            candidates: top.map((m) => ({
              slug: m.slug,
              name: isEn ? m.nameEn : m.nameVi,
              summary: isEn ? m.summaryEn : m.summaryVi,
              aiBreakthrough: isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi,
            })),
          },
          null,
          2
        )
      );

      if (gem && Array.isArray(gem.parsed.items)) {
        return NextResponse.json({
          success: true,
          result: {
            summary: String(gem.parsed.summary || ""),
            recommended: top.map((m) => {
              const found = (gem.parsed.items as Record<string, unknown>[]).find(
                (it) => it.slug === m.slug
              );
              return {
                slug: m.slug,
                name: isEn ? m.nameEn : m.nameVi,
                matchScore: m.matchScore,
                whyFit: String(
                  found?.whyFit || (isEn ? m.whenToUseEn : m.whenToUseVi)
                ),
                aiRoleForTopic: String(
                  found?.aiRoleForTopic ||
                    (isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi)
                ),
                keyRisk: String(
                  found?.keyRisk || (isEn ? m.q1PitfallsEn[0] : m.q1PitfallsVi[0])
                ),
              };
            }),
            designSuggestions: Array.isArray(gem.parsed.designSuggestions)
              ? gem.parsed.designSuggestions.slice(0, 4).map(String)
              : [],
            engine: "gemini",
            modelUsed: gem.model,
          },
        });
      }

      // Smart rule-engine fallback grounded in enriched data
      return NextResponse.json({
        success: true,
        result: {
          summary: isEn
            ? `Based on your description ("${topicText.slice(0, 100)}"), here are the 3 best-matched methods and how AI elevates each design. (Generated via local Methodology Rule Engine.)`
            : `Dựa trên mô tả đề tài ("${topicText.slice(0, 100)}"), dưới đây là 3 phương pháp phù hợp nhất cùng cách tích hợp AI an toàn chuẩn Q1. (Sinh từ Bộ máy Quy tắc Học thuật nội bộ.)`,
          recommended: top.map((m) => {
            const enr = getMethodEnrichment(m.slug);
            return {
              slug: m.slug,
              name: isEn ? m.nameEn : m.nameVi,
              matchScore: m.matchScore,
              whyFit: isEn ? m.whenToUseEn : m.whenToUseVi,
              aiRoleForTopic: isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi,
              keyRisk: isEn ? enr.benchmarksEn[0] : enr.benchmarksVi[0],
            };
          }),
          designSuggestions: top.map((m) => {
            const enr = getMethodEnrichment(m.slug);
            return `${isEn ? m.shortName : m.nameVi}: ${
              isEn ? enr.sampleAndDataEn : enr.sampleAndDataVi
            }`;
          }),
          engine: "rule-engine",
        },
      });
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
            error: isEn
              ? "Please enter your topic or research question."
              : "Vui lòng nhập tên đề tài hoặc câu hỏi nghiên cứu.",
          },
          { status: 400 }
        );
      }

      const enr = getMethodEnrichment(method.slug);
      const filledPrompt = (
        isEn ? enr.aiPromptTemplateEn : enr.aiPromptTemplateVi
      ).replace("[ĐỀ TÀI]", userTopic);

      const sysPrompt = isEn
        ? `You are a Q1 peer reviewer specializing in ${method.nameEn}. Return STRICT JSON:
{
  "fitScore": number (40-98),
  "fitVerdict": string,
  "tailoredDesignSteps": string[] (4 concrete steps tailored to the user's topic),
  "aiIntegrationSteps": string[] (3 safe AI steps matching the topic),
  "likelyReviewerQuestions": string[] (3 tough Q1 reviewer questions)
}
NEVER invent author names, years, or DOIs.`
        : `Bạn là phản biện tạp chí Q1 chuyên sâu về phương pháp ${method.nameVi}. CHỈ trả về JSON hợp lệ:
{
  "fitScore": number (40-98),
  "fitVerdict": string,
  "tailoredDesignSteps": string[] (4 bước thiết kế áp dụng riêng cho đề tài),
  "aiIntegrationSteps": string[] (3 bước tích hợp AI an toàn cho đề tài),
  "likelyReviewerQuestions": string[] (3 câu hỏi phản biện Q1 khắt khe)
}
TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản hay DOI.`;

      const gem = await callGeminiJson(
        sysPrompt,
        JSON.stringify(
          {
            method: isEn ? method.nameEn : method.nameVi,
            userTopic,
            userDataNote,
            benchmarks: isEn ? enr.benchmarksEn : enr.benchmarksVi,
          },
          null,
          2
        )
      );

      if (gem && Array.isArray(gem.parsed.tailoredDesignSteps)) {
        return NextResponse.json({
          success: true,
          result: {
            fitScore: Math.max(40, Math.min(98, Number(gem.parsed.fitScore) || 82)),
            fitVerdict: String(gem.parsed.fitVerdict || ""),
            tailoredDesignSteps: gem.parsed.tailoredDesignSteps
              .slice(0, 5)
              .map(String),
            aiIntegrationSteps: Array.isArray(gem.parsed.aiIntegrationSteps)
              ? gem.parsed.aiIntegrationSteps.slice(0, 4).map(String)
              : [],
            starterCodeOrPrompt: filledPrompt,
            likelyReviewerQuestions: Array.isArray(
              gem.parsed.likelyReviewerQuestions
            )
              ? gem.parsed.likelyReviewerQuestions.slice(0, 4).map(String)
              : [],
            engine: "gemini",
            modelUsed: gem.model,
          },
        });
      }

      // Smart Rule-Engine fallback
      const dataNoteStr = userDataNote
        ? isEn
          ? ` (your planned data: ${userDataNote})`
          : ` (dữ liệu dự kiến của bạn: ${userDataNote})`
        : "";

      return NextResponse.json({
        success: true,
        result: {
          fitScore: 84,
          fitVerdict: isEn
            ? `${method.nameEn} is a strong candidate for "${userTopic.slice(0, 120)}"${dataNoteStr}, provided you meet its core sample and identification benchmarks.`
            : `${method.nameVi} là lựa chọn rất phù hợp cho đề tài "${userTopic.slice(0, 120)}"${dataNoteStr}, miễn là bạn đáp ứng đủ các ngưỡng kiểm định chuẩn Q1 dưới đây.`,
          tailoredDesignSteps: isEn
            ? [
                `Clarify your focal variables/phenomenon for "${userTopic.slice(0, 90)}" and map them to verified primary literature.`,
                `Prepare data meeting the benchmark: ${enr.sampleAndDataEn}`,
                `Execute core estimation/analysis using ${method.traditionalTools.slice(0, 2).join(" or ")} with strict reporting: ${enr.benchmarksEn[0]}`,
                `Document robustness checks and limitations explicitly against: ${enr.benchmarksEn[enr.benchmarksEn.length - 1]}`,
              ]
            : [
                `Xác định rõ khái niệm/biến trọng tâm cho "${userTopic.slice(0, 90)}" và đối chiếu với tài liệu gốc có DOI.`,
                `Chuẩn bị dữ liệu đạt chuẩn: ${enr.sampleAndDataVi}`,
                `Chạy phân tích chính bằng ${method.traditionalTools.slice(0, 2).join(" hoặc ")} và bám ngưỡng: ${enr.benchmarksVi[0]}`,
                `Kiểm định độ bền và hoàn thiện báo cáo theo: ${enr.benchmarksVi[enr.benchmarksVi.length - 1]}`,
              ],
          aiIntegrationSteps: isEn
            ? [
                ...method.workflowComparison.map(
                  (w) => `${w.phaseEn}: ${w.aiAugmentedEn}`
                ),
                `Document AI tool name, version, and purpose in your AI Disclosure statement.`,
              ]
            : [
                ...method.workflowComparison.map(
                  (w) => `${w.phaseVi}: ${w.aiAugmentedVi}`
                ),
                `Ghi rõ tên công cụ AI, phiên bản và mục đích sử dụng trong mục AI Disclosure.`,
              ],
          starterCodeOrPrompt: filledPrompt,
          likelyReviewerQuestions: isEn
            ? [
                `Why is ${method.shortName} superior to alternative designs for "${userTopic.slice(0, 70)}"?`,
                ...method.q1PitfallsEn.slice(0, 2).map((p) => `How did you rule out this risk: ${p}`),
              ]
            : [
                `Vì sao ${method.shortName} phù hợp hơn các phương pháp thay thế cho đề tài "${userTopic.slice(0, 70)}"?`,
                ...method.q1PitfallsVi.slice(0, 2).map((p) => `Bạn xử lý rủi ro sau như thế nào: ${p}`),
              ],
          engine: "rule-engine",
        },
      });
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
