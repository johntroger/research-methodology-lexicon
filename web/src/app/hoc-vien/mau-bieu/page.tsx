import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/mau-bieu", {
    vi: {
      title: "07. Bộ Mẫu biểu Đề cương, Rubric Chống Desk-Reject & Hỏi đáp Bảo vệ Hội đồng | Học viện",
      description:
        "Tải miễn phí 5 mẫu tài liệu nghiên cứu (Đề cương, Dàn ý IMRaD Q1, Ma trận TCCM, Cover Letter, Ma trận R&R), chấm điểm sẵn sàng bằng Rubric 12 tiêu chí và luyện 10 câu hỏi bảo vệ khóa luận/luận văn/luận án.",
    },
    en: {
      title: "07. Proposal Templates, 12-Point Readiness Rubric & Viva Defense Q&A | Research Academy",
      description:
        "Download 5 Markdown templates (Research Proposal, Q1 IMRaD Skeleton, TCCM Matrix, Editor Cover Letter, Rebuttal Matrix), score manuscript readiness on a 12-item rubric, and rehearse 10 Viva defense questions.",
    },
    zh: {
      title: "07. 开题与投稿模板、12 项防拒稿自查量表与学位答辩模拟问答 | 科学研究方法学院",
      description:
        "一键导出 5 套标准化科研模板（开题报告、IMRaD 大纲、TCCM 矩阵、主编投稿信、R&R 回复信），使用 12 项自查量表评估完备度，并演练 10 道高频学位答辩评委质询。",
    },
  });
}

export default function HocVienMauBieuPage() {
  return <AcademyHub initialSection="templates" />;
}
