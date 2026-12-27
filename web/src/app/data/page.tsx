import type { Metadata } from "next";
import { fetchDatasetsCatalog } from "@/lib/datasets-catalog";
import OpenDatasetsPage from "@/components/OpenDatasetsPage";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/data", {
    vi: {
      title: "Kho Dữ liệu Mở cho Nghiên cứu Khoa học (1.000+ Bộ dữ liệu Miễn phí) | VNResearch Dictionary",
      description:
        "Thư viện tra cứu song ngữ Việt–Anh hơn 1.000 bộ dữ liệu mở miễn phí, đã xác minh cho nghiên cứu Quản trị, Marketing, Kinh tế, Tài chính, Y tế, AI/NLP và chuyên sâu Việt Nam – ASEAN.",
    },
    en: {
      title: "Open Research Datasets Directory (1,000+ Curated Free Datasets) | Research Methodology Ecosystem",
      description:
        "Explore 1,000+ verified open research datasets for Business, Management, Marketing, Economics, Finance, AI/NLP, Social Science, and Vietnam / ASEAN empirical studies.",
    },
    zh: {
      title: "开放科研数据集目录（1,000+ 免费学术数据源） | 科研方法生态系统",
      description:
        "精选 1,000+ 已验证免费开放科研数据集，覆盖管理、营销、经济、金融、医疗、AI/NLP 与越南/东盟（ASEAN）实证研究数据。",
    },
  });
}

export default async function OpenDataRoute() {
  const initialData = await fetchDatasetsCatalog();
  return <OpenDatasetsPage initialData={initialData} />;
}
