import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/khung-nhan-qua", {
    vi: {
      title: "01. Khung Nhân quả, Sơ đồ Libby Boxes & Kiến trúc Đa Nghiên cứu | Thí nghiệm KHXH",
      description:
        "Tách bạch tầng Khái niệm lý thuyết và tầng Vận hành thực nghiệm theo sơ đồ 5 liên kết Libby Boxes (2002) và xây dựng gói 4 Studies chuẩn tạp chí Q1.",
    },
    en: {
      title: "01. Causal Framing, Libby Boxes & Multi-Study Package | Social Science Experiments",
      description:
        "Map conceptual constructs to operational manipulations using the 5-link Libby Boxes validity framework and plan a 4-study Q1 experimental package.",
    },
    zh: {
      title: "01. 因果假设界定、Libby Boxes 效度框图与多实验架构 | 社会科学实验",
      description:
        "运用 Libby Boxes 五链路效度框架分离理论概念层与实验操作层，规划符合 Q1 顶刊标准的四实验递进论证链条。",
    },
  });
}

export default function ExperimentStationCausalRoute() {
  return <SocialExperimentStudio initialStation="causal-arc" />;
}
