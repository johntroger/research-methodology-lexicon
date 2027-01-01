import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/khoa-hoc", {
    vi: {
      title:
        "02. Khóa học Mở về Phương pháp Nghiên cứu Khoa học (LMS v2.2) | Học viện Nghiên cứu",
      description:
        "12 khóa học mở miễn phí chuẩn VNEconomics LMS v2.2 (78 chủ đề, 249 hoạt động, 376 câu Quiz tính giờ, 260 Flashcards, bài tập Rubric & chứng nhận PDF) từ Đại học đến Scopus Q1 kèm 8 khóa MIT/Stanford/Harvard.",
    },
    en: {
      title:
        "02. Open Interactive Research Methodology Courses (LMS v2.2) | Research Academy",
      description:
        "12 free open courses built on VNEconomics LMS v2.2 (78 topics, 249 activities, 376 timed quiz questions, 260 flashcards, rubric assignments & PDF certificates) from Undergraduate Foundations to Scopus Q1.",
    },
    zh: {
      title:
        "02. 科学研究方法开放学术课程 (VNEconomics LMS v2.2) | 科学研究方法学院",
      description:
        "12 门遵循 VNEconomics LMS v2.2 标准的免费公开课程（78 个主题、249 项活动、376 道计时测验、260 张闪卡、量表实训与 PDF 结业证书），贯通本科基础至 Scopus Q1 发表。",
    },
  });
}

export default function HocVienKhoaHocPage() {
  return <AcademyHub initialSection="courses" />;
}
