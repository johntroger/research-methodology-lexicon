import type { SupportedLanguage } from "@/lib/i18n";
import { RESEARCH_METHODS } from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import { getMethodCodePack } from "@/lib/research-methods-code-templates";
import type { SavedMethodologyWorkspace } from "@/lib/research-methods-algorithms";
import { METHOD_ZH, METHOD_DETAIL_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";

export type ReviewerAttackCategory =
  | "endogeneity"
  | "cmb"
  | "sample"
  | "qualitative"
  | "ai-ethics";

export interface ReviewerDefenseCard {
  id: string;
  category: ReviewerAttackCategory;
  critiqueVi: string;
  critiqueEn: string;
  critiqueZh: string;
  technicalFixVi: string;
  technicalFixEn: string;
  technicalFixZh: string;
  rebuttalTemplateVi: string;
  rebuttalTemplateEn: string;
  rebuttalTemplateZh: string;
  dictSlug: string;
}

export const REVIEWER_DEFENSE_PLAYBOOK: ReviewerDefenseCard[] = [
  {
    id: "r2-endogeneity-ovb",
    category: "endogeneity",
    critiqueVi: "\"Ước lượng OLS/SEM của tác giả bị chệch do biến bị bỏ sót (Omitted Variable Bias) và nhân quả ngược. Không thể kết luận X gây ra Y!\"",
    critiqueEn: "\"Your OLS/SEM estimates suffer from omitted variable bias and reverse causality. Causal claims are unwarranted!\"",
    critiqueZh: "“您的回归/SEM 估计存在严重的遗漏变量偏误与双向因果问题，无法支持因果结论！”",
    technicalFixVi: "1) Chạy Gaussian Copula (PLS-SEM) hoặc Oster (2019) δ-bounds / Cinelli-Hazlett sensitivity. 2) Nếu có dữ liệu bảng: thêm Fixed Effects + biến công cụ IV/2SLS hoặc Staggered DID. 3) Hạ tông ngôn từ từ 'causal effect' xuống 'association' nếu không có định danh thực nghiệm.",
    technicalFixEn: "1) Run Gaussian Copula (PLS-SEM) or Oster (2019) δ-bounds / Cinelli-Hazlett sensitivity. 2) Add Fixed Effects, IV/2SLS, or Staggered DID if panel/shock exists. 3) Soften causal wording to 'association' where observational.",
    technicalFixZh: "1）补充高斯 Copula 检验或 Oster (2019) 系数稳定性边界；2）若有面板/外生冲击则引入固定效应、2SLS 或交错 DID；3）观察性研究适当克制因果措辞。",
    rebuttalTemplateVi: "Chúng tôi cảm ơn Phản biện đã chỉ ra rủi ro nội sinh. Để xử lý triệt để, chúng tôi đã: (1) bổ sung kiểm định Gaussian Copula / độ nhạy biến bị bỏ sót tại Bảng X (cho thấy kết quả chính vẫn ổn định, p > .05 cho hạng tử copula), (2) trình bày sơ đồ Causal DAG minh bạch tập biến kiểm soát tối thiểu, và (3) hiệu chỉnh ngôn từ trong mục Thảo luận để phản ánh chính xác mức độ suy luận của thiết kế nghiên cứu.",
    rebuttalTemplateEn: "We thank the Reviewer for highlighting endogeneity concerns. In response, we (1) added Gaussian Copula / omitted-variable sensitivity checks in Table X confirming the stability of our core path estimates, (2) included an explicit Causal DAG justifying our minimal adjustment set, and (3) calibrated our language in the Discussion to align strictly with our identification design.",
    rebuttalTemplateZh: "感谢审稿人指出内生性风险。我们在修订稿中：（1）在表 X 新增了高斯 Copula / 遗漏变量敏感性检验，证实核心估计稳健；（2）补充了 Causal DAG 论证最小调整集；并（3）在讨论部分谨慎校对了因果推断表述。",
    dictSlug: "endogeneity",
  },
  {
    id: "r2-twfe-staggered",
    category: "endogeneity",
    critiqueVi: "\"Chính sách được triển khai lệch pha qua nhiều năm nhưng tác giả vẫn dùng hồi quy TWFE truyền thống — ước lượng bị nhiễm trọng số âm!\"",
    critiqueEn: "\"Treatment rolls out in staggered waves, yet you rely on classic TWFE—estimates are contaminated by negative weights!\"",
    critiqueZh: "“政策呈多期交错实施，但作者仍套用传统 TWFE，估计结果受到负权重严重污染！”",
    technicalFixVi: "Chạy Goodman-Bacon Decomposition để định lượng tỷ trọng so sánh 'already-treated vs. newly-treated', sau đó thay thế hoặc đối chiếu bằng Callaway & Sant'Anna (2021) và Sun & Abraham (2021) kèm HonestDiD.",
    technicalFixEn: "Run Goodman-Bacon decomposition and re-estimate using heterogeneity-robust Callaway & Sant'Anna (2021) and Sun & Abraham (2021) alongside HonestDiD sensitivity bounds.",
    technicalFixZh: "执行 Goodman-Bacon 分解，并改用 Callaway & Sant'Anna (2021) 与 Sun & Abraham (2021) 异质性稳健估计量，附 HonestDiD 敏感性检验。",
    rebuttalTemplateVi: "Chúng tôi hoàn toàn đồng ý với nhận xét sắc bén này. Bản thảo chỉnh sửa đã bổ sung phân rã Goodman-Bacon và tái ước lượng toàn bộ mô hình bằng hai ước lượng vững với lệch pha là Callaway & Sant'Anna (2021) và Sun & Abraham (2021) (Bảng X & Hình Y). Kết quả ATT tiếp tục có ý nghĩa thống kê và nhất quán với phân tích sự kiện động.",
    rebuttalTemplateEn: "We fully agree with this important methodological point. We now report a Goodman-Bacon decomposition and re-estimate our main specifications using Callaway and Sant'Anna (2021) and Sun and Abraham (2021) in Table X and Figure Y. The dynamic ATT estimates remain statistically significant and consistent.",
    rebuttalTemplateZh: "我们完全认同审稿人的敏锐意见。修订稿已补充 Goodman-Bacon 分解，并采用 Callaway & Sant'Anna (2021) 与 Sun & Abraham (2021) 重新估计全部主回归（表 X 与图 Y），动态 ATT 结论保持稳健一致。",
    dictSlug: "callaway-santanna-staggered-did",
  },
  {
    id: "r2-cmb-cross-sectional",
    category: "cmb",
    critiqueVi: "\"Dữ liệu khảo sát tự báo cáo 1 thời điểm (cross-sectional) chắc chắn bị sai số phương pháp chung (CMB). Chỉ báo cáo Harman's single-factor test là không đủ chuẩn Q1!\"",
    critiqueEn: "\"Single-wave self-report survey data suffer from Common Method Bias (CMB). Harman's single-factor test alone is insufficient!\"",
    critiqueZh: "“单时点自陈问卷必然存在共同方法偏差（CMB），仅报告 Harman 单因子检验已不符合 Q1 期刊要求！”",
    technicalFixVi: "Bổ sung ít nhất 2 kiểm định nâng cao ngoài Harman: (1) Kock's (2015) Full Collinearity VIF (< 3.3), (2) CFA Marker Variable / Measured Latent Marker Variable (MLMV), và (3) mô tả chi tiết biện pháp phòng ngừa thủ tục (ẩn danh, tách mục hỏi, đảo thứ tự câu).",
    technicalFixEn: "Go beyond Harman by reporting (1) Kock's (2015) Full Collinearity VIF (< 3.3), (2) a Measured Latent Marker Variable (MLMV) or ULMC test, and (3) explicit procedural remedies (anonymity, psychological separation).",
    technicalFixZh: "除 Harman 检验外，补充：（1）全共线性 VIF < 3.3（Kock, 2015）；（2）潜变量标记法（MLMV / ULMC）；（3）详细披露匿名作答与题项心理隔离等程序控制措施。",
    rebuttalTemplateVi: "Chúng tôi thừa nhận giới hạn của kiểm định Harman đơn lẻ. Trong bản sửa đổi, chúng tôi đã bổ sung kiểm định Đa cộng tuyến toàn phần (Full Collinearity VIF; Kock, 2015 — tất cả VIF ≤ 2.4 < 3.3) và mô hình Biến đánh dấu tiềm ẩn (ULMC/MLMV), xác nhận sai số phương pháp chung không làm sai lệch các hệ số cấu trúc.",
    rebuttalTemplateEn: "We acknowledge the limitations of Harman's single-factor test alone. We have therefore added Kock's (2015) full collinearity assessment (all inner VIFs ≤ 2.4 < 3.3) and an unmeasured latent method factor / marker variable check, confirming that CMB does not materially distort our structural paths.",
    rebuttalTemplateZh: "我们认同单一 Harman 检验的局限性。修订稿已增补全共线性检验（全部内部 VIF ≤ 2.4 < 3.3）与标记变量检验，证实共同方法偏差未对核心结构路径产生实质性扭曲。",
    dictSlug: "common-method-bias",
  },
  {
    id: "r2-sample-power",
    category: "sample",
    critiqueVi: "\"Cỡ mẫu quá nhỏ hoặc thiếu căn cứ khoa học — tác giả chỉ trích dẫn 'quy tắc 10 lần' (10-times rule) đã lỗi thời!\"",
    critiqueEn: "\"Your sample size lacks rigorous justification—relying on the outdated '10-times rule' is unacceptable!\"",
    critiqueZh: "“样本量缺乏严谨功效论证，仅引用早已过时的‘十倍原则’无法令人信服！”",
    technicalFixVi: "Chạy ngay bộ tính cỡ mẫu ở Tab 02 (Kock & Hadaya 2018 Inverse Square Root cho PLS-SEM hoặc G*Power 3.1 A Priori + Sensitivity MDE) và đính kèm bảng độ nhạy Effect Size × Power.",
    technicalFixEn: "Compute formal power in Tab 02 (Kock & Hadaya 2018 Inverse Square Root for PLS-SEM or G*Power 3.1 a priori + MDE sensitivity table) and report exact parameters.",
    technicalFixZh: "使用本平台 02 号样本量引擎计算正规统计功效（PLS-SEM 逆平方根法或 G*Power 3.1 事前与 MDE 敏感性矩阵），并披露完整参数。",
    rebuttalTemplateVi: "Chúng tôi đã loại bỏ quy tắc 10 lần và thay thế bằng phân tích công suất thống kê chính thức theo Kock & Hadaya (2018) / G*Power 3.1 (α = 0.05, power = 0.80, kích thước tác động mục tiêu cụ thể). Cỡ mẫu thực tế của nghiên cứu vượt ngưỡng tối thiểu và đạt độ nhạy MDE đủ để phát hiện hiệu ứng nhỏ–trung bình.",
    rebuttalTemplateEn: "We removed the 10-times rule and replaced it with a formal power and MDE sensitivity analysis following Kock and Hadaya (2018) / G*Power 3.1 (α = 0.05, power = 0.80). Our achieved sample exceeds the required threshold and provides adequate power for small-to-medium effects.",
    rebuttalTemplateZh: "我们已删除十倍原则，改以 Kock & Hadaya (2018) 逆平方根法 / G*Power 3.1 正规统计功效与 MDE 敏感性分析替代，证实实际样本量满足 80% 以上功效要求。",
    dictSlug: "sample-size-determination-via-power-analysis",
  },
  {
    id: "r2-qual-rigor",
    category: "qualitative",
    critiqueVi: "\"Phần phân tích định tính giống như tóm tắt cảm tính — không thấy bằng chứng bão hòa lý thuyết hay quy trình mã hóa minh bạch!\"",
    critiqueEn: "\"The qualitative analysis reads like anecdotal summary—there is no transparent coding trail or evidence of saturation!\"",
    critiqueZh: "“质性分析流于主观案例摘录，缺乏透明编码轨迹与理论饱和证据！”",
    technicalFixVi: "Bổ sung Sơ đồ Cấu trúc Dữ liệu Gioia 3 tầng, Bảng Power Quotes ánh xạ từng mã bậc 1, nhật ký bão hòa (Saturation Log) và độ đồng thuận 2 người mã hóa (Cohen's κ / Peer debriefing).",
    technicalFixEn: "Add a 3-tier Gioia Data Structure figure, a Power-Quotes Evidence Table, an interview-by-interview saturation log, and dual-coder audit/peer debriefing documentation.",
    technicalFixZh: "补充 Gioia 三层数据结构图、受访者原话佐证表、逐场访谈饱和日志及双人编码审计记录。",
    rebuttalTemplateVi: "Để tăng cường tính minh bạch và độ tin cậy (trustworthiness), chúng tôi đã bổ sung Hình X trình bày đầy đủ Cấu trúc Dữ liệu 3 tầng theo Gioia, Bảng Phụ lục A chứa bằng chứng trích dẫn nguyên văn cho từng chủ đề bậc 2, cùng nhật ký bão hòa cho thấy 3 phỏng vấn cuối không phát sinh khái niệm bậc 1 mới.",
    rebuttalTemplateEn: "To strengthen analytical transparency and trustworthiness, we added Figure X depicting the full 3-tier Gioia Data Structure, Appendix Table A mapping representative power quotes to every 2nd-order theme, and a saturation log showing that the final three interviews yielded no new 1st-order concepts.",
    rebuttalTemplateZh: "为增强分析透明度与可信度，我们新增了图 X 完整呈现三层 Gioia 数据结构，在附录表 A 映射各二阶主题的代表性原话，并补充了理论饱和记录（最后 3 场访谈无新概念涌现）。",
    dictSlug: "gioia-methodology",
  },
  {
    id: "r2-ai-disclosure",
    category: "ai-ethics",
    critiqueVi: "\"Tác giả có sử dụng AI/LLM trong phân tích văn bản hoặc sàng lọc tài liệu nhưng không khai báo minh bạch và không thẩm định độ chính xác!\"",
    critiqueEn: "\"AI/LLM assistance was used in text coding or screening without transparent disclosure or human gold-standard validation!\"",
    critiqueZh: "“研究在文本编码或文献筛选中引入了 AI/LLM，但缺乏透明披露与人工黄金标准验证！”",
    technicalFixVi: "Thêm mục 'AI Usage Disclosure' nêu rõ tên model, phiên bản, ngày chạy, temperature, vai trò hỗ trợ + kết quả thẩm định trên tập vàng nhân công ngẫu nhiên (n ≥ 200, Macro-F1, Cohen's κ) và cam kết Human-in-the-Loop.",
    technicalFixEn: "Add an explicit AI Usage Disclosure naming exact model version, date, temperature, scope, and human gold-standard validation metrics (n ≥ 200, Macro-F1, Cohen's κ) confirming Human-in-the-Loop oversight.",
    technicalFixZh: "增设 AI 使用声明专节，明确模型版本、日期、温度参数与人工黄金验证集指标（n ≥ 200、Macro-F1、Cohen's κ），强调人在回路（HITL）复核。",
    rebuttalTemplateVi: "Chúng tôi đã bổ sung mục Khai báo Sử dụng AI chuẩn COPE/Elsevier tại Mục 3.5, công bố chính xác phiên bản mô hình, prompt cố định và kết quả đối chiếu chéo với 2 nhà nghiên cứu độc lập trên mẫu ngẫu nhiên n = 200 (Cohen's κ = 0.84, Macro-F1 = 0.87). Mọi quyết định học thuật và giải thích kết quả đều do nhóm tác giả kiểm duyệt hoàn toàn.",
    rebuttalTemplateEn: "We added a COPE/Elsevier-aligned AI Disclosure subsection (Section 3.5) specifying the exact model version, frozen prompt template, and human gold-standard validation on a random subset of n = 200 items (Cohen's κ = 0.84, Macro-F1 = 0.87), confirming full human-in-the-loop oversight.",
    rebuttalTemplateZh: "我们在第 3.5 节新增符合 COPE/Elsevier 规范的 AI 使用披露声明，公开模型版本、固定提示词及 200 条随机人工黄金集检验结果（Cohen's κ = 0.84, Macro-F1 = 0.87），确保全程由人类研究者审核把关。",
    dictSlug: "ai-disclosure-statement",
  },
];

export function buildSection3Draft(params: {
  lang: SupportedLanguage;
  topic: string;
  primarySlug: string;
  secondarySlug: string;
  workspace: SavedMethodologyWorkspace;
  includeAiDisclosure: boolean;
}): string {
  const { lang, topic, primarySlug, secondarySlug, workspace, includeAiDisclosure } = params;
  const primary = RESEARCH_METHODS.find((m) => m.slug === primarySlug) ?? RESEARCH_METHODS[0];
  const secondary = secondarySlug
    ? RESEARCH_METHODS.find((m) => m.slug === secondarySlug) ?? null
    : null;
  const enr1 = getMethodEnrichment(primary.slug);
  const pack1 = getMethodCodePack(primary.slug);
  const zh1 = METHOD_DETAIL_ZH[primary.slug];

  const cleanTopic =
    topic.trim() ||
    (lang === "vi"
      ? enr1.sampleTopicVi
      : lang === "zh"
        ? `基于${METHOD_ZH[primary.slug]?.name ?? primary.shortName}的实证研究`
        : enr1.sampleTopicEn);

  if (lang === "vi") {
    return [
      `# 3. Phương pháp Nghiên cứu (Bản nháp chuẩn cấu trúc Q1)`,
      `> **Đề tài:** ${cleanTopic}`,
      "",
      `## 3.1. Thiết kế Nghiên cứu & Lý do Lựa chọn Phương pháp`,
      `Nghiên cứu này áp dụng **${primary.nameVi}** (${primary.nameEn})${
        secondary ? ` kết hợp bổ trợ với **${secondary.nameVi}** (${secondary.nameEn})` : ""
      } nhằm trả lời các câu hỏi nghiên cứu đề ra. ${primary.whenToUseVi}`,
      `- **Tài liệu nền tảng tham chiếu:** ${primary.seminalCitations[0]}`,
      "",
      `## 3.2. Chọn mẫu, Cỡ mẫu & Công suất Thống kê`,
      workspace.lastSampleSummary
        ? `- **Kết quả tính cỡ mẫu từ Workspace:** ${workspace.lastSampleSummary}`
        : `- **Chuẩn cỡ mẫu tham chiếu:** ${enr1.sampleAndDataVi}`,
      `- **Kiểm soát chất lượng dữ liệu:** ${
        workspace.lastCsvSummary ||
        "[Chèn mô tả quy trình lọc phiếu bất thường, kiểm định non-response bias và tỷ lệ dữ liệu khuyết]"
      }`,
      "",
      `## 3.3. Chiến lược Định danh & Biến Kiểm soát`,
      workspace.lastDagFormula
        ? `- **Công thức định danh từ Causal DAG:** \`${workspace.lastDagFormula}\` (đã loại trừ các biến Bad Controls gồm Mediator và Collider).`
        : `- **Đo lường & Kiểm soát:** Mọi biến kiểm soát đều được lập luận dựa trên lý thuyết nền [Cite: ...] nhằm ngăn chặn thiên lệch biến bị bỏ sót và tránh kiểm soát nhầm biến trung gian/hội tụ.`,
      "",
      `## 3.4. Quy trình Ước lượng & Kiểm định Độ bền (Robustness Suite)`,
      `- **Ngưỡng thẩm định Q1:** ${enr1.benchmarksVi.join(" ")}`,
      ...pack1.robustnessSuiteVi.map((r, i) => `${i + 1}. ${r}`),
      ...(includeAiDisclosure
        ? [
            "",
            `## 3.5. Khai báo Minh bạch Sử dụng AI (AI Usage Disclosure)`,
            `Nhóm tác giả sử dụng công cụ AI hỗ trợ ở mức giới hạn cho [kiểm tra diễn đạt học thuật / tạo khung mã nguồn phân tích tái lập], với quy trình kiểm duyệt hoàn toàn bởi con người (Human-in-the-Loop). Không có dữ liệu thực nghiệm nào được tạo giả lập bằng AI, và toàn bộ tài liệu trích dẫn đều được xác minh thủ công từ nguồn gốc.`,
          ]
        : []),
    ].join("\n");
  }

  if (lang === "zh") {
    const pName = METHOD_ZH[primary.slug]?.name ?? primary.nameEn;
    const sName = secondary ? METHOD_ZH[secondary.slug]?.name ?? secondary.nameEn : "";
    return [
      `# 3. 研究方法（Q1 期刊标准结构草稿）`,
      `> **研究课题：** ${cleanTopic}`,
      "",
      `## 3.1 研究设计与方法选择依据`,
      `本研究采用 **${pName}**（${primary.nameEn}）${
        secondary ? `，并辅以 **${sName}**（${secondary.nameEn}）进行多方法互证` : ""
      }。${METHOD_ZH[primary.slug]?.summary ?? primary.whenToUseEn}`,
      `- **方法论奠基文献：** ${primary.seminalCitations[0]}`,
      "",
      `## 3.2 抽样设计、样本量与统计功效`,
      workspace.lastSampleSummary
        ? `- **已保存的样本量功效结果：** ${workspace.lastSampleSummary}`
        : `- **样本量参考标准：** ${zh1?.sampleAndData ?? enr1.sampleAndDataEn}`,
      `- **数据质量审计：** ${
        workspace.lastCsvSummary || "[在此补充异常样本筛选、缺失值处理与无回应偏差检验细节]"
      }`,
      "",
      `## 3.3 识别策略与控制变量设定`,
      workspace.lastDagFormula
        ? `- **基于 Causal DAG 的最优识别公式：** \`${workspace.lastDagFormula}\`（已排除中介与碰撞坏控制变量）。`
        : `- **变量识别说明：** 全部控制变量均基于理论文献 [Cite: ...] 审慎纳入，避免遗漏变量偏误与过度控制偏误。`,
      "",
      `## 3.4 估计流程与稳健性检验套件`,
      `- **Q1 核心检验基准：** ${zh1?.benchmark ?? enr1.benchmarksEn[0]}`,
      ...pack1.robustnessSuiteZh.map((r, i) => `${i + 1}. ${r}`),
      ...(includeAiDisclosure
        ? [
            "",
            `## 3.5 人工智能使用透明披露声明（AI Disclosure）`,
            `本研究仅在[语言润色 / 可复现分析脚本辅助编写]环节有限度地使用 AI 工具，全程执行人在回路（Human-in-the-Loop）人工复核。严禁使用 AI 生成任何实证数据，所有参考文献均经人工核验原始出处。`,
          ]
        : []),
    ].join("\n");
  }

  return [
    `# 3. Methodology (Q1-Structured Draft Blueprint)`,
    `> **Study Topic:** ${cleanTopic}`,
    "",
    `## 3.1 Research Design & Methodological Justification`,
    `To address our research questions, this study employs **${primary.nameEn}**${
      secondary ? ` complemented by **${secondary.nameEn}**` : ""
    }. ${primary.whenToUseEn}`,
    `- **Seminal Methodological Anchor:** ${primary.seminalCitations[0]}`,
    "",
    `## 3.2 Sampling Strategy & Statistical Power`,
    workspace.lastSampleSummary
      ? `- **Workspace Power Justification:** ${workspace.lastSampleSummary}`
      : `- **Sample & Data Benchmark:** ${enr1.sampleAndDataEn}`,
    `- **Data Quality Screening:** ${
      workspace.lastCsvSummary ||
      "[Insert screening thresholds for attention checks, straight-lining, missingness, and non-response bias]"
    }`,
    "",
    `## 3.3 Identification Strategy & Control Selection`,
    workspace.lastDagFormula
      ? `- **Causal DAG Adjustment Formula:** \`${workspace.lastDagFormula}\` (verified free of mediator/collider bad controls).`
      : `- **Control Variable Rationale:** All covariates are theoretically anchored [Cite: ...] to mitigate omitted-variable bias while avoiding post-treatment and collider controls.`,
    "",
    `## 3.4 Estimation Protocol & Robustness Suite`,
    `- **Q1 Empirical Benchmarks:** ${enr1.benchmarksEn.join(" ")}`,
    ...pack1.robustnessSuiteEn.map((r, i) => `${i + 1}. ${r}`),
    ...(includeAiDisclosure
      ? [
          "",
          `## 3.5 AI Transparency & Disclosure Statement`,
          `Generative AI tools were used strictly in a bounded assistive capacity for [copy-editing / reproducible code scaffolding] under full human-in-the-loop supervision. No synthetic data were substituted for human/empirical observations, and all citations were independently verified against primary sources.`,
        ]
      : []),
  ].join("\n");
}
