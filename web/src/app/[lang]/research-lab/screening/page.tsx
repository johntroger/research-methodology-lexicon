import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/screening", {
    vi: {
      title: "04. Active Screening Lab — TF-IDF, Phím tắt Rayyan, SAFE Stopping & Dual Cohen's κ | Research Lab",
      description:
        "Sàng lọc Tiêu đề & Tóm tắt bằng học máy TF-IDF + Cosine cục bộ: nạp trực tiếp CSV/Bib/WoS TXT, phím tắt I/M/E/Z, quản lý tab Included/Maybe/Excluded, ghi chú bài, ngưỡng dừng SAFE, xuất Full Audit Log & đối chiếu Dual Cohen's Kappa.",
    },
    en: {
      title: "04. Active Screening Lab — TF-IDF, Shortcuts, SAFE Stopping Rule & Dual Cohen's κ | Research Lab",
      description:
        "Client-side TF-IDF + Cosine active-learning screening studio: direct CSV/Bib/WoS TXT upload, I/M/E/Z shortcuts, Included/Maybe/Excluded review buckets, reviewer notes, SAFE stopping threshold, full audit log & Dual Cohen's Kappa.",
    },
    zh: {
      title: "04. 主动学习筛选实验室 — TF-IDF、快捷键、SAFE 停止规则与双评审 Kappa | 科研实训实验室",
      description:
        "浏览器端 TF-IDF + Cosine 主动学习筛选工作室：支持直接上传 CSV/Bib/WoS TXT、I/M/E/Z 快捷键、纳入/待定/排除分栏复核、评审备注、SAFE 停止阈值及双评审 Cohen's Kappa。",
    },
  });
}

export default function ResearchLabScreeningPage() {
  return <MarketingLabApp initialLab="screening" />;
}
