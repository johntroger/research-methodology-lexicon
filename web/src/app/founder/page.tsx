import type { Metadata } from "next";
import FounderProfilePage from "@/components/FounderProfilePage";

export const metadata: Metadata = {
  title: "Admin & Founder: ThS. Trần Thanh Tùng | Research Methodology Lexicon",
  description:
    "Giới thiệu về Nhà sáng lập & Quản trị viên hệ thống Từ điển Thuật ngữ Phương pháp Nghiên cứu Khoa học (Research Methodology Lexicon) — ThS. Trần Thanh Tùng (ORCID: 0009-0003-9206-916X).",
  alternates: {
    canonical: "/founder"
  }
};

export default function FounderPage() {
  return <FounderProfilePage />;
}
