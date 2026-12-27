import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/so-do-dag", {
    vi: {
      title: "Sơ đồ Nhân quả Causal DAG & Phát hiện Bad Controls | Phương pháp NC",
      description:
        "Công cụ vẽ và kiểm định sơ đồ nhân quả DAG (Directed Acyclic Graph) trực tuyến: phát hiện biến nhiễu (Confounder), biến va chạm (Collider), biến trung gian và xuất công thức hồi quy chuẩn Q1.",
    },
    en: {
      title: "Causal DAG Builder & Bad Control Detector | Research Methods",
      description:
        "Interactive Directed Acyclic Graph (DAG) workbench to detect confounders, colliders, and mediators via backdoor paths and export clean regression adjustment sets.",
    },
    zh: {
      title: "因果图 (Causal DAG) 与不良控制变量检测器 | 研究方法中心",
      description:
        "在线构建并检验因果有向无环图（DAG），自动识别混杂变量、对撞变量与中介变量，并导出符合 Q1 标准的回归控制集。",
    },
  });
}

export default function SoDoDagPage() {
  return <ResearchMethodsHub initialTab="dag" />;
}
