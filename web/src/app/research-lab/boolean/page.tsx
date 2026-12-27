import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/boolean", {
    vi: {
      title: "02. Boolean Lab — Dịch 6 CSDL, Kiểm định Seed Papers & Snowballing | Research Lab",
      description:
        "Xây dựng & kiểm lỗi AST chuỗi Boolean, dịch sang 6 CSDL (Scopus, WoS, PubMed, EBSCO, Dimensions, Google Scholar), kiểm định độ nhạy Seed Papers và Citation Snowballing trên OpenAlex.",
    },
    en: {
      title: "02. Boolean Lab — 6-DB Translator, Seed Paper Recall & Snowballing | Research Lab",
      description:
        "Build and lint Boolean strings, translate across 6 databases (Scopus, WoS, PubMed, EBSCO, Dimensions, Google Scholar), run gold-standard Seed Paper Recall checks, and perform citation snowballing on OpenAlex.",
    },
    zh: {
      title: "02. Boolean 检索实验室 — 6 库语法转换、种子文献验证与滚雪球追踪 | 科研实训实验室",
      description:
        "构建与校验布尔检索式，支持 6 大数据库语法互译、OpenAlex 实时检索、种子文献召回率验证及前向/后向引文滚雪球追踪。",
    },
  });
}

export default function ResearchLabBooleanPage() {
  return <MarketingLabApp initialLab="boolean" />;
}
