import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AcademyHub from "@/components/academy/AcademyHub";
import {
  ACADEMY_BOOKS,
  getAcademyBookBySlug,
  getBookDisplayAuthors,
  getBookDisplayTitle,
  pickAcademyTri,
} from "@/lib/academy";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

interface BookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ACADEMY_BOOKS.map((book) => ({ slug: book.id }));
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getAcademyBookBySlug(slug);
  if (!book) {
    return buildLocalizedMetadata("/hoc-vien/sach", {
      vi: {
        title: "Thư viện Sách Phương pháp | Học viện Nghiên cứu",
        description: "Thư viện sách chuyên khảo phương pháp nghiên cứu khoa học.",
      },
      en: {
        title: "Methodology Book Library | Research Academy",
        description: "Canonical research methodology books and open textbooks.",
      },
      zh: {
        title: "研究方法学术书库 | 科学研究方法学院",
        description: "经典科学研究方法专著与开放获取教材库。",
      },
    });
  }

  return buildLocalizedMetadata(`/hoc-vien/sach/${book.id}`, {
    vi: {
      title: `${getBookDisplayTitle(book, "vi")} (${getBookDisplayAuthors(book, "vi")}, ${book.year}) | Thư viện Học viện`,
      description: pickAcademyTri("vi", book.summary),
    },
    en: {
      title: `${getBookDisplayTitle(book, "en")} (${getBookDisplayAuthors(book, "en")}, ${book.year}) | Research Library`,
      description: pickAcademyTri("en", book.summary),
    },
    zh: {
      title: `${getBookDisplayTitle(book, "zh")} (${getBookDisplayAuthors(book, "zh")}, ${book.year}) | 科学研究院书库`,
      description: pickAcademyTri("zh", book.summary),
    },
  });
}

export default async function HocVienSachDetailPage({
  params,
}: BookDetailPageProps) {
  const { slug } = await params;
  const book = getAcademyBookBySlug(slug);
  if (!book) {
    notFound();
  }
  return <AcademyHub initialSection="books" initialBookSlug={book.id} />;
}
