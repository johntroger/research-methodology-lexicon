import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/protocol", {
    vi: {
      title: "06. Protocol & Quality Appraisal — MMAT 5 Thiết kế, PRISMA 27 Mục & Hồ sơ OSF | Research Lab",
      description:
        "Đánh giá chất lượng nghiên cứu (MMAT Quant/Qual/Mixed, JBI, CASP) với Traffic-Light SVG/PNG 300 DPI & Summary Plot, hoàn thiện đủ 27 mục PRISMA 2020 kèm số trang, bản nháp Methods Q1 và xuất gói OSF/PROSPERO.",
    },
    en: {
      title: "06. Protocol & Quality Appraisal — MMAT, Full 27-Item PRISMA 2020 & OSF Pack | Research Lab",
      description:
        "Appraise study quality with MMAT (Quant/Qual/Mixed), JBI, or CASP, export 300-DPI PNG/SVG Traffic-Light & Summary plots, complete the full 27-item PRISMA 2020 checklist with page numbers, and download an OSF/PROSPERO reproducibility pack.",
    },
    zh: {
      title: "06. 质量评估与研究方案包 — MMAT 多设计、PRISMA 27 项清单与 OSF 导出 | 科研实训实验室",
      description:
        "支持 MMAT（定量/定性/混合）、JBI 与 CASP 质量评估、300 DPI PNG/SVG 信号灯图与汇总图、完整 27 项 PRISMA 2020 清单（含页码标注）及 OSF/PROSPERO 可复现方案包一键导出。",
    },
  });
}

export default function ResearchLabProtocolPage() {
  return <MarketingLabApp initialLab="protocol" />;
}
