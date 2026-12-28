import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/kiem-toan-csv", {
    vi: {
      title: "Kiểm toán Dữ liệu CSV Cục bộ: VIF Thực, Harman CMB & Làm sạch 1 Chạm | Phương pháp NC",
      description:
        "Phòng Lab Kiểm toán CSV 100% trình duyệt (không gửi file lên máy chủ): chấm điểm sẵn sàng Q1, tính VIF thực, Harman Single-Factor CMB, làm sạch straightliners/trùng lặp, sparkline phân phối & xuất APA 7.",
    },
    en: {
      title: "Local CSV Forensic Auditor: Exact VIF, Harman CMB & 1-Click Cleaner | Research Methods",
      description:
        "100% browser-local CSV pre-analysis studio (zero server upload): Q1 readiness score, exact VIF matrix inversion, Harman CMB check, 1-click cleaning, distribution sparklines & APA 7 Table 1 export.",
    },
    zh: {
      title: "本地 CSV 数据法医级审计：精确 VIF、Harman CMB 与一键清洗 | 研究方法中心",
      description:
        "100% 浏览器本地运行的 CSV 预分析审计台（零上传）：Q1 数据就绪评分、精确 VIF、Harman 单因子检验、一键清洗敷衍与重复样本、迷你分布直方图与 APA 7 表格导出。",
    },
  });
}

export default function KiemToanCsvPage() {
  return <ResearchMethodsHub initialTab="csv" />;
}
