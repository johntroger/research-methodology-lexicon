import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem", {
    vi: {
      title: "Phòng Thí nghiệm Khoa học Xã hội Thực chiến (6 Trạm & Đóng vai Kép Chuẩn Q1) | VNEconomics",
      description:
        "Không gian thiết kế, trải nghiệm đóng vai người tham gia và kiểm định thí nghiệm Khoa học Xã hội chuẩn tạp chí Q1: Libby Boxes, cỡ mẫu tương tác 16x, Ceteris Paribus, CONSORT-SPI 2018, đồ thị 2x2 / Floodlight và JARS-Quant.",
    },
    en: {
      title: "Social Science Experimentation Studio (6-Station Q1 Causal Workbench & Role-Play) | Research Ecosystem",
      description:
        "Interactive social-science experimental design lab with blind participant role-play, Libby Boxes, Simonsohn 16x interaction power, Ceteris Paribus stimulus diff, CONSORT-SPI 2018 attrition, 2x2 / Johnson-Neyman Floodlight, and JARS-Quant.",
    },
    zh: {
      title: "社会科学实验研究实战实验室（6 站全流程与受试者盲测沙盒） | 科研方法生态",
      description:
        "面向社会科学的交互式因果实验平台：集成受试者盲法分组体验、Libby Boxes 效度框图、16 倍交互样本量、刺激控制审计、CONSORT-SPI 2018 流程图、2x2 与泛光灯分析及 JARS-Quant 撰稿。",
    },
  });
}

export default function SocialExperimentMainRoute() {
  return <SocialExperimentStudio initialStation="causal-arc" />;
}
