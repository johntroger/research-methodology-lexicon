import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/so-sanh", {
    vi: {
      title: "So sánh 2–4 Phương pháp Nghiên cứu, Radar 6 Chiều & Thiết kế Hybrid | Phương pháp NC",
      description:
        "Đặt cạnh nhau tối đa 4 phương pháp nghiên cứu chuẩn Q1 với biểu đồ Radar 6 chiều, bộ chấm điểm trọng số, bản thiết kế Hybrid, ranh giới AI Đỏ/Xanh, ma trận 12 tiêu chí và xuất báo cáo Markdown.",
    },
    en: {
      title: "Compare 2–4 Research Methods, 6-Axis Radar & Hybrid Blueprint | Research Methods",
      description:
        "Compare up to 4 Q1 research methods side by side with a 6-dimension Radar chart, weighted decision scorer, hybrid design blueprint, AI governance rules, 12-criteria matrix, and Markdown export.",
    },
    zh: {
      title: "2–4 种研究方法深度对比、六维雷达与复合设计台 | 研究方法中心",
      description:
        "并排对比最多 4 种 Q1 科研方法，提供六维能力雷达图、加权适配度评分、复合研究蓝图、AI 合规红绿线、12 维深度矩阵与 Markdown 报告导出。",
    },
  });
}

export default function SoSanhPhuongPhapPage() {
  return <ResearchMethodsHub initialTab="compare" />;
}
