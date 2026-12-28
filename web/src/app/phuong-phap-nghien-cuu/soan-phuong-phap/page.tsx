import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/soan-phuong-phap", {
    vi: {
      title: "Studio Soạn Mục 3. Methodology (MD/LaTeX) & Trung tâm Phản biện R2 | Phương pháp NC",
      description:
        "Lắp ráp Mục 3. Methodology chuẩn Q1 (Markdown & LaTeX) với tuyên bố AI COPE, Checklist tiền-nộp bài, 12 kịch bản đối đáp Reviewer-2 và Trình soạn Thư Phản hồi R&R Point-by-Point.",
    },
    en: {
      title: "Section 3 Methodology Assembler (MD/LaTeX) & Reviewer-2 R&R Studio | Research Methods",
      description:
        "Assemble Q1 Section 3 drafts (Markdown & LaTeX) with method-specific AI disclosures, pre-submission checklists, 12 Reviewer-2 rebuttal playbooks, and a Point-by-Point R&R Response Letter builder.",
    },
    zh: {
      title: "第 3 节研究方法撰稿台 (MD/LaTeX) 与审稿人 2 号 R&R 指挥中心 | 研究方法中心",
      description:
        "一键组装 Q1 第 3 节研究方法草稿（Markdown 与 LaTeX），附专项 AI 透明声明、投稿前核查清单、12 项审稿人 2 号答辩模板与逐条 R&R 回复信生成器。",
    },
  });
}

export default function SoanPhuongPhapPage() {
  return <ResearchMethodsHub initialTab="methods-studio" />;
}
