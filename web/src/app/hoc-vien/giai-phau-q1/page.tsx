import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/giai-phau-q1", {
    vi: {
      title: "06. Phòng Giải phẫu X-Ray Bài báo Q1 (6 Khuôn mẫu · 36 Trạm IMRaD · Tải Blueprint) | Học viện",
      description:
        "Phòng giải phẫu X-Ray bản thảo Q1 tương tác trên 6 khuôn mẫu (Khảo sát SEM, Kinh tế lượng DID/IV, Định tính Gioia, Tổng quan PRISMA, Thí nghiệm Đa nghiên cứu, Hỗn hợp fsQCA): so sánh văn mẫu Desk-Reject vs Q1, bảng biểu bắt buộc, bản đồ 15 phút của Tổng biên tập và tải khung .md.",
    },
    en: {
      title: "06. Q1 Manuscript X-Ray Dissection Studio (6 Genres · 36 IMRaD Stations · Export Blueprint) | Academy",
      description:
        "Interactive Q1 manuscript X-ray across 6 genres (Multi-Wave SEM, Causal Econometrics, Gioia Qualitative, PRISMA SLR, Multi-Study Experiments, Mixed/fsQCA) with Bad-vs-Good prose diffs, mandatory exhibits, 15-minute editor triage map, and Markdown blueprint export.",
    },
    zh: {
      title: "06. Q1 顶刊论文 X-Ray 解剖工作室（6 大范式 · 36 个 IMRaD 模块 · 骨架导出）| 科学研究方法学院",
      description:
        "覆盖 6 大顶刊范式（多波次 SEM、因果计量、Gioia 质性、PRISMA 系统综述、多研究行为实验、混合方法与 fsQCA）的交互式逐段解剖，提供拒稿 vs 录用范句对比、必备图表蓝图、主编 15 分钟初审路线图及一键导出骨架。",
    },
  });
}

export default function HocVienGiaiPhauQ1Page() {
  return <AcademyHub initialSection="anatomy" />;
}
