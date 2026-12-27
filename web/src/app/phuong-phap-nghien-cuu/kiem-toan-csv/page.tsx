import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/kiem-toan-csv", {
    vi: {
      title: "Kiểm toán Dữ liệu CSV cục bộ & Đề xuất Kiểm định Thống kê | Phương pháp NC",
      description:
        "Tải tệp CSV kiểm tra trực tiếp trên trình duyệt (100% bảo mật, không gửi lên máy chủ): phát hiện dữ liệu khuyết, độ lệch skewness/kurtosis, biến định tính/định lượng và gợi ý kiểm định phù hợp.",
    },
    en: {
      title: "Local CSV Data Profiler & Statistical Test Recommender | Research Methods",
      description:
        "Browser-local CSV auditing tool (zero server upload) that checks missingness, skewness, kurtosis, outliers, and recommends appropriate statistical tests.",
    },
    zh: {
      title: "本地 CSV 数据审计与统计检验推荐器 | 研究方法中心",
      description:
        "纯浏览器本地运行的 CSV 数据体检工具（数据不上传服务器），自动检测缺失值、偏度与峰度并推荐匹配的统计检验方法。",
    },
  });
}

export default function KiemToanCsvPage() {
  return <ResearchMethodsHub initialTab="csv" />;
}
