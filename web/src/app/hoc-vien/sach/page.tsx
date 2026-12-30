import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/sach", {
    vi: {
      title:
        "03. Sàn Sách Phương pháp Nghiên cứu, Tủ sách Cá nhân & Kho OER (24 Sách) | Học viện Nghiên cứu",
      description:
        "Thư viện 24 đầu sách kinh điển & giáo trình mở 0đ (Creswell, Saunders, Hair, Kline, Angrist, Cunningham, Yin, Nguyễn Văn Tuấn, Vũ Cao Đàm, R4DS, OpenStax), Tủ sách cá nhân, Nhiệm vụ đọc hằng ngày, Giỏ trích dẫn APA/BibTeX và 12 kho OER toàn cầu.",
    },
    en: {
      title:
        "03. Research Methodology Book Library, Personal Bookshelf & OER Directory (24 Books) | Research Academy",
      description:
        "Curated library of 24 seminal textbooks & legal open-access monographs (Creswell, Hair, Kline, Angrist, Cunningham, Yin, Wickham, OpenStax), Personal Bookshelf with Daily Reading Quests, batch APA 7th / BibTeX Cart, and 12 global OER repositories.",
    },
    zh: {
      title:
        "03. 科学研究方法专著书库、个人精读书架与开放教材目录（24 部）| 科学研究方法学院",
      description:
        "精选 24 部方法学经典专著与合法免费开放教材（Creswell、Hair、Kline、Angrist、Cunningham、Yin、R4DS、OpenStax 等），内置个人书架、每日阅读打卡、批量 APA 7th / BibTeX 引文清单与 12 大全球 OER 书库。",
    },
  });
}

export default function HocVienSachPage() {
  return <AcademyHub initialSection="books" />;
}
