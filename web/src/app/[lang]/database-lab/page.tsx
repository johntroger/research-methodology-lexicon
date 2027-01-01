import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/database-lab", {
    vi: {
      title: "Marketing Database Lab — 7 Bước Học Trắc Lượng Thư Mục | VNResearch Dictionary",
      description:
        "Phòng thực hành tương tác 7 bước về cơ sở dữ liệu Marketing: so sánh Scopus, WoS, EBSCO, Google Scholar, PoP; đọc hiểu 9 trường metadata; xuất thử CSV; nhật ký PRISMA-S và trắc nghiệm 10 câu.",
    },
    en: {
      title: "Marketing Database Lab — 7-Step Bibliometrics Workshop | Research Methodology Ecosystem",
      description:
        "Interactive 7-step bibliometric database workshop: compare Scopus, WoS, EBSCO, Google Scholar, and PoP; inspect 9 metadata fields; export CSV; PRISMA-S log and 10-item quiz.",
    },
    zh: {
      title: "文献计量数据库实验室（7 步交互式实训） | 科研方法生态系统",
      description:
        "7 步交互式学术数据库实训：对比 Scopus、WoS、EBSCO、Google Scholar 与 PoP，解析 9 项元数据字段、体验 CSV 导出与 PRISMA-S 检索记录。",
    },
  });
}

export default function DatabaseLabRoute() {
  return <MarketingLabApp initialLab="database" />;
}
