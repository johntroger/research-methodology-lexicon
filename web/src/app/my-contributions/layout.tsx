import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đóng góp của tôi (My Contributions) | Research Methodology Lexicon",
  description:
    "Theo dõi lịch sử đề xuất thuật ngữ mới, chỉnh sửa học thuật và trạng thái kiểm duyệt cá nhân trên Từ điển Phương pháp Nghiên cứu Khoa học.",
  alternates: {
    canonical: "/my-contributions",
  },
};

export default function MyContributionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
