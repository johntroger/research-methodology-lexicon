import type { NextRequest } from "next/server";

export type AiEngineMode = "algorithm" | "byok";
export type AiProviderId =
  | "gemini"
  | "openai"
  | "anthropic"
  | "openai-compatible";

export const AI_HEADER_MODE = "x-ai-engine-mode";
export const AI_HEADER_PROVIDER = "x-user-ai-provider";
export const AI_HEADER_KEY = "x-user-ai-key";
export const AI_HEADER_MODEL = "x-user-ai-model";
export const AI_HEADER_BASE_URL = "x-user-ai-base-url";

export interface UserAiOverride {
  mode: AiEngineMode;
  provider: AiProviderId;
  apiKey: string;
  model: string;
  customBaseUrl: string;
}

export type LlmCallResult =
  | {
      ok: true;
      text: string;
      provider: AiProviderId;
      model: string;
    }
  | {
      ok: false;
      error: string;
      code:
        | "MISSING_KEY"
        | "INVALID_URL"
        | "AUTH_ERROR"
        | "RATE_LIMIT"
        | "MODEL_NOT_FOUND"
        | "UPSTREAM_ERROR"
        | "TIMEOUT";
    };

export const DEFAULT_MODELS: Record<AiProviderId, string> = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
  anthropic: "claude-3-5-haiku-latest",
  "openai-compatible": "deepseek-chat",
};

const VALID_PROVIDERS = new Set<AiProviderId>([
  "gemini",
  "openai",
  "anthropic",
  "openai-compatible",
]);

export function parseUserAiHeaders(req: NextRequest): UserAiOverride {
  const rawMode = (req.headers.get(AI_HEADER_MODE) || "").trim().toLowerCase();
  const mode: AiEngineMode = rawMode === "byok" ? "byok" : "algorithm";

  const rawProvider = (req.headers.get(AI_HEADER_PROVIDER) || "")
    .trim()
    .toLowerCase() as AiProviderId;
  const provider: AiProviderId = VALID_PROVIDERS.has(rawProvider)
    ? rawProvider
    : "gemini";

  const apiKey = (req.headers.get(AI_HEADER_KEY) || "").trim().slice(0, 512);
  const model =
    (req.headers.get(AI_HEADER_MODEL) || "").trim().slice(0, 128) ||
    DEFAULT_MODELS[provider];
  const customBaseUrl = (req.headers.get(AI_HEADER_BASE_URL) || "")
    .trim()
    .slice(0, 300);

  return { mode, provider, apiKey, model, customBaseUrl };
}

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h.endsWith(".localhost")
  ) {
    return true;
  }
  // Block private IPv4 ranges and link-local / cloud metadata IPs
  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 127 || a === 10 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 192 && b === 168) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
  }
  return false;
}

export function validateCustomBaseUrl(
  rawUrl: string
): { ok: true; url: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) {
    return { ok: false, error: "Base URL is required for custom endpoint." };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") {
      return { ok: false, error: "Custom Base URL must use https://." };
    }
    if (parsed.username || parsed.password) {
      return { ok: false, error: "Credentials in URL are not allowed." };
    }
    if (isBlockedHost(parsed.hostname)) {
      return { ok: false, error: "Private or local hostnames are not allowed." };
    }
    return { ok: true, url: parsed.toString().replace(/\/+$/, "") };
  } catch {
    return { ok: false, error: "Invalid Base URL format." };
  }
}

export function extractJsonText(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return candidate.slice(firstBrace, lastBrace + 1);
  }
  return candidate;
}

function mapHttpError(
  status: number,
  providerLabel: string,
  detail?: string
): LlmCallResult {
  const shortDetail = detail ? ` (${detail.slice(0, 140)})` : "";
  if (status === 401 || status === 403) {
    return {
      ok: false,
      code: "AUTH_ERROR",
      error: `${providerLabel} rejected the API key (HTTP ${status}). Please check your key and permissions.${shortDetail}`,
    };
  }
  if (status === 429) {
    return {
      ok: false,
      code: "RATE_LIMIT",
      error: `${providerLabel} rate limit or quota exceeded (HTTP 429). Please check your billing/quota.${shortDetail}`,
    };
  }
  if (status === 404) {
    return {
      ok: false,
      code: "MODEL_NOT_FOUND",
      error: `${providerLabel} model or endpoint not found (HTTP 404). Please verify the model name.${shortDetail}`,
    };
  }
  return {
    ok: false,
    code: "UPSTREAM_ERROR",
    error: `${providerLabel} returned HTTP ${status}.${shortDetail}`,
  };
}

async function readErrorMessage(res: Response): Promise<string> {
  try {
    const data = await res.json();
    const msg =
      data?.error?.message ||
      data?.message ||
      (typeof data?.error === "string" ? data.error : "");
    return typeof msg === "string" ? msg.trim() : "";
  } catch {
    return "";
  }
}

export async function callUserLlm(params: {
  override: UserAiOverride;
  systemInstruction: string;
  userPrompt: string;
  jsonMode?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
  timeoutMs?: number;
}): Promise<LlmCallResult> {
  const {
    override,
    systemInstruction,
    userPrompt,
    jsonMode = false,
    temperature = 0.35,
    maxOutputTokens = 2048,
    timeoutMs = 25000,
  } = params;

  if (!override.apiKey || override.apiKey.length < 8) {
    return {
      ok: false,
      code: "MISSING_KEY",
      error: "API key is missing. Please add your API key in AI Settings.",
    };
  }

  const provider = override.provider;
  const model = override.model || DEFAULT_MODELS[provider];

  try {
    if (provider === "gemini") {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": override.apiKey,
        },
        signal: AbortSignal.timeout(timeoutMs),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature,
            maxOutputTokens,
            ...(jsonMode ? { responseMimeType: "application/json" } : {}),
          },
        }),
      });
      if (!res.ok) {
        return mapHttpError(res.status, "Google Gemini", await readErrorMessage(res));
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof text !== "string" || !text.trim()) {
        return {
          ok: false,
          code: "UPSTREAM_ERROR",
          error: "Google Gemini returned an empty response.",
        };
      }
      return { ok: true, text: text.trim(), provider, model };
    }

    if (provider === "anthropic") {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": override.apiKey,
          "anthropic-version": "2023-06-01",
        },
        signal: AbortSignal.timeout(timeoutMs),
        body: JSON.stringify({
          model,
          max_tokens: maxOutputTokens,
          temperature,
          system: systemInstruction,
          messages: [{ role: "user", content: userPrompt }],
        }),
      });
      if (!res.ok) {
        return mapHttpError(
          res.status,
          "Anthropic Claude",
          await readErrorMessage(res)
        );
      }
      const data = await res.json();
      const blocks = Array.isArray(data?.content) ? data.content : [];
      const text = blocks
        .filter((b: { type?: string; text?: string }) => b?.type === "text" && typeof b.text === "string")
        .map((b: { text: string }) => b.text)
        .join("\n")
        .trim();
      if (!text) {
        return {
          ok: false,
          code: "UPSTREAM_ERROR",
          error: "Anthropic Claude returned an empty response.",
        };
      }
      return { ok: true, text, provider, model };
    }

    // OpenAI or OpenAI-compatible
    let baseUrl = "https://api.openai.com/v1";
    let providerLabel = "OpenAI";

    if (provider === "openai-compatible") {
      const checked = validateCustomBaseUrl(override.customBaseUrl);
      if (!checked.ok) {
        return { ok: false, code: "INVALID_URL", error: checked.error };
      }
      baseUrl = checked.url;
      providerLabel = "Custom AI Endpoint";
    }

    const endpoint = baseUrl.endsWith("/chat/completions")
      ? baseUrl
      : `${baseUrl}/chat/completions`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${override.apiKey}`,
      },
      signal: AbortSignal.timeout(timeoutMs),
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: maxOutputTokens,
        ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      return mapHttpError(res.status, providerLabel, await readErrorMessage(res));
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) {
      return {
        ok: false,
        code: "UPSTREAM_ERROR",
        error: `${providerLabel} returned an empty response.`,
      };
    }

    return { ok: true, text: text.trim(), provider, model };
  } catch (err: unknown) {
    const isAbort =
      err instanceof Error &&
      (err.name === "TimeoutError" || err.name === "AbortError");
    return {
      ok: false,
      code: isAbort ? "TIMEOUT" : "UPSTREAM_ERROR",
      error: isAbort
        ? "AI request timed out. Please try again or choose a faster model."
        : "Unable to connect to the AI provider.",
    };
  }
}

export function getProviderDisplayName(provider?: AiProviderId | string): string {
  switch (provider) {
    case "gemini":
      return "Gemini AI";
    case "openai":
      return "OpenAI";
    case "anthropic":
      return "Claude AI";
    case "openai-compatible":
      return "Custom AI";
    default:
      return "AI";
  }
}
