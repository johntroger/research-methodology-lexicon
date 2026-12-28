import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";
import { CAUSAL_AI_STUDIOS } from "./causal-ai-studios";

export const METHOD_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  ...CAUSAL_AI_STUDIOS,
};

export function getMethodAiStudio(slug: string): MethodAiStudioConfig | null {
  return METHOD_AI_STUDIOS[slug] ?? null;
}
