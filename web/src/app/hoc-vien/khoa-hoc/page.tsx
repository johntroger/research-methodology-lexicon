import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/khoa-hoc", {
    vi: {
      title: "02. Các Khóa học Mở về Phương pháp Nghiên cứu Khoa học | Học viện Nghiên cứu",
      description:
        "6 khóa tự học tương tác 24 bài giảng về Thiết kế nghiên cứu, Khảo sát & SEM, Kinh tế lượng Nhân quả, Thực nghiệm, Định tính Gioia, SLR PRISMA và Xuất bản Q1 kèm 8 khóa học mở MIT/Stanford/Harvard.",
    },
    en: {
      title: "02. Open Interactive Courses in Research Methodology | Research Academy",
      description:
        "6 multi-module interactive methodology courses (24 lessons with local progress tracking) covering Research Design, SEM, Causal Econometrics, Experiments, Qualitative Gioia, SLR, and Q1 Publishing plus 8 international MOOCs.",
    },
    zh: {
      title: "02. 科学研究方法开放式交互课程与国际名校公开课 | 科学研究方法学院",
      description:
        "内置 6 门共 24 讲交互式方法课程（涵盖研究设计、问卷 SEM、因果计量、实验、质性 Gioia、系统综述与顶刊写作），并精选 MIT、斯坦福、哈佛等 8 门免费公开课。",
    },
  });
}

export default function HocVienKhoaHocPage() {
  return <AcademyHub initialSection="courses" />;
}
