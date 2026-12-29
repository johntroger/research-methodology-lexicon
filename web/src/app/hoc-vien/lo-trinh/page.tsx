import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/lo-trinh", {
    vi: {
      title: "01. Lộ trình Học tập & Chẩn đoán Năng lực Nghiên cứu | Học viện Nghiên cứu",
      description:
        "Chẩn đoán nhanh năng lực nghiên cứu trong 30 giây và khám phá 4 lộ trình học tập chuẩn hóa từ Khóa luận Đại học, Luận văn Thạc sĩ, Tiến sĩ đến Công bố Scopus Q1/SSCI.",
    },
    en: {
      title: "01. Structured Learning Paths & Research Competency Diagnostic | Research Academy",
      description:
        "Take a 30-second competency diagnostic and follow structured methodology tracks from Undergraduate Thesis to Master's, Doctoral Dissertation, and Scopus Q1 Publication.",
    },
    zh: {
      title: "01. 分层科研学习路线与研究能力诊断 | 科学研究方法学院",
      description:
        "30 秒快速测评当前科研水平，匹配从本科毕业论文、硕士、博士至 Scopus Q1/SSCI 国际期刊发表的系统进阶路线。",
    },
  });
}

export default function HocVienLoTrinhPage() {
  return <AcademyHub initialSection="roadmap" />;
}
