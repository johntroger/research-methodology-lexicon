import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/marketing-lab/pcc", {
    vi: {
      title: "01. PCC Lab · Tách PCC tự động & Câu hỏi Nghiên cứu | Thực hành Marketing",
      description:
        "Xây dựng câu hỏi nghiên cứu Marketing chuẩn JBI PCC và SPAR-4-SLR, tách tự động Population–Concept–Context và sinh bộ từ khóa tìm kiếm học thuật.",
    },
    en: {
      title: "01. PCC Lab · Auto-Extractor & Research Question Builder | Marketing Lab",
      description:
        "Formulate JBI PCC and SPAR-4-SLR marketing research questions with automatic Population–Concept–Context extraction and academic keyword expansion.",
    },
    zh: {
      title: "01. PCC 实训 · 自动提取与研究问题构建 | 营销研究实验室",
      description:
        "基于 JBI PCC 与 SPAR-4-SLR 框架自动拆解研究人群、核心概念与情境，生成高质量学术检索关键词。",
    },
  });
}

export default function MarketingLabPccPage() {
  return <MarketingLabApp initialLab="pcc" />;
}
