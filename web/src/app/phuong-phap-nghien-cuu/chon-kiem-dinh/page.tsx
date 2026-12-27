import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/chon-kiem-dinh", {
    vi: {
      title: "Cây Quyết định Chọn Kiểm định Thống kê & Định danh Nhân quả | Phương pháp NC",
      description:
        "Chọn đúng phép kiểm định thống kê trong 4 bước (t-test, Welch, Mann-Whitney, ANOVA, Logit, Ordinal, Poisson, Tobit, Cox, Staggered DID, 2SLS) kèm mã R, Stata, Python và câu báo cáo chuẩn APA 7.",
    },
    en: {
      title: "Statistical Test & Causal Identification Decision Tree | Research Methods",
      description:
        "Select the right statistical test in 4 steps (Welch t-test, Mann-Whitney, ANOVA, Logit, Ordinal, Count, Tobit, Cox, DID/2SLS) with R, Stata, Python code and APA 7 reporting templates.",
    },
    zh: {
      title: "统计检验与因果识别策略决策树 | 研究方法中心",
      description:
        "4 步匹配最佳统计检验方法（Welch t 检验、Mann-Whitney、ANOVA、Logit、有序回归、计数/Tobit/Cox、交错 DID/2SLS），提供 R/Stata/Python 代码与 APA 7 报告模板。",
    },
  });
}

export default function ChonKiemDinhPage() {
  return <ResearchMethodsHub initialTab="decision-tree" />;
}
