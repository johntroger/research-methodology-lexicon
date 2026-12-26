import type { Metadata } from "next";
import { getAllTerms, getAllAcronyms } from "@/lib/data-loader";
import DictionaryApp from "@/components/DictionaryApp";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tra cứu Từ điển Thuật ngữ Phương pháp Nghiên cứu | Hệ sinh thái Phương pháp Nghiên cứu",
  description:
    "Tra cứu hơn 1.870 thuật ngữ và từ viết tắt phương pháp nghiên cứu khoa học chuẩn mực quốc tế song ngữ Anh - Việt, kèm công thức toán học, ngưỡng kiểm định Q1, cảnh báo bẫy phản biện và trích dẫn APA 7th / BibTeX.",
  alternates: {
    canonical: "/tra-cuu-tu-dien",
  },
};

export default function DictionaryLookupPage() {
  const terms = getAllTerms();
  const acronyms = getAllAcronyms();

  return (
    <DictionaryApp
      initialTerms={terms}
      initialAcronyms={acronyms}
    />
  );
}
