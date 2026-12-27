import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab", {
    vi: {
      title: "Research Lab (6 Bước) — Xưởng Tổng quan Hệ thống & Trắc lượng Thư mục Đa ngành | VNResearch Dictionary",
      description:
        "Phòng thực hành nghiên cứu đa ngành chuẩn Q1 gồm 6 bước khép kín: Khung câu hỏi (PCC/PICO/CIMO/SPIDER/TCCM), Boolean AST & OpenAlex Seed Check, Khử trùng & PRISMA 2020 SVG, Sàng lọc AI & Cohen's Kappa, Trắc lượng thư mục & TCCM Matrix, và Đánh giá chất lượng MMAT.",
    },
    en: {
      title: "Research Lab (6-Step Q1 Workbench) — SLR, Bibliometrics & Evidence Synthesis | Research Methodology Ecosystem",
      description:
        "End-to-end 6-step multidisciplinary research lab: PCC/PICO/CIMO/SPIDER/TCCM frameworks, 6-DB Boolean AST & Seed Recall, Scopus/WoS deduplication & PRISMA 2020 SVG, Active Screening & Dual Cohen's Kappa, Instant Bibliometrics & TCCM Matrix, and MMAT Protocol Pack.",
    },
    zh: {
      title: "科研实训实验室（6 步 Q1 系统综述与文献计量工作台） | 科研方法生态系统",
      description:
        "多学科全流程 6 步科研实训平台：PCC/PICO/CIMO/SPIDER/TCCM 框架构建、6 数据库布尔检索与种子文献验证、Scopus/WoS 去重与 PRISMA 2020 SVG、主动学习筛选与双评审 Kappa、即时文献计量与 TCCM 矩阵，以及 MMAT 质量评估方案包。",
    },
  });
}

export default function ResearchLabPage() {
  return <MarketingLabApp initialLab="pcc" />;
}
