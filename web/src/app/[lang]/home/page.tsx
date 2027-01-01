import type { Metadata } from "next";
import LandingHomePage from "@/components/LandingHomePage";
import { getLexiconStats } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "Hệ sinh thái Phương pháp Nghiên cứu Khoa học | Research Methodology Ecosystem",
  description:
    "Nền tảng mở về Phương pháp Nghiên cứu Khoa học chuẩn mực quốc tế: Tra cứu Từ điển Thuật ngữ Q1, Thẩm định Tạp chí Scopus/WoS/HĐGSNN và Kho Dữ liệu Mở.",
  alternates: {
    canonical: "/"
  }
};

export default function HomeIntroPage() {
  const stats = getLexiconStats();
  return <LandingHomePage initialStats={stats} />;
}
