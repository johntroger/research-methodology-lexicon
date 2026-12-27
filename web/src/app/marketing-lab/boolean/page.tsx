import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/marketing-lab/boolean", {
    vi: {
      title: "02. Boolean Lab · Kiểm lỗi AST & Chạy thử OpenAlex 250M+ bài | Thực hành Marketing",
      description:
        "Ghép và kiểm lỗi cú pháp chuỗi tìm kiếm Boolean chuẩn Scopus (TITLE-ABS-KEY) và Web of Science (TS), chạy thử trực tiếp trên hơn 250 triệu bài báo OpenAlex.",
    },
    en: {
      title: "02. Boolean Lab · AST Linter & Live OpenAlex Search | Marketing Lab",
      description:
        "Build and lint Scopus (TITLE-ABS-KEY) and Web of Science (TS) Boolean queries with an AST validator and live OpenAlex search across 250M+ works.",
    },
    zh: {
      title: "02. Boolean 检索 · AST 语法检查与 OpenAlex 实时检索 | 营销研究实验室",
      description:
        "构建并校验 Scopus（TITLE-ABS-KEY）与 Web of Science（TS）布尔检索式，并直接在 2.5 亿+ OpenAlex 文献库中实时测试命中数。",
    },
  });
}

export default function MarketingLabBooleanPage() {
  return <MarketingLabApp initialLab="boolean" />;
}
