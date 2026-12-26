import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";

export const metadata: Metadata = {
  title: "Marketing Database Lab — 7 Bước Học Trắc Lượng Thư Mục | VNResearch Dictionary",
  description:
    "Phòng thực hành tương tác 7 bước về cơ sở dữ liệu Marketing: so sánh Scopus, WoS, EBSCO, Google Scholar, PoP; đọc hiểu 9 trường metadata; xuất thử CSV; nhật ký PRISMA-S và trắc nghiệm 10 câu.",
  alternates: {
    canonical: "/database-lab",
  },
  openGraph: {
    title: "Marketing Database Lab | VNResearch Dictionary",
    description:
      "Học qua tương tác 7 bước: 5 nguồn dữ liệu Marketing cốt lõi, 9 trường metadata, xuất thử CSV, nguồn mở OpenAlex/DOAJ/VJOL và trắc nghiệm 10 câu.",
    url: "https://vnresearch-dictionary.vercel.app/database-lab",
  },
};

export default function DatabaseLabRoute() {
  return <MarketingLabApp initialLab="database" />;
}
