import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/sach", {
    vi: {
      title: "03. Sách Phương pháp Nghiên cứu Khoa học & Giáo trình Mở Kinh điển | Học viện Nghiên cứu",
      description:
        "Tuyển tập 16 đầu sách kinh điển và sách mở (Open-Access) về phương pháp nghiên cứu của Creswell, Saunders, Hair, Kline, Angrist, Cunningham, Yin, Braun & Clarke kèm chương trọng tâm và trích dẫn APA 7th / BibTeX.",
    },
    en: {
      title: "03. Canonical Research Methodology Textbooks & Open-Access Monographs | Research Academy",
      description:
        "Curated library of 16 seminal textbooks and legal open-access monographs (Creswell, Saunders, Hair, Kline, Angrist, Cunningham, Huntington-Klein, Yin, Braun & Clarke) with must-read chapters and 1-click APA 7th / BibTeX.",
    },
    zh: {
      title: "03. 科学研究方法经典教材与免费开放获取学术专著书库 | 科学研究方法学院",
      description:
        "精选横跨六大流派的 16 部方法学经典名著与合法免费开放获取专著（Creswell、Hair、Kline、Angrist、Cunningham、Yin 等），附必读章节导读与一键 APA 7th / BibTeX 引用。",
    },
  });
}

export default function HocVienSachPage() {
  return <AcademyHub initialSection="books" />;
}
