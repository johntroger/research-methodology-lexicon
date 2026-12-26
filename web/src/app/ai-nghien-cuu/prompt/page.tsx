import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "Xưởng Prompt Học thuật Chuẩn Q1 | AI trong Nghiên cứu Khoa học",
  description:
    "10 mẫu prompt chống bịa nguồn cho PCC/PICO, Boolean Scopus/WoS, Synthesis Matrix, Gioia, code R/Python/Stata và phản biện giả lập Reviewer 2.",
  alternates: { canonical: "/ai-nghien-cuu/prompt" },
  openGraph: {
    title: "Xưởng Prompt Học thuật Chuẩn Q1 | Research Methodology Ecosystem",
    description:
      "Tự động điền bối cảnh nghiên cứu, tùy chỉnh tham số và chạy thử prompt học thuật trực tiếp.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/prompt",
  },
};

export default function AiPromptPage() {
  return <AiResearchHub initialTab="prompts" />;
}
