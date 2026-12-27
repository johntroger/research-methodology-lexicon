import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu", {
    vi: {
      title: "Phương pháp Nghiên cứu Khoa học (32 Phương pháp & 7 Phòng Lab Q1) | Research Methodology Ecosystem",
      description:
        "Tổng hợp 32 phương pháp nghiên cứu chuẩn Q1 thuộc 6 nhóm cùng 7 công cụ tương tác: Chẩn đoán MCDA, Tính cỡ mẫu, Custom Causal DAG, Kiểm toán CSV, So sánh Radar, Cây Kiểm định & Studio Methodology.",
    },
    en: {
      title: "Scientific Research Methods Hub (32 Q1 Methods & 7 Interactive Labs) | Research Methodology Ecosystem",
      description:
        "Interactive directory of 32 core scientific research methods across 6 paradigms plus 7 interactive Q1 labs: MCDA diagnostics, G*Power calculator, Custom Causal DAG, CSV profiler, 3-method Radar comparator, Statistical Test Tree, and Reviewer-2 Studio.",
    },
    zh: {
      title: "科学研究方法中心（32 种 Q1 核心方法与 7 大交互实验室） | 科研方法生态系统",
      description:
        "系统梳理 6 大类 32 种 Q1 主流研究方法，配套 7 大交互式科研实验室：MCDA 诊断、样本量功效、自定义 Causal DAG、CSV 审计、三方法雷达对比、统计检验决策树与审稿人答辩工作台。",
    },
  });
}

export default function PhuongPhapNghienCuuPage() {
  return <ResearchMethodsHub />;
}
