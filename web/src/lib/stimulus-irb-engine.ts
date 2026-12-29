import type { SupportedLanguage } from "@/lib/i18n";
import type {
  EthicsTradition,
  ExpTriText,
  SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import type { QuestionFlowOrder } from "@/lib/social-experiment-engine";

function pickTri(lang: SupportedLanguage, t: ExpTriText): string {
  if (lang === "zh") return t.zh;
  if (lang === "en") return t.en;
  return t.vi;
}

export type CellKey4 = "A0B0" | "A1B0" | "A0B1" | "A1B1";

export interface CellParityMetric {
  cell: CellKey4;
  tokenCount: number;
  estReadSeconds: number;
  lengthDeltaFromBasePct: number;
  demandLeakHits: string[];
}

const DEMAND_LEAK_PATTERNS = [
  "obviously",
  "clearly",
  "undoubtedly",
  "certainly",
  "manipulated",
  "hypothesis",
  "rõ ràng",
  "hiển nhiên",
  "chắc chắn là",
  "giả thuyết",
  "显然",
  "明显",
  "毋庸置疑",
];

function countTokens(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  if (/[\u4e00-\u9fff]/.test(trimmed)) {
    return (trimmed.match(/[\u4e00-\u9fff]|[A-Za-z0-9.%#-]+/g) || []).length;
  }
  return trimmed.split(/\s+/).length;
}

export function analyzeFourCellParity(
  stimuli: Record<CellKey4, string>,
): {
  metrics: CellParityMetric[];
  maxLengthDeltaPct: number;
  totalDemandHits: number;
  isBalanced: boolean;
} {
  const baseTokens = Math.max(1, countTokens(stimuli.A0B0));
  const keys: CellKey4[] = ["A0B0", "A1B0", "A0B1", "A1B1"];

  const metrics: CellParityMetric[] = keys.map((cell) => {
    const text = stimuli[cell] || "";
    const tok = countTokens(text);
    const isCjk = /[\u4e00-\u9fff]/.test(text);
    const estReadSeconds = Math.max(
      3,
      Math.round((tok / (isCjk ? 300 : 210)) * 60),
    );
    const deltaPct = (Math.abs(tok - baseTokens) / Math.max(tok, baseTokens, 1)) * 100;
    const lower = text.toLowerCase();
    const hits = DEMAND_LEAK_PATTERNS.filter((p) => lower.includes(p));
    return {
      cell,
      tokenCount: tok,
      estReadSeconds,
      lengthDeltaFromBasePct: deltaPct,
      demandLeakHits: hits,
    };
  });

  const maxLengthDeltaPct = Math.max(...metrics.map((m) => m.lengthDeltaFromBasePct));
  const totalDemandHits = metrics.reduce((acc, m) => acc + m.demandLeakHits.length, 0);

  return {
    metrics,
    maxLengthDeltaPct,
    totalDemandHits,
    isBalanced: maxLengthDeltaPct <= 25 && totalDemandHits === 0,
  };
}

export interface PipelineBlockItem {
  id: string;
  label: ExpTriText;
  status: "safe" | "warning";
}

export function buildQuestionnairePipeline(params: {
  flowOrder: QuestionFlowOrder;
  includesBehavioralDv: boolean;
  includesDebriefing: boolean;
}): PipelineBlockItem[] {
  const base: PipelineBlockItem[] = [
    {
      id: "consent",
      label: { vi: "1. IRB Consent", en: "1. IRB Consent", zh: "1. 知情同意" },
      status: "safe",
    },
    {
      id: "imc",
      label: { vi: "2. Sàng lọc IMC (Trước chia nhóm)", en: "2. Pre-Randomization IMC", zh: "2. 前置注意力筛查" },
      status: "safe",
    },
    {
      id: "stim",
      label: { vi: "3. Phân nhóm Mù & Stimulus", en: "3. Blind Random Stimulus", zh: "3. 盲法刺激呈现" },
      status: "safe",
    },
  ];

  const dvBlock: PipelineBlockItem = {
    id: "dv",
    label: params.includesBehavioralDv
      ? { vi: "DV Chính + Hành vi thực", en: "Primary DV + Behavioral", zh: "主因变量 + 真实行为" }
      : { vi: "DV Chính (Likert)", en: "Primary DV (Likert)", zh: "主因变量 (Likert)" },
    status: "safe",
  };
  const medBlock: PipelineBlockItem = {
    id: "med",
    label: { vi: "Biến Trung gian (M)", en: "Mediator (M)", zh: "中介机制 (M)" },
    status: params.flowOrder === "mediator-before-dv" ? "warning" : "safe",
  };
  const mcBlock: PipelineBlockItem = {
    id: "mc",
    label: { vi: "Manipulation & Realism Check", en: "Manipulation & Realism Check", zh: "操纵与真实感检验" },
    status: params.flowOrder === "mc-before-dv" ? "warning" : "safe",
  };
  const debriefBlock: PipelineBlockItem = {
    id: "debrief",
    label: { vi: "Giải mật IRB (Debriefing)", en: "Exit IRB Debriefing", zh: "事后解盲说明" },
    status: params.includesDebriefing ? "safe" : "warning",
  };

  if (params.flowOrder === "mc-before-dv") {
    return [...base, mcBlock, dvBlock, medBlock, debriefBlock];
  }
  if (params.flowOrder === "mediator-before-dv") {
    return [...base, medBlock, dvBlock, mcBlock, debriefBlock];
  }
  return [...base, dvBlock, medBlock, mcBlock, debriefBlock];
}

export function generateIrbConsentAndDebriefing(params: {
  lang: SupportedLanguage;
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  ethicsTradition: EthicsTradition;
  usesDeception: boolean;
  includesDebriefing: boolean;
}): string {
  const { lang, preset, customModel, ethicsTradition, usesDeception } = params;

  if (lang === "en") {
    return `# IRB Informed Consent, Funnel Debriefing & Ethics Protocol
**Study Title**: ${customModel.title}
**Disciplinary Ethics Norm**: ${
      ethicsTradition === "econ-no-deception"
        ? "Experimental Economics (STRICT ZERO-DECEPTION; Hertwig & Ortmann, 2001)"
        : ethicsTradition === "field-waiver"
          ? "Field Audit / Correspondence Study (IRB Waiver of Informed Consent)"
          : "Psychology / Consumer / Management (APA Standards 8.02, 8.07 & 8.08)"
    }

## 1. Participant Informed Consent Script (Pre-Randomization)
> "You are invited to participate in an academic decision-making study taking approximately 5-7 minutes. Your responses are completely anonymous and de-identified. Participation is voluntary and you may withdraw at any time without penalty.${
      ethicsTradition === "econ-no-deception"
        ? " All payoff rules and statistics displayed in this study are 100% truthful and binding."
        : ""
    }"

## 2. Pre-Randomization Screening & Attention Check (IMC)
- ${pickTri(lang, preset.attentionCheckImc)}

## 3. Funnel Debriefing & Exit Explanation (Bargh & Chartrand, 2000)
- **Suspicion Probe 1**: "What do you think this study was primarily investigating?"
- **Suspicion Probe 2**: "Did any detail of the scenario feel unusual or influence your answers?"
- **Ethical Debriefing**: ${
      usesDeception
        ? "This study used a mild cover story / simulated scenario to prevent demand bias. We clarify that all simulated statements were created strictly for research purposes. You have the right to withdraw your data now without losing compensation (APA 8.08)."
        : "No deception was used in this study. All rules and empirical statements were truthful. Thank you for contributing to scientific research."
    }`;
  }

  if (lang === "zh") {
    return `# IRB 知情同意书、漏斗式解盲与实验伦理协议
**研究标题**：${customModel.title}
**学科伦理规范**：${
      ethicsTradition === "econ-no-deception"
        ? "实验经济学零欺骗铁律（Hertwig & Ortmann, 2001）"
        : ethicsTradition === "field-waiver"
          ? "现场审计实验（需 IRB 知情同意豁免批准与最小负担原则）"
          : "心理学 / 消费者 / 管理学规范（APA 8.02、8.07 与 8.08 准则）"
    }

## 1. 知情同意书文本（随机分配前呈现）
> “诚邀您参与一项约 5-7 分钟的学术决策实验研究。您的所有作答均严格匿名去标识化，仅用于学术统计分析。您完全自愿参与，可随时无条件退出。${
      ethicsTradition === "econ-no-deception"
        ? "本实验中展示的所有激励报酬规则与统计数据均 100% 真实有效，绝无欺骗。"
        : ""
    }”

## 2. 随机分组前注意力筛查题（IMC）
- ${pickTri(lang, preset.attentionCheckImc)}

## 3. 漏斗式探测与事后伦理解盲（Bargh & Chartrand, 2000）
- **探测问题 1**：“您认为这项研究主要想考察什么问题？”
- **探测问题 2**：“实验材料中是否有任何细节让您感到异常或影响了您的选择？”
- **伦理解盲声明**：${
      usesDeception
        ? "为避免需求效应，本实验使用了轻度模拟情境或掩护故事。特此澄清所有模拟内容仅用于科研目的，您现在有权选择撤回数据且不影响您的既得报酬（APA 8.08）。"
        : "本研究未采用任何欺骗手段，全部信息与激励规则均真实透明。感谢您对社会科学研究的贡献！"
    }`;
  }

  return `# Hồ sơ Cam kết Đạo đức IRB, Giải mật Phễu & Kiểm soát Đánh lừa
**Tên nghiên cứu**: ${customModel.title}
**Chuẩn Đạo đức Ngành**: ${
    ethicsTradition === "econ-no-deception"
      ? "Kinh tế học Thực nghiệm (CẤM TUYỆT ĐỐI Deception — Hertwig & Ortmann, 2001)"
      : ethicsTradition === "field-waiver"
        ? "Thí nghiệm Hiện trường / Audit CV (Cần IRB Waiver of Informed Consent & giảm thiểu gánh nặng)"
        : "Tâm lý học / Marketing / Quản trị (Chuẩn APA 8.02, 8.07 & 8.08)"
  }

## 1. Kịch bản Đồng thuận Tham gia (IRB Informed Consent — Trước phân ngẫu nhiên)
> "Trân trọng mời bạn tham gia một nghiên cứu học thuật về hành vi ra quyết định (thời lượng 5-7 phút). Dữ liệu của bạn được ẩn danh hoàn toàn và chỉ dùng cho mục đích nghiên cứu khoa học. Bạn hoàn toàn tự nguyện và có quyền dừng bất kỳ lúc nào.${
    ethicsTradition === "econ-no-deception"
      ? " Mọi quy tắc trả thưởng và số liệu trình bày trong phiên này đều trung thực 100% và được thực thi đúng cam kết."
      : ""
  }"

## 2. Câu Sàng lọc Sự chú ý Trước Phân ngẫu nhiên (IMC)
- ${pickTri(lang, preset.attentionCheckImc)}

## 3. Quy trình Giải mật Phễu (Funnel Debriefing — Bargh & Chartrand, 2000)
- **Câu thăm dò 1**: "Theo bạn, nghiên cứu này đang tìm hiểu giả thuyết chính nào?"
- **Câu thăm dò 2**: "Có chi tiết nào trong tình huống khiến bạn nghi ngờ hoặc thay đổi câu trả lời không?"
- **Tuyên bố Giải mật (Exit Debriefing)**: ${
    usesDeception
      ? "Nghiên cứu có sử dụng kịch bản mô phỏng/che giấu nhẹ để tránh thiên kiến suy đoán. Chúng tôi xác nhận toàn bộ nội dung giả lập chỉ phục vụ học thuật. Bạn có quyền yêu cầu rút lại dữ liệu ngay lúc này mà vẫn giữ nguyên thù lao (APA 8.08)."
      : "Nghiên cứu hoàn toàn không sử dụng hình thức đánh lừa (No Deception). Mọi thông tin và quy tắc đều trung thực. Trân trọng cảm ơn sự đóng góp của bạn!"
  }`;
}
