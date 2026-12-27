import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/so-sanh", {
    vi: {
      title: "So sánh Đối chiếu 26 Phương pháp Nghiên cứu & Tác động AI | Phương pháp NC",
      description:
        "Đặt cạnh nhau hai phương pháp nghiên cứu bất kỳ (VD: PLS-SEM vs CB-SEM, DID vs RDD, Gioia vs Thematic) để so sánh giả định, cỡ mẫu, quy trình truyền thống và mức độ chuyển dịch khi tích hợp AI.",
    },
    en: {
      title: "Side-by-Side Comparison of 26 Research Methods & AI Shifts | Research Methods",
      description:
        "Compare any two scientific research methods side by side (e.g., PLS-SEM vs CB-SEM, DID vs RDD) across assumptions, sample requirements, benchmarks, and AI workflows.",
    },
    zh: {
      title: "26 种研究方法横向对比与 AI 范式差异 | 研究方法中心",
      description:
        "并排对比任意两种主流科研方法（如 PLS-SEM 与 CB-SEM、DID 与 RDD），涵盖核心假设、样本量要求、Q1 检验标准与 AI 工作流演变。",
    },
  });
}

export default function SoSanhPhuongPhapPage() {
  return <ResearchMethodsHub initialTab="compare" />;
}
