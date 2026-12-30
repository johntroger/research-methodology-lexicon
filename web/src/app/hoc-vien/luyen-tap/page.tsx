import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/luyen-tap", {
    vi: {
      title: "04. Đấu trường Luyện tập Phương pháp Nghiên cứu (FSRS-6, Brier Score & Thi thử) | Học viện",
      description:
        "Đấu trường luyện tập phương pháp nghiên cứu khoa học chuẩn VNEconomics: Phiên hôm nay 10 câu, 20 câu trắc nghiệm hiệu chỉnh tự tin & Blitz 60s, 8 dạng bài tính thống kê sinh số mới, 8 hồ sơ bắt lỗi Reviewer 2, thẻ nhớ FSRS-6, kho câu sai giãn cách 3 ngày và thi thử tính giờ.",
    },
    en: {
      title: "04. Scientific Research Methodology Practice Arena (FSRS-6, Brier Score & Mock Exam) | Academy",
      description:
        "Evidence-based methodology training arena: Today's 10-Q adaptive session, confidence-calibrated Q1 MCQs & 60s Blitz, 8 seeded calculation problem generators, 8 Reviewer-2 flaw cases, FSRS-6 flashcards, 3-day spaced mistake vault, and timed mock exams.",
    },
    zh: {
      title: "04. 科研方法综合演练场（FSRS-6 记忆卡、Brier 自信校准与模拟考）| 科学研究方法学院",
      description:
        "基于认知科学打造的科研方法演练场：今日十题智能训练、自信度评估选择题与 60 秒速答、8 类新数字统计计算题、8 个审稿人挑错案例、FSRS-6 记忆卡、3 天间隔错题库及限时模拟考试。",
    },
  });
}

export default function HocVienLuyenTapPage() {
  return <AcademyHub initialSection="practice" />;
}
