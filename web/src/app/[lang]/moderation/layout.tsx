import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiểm duyệt Đóng góp (Moderation) | Research Methodology Lexicon",
  description:
    "Không gian thẩm định và kiểm duyệt các thuật ngữ, chỉnh sửa và đóng góp học thuật trước khi xuất bản lên Từ điển Phương pháp Nghiên cứu Khoa học.",
  alternates: {
    canonical: "/moderation",
  },
};

export default function ModerationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
