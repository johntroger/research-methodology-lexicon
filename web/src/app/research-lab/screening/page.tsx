import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/screening", {
    vi: {
      title: "04. Active Screening Lab — TF-IDF, Lý do Loại PRISMA & Dual Cohen's Kappa | Research Lab",
      description:
        "Sàng lọc Tiêu đề & Tóm tắt bằng học máy TF-IDF + Cosine cục bộ, tô màu từ khóa, gắn nhãn lý do loại chuẩn PRISMA 2020 và đối chiếu 2 tác giả độc lập tính Cohen's Kappa (κ).",
    },
    en: {
      title: "04. Active Screening Lab — TF-IDF, PRISMA Exclusion Reasons & Dual Cohen's Kappa | Research Lab",
      description:
        "Client-side TF-IDF + Cosine active-learning screening with keyword highlighting, keyboard shortcuts, PRISMA exclusion reasons, stopping heuristics, and Dual-Reviewer Cohen's Kappa (κ) conflict resolution.",
    },
    zh: {
      title: "04. 主动学习筛选实验室 — TF-IDF、PRISMA 排除理由与双评审 Kappa | 科研实训实验室",
      description:
        "基于本地 TF-IDF + Cosine 主动学习筛选，支持关键词高亮、快捷键、PRISMA 排除理由标注及双评审盲审 Cohen's Kappa (κ) 冲突仲裁。",
    },
  });
}

export default function ResearchLabScreeningPage() {
  return <MarketingLabApp initialLab="screening" />;
}
