import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/chon-kiem-dinh", {
    vi: {
      title: "Cây Quyết định 21 Phép Kiểm định Thống kê & Nhân quả Q1 | Phương pháp NC",
      description:
        "Chọn đúng trong 21 phép kiểm định Q1 (Welch, Mann-Whitney, LMM, Quantile, Mixed Logit, ZINB, Fractional Logit, RDD, 2SLS, DoubleML) — tự điền tên biến vào mã R/Stata/Python, Effect Size & mẫu câu APA 7.",
    },
    en: {
      title: "21-Test Q1 Statistical & Causal Decision Tree | Research Methods",
      description:
        "Pick the right Q1 statistical test across 21 methods (Welch, LMM, Quantile, Mixed Logit, ZINB, Fractional Logit, RDD, 2SLS, DoubleML) with live variable injection into R/Stata/Python code and APA 7 templates.",
    },
    zh: {
      title: "21 项 Q1 统计检验与因果识别决策树 | 研究方法中心",
      description:
        "4 步匹配 21 项 Q1 统计与因果检验（Welch、LMM、分位数、混合 Logit、ZINB、分数 Logit、RDD、2SLS、DoubleML），实时注入变量名生成 R/Stata/Python 代码与 APA 7 报告模板。",
    },
  });
}

export default function ChonKiemDinhPage() {
  return <ResearchMethodsHub initialTab="decision-tree" />;
}
