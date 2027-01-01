import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/boolean", {
    vi: {
      title: "02. Boolean Lab — Auto-Fix, Biến thể Anh–Mỹ, PRESS 2015, A/B Diff & Seed Recall | Research Lab",
      description:
        "Xây dựng & tự động sửa lỗi chuỗi Boolean, quét biến thể Anh–Mỹ, so sánh A/B độ nhạy OpenAlex, kiểm định PRESS 2015, dịch 6 CSDL (PRISMA-S), kiểm định Seed Papers và Citation Snowballing.",
    },
    en: {
      title: "02. Boolean Lab — Auto-Fix, UK/US Variants, PRESS 2015, A/B Diff & Seed Recall | Research Lab",
      description:
        "Build, lint, and 1-click auto-fix Boolean strings, expand UK/US spelling variants, compare A/B query sensitivity on OpenAlex, run PRESS 2015 audit, export 6-DB PRISMA-S tables, Seed Recall & Snowballing.",
    },
    zh: {
      title: "02. Boolean 检索实验室 — 一键修复、英美拼写、PRESS 2015、A/B 对比与种子验证 | 科研实训实验室",
      description:
        "集成一键语法修复、英美拼写变体补全、OpenAlex 检索式 A/B 灵敏度对比、PRESS 2015 审计、6 库 PRISMA-S 表格导出、种子文献召回验证与引文滚雪球追踪。",
    },
  });
}

export default function ResearchLabBooleanPage() {
  return <MarketingLabApp initialLab="boolean" />;
}
