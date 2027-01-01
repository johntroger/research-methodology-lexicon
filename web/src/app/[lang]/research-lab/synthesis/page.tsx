import type { Metadata } from "next";
import MarketingLabApp from "@/components/marketing-lab/MarketingLabApp";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/research-lab/synthesis", {
    vi: {
      title: "05. Synthesis Lab — Trắc lượng Tức thì, Mạng Co-word SVG, Khớp /tap-chi & TCCM Gap | Research Lab",
      description:
        "Phân tích trắc lượng thư mục tức thì trên trình duyệt: Biểu đồ năm SVG, Mạng lưới đồng xuất hiện từ khóa SVG, Bradford + khớp xếp hạng Q1/ABDC/ABS từ /tap-chi, Lotka, Top Cited, Ma trận TCCM/ADO/PICO & Tự sinh Research Gap.",
    },
    en: {
      title: "05. Synthesis Lab — Instant Bibliometrics, Co-Word SVG, Journal Tier Match & TCCM Gap | Research Lab",
      description:
        "Browser-based instant bibliometrics studio: annual production SVG, interactive Co-Word Network SVG, Bradford's Law with live /tap-chi Q1/ABDC/ABS verification, Lotka's Law, Top Cited papers, and TCCM/ADO/PICO Gap Synthesis.",
    },
    zh: {
      title: "05. 证据合成与文献计量实验室 — 共词网络 SVG、期刊评级校验与 TCCM 空白分析 | 科研实训实验室",
      description:
        "浏览器端即时文献计量看板：年度发文 SVG 图、共词网络 SVG 图、布拉德福核心期刊自动校验（Q1/ABDC/ABS）、洛特卡作者榜、高被引文献与 TCCM/ADO/PICO 研究空白自动生成。",
    },
  });
}

export default function ResearchLabSynthesisPage() {
  return <MarketingLabApp initialLab="synthesis" />;
}
