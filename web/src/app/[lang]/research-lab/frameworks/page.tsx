import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/frameworks", {
    vi: {
      title: "01. Frameworks Lab (PCC, PICO, PECO, CIMO, SPIDER, TCCM, ADO & FINER) | Research Lab",
      description:
        "Xưởng thiết kế câu hỏi nghiên cứu đa ngành chuẩn Q1 gồm 7 khung quốc tế (PCC, PICO, PECO, CIMO, SPIDER, TCCM, ADO), Wizard chọn khung, ma trận từ khóa đồng nghĩa, Sub-RQs, FINER và bảng tiêu chí PRISMA/JBI.",
    },
    en: {
      title: "01. Frameworks Lab (PCC, PICO, PECO, CIMO, SPIDER, TCCM, ADO & FINER) | Research Lab",
      description:
        "Q1 multidisciplinary question framing workbench with 7 frameworks (PCC, PICO, PECO, CIMO, SPIDER, TCCM, ADO), Decision Wizard, pillar synonym matrix, Main/Sub-RQs, FINER audit, and PRISMA/JBI eligibility table.",
    },
    zh: {
      title: "01. 研究框架实训（7 大国际框架、检索词矩阵与 PRISMA 纳排标准） | 科研实训实验室",
      description:
        "支持 PCC、PICO、PECO、CIMO、SPIDER、TCCM、ADO 七大国际框架，集成框架选择向导、检索词同义矩阵、主/子研究问题、FINER 审计与 PRISMA 纳排标准表。",
    },
  });
}

export default function ResearchLabFrameworksPage() {
  return <MarketingLabApp initialLab="pcc" />;
}
