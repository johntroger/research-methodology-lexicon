import type { Metadata } from "next";
import SocialExperimentStudio from "@/components/experiment-lab/SocialExperimentStudio";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/thi-nghiem/kich-thich-irb", {
    vi: {
      title: "03. Xưởng Tác nhân Kích thích Ceteris Paribus, Đóng vai Đáp viên & Đạo đức IRB | Thí nghiệm KHXH",
      description:
        "Kiểm toán từng từ khác biệt giữa kịch bản Điều trị và Đối chứng, sắp xếp vị trí Manipulation Check chuẩn Hauser (2018) và kiểm tra quy tắc cấm nói dối (No-Deception).",
    },
    en: {
      title: "03. Ceteris Paribus Stimulus Diff Studio, Participant Role-Play & IRB Ethics | Social Science Experiments",
      description:
        "Audit word-by-word vignette parity across conditions, sequence manipulation checks post-DV, test blind participant sessions, and verify IRB / No-Deception norms.",
    },
    zh: {
      title: "03. 刺激材料逐词控制比对、受试者盲测沙盒与 IRB 伦理审查 | 社会科学实验",
      description:
        "逐词高亮审计实验组与对照组刺激文本控制度，优化操纵检验测量顺序并核查心理学解盲与经济学零欺骗规范。",
    },
  });
}

export default function ExperimentStationStimulusRoute() {
  return <SocialExperimentStudio initialStation="stimulus-irb" />;
}
