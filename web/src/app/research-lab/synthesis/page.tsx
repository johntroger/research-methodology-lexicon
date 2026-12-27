import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/synthesis", {
    vi: {
      title: "05. Synthesis Lab — Trắc lượng Thư mục Tức thì & Ma trận TCCM / ADO | Research Lab",
      description:
        "Phân tích trắc lượng thư mục tức thì trên trình duyệt (Bradford, Lotka, CAGR, Co-word, R Script), khớp xếp hạng tạp chí Q1/ABDC/ABS và lập Ma trận trích xuất bằng chứng TCCM/ADO/PICO.",
    },
    en: {
      title: "05. Synthesis Lab — Instant Bibliometrics & TCCM / ADO Evidence Matrix | Research Lab",
      description:
        "Browser-based instant bibliometrics (annual growth, Bradford's Law, Lotka's Law, co-word clusters, R bibliometrix script), journal tier matching, and structured TCCM/ADO/PICO evidence extraction matrix.",
    },
    zh: {
      title: "05. 证据合成与文献计量实验室 — 即时计量看板与 TCCM/ADO 矩阵 | 科研实训实验室",
      description:
        "浏览器端即时文献计量分析（年度增长、布拉德福定律、洛特卡定律、共词网络与 R 脚本）、期刊等级匹配及 TCCM/ADO/PICO 证据提取矩阵。",
    },
  });
}

export default function ResearchLabSynthesisPage() {
  return <MarketingLabApp initialLab="synthesis" />;
}
