import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";

export const metadata: Metadata = {
  title: "Research Methods Atlas (26 Methods: Traditional vs. AI-Augmented)",
  description:
    "Explore 26 core scientific research methods across 6 paradigms—comparing traditional workflows with AI-augmented approaches, tools, and Q1 pitfalls.",
  alternates: { canonical: "/research-methods" },
  openGraph: {
    title: "Research Methods Atlas | Research Methodology Ecosystem",
    description:
      "Interactive method selector, side-by-side comparator, and 26 dedicated method profiles showing how AI transforms research.",
    url: "https://vnresearch-dictionary.vercel.app/research-methods",
  },
};

export default function ResearchMethodsAliasPage() {
  return <ResearchMethodsHub />;
}
