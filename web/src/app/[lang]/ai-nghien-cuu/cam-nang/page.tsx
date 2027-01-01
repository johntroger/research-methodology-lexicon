import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu/cam-nang", {
    vi: {
      title: "Kiểm tra Nhanh & Cẩm nang AI | AI trong Nghiên cứu Khoa học",
      description:
        "Công cụ soi sáo ngữ AI, kiểm tra trích dẫn & DOI trực tiếp trên trình duyệt cùng 4 cẩm nang chuyên sâu có trích dẫn APA 7th chuẩn mực.",
    },
    en: {
      title: "Quick Audit & Responsible AI Guides | AI in Scientific Research",
      description:
        "Browser-based AI cliche detector, citation & DOI verifier, and 4 peer-reviewed academic AI handbooks with APA 7th references.",
    },
    zh: {
      title: "AI 文本快检与深度手册 | AI 科研应用中心",
      description:
        "浏览器端 AI 套话检测、DOI 引文核验工具，以及 4 份附带 APA 7th 文献引用的负责任 AI 科研深度手册。",
    },
  });
}

export default function AiCamNangPage() {
  return <AiResearchHub initialTab="guides" />;
}
