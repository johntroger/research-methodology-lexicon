import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AcademyHub from "@/components/academy/AcademyHub";
import {
  LMS_COURSE_JOIN_CODES,
  getLmsCatalogCourses,
  resolveJoinCode,
} from "@/lib/lms";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

interface CoursePageProps {
  params: Promise<{ code: string }>;
}

export function generateStaticParams() {
  return LMS_COURSE_JOIN_CODES.map((code) => ({ code }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { code } = await params;
  const resolved = resolveJoinCode(code);
  if (!resolved) {
    return buildLocalizedMetadata("/hoc-vien/khoa-hoc", {
      vi: {
        title: "Khóa học Mở | Học viện Nghiên cứu",
        description: "Hệ thống Khóa học Mở Phương pháp Nghiên cứu Khoa học.",
      },
      en: {
        title: "Open Course | Research Academy",
        description: "Open Scientific Research Methodology LMS.",
      },
      zh: {
        title: "开放学术课程 | 科学研究方法学院",
        description: "科学研究方法开放学习管理系统。",
      },
    });
  }

  const viCourse = getLmsCatalogCourses("vi").find(
    (c) => c.joinCode === resolved,
  )!;
  const enCourse = getLmsCatalogCourses("en").find(
    (c) => c.joinCode === resolved,
  )!;
  const zhCourse = getLmsCatalogCourses("zh").find(
    (c) => c.joinCode === resolved,
  )!;

  return buildLocalizedMetadata(`/hoc-vien/khoa-hoc/${resolved}`, {
    vi: {
      title: `[#${resolved}] ${viCourse.title} | Học viện Nghiên cứu`,
      description: viCourse.description,
    },
    en: {
      title: `[#${resolved}] ${enCourse.title} | Research Academy`,
      description: enCourse.description,
    },
    zh: {
      title: `[#${resolved}] ${zhCourse.title} | 科学研究方法学院`,
      description: zhCourse.description,
    },
  });
}

export default async function HocVienKhoaHocDetailPage({
  params,
}: CoursePageProps) {
  const { code } = await params;
  const resolved = resolveJoinCode(code);
  if (!resolved) {
    notFound();
  }
  return <AcademyHub initialSection="courses" initialCourseCode={resolved} />;
}
