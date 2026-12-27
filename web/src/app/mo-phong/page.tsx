import type { Metadata } from "next";
import ResearchSimulationLab from "@/components/ResearchSimulationLab";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/mo-phong", {
    vi: {
      title: "Mô phỏng Quy trình Nghiên cứu Khoa học Tương tác (6 Bước PLS-SEM) | VNEconomics",
      description:
        "Phòng mô phỏng tương tác giúp người mới làm nghiên cứu hình dung và thực hành từng bước từ đặt câu hỏi, chọn lý thuyết, hiệu chỉnh thang đo, lọc dữ liệu đến kiểm định PLS-SEM.",
    },
    en: {
      title: "Interactive Scientific Research Simulator (6-Step Empirical Workflow) | Research Ecosystem",
      description:
        "Hands-on interactive research simulator guiding first-time researchers step by step from research questions and theory modeling to scale adaptation, data cleaning, and PLS-SEM.",
    },
    zh: {
      title: "交互式科学研究全流程模拟（6 步实证与 PLS-SEM 演练） | 科研方法生态",
      description:
        "面向科研新手的交互式模拟实验室：从研究问题凝练、理论模型构建、量表修订、样本清洗到 PLS-SEM 检验与管理启示，全程动手演练。",
    },
  });
}

export default function ResearchSimulationRoute() {
  return <ResearchSimulationLab />;
}
