import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "Tuân thủ & Trình tạo Khai báo AI | AI trong Nghiên cứu Khoa học",
  description:
    "Chẩn đoán rủi ro tuân thủ chính sách AI, tạo tuyên bố AI Disclosure song ngữ Anh–Việt (Elsevier, Springer, Wiley, APA 7th) và ma trận 8 NXB.",
  alternates: { canonical: "/ai-nghien-cuu/khai-bao" },
  openGraph: {
    title: "Tuân thủ & Trình tạo Khai báo AI | Research Methodology Ecosystem",
    description:
      "Công cụ kiểm tra tuân thủ chính sách xuất bản và tạo AI Disclosure chuẩn Q1 / Luận văn ĐH Việt Nam.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/khai-bao",
  },
};

export default function AiKhaiBaoPage() {
  return <AiResearchHub initialTab="disclosure" />;
}
