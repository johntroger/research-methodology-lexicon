import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "Gợi ý Công cụ AI Học thuật | AI trong Nghiên cứu Khoa học",
  description:
    "Chọn nhu cầu, ngân sách và bảo mật để nhận bộ 3 công cụ AI tối ưu kèm danh mục 16 công cụ đã rà soát độ tin cậy trích dẫn DOI.",
  alternates: { canonical: "/ai-nghien-cuu/cong-cu" },
  openGraph: {
    title: "Gợi ý Công cụ AI Học thuật | Research Methodology Ecosystem",
    description:
      "Bộ gợi ý combo công cụ AI tự động và danh mục Elicit, Consensus, Scite, Zotero, ASReview, NotebookLM, Writefull.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/cong-cu",
  },
};

export default function AiCongCuPage() {
  return <AiResearchHub initialTab="tools" />;
}
