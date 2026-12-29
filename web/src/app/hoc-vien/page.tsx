import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien", {
    vi: {
      title: "Học viện Phương pháp Nghiên cứu Khoa học | Khóa học, Sách, Luyện tập & Giải phẫu Bài Q1",
      description:
        "Học viện học thuật mở về phương pháp nghiên cứu khoa học: Lộ trình 4 cấp độ (Đại học đến Scopus Q1), 6 khóa học tương tác, 16 sách kinh điển, ngân hàng câu hỏi trắc nghiệm & bắt lỗi Reviewer 2, chuyên khảo phương pháp và giải phẫu bài báo Q1.",
    },
    en: {
      title: "Scientific Research Methodology Academy | Courses, Classic Books, Quizzes & Q1 Anatomy",
      description:
        "Open academic hub for scientific research methodology: 4-tier learning paths, 6 interactive courses, 16 seminal textbooks, diagnostic MCQs & Reviewer-2 flaw spotter, full-text method essays, and Q1 paper anatomy.",
    },
    zh: {
      title: "科学研究方法学院 | 交互课程、经典书库、题库实训与 Q1 顶刊论文解剖",
      description:
        "面向国际标准的开放科研方法学院：涵盖本硕博至 Q1 发表四阶学习路线、6 门交互课程、16 部经典专著、诊断选择题与审稿挑错实训、方法论深度专栏及顶刊论文逐段解剖。",
    },
  });
}

export default function HocVienMainPage() {
  return <AcademyHub initialSection="roadmap" showOverviewGrid />;
}
