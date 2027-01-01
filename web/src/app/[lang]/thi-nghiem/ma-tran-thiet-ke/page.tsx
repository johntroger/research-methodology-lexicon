import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/ma-tran-thiet-ke", {
    vi: {
      title: "02. Ma trận Giai thừa 2x2, Quy tắc Cỡ mẫu Tương tác 16x & Tiền đăng ký AsPredicted | Thí nghiệm KHXH",
      description:
        "Tính cỡ mẫu thí nghiệm theo định lý tương tác suy giảm 16x (Simonsohn), đối chiếu Between vs. Within-Subjects Latin Square và xuất hồ sơ AsPredicted / OSF.",
    },
    en: {
      title: "02. 2x2 Factorial Matrix, 16x Interaction Power & AsPredicted Preregistration | Social Science Experiments",
      description:
        "Calculate factorial sample sizes under Simonsohn's 4x/16x interaction power rule, compare Between vs. Within-Subjects designs, and export AsPredicted protocols.",
    },
    zh: {
      title: "02. 2x2 因子设计矩阵、16 倍交互样本量计算与 AsPredicted 预注册 | 社会科学实验",
      description:
        "基于衰减型交互效应 16 倍方差法则测算样本量，对比被试间与拉丁方被试内设计，并一键导出八项预注册方案。",
    },
  });
}

export default function ExperimentStationMatrixRoute() {
  return <SocialExperimentStudio initialStation="design-matrix" />;
}
