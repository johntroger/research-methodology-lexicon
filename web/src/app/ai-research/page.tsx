import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "AI in Scientific Research Hub | Tools, Prompts & Disclosure",
  description:
    "Bilingual academic hub for responsible AI in scientific research: 6-stage traffic-light workflow, 16 audited AI tools, 10 Q1 prompt templates, publisher AI policy matrix, and APA 7th disclosure generator.",
  alternates: {
    canonical: "/ai-research",
  },
  openGraph: {
    title: "AI in Scientific Research Hub | Research Methodology Ecosystem",
    description:
      "Responsible AI workflow map, curated academic tools, anti-hallucination prompt library, and publisher disclosure builder.",
    url: "https://vnresearch-dictionary.vercel.app/ai-research",
  },
};

export default function AiResearchAliasPage() {
  return <AiResearchHub />;
}
