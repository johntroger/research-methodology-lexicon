import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/data-prisma", {
    vi: {
      title: "03. Data & PRISMA 2020 SVG Studio — Lọc tự động, Thesaurus Editor & Kiểm toán Số học | Research Lab",
      description:
        "Khử trùng Scopus/WoS/RIS/BibTeX/WoS TXT 100% cục bộ, lọc tự động theo năm/Abstract/Retracted, trình sửa Thesaurus VOSviewer, báo cáo kiểm toán Metadata và sơ đồ PRISMA 2020 tự cân bằng số học (SVG/PNG/Mermaid/TikZ).",
    },
    en: {
      title: "03. Data & PRISMA 2020 SVG Studio — Pre-Filters, Thesaurus Editor & Arithmetic Validator | Research Lab",
      description:
        "Client-side Scopus/WoS/RIS/BibTeX/WoS TXT deduplication, year/abstract/retraction automation filters, interactive VOSviewer thesaurus editor, metadata audit report, and auto-balanced PRISMA 2020 / SPAR-4-SLR SVG/PNG/Mermaid/TikZ studio.",
    },
    zh: {
      title: "03. 数据清洗与 PRISMA 2020 SVG 工作室 — 自动过滤、同义词编辑器与数量校验 | 科研实训实验室",
      description:
        "本地完成 Scopus/WoS/RIS/BibTeX/WoS TXT 去重、年份/摘要/撤稿自动过滤、交互式 VOSviewer 同义词表编辑、元数据审计报告与自动配平 PRISMA 2020 矢量流程图。",
    },
  });
}

export default function ResearchLabDataPrismaPage() {
  return <MarketingLabApp initialLab="database" />;
}
