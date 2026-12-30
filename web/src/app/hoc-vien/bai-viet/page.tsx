import { AI_RESEARCH_ARTICLES } from "@/lib/academy";
import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/bai-viet", {
    vi: {
      title: `05. Chuyên san AI trong Nghiên cứu Khoa học (${AI_RESEARCH_ARTICLES.length} Chuyên khảo · 6 Chuyên mục) | Học viện`,
      description:
        "Chuyên san 100% về AI trong nghiên cứu khoa học chuẩn Q1, COPE & APA 7th: chính sách 6 NXB lớn, chống ảo giác trích dẫn 5 lớp, RAG/PRISMA 2020, Prompt tái lập, LLM-as-a-Coder, Silicon Sampling, code R/Python/Stata và bảo vệ tác giả ESL.",
    },
    en: {
      title: `05. AI in Scientific Research Journal (${AI_RESEARCH_ARTICLES.length} Monographs · 6 Categories) | Research Academy`,
      description:
        "100% focused journal on responsible AI in scientific research: 6-publisher policy matrix, 5-layer citation faithfulness audits, PRISMA 2020 RAG, reproducible prompting, LLM-as-a-Coder, Silicon Sampling, R/Python code, and ESL AI-detector defense.",
    },
    zh: {
      title: `05. AI 科学研究方法深度专刊（${AI_RESEARCH_ARTICLES.length} 篇专著 · 6 大专栏）| 科学研究方法学院`,
      description:
        "专注人工智能与科学研究方法的深度专刊：六大出版商 AI 政策、五层引文防幻觉审计、PRISMA 2020 RAG、可复现提示词、LLM 质性编码、硅基样本效度、可复现计量编程与 ESL 误报应对。",
    },
  });
}

export default function HocVienBaiVietPage() {
  return <AcademyHub initialSection="articles" />;
}
