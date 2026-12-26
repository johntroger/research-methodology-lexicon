import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "Kiểm tra Nhanh & Cẩm nang AI | AI trong Nghiên cứu Khoa học",
  description:
    "Công cụ soi sáo ngữ AI, kiểm tra trích dẫn & DOI trực tiếp trên trình duyệt cùng 4 cẩm nang chuyên sâu có trích dẫn APA 7th chuẩn mực.",
  alternates: { canonical: "/ai-nghien-cuu/cam-nang" },
  openGraph: {
    title: "Kiểm tra Nhanh & Cẩm nang AI | Research Methodology Ecosystem",
    description:
      "Soi AI Cliché, kiểm chứng DOI và đọc cẩm nang kiểm chứng trích dẫn, định tính Gioia, AI Detector và IRB.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/cam-nang",
  },
};

export default function AiCamNangPage() {
  return <AiResearchHub initialTab="guides" />;
}
