import type { Metadata } from "next";
import JournalSearchPage from "@/components/JournalSearchPage";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/tap-chi", {
    vi: {
      title: "Tra cứu & Thẩm định Tạp chí Khoa học (Scopus, WoS, HĐGSNN, ABDC) | VNResearch Dictionary",
      description:
        "Cổng thông tin tra cứu và thẩm định tạp chí khoa học: Kiểm tra phân vị Scopus Q1–Q4, danh sách tạp chí bị loại khỏi Scopus (Discontinued), WoS Delisted, Hijacked Journals, xếp hạng ABDC và khung điểm HĐGSNN.",
    },
    en: {
      title: "Academic Journal Verification (Scopus, WoS, ABDC, HDGSNN) | Research Methodology Ecosystem",
      description:
        "Verify academic journals against Scopus Q1-Q4 quartiles, Scopus Discontinued lists, WoS Delisted, Hijacked Journals, ABDC rankings, and Vietnam HDGSNN scoring.",
    },
    zh: {
      title: "国际学术期刊核验（Scopus、WoS、ABDC） | 科研方法生态系统",
      description:
        "一站式查询与核验国际期刊：覆盖 Scopus Q1–Q4 分区、Scopus 剔除名单（Discontinued）、WoS 剔除期刊、劫持期刊预警与 ABDC 评级。",
    },
  });
}

export default function TapChiRoute() {
  return <JournalSearchPage />;
}
