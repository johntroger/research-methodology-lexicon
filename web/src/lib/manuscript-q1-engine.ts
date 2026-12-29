import type { SupportedLanguage } from "@/lib/i18n";
import type {
  EthicsTradition,
  ExpTriText,
} from "@/lib/social-experiment-presets";
import type {
  QuestionFlowOrder,
  Reviewer2Challenge,
} from "@/lib/social-experiment-engine";

function pickTri(lang: SupportedLanguage, t: ExpTriText): string {
  if (lang === "zh") return t.zh;
  if (lang === "en") return t.en;
  return t.vi;
}

export interface JarsQuantCheckItem {
  id: string;
  section: "Method" | "Results" | "Open Science";
  label: ExpTriText;
  passed: boolean;
}

export function evaluateJarsQuantChecklist(params: {
  isPowered: boolean;
  passesCeterisParibus: boolean;
  flowOrder: QuestionFlowOrder;
  dropMcFailures: boolean;
  hasDifferentialAttrition: boolean;
  includesBehavioralDv: boolean;
  includesDebriefing: boolean;
  usesDeception: boolean;
  ethicsTradition: EthicsTradition;
}): {
  items: JarsQuantCheckItem[];
  passedCount: number;
  compliancePct: number;
} {
  const econDeceptionViolation =
    params.ethicsTradition === "econ-no-deception" && params.usesDeception;

  const items: JarsQuantCheckItem[] = [
    {
      id: "jars-power",
      section: "Method",
      label: {
        vi: "Báo cáo phân tích lực thống kê tiên nghiệm (A-priori Power >= 80% tính quy tắc tương tác)",
        en: "A-priori power analysis reported (>= 80% accounting for interaction variance)",
        zh: "报告先验统计功效分析（考虑交互方差法则且功效 >= 80%）",
      },
      passed: params.isPowered,
    },
    {
      id: "jars-ceteris",
      section: "Method",
      label: {
        vi: "Kịch bản kích thích cân bằng Ceteris Paribus (chênh lệch từ <= 25%, không nhiễu cấu trúc)",
        en: "Stimuli verified for Ceteris Paribus parity (length delta <= 25%, clean construct manipulation)",
        zh: "刺激材料通过 Ceteris Paribus 控制核验（篇幅差 <= 25%）",
      },
      passed: params.passesCeterisParibus,
    },
    {
      id: "jars-mc-order",
      section: "Method",
      label: {
        vi: "Đặt Manipulation Check sau biến phụ thuộc chính (chuẩn Hauser et al., 2018)",
        en: "Manipulation checks sequenced post-DV to prevent demand sensitization (Hauser et al., 2018)",
        zh: "操纵检验置于主因变量之后（遵循 Hauser et al., 2018 规范）",
      },
      passed: params.flowOrder === "dv-first",
    },
    {
      id: "jars-ethics",
      section: "Method",
      label: {
        vi: "Tuân thủ đạo đức IRB / Debriefing & quy tắc cấm Deception (nếu thuộc ngành Kinh tế)",
        en: "Complies with IRB Debriefing (APA 8.08) and Economics Zero-Deception policy",
        zh: "符合 IRB 解盲规范及实验经济学零欺骗铁律",
      },
      passed: !econDeceptionViolation && (!params.usesDeception || params.includesDebriefing),
    },
    {
      id: "jars-beh-dv",
      section: "Method",
      label: {
        vi: "Tích hợp ít nhất 1 biến hành vi thực hoặc tương thích khuyến khích (Consequential DV)",
        en: "Includes at least one consequential behavioral or incentive-compatible outcome",
        zh: "至少包含 1 项真实行为或激励相容因变量指标",
      },
      passed: params.includesBehavioralDv,
    },
    {
      id: "jars-attrition",
      section: "Results",
      label: {
        vi: "Lưu đồ CONSORT-SPI 2018 & kiểm định Chi-square không có hao hụt chọn lọc giữa các nhánh",
        en: "CONSORT-SPI 2018 participant flow & non-significant cross-arm differential attrition",
        zh: "报告 CONSORT-SPI 流程图且组间无显著差异化样本流失",
      },
      passed: !params.hasDifferentialAttrition,
    },
    {
      id: "jars-itt",
      section: "Results",
      label: {
        vi: "Bảo toàn ước lượng chính Intention-to-Treat (không xóa hậu nghiệm người trượt MC)",
        en: "Full-sample Intention-to-Treat (ITT) preserved without asymmetric post-treatment drops",
        zh: "主模型坚持完整随机样本 ITT 估计（未事后删去操纵检验失败者）",
      },
      passed: !params.dropMcFailures,
    },
    {
      id: "jars-effect-ci",
      section: "Results",
      label: {
        vi: "Báo cáo đầy đủ F, df, p chính xác, partial eta2, Cohen's d & 95% CI cho từng Simple Effect",
        en: "Exact F, df, p-values, partial eta2, Cohen's d, and 95% CIs reported for all contrasts",
        zh: "完整报告精确 F、df、p 值、偏 eta2、Cohen's d 与 95% 置信区间",
      },
      passed: true,
    },
    {
      id: "jars-prereg",
      section: "Open Science",
      label: {
        vi: "Có hồ sơ Tiền đăng ký (AsPredicted / OSF / AEA PAP) & mã hạt giống Random Seed",
        en: "Preregistration protocol (AsPredicted / OSF / AEA PAP) & reproducible randomization seed",
        zh: "附带预注册协议（AsPredicted / OSF / AEA）与可复现随机化种子",
      },
      passed: true,
    },
    {
      id: "jars-code",
      section: "Open Science",
      label: {
        vi: "Đính kèm mã nguồn tái lập hoàn chỉnh (R / SPSS / Stata / Python) cho gói bình duyệt",
        en: "Complete replication script (R / SPSS / Stata / Python) archived for peer review",
        zh: "附带完整可复现统计代码（R / SPSS / Stata / Python）供同行评审核验",
      },
      passed: true,
    },
  ];

  const passedCount = items.filter((i) => i.passed).length;
  const compliancePct = Math.round((passedCount / items.length) * 100);
  return { items, passedCount, compliancePct };
}

export function buildRebuttalMatrixMarkdown(
  challenges: Reviewer2Challenge[],
  lang: SupportedLanguage,
): string {
  const header =
    lang === "zh"
      ? "| # | 状态 | 2 号审稿人质询要点 | Q1 规范答辩与补充实验策略 |"
      : lang === "en"
        ? "| # | Status | Reviewer-2 Critique | Q1 Rebuttal & Methodological Defense |"
        : "| # | Trạng thái | Chất vấn từ Reviewer 2 | Chiến lược Phản hồi & Bổ sung Chuẩn Q1 |";

  const rows = challenges.map((ch, i) => {
    const badge = ch.status === "guarded" ? "GUARDED" : "ACTION NEEDED";
    return `| ${i + 1} | **${badge}** | ${pickTri(lang, ch.critique)} | ${pickTri(lang, ch.rebuttalStrategy)} |`;
  });

  return `## Point-by-Point Experimental Reviewer-2 Rebuttal Matrix\n\n${header}\n| :-: | :-: | :--- | :--- |\n${rows.join("\n")}`;
}
