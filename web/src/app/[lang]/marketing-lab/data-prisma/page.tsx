import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/marketing-lab/data-prisma", {
    vi: {
      title: "03. Database Lab · Khử trùng Scopus/WoS, VOSviewer & PRISMA 2020 | Thực hành Marketing",
      description:
        "Gộp và khử trùng dữ liệu CSV từ Scopus và Web of Science cục bộ trên trình duyệt, xuất từ điển đồng nghĩa VOSviewer Thesaurus và sơ đồ PRISMA 2020.",
    },
    en: {
      title: "03. Database Lab · Scopus/WoS Deduplication, VOSviewer & PRISMA 2020 | Marketing Lab",
      description:
        "Deduplicate Scopus and Web of Science CSV exports locally in your browser, generate VOSviewer thesaurus files, and compute PRISMA 2020 flow counts.",
    },
    zh: {
      title: "03. 数据库与 PRISMA · Scopus/WoS 去重与 VOSviewer 词表 | 营销研究实验室",
      description:
        "在浏览器本地合并并去重 Scopus 与 Web of Science 文献数据，自动生成 VOSviewer 同义词表与 PRISMA 2020 流程统计。",
    },
  });
}

export default function MarketingLabDataPrismaPage() {
  return <MarketingLabApp initialLab="database" />;
}
