import type { Metadata } from "next";
import LandingHomePage from "@/components/LandingHomePage";
import { getLexiconStats } from "@/lib/data-loader";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/", {
    vi: {
      title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học | Research Methodology Ecosystem",
      description:
        "Nền tảng mở về Phương pháp Nghiên cứu Khoa học chuẩn mực quốc tế: Tra cứu Từ điển Thuật ngữ Q1, Thẩm định Tạp chí Scopus/WoS/HĐGSNN, Kho Dữ liệu Mở và AI trong Nghiên cứu.",
    },
    en: {
      title: "Research Methodology Ecosystem | Open Academic Platform",
      description:
        "Open academic platform for international-standard scientific research: Q1 Methodology Lexicon, Scopus/WoS/ABDC/HDGSNN Journal Verification, Open Datasets, and AI Research Hub.",
    },
    zh: {
      title: "科研方法生态系统 | 开放式国际学术研究平台",
      description:
        "面向国际学术标准的开放式科研平台：集成 Scopus/WoS/ABDC 期刊核验、1,000+ 开放科研数据集、32 种主流研究方法与 AI 科研合规工作流。",
    },
  });
}

export default function HomePage() {
  const stats = getLexiconStats();
  return <LandingHomePage initialStats={stats} />;
}
