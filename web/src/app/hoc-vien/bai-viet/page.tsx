import { AI_RESEARCH_ARTICLES } from "@/lib/academy";
import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/bai-viet", {
    vi: {
      title: `05. Chuyên san AI trong Nghiên cứu Khoa học (${AI_RESEARCH_ARTICLES.length} Chuyên khảo · 6 Chuyên mục) | Học viện`,
      description:
        "Hướng dẫn dùng AI trong nghiên cứu, từ bảo mật dữ liệu và kiểm chứng trích dẫn đến phân tích, phản biện và khai báo khi công bố.",
    },
    en: {
      title: `05. AI in Scientific Research Journal (${AI_RESEARCH_ARTICLES.length} Monographs · 6 Categories) | Research Academy`,
      description:
        "Practical guides to AI in research, from privacy and citation checks to analysis, peer review and disclosure.",
    },
    zh: {
      title: `05. AI 科学研究方法深度专刊（${AI_RESEARCH_ARTICLES.length} 篇专著 · 6 大专栏）| 科学研究方法学院`,
      description:
        "科研人工智能实践指南，涵盖隐私保护、引文核验、分析、同行评审与使用披露。",
    },
  });
}

export default function HocVienBaiVietPage() {
  return <AcademyHub initialSection="articles" />;
}
