import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu/prompt", {
    vi: {
      title: "Xưởng Prompt Học thuật Chuẩn Q1 | AI trong Nghiên cứu Khoa học",
      description:
        "10 mẫu prompt chống bịa nguồn cho PCC/PICO, Boolean Scopus/WoS, Synthesis Matrix, Gioia, code R/Python/Stata và phản biện giả lập Reviewer 2.",
    },
    en: {
      title: "Q1 Academic Prompt Studio | AI in Scientific Research",
      description:
        "10 anti-hallucination prompt templates for PCC/PICO, Scopus/WoS Boolean queries, Synthesis Matrix, Gioia coding, R/Python/Stata scripts, and Reviewer 2 simulation.",
    },
    zh: {
      title: "Q1 学术提示词工坊 | AI 科研应用中心",
      description:
        "10 套防编造文献的学术提示词模板，覆盖 PCC/PICO、Scopus/WoS 布尔检索、文献综合矩阵、Gioia 编码与 R/Python/Stata 代码辅助。",
    },
  });
}

export default function AiPromptPage() {
  return <AiResearchHub initialTab="prompts" />;
}
