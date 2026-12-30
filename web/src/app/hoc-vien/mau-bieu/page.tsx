import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/mau-bieu", {
    vi: {
      title: "07. Xưởng 9 Mẫu biểu Nghiên cứu, Rubric 100 Điểm & Phòng Tập Bảo vệ 90s | Học viện",
      description:
        "Điền nhanh thông tin và tải miễn phí 9 mẫu chuẩn (Đề cương, IMRaD Q1, TCCM, Cover Letter, R&R, OSF PAP, IRB, CRediT + AI Disclosure, 12 Slide Bảo vệ), chấm điểm Rubric 12 tiêu chí và luyện 14 câu hỏi bảo vệ tính giờ 90 giây.",
    },
    en: {
      title: "07. 9 Customizable Research Templates, 100-Pt Rubric & 90s Mock Viva Studio | Academy",
      description:
        "Auto-fill and download 9 Markdown templates (Proposal, Q1 IMRaD, TCCM, Cover Letter, R&R, OSF PAP, IRB, CRediT + AI Disclosure, 12-Slide Deck), export a 12-item Readiness Audit, and rehearse 14 Viva questions under a 90s timer.",
    },
    zh: {
      title: "07. 9 套可定制科研模板、100 分自查量表与 90 秒答辩模拟工作室 | 科学研究方法学院",
      description:
        "在线填充并一键导出 9 套标准科研模板（开题、IMRaD、TCCM、投稿信、R&R、OSF 预注册、IRB、CRediT 与 AI 披露、12 页答辩大纲），导出 12 项自查报告并演练 14 道 90 秒限时答辩质询。",
    },
  });
}

export default function HocVienMauBieuPage() {
  return <AcademyHub initialSection="templates" />;
}
