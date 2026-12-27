import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/data-prisma", {
    vi: {
      title: "03. Data & PRISMA 2020 SVG Studio — Khử trùng, Retraction Check & Thesaurus | Research Lab",
      description:
        "Khử trùng Scopus/WoS/RIS/BibTeX/WoS TXT 100% cục bộ, kiểm toán bài bị rút (Retraction Check), sinh Thesaurus VOSviewer và xuất sơ đồ PRISMA 2020 / SPAR-4-SLR dạng SVG, PNG, Mermaid, LaTeX TikZ.",
    },
    en: {
      title: "03. Data & PRISMA 2020 SVG Studio — Deduplication, Retraction Audit & Thesaurus | Research Lab",
      description:
        "Client-side Scopus/WoS/RIS/BibTeX/WoS TXT deduplication, OpenAlex retraction auditing, VOSviewer thesaurus generation, and publication-ready PRISMA 2020 / SPAR-4-SLR SVG, PNG, Mermaid & LaTeX TikZ diagrams.",
    },
    zh: {
      title: "03. 数据清洗与 PRISMA 2020 SVG 工作室 — 去重、撤稿核查与同义词表 | 科研实训实验室",
      description:
        "本地完成 Scopus/WoS/RIS/BibTeX/WoS TXT 去重、OpenAlex 撤稿核查、VOSviewer 同义词表生成，并导出 PRISMA 2020 / SPAR-4-SLR 矢量 SVG、PNG、Mermaid 与 LaTeX TikZ 流程图。",
    },
  });
}

export default function ResearchLabDataPrismaPage() {
  return <MarketingLabApp initialLab="database" />;
}
