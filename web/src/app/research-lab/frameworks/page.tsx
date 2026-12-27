import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/frameworks", {
    vi: {
      title: "01. Frameworks Lab (PCC, PICO, CIMO, SPIDER, TCCM & FINER) | Research Lab",
      description:
        "Xây dựng câu hỏi nghiên cứu đa ngành theo 5 khung chuẩn quốc tế (PCC, PICO, CIMO, SPIDER, TCCM), tách từ khóa tự động và thẩm định theo tiêu chí FINER.",
    },
    en: {
      title: "01. Frameworks Lab (PCC, PICO, CIMO, SPIDER, TCCM & FINER) | Research Lab",
      description:
        "Formulate multidisciplinary research questions with PCC, PICO, CIMO, SPIDER, and TCCM frameworks, bilingual auto-extraction, and FINER quality auditing.",
    },
    zh: {
      title: "01. 研究框架实训（PCC/PICO/CIMO/SPIDER/TCCM 与 FINER） | 科研实训实验室",
      description:
        "基于 PCC、PICO、CIMO、SPIDER 与 TCCM 五大国际框架构建多学科研究问题，结合自动提取与 FINER 质量评估。",
    },
  });
}

export default function ResearchLabFrameworksPage() {
  return <MarketingLabApp initialLab="pcc" />;
}
