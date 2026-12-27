import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu/khai-bao", {
    vi: {
      title: "Tuân thủ & Trình tạo Khai báo AI | AI trong Nghiên cứu Khoa học",
      description:
        "Chẩn đoán rủi ro tuân thủ chính sách AI, tạo tuyên bố AI Disclosure song ngữ Anh–Việt (Elsevier, Springer, Wiley, APA 7th) và ma trận 8 NXB.",
    },
    en: {
      title: "AI Compliance & Disclosure Builder | AI in Scientific Research",
      description:
        "Diagnose publisher AI policy risks and generate Q1-ready AI Disclosure statements for Elsevier, Springer Nature, Wiley, Taylor & Francis, and APA 7th.",
    },
    zh: {
      title: "AI 学术合规诊断与声明生成器 | AI 科研应用中心",
      description:
        "诊断期刊 AI 政策合规风险，一键生成符合 Elsevier、Springer、Wiley 与 APA 7th 规范的 AI 使用声明。",
    },
  });
}

export default function AiKhaiBaoPage() {
  return <AiResearchHub initialTab="disclosure" />;
}
