import type { Metadata } from "next";
import FounderProfilePage from "@/components/FounderProfilePage";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/founder", {
    vi: {
      title: "Admin & Founder: ThS. Trần Thanh Tùng | Research Methodology Lexicon",
      description:
        "Giới thiệu về Nhà sáng lập & Quản trị viên hệ thống Từ điển Thuật ngữ Phương pháp Nghiên cứu Khoa học (Research Methodology Lexicon) — ThS. Trần Thanh Tùng (ORCID: 0009-0003-9206-916X).",
    },
    en: {
      title: "Admin & Founder: Tran Thanh Tung, MSc | Research Methodology Ecosystem",
      description:
        "Academic profile of the Founder and Administrator of the Research Methodology Ecosystem — Tran Thanh Tung (ORCID: 0009-0003-9206-916X).",
    },
    zh: {
      title: "创始人与学术主编简介：Tran Thanh Tung | 科研方法生态系统",
      description:
        "科研方法生态系统创始人与学术主编 Tran Thanh Tung 学术简介（ORCID: 0009-0003-9206-916X）。",
    },
  });
}

export default function FounderPage() {
  return <FounderProfilePage />;
}
