import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/dong-goi-q1", {
    vi: {
      title: "06. Bản thảo APA JARS-Quant, Định vị Tạp chí Q1 (/tap-chi) & Phòng vệ Reviewer 2 | Thí nghiệm KHXH",
      description:
        "Tự động soạn mục Methods & Results chuẩn APA JARS-Quant, đối chiếu quy chuẩn tạp chí thực nghiệm Q1/FT50 và tập dượt phản biện Reviewer 2.",
    },
    en: {
      title: "06. APA JARS-Quant Manuscript Draft, Q1 Journal Fit & Reviewer-2 Defense | Social Science Experiments",
      description:
        "Auto-draft JARS-Quant experimental Methods & Results prose, match Q1/FT50 target journals, and audit your study against classic Reviewer-2 critiques.",
    },
    zh: {
      title: "06. APA JARS-Quant 论文初稿生成、Q1 选刊匹配与审稿人答辩演练 | 社会科学实验",
      description:
        "自动撰写符合 JARS-Quant 规范的实验方法与结果段落，匹配学科顶刊审稿潜规则并演练六大核心实验质询答辩策略。",
    },
  });
}

export default function ExperimentStationManuscriptRoute() {
  return <SocialExperimentStudio initialStation="manuscript-q1" />;
}
