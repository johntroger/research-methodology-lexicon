import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/protocol", {
    vi: {
      title: "06. Protocol & Quality Appraisal — MMAT, PRISMA 2020 Checklist & Gói OSF | Research Lab",
      description:
        "Đánh giá chất lượng nghiên cứu (MMAT, JBI, CASP) với biểu đồ Traffic-Light Plot, hoàn thiện Checklist PRISMA 2020 (27 mục) và xuất gói tái lập OSF / PROSPERO trọn bộ.",
    },
    en: {
      title: "06. Protocol & Quality Appraisal — MMAT, PRISMA 2020 Checklist & OSF Pack | Research Lab",
      description:
        "Appraise study quality with MMAT, JBI, or CASP and export SVG Traffic-Light Plots, complete the interactive PRISMA 2020 27-item checklist, and download an OSF/PROSPERO reproducibility pack.",
    },
    zh: {
      title: "06. 质量评估与研究方案包 — MMAT、PRISMA 2020 清单与 OSF 导出 | 科研实训实验室",
      description:
        "使用 MMAT、JBI 或 CASP 评估纳入文献质量并生成红黄绿信号灯图（Traffic-Light Plot），核对 PRISMA 2020 27 项清单并一键导出 OSF/PROSPERO 可复现方案包。",
    },
  });
}

export default function ResearchLabProtocolPage() {
  return <MarketingLabApp initialLab="protocol" />;
}
