import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";
import { CAUSAL_AI_STUDIOS } from "./causal-ai-studios";
import { QUALITATIVE_AI_STUDIOS } from "./qualitative-ai-studios";
import { MIXED_CONSENSUS_AI_STUDIOS } from "./mixed-consensus-ai-studios";
import { SYNTHESIS_AI_STUDIOS } from "./synthesis-ai-studios";
import { COMPUTATIONAL_AI_STUDIOS } from "./computational-ai-studios";
import { FRONTIER_AI_STUDIOS } from "./frontier-ai-studios";

export const METHOD_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  ...CAUSAL_AI_STUDIOS,
  ...QUALITATIVE_AI_STUDIOS,
  ...MIXED_CONSENSUS_AI_STUDIOS,
  ...SYNTHESIS_AI_STUDIOS,
  ...COMPUTATIONAL_AI_STUDIOS,
  ...FRONTIER_AI_STUDIOS,
};

export function getMethodAiStudio(slug: string): MethodAiStudioConfig | null {
  return METHOD_AI_STUDIOS[slug] ?? null;
}
