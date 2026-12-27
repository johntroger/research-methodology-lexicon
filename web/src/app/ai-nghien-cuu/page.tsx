import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu", {
    vi: {
      title: "AI trong Nghiên cứu Khoa học | Công cụ, Prompt & Khai báo chuẩn Q1",
      description:
        "Trung tâm học thuật về ứng dụng AI có trách nhiệm trong nghiên cứu khoa học: Bản đồ 6 giai đoạn, 16 công cụ AI thẩm định, 10 mẫu prompt chống bịa nguồn và Trình tạo Khai báo AI chuẩn Q1.",
    },
    en: {
      title: "AI in Scientific Research Hub | Tools, Q1 Prompts & AI Disclosure",
      description:
        "Responsible AI hub for academic research: 6-stage workflow map, 16 vetted AI tools, 10 anti-hallucination prompt templates, and Q1 AI Disclosure generator (Elsevier, Springer, Wiley, APA).",
    },
    zh: {
      title: "AI 科研应用中心 | 学术工具、提示词与 Q1 合规声明",
      description:
        "负责任的 AI 科研应用中心：涵盖 6 阶段研究路线图、16 款精选学术 AI 工具、10 套防幻觉提示词模板及 Elsevier/Springer/Wiley/APA AI 使用声明生成器。",
    },
  });
}

export default function AiNghienCuuPage() {
  return <AiResearchHub />;
}
