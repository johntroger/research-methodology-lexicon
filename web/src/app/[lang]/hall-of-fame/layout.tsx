import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bảng Vinh danh Học giả (Hall of Fame) | Research Methodology Lexicon",
  description:
    "Vinh danh các học giả, giảng viên và nghiên cứu sinh có đóng góp nổi bật cho hệ thống Từ điển Thuật ngữ Phương pháp Nghiên cứu Khoa học.",
  alternates: {
    canonical: "/hall-of-fame",
  },
};

export default function HallOfFameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
