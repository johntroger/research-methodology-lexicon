import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/so-do-dag", {
    vi: {
      title: "Sơ đồ Nhân quả Causal DAG, Mô phỏng Monte Carlo & Bad Controls | Phương pháp NC",
      description:
        "Phòng Lab Causal DAG 12 kịch bản chuẩn Q1: kéo-thả nút, kiểm định Pearl Backdoor & d-Separation, chứng minh Bias bằng Monte Carlo trực tiếp, và xuất mã R (dagitty), Python (DoWhy), Stata & LaTeX TikZ.",
    },
    en: {
      title: "Causal DAG Workbench, Live Monte Carlo Bias Proof & Bad Controls | Research Methods",
      description:
        "Interactive 12-scenario Q1 Causal DAG lab: drag-and-drop canvas, Pearl backdoor & testable d-separation, live Monte Carlo bias proof, and R (dagitty), Python (DoWhy), Stata & LaTeX TikZ export.",
    },
    zh: {
      title: "因果图 (Causal DAG) 实验室、蒙特卡洛偏误仿真与 Bad Controls | 研究方法中心",
      description:
        "12 大 Q1 因果场景交互式 DAG 实验室：拖拽节点、Pearl 后门与 d-分离可检验独立性、实时蒙特卡洛偏误证明，支持一键导出 R、Python、Stata 与 LaTeX TikZ 代码。",
    },
  });
}

export default function SoDoDagPage() {
  return <ResearchMethodsHub initialTab="dag" />;
}
