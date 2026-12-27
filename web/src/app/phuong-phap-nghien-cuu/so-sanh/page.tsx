import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/so-sanh", {
    vi: {
      title: "So sánh Đối chiếu 32 Phương pháp Nghiên cứu & Biểu đồ Radar | Phương pháp NC",
      description:
        "Đặt cạnh nhau 2–3 phương pháp nghiên cứu bất kỳ (VD: PLS-SEM vs NCA vs fsQCA, DID vs DoubleML) với biểu đồ Radar 4 chiều và ma trận 8 tiêu chí chuẩn Q1.",
    },
    en: {
      title: "Side-by-Side Comparison of 32 Research Methods & Radar Matrix | Research Methods",
      description:
        "Compare 2–3 scientific research methods side by side (e.g., PLS-SEM vs NCA vs fsQCA, DID vs DoubleML) across a 4-dimension Radar chart and 8 Q1 criteria.",
    },
    zh: {
      title: "32 种研究方法矩阵对比与四维雷达图 | 研究方法中心",
      description:
        "并排对比任意 2–3 种 Q1 科研方法（如 PLS-SEM 与 NCA、fsQCA，或 DID 与 DoubleML），提供四维能力雷达图与 8 维基准矩阵。",
    },
  });
}

export default function SoSanhPhuongPhapPage() {
  return <ResearchMethodsHub initialTab="compare" />;
}
