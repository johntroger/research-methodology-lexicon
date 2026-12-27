import type { Metadata } from "next";
import { getLexiconStats } from "@/lib/data-loader";
import DictionaryApp from "@/components/DictionaryApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata(
    "/tra-cuu-tu-dien",
    {
      vi: {
        title: "Tra cứu Từ điển Thuật ngữ Phương pháp Nghiên cứu | Hệ sinh thái Phương pháp Nghiên cứu",
        description:
          "Tra cứu hơn 1.870 thuật ngữ và từ viết tắt phương pháp nghiên cứu khoa học chuẩn mực quốc tế song ngữ Anh - Việt, kèm công thức toán học, ngưỡng kiểm định Q1, cảnh báo bẫy phản biện và trích dẫn APA 7th / BibTeX.",
      },
      en: {
        title: "Research Methodology Lexicon | 1,870+ Q1 Academic Terms & Acronyms",
        description:
          "Search 1,870+ research methodology terms and statistical acronyms with mathematical formulas, Q1 empirical benchmarks, peer-review pitfall alerts, and APA 7th / BibTeX citations.",
      },
      zh: {
        title: "科研方法术语词典（英文原版） | 科研方法生态系统",
        description:
          "检索 1,870+ 国际 Q1 科研方法术语与缩写，含数学公式、实证检验阈值、审稿陷阱提示及 APA 7th / BibTeX 引用（当前词条正文以英文呈现）。",
      },
    },
    { includeZhAlternate: false }
  );
}

export default function DictionaryLookupPage() {
  const stats = getLexiconStats();

  return <DictionaryApp initialStats={stats} />;
}
