import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/api-security";
import {
  callUserLlm,
  getProviderDisplayName,
  parseUserAiHeaders,
} from "@/lib/ai-provider-client";

export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, {
    namespace: "api-ai-test-key",
    limit: 10,
    windowMs: 60_000,
  });
  if (limited) return limited;

  const override = parseUserAiHeaders(req);
  if (!override.apiKey || override.apiKey.length < 8) {
    return NextResponse.json(
      {
        success: false,
        code: "MISSING_KEY",
        error: "Please enter a valid API key before testing.",
      },
      { status: 400 }
    );
  }

  const startedAt = Date.now();
  const llm = await callUserLlm({
    override: { ...override, mode: "byok" },
    systemInstruction: "Reply with the single word OK.",
    userPrompt: "Connection check. Reply with OK.",
    jsonMode: false,
    temperature: 0,
    maxOutputTokens: 16,
    timeoutMs: 12000,
  });

  if (!llm.ok) {
    return NextResponse.json(
      {
        success: false,
        code: llm.code,
        error: llm.error,
      },
      { status: llm.code === "AUTH_ERROR" ? 401 : llm.code === "RATE_LIMIT" ? 429 : 400 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      provider: llm.provider,
      providerLabel: getProviderDisplayName(llm.provider),
      model: llm.model,
      latencyMs: Date.now() - startedAt,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
