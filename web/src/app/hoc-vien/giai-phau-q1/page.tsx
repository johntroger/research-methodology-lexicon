import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/giai-phau-q1", {
    vi: {
      title: "06. Giải phẫu X-Ray Cấu trúc Bài báo Quốc tế Chuẩn Q1 (IMRaD) | Học viện Nghiên cứu",
      description:
        "Phân tích từng phần cấu trúc IMRaD trên 4 khuôn mẫu bài báo Q1 (Khảo sát/SEM, Kinh tế lượng DID/IV, Định tính Quy nạp Gioia, Tổng quan Hệ thống PRISMA/SPAR-4-SLR) kèm văn mẫu tiếng Anh và cảnh báo Desk-Reject.",
    },
    en: {
      title: "06. X-Ray Anatomy of Q1 Empirical & Systematic Review Manuscripts | Research Academy",
      description:
        "Section-by-section IMRaD dissection across 4 Q1 genres (Multi-wave SEM, Causal Econometrics, Inductive Qualitative Gioia, and PRISMA/SPAR-4-SLR Reviews) with model prose and desk-reject red flags.",
    },
    zh: {
      title: "06. Q1 国际顶刊论文 IMRaD 结构 X-Ray 逐段解剖 | 科学研究方法学院",
      description:
        "针对多波次 SEM、因果计量（DID/IV）、Gioia 归纳质性与 PRISMA/SPAR-4-SLR 系统综述四类顶刊范式，逐节剖析篇幅预算、英文范句、审稿高分点与初审拒稿红线。",
    },
  });
}

export default function HocVienGiaiPhauQ1Page() {
  return <AcademyHub initialSection="anatomy" />;
}
