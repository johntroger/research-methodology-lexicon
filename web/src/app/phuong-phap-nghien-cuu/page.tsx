import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";

export const metadata: Metadata = {
  title:
    "Phương pháp Nghiên cứu Khoa học (26 Phương pháp & Tác động AI) | Research Methodology Ecosystem",
  description:
    "Tổng hợp 26 phương pháp nghiên cứu phổ biến nhất thuộc 6 nhóm (Định lượng, Nhân quả, Định tính, Hỗn hợp, Tổng quan, Tính toán) kèm so sánh quy trình Truyền thống ↔ Khi tích hợp AI.",
  alternates: { canonical: "/phuong-phap-nghien-cuu" },
  openGraph: {
    title: "Phương pháp Nghiên cứu Khoa học & Tác động của AI",
    description:
      "Bộ gợi ý chọn phương pháp thông minh, so sánh song song 2 phương pháp và 26 trang hồ sơ chi tiết chuẩn Q1.",
    url: "https://vnresearch-dictionary.vercel.app/phuong-phap-nghien-cuu",
  },
};

export default function PhuongPhapNghienCuuPage() {
  return <ResearchMethodsHub />;
}
