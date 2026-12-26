import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title:
    "AI trong Nghiên cứu Khoa học | Công cụ, Prompt & Khai báo chuẩn Q1",
  description:
    "Trung tâm học thuật song ngữ về ứng dụng AI có trách nhiệm trong nghiên cứu khoa học: Bản đồ 6 giai đoạn, 16 công cụ AI thẩm định, 10 mẫu prompt chống bịa nguồn, Trình tạo Khai báo AI (Elsevier, Springer, Wiley, APA) và cẩm nang chuyên sâu.",
  alternates: {
    canonical: "/ai-nghien-cuu",
  },
  openGraph: {
    title: "AI trong Nghiên cứu Khoa học | Research Methodology Ecosystem",
    description:
      "Bản đồ AI theo vòng đời nghiên cứu, danh mục công cụ học thuật, thư viện prompt chuẩn Q1 và trình tạo AI Disclosure song ngữ Anh–Việt.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu",
  },
};

export default function AiNghienCuuPage() {
  return <AiResearchHub />;
}
