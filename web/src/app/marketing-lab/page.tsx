import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";

export const metadata: Metadata = {
  title: "Thực hành Nghiên cứu Marketing (PCC Lab & Boolean Lab) | VNResearch Dictionary",
  description:
    "Không gian thực hành song ngữ Việt–Anh giúp xây dựng câu hỏi nghiên cứu Marketing theo khung JBI PCC, SPAR-4-SLR và ghép chuỗi tìm kiếm Boolean chuẩn Scopus (TITLE-ABS-KEY) & Web of Science (TS).",
  alternates: {
    canonical: "/marketing-lab",
  },
  openGraph: {
    title: "Marketing Research Lab (PCC Lab & Boolean Lab) | VNResearch Dictionary",
    description:
      "Thực hành khung JBI PCC và toán tử Boolean (OR, AND, NOT, W/n, NEAR/n) với 36 ví dụ Marketing, 65 thuật ngữ song ngữ và nhật ký tìm kiếm PRISMA-S.",
    url: "https://vnresearch-dictionary.vercel.app/marketing-lab",
  },
};

export default function MarketingLabPage() {
  return <MarketingLabApp />;
}
