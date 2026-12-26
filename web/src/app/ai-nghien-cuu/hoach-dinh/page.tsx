import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";

export const metadata: Metadata = {
  title: "Hoạch định AI theo Đề tài | AI trong Nghiên cứu Khoa học",
  description:
    "Nhập đề tài nghiên cứu để nhận lộ trình ứng dụng AI theo 6 giai đoạn, cảnh báo bảo mật IRB, gợi ý công cụ và prompt phù hợp chuẩn Q1.",
  alternates: { canonical: "/ai-nghien-cuu/hoach-dinh" },
  openGraph: {
    title: "Hoạch định AI theo Đề tài | Research Methodology Ecosystem",
    description:
      "Trợ lý hoạch định quy trình AI cá nhân hóa và bản đồ đèn giao thông 6 giai đoạn nghiên cứu.",
    url: "https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/hoach-dinh",
  },
};

export default function AiHoachDinhPage() {
  return <AiResearchHub initialTab="workflow" />;
}
