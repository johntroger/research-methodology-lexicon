import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/phan-tich-tuong-tac", {
    vi: {
      title: "05. Đồ thị Tương tác 2x2, Phân tích Floodlight (Johnson-Neyman) & Code R/SPSS/Stata/Python | Thí nghiệm KHXH",
      description:
        "Vẽ đồ thị Simple Slopes 2x2 và miền ý nghĩa Johnson-Neyman Floodlight trực tiếp, xuất bảng ANOVA APA 7 cùng code R, SPSS PROCESS, Stata và Python.",
    },
    en: {
      title: "05. 2x2 Interaction Plotter, Johnson-Neyman Floodlight & R/SPSS/Stata/Python Code | Social Science Experiments",
      description:
        "Plot 2x2 simple slopes and Johnson-Neyman floodlight regions interactively, generate APA 7 ANOVA tables, and export R, SPSS PROCESS, Stata, and Python syntax.",
    },
    zh: {
      title: "05. 2x2 交互效应图、Johnson-Neyman 泛光灯分析与四语言统计代码 | 社会科学实验",
      description:
        "交互绘制 2x2 简单斜率与连续调节泛光灯显著域，输出 APA 7 方差分析表及 R、SPSS PROCESS、Stata、Python 代码。",
    },
  });
}

export default function ExperimentStationInteractionRoute() {
  return <SocialExperimentStudio initialStation="interaction-code" />;
}
