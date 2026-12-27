import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/soan-phuong-phap", {
    vi: {
      title: "Studio Soạn Mục 3. Methodology & Phản biện Reviewer-2 | Phương pháp NC",
      description:
        "Tự động lắp ráp khung nháp Mục 3. Phương pháp Nghiên cứu chuẩn Q1 từ Workspace đã lưu (không bịa trích dẫn) kèm kho kịch bản đối đáp Phản biện số 2 (Reviewer-2 Defense Playbook).",
    },
    en: {
      title: "Section 3 Methodology Assembler & Reviewer-2 Defense Studio | Research Methods",
      description:
        "Assemble a Q1-structured Section 3 Methodology draft directly from your saved Workspace alongside diplomatic Reviewer-2 R&R rebuttal templates for endogeneity, CMB, power, and AI disclosure.",
    },
    zh: {
      title: "第 3 节研究方法撰稿工作台与审稿人 2 号答辩库 | 研究方法中心",
      description:
        "基于工作区自动组装 Q1 标准第 3 节研究方法草稿（零虚构引文），并配套内生性、CMB、样本量与 AI 披露等审稿人高频质疑答辩模板。",
    },
  });
}

export default function SoanPhuongPhapPage() {
  return <ResearchMethodsHub initialTab="methods-studio" />;
}
