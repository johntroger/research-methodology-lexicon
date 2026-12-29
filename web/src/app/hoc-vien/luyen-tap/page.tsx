import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/luyen-tap", {
    vi: {
      title: "04. Luyện tập Câu hỏi Phương pháp Nghiên cứu, Bắt lỗi Reviewer 2 & Flashcards | Học viện",
      description:
        "Rèn phản xạ nghiên cứu khoa học qua 3 chế độ tương tác: 20 câu trắc nghiệm chẩn đoán chuẩn Q1 có giải thích sâu, 8 hồ sơ bắt lỗi phương pháp góc nhìn Reviewer 2 và 16 thẻ Flashcards ôn ngưỡng thống kê.",
    },
    en: {
      title: "04. Research Methodology Practice Quizzes, Reviewer-2 Flaw Spotter & Flashcards | Academy",
      description:
        "Sharpen methodological mastery across three active modes: 20 diagnostic Q1 multiple-choice questions with full rationales, 8 Reviewer-2 flaw-spotting manuscript cases, and 16 benchmark flashcards.",
    },
    zh: {
      title: "04. 科研方法题库、2 号审稿人挑错实训与统计阈值闪卡 | 科学研究方法学院",
      description:
        "提供三大交互训练模式：20 道附深度方法学解析的诊断选择题、8 个模拟顶刊审稿人的方法缺陷挑错案例以及 16 张核心统计阈值闪卡。",
    },
  });
}

export default function HocVienLuyenTapPage() {
  return <AcademyHub initialSection="practice" />;
}
