import type { Metadata } from "next";
import AcademyHub from "@/components/academy/AcademyHub";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata("/hoc-vien/bai-viet", {
    vi: {
      title: "05. Chuyên san Bài viết Học thuật về Phương pháp Nghiên cứu Khoa học | Học viện",
      description:
        "Đọc toàn văn 8 chuyên khảo phương pháp luận thực chiến: xác lập Research Gap chuẩn Q1, phân biệt Trung gian vs Điều tiết, CB-SEM vs PLS-SEM, xử lý Nội sinh, kiểm soát CMB, Định tính Gioia và trả lời phản biện R&R.",
    },
    en: {
      title: "05. Scholarly Articles & Practical Guides on Research Methodology | Research Academy",
      description:
        "Read 8 full-text methodological essays covering Q1 Research Gaps, Mediation vs. Moderation, CB-SEM vs. PLS-SEM, Endogeneity Remedies, Common Method Bias, Qualitative Templates, R&R Strategy, and APA JARS-Quant.",
    },
    zh: {
      title: "05. 科学研究方法论深度专栏与 Q1 实证写作指南 | 科学研究方法学院",
      description:
        "全站直读 8 篇方法论深度长文：涵盖 Q1 研究空白构建、中介与调节辨析、CB-SEM 与 PLS-SEM 选择、内生性治理、共同方法偏差控制、质性三大范式与审稿回复艺术。",
    },
  });
}

export default function HocVienBaiVietPage() {
  return <AcademyHub initialSection="articles" />;
}
