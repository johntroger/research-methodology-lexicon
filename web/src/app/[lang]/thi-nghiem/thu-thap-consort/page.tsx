import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/thu-thap-consort", {
    vi: {
      title: "04. Mô phỏng Bẫy Hao hụt Chọn lọc, ITT vs. Complier & Lưu đồ CONSORT-SPI 2018 | Thí nghiệm KHXH",
      description:
        "Thực nghiệm cạm bẫy Differential Attrition (Zhou & Fishbach, 2016), so sánh ước lượng ITT với lọc mẫu sai và xuất lưu đồ CONSORT-SPI 2018 SVG.",
    },
    en: {
      title: "04. Selective Attrition Simulator, ITT vs. CACE & CONSORT-SPI 2018 SVG | Social Science Experiments",
      description:
        "Simulate differential dropout bias (Zhou & Fishbach, 2016) and post-treatment exclusion traps, compute Lee bounds, and download CONSORT-SPI 2018 flowcharts.",
    },
    zh: {
      title: "04. 差异化样本流失模拟、ITT 与依从者估计及 CONSORT-SPI 2018 流程图 | 社会科学实验",
      description:
        "动态演示随机化后选择性退出偏误与事后删样陷阱，计算 Lee 非参数边界并导出 CONSORT-SPI 2018 矢量流程图。",
    },
  });
}

export default function ExperimentStationConsortRoute() {
  return <SocialExperimentStudio initialStation="fielding-consort" />;
}
