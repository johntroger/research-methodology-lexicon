import type { TriText } from "./academy-types-roadmap.ts";
import {
  Q1_PAPER_ANATOMY_TRACKS,
  type Q1AnatomyBlock,
  type Q1AnatomyGenreId,
  type Q1PaperAnatomyTrack,
} from "./academy-articles-anatomy-templates.ts";

export type ExtendedQ1GenreId =
  | Q1AnatomyGenreId
  | "multi-study-exp"
  | "mixed-fsqca";

export interface Q1WordBudgetSlice {
  code: string;
  label: TriText;
  pct: number;
  colorClass: string;
}

export interface Q1MandatoryExhibit {
  code: string;
  title: TriText;
  purpose: TriText;
}

export interface Q1ProseDiffExample {
  sectionIndex: number;
  badDraftEn: string;
  goodQ1En: string;
  diagnosis: TriText;
}

export interface Q1EditorTriageStep {
  minuteWindow: string;
  focusArea: TriText;
  editorQuestion: TriText;
  survivalRule: TriText;
}

export interface ExtendedQ1AnatomyTrack {
  id: ExtendedQ1GenreId;
  code: string;
  label: TriText;
  shortLabel: TriText;
  targetOutlets: string;
  totalWordRange: string;
  relatedLabHref: string;
  relatedLabLabel: TriText;
  wordShares: Q1WordBudgetSlice[];
  requiredExhibits: Q1MandatoryExhibit[];
  proseDiffs: Q1ProseDiffExample[];
  blocks: Q1AnatomyBlock[];
}

export const EDITOR_15MIN_TRIAGE_STEPS: Q1EditorTriageStep[] = [
  {
    minuteWindow: "00–02 min",
    focusArea: {
      vi: "Tiêu đề, Tóm tắt (Abstract) & Độ khớp Tạp chí",
      en: "Title, Abstract & Journal Scope Fit",
      zh: "标题、摘要与期刊定位匹配度",
    },
    editorQuestion: {
      vi: "Bài này có đặt ra một câu đố lý thuyết (theoretical puzzle) quan trọng với độc giả tạp chí này không, hay chỉ là báo cáo tình huống địa phương?",
      en: "Does this pose a compelling theoretical puzzle for our readership, or is it merely a local descriptive report?",
      zh: "本文是否针对本刊读者关心的核心理论谜题展开对话，抑或只是缺乏理论增量的地方性描述报告？",
    },
    survivalRule: {
      vi: "Câu 1–2 của Abstract phải nêu rõ Lý thuyết nền + Thiết kế/Cỡ mẫu N + Phát hiện cơ chế chính.",
      en: "Sentences 1–2 of the Abstract must declare Theory + Rigorous Design/N + Core Mechanism Finding.",
      zh: "摘要前两句必须亮出核心理论透镜、严谨研究设计与样本量 N，以及核心机制发现。",
    },
  },
  {
    minuteWindow: "02–05 min",
    focusArea: {
      vi: "3 Trang Đầu của Mở bài (Hook & 3 Đóng góp)",
      en: "First 3 Pages of Introduction (Hook & Contributions)",
      zh: "引言前三页（研究切入与三点明确贡献）",
    },
    editorQuestion: {
      vi: "Tác giả có thách thức giả định nào của dòng tài liệu trước không? 3 đóng góp cuối Mở bài có thực sự mới hay chỉ là 'chưa ai làm ở nước X'?",
      en: "Which prior assumption is challenged? Are the closing contributions genuinely theoretical rather than 'never tested in Country X'?",
      zh: "作者挑战了前人文献的哪项隐含假设？结尾三点贡献是否真正推进了理论而非“某地尚未有人检验”？",
    },
    survivalRule: {
      vi: "Dùng cấu trúc Hook -> Tension -> Theoretical Gap -> 3 Numbered Contributions gọi tên rõ dòng tài liệu.",
      en: "Structure the intro as Hook -> Tension -> Theoretical Gap -> 3 Numbered Contributions naming exact streams.",
      zh: "严格遵循“现象切入 -> 理论张力 -> 核心缺口 -> 三条编号贡献”结构并点名对话文献流。",
    },
  },
  {
    minuteWindow: "05–09 min",
    focusArea: {
      vi: "Phương pháp, Định danh Nhân quả & Bảng Kết quả",
      en: "Methods Rigor, Identification & Main Exhibits",
      zh: "研究方法严谨性、因果识别与核心图表",
    },
    editorQuestion: {
      vi: "Thiết kế có kiểm soát nội sinh / CMB / cỡ mẫu tương tác không? Các Bảng và Hình có tự giải thích được mà không cần đọc hết chữ không?",
      en: "Are endogeneity, CMB, and power properly addressed? Do tables and figures stand on their own?",
      zh: "设计是否控制了内生性、同源偏差与统计功效？核心图表是否具备自明性？",
    },
    survivalRule: {
      vi: "Đảm bảo có kiểm định độ vững (Robustness / Sensitivity / Placebo / PLSpredict) và đủ khoảng tin cậy 95%.",
      en: "Include formal robustness checks (Placebo, Sensitivity, PLSpredict, or alternative estimators) with 95% CIs.",
      zh: "务必配备正式稳健性检验（安慰剂、敏感性边界、PLSpredict 或替换估计量）及 95% 置信区间。",
    },
  },
  {
    minuteWindow: "09–12 min",
    focusArea: {
      vi: "Tài liệu Tham khảo & Đối thoại Tạp chí Mục tiêu",
      en: "Reference Currency & Target-Journal Conversation",
      zh: "参考文献时效性与目标期刊学术对话",
    },
    editorQuestion: {
      vi: "Danh mục tài liệu có trích dẫn 3–5 bài gần nhất (2022–2026) của chính tạp chí đang nộp và các tạp chí đầu ngành không? Có dấu hiệu trích dẫn ảo không?",
      en: "Does the paper engage 3–5 recent articles (2022–2026) in the target journal and top peers, with zero hallucinated DOIs?",
      zh: "参考文献是否对话了目标期刊近年的 3–5 篇最新文章，且完全不存在虚假或过时引文？",
    },
    survivalRule: {
      vi: "Cập nhật tối thiểu 30–40% tài liệu trong 5 năm gần nhất và xác thực sống 100% DOI.",
      en: "Keep 30–40% of citations within the past 5 years and verify 100% of DOIs live.",
      zh: "确保 30%–40% 引文来自近五年，并 100% 核验所有 DOI 真实有效。",
    },
  },
  {
    minuteWindow: "12–15 min",
    focusArea: {
      vi: "Quyết định: Desk-Reject hay Gửi Bình duyệt (Under Review)",
      en: "Verdict: Desk-Reject vs. Send Out for Peer Review",
      zh: "主编裁决：初审拒稿（Desk-Reject）或送外审",
    },
    editorQuestion: {
      vi: "Nếu gửi cho 2–3 phản biện khó tính nhất trong ngành, bài này có ít nhất 50% cơ hội nhận Major Revision (R&R) không?",
      en: "If sent to 2–3 demanding reviewers, does this manuscript have a realistic shot at earning a Major Revision?",
      zh: "若送交领域内 2–3 位严苛审稿人，该稿件是否具备获得大修（R&R）的扎实潜力？",
    },
    survivalRule: {
      vi: "Thảo luận (Discussion) phải quay lại trả lời đúng 3 đóng góp đã hứa ở Mở bài và khai báo trung thực Hạn chế.",
      en: "Discussion must symmetrically deliver on every contribution promised in the Introduction with honest Limitations.",
      zh: "讨论章节须与引言承诺的三点贡献一一呼应，并坦诚界定研究局限。",
    },
  },
];

/* ─────────────── 2 New Modern Q1 Genres (05 & 06) ─────────────── */

const NEW_Q1_GENRES: Q1PaperAnatomyTrack[] = [
  {
    id: "quant-sem" as Q1AnatomyGenreId, // overridden below in ExtendedQ1AnatomyTrack
    label: {
      vi: "Bài Thí nghiệm Hành vi Đa nghiên cứu (Multi-Study Experiments)",
      en: "Multi-Study Behavioral Experiments (JM / JCR / JCP / OBHDP)",
      zh: "多研究行为实验顶刊范式（JM / JCR / OBHDP）",
    },
    targetOutlets: "Journal of Marketing · JCR · JCP · OBHDP · JESP",
    totalWordRange: "9,000 – 11,500 words (4–6 Studies)",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Chuỗi Đa nghiên cứu (Field + Lab + Mechanism)",
          en: "Multi-Study Package Abstract (Field + Lab + Mechanism)",
          zh: "多研究实验链条高密度摘要",
        },
        wordBudget: "180–220 words (~2%)",
        coreMission: {
          vi: "Khẳng định ngay hiệu ứng nhân quả trung tâm, cơ chế tâm lý/hành vi (Mediator), điều kiện biên (Moderator) và tổng hợp chuỗi 4–6 nghiên cứu (kèm dữ liệu thực địa/hành vi có động cơ thật).",
          en: "State the core causal effect, psychological mechanism (mediator), boundary condition (moderator), and the multi-study evidence package (combining field/incentivized behavioral studies and controlled labs).",
          zh: "开门见山说明核心因果效应、心理传导机制（中介）、边界条件（调节）以及包含实地/真实激励行为实验与实验室实验的完整证据链。",
        },
        sampleProseEn:
          "\"Across five preregistered studies (N = 2,840)—including an incentivized field experiment and four randomized lab experiments—we demonstrate that disclosing AI authorship reduces consumer willingness to pay by 14.2% for hedonic but not utilitarian products, mediated by perceived authenticity loss.\"",
        sampleNote: {
          vi: "Nêu rõ 'preregistered', tổng cỡ mẫu N = 2,840, sự kết hợp giữa thí nghiệm thực địa có thưởng thật và thí nghiệm phòng lab ngay trong 1 câu duy nhất.",
          en: "Signals preregistration, pooled N = 2,840, incentivized field validity, effect magnitude (-14.2%), boundary condition, and mechanism in one crisp sentence.",
          zh: "一句话同时亮出预注册、总样本量 N = 2,840、真实激励实地实验、精确效应幅度（-14.2%）、边界条件与中介机制。",
        },
        reviewerXrayNotes: [
          {
            vi: "Ghi rõ số lượng nghiên cứu đã tiền đăng ký (preregistered) và ít nhất 1 biến phụ thuộc hành vi thực (behavioral/incentivized DV)",
            en: "Highlight preregistered studies and at least one real/incentivized behavioral dependent variable",
            zh: "突出预注册研究数量及至少一项真实行为/金钱激励因变量（Behavioral DV）",
          },
          {
            vi: "Nêu rõ hướng tương tác (crossover hoặc attenuation) và cơ chế trung gian chính",
            en: "Clearly state both the focal interaction pattern and the underlying mediating process",
            zh: "明确说明核心交互模式与底层中介机制",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chỉ có 1–2 thí nghiệm kịch bản giả định (vignette) đo bằng thang điểm ý định tự khai báo trên cùng 1 nhóm sinh viên, không có tiền đăng ký hay biến hành vi thực.",
          en: "Relying solely on 1–2 hypothetical self-report vignettes with zero preregistration and zero consequential behavioral outcomes.",
          zh: "仅凭 1–2 个假想情景问卷实验与主观自评意愿，既无预注册也无真实行为因变量。",
        },
        dictionarySlugs: ["randomized-controlled-trial", "preregistration"],
      },
      {
        sectionCode: "02 · INTRODUCTION",
        sectionTitle: {
          vi: "Mở bài & Sơ đồ Chuỗi Nghiên cứu (Overview of Studies Table)",
          en: "Introduction & Multi-Study Architecture Roadmap",
          zh: "引言与多研究递进架构总览",
        },
        wordBudget: "1,100–1,400 words (~13%)",
        coreMission: {
          vi: "Tạo nghịch lý hành vi sắc nét, giải thích vì sao các lý thuyết hiện hành dự đoán mâu thuẫn nhau, và giới thiệu bảng tổng quan chuỗi nghiên cứu (Study 1 Hiệu ứng chính -> Study 2 Cơ chế -> Study 3 Điều tiết -> Study 4 Thực địa).",
          en: "Establish a sharp behavioral paradox, show why existing theories predict opposite outcomes, and preview a cohesive multi-study progression (Main Effect -> Process -> Moderation-of-Process -> Field Behavior).",
          zh: "提出鲜明行为悖论，揭示现有理论的预测冲突，并呈现环环相扣的多研究布局（主效应 -> 机制 -> 过程调节 -> 实地行为验证）。",
        },
        sampleProseEn:
          "\"Study 1 documents the focal effect in an incentivized choice setting. Study 2 unpacks the dual mediating process via measurement-of-mediation. Study 3 provides causal mechanism evidence by directly manipulating the mediator (moderation-of-process, Spencer et al., 2005). Study 4 tests a theory-derived boundary condition.\"",
        sampleNote: {
          vi: "Kỹ thuật 'Moderation-of-Process' (thao túng trực tiếp biến trung gian ở Study 3) là vũ khí vàng thuyết phục phản biện JCR/JM vì vượt qua hạn chế nội sinh của phân tích trung gian thuần đo lường.",
          en: "Combining measurement-of-mediation with moderation-of-process (directly manipulating the mediator) is the gold standard in JM/JCR to establish causal process.",
          zh: "将“测量型中介”与“过程调节法（直接操纵中介变量）”相结合，是 JM/JCR 顶刊证明因果机制的黄金范式。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày Bảng Tổng quan Chuỗi Nghiên cứu (Table 1: Overview of Studies) tóm tắt Thiết kế, N, DV và Mục tiêu của từng Study",
            en: "Include a concise Overview of Studies table summarizing Design, N, DV, and Role of every study",
            zh: "提供多研究总览表（Table 1），一目了然列出各子研究的设计、样本量、因变量与功能定位",
          },
        ],
        deskRejectRedFlag: {
          vi: "Các nghiên cứu con chỉ lặp lại y hệt nhau không có bước tiến mới về cơ chế, điều kiện biên hoặc giá trị ngoại tại.",
          en: "Redundant studies that merely repeat the same vignette without advancing mechanism, boundary conditions, or external validity.",
          zh: "多个子研究只是同质化重复同一情景问卷，缺乏机制深入、边界拓展或外部效度提升。",
        },
        dictionarySlugs: ["external-validity", "internal-validity"],
      },
      {
        sectionCode: "03 · THEORY & HYPOTHESES",
        sectionTitle: {
          vi: "Lập luận Cơ chế Tâm lý & Loại trừ Giải thích Thay thế",
          en: "Psychological Process Logic & Rival Explanations",
          zh: "心理机制推演与竞争性替代解释排除",
        },
        wordBudget: "1,600–2,000 words (~18%)",
        coreMission: {
          vi: "Xây dựng chuỗi lập luận nhân quả chặt chẽ X -> M -> Y, định nghĩa chính xác biến điều tiết W (khi nào hiệu ứng biến mất hoặc đảo chiều) và dự đoán trước 2–3 giải thích thay thế (rival accounts) sẽ bị bác bỏ trong thực nghiệm.",
          en: "Build tight causal logic from X -> M -> Y, derive the exact boundary switch W (attenuation or reversal), and anticipate 2–3 rival psychological accounts to rule out empirically.",
          zh: "严谨推导 X -> M -> Y 的因果逻辑，阐明调节变量 W 使效应减弱或反转的边界机理，并预设 2–3 个将在实验中排除的竞争性心理机制。",
        },
        sampleProseEn:
          "\"Alternatively, a cognitive-fluency account would predict uniformly lower evaluations regardless of product type. By contrast, our authenticity-threat account uniquely predicts an attenuation interaction (H3) wherein the penalty vanishes for purely utilitarian tasks.\"",
        sampleNote: {
          vi: "Chỉ ra dự đoán khác biệt (divergent prediction) giữa lý thuyết của bạn và lý thuyết đối thủ ngay trước khi trình bày thí nghiệm giúp Reviewer thấy rõ đóng góp lý thuyết.",
          en: "Specifying divergent predictions between your theory and a rival account creates a decisive critical test.",
          zh: "在实验前明确列出自身理论与竞争理论的“分歧预测”，能立刻确立关键检验（Critical Test）的学术价值。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày rõ mô hình khái niệm và gắn kết chặt với các giả thuyết H1 (chính), H2 (trung gian), H3 (điều tiết)",
            en: "Map H1 (main), H2 (mediation), and H3 (moderation) tightly onto the conceptual model",
            zh: "确保 H1（主效应）、H2（中介）与 H3（调节）与概念框架图严格对应",
          },
        ],
        deskRejectRedFlag: {
          vi: "Bỏ qua hoàn toàn các lời giải thích thay thế hiển nhiên (như độ dài kích thích, tâm trạng người tham gia, nhận thức nỗ lực).",
          en: "Ignoring obvious alternative explanations (stimulus length confounds, mood, perceived effort).",
          zh: "完全无视显而易见的替代解释（如刺激文本字数差异、情绪干扰或感知努力程度）。",
        },
        dictionarySlugs: ["mediating-variable", "moderating-variable"],
      },
      {
        sectionCode: "04 · METHODS & STIMULI",
        sectionTitle: {
          vi: "Thiết kế Giai thừa, Power 16×, Tiền đăng ký & Ceteris Paribus",
          en: "Factorial Design, 16x Interaction Power & Ceteris Paribus Stimuli",
          zh: "因子设计、16 倍交互功效、预注册与等长控制刺激材料",
        },
        wordBudget: "1,800–2,200 words (~20%)",
        coreMission: {
          vi: "Chứng minh tính tương đương tuyệt đối giữa các ô thực nghiệm (ceteris paribus), tính cỡ mẫu tiền định bằng Power Analysis (quy tắc 4×/16× cho tương tác 2×2), báo cáo quy tắc loại mẫu tiền đăng ký và tách riêng Pretest cho kiểm tra thao túng.",
          en: "Prove ceteris paribus parity across cells, justify N via a-priori interaction power (4x/16x rules), state preregistered exclusion rules, and report separate manipulation-check pretests.",
          zh: "证明各实验单元严格满足“其他条件不变”原则，基于交互功效（4 倍/16 倍法则）论证样本量，报告预注册剔除标准与独立操纵检验预测试。",
        },
        sampleProseEn:
          "\"Following our AsPredicted preregistration (#184210), we recruited 400 Prolific participants (100/cell) for a 2 (AI vs. Human) x 2 (Hedonic vs. Utilitarian) between-subjects design. Stimuli across conditions were identical except for a single 4-word source label. All analyses are reported both with and without attention-check exclusions.\"",
        sampleNote: {
          vi: "Báo cáo song song kết quả CÓ và KHÔNG loại người trượt Attention Check giúp vô hiệu hóa cáo buộc p-hacking hoặc chọn mẫu hậu nghiệm.",
          en: "Reporting results both with and without exclusion criteria neutralizes reviewer concerns about post-hoc p-hacking.",
          zh: "同时汇报“剔除与未剔除注意力未通过者”的双向结果，彻底打消审稿人对事后操纵样本的质疑。",
        },
        reviewerXrayNotes: [
          {
            vi: "Không bao giờ loại người trượt Manipulation Check khỏi tập phân tích chính (gây post-treatment selection bias)",
            en: "Never drop manipulation-check failures from the primary ITT analysis (causes post-treatment bias)",
            zh: "严禁在主分析中直接剔除操纵检验未通过者（会引发处理后选择偏差）",
          },
        ],
        deskRejectRedFlag: {
          vi: "Cỡ mẫu chỉ 25–30 người/ô cho thiết kế tương tác 2×2 hoặc kích thích giữa nhóm Can thiệp và Đối chứng khác nhau quá nhiều từ ngữ/hình ảnh.",
          en: "Severely underpowered 2x2 cells (n = 25/cell) or confounded stimuli varying multiple attributes simultaneously.",
          zh: "2×2 交互实验每组仅 25–30 人导致统计功效严重不足，或各组刺激材料混杂多项无关变量差异。",
        },
        dictionarySlugs: ["sample-size-determination-via-power-analysis", "jars-quant-reporting-standards"],
      },
      {
        sectionCode: "05 · RESULTS",
        sectionTitle: {
          vi: "ANOVA 2×2, Tương phản Kế hoạch, Floodlight & Phân tích Gộp Nội bộ",
          en: "2x2 ANOVA, Planned Contrasts, Floodlight & Single-Paper Meta-Analysis",
          zh: "2×2 方差分析、计划对比、泛光灯检验与单篇论文内部元分析",
        },
        wordBudget: "2,000–2,500 words (~23%)",
        coreMission: {
          vi: "Báo cáo đầy đủ F, bậc tự do, p chính xác, cỡ hiệu ứng (Cohen's d / ηp² kèm 95% CI), kiểm định Johnson-Neyman (Floodlight) nếu biến điều tiết liên tục, và phân tích gộp nội bộ (Single-Paper Meta-Analysis) tổng hợp hiệu ứng qua tất cả các Study.",
          en: "Report exact F, df, p, effect sizes (Cohen's d / partial eta-squared with 95% CIs), Johnson-Neyman floodlight regions for continuous moderators, and a Single-Paper Meta-Analysis (McShane & Bockenholt, 2017).",
          zh: "完整报告 F 值、自由度、精确 p 值、效应量（Cohen's d / ηp² 及 95% CI）、连续调节变量的 Johnson-Neyman 泛光灯区间及跨子研究的单篇论文内部元分析。",
        },
        sampleProseEn:
          "\"A 2 x 2 ANOVA revealed a significant interaction (F(1, 396) = 12.84, p < .001, ηp² = .031). Planned contrasts showed AI disclosure lowered WTP for hedonic goods (M_AI = $18.40 vs. M_Human = $21.45; t(396) = -4.21, p < .001, d = -0.59, 95% CI [-0.87, -0.31]) but had no effect for utilitarian goods (p = .74).\"",
        sampleNote: {
          vi: "Chuẩn APA 7th JARS-Quant: luôn báo cáo đủ M, SD, t/F, bậc tự do, p chính xác và Cohen's d kèm 95% CI cho từng tương phản.",
          en: "Exemplary APA 7th JARS-Quant reporting: means, exact F/t, df, p-values, Cohen's d, and 95% CIs.",
          zh: "典范级 APA 7th JARS-Quant 汇报格式：均值、精确 F/t 值、自由度、p 值、Cohen's d 及 95% 置信区间一应俱全。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày biểu đồ tương tác kèm thanh sai số 95% CI (không dùng trục Y cắt xén phóng đại hiệu ứng)",
            en: "Plot cell means with 95% CI error bars on honest, un-truncated Y-axes",
            zh: "绘制带 95% 置信区间误差线的交互图，严禁截断纵轴夸大视觉差异",
          },
        ],
        deskRejectRedFlag: {
          vi: "Báo cáo 'marginally significant (p = 0.08)' cho giả thuyết cốt lõi hoặc chỉ báo cáo p-value mà thiếu cỡ hiệu ứng và khoảng tin cậy.",
          en: "Spinning p = .08 as 'marginally significant' support or omitting effect sizes and confidence intervals.",
          zh: "将 p = 0.08 粉饰为“边缘显著支持假设”，或只报 p 值而缺失效应量与置信区间。",
        },
        dictionarySlugs: ["cohens-d", "jars-quant-reporting-standards"],
      },
      {
        sectionCode: "06 · GENERAL DISCUSSION",
        sectionTitle: {
          vi: "Thảo luận Tổng hợp, Đóng góp Thực tiễn & Tuyên bố Mở (OSF)",
          en: "General Discussion, Substantive Implications & Open-Science Statement",
          zh: "综合讨论、实践启示与开放科学数据代码声明",
        },
        wordBudget: "1,500–2,000 words (~18%)",
        coreMission: {
          vi: "Tổng kết đóng góp lý thuyết xuyên suốt chuỗi nghiên cứu, quy đổi cỡ hiệu ứng thành giá trị kinh tế/quản trị thực tiễn, phân tích trung thực giới hạn ngoại tại và công bố link OSF chứa toàn bộ dữ liệu, mã R và kích thích thí nghiệm.",
          en: "Synthesize theoretical payoffs across studies, translate effect sizes into actionable managerial impact, reflect candidly on external-validity boundaries, and link the public OSF repository (data, code, stimuli).",
          zh: "提炼多研究链条的理论贡献，将统计效应量转化为可操作的管理价值，坦诚讨论外部效度边界，并提供公开 OSF 数据、代码与刺激材料链接。",
        },
        sampleProseEn:
          "\"All preregistrations, verbatim experimental stimuli, anonymized datasets, and reproducible R scripts are publicly archived at OSF (https://osf.io/xxxxx).\"",
        sampleNote: {
          vi: "Công khai trọn bộ Stimuli + Data + Code trên OSF tăng mạnh niềm tin của Tổng biên tập và mở đường đạt Open Science Badges.",
          en: "Archiving stimuli, data, and R scripts on OSF maximizes editorial trust and qualifies for Open Science Badges.",
          zh: "在 OSF 公开全套实验刺激、匿名数据与 R 脚本可大幅提升主编信任度并助力获取开放科学徽章。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh phần Managerial Implications sáo rỗng; đưa ra quy tắc ra quyết định cụ thể gắn với kết quả điều tiết",
            en: "Tie managerial recommendations directly to your empirical boundary conditions rather than generic platitudes",
            zh: "管理启示必须紧扣实证边界条件给出精准决策法则，杜绝泛泛而谈",
          },
        ],
        deskRejectRedFlag: {
          vi: "Từ chối chia sẻ nguyên văn kịch bản thí nghiệm (stimuli) hoặc không giải thích được vì sao hiệu ứng phòng lab có thể áp dụng ngoài thị trường thật.",
          en: "Withholding verbatim experimental stimuli or failing to connect lab findings to consequential real-world decisions.",
          zh: "拒绝公开实验刺激材料原文，或未能阐明实验室发现向真实市场决策的外推路径。",
        },
        dictionarySlugs: ["external-validity", "preregistration"],
      },
    ],
  },
  {
    id: "qual-gioia" as Q1AnatomyGenreId, // overridden below in ExtendedQ1AnatomyTrack
    label: {
      vi: "Bài Hỗn hợp (Mixed Methods) & Phân tích Cấu hình fsQCA",
      en: "Mixed-Methods & Configurational fsQCA Paper (MISQ / JBR / TFSC)",
      zh: "混合研究方法与模糊集定性比较分析（fsQCA）顶刊范式",
    },
    targetOutlets: "MIS Quarterly · JBR · TFSC · Information & Management",
    totalWordRange: "9,500 – 12,000 words",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Đa phương pháp (Triangulation & Equifinality)",
          en: "Mixed-Methods & Configurational Abstract (Equifinality)",
          zh: "混合方法与组态等效性（Equifinality）摘要",
        },
        wordBudget: "200–250 words (~2.5%)",
        coreMission: {
          vi: "Làm rõ lý do một phương pháp đơn lẻ không đủ giải quyết câu hỏi (tính bất đối xứng nhân quả / đa con đường equifinality) và tóm lược thiết kế tuần tự hoặc tích hợp (vd: Định tính/SEM kết hợp fsQCA).",
          en: "Justify why single symmetric methods fall short (causal asymmetry / equifinality) and summarize the integrated design (e.g., Qualitative + PLS-SEM + fsQCA) with key configurations.",
          zh: "阐明单一对称回归为何不足以解释复杂因果不对称性，并概括混合设计（如质性/PLS-SEM 结合 fsQCA）及核心高绩效组态路径。",
        },
        sampleProseEn:
          "\"Adopting a sequential mixed-methods design combining 28 executive interviews with PLS-SEM and fuzzy-set Qualitative Comparative Analysis (fsQCA; N = 318 SMEs), we uncover three equifinal configurations driving AI adoption resilience and demonstrate asymmetric pathways to failure.\"",
        sampleNote: {
          vi: "Nêu rõ tính 'equifinal configurations' (đa con đường cùng dẫn tới kết quả cao) và 'asymmetric pathways to failure' (con đường thất bại không đơn thuần là đảo ngược của thành công).",
          en: "Explicitly highlights equifinality (multiple sufficient recipes) and causal asymmetry (failure recipes differ from negated success recipes).",
          zh: "精准点出“多重等效组态（Equifinality）”与“因果不对称性（失败路径并非成功路径的简单反面）”，瞬间凸显 fsQCA 方法学价值。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh ghép hai phương pháp một cách cơ học; phải chỉ rõ phương pháp sau giải quyết điều gì mà phương pháp trước không thấy được",
            en: "Show genuine meta-inference synergy rather than stapling two unrelated studies together",
            zh: "展现两种方法的真实元推断协同效应，而非机械拼凑两段孤立分析",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chạy thêm fsQCA vào cuối bài SEM chỉ để 'cho dài và hợp mốt' mà không có khung lý thuyết cấu hình (configurational theory) hay giả thuyết tổ hợp.",
          en: "Tacking fsQCA onto a standard SEM paper as an atheoretical add-on with zero configurational propositions.",
          zh: "在传统 SEM 论文末尾生硬追加 fsQCA 却缺乏任何组态理论支撑与组态命题。",
        },
        dictionarySlugs: ["mixed-methods-research", "triangulation"],
      },
      {
        sectionCode: "02 · INTRODUCTION",
        sectionTitle: {
          vi: "Mở bài: Từ Tư duy Tác động Ròng sang Tư duy Cấu hình & Tích hợp",
          en: "Introduction: Moving Beyond Net-Effects to Meta-Inference",
          zh: "引言：超越单一净效应，迈向混合元推断与组态视角",
        },
        wordBudget: "1,100–1,400 words (~12%)",
        coreMission: {
          vi: "Giải thích vì sao các nghiên cứu hồi quy tuyến tính trước đây cho kết quả trái ngược (do cùng một yếu tố có thể dương trong tổ hợp này nhưng âm trong tổ hợp khác) và giới thiệu triết lý Thực dụng (Pragmatism) dẫn dắt thiết kế hỗn hợp.",
          en: "Explain how contradictory prior net-effect findings stem from conjunctural causation and anchor the multi-method integration in Pragmatism (Venkatesh et al., 2013).",
          zh: "阐明前人线性净效应研究结论矛盾的根源在于并发因果组合，并以实用主义（Pragmatism）哲学统领混合方法设计。",
        },
        sampleProseEn:
          "\"Prior symmetric regression studies report conflicting net effects of top-management AI mandates. Drawing on complexity theory and Venkatesh et al.'s (2013) mixed-methods framework, we examine how mandates combine with organizational slack and data governance to produce high versus low transformation outcomes.\"",
        sampleNote: {
          vi: "Trích dẫn chuẩn mực Venkatesh et al. (2013, MISQ) cho nghiên cứu hỗn hợp và kết nối trực tiếp lý thuyết phức hợp (complexity theory).",
          en: "Anchors in Venkatesh et al. (2013, MISQ) for mixed-methods rigor and links directly to configurational complexity theory.",
          zh: "精准锚定 Venkatesh 等（2013, MISQ）混合研究经典框架并与复杂性理论自然衔接。",
        },
        reviewerXrayNotes: [
          {
            vi: "Nêu rõ loại thiết kế hỗn hợp ngay đầu bài: Giải thích tuần tự (QUAN -> qual), Khám phá tuần tự (QUAL -> quan) hay Hội tụ song song",
            en: "Declare the exact mixed-methods typology upfront: Explanatory Sequential, Exploratory Sequential, or Convergent Parallel",
            zh: "开篇明确声明混合研究类型：解释性顺序、探索性顺序或平行汇聚设计",
          },
        ],
        deskRejectRedFlag: {
          vi: "Lẫn lộn giữa 'đa nguồn dữ liệu' với 'nghiên cứu hỗn hợp' mà không có tích hợp phương pháp luận thực sự (Joint Display / Meta-Inference).",
          en: "Confusing multi-source data with true Mixed Methods while lacking any Joint Display or integrated meta-inferences.",
          zh: "将多源数据混同于混合方法，全文缺乏联合展示表（Joint Display）与整合元推断。",
        },
        dictionarySlugs: ["pragmatism", "mixed-methods-research"],
      },
      {
        sectionCode: "03 · THEORY & PROPOSITIONS",
        sectionTitle: {
          vi: "Mệnh đề Cấu hình (Configurational Propositions) vs. Giả thuyết Tuyến tính",
          en: "Configurational Propositions vs. Symmetric Hypotheses",
          zh: "组态命题构建与对称假设的衔接",
        },
        wordBudget: "1,800–2,200 words (~19%)",
        coreMission: {
          vi: "Phân biệt rõ Giả thuyết tác động ròng (cho SEM) và Mệnh đề cấu hình (cho fsQCA — nêu rõ điều kiện cần, điều kiện đủ tổ hợp và tính bất đối xứng nhân quả).",
          en: "Distinguish symmetric net-effect hypotheses (for SEM) from configurational propositions (for fsQCA covering necessity, conjunctural sufficiency, and causal asymmetry).",
          zh: "清晰区隔对称净效应假设（SEM）与组态命题（fsQCA 的必要条件、组合充分条件与因果不对称性）。",
        },
        sampleProseEn:
          "\"Proposition 1 (Equifinality): No single technological or organizational factor is sufficient on its own; rather, multiple distinct combinations of AI readiness, leadership support, and governance maturity lead to high firm agility.\"",
        sampleNote: {
          vi: "Trong fsQCA không viết 'X làm tăng Y' theo kiểu hồi quy mà viết dưới dạng Mệnh đề (Propositions) về tổ hợp điều kiện.",
          en: "Configurational studies formulate Propositions about condition recipes rather than isolated linear beta hypotheses.",
          zh: "fsQCA 应撰写关于条件组合的“组态命题（Propositions）”，而非孤立的线性斜率假设。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày sơ đồ Venn / Nomological Network cho thấy rõ các điều kiện đầu vào tương tác đồng thời",
            en: "Include a Venn diagram or configurational nomological model visualizing overlapping causal conditions",
            zh: "绘制韦恩图或组态概念网络图直观呈现多重条件的并发交互",
          },
        ],
        deskRejectRedFlag: {
          vi: "Đưa quá 7–8 điều kiện đầu vào vào fsQCA khi cỡ mẫu nhỏ, gây bùng nổ không gian cấu hình (2^k = 256 tổ hợp rỗng — Limited Diversity).",
          en: "Throwing 8+ conditions into fsQCA on a small N, triggering severe limited diversity (2^k empty truth-table rows).",
          zh: "在小样本下强行塞入 7–8 个以上前因条件，导致真值表组合爆炸（2^k 严重有限多样性）。",
        },
        dictionarySlugs: ["coverage-benchmark-in-fsqca-raw-unique", "triangulation"],
      },
      {
        sectionCode: "04 · METHODS & CALIBRATION",
        sectionTitle: {
          vi: "Hiệu chuẩn Tập mờ (Direct Calibration 95/50/5), Bảng Chân trị & Tích hợp",
          en: "Fuzzy-Set Direct Calibration, Truth-Table Cutoffs & Integration Protocol",
          zh: "模糊集直接校准、真值表阈值设定与混合整合规程",
        },
        wordBudget: "2,000–2,400 words (~21%)",
        coreMission: {
          vi: "Biện minh lý thuyết cho 3 mốc hiệu chuẩn (Full membership, Crossover, Non-membership — tránh dùng bừa phân vị mẫu), khai báo ngưỡng tần suất (Frequency cutoff) và ngưỡng nhất quán PRI/Raw Consistency (≥ 0.80).",
          en: "Theoretically justify calibration anchors (full membership, crossover, non-membership), specify truth-table frequency cutoffs, raw consistency (>= 0.80), and PRI consistency (>= 0.65–0.70).",
          zh: "从理论出发论证完全隶属、交叉点与完全不隶属三大校准锚点，明确真值表频数阈值、原始一致性（≥ 0.80）与 PRI 一致性（≥ 0.65–0.70）。",
        },
        sampleProseEn:
          "\"Using direct calibration (Ragin, 2008), 7-point Likert scales were anchored theoretically at 6 (full membership), 4 (crossover), and 2 (full non-membership), adding a 0.001 constant to 0.50 scores to avoid case exclusion. Truth-table sufficiency required frequency >= 3, raw consistency >= 0.80, and PRI >= 0.70.\"",
        sampleNote: {
          vi: "Chi tiết cộng hằng số 0.001 cho các trường hợp nằm đúng điểm crossover 0.50 (theo Fiss, 2011) là dấu hiệu nhận biết ngay của chuyên gia fsQCA thực thụ.",
          en: "Noting the +0.001 shift on exact 0.50 crossover scores (Fiss, 2011) plus explicit PRI thresholds immediately signals Q1 fsQCA mastery.",
          zh: "注明按 Fiss（2011）对恰好落在 0.50 交叉点的样本微调 +0.001 并报告 PRI 阈值，瞬间彰显 Q1 级 fsQCA 功底。",
        },
        reviewerXrayNotes: [
          {
            vi: "Bắt buộc chạy Phân tích Điều kiện Cần (NCA hoặc Necessary Condition Analysis trong fsQCA với consistency ≥ 0.90) trước khi chạy điều kiện đủ",
            en: "Always run Necessity Analysis (consistency >= 0.90) before Truth-Table Sufficiency Analysis",
            zh: "在真值表充分性分析之前，必须先完成单项必要条件检验（一致性 ≥ 0.90）",
          },
        ],
        deskRejectRedFlag: {
          vi: "Bỏ qua chỉ số PRI Consistency khiến cùng 1 cấu hình vừa giải thích kết quả cao vừa giải thích kết quả thấp (simultaneous subset relations).",
          en: "Ignoring PRI consistency, producing contradictory configurations that predict both high and low outcomes simultaneously.",
          zh: "忽略 PRI 一致性阈值，导致同一组态同时指向高结果与低结果的逻辑悖论。",
        },
        dictionarySlugs: ["coverage-benchmark-in-fsqca-raw-unique", "common-method-bias"],
      },
      {
        sectionCode: "05 · RESULTS & JOINT DISPLAY",
        sectionTitle: {
          vi: "Bảng Ký hiệu Fiss (● / ⊗), Độ phủ (Coverage) & Joint Display Hỗn hợp",
          en: "Fiss Configuration Table (● / ⊗), Coverage & Mixed-Methods Joint Display",
          zh: "Fiss 组态符号表（● / ⊗）、覆盖度与混合研究联合展示（Joint Display）",
        },
        wordBudget: "2,200–2,600 words (~23%)",
        coreMission: {
          vi: "Trình bày bảng cấu hình chuẩn Fiss (2011) phân biệt Điều kiện lõi (Core ●) và Điều kiện ngoại biên (Peripheral •), báo cáo Raw/Unique Coverage & Solution Consistency, đồng thời kết nối sang bảng Joint Display đối chiếu phát hiện Định lượng ↔ Định tính.",
          en: "Present a Fiss (2011) configuration chart separating Core vs. Peripheral conditions, report Raw/Unique/Solution Coverage, and build a Mixed-Methods Joint Display integrating qualitative quotes with quantitative configurations.",
          zh: "采用 Fiss（2011）标准符号表区分核心条件与边缘条件，完整报告原始/唯一覆盖度与解一致性，并构建联合展示表（Joint Display）将质性原话与定量组态深度互证。",
        },
        sampleProseEn:
          "\"Table 4 presents the intermediate and parsimonious solutions (overall solution consistency = 0.86, coverage = 0.64). Configurations S1a and S1b reveal that executive sponsorship and data maturity substitute for firm size—a pattern directly echoed by SME informants in Phase 1.\"",
        sampleNote: {
          vi: "Kết hợp cả Intermediate và Parsimonious Solutions để xác định Core vs. Peripheral conditions là tiêu chuẩn bắt buộc tại AMJ, MISQ và JBR.",
          en: "Combining Intermediate and Parsimonious solutions to classify Core vs. Peripheral conditions is the canonical Fiss (2011) Q1 standard.",
          zh: "结合中间解与简约解以界定核心与边缘条件，是 AMJ、MISQ 与 JBR 的通行黄金标准。",
        },
        reviewerXrayNotes: [
          {
            vi: "Chạy kiểm định độ vững fsQCA: thay đổi ngưỡng calibration (±5%), thay đổi ngưỡng consistency (0.80 -> 0.85) và chạy phân tích cho kết quả phủ định (~Y)",
            en: "Run fsQCA robustness checks: recalibrating anchors, raising consistency cutoffs, and analyzing the negated outcome (~Y)",
            zh: "执行 fsQCA 稳健性检验：微调校准锚点、提高一致性阈值并补充非高结果（~Y）的组态分析",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chỉ báo cáo kết quả cho trường hợp thành công (Y) mà quên chạy phân tích bất đối xứng cho trường hợp thất bại (~Y), hoặc thiếu kiểm định Predictive Validity.",
          en: "Reporting only high-outcome recipes (Y) while omitting negated-outcome asymmetry (~Y) and predictive validity checks.",
          zh: "只汇报成功组态（Y）而遗漏失败组态（~Y）的不对称分析，或缺少预测效度检验。",
        },
        dictionarySlugs: ["coverage-benchmark-in-fsqca-raw-unique", "triangulation"],
      },
      {
        sectionCode: "06 · META-INFERENCES & DISCUSSION",
        sectionTitle: {
          vi: "Siêu Suy luận (Meta-Inferences), Phân loại Typology & Khuyến nghị",
          en: "Meta-Inferences, Empirical Typologies & Actionable Playbooks",
          zh: "混合元推断（Meta-Inferences）、实证类型学与分场景决策指南",
        },
        wordBudget: "1,600–2,000 words (~18%)",
        coreMission: {
          vi: "Đặt tên trực quan cho từng cấu hình (ví dụ: 'Doanh nghiệp Tinh gọn Dẫn dắt bởi Dữ liệu' vs. 'Tập đoàn Chuyển đổi theo Thể chế'), rút ra Siêu Suy luận tổng hợp cả 2 phương pháp và thiết kế khuyến nghị quản trị riêng cho từng nhóm cấu hình.",
          en: "Name each empirical configuration as a memorable archetype, synthesize overarching Meta-Inferences bridging both strands, and tailor managerial recipes to distinct firm profiles.",
          zh: "为每条组态路径提炼直观的类型学命名，综合两阶段证据形成高阶元推断（Meta-Inferences），并为不同类型组织量身定制管理方略。",
        },
        sampleProseEn:
          "\"Meta-Inference 2 reconciles the apparent discrepancy between Phase 1 interviews and Phase 2 SEM: while leadership mandate shows a weak average beta (0.09, ns), fsQCA proves it is an indispensable core condition for resource-constrained SMEs (S2).\"",
        sampleNote: {
          vi: "Chính khả năng giải thích 'tại sao kết quả giữa 2 phương pháp thoạt nhìn khác nhau nhưng thực chất bổ sung cho nhau' tạo nên giá trị đẳng cấp Q1 của Mixed Methods!",
          en: "Reconciling apparent divergence between strands into a higher-order Meta-Inference is the hallmark of Q1 mixed-methods scholarship.",
          zh: "能够将两阶段表面上的“结果分歧”升华为更高阶的理论元推断，正是顶刊混合方法论文的灵魂所在。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày rõ 3–4 Meta-Inferences đánh số và đối chiếu với chuẩn thẩm định chất lượng hỗn hợp (Legitimation / Inference Quality)",
            en: "Present 3–4 numbered Meta-Inferences explicitly evaluated for mixed-methods inference quality",
            zh: "清晰列出 3–4 条编号元推断并说明混合研究推断质量（Inference Quality）保障措施",
          },
        ],
        deskRejectRedFlag: {
          vi: "Thảo luận tách rời 2 đoạn (Đoạn 1 nói về phỏng vấn, Đoạn 2 nói về fsQCA) mà không có bất kỳ sự tổng hợp tích hợp nào.",
          en: "Discussing qualitative and quantitative findings in isolated silos with zero integrated meta-inference.",
          zh: "讨论章节将质性与定量结果割裂成互不关联的两段，缺乏任何跨方法整合提炼。",
        },
        dictionarySlugs: ["mixed-methods-research", "pragmatism"],
      },
    ],
  },
];

/* ─────────────── Per-Genre Enrichments (Word Budget, Exhibits, Bad vs Good) ─────────────── */

const DEFAULT_WORD_SHARES: Q1WordBudgetSlice[] = [
  { code: "01", label: { vi: "Abstract", en: "Abstract", zh: "摘要" }, pct: 3, colorClass: "bg-slate-600" },
  { code: "02", label: { vi: "Intro", en: "Intro", zh: "引言" }, pct: 13, colorClass: "bg-[#146EBE]" },
  { code: "03", label: { vi: "Theory", en: "Theory", zh: "理论" }, pct: 21, colorClass: "bg-indigo-600" },
  { code: "04", label: { vi: "Methods", en: "Methods", zh: "方法" }, pct: 20, colorClass: "bg-teal-600" },
  { code: "05", label: { vi: "Results", en: "Results", zh: "结果" }, pct: 23, colorClass: "bg-emerald-600" },
  { code: "06", label: { vi: "Discussion", en: "Discussion", zh: "讨论" }, pct: 20, colorClass: "bg-amber-500" },
];

const GENRE_EXTRA_META: Record<
  ExtendedQ1GenreId,
  {
    code: string;
    shortLabel: TriText;
    relatedLabHref: string;
    relatedLabLabel: TriText;
    requiredExhibits: Q1MandatoryExhibit[];
    proseDiffs: Q1ProseDiffExample[];
  }
> = {
  "quant-sem": {
    code: "01",
    shortLabel: { vi: "Khảo sát & SEM", en: "Survey & SEM", zh: "问卷与 SEM" },
    relatedLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    relatedLabLabel: {
      vi: "Kiểm toán dữ liệu CSV & Thang đo",
      en: "Audit Survey CSV & Scales",
      zh: "前往 CSV 审计实验室核验问卷数据",
    },
    requiredExhibits: [
      {
        code: "Fig 1",
        title: { vi: "Mô hình Khái niệm & Giả thuyết (H1–Hn)", en: "Conceptual Framework & Hypotheses", zh: "概念模型与假设路径图" },
        purpose: { vi: "Chỉ rõ biến độc lập, trung gian, điều tiết, biến kiểm soát & chiều mũi tên.", en: "Maps IVs, mediators, moderators, controls, and hypothesized signs.", zh: "明确展示自变量、中介、调节、控制变量及假设方向。" },
      },
      {
        code: "Table 1",
        title: { vi: "Đặc điểm Mẫu, Khác biệt Trả lời Sớm/Muộn & CMB", en: "Sample Profile, Wave Analysis & CMB", zh: "样本特征、波次偏差与 CMB 检验表" },
        purpose: { vi: "Chứng minh không bị Non-response Bias và kiểm soát Kock VIF ≤ 3.3 / Marker Variable.", en: "Documents non-response wave checks and Full Collinearity VIF <= 3.3.", zh: "证明无显著无应答偏差并满足全共线性 VIF ≤ 3.3。" },
      },
      {
        code: "Table 2",
        title: { vi: "Độ tin cậy & Giá trị Phân biệt (Loadings, CR, AVE, HTMT)", en: "Measurement Model (Loadings, CR, AVE, HTMT)", zh: "测量模型（载荷、CR、AVE 与 HTMT 矩阵）" },
        purpose: { vi: "Trình bày đầy đủ HTMT (< 0.85) kèm 95% Bootstrap CI thay vì chỉ Fornell-Larcker.", en: "Reports HTMT (< 0.85) with 95% CIs rather than Fornell-Larcker alone.", zh: "完整报告 HTMT（< 0.85）及其 95% 置信区间。" },
      },
      {
        code: "Table 3",
        title: { vi: "Kết quả Mô hình Cấu trúc, Bootstrap Gián tiếp & PLSpredict", en: "Structural Paths, Mediation & PLSpredict", zh: "结构路径、中介 Bootstrap 与样本外预测表" },
        purpose: { vi: "Báo cáo β, SE, 95% BCa CI, f², R², Q²predict và kiểm định độ vững nội sinh (Gaussian Copula).", en: "Reports beta, SE, 95% BCa CI, f2, PLSpredict RMSE, and Gaussian Copula checks.", zh: "报告路径系数、95% BCa CI、f²、PLSpredict 及高斯 Copula 检验。" },
      },
      {
        code: "Fig 2",
        title: { vi: "Biểu đồ Độ dốc Đơn giản / Floodlight Johnson-Neyman", en: "Simple Slopes / Johnson-Neyman Plot", zh: "调节效应简单斜率 / 泛光灯图" },
        purpose: { vi: "Trực quan hóa vùng giá trị của W mà tác động X -> Y có ý nghĩa thống kê.", en: "Visualizes exact regions of moderator W where X -> Y is significant.", zh: "直观标出调节变量 W 使 X -> Y 显著的精确取值区间。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 1,
        badDraftEn:
          "Many studies have examined AI adoption in the US and Europe, but no study has investigated AI adoption among SMEs in Vietnam yet. Therefore, this study fills this research gap.",
        goodQ1En:
          "Prior AI-adoption research implicitly assumes formal institutional safeguards uniformly foster algorithmic trust. Yet in high-institutional-void emerging markets, informal relational norms may invert this mechanism—a theoretical tension we resolve via dual cognitive-institutional pathways.",
        diagnosis: {
          vi: "Thay 'chưa ai làm ở Việt Nam' (tử huyệt Desk-Reject) bằng biến lý thuyết phổ quát ('high-institutional-void emerging markets' & mâu thuẫn giả định ngầm định).",
          en: "Replaces bare geographic gap-spotting with a generalizable institutional construct and explicit problematization.",
          zh: "将容易初审拒稿的“某地无人研究”升级为普适制度理论变量（高制度空白）与前人隐含假设挑战。",
        },
      },
      {
        sectionIndex: 3,
        badDraftEn:
          "We used Harman's single-factor test (38% variance < 50%), which proves that common method bias is not an issue in our cross-sectional survey.",
        goodQ1En:
          "To mitigate common method bias ex ante, we collected predictor, mediator, and outcome ratings across three time-lagged waves from matched employee-supervisor dyads. Ex post, Kock's (2015) full collinearity VIFs ranged from 1.24 to 2.18 (all <= 3.3), and an unmeasured marker-variable test confirmed stable path estimates.",
        diagnosis: {
          vi: "Harman's single-factor test đã bị tạp chí Q1 bác bỏ từ lâu; phải kết hợp tách nguồn/tách đợt tiền thu thập và Kock Full Collinearity VIF / Marker Variable hậu nghiệm.",
          en: "Harman's test alone is rejected by Q1 editors; pair ex-ante temporal/source separation with Full Collinearity VIF and marker-variable checks.",
          zh: "单靠 Harman 单因子检验已无法通过 Q1 审稿，须结合事前多波次/多源隔离与事后全共线性 VIF 及标记变量检验。",
        },
      },
    ],
  },
  "causal-econ": {
    code: "02",
    shortLabel: { vi: "Kinh tế lượng Nhân quả", en: "Causal Econometrics", zh: "因果计量经济学" },
    relatedLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
    relatedLabLabel: {
      vi: "Vẽ & Kiểm toán Sơ đồ Nhân quả DAG",
      en: "Audit Causal Identification in DAG Lab",
      zh: "前往因果 DAG 实验室核验识别策略",
    },
    requiredExhibits: [
      {
        code: "Fig 1",
        title: { vi: "Biểu đồ Event Study Kiểm định Xu hướng Song song (Pre-Trends)", en: "Event-Study Parallel Trends Plot", zh: "事件研究法平行趋势检验图" },
        purpose: { vi: "Chứng minh hệ số các kỳ trước can thiệp (t-3, t-2) dao động quanh 0 với 95% CI.", en: "Demonstrates pre-treatment leads hover around zero with 95% CIs.", zh: "证明政策实施前各期系数在 0 附近无显著趋势。" },
      },
      {
        code: "Table 1",
        title: { vi: "Thống kê Mô tả & Cân bằng Covariate (Treated vs. Control)", en: "Summary Stats & Covariate Balance", zh: "描述性统计与组间协变量平衡性表" },
        purpose: { vi: "Cho thấy phân phối dữ liệu sạch, winsorize hợp lý và độ cân bằng trước can thiệp.", en: "Verifies clean distributions, winsorization, and pre-treatment balance.", zh: "验证数据清洗、缩尾处理与干预前组间平衡。" },
      },
      {
        code: "Table 2",
        title: { vi: "Kết quả Ước lượng Chính (Staggered DID / IV 2SLS / RDD)", en: "Main Causal Estimation Table", zh: "基准因果回归结果表（交错 DID / 2SLS / RDD）" },
        purpose: { vi: "Trình bày từng cột thêm dần Fixed Effects & Controls, báo cáo First-Stage F (IV) và Cluster SE.", en: "Builds columns progressively with FEs, first-stage Kleibergen-Paap F, and clustered SEs.", zh: "逐列加入固定效应与控制变量，报告一阶段 F 值与聚类标准误。" },
      },
      {
        code: "Table 3",
        title: { vi: "Chuỗi Kiểm định Độ vững, Placebo & Độ nhạy (HonestDiD / Oster)", en: "Robustness, Placebo & Sensitivity Bounds", zh: "稳健性、安慰剂与敏感性边界检验表" },
        purpose: { vi: "Bao gồm Callaway & Sant'Anna / Sun & Abraham, Placebo thời gian giả, PSM-DID và phân tích cơ chế.", en: "Includes heterogeneity-robust DID, fake-date placebos, PSM-DID, and mechanism channels.", zh: "包含异质性稳健 DID、伪政策时间安慰剂检验及机制通道验证。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 3,
        badDraftEn:
          "We run an OLS panel regression with firm and year fixed effects to prove that ESG disclosure causes higher firm profitability.",
        goodQ1En:
          "Because voluntary ESG disclosure is endogenously selected by high-performing firms, we exploit the staggered mandatory ESG reporting mandate across exchanges as a quasi-natural experiment, estimating cohort-specific ATTs via Callaway and Sant'Anna (2021) with firm-clustered standard errors.",
        diagnosis: {
          vi: "Hồi quy FE đơn thuần không xử lý được tự chọn lọc động (reverse causality); phải nêu rõ nguồn biến thiên ngoại sinh và bộ ước lượng DID hiện đại chống trọng số âm.",
          en: "Fixed effects alone cannot solve dynamic selection; specify an exogenous shock and heterogeneity-robust DID estimator.",
          zh: "普通双向固定效应无法消除动态自选择内生性，必须交代外生冲击来源并采用异质性稳健 DID 估计量。",
        },
      },
    ],
  },
  "qual-gioia": {
    code: "03",
    shortLabel: { vi: "Định tính Gioia", en: "Gioia Qualitative", zh: "Gioia 归纳质性" },
    relatedLabHref: "/hoc-vien/bai-viet/ai-trong-nghien-cuu-dinh-tinh-gioia-va-phien-am-phong-van",
    relatedLabLabel: {
      vi: "Đọc Chuyên khảo AI & Định tính Gioia",
      en: "Read AI & Gioia Qualitative Monograph",
      zh: "阅读 AI 辅助 Gioia 质性研究专刊",
    },
    requiredExhibits: [
      {
        code: "Table 1",
        title: { vi: "Danh mục Nguồn Dữ liệu & Hồ sơ Người Phỏng vấn (Informant Roster)", en: "Data Sources & Informant Roster", zh: "田野数据来源与受访者明细表" },
        purpose: { vi: "Chứng minh độ sâu thực địa: số cuộc phỏng vấn, thời lượng, cấp bậc, tài liệu lưu trữ & quan sát.", en: "Documents fieldwork depth: interview count, hours, roles, archival records, and observations.", zh: "展示田野深度：访谈人次、时长、职级、档案与现场观察记录。" },
      },
      {
        code: "Fig 1",
        title: { vi: "Cấu trúc Dữ liệu 3 Bậc Gioia (Data Structure)", en: "Gioia 3-Tier Data Structure", zh: "Gioia 三阶数据结构图" },
        purpose: { vi: "Hiển thị trực quan đường dẫn từ Khái niệm Bậc 1 -> Chủ đề Bậc 2 -> Chiều Lý thuyết Tổng hợp.", en: "Maps 1st-order informant terms -> 2nd-order themes -> Aggregate dimensions.", zh: "清晰呈现“一阶原话 -> 二阶主题 -> 聚合维度”的归纳跃迁路径。" },
      },
      {
        code: "Table 2",
        title: { vi: "Bảng Trích dẫn Minh chứng (Representative Proof Quotes)", en: "Representative Proof Quotes Table", zh: "代表性受访者原话证据表" },
        purpose: { vi: "Cung cấp 2–3 trích dẫn nguyên văn sắc nét cho mỗi Chủ đề Bậc 2 để chứng minh tính bám sát dữ liệu.", en: "Supplies 2–3 vivid informant quotes per 2nd-order theme to prove empirical grounding.", zh: "为每个二阶主题配备 2–3 条鲜活原话，确保扎根证据链条扎实。" },
      },
      {
        code: "Fig 2",
        title: { vi: "Mô hình Quy trình Lý thuyết Động (Grounded Process Model)", en: "Dynamic Grounded Process Model", zh: "动态扎根过程理论模型图" },
        purpose: { vi: "Chuyển hóa cấu trúc tĩnh ở Fig 1 thành cơ chế tương tác động có mũi tên giải thích 'How' & 'Why'.", en: "Transforms static Fig 1 boxes into dynamic arrows explaining how constructs interact over time.", zh: "将图 1 的静态编码转化为带有因果反馈箭头的动态理论模型。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 4,
        badDraftEn:
          "Many interviewees said that leadership support is very important for digital transformation. For example, Participant 3 agreed that managers need to help employees.",
        goodQ1En:
          "Rather than uniform top-down sponsorship, informants across all four sites described 'selective algorithmic shielding'—middle managers absorbing compliance friction while granting frontline teams safe experimentation zones (see Table 2, Quote 2b).",
        diagnosis: {
          vi: "Tránh kể lại hiển nhiên kiểu báo chí; phải đặt tên khái niệm lý thuyết sắc nét ('selective algorithmic shielding') gắn chặt với bảng trích dẫn minh chứng.",
          en: "Avoid journalistic restatements; coin incisive theoretical constructs tightly anchored to indexed proof quotes.",
          zh: "摒弃新闻报道式流水账，提炼锐利的二阶理论构念并锚定至编号证据原话表。",
        },
      },
    ],
  },
  "slr-prisma": {
    code: "04",
    shortLabel: { vi: "Tổng quan SLR / PRISMA", en: "SLR & PRISMA 2020", zh: "系统综述 PRISMA" },
    relatedLabHref: "/research-lab",
    relatedLabLabel: {
      vi: "Vẽ Sơ đồ PRISMA 2020 tại Research Lab",
      en: "Build PRISMA 2020 Flow in Research Lab",
      zh: "前往系统综述实验室生成 PRISMA 流程图",
    },
    requiredExhibits: [
      {
        code: "Fig 1",
        title: { vi: "Sơ đồ Luồng Sàng lọc PRISMA 2020 / SPAR-4-SLR", en: "PRISMA 2020 / SPAR-4-SLR Flow Diagram", zh: "PRISMA 2020 / SPAR-4-SLR 筛选流程图" },
        purpose: { vi: "Ghi rõ chính xác n từng cơ sở dữ liệu, số bài trùng, số bài loại theo từng lý do cụ thể.", en: "Logs exact counts per database, duplicates, and itemized full-text exclusion reasons.", zh: "精确记录各库命中数、去重数及逐项全文剔除原因。" },
      },
      {
        code: "Table 1",
        title: { vi: "Ma trận Chuỗi Tìm kiếm PRISMA-S & Tiêu chí Chọn/Loại", en: "PRISMA-S Search Strings & Inclusion Criteria", zh: "PRISMA-S 布尔检索式与纳排标准表" },
        purpose: { vi: "Đảm bảo người đọc có thể tái lập 100% kết quả tìm kiếm trên Scopus/WoS.", en: "Enables 100% exact search replication across Scopus/WoS/PubMed.", zh: "确保同行能在 Scopus/WoS 100% 复现检索结果。" },
      },
      {
        code: "Table 2",
        title: { vi: "Khung Tổng hợp Kiến thức (TCCM / ADO Matrix)", en: "TCCM / ADO Knowledge Synthesis Matrix", zh: "TCCM / ADO 知识综合矩阵表" },
        purpose: { vi: "Hệ thống hóa Lý thuyết, Bối cảnh, Đặc trưng, Phương pháp (hoặc Antecedents–Decisions–Outcomes).", en: "Synthesizes Theories, Contexts, Characteristics, and Methods across the corpus.", zh: "按理论、情境、特征与方法维度高度浓缩全语料库进展。" },
      },
      {
        code: "Table 3",
        title: { vi: "Chương trình Nghiên cứu Tương lai (Future Research Agenda)", en: "Actionable Future Research Questions Table", zh: "未来研究议程与具体待解问题表" },
        purpose: { vi: "Đề xuất 8–12 câu hỏi nghiên cứu cụ thể gắn với từng lỗ hổng lý thuyết/phương pháp vừa phát hiện.", en: "Translates identified gaps into 8–12 testable future research questions.", zh: "将发现的理论与方法缺口转化为 8–12 个可检验的未来研究问题。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 4,
        badDraftEn:
          "Smith (2020) studied AI in banking. Jones (2021) also studied AI in retail. Lee (2022) found a positive effect of chatbots on satisfaction.",
        goodQ1En:
          "Synthesizing across 94 empirical studies (Table 2), two sharply diverging patterns emerge: whereas informational chatbots consistently elevate efficiency in transactional settings (78% of studies), anthropomorphized agents trigger uncanny-valley resistance in high-stakes financial advice.",
        diagnosis: {
          vi: "Chấm dứt kiểu liệt kê 'Tác giả A nói... Tác giả B nói...' (annotated bibliography); bài SLR Q1 phải tổng hợp theo chủ đề, tỷ lệ thực nghiệm và mâu thuẫn cơ chế.",
          en: "Eliminate author-by-author laundry lists; synthesize cross-study regularities, empirical proportions, and boundary contradictions.",
          zh: "杜绝“A 说了……B 说了……”式文献堆砌，必须按主题、实证占比与机制分歧展开高阶综合。",
        },
      },
    ],
  },
  "multi-study-exp": {
    code: "05",
    shortLabel: { vi: "Thí nghiệm Đa nghiên cứu", en: "Multi-Study Experiments", zh: "多研究行为实验" },
    relatedLabHref: "/thi-nghiem",
    relatedLabLabel: {
      vi: "Thiết kế Thí nghiệm 2×2 tại /thi-nghiem",
      en: "Design 2x2 Experiments in Experiment Studio",
      zh: "前往社会科学实验工作室设计 2×2 实验",
    },
    requiredExhibits: [
      {
        code: "Table 1",
        title: { vi: "Bảng Tổng quan Chuỗi 4–6 Nghiên cứu (Overview of Studies)", en: "Overview of Multi-Study Package", zh: "多研究实验链条总览表" },
        purpose: { vi: "Tóm tắt mục tiêu, thiết kế, N, biến phụ thuộc (DV) và kết quả chính của từng Study.", en: "Maps role, factorial design, N, behavioral DV, and key finding per study.", zh: "汇总各子研究定位、设计、样本量、行为因变量与核心发现。" },
      },
      {
        code: "Fig 1",
        title: { vi: "Biểu đồ Tương tác 2×2 (Means + 95% CI Error Bars)", en: "2x2 Interaction Cell-Means Plot (95% CI)", zh: "2×2 交互效应均值与 95% 置信区间图" },
        purpose: { vi: "Hiển thị trực quan hiệu ứng suy giảm hoặc đảo chiều kèm thanh sai số 95% CI trung thực.", en: "Visualizes attenuation or crossover interaction with honest 95% CI bars.", zh: "诚实呈现衰减或交叉交互模式及 95% 误差线。" },
      },
      {
        code: "Table 2",
        title: { vi: "Phân tích Gộp Nội bộ (Single-Paper Meta-Analysis)", en: "Single-Paper Meta-Analysis Summary", zh: "单篇论文内部元分析汇总表" },
        purpose: { vi: "Ước lượng cỡ hiệu ứng tổng hợp d và tính đồng nhất I² xuyên suốt tất cả các thí nghiệm.", en: "Estimates pooled effect size d and heterogeneity I2 across all studies.", zh: "跨所有子实验汇总估计合并效应量 d 与异质性 I²。" },
      },
      {
        code: "Appendix A",
        title: { vi: "Nguyên văn Kịch bản Thí nghiệm & Link Tiền đăng ký OSF", en: "Verbatim Experimental Stimuli & OSF Links", zh: "实验刺激材料原文与 OSF 预注册链接" },
        purpose: { vi: "Đảm bảo 100% tính minh bạch và khả năng tái lập thí nghiệm độc lập.", en: "Ensures 100% transparency and independent experimental replicability.", zh: "确保实验刺激 100% 透明与独立可复现。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 3,
        badDraftEn:
          "We dropped 42 participants who failed the manipulation check so that our treatment effect became statistically significant (p = 0.03).",
        goodQ1En:
          "Following our preregistration, we retained all randomized participants in the primary Intention-to-Treat (ITT) analysis to avoid post-treatment selection bias (Montgomery et al., 2018); a supplemental 2SLS CACE estimate yielded consistent results.",
        diagnosis: {
          vi: "Loại người trượt Manipulation Check phá vỡ ngẫu nhiên hóa (post-treatment bias); chuẩn Q1 giữ toàn bộ mẫu ITT và có thể bổ sung 2SLS CACE ở phụ lục.",
          en: "Dropping manipulation-check failures breaks randomization; preserve ITT in main tests and report CACE/LATE supplementally.",
          zh: "剔除操纵检验未通过者会破坏随机化；主检验须坚持意向性分析（ITT），可于附录补充 CACE 估计。",
        },
      },
    ],
  },
  "mixed-fsqca": {
    code: "06",
    shortLabel: { vi: "Hỗn hợp & fsQCA", en: "Mixed & fsQCA", zh: "混合方法与 fsQCA" },
    relatedLabHref: "/phuong-phap-nghien-cuu",
    relatedLabLabel: {
      vi: "Tra cứu Cây Phương pháp & fsQCA",
      en: "Explore Mixed Methods & fsQCA Guides",
      zh: "前往研究方法矩阵查阅混合与 fsQCA 指南",
    },
    requiredExhibits: [
      {
        code: "Fig 1",
        title: { vi: "Sơ đồ Quy trình Hỗn hợp & Mô hình Cấu hình Venn", en: "Sequential Mixed-Methods & Venn Model", zh: "混合研究流程图与组态韦恩图" },
        purpose: { vi: "Minh họa rõ điểm tích hợp (Point of Interface) giữa pha định tính và pha định lượng/fsQCA.", en: "Shows exact points of integration between qualitative and configurational phases.", zh: "标明质性与组态定量阶段的具体整合交汇点。" },
      },
      {
        code: "Table 1",
        title: { vi: "Bảng Mốc Hiệu chuẩn Tập mờ (Calibration Anchors) & Điều kiện Cần", en: "Direct Calibration Anchors & Necessity Test", zh: "模糊集校准锚点与必要条件检验表" },
        purpose: { vi: "Công khai 3 mốc lý thuyết (Full / Crossover / Non-membership) và kết quả Consistency điều kiện cần.", en: "Documents theoretical anchors and necessity consistency (< 0.90 check).", zh: "公开三项理论校准锚点与必要条件一致性检验结果。" },
      },
      {
        code: "Table 2",
        title: { vi: "Bảng Cấu hình Chuẩn Fiss (● / ⊗) cho Cả Y và ~Y", en: "Fiss Configuration Chart (Y and ~Y)", zh: "高结果（Y）与非高结果（~Y）Fiss 组态表" },
        purpose: { vi: "Phân biệt Core vs. Peripheral conditions, báo cáo Raw/Unique Coverage & Solution Consistency.", en: "Separates Core/Peripheral conditions and reports coverage for both Y and ~Y.", zh: "区分核心与边缘条件，并完整汇报正反结果的覆盖度与一致性。" },
      },
      {
        code: "Table 3",
        title: { vi: "Bảng Joint Display Tổng hợp Siêu Suy luận (Meta-Inferences)", en: "Mixed-Methods Joint Display Table", zh: "混合研究联合展示表（Joint Display）" },
        purpose: { vi: "Đặt song song Cấu hình fsQCA + Trích dẫn phỏng vấn gốc + Siêu suy luận lý thuyết.", en: "Aligns fsQCA recipes, verbatim qualitative quotes, and higher-order meta-inferences.", zh: "并列呈现 fsQCA 组态、受访者原话与高阶理论元推断。" },
      },
    ],
    proseDiffs: [
      {
        sectionIndex: 3,
        badDraftEn:
          "We calibrated all variables automatically using the 95th, 50th, and 5th sample percentiles and only ran fsQCA for high performance.",
        goodQ1En:
          "Anchor thresholds were grounded theoretically on our 7-point Likert scale (6 = full membership, 4 = crossover, 2 = full non-membership) rather than sample-dependent percentiles, and we tested both high performance (Y) and non-high performance (~Y) to verify causal asymmetry.",
        diagnosis: {
          vi: "Hiệu chuẩn theo phân vị mẫu làm mất tính so sánh lý thuyết (mọi mẫu đều bị ép có 50% cao / 50% thấp); luôn ưu tiên mốc lý thuyết tường minh và kiểm tra cả kết quả phủ định (~Y).",
          en: "Sample-percentile calibration distorts substantive meaning; anchor thresholds theoretically and always analyze the negated outcome (~Y).",
          zh: "机械套用样本分位数校准会丧失实质理论含义，应优先采用理论锚点并补充非高结果（~Y）的因果不对称检验。",
        },
      },
    ],
  },
};

export const EXTENDED_Q1_ANATOMY_TRACKS: ExtendedQ1AnatomyTrack[] = [
  ...Q1_PAPER_ANATOMY_TRACKS.map((base) => {
    const extra = GENRE_EXTRA_META[base.id];
    return {
      ...base,
      code: extra.code,
      shortLabel: extra.shortLabel,
      relatedLabHref: extra.relatedLabHref,
      relatedLabLabel: extra.relatedLabLabel,
      wordShares: DEFAULT_WORD_SHARES,
      requiredExhibits: extra.requiredExhibits,
      proseDiffs: extra.proseDiffs,
    };
  }),
  {
    ...NEW_Q1_GENRES[0],
    id: "multi-study-exp",
    code: GENRE_EXTRA_META["multi-study-exp"].code,
    shortLabel: GENRE_EXTRA_META["multi-study-exp"].shortLabel,
    relatedLabHref: GENRE_EXTRA_META["multi-study-exp"].relatedLabHref,
    relatedLabLabel: GENRE_EXTRA_META["multi-study-exp"].relatedLabLabel,
    wordShares: DEFAULT_WORD_SHARES,
    requiredExhibits: GENRE_EXTRA_META["multi-study-exp"].requiredExhibits,
    proseDiffs: GENRE_EXTRA_META["multi-study-exp"].proseDiffs,
  },
  {
    ...NEW_Q1_GENRES[1],
    id: "mixed-fsqca",
    code: GENRE_EXTRA_META["mixed-fsqca"].code,
    shortLabel: GENRE_EXTRA_META["mixed-fsqca"].shortLabel,
    relatedLabHref: GENRE_EXTRA_META["mixed-fsqca"].relatedLabHref,
    relatedLabLabel: GENRE_EXTRA_META["mixed-fsqca"].relatedLabLabel,
    wordShares: DEFAULT_WORD_SHARES,
    requiredExhibits: GENRE_EXTRA_META["mixed-fsqca"].requiredExhibits,
    proseDiffs: GENRE_EXTRA_META["mixed-fsqca"].proseDiffs,
  },
];
