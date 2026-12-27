import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu/cong-cu", {
    vi: {
      title: "Gợi ý Công cụ AI Học thuật | AI trong Nghiên cứu Khoa học",
      description:
        "Chọn nhu cầu, ngân sách và bảo mật để nhận bộ 3 công cụ AI tối ưu kèm danh mục 16 công cụ đã rà soát độ tin cậy trích dẫn DOI.",
    },
    en: {
      title: "Academic AI Tool Finder | AI in Scientific Research",
      description:
        "Match your research stage, budget, and privacy constraints against 16 vetted academic AI tools (Elicit, Consensus, Scite, Zotero, ASReview, NotebookLM, Writefull).",
    },
    zh: {
      title: "学术 AI 工具优选目录 | AI 科研应用中心",
      description:
        "按研究阶段、预算与隐私需求匹配 16 款经过 DOI 可靠性评估的学术 AI 工具（Elicit、Consensus、Scite、Zotero、ASReview 等）。",
    },
  });
}

export default function AiCongCuPage() {
  return <AiResearchHub initialTab="tools" />;
}
