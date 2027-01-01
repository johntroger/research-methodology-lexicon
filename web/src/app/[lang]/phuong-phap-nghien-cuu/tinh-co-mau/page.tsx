import type { Metadata } from "next";
import ResearchMethodsHub from "@/components/research-methods/ResearchMethodsHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/phuong-phap-nghien-cuu/tinh-co-mau", {
    vi: {
      title: "Tính Cỡ mẫu & Công suất Thống kê chuẩn G*Power 3.1 (10 Thiết kế Q1) | Phương pháp NC",
      description:
        "Bộ tính cỡ mẫu và công suất thống kê trực tuyến cho 10 thiết kế Q1 (PLS-SEM, CB-SEM, RCT, ANOVA, DID, HLM, Logistic, Cochran, Mediation, Định tính) kèm cấu hình G*Power 3.1, đồ thị Power Curve và mã R/Python.",
    },
    en: {
      title: "G*Power 3.1 Sample Size & Statistical Power Suite (10 Q1 Designs) | Research Methods",
      description:
        "Interactive sample size, MDE sensitivity, and post-hoc power calculator across 10 Q1 designs (PLS-SEM, CB-SEM, RCT, ANOVA, DID, HLM, Logistic, Survey, Mediation, Qualitative) with G*Power 3.1 mapping and R/Python code.",
    },
    zh: {
      title: "G*Power 3.1 样本量与统计功效计算引擎（10 类 Q1 设计） | 研究方法中心",
      description:
        "支持 PLS-SEM、CB-SEM、RCT、ANOVA、DID、HLM、Logistic、抽样比例、中介效应与质性研究的在线样本量计算器，提供 G*Power 3.1 参数对照、功效曲线与 R/Python 代码。",
    },
  });
}

export default function TinhCoMauPage() {
  return <ResearchMethodsHub initialTab="power" />;
}
