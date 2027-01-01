import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/marketing-lab", {
    vi: {
      title: "Thực hành Nghiên cứu Marketing (PCC Lab & Boolean Lab) | VNResearch Dictionary",
      description:
        "Không gian thực hành song ngữ Việt–Anh giúp xây dựng câu hỏi nghiên cứu Marketing theo khung JBI PCC, SPAR-4-SLR và ghép chuỗi tìm kiếm Boolean chuẩn Scopus (TITLE-ABS-KEY) & Web of Science (TS).",
    },
    en: {
      title: "Marketing Research Lab (JBI PCC, Boolean & PRISMA-S) | Research Methodology Ecosystem",
      description:
        "Interactive workbench to formulate JBI PCC / SPAR-4-SLR research questions, build Scopus (TITLE-ABS-KEY) and Web of Science (TS) Boolean queries, and log PRISMA-S screening.",
    },
    zh: {
      title: "市场营销研究实验室（JBI PCC、Boolean 检索与 PRISMA-S） | 科研方法生态系统",
      description:
        "交互式文献综述实训平台：基于 JBI PCC 与 SPAR-4-SLR 构建研究问题，生成 Scopus/WoS 布尔检索式并记录 PRISMA-S 筛选日志。",
    },
  });
}

export default function MarketingLabPage() {
  return <MarketingLabApp />;
}
