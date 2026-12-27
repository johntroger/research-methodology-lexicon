import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/marketing-lab/screening", {
    vi: {
      title: "04. Screening AI · Sàng lọc Học máy (TF-IDF + Cosine) | Thực hành Marketing",
      description:
        "Xưởng sàng lọc tiêu đề & tóm tắt ứng dụng thuật toán học máy chủ động TF-IDF + Cosine Similarity chạy cục bộ trên trình duyệt, tự động xếp hạng bài viết liên quan nhất.",
    },
    en: {
      title: "04. Screening AI · Active Learning (TF-IDF + Cosine) | Marketing Lab",
      description:
        "Browser-local active learning title-and-abstract screening workbench powered by TF-IDF and cosine similarity reranking for systematic literature reviews.",
    },
    zh: {
      title: "04. AI 筛选 · 主动学习文献筛选（TF-IDF + Cosine） | 营销研究实验室",
      description:
        "基于浏览器本地 TF-IDF 与余弦相似度重排序的主动学习筛选工作台，加速系统文献综述的标题与摘要筛选。",
    },
  });
}

export default function MarketingLabScreeningPage() {
  return <MarketingLabApp initialLab="screening" />;
}
