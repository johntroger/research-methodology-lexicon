import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu", {
    vi: {
      title: "Phương pháp Nghiên cứu Khoa học (26 Phương pháp & Tác động AI) | Research Methodology Ecosystem",
      description:
        "Tổng hợp 26 phương pháp nghiên cứu phổ biến nhất thuộc 6 nhóm (Định lượng, Nhân quả, Định tính, Hỗn hợp, Tổng quan, Tính toán) kèm so sánh quy trình Truyền thống ↔ Khi tích hợp AI.",
    },
    en: {
      title: "Scientific Research Methods Hub (26 Q1 Methods & AI Shifts) | Research Methodology Ecosystem",
      description:
        "Interactive directory of 26 core scientific research methods across Quantitative, Causal Inference, Qualitative, Mixed, Review, and Computational paradigms with Traditional vs AI workflows.",
    },
    zh: {
      title: "科学研究方法中心（26 种 Q1 核心方法与 AI 范式演进） | 科研方法生态系统",
      description:
        "系统梳理定量、因果推断、定性、混合、文献综述与计算科学 6 大类 26 种主流研究方法，对比传统流程与 AI 赋能工作流。",
    },
  });
}

export default function PhuongPhapNghienCuuPage() {
  return <ResearchMethodsHub />;
}
