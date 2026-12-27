import type { Metadata } from "next";
import { fetchDatasetsCatalog } from "@/lib/datasets-catalog";
import OpenDatasetsPage from "@/components/OpenDatasetsPage";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Kho Dữ liệu Mở cho Nghiên cứu Khoa học (1.000+ Bộ dữ liệu Miễn phí) | VNResearch Dictionary",
  description:
    "Thư viện tra cứu song ngữ Việt–Anh hơn 1.000 bộ dữ liệu mở miễn phí, đã xác minh cho nghiên cứu Quản trị, Marketing, Hành vi tiêu dùng, Du lịch, Kinh tế, Tài chính, Nông nghiệp, Y tế, AI/NLP và chuyên sâu Việt Nam – ASEAN.",
  alternates: {
    canonical: "/data",
  },
  openGraph: {
    title: "Kho Dữ liệu Mở cho Nghiên cứu Khoa học (1.000+ Bộ dữ liệu) | VNResearch Dictionary",
    description:
      "Tra cứu song ngữ Việt–Anh hơn 1.000 bộ dữ liệu mở chuẩn Q1 về Business, Management, Marketing, Economics, Finance, AI/NLP, Social Science & chuyên sâu Việt Nam/ASEAN.",
    url: "https://vnresearch-dictionary.vercel.app/data",
  },
};

export default async function OpenDataRoute() {
  const initialData = await fetchDatasetsCatalog();
  return <OpenDatasetsPage initialData={initialData} />;
}
