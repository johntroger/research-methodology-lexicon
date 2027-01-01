import type { Metadata } from "next";
import AiResearchHub from "@/components/ai-research/AiResearchHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/ai-nghien-cuu/hoach-dinh", {
    vi: {
      title: "Hoạch định AI theo Đề tài | AI trong Nghiên cứu Khoa học",
      description:
        "Nhập đề tài nghiên cứu để nhận lộ trình ứng dụng AI theo 6 giai đoạn, cảnh báo bảo mật IRB, gợi ý công cụ và prompt phù hợp chuẩn Q1.",
    },
    en: {
      title: "AI Research Workflow Planner | AI in Scientific Research",
      description:
        "Generate a tailored 6-stage AI research roadmap with IRB privacy alerts, vetted tool pairings, and Q1-compliant prompt workflows.",
    },
    zh: {
      title: "课题 AI 研究路线规划 | AI 科研应用中心",
      description:
        "输入研究课题即可生成 6 阶段 AI 科研路线图、IRB 隐私合规提示与适配工具组合。",
    },
  });
}

export default function AiHoachDinhPage() {
  return <AiResearchHub initialTab="workflow" />;
}
