import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const COMPUTATIONAL_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "computational-text-nlp": {
    methodSlug: "computational-text-nlp",
    accent: "emerald",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Văn bản Tính toán & NLP / LLM (Text-as-Data) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Computational Text, NLP & LLM-as-Annotator (DSL) in the AI Era",
      zh: "旗舰专项升级：AI 时代的计算文本分析与 NLP / LLM (DSL 去偏推断) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến DSL/BERTopic/LLM · Kiểm toán F1, Drift & Debiasing · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: NLP/DSL Router & Code · Gold-Standard F1 & Bias Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：NLP/DSL 选型与代码 · 金标准 F1 与去偏审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "design-based-supervised-learning-dsl", label: "DSL Debiasing ↗" },
      { slug: "large-language-models-in-research", label: "LLMs in Research ↗" },
      { slug: "latent-dirichlet-allocation", label: "Topic Modeling ↗" },
      { slug: "krippendorffs-alpha", label: "Krippendorff α ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Pipeline NLP / DSL & Sinh Code", en: "1. NLP / DSL Router & Code", zh: "1. NLP/DSL 选型与代码" },
      auditor: { vi: "2. Kiểm toán Gold F1, DSL & Độ ổn định", en: "2. Gold F1 & DSL Auditor", zh: "2. 金标准 F1 与 DSL 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Đo lường rủi ro khí hậu và mức độ cam kết thực chất trong biên bản họp công bố kết quả kinh doanh (Earnings Calls) bằng LLM + DSL",
      en: "Measuring corporate climate-risk exposure and greenwashing tone in earnings calls using LLM annotation and DSL debiased inference",
      zh: "基于 LLM 标注与 DSL 去偏推断测度上市公司业绩说明会中的气候风险暴露",
    },
    auditReportPrefix: "computational-nlp-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Văn bản & Suy luận Khử thiên lệch LLM (Egami et al., 2024)",
      en: "Q1 Computational Text & Debiased LLM Inference Audit (Egami et al., 2024)",
      zh: "Q1 计算文本分析与 LLM 去偏推断审计报告 (Egami 等, 2024)",
    },
    routerScenarios: [
      {
        id: "llm-dsl-inference",
        label: { vi: "LLM-as-Annotator + Hồi quy Hạ nguồn (DSL — Egami et al., 2024)", en: "LLM Annotation + Downstream Regression (DSL)", zh: "LLM 大规模标注 + 下游回归 (DSL 去偏)" },
        summary: {
          vi: "Dùng LLM gán nhãn hàng chục nghìn văn bản rồi đưa vào hồi quy OLS/Logit/DID -> BẮT BUỘC hiệu chỉnh thiên lệch sai số đo lường bằng DSL.",
          en: "Classify thousands of texts via LLM and feed into OLS/Logit/DID -> MUST debias misclassification error via Design-Based Supervised Learning (DSL).",
          zh: "用 LLM 标注数万文本并放入下游 OLS/Logit/DID 回归 -> 必须用基于设计的监督学习 (DSL) 消除错分偏误。",
        },
        recommendedEstimator: {
          vi: "Open-Weight / Reproducible LLM (temp = 0) + Probability-Sampled Human Gold Set (n >= 300) + R `dsl` Estimator",
          en: "Pinned Open-Weight LLM (temp = 0) + Probability-Sampled Gold Set (n >= 300) + R `dsl` Debiasing",
          zh: "固定版本开源 LLM (temp=0) + 概率抽样人工金标准 (n >= 300) + R `dsl` 去偏估计",
        },
        robustnessPair: {
          vi: "Kiểm định độ nhạy Prompt (3 biến thể prompt) + So sánh 2 họ LLM độc lập (vd: Llama vs. Qwen/GPT) + Macro-F1 từng lớp",
          en: "3-variant prompt sensitivity + Cross-family LLM check (e.g., Llama vs. GPT) + Per-class Macro-F1",
          zh: "3 组提示词扰动敏感性 + 跨模型家族对比 + 各类别 Macro-F1 报告",
        },
        rationale: {
          vi: "Egami et al. (2024) chứng minh kể cả khi LLM đạt F1 = 90%, sai số phân loại tương quan với biến X vẫn làm chệch hệ số hồi quy hạ nguồn và sai p-value. Gói R `dsl` khôi phục tính không chệch tiệm cận.",
          en: "Egami et al. (2024) prove that even 90%-accurate LLM labels bias downstream regressions when errors correlate with covariates. `dsl` restores asymptotic unbiasedness.",
          zh: "Egami 等 (2024) 证明即便 LLM 准确率达 90%，错分误差仍会扭曲下游回归系数与 p 值；`dsl` 可恢复渐近无偏推断。",
        },
        pitfallWarning: {
          vi: "Dùng API đóng không ghim phiên bản (model drift) và đưa thẳng cột nhãn AI vào hồi quy không hiệu chỉnh DSL.",
          en: "Using unpinned proprietary APIs (silent model drift) and plugging raw LLM labels straight into regressions.",
          zh: "使用未锁定版本的闭源 API 造成模型漂移，且未经 DSL 校正直接将 AI 标签代入回归。",
        },
        glossaryLinks: [
          { slug: "design-based-supervised-learning-dsl", label: "DSL Debiasing ↗" },
          { slug: "large-language-models-in-research", label: "LLMs ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (dsl — Egami et al., 2024)",
            code: `# Q1 Debiased Downstream Inference with LLM Labels (Egami et al., 2024)
# install.packages("dsl")
library(dsl)

# y_human: NA for unlabeled docs, gold label for probability-sampled subset (n >= 300)
# y_llm:   LLM predicted label for ALL N documents
# sample_prob: known inclusion probability into the human gold-standard sample
out_dsl <- dsl(
  model = "lm",
  formula = outcome_var ~ y_human + firm_size + leverage,
  predicted_var = "y_human",
  prediction = "y_llm",
  data = df_corpus,
  seed = 2026
)
summary(out_dsl)`,
          },
          {
            id: "python",
            label: "Python (Reproducible Local/Pinned Eval)",
            code: `from sklearn.metrics import classification_report, f1_score
import numpy as np

# Audit LLM predictions against probability-sampled human gold standard
print(classification_report(df_gold["human_label"], df_gold["llm_pred"], digits=3))
macro_f1 = f1_score(df_gold["human_label"], df_gold["llm_pred"], average="macro")
print(f"Macro-F1: {macro_f1:.3f} (Check rare-class recall explicitly!)")`,
          },
        ],
      },
      {
        id: "bertopic-stm",
        label: { vi: "Khám phá Chủ đề & Biến thiên Ngữ nghĩa (BERTopic / STM)", en: "Topic & Semantic Discovery (BERTopic / STM)", zh: "主题与语义演化发现 (BERTopic / STM)" },
        summary: {
          vi: "Khám phá cấu trúc chủ đề ẩn từ hàng chục nghìn văn bản gắn với siêu dữ liệu thời gian/nhóm (Structural Topic Model hoặc BERTopic).",
          en: "Discovers latent topical structure across large corpora linked to time/group metadata via BERTopic or Structural Topic Models (STM).",
          zh: "基于 BERTopic 或结构主题模型 (STM) 从大规模语料中发掘潜在主题并关联时间/分组协变量。",
        },
        recommendedEstimator: {
          vi: "Structural Topic Model (`stm` in R) cho suy luận hiệp biến hoặc BERTopic (Sentence-Transformers + UMAP + HDBSCAN + c-TF-IDF)",
          en: "Structural Topic Model (`stm`) for covariate inference or BERTopic (Embeddings + UMAP + HDBSCAN)",
          zh: "结构主题模型 (`stm`) 用于协变量推断，或 BERTopic（语义向量 + UMAP + HDBSCAN）",
        },
        robustnessPair: {
          vi: "Kiểm định chất lượng chủ đề bằng con người (Word Intrusion & Topic Intrusion — Chang et al., 2009) + Độ ổn định qua nhiều Random Seeds",
          en: "Human validation via Word/Topic Intrusion (Chang et al., 2009) + Multi-seed stability check",
          zh: "人工词汇侵入/主题侵入检验 (Chang 等, 2009) + 多随机种子稳定性验证",
        },
        rationale: {
          vi: "Chỉ tối ưu điểm coherence toán học ($C_v$) thường không tương quan với khả năng diễn giải của con người. Kết hợp STM/BERTopic với kiểm định nội dung thủ công là chuẩn mực Q1.",
          en: "Automated coherence metrics alone correlate poorly with human interpretability; pairing STM/BERTopic with human validation is mandatory.",
          zh: "单纯追求自动一致性分数往往与人类可解释性脱节，必须结合人工验证与种子稳定性核查。",
        },
        pitfallWarning: {
          vi: "Không cố định `random_state` trong UMAP/BERTopic khiến mỗi lần chạy lại ra số cụm và nhãn hoàn toàn khác nhau.",
          en: "Forgetting to fix UMAP random seeds in BERTopic, making topic clusters completely non-reproducible.",
          zh: "未固定 UMAP 随机种子导致每次运行 BERTopic 聚类结果均无法复现。",
        },
        glossaryLinks: [
          { slug: "latent-dirichlet-allocation", label: "Topic Modeling ↗" },
          { slug: "krippendorffs-alpha", label: "Reliability ↗" },
        ],
        codeSnippets: [
          {
            id: "python",
            label: "Python (Reproducible BERTopic)",
            code: `from bertopic import BERTopic
from umap import UMAP
from sentence_transformers import SentenceTransformer

embed_model = SentenceTransformer("BAAI/bge-m3")  # strong multilingual (VI/EN/ZH)
umap_model = UMAP(n_neighbors=15, n_components=5, min_dist=0.0, metric="cosine", random_state=42)
topic_model = BERTopic(embedding_model=embed_model, umap_model=umap_model, verbose=True)
topics, probs = topic_model.fit_transform(docs)
print(topic_model.get_topic_info().head(10))`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "gold_n",
        kind: "number",
        label: { vi: "Cỡ mẫu Chuẩn vàng (Human Gold-Standard Validation n)", en: "Probability-Sampled Human Gold-Standard Size (n)", zh: "概率抽样人工金标准校验集规模 (n)" },
        min: 0,
        max: 1000,
        step: 50,
        defaultValue: 350,
        benchmarkLabel: "n >= 300 (ideal >= 500 for DSL)",
        evaluate: (v) =>
          v >= 300
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1 cho đánh giá Macro-F1 và hiệu chỉnh suy luận DSL (Egami et al., 2024).", en: "Strong Q1 gold-standard sample supporting class-level F1 and DSL debiasing.", zh: "金标准规模充足，稳健支撑各类别 F1 与 DSL 去偏推断。" } }
            : v >= 150
              ? { status: "warn", note: { vi: "Cỡ mẫu trung bình (150–299): khoảng tin cậy DSL có thể rộng ở các lớp hiếm — cân nhắc stratified sampling.", en: "Moderate size (150-299): use stratified sampling to ensure rare-class precision.", zh: "规模偏紧：建议对稀有类别采用分层抽样以稳固估计。" } }
              : { status: "fail", note: { vi: "Quá ít mẫu chuẩn vàng (< 150): không đủ chứng minh độ chính xác của mô hình NLP/LLM!", en: "Insufficient gold labels (< 150): cannot validate LLM classification accuracy.", zh: "人工金标准严重不足（< 150）：无法证明 NLP/LLM 分类有效性！" } },
      },
      {
        id: "macro_f1",
        kind: "number",
        label: { vi: "Điểm Macro-F1 trên Tập Kiểm định Độc lập (Held-Out Test)", en: "Held-Out Test Macro-F1 Score", zh: "独立测试集 Macro-F1 分数" },
        min: 0.4,
        max: 1.0,
        step: 0.02,
        defaultValue: 0.86,
        benchmarkLabel: "Macro-F1 >= 0.80",
        evaluate: (v) =>
          v >= 0.8
            ? { status: "pass", note: { vi: "Hiệu năng phân loại cao và cân bằng trên cả lớp thiểu số (>= 0.80).", en: "Strong, balanced classification performance including minority classes.", zh: "分类精度优异且兼顾少数类别（>= 0.80）。" } }
            : v >= 0.7
              ? { status: "warn", note: { vi: "Mức khá (0.70–0.79): bắt buộc dùng hiệu chỉnh DSL nếu đưa vào hồi quy và báo cáo ma trận nhầm lẫn.", en: "Moderate (0.70-0.79): DSL debiasing is strictly mandatory for downstream inference.", zh: "中等水平：接入下游回归时必须执行 DSL 去偏并报告混淆矩阵。" } }
              : { status: "fail", note: { vi: "Độ chính xác thấp (< 0.70): cần tinh chỉnh codebook, dùng few-shot / fine-tune RoBERTa hoặc DeBERTa!", en: "Low accuracy (< 0.70): refine codebook or fine-tune a supervised transformer.", zh: "精度过低（< 0.70）：须优化编码规则或微调监督式预训练模型！" } },
      },
      {
        id: "dsl_applied",
        kind: "boolean",
        label: { vi: "Đã áp dụng Hiệu chỉnh Khử thiên lệch (DSL / PPI) cho Hồi quy Hạ nguồn", en: "Debiased Downstream Inference (DSL / PPI) Applied", zh: "下游回归已应用 DSL / PPI 去偏推断校正" },
        defaultValue: true,
        benchmarkLabel: "Q1 Frontier (2024+)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chuẩn mực hàng đầu 2024–2026: triệt tiêu hoàn toàn thiên lệch sai số đo lường từ nhãn AI.", en: "Cutting-edge 2024-2026 standard: eliminates attenuation and misclassification bias.", zh: "2024-2026 前沿标杆：彻底消除 AI 代理标签引发的错分偏误。" } }
            : { status: "warn", note: { vi: "Nếu đưa trực tiếp nhãn AI vào hồi quy, hãy bổ sung ước lượng `dsl` để chặn phản biện sai số đo lường.", en: "Add R `dsl` estimation whenever LLM labels enter regressions as predictors or outcomes.", zh: "若将 LLM 标签放入回归，强烈建议补充 R `dsl` 稳健去偏检验。" } },
      },
      {
        id: "open_repro",
        kind: "boolean",
        label: { vi: "Đã ghim phiên bản Model/Seed, temp = 0 & kiểm định độ nhạy Prompt", en: "Pinned Model Version/Seeds, temp = 0 & Prompt Sensitivity Verified", zh: "已锁定模型版本/种子、temp=0 并完成提示词敏感性检验" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Reproducibility",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn tái lập khoa học cho các tạp chí tính toán (Political Analysis, MS, Marketing Science).", en: "Full computational reproducibility for top quantitative journals.", zh: "完全符合顶级计算社科期刊的可复现性要求。" } }
            : { status: "fail", note: { vi: "Thiếu thông tin tái lập model/prompt: Reviewer sẽ yêu cầu bổ sung ngay ở vòng 1.", en: "Missing model-version or prompt sensitivity logs triggers immediate revision.", zh: "缺少模型版本或提示词敏感性记录将在首轮被退修。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm coi nhãn dự đoán của LLM là Ground Truth tuyệt đối", en: "No Treating Raw LLM Labels as Error-Free Ground Truth", zh: "严禁将未校正 LLM 预测标签当作绝对真值" }, detail: { vi: "Mọi nhãn LLM đều có sai số hệ thống; bắt buộc kiểm định trên gold standard và hiệu chỉnh DSL.", en: "All LLM labels contain systematic errors; validate on human gold labels and apply DSL.", zh: "所有大模型标签均含系统误差，必须经过人工金标准校验与 DSL 校正。" } },
      { zone: "red", title: { vi: "Cấm rò rỉ dữ liệu kiểm định (Data Leakage) khi tinh chỉnh Prompt", en: "No Tuning Prompts on the Held-Out Validation Set", zh: "严禁在测试集上反复调优提示词造成数据泄漏" }, detail: { vi: "Phải tách riêng Dev Set để chỉnh prompt và Held-Out Test Set chỉ chạy duy nhất 1 lần cuối cùng.", en: "Tune prompts strictly on a Dev Set and evaluate once on a sealed Held-Out Test Set.", zh: "必须在开发集调优提示词，在封存测试集上仅做一次最终评估。" } },
      { zone: "red", title: { vi: "Cấm dùng từ điển cảm xúc cũ kỹ (vd: Bing/NRC) cho văn bản tài chính mà không kiểm chứng", en: "No Unvalidated Generic Sentiment Lexicons on Technical Corpora", zh: "严禁未经验证将通用情感词典硬套于财经专业文本" }, detail: { vi: "Từ 'liability' hay 'tax' mang nghĩa trung tính trong kế toán nhưng bị từ điển cũ gán nhãn tiêu cực sai lệch.", en: "Words like 'liability' or 'depreciation' are neutral in accounting but misclassified as negative by generic dictionaries.", zh: "诸如 liability、tax 等专业术语在通用词典中会被严重误判为负面。" } },
      { zone: "yellow", title: { vi: "So sánh Open-Weight LLM cục bộ (Llama/Qwen) với Commercial API", en: "Benchmark Open-Weight Models Against Closed APIs", zh: "开源权重模型与闭源 API 并行基准对比" }, detail: { vi: "Khuyến khích chạy ít nhất 1 mô hình open-weight (Ollama/vLLM) để đảm bảo tái lập vĩnh viễn khi API đóng thay đổi.", en: "Include at least one open-weight model checkpoint so results remain reproducible if commercial APIs deprecate.", zh: "建议至少并行验证一个开源权重模型，防止闭源 API 下线导致不可复现。" } },
      { zone: "yellow", title: { vi: "Kiểm định Data Contamination (Rò rỉ tập huấn luyện LLM)", en: "Pre-Training Data Contamination Audit", zh: "预训练数据污染排查" }, detail: { vi: "Với dữ liệu lịch sử công khai (báo cáo tài chính, bài báo cũ), kiểm tra xem LLM có đang 'nhớ' kết quả tương lai (look-ahead bias) không.", en: "For historical public corpora, guard against look-ahead bias where an LLM memorized post-period outcomes.", zh: "处理历史公开文本时，须警惕大模型记忆未来事件引发的前视偏误。" } },
      { zone: "yellow", title: { vi: "Kết hợp BERTopic với Human-in-the-Loop Intrusion Tests", en: "Human Intrusion Validation for Topic Models", zh: "主题模型人工侵入检验" }, detail: { vi: "Không chỉ dựa vào coherence score; cho 2 chuyên gia đọc top từ khóa & 10 văn bản đại diện mỗi chủ đề.", en: "Pair automated coherence with human reading of top terms and 10 exemplar documents per topic.", zh: "结合人工精读各主题高频词与 10 篇代表文本核验语义连贯性。" } },
      { zone: "green", title: { vi: "Sinh mã tiền xử lý văn bản, BERTopic, STM & R `dsl`", en: "Reproducible NLP, BERTopic & `dsl` Pipelines", zh: "标准化 NLP、BERTopic 与 `dsl` 脚本" }, detail: { vi: "Tự động hóa pipeline sạch, cố định seed và xuất báo cáo hiệu năng phân lớp đầy đủ.", en: "Scaffold clean, seeded Python/R text-as-data pipelines and full classification tables.", zh: "快速搭建固定随机种子的 Python/R 文本分析与分类报告流水线。" } },
      { zone: "green", title: { vi: "Lưu trữ toàn bộ Prompt, Model Hash & Confusion Matrix vào Appendix", en: "Full Prompt & Model-Card Appendix Archiving", zh: "完整提示词、模型哈希与混淆矩阵归档" }, detail: { vi: "Đáp ứng hoàn hảo tiêu chuẩn minh bạch tính toán của Management Science & Marketing Science.", en: "Meet top journal computational-transparency standards effortlessly.", zh: "全面满足顶刊计算透明度与可复现归档规范。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ diễn biến chủ đề theo thời gian & ma trận nhầm lẫn", en: "Temporal Topic & Confusion-Matrix Plotting", zh: "主题时间演化与混淆矩阵可视化" }, detail: { vi: "Xuất biểu đồ sắc nét minh họa xu hướng chủ đề và phân bố sai số theo từng lớp.", en: "Render crisp temporal topic-prevalence plots and per-class error heatmaps.", zh: "绘制高清主题演化曲线与分类误差热力图。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Phân tích Văn bản Tính toán này sử dụng mô hình ngôn ngữ có ghim phiên bản cố định (temperature = 0) để gán nhãn văn bản, được kiểm định độc lập trên tập chuẩn vàng lấy mẫu xác suất do hai chuyên gia gắn nhãn và hiệu chỉnh suy luận hạ nguồn bằng Design-Based Supervised Learning (`dsl`, Egami et al., 2024). Toàn bộ prompt, mã nguồn và ma trận nhầm lẫn được công bố đầy đủ.",
      en: "This computational text study used pinned-version LLMs (temperature = 0) for corpus annotation, benchmarked against a probability-sampled dual-human gold standard and corrected for downstream regression inference via Design-Based Supervised Learning (`dsl`, Egami et al., 2024). All prompts, scripts, and confusion matrices are publicly archived.",
      zh: "本计算文本研究采用锁定版本的模型（temperature=0）进行语料标注，在概率抽样的双人金标准集上独立核验精度，并在下游回归中采用基于设计的监督学习 (`dsl`, Egami 等, 2024) 进行去偏推断。全部提示词、代码与混淆矩阵均完整公开归档。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn Kiến trúc NLP (Fine-Tuned / LLM+DSL / BERTopic)", en: "NLP Architecture Selection", zh: "NLP 技术架构选型" }, goal: { vi: "Chọn phương pháp đo lường tối ưu theo cỡ mẫu và mục tiêu hồi quy", en: "Pick optimal text-as-data pipeline for downstream goals", zh: "依据语料规模与回归目标选定最优文本分析方案" }, prompt: { vi: "Cho đề tài [TOPIC] với kho văn bản cỡ lớn, hãy so sánh 3 hướng: (1) Zero/Few-shot LLM + DSL debiasing, (2) Fine-tune DeBERTa/PhoBERT/FinBERT, và (3) BERTopic/STM. Đề xuất lựa chọn tối ưu kèm chiến lược lấy mẫu chuẩn vàng (gold standard).", en: "For [TOPIC] with a large text corpus, compare: (1) Zero/Few-shot LLM + DSL debiasing, (2) fine-tuned DeBERTa/FinBERT, and (3) BERTopic/STM, recommending the best fit and gold-standard sampling plan.", zh: "针对大规模文本课题 [TOPIC]，对比 LLM+DSL、微调 DeBERTa/FinBERT 与 BERTopic/STM 三种方案，推荐最优路径并设计人工金标准抽样方案。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Thiết kế Prompt Phân loại Chuẩn JSON + Chống Look-Ahead Bias", en: "Deterministic JSON Classification Prompt", zh: "确定性 JSON 分类提示词与防前视偏误" }, goal: { vi: "Viết system prompt temperature = 0 có quy tắc biên rõ ràng", en: "Design temperature = 0 JSON prompt with clear boundary rules", zh: "编写含清晰边界规则的确定性分类提示词" }, prompt: { vi: "Soạn 1 system prompt phân loại văn bản chuẩn Q1 (đầu ra JSON gồm label, evidence_quote, confidence) cho đề tài [TOPIC], kèm 2 biến thể prompt dùng để kiểm định độ nhạy (prompt sensitivity) và cách kiểm tra look-ahead bias.", en: "Write a Q1 JSON classification prompt (returning label, evidence_quote, confidence) for [TOPIC], plus 2 wording variants for prompt-sensitivity auditing and a look-ahead bias check.", zh: "请为 [TOPIC] 编写 Q1 级 JSON 文本分类提示词（输出标签、原文依据与置信度），附 2 组提示词扰动变体与前视偏误排查法。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Viết Mã Python Kiểm định Gold Standard (Macro-F1 & α)", en: "Gold-Standard F1 & Reliability Script", zh: "金标准 F1 与信度核验脚本" }, goal: { vi: "Đo lường chính xác sai số phân lớp theo từng nhóm", en: "Compute per-class precision, recall, Macro-F1, and Krippendorff α", zh: "计算逐类精确率、召回率、Macro-F1 与信度" }, prompt: { vi: "Viết script Python hoàn chỉnh cho đề tài [TOPIC] đánh giá độ chính xác của 2 mô hình LLM so với tập chuẩn vàng n = 400 của con người, xuất Macro-F1, Weighted-F1, Krippendorff's α và biểu đồ ma trận nhầm lẫn chuẩn xuất bản.", en: "Write a Python evaluation script for [TOPIC] benchmarking two LLMs against n = 400 human gold labels, outputting Macro-F1, Krippendorff's α, and a clean confusion matrix plot.", zh: "请为 [TOPIC] 编写 Python 评估脚本，将两款 LLM 与 n=400 人工金标准对比，输出 Macro-F1、Krippendorff α 与混淆矩阵图。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Sinh Mã R `dsl` Hiệu chỉnh Thiên lệch Hồi quy (Egami 2024)", en: "R `dsl` Debiased Regression Code", zh: "R `dsl` 去偏下游回归脚本" }, goal: { vi: "Khử triệt để thiên lệch khi đưa biến đo bằng LLM vào mô hình kinh tế lượng", en: "Debias downstream OLS/Logit/FE regressions using R `dsl`", zh: "在下游计量回归中应用 `dsl` 消除错分偏误" }, prompt: { vi: "Viết mã R sử dụng gói `dsl` (Egami et al., 2024) cho đề tài [TOPIC] để ước lượng mô hình hồi quy hạ nguồn từ nhãn dự đoán LLM và mẫu chuẩn vàng xác suất, đồng thời so sánh hệ số giữa Naive OLS và DSL-corrected.", en: "Write R code using `dsl` (Egami et al., 2024) for [TOPIC] comparing Naive OLS (raw LLM labels) vs. DSL-corrected estimates and standard errors.", zh: "请为 [TOPIC] 编写 R `dsl` 脚本，并排对比直接使用 AI 标签的朴素回归与 DSL 去偏校正后的系数和标准误。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Kiểm định Độ bền BERTopic / STM & Human Intrusion", en: "BERTopic / STM Stability & Human Validation", zh: "BERTopic / STM 稳定性与人工验证" }, goal: { vi: "Chứng minh chủ đề không phụ thuộc ngẫu nhiên vào hạt giống thuật toán", en: "Prove topic stability across seeds and human intrusion tests", zh: "验证跨随机种子主题稳定性与人工侵入效度" }, prompt: { vi: "Thiết kế quy trình kiểm định độ ổn định của BERTopic / STM cho đề tài [TOPIC] qua 5 random seeds, so sánh ngưỡng số chủ đề K và xây dựng phiếu kiểm định Word/Topic Intrusion cho 2 chuyên gia.", en: "Design a 5-seed stability check and Word/Topic Intrusion human-validation worksheet for BERTopic/STM on [TOPIC].", zh: "请为 [TOPIC] 设计 BERTopic/STM 的 5 种子稳定性检验与双专家词汇/主题侵入评估表。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn Management Science / PA", en: "Reviewer-2 Computational Text Audit", zh: "顶刊审稿人 2 号计算文本质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa nhất về LLM-as-measurement", en: "Pre-empt the top 5 critiques of LLM-based text measurement", zh: "提前化解大模型文本测度的 5 大尖锐质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Management Science / Political Analysis thẩm định bài Text-as-Data về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất về measurement error, data contamination, prompt sensitivity, model deprecation và cách trả lời bằng bằng chứng.", en: "Act as a Management Science/Political Analysis Reviewer 2 auditing a Text-as-Data paper on [TOPIC]. Raise 5 sharp critiques on misclassification bias, contamination, prompt fragility, and reproducibility with empirical fixes.", zh: "请扮演 Management Science/Political Analysis 2 号审稿人评审 [TOPIC] 文本研究，针对错分偏误、数据污染、提示词敏感性与模型复现提出 5 大质疑及回应策略。" } },
    ],
  },

  "social-network-analysis": {
    methodSlug: "social-network-analysis",
    accent: "emerald",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Mạng Xã hội (SNA — ERGM / SAOM / QAP) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Social Network Analysis (ERGM / SAOM / QAP) in the AI Era",
      zh: "旗舰专项升级：AI 时代的社会网络分析 (ERGM / SAOM / QAP) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến ERGM/RSiena/QAP · Kiểm toán GOF, Degeneracy & Biên Mạng · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: ERGM/RSiena/QAP Router · GOF & Boundary Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：ERGM/RSiena/QAP 选型 · GOF 与边界审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "social-network-analysis-sna", label: "SNA ↗" },
      { slug: "exponential-random-graph-models-ergm", label: "ERGM ↗" },
      { slug: "betweenness-centrality-freeman", label: "Betweenness ↗" },
      { slug: "network-homophily-birds-of-a-feather", label: "Homophily ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Mô hình Mạng & Sinh Code R", en: "1. Network Model Router & Code", zh: "1. 网络模型选型与代码" },
      auditor: { vi: "2. Kiểm toán GOF, MCMC & Biên Mạng", en: "2. GOF, MCMC & Boundary Auditor", zh: "2. GOF、收敛与边界审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Cấu trúc mạng lưới liên minh đổi mới AI giữa các tập đoàn công nghệ và tác động của vị thế lỗ hổng cấu trúc đến năng lực sáng chế",
      en: "Inter-firm AI innovation alliance networks and how structural holes shape firm patenting performance",
      zh: "科技企业 AI 创新联盟网络结构及结构洞位置对专利绩效的影响 (ERGM / SAOM)",
    },
    auditReportPrefix: "sna-ergm-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Mạng Xã hội Chuẩn ERGM / RSiena / QAP (Q1)",
      en: "Q1 Social Network Analysis Rigor Audit (ERGM / SAOM / QAP)",
      zh: "Q1 社会网络分析严谨性审计报告 (ERGM / SAOM / QAP)",
    },
    routerScenarios: [
      {
        id: "ergm-cross",
        label: { vi: "Mạng cắt ngang — Giải thích Hình thành Liên kết (ERGM)", en: "Cross-Sectional Tie Formation (ERGM)", zh: "截面连边形成机制 (ERGM)" },
        summary: {
          vi: "Kiểm định đồng thời yếu tố đồng nhất (homophily), bắc cầu tam giác (GWESP triadic closure) và thuộc tính nút trong mạng cắt ngang.",
          en: "Jointly models homophily, triadic closure (GWESP), and node attributes in a cross-sectional network while accounting for tie interdependence.",
          zh: "在考虑连边非独立性的前提下，同时检验同质性、三元闭包 (GWESP) 与节点属性对连边形成的影响。",
        },
        recommendedEstimator: {
          vi: "Exponential Random Graph Model (`ergm` in R) với cấu trúc hình học suy giảm (GWESP / GWDEGREE) tránh thoái hóa MCMC",
          en: "ERGM (`statnet::ergm`) with Geometrically Weighted terms (GWESP / GWDEGREE) + MCMC GOF Checks",
          zh: "指数随机图模型 (`ergm`) 配合几何加权项 (GWESP/GWDEGREE) 防范 MCMC 退化",
        },
        robustnessPair: {
          vi: "MCMC Diagnostics (`mcmc.diagnostics`) + Goodness-of-Fit (`gof`) trên Degree, Edge-wise Shared Partners & Geodesic Distance",
          en: "MCMC trace diagnostics + Goodness-of-Fit (`gof`) across degree, ESP, and geodesic distance",
          zh: "MCMC 收敛轨迹诊断 + 度分布、共享伙伴与测地距离拟合优度 (GOF) 检验",
        },
        rationale: {
          vi: "Chạy hồi quy Logistic thông thường lên các cặp liên kết (dyads) vi phạm nặng giả định độc lập quan sát và cho sai số chuẩn sai lệch hoàn toàn.",
          en: "Ordinary logistic regression on network dyads severely violates independence and produces invalid standard errors.",
          zh: "对网络二元组直接跑普通 Logistic 回归严重违背独立性假设，导致标准误完全失效。",
        },
        pitfallWarning: {
          vi: "Đưa số tam giác thô (`triangles`) vào ERGM gây suy biến mô hình (MCMC degeneracy) thay vì dùng `gwesp(0.5, fixed = TRUE)`.",
          en: "Including raw `triangles` instead of `gwesp` in ERGM, triggering catastrophic MCMC degeneracy.",
          zh: "在 ERGM 中直接放入原始三角形项而非 `gwesp`，极易引发模型退化不收敛。",
        },
        glossaryLinks: [
          { slug: "exponential-random-graph-models-ergm", label: "ERGM ↗" },
          { slug: "network-homophily-birds-of-a-feather", label: "Homophily ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (ergm + gof + mcmc.diagnostics)",
            code: `# Q1 ERGM Pipeline (Avoid raw triangles -> use GWESP)
library(ergm)

fit_ergm <- ergm(
  net ~ edges +
    nodematch("industry") +
    nodecov("rd_intensity") +
    gwesp(0.5, fixed = TRUE) +
    gwdegree(0.5, fixed = TRUE),
  control = control.ergm(MCMC.samplesize = 5000, MCMC.burnin = 20000, seed = 42)
)
summary(fit_ergm)
mcmc.diagnostics(fit_ergm)
plot(gof(fit_ergm ~ degree + espartners + distance))`,
          },
        ],
      },
      {
        id: "saom-rsiena",
        label: { vi: "Mạng Dọc theo Thời gian — Tách Chọn lọc vs. Lan truyền (SAOM / RSiena)", en: "Longitudinal Co-Evolution (SAOM / RSiena)", zh: "纵向网络演化 — 分离选择与同伴影响 (SAOM / RSiena)" },
        summary: {
          vi: "Mạng quan sát >= 3 sóng thời gian: tách bạch rõ nút kết nối vì giống nhau (Selection/Homophily) hay giống nhau vì kết nối (Social Influence).",
          en: "Multi-wave networks (>= 3 waves) disentangling homophilous partner selection from peer social influence via Stochastic Actor-Oriented Models.",
          zh: "基于 3 期以上纵向网络数据，用随机行动者导向模型 (RSiena) 严格分离同质选择与同伴社会影响。",
        },
        recommendedEstimator: {
          vi: "Stochastic Actor-Oriented Model (`RSiena` — Snijders et al., 2010) + Jaccard Stability Audit (0.30–0.90)",
          en: "SAOM (`RSiena` — Snijders et al., 2010) + Wave-to-Wave Jaccard Index Check (0.30–0.90)",
          zh: "随机行动者导向模型 (`RSiena`) + 跨期 Jaccard 稳定性检验 (0.30-0.90)",
        },
        robustnessPair: {
          vi: "Overall Maximum Convergence Ratio < 0.25 + mọi t-ratio < 0.10 + `sienaGOF` trên Indegree, Outdegree & Triad Census",
          en: "Convergence max ratio < 0.25, all t-ratios < 0.10, and `sienaGOF` on degree & triad census",
          zh: "整体最大收敛比 < 0.25、各项 t-ratio < 0.10 及 `sienaGOF` 拟合度检验",
        },
        rationale: {
          vi: "RSiena được dùng nhiều ở tạp chí Q1 (ASQ, AJS, AMJ) để giải quyết bài toán kinh điển 'Selection vs. Influence' trong mạng dọc.",
          en: "RSiena is the flagship Q1 standard (ASQ, AJS, AMJ) for separating network selection from peer influence.",
          zh: "RSiena 是顶刊分离“选择效应”与“影响效应”的常用模型。",
        },
        pitfallWarning: {
          vi: "Chạy RSiena khi hệ số Jaccard giữa 2 sóng quá thấp (< 0.20 — mạng thay đổi quá hỗn loạn) hoặc hội tụ chưa đạt (< 0.25).",
          en: "Running RSiena when wave-to-wave Jaccard stability is < 0.20 or convergence ratio exceeds 0.25.",
          zh: "在跨期 Jaccard 指数低于 0.20 或收敛比大于 0.25 时强行解读 RSiena 结果。",
        },
        glossaryLinks: [
          { slug: "social-network-analysis-sna", label: "SNA ↗" },
          { slug: "betweenness-centrality-freeman", label: "Betweenness ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (MRQAP Permutation Regression)",
            code: `# Q1 MRQAP Dyadic Regression (Non-parametric permutation for network dependence)
library(sna)
# Y_mat: NxN dyadic outcome matrix; X_list: list of NxN predictor matrices
qap_fit <- netlm(Y_mat, list(X_alliance, X_geo_dist, X_same_ind),
                 nullhyp = "qapspp", reps = 2000)
summary(qap_fit)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "missing_nodes",
        kind: "number",
        label: { vi: "Tỷ lệ Nút/Liên kết Thiếu dữ liệu (Network Missingness %)", en: "Missing Nodes / Ties Rate (%)", zh: "网络节点/连边缺失率 (%)" },
        min: 0,
        max: 40,
        step: 2,
        defaultValue: 6,
        benchmarkLabel: "< 10% (centrality sensitive)",
        evaluate: (v) =>
          v <= 10
            ? { status: "pass", note: { vi: "Độ đầy đủ mạng tốt (<= 10% thiếu): chỉ số Betweenness và Structural Holes ổn định.", en: "High network completeness (<= 10% missing): centrality metrics remain stable.", zh: "网络完整度高（<= 10% 缺失），中心度与结构洞指标稳健。" } }
            : v <= 20
              ? { status: "warn", note: { vi: "Thiếu 11–20%: chỉ số Betweenness/Eigenvector rất nhạy với nút thiếu — cần chạy kiểm định nhạy cảm xóa ngẫu nhiên.", en: "Moderate missingness (11-20%): Betweenness is fragile; run random-removal sensitivity checks.", zh: "中等缺失（11-20%）：中介中心度敏感，需补充随机删点敏感性检验。" } }
              : { status: "fail", note: { vi: "Thiếu dữ liệu nghiêm trọng (> 20%): các chỉ số cấu trúc toàn mạng bị biến dạng nặng!", en: "Severe missingness (> 20%): global centrality and brokerage metrics are severely distorted.", zh: "严重缺失（> 20%）：全局中心度与结构洞指标严重失真！" } },
      },
      {
        id: "ergm_gof",
        kind: "boolean",
        label: { vi: "Đã vượt qua Kiểm định MCMC Convergence & Goodness-of-Fit (ERGM/RSiena)", en: "MCMC Convergence & Structural Goodness-of-Fit (GOF) Passed", zh: "已通过 MCMC 收敛与结构拟合优度 (GOF) 检验" },
        defaultValue: true,
        benchmarkLabel: "Mandatory for ERGM/SAOM",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1: mô hình mô phỏng tái tạo trung thực phân phối bậc và cấu trúc tam giác của mạng thực.", en: "Verified: simulated networks faithfully reproduce observed degree and triad distributions.", zh: "达标：模拟网络能准确复现真实网络的度分布与三元结构。" } }
            : { status: "fail", note: { vi: "Thiếu GOF hoặc chưa hội tụ MCMC: mọi hệ số ERGM/RSiena đều không được phép diễn giải!", en: "Without passing MCMC/GOF checks, ERGM/RSiena estimates cannot be interpreted.", zh: "未通过 MCMC 收敛或 GOF 检验，严禁解读任何网络参数！" } },
      },
      {
        id: "dep_inference",
        kind: "boolean",
        label: { vi: "Đã dùng Suy luận Tính đến Phụ thuộc Mạng (ERGM / SAOM / MRQAP — KHÔNG dùng OLS thô)", en: "Network-Dependence Inference Used (ERGM/SAOM/QAP — Not Naive OLS)", zh: "已采用处理网络非独立性的推断方法（ERGM/SAOM/QAP，非朴素 OLS）" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Dyadic Dependence)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đúng chuẩn mạng xã hội: xử lý triệt để tự tương quan theo hàng/cột và cấu trúc tam giác.", en: "Properly accounts for dyadic autocorrelation and structural interdependence.", zh: "妥善处理二元组自相关与结构依赖。" } }
            : { status: "fail", note: { vi: "Chạy OLS/Logit thường trên dữ liệu cặp liên kết: sai số chuẩn và p-value hoàn toàn vô giá trị!", en: "Naive OLS/Logit on dyadic ties yields severely anticonservative, invalid p-values.", zh: "对网络连边跑普通 OLS/Logit 会导致标准误严重失真！" } },
      },
      {
        id: "boundary_spec",
        kind: "boolean",
        label: { vi: "Đã xác định rõ Quy tắc Biên Mạng (Network Boundary) & Cửa sổ Thời gian (Moving Window)", en: "Explicit Network Boundary & Tie-Duration Window Justified", zh: "已清晰界定网络边界与连边持续时间窗口" },
        defaultValue: true,
        benchmarkLabel: "Required (Laumann et al.)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Ngăn chặn thiên lệch biên mạng; nên kiểm định thêm độ nhạy cửa sổ 3 năm vs. 5 năm cho mạng liên minh.", en: "Defensible network boundary; pair with 3-yr vs. 5-yr tie-window sensitivity.", zh: "边界清晰；建议对联盟网络补充 3 年与 5 年窗口敏感性检验。" } }
            : { status: "warn", note: { vi: "Cần giải trình rõ tiêu chí chọn nút vào mạng và giả định thời gian tồn tại của một liên kết.", en: "Document explicit node-inclusion boundaries and tie-decay window assumptions.", zh: "须明确说明节点纳入边界及连边存续时长假设。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm chạy hồi quy OLS/Logit thường lên dữ liệu Dyad mà không có QAP/ERGM", en: "No Naive OLS/Logit on Dyadic Ties Without QAP/ERGM", zh: "严禁对网络二元组直接跑普通 OLS/Logit" }, detail: { vi: "Sai số chuẩn sẽ nhỏ giả tạo dẫn tới phát hiện hàng loạt quan hệ giả.", en: "Ignores dyadic non-independence and produces pervasive false positives.", zh: "忽略二元组相依性会制造大量虚假显著结果。" } },
      { zone: "red", title: { vi: "Cấm dùng LLM tính toán chỉ số độ trung tâm hay cấu trúc mạng", en: "No LLM-Computed Centrality or Network Metrics", zh: "严禁由 LLM 直接计算网络中心度或结构指标" }, detail: { vi: "Mọi chỉ số Degree, Betweenness, Burt's Constraint, ERGM phải tính bằng `igraph`, `statnet`, `RSiena` hoặc `NetworkX`.", en: "All graph metrics and ERGM/SAOM fits must come strictly from `igraph`/`statnet`/`NetworkX`.", zh: "所有中心度、约束度与 ERGM 参数必须由专业图计算库算出。" } },
      { zone: "red", title: { vi: "Cấm công bố đồ thị mạng chứa danh tính cá nhân/nhân viên nội bộ", en: "No Publishing Identifiable Internal Employee Networks", zh: "严禁公开含可识别个人身份的企业内部网络图" }, detail: { vi: "Kể cả khi xóa tên, cấu trúc liên kết đặc thù (hub) vẫn dễ làm lộ danh tính — cần ẩn danh cấp độ mạng.", en: "Even without labels, unique hub topologies can re-identify individuals in organizational networks.", zh: "即便隐去姓名，独特枢纽拓扑仍可能暴露内部员工身份，须做好脱敏保护。" } },
      { zone: "yellow", title: { vi: "Dùng NLP/LLM trích xuất cạnh liên kết từ văn bản báo chí/báo cáo (Entity Extraction)", en: "LLM-Assisted Tie Extraction from News/Filings", zh: "借助 LLM 从新闻/公告提取企业关联边" }, detail: { vi: "Phải xây dựng pipeline giải trùng tên thực thể (entity resolution) và kiểm định Precision/Recall cạnh trên mẫu ngẫu nhiên 200 cặp.", en: "Pair with strict entity resolution and audit tie precision/recall on 200 randomly sampled dyads.", zh: "须配合严格实体消歧，并在 200 对随机边上核验提取精确率与召回率。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ chọn tham số decay của GWESP / GWDEGREE trong ERGM", en: "ERGM Decay-Parameter Tuning Scripts", zh: "ERGM 衰减参数调优脚本" }, detail: { vi: "AI viết lưới kiểm định decay (0.25–1.0), tác giả tự kiểm tra đồ thị GOF và độ hội tụ MCMC.", en: "Scaffold decay-grid checks while authors personally inspect MCMC trace plots and GOF.", zh: "用 AI 编写衰减参数网格脚本，由作者核查 MCMC 轨迹与 GOF 图。" } },
      { zone: "yellow", title: { vi: "Kiểm định độ nhạy cửa sổ liên kết (3-year vs. 5-year Moving Window)", en: "Tie-Window Sensitivity Scripting", zh: "连边时间窗口敏感性脚本" }, detail: { vi: "Tự động xây lại đồ thị theo nhiều giả định thời gian tồn tại liên minh để đảm bảo kết quả vững.", en: "Rebuild alliance graphs across 3-, 4-, and 5-year decay windows to confirm robustness.", zh: "自动按 3、4、5 年窗口重建网络以验证结果稳健性。" } },
      { zone: "green", title: { vi: "Sinh mã R `igraph`, `ergm`, `RSiena`, `sna::netlm`", en: "Standardized `igraph` / `ergm` / `RSiena` Code", zh: "标准化网络分析 R 脚本生成" }, detail: { vi: "Tiết kiệm thời gian chuyển đổi edgelist sang ma trận kề và xuất bảng ERGM/QAP.", en: "Accelerate edgelist-to-matrix construction, Burt's constraint calculation, and ERGM tables.", zh: "高效完成边表转邻接矩阵、结构洞计算与 ERGM 表格输出。" } },
      { zone: "green", title: { vi: "Trực quan hóa đồ thị mạng chất lượng cao (`ggraph` / Gephi)", en: "Publication-Grade `ggraph` Network Visuals", zh: "期刊级 `ggraph` 网络可视化" }, detail: { vi: "Tối ưu bố cục Fruchterman-Reingold / Stress layout tránh mạng 'rối như tô mì' (hairball).", en: "Build readable stress-layout visuals with clear community colorings instead of hairballs.", zh: "优化布局与社群配色，避免难以辨认的“毛球图”。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo SNA (Biên mạng, Mật độ, GOF, Convergence)", en: "Q1 SNA Reporting Checklist", zh: "Q1 社会网络报告规范自查" }, detail: { vi: "Đảm bảo công bố đầy đủ N nút, E cạnh, mật độ, thành phần liên thông lớn nhất và GOF.", en: "Verify reporting of N nodes, E edges, density, giant component share, and GOF plots.", zh: "核验节点数、边数、密度、最大连通分量与 GOF 图表完整性。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Phân tích Mạng Xã hội này sử dụng các mô hình tính đến phụ thuộc cấu trúc (ERGM / RSiena / MRQAP) trên R (`statnet`, `igraph`, `RSiena`). AI chỉ hỗ trợ viết khung mã tiền xử lý edgelist và trực quan hóa đồ thị `ggraph`; mọi chỉ số trung tâm, kiểm định hội tụ MCMC và Goodness-of-Fit được thực thi độc lập bởi nhóm tác giả.",
      en: "This Social Network Analysis employed dependence-aware statistical models (ERGM / RSiena / MRQAP) in R (`statnet`, `igraph`, `RSiena`). AI tools were restricted to edgelist preprocessing scripts and `ggraph` visualization formatting; all centrality metrics, MCMC diagnostics, and GOF checks were executed independently by the authors.",
      zh: "本社会网络分析在 R (`statnet`, `igraph`, `RSiena`) 中采用处理结构相依性的统计模型（ERGM / RSiena / MRQAP）。AI 仅用于辅助编写边表预处理与 `ggraph` 绘图脚本；全部中心度指标、MCMC 收敛诊断与 GOF 检验均由作者独立运行核验。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Xác định Biên Mạng, Loại Cạnh & Chọn ERGM/SAOM/QAP", en: "Boundary, Tie Definition & Model Choice", zh: "网络边界、连边定义与模型选型" }, goal: { vi: "Chốt ranh giới nút và chọn mô hình thống kê đúng với phụ thuộc mạng", en: "Specify network boundary and choose ERGM, SAOM, or MRQAP", zh: "界定网络边界并精准匹配 ERGM、SAOM 或 MRQAP" }, prompt: { vi: "Cho đề tài SNA [TOPIC], hãy giúp tôi: (1) Xác định rõ nút (nodes), cạnh (ties: có hướng hay vô hướng, có trọng số không), biên mạng và cửa sổ thời gian; (2) Chọn giữa ERGM, RSiena (SAOM) hay MRQAP kèm giải trình giả định thống kê.", en: "For an SNA study on [TOPIC]: (1) define nodes, ties (directed/weighted), boundary rules, and moving window; (2) choose among ERGM, RSiena (SAOM), and MRQAP with statistical rationale.", zh: "请为社会网络课题 [TOPIC]：(1) 界定节点、连边方向与权重、网络边界及时间窗口；(2) 在 ERGM、RSiena 与 MRQAP 中选定最优模型并论证。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Viết Mã Tính Độ Trung tâm & Lỗ hổng Cấu trúc (Burt's Constraint)", en: "Centrality & Structural Holes R Script", zh: "中心度与结构洞计算 R 脚本" }, goal: { vi: "Tính chính xác Degree, Betweenness, Eigenvector và Structural Holes", en: "Compute centrality and Burt's constraint cleanly in `igraph`", zh: "用 `igraph` 规范计算中心度与 Burt 约束度" }, prompt: { vi: "Viết mã R (`igraph`) cho đề tài [TOPIC] từ file edgelist để xây dựng đồ thị, tính các chỉ số toàn mạng (density, transitivity, modularity) và chỉ số cấp nút (degree, betweenness, eigenvector, Burt's structural holes constraint) có xử lý nút cô lập.", en: "Write an R (`igraph`) script for [TOPIC] turning an edgelist into a graph and computing global metrics (density, transitivity, modularity) plus node-level centrality and Burt's constraint safely with isolates.", zh: "请为 [TOPIC] 编写 R (`igraph`) 脚本，由边表建图并计算全局指标（密度、传递性、模块度）及节点中心度与 Burt 结构洞约束度。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã ERGM (GWESP/GWDEGREE) & Kiểm định GOF", en: "ERGM Specification & GOF Script", zh: "ERGM 模型设定与 GOF 检验脚本" }, goal: { vi: "Ước lượng ERGM tránh suy biến MCMC và vẽ đồ thị GOF chuẩn Q1", en: "Fit non-degenerate ERGM with GWESP and full GOF plots", zh: "采用 GWESP 避免退化并输出完整 GOF 图" }, prompt: { vi: "Viết script R `ergm` cho đề tài [TOPIC] bao gồm hiệu ứng nội sinh cấu trúc (`gwesp`, `gwdegree`), hiệu ứng đồng nhất (`nodematch`) và thuộc tính nút (`nodecov`), kèm lệnh chạy `mcmc.diagnostics` và `gof`.", en: "Write an R `ergm` script for [TOPIC] specifying structural terms (`gwesp`, `gwdegree`), homophily (`nodematch`), and covariates (`nodecov`), plus `mcmc.diagnostics` and `gof` checks.", zh: "请为 [TOPIC] 编写 R `ergm` 脚本，包含结构内生项 (`gwesp`, `gwdegree`)、同质性与节点协变量，并附 MCMC 诊断与 GOF 检验。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Thiết kế Kiểm định MRQAP hoặc RSiena Dọc", en: "MRQAP / Longitudinal RSiena Setup", zh: "MRQAP 或纵向 RSiena 设定" }, goal: { vi: "Xử lý hồi quy ma trận cặp hoặc tách chọn lọc vs. lan truyền theo thời gian", en: "Run dyadic MRQAP or longitudinal selection-vs-influence SAOM", zh: "执行二元组 MRQAP 或纵向选择与影响分离建模" }, prompt: { vi: "Hướng dẫn thiết kế mô hình MRQAP (`sna::netlm` với 2,000 hoán vị) hoặc RSiena (3 sóng dữ liệu) cho đề tài [TOPIC], chỉ rõ cách đọc Jaccard index và ngưỡng hội tụ t-ratio < 0.10.", en: "Provide an MRQAP (`sna::netlm`, 2,000 permutations) or 3-wave RSiena template for [TOPIC], explaining Jaccard stability and convergence t-ratio < 0.10 checks.", zh: "请为 [TOPIC] 提供 MRQAP（2000 次排列）或三期 RSiena 模板，并说明 Jaccard 稳定性与收敛检验判读。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Kiểm định Độ nhạy Biên Mạng, Cửa sổ Thời gian & Nút Thiếu", en: "Boundary, Window & Missing-Node Sensitivity", zh: "边界、时间窗口与缺失节点敏感性检验" }, goal: { vi: "Chứng minh phát hiện mạng vững trước các quyết định xây dựng đồ thị", en: "Prove findings hold across tie windows and missing-node simulations", zh: "验证结论对窗口长度与缺失节点的稳健性" }, prompt: { vi: "Viết quy trình kiểm định độ bền 3 bước cho đề tài SNA [TOPIC]: (1) thay đổi cửa sổ liên kết 3 năm vs. 5 năm; (2) kiểm định xóa ngẫu nhiên 5–10% cạnh; (3) đối chiếu kết quả khi bỏ top 1% siêu nút (super-hubs).", en: "Design a 3-step SNA robustness suite for [TOPIC]: (1) 3-yr vs. 5-yr tie windows; (2) 5-10% random edge-removal simulation; (3) sensitivity excluding top 1% super-hubs.", zh: "请为 [TOPIC] 设计 3 步网络稳健性检验：(1) 3 年与 5 年窗口对比；(2) 随机删边 5-10% 模拟；(3) 剔除前 1% 超级枢纽节点敏感性测试。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn ASQ / Social Networks", en: "Reviewer-2 SNA Rigor Audit", zh: "顶刊审稿人 2 号网络分析质询" }, goal: { vi: "Chuẩn bị sẵn phản hồi cho 5 chỉ trích kinh điển của bài SNA", en: "Pre-empt the top 5 Q1 network-analysis critiques", zh: "提前化解社会网络研究 5 大常见质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của ASQ / Social Networks thẩm định bài SNA về [TOPIC]. Nêu 5 câu hỏi hóc búa nhất về nội sinh vị thế mạng (network endogeneity), biên mạng, suy biến ERGM, và diễn giải nhân quả từ cấu trúc mạng, kèm cách xử lý.", en: "Act as an ASQ/Social Networks Reviewer 2 auditing an SNA paper on [TOPIC]. Raise 5 tough critiques (network endogeneity, boundary specification, ERGM degeneracy, causal overclaiming) and empirical responses.", zh: "请扮演 ASQ/Social Networks 2 号审稿人评审 [TOPIC] 稿件，针对网络内生性、边界设定、ERGM 退化与因果过度推论提出 5 项质疑及回应方案。" } },
    ],
  },

  "agent-based-modeling": {
    methodSlug: "agent-based-modeling",
    accent: "emerald",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Mô hình hóa Dựa trên Tác nhân (ABM & Generative Agents) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Agent-Based Modeling (ODD+D & LLM Agents) in the AI Era",
      zh: "旗舰专项升级：AI 时代的基于主体建模 (ABM / ODD+D / 生成式主体) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến ODD+D/Mesa/NetLogo · Kiểm toán Sobol, Calibration & Seed · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: ABM/ODD+D Router & Code · Calibration & Sobol Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：ABM/ODD+D 选型与代码 · 校准与 Sobol 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "agent-based-modeling-abm", label: "ABM ↗" },
      { slug: "odd-protocol-abm", label: "ODD / ODD+D ↗" },
      { slug: "large-language-models-in-research", label: "LLM Agents ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Kiến trúc ABM & Sinh Code Mesa", en: "1. ABM Router & Mesa Code", zh: "1. ABM 选型与 Mesa 代码" },
      auditor: { vi: "2. Kiểm toán ODD+D, Sobol & Hiệu chuẩn", en: "2. ODD+D & Sensitivity Auditor", zh: "2. ODD+D 与敏感性审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Mô phỏng sự lan truyền tin giả tài chính và phản ứng bầy đàn của nhà đầu tư cá nhân dưới các cơ chế kiểm duyệt AI khác nhau",
      en: "Simulating financial misinformation contagion and retail investor herding under alternative AI moderation policies",
      zh: "不同 AI 审核机制下金融谣言传播与散户羊群效应的基于主体仿真建模 (ABM)",
    },
    auditReportPrefix: "abm-oddd-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán ABM Chuẩn ODD 2020 (Grimm et al.) & Sobol Sensitivity (Q1)",
      en: "Q1 Agent-Based Modeling Audit (ODD+D Protocol & Sobol Sensitivity)",
      zh: "Q1 基于主体建模审计报告 (ODD+D 协议与 Sobol 全局敏感性)",
    },
    routerScenarios: [
      {
        id: "empirical-mesa-abm",
        label: { vi: "Empirical Rule-Based ABM (Python Mesa / NetLogo + Sobol Sensitivity)", en: "Empirical Rule-Based ABM (Mesa / NetLogo + Sobol)", zh: "实证校准规则型 ABM (Mesa / NetLogo + Sobol)" },
        summary: {
          vi: "Quy tắc hành vi vi mô hiệu chuẩn từ dữ liệu khảo sát/thí nghiệm thật, chạy hàng nghìn lượt Monte Carlo kiểm định độ nhạy toàn cục Sobol.",
          en: "Micro-level decision rules calibrated from real survey/experimental data, swept across thousands of Monte Carlo runs with SALib Sobol sensitivity.",
          zh: "微观决策规则由真实调查/实验数据校准，运行数千次蒙特卡洛仿真并开展 SALib Sobol 全局敏感性分析。",
        },
        recommendedEstimator: {
          vi: "Python `Mesa` (hoặc `NetLogo`) + ODD+D 2020 Documentation + `SALib` Sobol Sensitivity + Pattern-Oriented Modeling (POM)",
          en: "Python `Mesa` / `NetLogo` + ODD+D 2020 Protocol + `SALib` Sobol Global Sensitivity + POM Validation",
          zh: "Python `Mesa` / `NetLogo` + ODD+D 2020 协议 + `SALib` Sobol 全局敏感性 + 模式导向验证 (POM)",
        },
        robustnessPair: {
          vi: "Kiểm định độ nhạy thứ tự kích hoạt (Synchronous vs. Random Asynchronous) + Xác thực đa mẫu hình (Pattern-Oriented Modeling)",
          en: "Activation-order robustness (Synchronous vs. Random Asynchronous) + Multi-pattern empirical validation",
          zh: "主体激活顺序稳健性（同步 vs 随机异步）+ 多模式实证校准验证",
        },
        rationale: {
          vi: "Một ABM không có kiểm định độ nhạy toàn cục (Sobol) và không tuân thủ giao thức ODD 2020 gần như chắc chắn bị bác tại JASSS, Management Science hay Organization Science.",
          en: "ABMs lacking global Sobol sensitivity analysis and ODD 2020 documentation face near-certain rejection at JASSS and Management Science.",
          zh: "缺乏 Sobol 全局敏感性分析与 ODD 2020 标准化文档的 ABM 在 JASSS 与 Management Science 几乎必然被拒。",
        },
        pitfallWarning: {
          vi: "Chạy chỉ 1–5 lần mô phỏng rồi vẽ đồ thị kết luận mà bỏ qua phương sai ngẫu nhiên giữa các lần chạy (stochastic variance).",
          en: "Drawing conclusions from 1-5 simulation runs instead of >= 50-100 Monte Carlo replicates per parameter cell.",
          zh: "仅运行 1-5 次仿真便下结论，忽略蒙特卡洛随机方差（每参数点须至少 50-100 次重复）。",
        },
        glossaryLinks: [
          { slug: "agent-based-modeling-abm", label: "ABM ↗" },
          { slug: "odd-protocol-abm", label: "ODD+D ↗" },
        ],
        codeSnippets: [
          {
            id: "python",
            label: "Python (Mesa + SALib Sobol Sweep)",
            code: `# Q1 Reproducible ABM Skeleton + Sobol Global Sensitivity
import numpy as np
from SALib.sample import saltelli
from SALib.analyze import sobol

problem = {
    "num_vars": 3,
    "names": ["trust_threshold", "moderation_strictness", "network_homophily"],
    "bounds": [[0.2, 0.8], [0.0, 1.0], [0.1, 0.9]],
}
param_values = saltelli.sample(problem, 256, calc_second_order=False)

# Run deterministic-seeded Mesa batch per row (average over >= 30 MC replicates)
def eval_abm(params, n_reps=30):
    outcomes = [run_mesa_model(*params, seed=1000 + r) for r in range(n_reps)]
    return float(np.mean(outcomes))

# Y = np.array([eval_abm(row) for row in param_values])
# Si = sobol.analyze(problem, Y, calc_second_order=False)
# print("First-order S1:", Si["S1"], "Total-order ST:", Si["ST"])`,
          },
        ],
      },
      {
        id: "hybrid-llm-agents",
        label: { vi: "Hybrid Generative-Agent ABM (LLM Agents + Rule-Based Backbone)", en: "Hybrid Generative-Agent ABM (LLM + Rule Backbone)", zh: "混合生成式主体 ABM（LLM 主体 + 规则骨架）" },
        summary: {
          vi: "Kết hợp tác nhân sử dụng LLM để ra quyết định ngôn ngữ/xã hội phức tạp với bộ khung kinh tế/mạng kiểm soát chặt chẽ.",
          en: "Integrates LLM-driven agents for nuanced linguistic/social reasoning inside a rigorously controlled economic/network backbone.",
          zh: "在严谨的规则与网络骨架内嵌入 LLM 主体以模拟复杂语言与社会决策。",
        },
        recommendedEstimator: {
          vi: "Hybrid LLM-ABM + Prompt-Sensitivity & Temperature Calibration + Human-Behavior Micro-Validation Benchmark",
          en: "Hybrid LLM-ABM + Prompt/Temperature Audit + Empirical Human Micro-Behavior Benchmark",
          zh: "混合 LLM-ABM + 提示词/温度校准 + 人类微观行为实证基准对齐",
        },
        robustnessPair: {
          vi: "Đối chiếu LLM-Agent với Rule-Based Baseline ABM (Ablation) để chứng minh tính nổi trội (emergence) không phải do ảo giác LLM",
          en: "Benchmark LLM-Agents against a pure rule-based ABM ablation to isolate genuine behavioral emergence from LLM artifacts",
          zh: "将 LLM 主体与纯规则基线 ABM 做消融对比，剥离大模型自身偏差与真实涌现机制",
        },
        rationale: {
          vi: "Generative Agents là hướng đi đột phá 2024–2026 nhưng rất dễ bị chỉ trích về chi phí tính toán, hộp đen và thiên lệch đồng thuận (sycophancy/WEIRD bias) của LLM.",
          en: "Generative agents are a hot 2024-2026 frontier but face strict scrutiny over compute cost, sycophancy, and WEIRD LLM alignment biases.",
          zh: "生成式主体是 2024-2026 前沿方向，但极易遭审稿人质疑黑箱、谄媚偏误及文化偏差，必须做规则基线消融。",
        },
        pitfallWarning: {
          vi: "Không kiểm tra xem hành vi vĩ mô của xã hội ảo có bị méo bởi thiên lệch lịch sự/đồng thuận mặc định của LLM hay không.",
          en: "Failing to test whether emergent macro dynamics are distorted by LLM safety-alignment politeness bias.",
          zh: "未检验宏观涌现结果是否源于大模型默认对齐产生的过度礼貌与趋同偏误。",
        },
        glossaryLinks: [
          { slug: "odd-protocol-abm", label: "ODD+D ↗" },
          { slug: "large-language-models-in-research", label: "LLM Agents ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "ODD+D Extension for LLM Agents",
            code: `# MANDATORY ODD+D APPENDIX FOR LLM-POWERED AGENTS: [TOPIC]
1. Model Checkpoint & Inference Params: exact model ID, quantization, temperature, top_p, fixed seed.
2. Memory & Context Window: retrieval rule (recency/relevance), max token budget per tick.
3. Alignment Bias Check: test whether LLM agents exhibit unnatural consensus/politeness vs. human baseline.
4. Ablation Comparison: Run identical environment with pure rule-based agents to isolate LLM value-add.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "mc_reps",
        kind: "number",
        label: { vi: "Số lượt lặp Monte Carlo mỗi điểm tham số (Replicates per Cell)", en: "Monte Carlo Replicates per Parameter Setting", zh: "每组参数蒙特卡洛重复运行次数" },
        min: 1,
        max: 200,
        step: 5,
        defaultValue: 50,
        benchmarkLabel: ">= 30–50 replicates",
        evaluate: (v) =>
          v >= 30
            ? { status: "pass", note: { vi: "Đủ độ ổn định thống kê để tính khoảng tin cậy trung bình và phương sai giữa các lượt chạy.", en: "Statistically stable Monte Carlo sampling for reliable confidence bands.", zh: "蒙特卡洛重复次数充足，均值与置信带估计稳定。" } }
            : v >= 15
              ? { status: "warn", note: { vi: "Mức trung bình (15–29): kiểm tra hệ số biến thiên (CV) giữa các lượt chạy xem trung bình đã hội tụ chưa.", en: "Moderate (15-29): verify mean/variance convergence via coefficient of variation.", zh: "偏少（15-29）：须检验跨轮次变异系数确认均值已收敛。" } }
              : { status: "fail", note: { vi: "Quá ít lượt lặp (< 15): kết quả dễ chỉ là một quỹ đạo ngẫu nhiên đơn lẻ!", en: "Too few replicates (< 15): results may reflect a single lucky random trajectory.", zh: "重复次数过少（< 15）：结果极可能只是偶然单次随机轨迹！" } },
      },
      {
        id: "odd_complete",
        kind: "boolean",
        label: { vi: "Đã hoàn thiện tài liệu hóa theo chuẩn ODD / ODD+D 2020 (Grimm et al.)", en: "Full ODD / ODD+D 2020 Protocol Documented", zh: "已按 ODD / ODD+D 2020 国际规范完整文档化" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (JASSS / MS)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn quốc tế: người đọc có thể tái lập lại toàn bộ kiến trúc, lịch trình và tiểu mô hình ABM.", en: "Meets international practice: enables full independent replication.", zh: "符合国际通行做法：支持第三方完整独立复现。" } }
            : { status: "fail", note: { vi: "Thiếu giao thức ODD/ODD+D: lý do từ chối phổ biến nhất ở các tạp chí mô phỏng Q1.", en: "Missing ODD documentation is the #1 rejection reason in ABM journals.", zh: "缺少 ODD 文档是仿真顶刊最常见的拒稿原因。" } },
      },
      {
        id: "sobol_done",
        kind: "boolean",
        label: { vi: "Đã chạy Phân tích Độ nhạy Toàn cục (Sobol / Morris) & Kiểm tra Thứ tự Kích hoạt", en: "Global Sensitivity Analysis (Sobol/Morris) & Activation-Order Check Done", zh: "已完成全局敏感性分析 (Sobol/Morris) 与激活顺序检验" },
        defaultValue: true,
        benchmarkLabel: "Required for Q1 Rigor",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tách bạch rõ tham số nào thực sự dẫn dắt hiện tượng nổi trội (S1, ST) và tránh ảo giác lịch trình.", en: "Pinpoints true drivers of emergence (S1, ST) and rules out scheduling artifacts.", zh: "精准量化涌现核心驱动参数 (S1, ST) 并排除调度伪影。" } }
            : { status: "fail", note: { vi: "Chỉ thử thay đổi 1 tham số tại 1 thời điểm (OAT) bỏ sót toàn bộ hiệu ứng tương tác phi tuyến!", en: "One-at-a-time (OAT) tweaks miss critical nonlinear parameter interactions.", zh: "仅做单因素微调 (OAT) 会遗漏关键非线性交互效应！" } },
      },
      {
        id: "empirical_cal",
        kind: "boolean",
        label: { vi: "Đã Hiệu chuẩn/Xác thực Thực nghiệm (Pattern-Oriented Modeling) & Công bố Mã nguồn", en: "Empirical Calibration (POM) & Open Code Archived (CoMSES/GitHub)", zh: "已完成实证模式校准 (POM) 并公开归档源码 (CoMSES/GitHub)" },
        defaultValue: true,
        benchmarkLabel: "Q1 Reproducibility Standard",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Tăng độ tin cậy thực chứng và đáp ứng chuẩn mở mã nguồn của CoMSES Net / OSF.", en: "High empirical credibility and full open-science compliance.", zh: "实证可信度高，完全符合开放科学代码归档规范。" } }
            : { status: "warn", note: { vi: "Công bố mã nguồn + random seeds trên CoMSES Net/GitHub giúp tăng mạnh xác suất chấp nhận bài.", en: "Archiving code + fixed seeds on CoMSES Net/GitHub dramatically boosts acceptance.", zh: "在 CoMSES Net/GitHub 公开源码与随机种子可大幅提高录用率。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm tinh chỉnh tham số thủ công đến khi ra đúng biểu đồ mong muốn rồi giấu phần còn lại", en: "No Cherry-Picking Parameter Regimes Without Global Sweep", zh: "严禁手动调参凑出理想图形却隐瞒全局参数空间" }, detail: { vi: "Mọi phát hiện nổi trội phải thể hiện rõ vùng không gian tham số qua Sobol/phase diagram.", en: "Emergent claims must be mapped across the full parameter space via phase diagrams and Sobol indices.", zh: "所有涌现结论必须通过相图与 Sobol 指数呈现完整参数空间。" } },
      { zone: "red", title: { vi: "Cấm coi hành vi tác nhân LLM là hành vi con người thật mà không hiệu chuẩn", en: "No Equating Uncalibrated LLM Agents with Real Human Behavior", zh: "严禁将未校准的 LLM 主体直接等同于真实人类行为" }, detail: { vi: "LLM có thiên lệch an toàn/đồng thuận đặc thù; bắt buộc đối chiếu với dữ liệu thí nghiệm người thật.", en: "LLMs display alignment biases; benchmark micro-level agent responses against real human experiments.", zh: "LLM 存在独特对齐偏误，必须以真实人类微观实验数据进行校准。" } },
      { zone: "red", title: { vi: "Cấm công bố ABM hộp đen không có giao thức ODD và mã nguồn tái lập", en: "No Black-Box ABM Without ODD Protocol & Open Code", zh: "严禁发表无 ODD 协议与复现代码的黑箱仿真" }, detail: { vi: "Thiếu mã nguồn và thứ tự kích hoạt tác nhân khiến không ai kiểm chứng được tính đúng đắn của mô phỏng.", en: "Without code and activation-order specs, reviewers cannot distinguish true emergence from coding bugs.", zh: "缺乏源码与调度细节使审稿人无法分辨真实涌现与程序漏洞。" } },
      { zone: "yellow", title: { vi: "Dùng AI viết khung mã Mesa/NetLogo & kiểm thử đơn vị (Unit Tests)", en: "AI-Assisted Mesa/NetLogo Coding + Mandatory Unit Tests", zh: "AI 辅助编写 Mesa/NetLogo 代码（须配单元测试）" }, detail: { vi: "AI đẩy nhanh lập trình ABM, nhưng bắt buộc viết unit test kiểm tra bảo toàn dòng tiền/tài nguyên và điều kiện biên.", en: "Accelerate ABM coding with AI, paired with strict unit tests verifying conservation laws and edge cases.", zh: "借助 AI 加速编码，同时必须编写单元测试核验守恒律与边界条件。" } },
      { zone: "yellow", title: { vi: "Soạn bản nháp tài liệu ODD+D trực tiếp từ mã nguồn", en: "Code-to-ODD+D Documentation Sync", zh: "基于源码自动同步起草 ODD+D 文档" }, detail: { vi: "Nhờ AI đối chiếu file Python/NetLogo với tài liệu ODD+D để đảm bảo văn bản mô tả khớp 100% với code chạy thực tế.", en: "Have AI audit your ODD+D text against the actual code to catch any undocumented scheduling or parameter mismatches.", zh: "让 AI 将 ODD+D 文档与实际代码逐行比对，消除文档与程序不一致。" } },
      { zone: "yellow", title: { vi: "Dùng Surrogate Modeling (Random Forest / GP) tăng tốc khám phá không gian tham số", en: "ML Surrogate Modeling for Expensive ABM Sweeps", zh: "机器学习代理模型加速大参数空间探索" }, detail: { vi: "Hữu ích khi ABM chạy chậm (đặc biệt LLM-ABM), nhưng phải kiểm chứng lại bằng mô phỏng gốc tại các vùng tới hạn.", en: "Useful for costly LLM-ABMs, provided critical tipping points are re-verified with full native simulations.", zh: "适合高耗时仿真，但关键相变临界点须用原始仿真复算验证。" } },
      { zone: "green", title: { vi: "Sinh mã SALib Sobol/Morris & biểu đồ Phase Diagram", en: "Automated SALib Sobol & Phase-Diagram Plotting", zh: "SALib Sobol 分析与相图绘图脚本" }, detail: { vi: "Tự động hóa quét tham số song song (multiprocessing) và xuất đồ thị S1/ST sắc nét.", en: "Automate parallel batch sweeps and publication-grade S1/ST sensitivity plots.", zh: "自动并行批处理仿真并输出高清敏感性指数与相图。" } },
      { zone: "green", title: { vi: "Tối ưu hóa hiệu năng vector hóa (NumPy/Numba) cho ABM cỡ lớn", en: "Vectorization & Performance Profiling", zh: "ABM 向量化性能优化" }, detail: { vi: "Tăng tốc độ chạy 10–50x để mở rộng lên hàng nghìn tác nhân và hàng trăm lượt lặp Monte Carlo.", en: "Speed up Python ABMs 10-50x via NumPy/Numba to afford full Monte Carlo replication.", zh: "利用 NumPy/Numba 加速仿真以支撑大规模蒙特卡洛重复。" } },
      { zone: "green", title: { vi: "Đóng gói kho lưu trữ CoMSES Net / Docker tái lập 100%", en: "CoMSES Net & Docker Reproducibility Packaging", zh: "CoMSES Net 与 Docker 复现打包" }, detail: { vi: "Tạo `requirements.txt`, seed config và README chuẩn mực cho gói tái lập Q1.", en: "Generate pinned dependency files, seed configs, and CoMSES-ready documentation.", zh: "生成锁定依赖清单、随机种子配置与标准复现说明。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu ABM này tuân thủ đầy đủ giao thức ODD+D 2020 (Grimm et al., 2020) và công bố toàn bộ mã nguồn cùng hạt giống ngẫu nhiên (random seeds) để tái lập. AI chỉ được dùng hỗ trợ lập trình tối ưu hóa khung mã Mesa, viết kiểm thử đơn vị và tạo script phân tích độ nhạy Sobol; toàn bộ quy tắc hành vi, hiệu chuẩn thực nghiệm và phân tích hiện tượng nổi trội do nhóm tác giả thiết kế và kiểm chứng.",
      en: "This Agent-Based Modeling study adhered to the ODD+D 2020 protocol (Grimm et al., 2020) with full open-source code and fixed seeds. AI tools were used strictly for Mesa code optimization, unit-test scaffolding, and SALib Sobol scripts; all behavioral rules, empirical calibration, and emergence analyses were designed and verified by the authors.",
      zh: "本 ABM 研究严格遵循 ODD+D 2020 协议并公开归档完整源码与随机种子。AI 仅用于辅助 Mesa 代码优化、单元测试与 Sobol 敏感性脚本编写；全部主体行为规则、实证校准与涌现分析均由作者独立设计与核验。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Khung ODD+D (Overview, Design Concepts, Details)", en: "ODD+D 2020 Protocol Blueprint", zh: "ODD+D 2020 协议蓝图设计" }, goal: { vi: "Cấu trúc hóa thực thể, biến trạng thái, lịch trình và quy tắc ra quyết định", en: "Specify entities, state variables, scheduling, and decision rules", zh: "规范界定主体、状态变量、调度顺序与决策规则" }, prompt: { vi: "Xây dựng tài liệu ODD+D (Grimm et al., 2020) khung chuẩn cho mô hình ABM về đề tài [TOPIC]: (1) Purpose & Patterns; (2) Entities, State Variables & Scales; (3) Process Overview & Scheduling (synchronous vs. random asynchronous); (4) Decision Rules & Stochasticity.", en: "Draft a Grimm et al. (2020) ODD+D protocol blueprint for an ABM on [TOPIC] covering Purpose/Patterns, Entities/States, Scheduling order, and Human Decision Rules.", zh: "请为 [TOPIC] 的 ABM 研究起草符合 Grimm 等 (2020) 规范的 ODD+D 协议蓝图（目的与模式、实体状态、调度顺序与决策规则）。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Khung Mã Python `Mesa` Có Seed & Unit Tests", en: "Seeded Python Mesa Skeleton + Unit Tests", zh: "带随机种子的 Mesa 骨架与单元测试" }, goal: { vi: "Tạo mô hình chạy được ngay, tái lập 100% và không lỗi logic ngầm", en: "Generate clean, seeded Mesa code with conservation unit tests", zh: "生成可复现 Mesa 代码与边界守恒单元测试" }, prompt: { vi: "Viết khung mã Python `Mesa` sạch cho đề tài [TOPIC] có cố định random seed, hàm thu thập dữ liệu (`DataCollector`), hỗ trợ chuyển đổi thứ tự kích hoạt đồng bộ/bất đồng bộ, kèm 3 unit tests kiểm tra điều kiện biên.", en: "Write a clean, seeded Python `Mesa` skeleton for [TOPIC] with `DataCollector`, switchable synchronous/asynchronous activation, and 3 boundary unit tests.", zh: "请为 [TOPIC] 编写干净且锁定种子的 Python `Mesa` 框架代码，包含数据收集器、同步/异步切换及 3 项边界单元测试。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Chiến lược Hiệu chuẩn Thực nghiệm (Pattern-Oriented Modeling)", en: "Empirical Calibration & POM Validation", zh: "实证校准与模式导向验证 (POM)" }, goal: { vi: "Gắn kết tham số vi mô và mẫu hình vĩ mô với dữ liệu thực tế", en: "Anchor micro rules and macro patterns in real empirical data", zh: "将微观规则与宏观模式锚定至真实实证数据" }, prompt: { vi: "Thiết kế chiến lược Pattern-Oriented Modeling (POM) cho đề tài ABM [TOPIC]: đề xuất 3 mẫu hình thực nghiệm vĩ mô (stylized facts) mô hình phải tái tạo được cùng lúc, và cách hiệu chuẩn tham số bằng Approximate Bayesian Computation (ABC) hoặc Grid Search.", en: "Design a Pattern-Oriented Modeling (POM) plan for [TOPIC]: list 3 empirical stylized facts the ABM must reproduce simultaneously and outline ABC or grid-search calibration.", zh: "请为 [TOPIC] 设计模式导向建模 (POM) 方案：明确模型须同步复现的 3 项宏观特征事实，并规划 ABC 或网格校准策略。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Viết Mã Phân tích Độ nhạy Toàn cục Sobol (`SALib`)", en: "SALib Sobol Global Sensitivity Code", zh: "SALib Sobol 全局敏感性分析脚本" }, goal: { vi: "Đo lường đóng góp bậc 1 (S1) và tương tác tổng (ST) của mọi tham số", en: "Quantify S1 and ST sensitivity indices across parameter space", zh: "量化各参数一阶 (S1) 与总阶 (ST) 敏感性指数" }, prompt: { vi: "Viết script Python dùng `SALib` (Saltelli sampling + Sobol analyze) chạy song song đa nhân (`multiprocessing`) với 50 lượt Monte Carlo mỗi điểm tham số cho đề tài [TOPIC], và vẽ biểu đồ thanh S1 vs. ST.", en: "Write a parallelized Python `SALib` Sobol script (50 Monte Carlo replicates per cell) for [TOPIC] and plot First-Order (S1) vs. Total-Order (ST) indices.", zh: "请为 [TOPIC] 编写多进程并行 Python `SALib` Sobol 敏感性脚本（每点 50 次蒙特卡洛重复），并绘制 S1 与 ST 对比柱状图。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Thiết kế Thí nghiệm Chính sách Phản thực tế (Counterfactuals)", en: "Counterfactual Policy Experiment Matrix", zh: "反事实政策仿真实验矩阵" }, goal: { vi: "Kiểm định các kịch bản can thiệp và điểm tới hạn (tipping points)", en: "Test policy levers and nonlinear tipping points cleanly", zh: "系统评估政策干预组合与非线性相变临界点" }, prompt: { vi: "Thiết kế ma trận 2x3 thí nghiệm chính sách phản thực tế cho đề tài ABM [TOPIC] để phát hiện hiệu ứng tương tác phi tuyến và ngưỡng tới hạn (tipping points), kèm cách vẽ biểu đồ Phase Diagram chuẩn xuất bản.", en: "Design a 2x3 counterfactual policy experiment matrix for [TOPIC] targeting nonlinear tipping points, with R/Python code for a clean Phase Diagram.", zh: "请为 [TOPIC] 设计 2x3 反事实政策仿真矩阵以识别非线性相变临界点，并给出期刊级相图绘制代码。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JASSS / Management Science", en: "Reviewer-2 ABM Rigor Audit", zh: "JASSS / Management Science 审稿人质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa về 'đồ chơi mô phỏng' và xác thực", en: "Pre-empt the top 5 Q1 ABM critiques on validation and artifacts", zh: "提前化解关于“玩具模型”、校准与涌现伪影的 5 大质疑" }, prompt: { vi: "Đóng vai Reviewer 2 khó tính của JASSS / Management Science thẩm định bài ABM về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (arbitrary rules, lacking empirical calibration, scheduling artifacts, insufficient Monte Carlo reps, LLM bias) và cách phản hồi.", en: "Act as a strict JASSS/Management Science Reviewer 2 auditing an ABM on [TOPIC]. Raise 5 sharp critiques (arbitrary rules, weak calibration, scheduling artifacts, low MC reps, LLM bias) and concrete fixes.", zh: "请扮演 JASSS/Management Science 2 号审稿人评审 [TOPIC] ABM 稿件，针对规则武断、缺乏校准、调度伪影、重复次数不足与 LLM 偏误提出 5 大质疑及改进策略。" } },
    ],
  },

  "fsqca-configurational": {
    methodSlug: "fsqca-configurational",
    accent: "emerald",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Cấu hình Tập mờ (fsQCA) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Fuzzy-Set QCA (fsQCA — Ragin / Pappas & Woodside) in the AI Era",
      zh: "旗舰专项升级：AI 时代的模糊集定性比较分析 (fsQCA) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến fsQCA & Sinh Code R `QCA` · Kiểm toán Consistency/PRI/Calibration · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: fsQCA Router & R Code · Calibration/PRI/Robustness Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：fsQCA 选型与 R 代码 · 校准/PRI/稳健性审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "fuzzy-set-qca-fsqca", label: "fsQCA ↗" },
      { slug: "calibration-of-fuzzy-sets", label: "Calibration ↗" },
      { slug: "truth-table-algorithm-in-fsqca", label: "Truth Table ↗" },
      { slug: "consistency-benchmark-in-fsqca", label: "Consistency/PRI ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Chiến lược fsQCA & Sinh Mã R", en: "1. fsQCA Router & R Code", zh: "1. fsQCA 选型与 R 代码" },
      auditor: { vi: "2. Kiểm toán Calibration, PRI & Độ bền", en: "2. Calibration & PRI Auditor", zh: "2. 校准与 PRI 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Các cấu hình điều kiện công nghệ, tổ chức và môi trường (TOE) dẫn đến hiệu quả chuyển đổi số AI vượt trội tại doanh nghiệp SME",
      en: "Configurational TOE pathways leading to high vs. low AI digital-transformation performance in SMEs",
      zh: "驱动中小企业高/低 AI 数字化转型绩效的 TOE 组态路径研究 (fsQCA + NCA)",
    },
    auditReportPrefix: "fsqca-rigor-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán fsQCA Chuẩn Fiss (2011) / Pappas & Woodside (2021) / Oana-Schneider (Q1)",
      en: "Q1 fsQCA Configurational Rigor Audit (Fiss / Pappas & Woodside / Schneider)",
      zh: "Q1 模糊集定性比较分析 (fsQCA) 严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "standard-fsqca-r",
        label: { vi: "Standard fsQCA (R `QCA` + `SetMethods` — Chuẩn JBR / AMJ)", en: "Standard fsQCA (R `QCA` + `SetMethods`)", zh: "标准 fsQCA 分析 (R `QCA` + `SetMethods`)" },
        summary: {
          vi: "Hiệu chuẩn trực tiếp (0.95 / 0.50 / 0.05) không dùng điểm 0.50 tròn, phân tích cả kết quả Cao (Y) lẫn Không cao (~Y) để chứng minh bất đối xứng nhân quả.",
          en: "Direct calibration (avoiding exact 0.50 ambiguity), testing both Presence (Y) and Absence (~Y) to prove causal asymmetry.",
          zh: "直接校准法（规避 0.50 精确交叉点），同时分析高结果 (Y) 与非高结果 (~Y) 证实因果非对称性。",
        },
        recommendedEstimator: {
          vi: "R `QCA` + `SetMethods` (Dusa / Oana & Schneider) + Fiss (2011) Core/Peripheral Table + Enhanced Standard Analysis (ESA)",
          en: "R `QCA` + `SetMethods` + Fiss (2011) Core/Peripheral Chart + Enhanced Standard Analysis (ESA)",
          zh: "R `QCA` + `SetMethods` + Fiss 核心/边缘条件表 + 增强标准分析 (ESA)",
        },
        robustnessPair: {
          vi: "Kiểm định độ bền Calibration Anchors (+/-10%) + Ngưỡng Consistency/Frequency + Predictive Validity (Holdout Subsample) + Kết hợp NCA",
          en: "Calibration anchor sensitivity + Consistency/Frequency sweeps + Predictive Validity (Holdout) + NCA pairing",
          zh: "校准锚点敏感性 + 一致性/频数阈值敏感性 + 留出样本预测效度检验 + 联用 NCA",
        },
        rationale: {
          vi: "Chuyển từ phần mềm bấm nút fsQCA cũ sang R (`QCA` + `SetMethods`) giúp tái lập 100%, phát hiện ngay các cấu hình mâu thuẫn (simultaneous subset relations) bằng PRI >= 0.70 và chạy tự động kiểm định độ bền Oana & Schneider (2024).",
          en: "Using R (`QCA` + `SetMethods`) guarantees 100% reproducibility, catches simultaneous subset relations via PRI >= 0.70, and automates Oana & Schneider's (2024) robustness suite.",
          zh: "采用 R (`QCA` + `SetMethods`) 可实现 100% 可复现，借助 PRI >= 0.70 杜绝同时子集矛盾，并自动化完成 Oana & Schneider 稳健性套件。",
        },
        pitfallWarning: {
          vi: "Chỉ kiểm tra Consistency >= 0.80 mà quên PRI >= 0.70, dẫn đến cùng 1 cấu hình vừa giải thích Y vừa giải thích ~Y!",
          en: "Checking raw Consistency >= 0.80 while ignoring PRI >= 0.70, allowing the exact same recipe to explain both Y and ~Y.",
          zh: "仅看原始一致性 >= 0.80 而忽视 PRI >= 0.70，导致同一组态同时解释高结果与非高结果！",
        },
        glossaryLinks: [
          { slug: "fuzzy-set-qca-fsqca", label: "fsQCA ↗" },
          { slug: "calibration-of-fuzzy-sets", label: "Calibration ↗" },
          { slug: "consistency-benchmark-in-fsqca", label: "Consistency/PRI ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (QCA + SetMethods Complete Pipeline)",
            code: `# Q1 Reproducible fsQCA Pipeline (Fiss 2011; Oana & Schneider 2024)
library(QCA)
library(SetMethods)

# 1. Direct Calibration (avoid exact 0.50 via tiny offset +0.001)
df_cal <- as.data.frame(lapply(df_raw, function(x) {
  c_val <- calibrate(x, type = "fuzzy", thresholds = quantile(x, c(0.05, 0.50, 0.95)))
  ifelse(c_val == 0.5, 0.501, c_val)
}))

# 2. Necessity Analysis FIRST (Consistency >= 0.90, RoN >= 0.60)
QCAfit(df_cal[, 1:5], df_cal$Y, necessity = TRUE)

# 3. Truth Table (incl.cut >= 0.80, PRI >= 0.70, n.cut >= 2)
tt <- truthTable(df_cal, outcome = "Y", conditions = colnames(df_cal)[1:5],
                 incl.cut = 0.80, pri.cut = 0.70, n.cut = 2, show.cases = TRUE)

# 4. Parsimonious (Core) & Intermediate (Core + Peripheral) Solutions
sol_pars <- minimize(tt, include = "?", details = TRUE)
sol_int  <- minimize(tt, include = "?", dir.exp = "1,1,1,1,1", details = TRUE)
print(sol_int)`,
          },
        ],
      },
      {
        id: "pls-fsqca-nca",
        label: { vi: "Hybrid PLS-SEM + fsQCA + NCA (Tam giác hóa Đối xứng & Bất đối xứng)", en: "Hybrid PLS-SEM + fsQCA + NCA Triangulation", zh: "PLS-SEM + fsQCA + NCA 三角混合范式" },
        summary: {
          vi: "Mô hình hàng đầu tại JBR / TFSC / IMDS: PLS-SEM đo tác động ròng trung bình, NCA đo ngưỡng điều kiện cần, fsQCA đo các tổ hợp điều kiện đủ.",
          en: "Top JBR/TFSC/IMDS triad: PLS-SEM estimates net effects, NCA identifies must-have bottlenecks, and fsQCA uncovers sufficient recipes.",
          zh: "JBR/TFSC 热门黄金铁三角：PLS-SEM 测净效应、NCA 测必要瓶颈、fsQCA 测充分组态路径。",
        },
        recommendedEstimator: {
          vi: "Latent Variable Scores (PLS-SEM) -> Direct Calibration -> NCA (CE-FDH/CR-FDH) -> fsQCA (Y & ~Y)",
          en: "PLS-SEM Latent Scores -> Calibration -> NCA Bottlenecks -> fsQCA Sufficient Recipes (Y & ~Y)",
          zh: "PLS-SEM 潜变量得分 -> 模糊校准 -> NCA 瓶颈分析 -> fsQCA 充分组态（Y 与 ~Y）",
        },
        robustnessPair: {
          vi: "Hiệu chuẩn dựa trên thang Likert lý thuyết (vd: 6 / 4 / 2 trên thang 7) đối chiếu với phân vị thực nghiệm (95/50/5%)",
          en: "Compare theoretical scale anchors (e.g., 6/4/2 on 7-pt Likert) against empirical percentiles (95/50/5%)",
          zh: "对比理论量表锚点校准与经验分位数校准的组态稳定性",
        },
        rationale: {
          vi: "Khắc phục hoàn toàn hạn chế 'tác động trung bình tuyến tính' của SEM và bổ sung sức mạnh định lượng ngưỡng 'phải có' mà fsQCA đơn thuần (ngưỡng 0.90) thường bỏ sót.",
          en: "Overcomes SEM's linear-average limitation while capturing degree-based necessity bottlenecks that fsQCA's 0.90 rule misses.",
          zh: "弥补 SEM 线性净效应局限，并捕获传统 fsQCA 易忽略的程度型必要瓶颈。",
        },
        pitfallWarning: {
          vi: "Đưa quá nhiều điều kiện (k > 7–8) vào fsQCA làm bùng nổ số dòng bảng chân trị ($2^k$) gây ra hàng trăm dòng dư luận lý (logical remainders).",
          en: "Stuffing k > 7-8 conditions into fsQCA, causing exponential truth-table explosion ($2^k$) and severe limited diversity.",
          zh: "放入过多前因条件（k > 7-8）导致真值表指数级爆炸与严重有限多样性问题。",
        },
        glossaryLinks: [
          { slug: "fuzzy-set-qca-fsqca", label: "fsQCA ↗" },
          { slug: "necessary-condition-analysis", label: "NCA ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (Absence ~Y & Predictive Validity)",
            code: `# Mandatory Causal Asymmetry Check: Analyze Absence of Outcome (~Y)
tt_neg <- truthTable(df_cal, outcome = "~Y", conditions = colnames(df_cal)[1:5],
                     incl.cut = 0.80, pri.cut = 0.70, n.cut = 2)
sol_neg <- minimize(tt_neg, include = "?", dir.exp = "0,0,0,0,0", details = TRUE)
print(sol_neg)

# Pappas & Woodside (2021) Predictive Validity: Split 50/50 Subsample 1 -> Test on Subsample 2`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "k_conds",
        kind: "number",
        label: { vi: "Số lượng Điều kiện Tiền đề (Causal Conditions k)", en: "Number of Causal Conditions (k)", zh: "前因条件数量 (k)" },
        min: 3,
        max: 10,
        step: 1,
        defaultValue: 5,
        benchmarkLabel: "4–6 conditions (ideal <= 7)",
        evaluate: (v) =>
          v >= 4 && v <= 6
            ? { status: "pass", note: { vi: "Số lượng điều kiện tối ưu (4–6): cân bằng giữa độ phức tạp cấu hình và tránh bùng nổ logical remainders.", en: "Optimal condition count (4-6): avoids truth-table explosion and limited diversity.", zh: "前因数量非常理想（4-6 个），有效避免真值表爆炸。" } }
            : v === 7
              ? { status: "warn", note: { vi: "k = 7 (128 dòng bảng chân trị): chỉ khả thi nếu cỡ mẫu lớn (n >= 200) và có lý thuyết định hướng rõ.", en: "k = 7 (128 rows): viable only with large N (>= 200) and strong directional expectations.", zh: "k=7（128 行真值表）：仅在较大样本量下可行。" } }
              : { status: "fail", note: { vi: "k quá nhiều (> 7) hoặc quá ít (< 4): dễ rơi vào vấn đề Limited Diversity nghiêm trọng!", en: "Too many (> 7) causes severe limited diversity; too few (< 4) is overly simplistic.", zh: "条件过多（> 7）引发严重有限多样性，过少（< 4）过于单薄！" } },
      },
      {
        id: "pri_cut",
        kind: "number",
        label: { vi: "Ngưỡng PRI (Proportional Reduction in Inconsistency)", en: "PRI Consistency Cutoff", zh: "PRI 一致性阈值" },
        min: 0.4,
        max: 0.9,
        step: 0.05,
        defaultValue: 0.75,
        benchmarkLabel: "PRI >= 0.70 (strict >= 0.75)",
        evaluate: (v) =>
          v >= 0.7
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1 (PRI >= 0.70): loại bỏ hoàn toàn cấu hình mâu thuẫn giải thích đồng thời Y và ~Y.", en: "Passes Q1 standard (PRI >= 0.70): prevents simultaneous subset relations.", zh: "达到 Q1 标准（PRI >= 0.70），杜绝同时子集矛盾。" } }
            : v >= 0.6
              ? { status: "warn", note: { vi: "PRI hơi thấp (0.60–0.69): bắt buộc kiểm tra từng dòng bảng chân trị có xung đột giữa Y và ~Y.", en: "Borderline PRI (0.60-0.69): inspect conflicting truth-table rows manually.", zh: "PRI 偏低：须逐行排查真值表中 Y 与 ~Y 的冲突行。" } }
              : { status: "fail", note: { vi: "PRI quá thấp (< 0.60): cấu hình bị mâu thuẫn nặng — Reviewer Q1 sẽ bác kết quả ngay!", en: "PRI < 0.60 signals severe contradiction across Y and ~Y.", zh: "PRI 过低（< 0.60）：存在严重矛盾，难以通过审稿！" } },
      },
      {
        id: "asymmetry_done",
        kind: "boolean",
        label: { vi: "Đã phân tích cả Hiện diện (Y) lẫn Vắng mặt (~Y) & Tránh điểm 0.50 tròn", en: "Both Presence (Y) & Absence (~Y) Analyzed + 0.50 Offset Applied", zh: "已同时分析高结果 (Y) 与非高结果 (~Y) 并处理 0.50 交叉点" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (Pappas & Woodside)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chứng minh trọn vẹn tính bất đối xứng nhân quả (causal asymmetry) và không làm rơi trường hợp 0.50.", en: "Demonstrates true causal asymmetry and prevents dropping 0.50 cases.", zh: "完整验证因果非对称性且不丢失 0.50 临界样本。" } }
            : { status: "fail", note: { vi: "Thiếu phân tích ~Y hoặc để lọt giá trị 0.50 làm phần mềm tự xóa mẫu!", en: "Missing ~Y analysis or unadjusted 0.50 values silently drop observations.", zh: "缺少非高结果分析或未处理 0.50 交叉点会导致样本静默丢失！" } },
      },
      {
        id: "robust_pred",
        kind: "boolean",
        label: { vi: "Đã chạy Kiểm định Độ bền Hiệu chuẩn (Oana-Schneider) & Predictive Validity", en: "Calibration Robustness & Holdout Predictive Validity Verified", zh: "已完成校准锚点稳健性与留出样本预测效度检验" },
        defaultValue: true,
        benchmarkLabel: "Q1 Standard (JBR / TFSC)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Vượt trội chuẩn Q1: chứng minh cấu hình không phụ thuộc vào chọn mốc hiệu chuẩn tùy tiện.", en: "Strong evidence that recipes are invariant to anchor tweaks and generalize out-of-sample.", zh: "高标准稳健性：证实组态路径对锚点微调稳健且具备样本外预测力。" } }
            : { status: "warn", note: { vi: "Bổ sung kiểm định thay đổi mốc hiệu chuẩn và Holdout Predictive Validity để chặn đòn phản biện Reviewer 2.", en: "Add calibration sensitivity and 50/50 holdout predictive validity before submission.", zh: "建议补充校准敏感性与 50/50 留出样本预测效度检验。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm điều chỉnh mốc Calibration tùy tiện cho đến khi ra cấu hình đẹp", en: "No Calibration Anchor P-Hacking", zh: "严禁反复微调校准锚点凑出漂亮组态" }, detail: { vi: "Mốc hiệu chuẩn phải gắn với lý thuyết thang đo hoặc chuẩn phân vị nhất quán và kiểm định độ nhạy công khai.", en: "Anchors must be theoretically or distributionally justified upfront and stress-tested transparently.", zh: "校准锚点必须事前基于理论或分位数确立，并公开报告敏感性检验。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua phân tích Điều kiện Cần (Necessity) trước Điều kiện Đủ", en: "No Skipping Necessity Analysis Before Sufficiency", zh: "严禁跳过必要条件检验直接跑充分组态" }, detail: { vi: "Luôn kiểm tra Necessity (Consistency >= 0.90, RoN >= 0.60) trước để tránh đưa điều kiện cần sai chỗ vào logical remainders.", en: "Always run necessity first (Consistency >= 0.90, RoN >= 0.60) to avoid untenable assumptions in remainders.", zh: "必须先检验必要条件，避免在逻辑余项简化中产生矛盾假设。" } },
      { zone: "red", title: { vi: "Cấm chỉ báo cáo Complex Solution mà không đối chiếu Core/Peripheral (Fiss)", en: "No Omitting Fiss (2011) Core vs. Peripheral Distinction", zh: "严禁省略 Fiss (2011) 核心与边缘条件区分" }, detail: { vi: "Chuẩn Q1 đòi hỏi giao giữa Parsimonious (Core) và Intermediate (Peripheral) với ký hiệu ● / ⊗ rõ ràng.", en: "Q1 tables must map Parsimonious (Core) and Intermediate (Peripheral) conditions via Fiss notation.", zh: "顶刊表格必须整合简约解与中间解，清晰标注核心与边缘条件符号。" } },
      { zone: "yellow", title: { vi: "Đặt tên cấu hình (Configuration Archetypes) giàu hàm ý lý thuyết", en: "Theoretical Archetype Naming Assistance", zh: "组态构型理论命名辅助" }, detail: { vi: "Sau khi R xuất ra các đường dẫn, dùng AI gợi ý tên gọi sắc nét cho từng cấu hình (vd: 'Tech-Driven Agile SME'), tác giả tự kiểm chứng với case điển hình.", en: "Brainstorm evocative archetype labels for software-generated solutions, verifying each against typical empirical cases.", zh: "借助 AI 为软件算出的组态提炼精准理论命名，并回归典型案例核验。" } },
      { zone: "yellow", title: { vi: "Xây dựng Directional Expectations từ lý thuyết trước khi chạy Intermediate Solution", en: "Theory-Grounded Directional Expectations Audit", zh: "基于理论构建方向性预期核查" }, detail: { vi: "Dùng AI tổng hợp kỳ vọng chiều tác động của từng điều kiện theo văn liệu, sau đó kiểm chứng nguồn trích dẫn gốc.", en: "Summarize literature-backed directional expectations for counterfactual simplification, verifying primary citations.", zh: "梳理文献支持的前因方向预期并对照原文献核实。" } },
      { zone: "yellow", title: { vi: "Kiểm định độ bền toàn diện bằng gói R `SetMethods`", en: "Automated Oana & Schneider Robustness Suite", zh: "Oana & Schneider 自动化稳健性套件" }, detail: { vi: "Sinh script `rob.fit()` và `rob.singletest()` đo lường tỷ lệ chồng lấn cấu hình khi thay đổi ngưỡng.", en: "Scaffold `SetMethods` robustness scripts measuring RF_cov and RF_cons across threshold perturbations.", zh: "编写 `SetMethods` 稳健性脚本测算阈值扰动下的拟合重合度。" } },
      { zone: "green", title: { vi: "Sinh mã R `QCA` + `SetMethods` + Bảng Fiss (● / ⊗)", en: "Reproducible R `QCA` & Fiss Table Scripts", zh: "可复现 R `QCA` 与 Fiss 符号表脚本" }, detail: { vi: "Tự động hóa từ hiệu chuẩn, bảng chân trị, phân tích Y & ~Y đến xuất bảng Fiss chuẩn tạp chí.", en: "Automate calibration, truth tables, Y/~Y minimization, and Fiss-notation formatting.", zh: "一键生成校准、真值表、正反结果最小化及 Fiss 符号表代码。" } },
      { zone: "green", title: { vi: "Vẽ biểu đồ XY-Plot & Holdout Predictive Validity", en: "XY-Plot & Predictive Validity Plotting", zh: "XY 散点图与预测效度可视化" }, detail: { vi: "Trực quan hóa rõ các trường hợp điển hình (typical) và ngoại lệ (deviant cases) trên mặt phẳng tập mờ.", en: "Plot fuzzy-set XY distributions highlighting typical and deviant cases cleanly.", zh: "清晰绘制模糊集 XY 散点图，标注典型与偏离案例。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist Pappas & Woodside (2021) / Schneider & Wagemann", en: "Pappas & Woodside (2021) Reporting Checklist", zh: "Pappas & Woodside (2021) 报告清单自查" }, detail: { vi: "Rà soát đủ mốc calibration, frequency/consistency/PRI cutoffs, coverage và giải trình ~Y.", en: "Audit calibration anchors, truth-table cutoffs, raw/unique coverage, and ~Y asymmetry.", zh: "逐项核验校准锚点、频数/一致性/PRI 阈值、覆盖度与非对称分析。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu fsQCA này được thực thi hoàn toàn trên R (`QCA`, `SetMethods`) theo chuẩn Fiss (2011) và Pappas & Woodside (2021), bao gồm phân tích cả hiện diện (Y) và vắng mặt (~Y), kiểm định PRI >= 0.70 và Predictive Validity. AI chỉ hỗ trợ sinh khung mã R kiểm định độ bền và định dạng bảng ký hiệu Fiss.",
      en: "This fsQCA study was executed reproducibly in R (`QCA`, `SetMethods`) following Fiss (2011) and Pappas & Woodside (2021), including both Y and ~Y analyses, PRI >= 0.70, and holdout predictive validity. AI tools were limited to R robustness scripting and Fiss-table formatting.",
      zh: "本 fsQCA 研究完全在 R (`QCA`, `SetMethods`) 中遵循 Fiss (2011) 与 Pappas & Woodside (2021) 规范执行，涵盖正反结果分析、PRI >= 0.70 及留出预测效度检验。AI 仅辅助编写 R 稳健性脚本与 Fiss 符号表排版。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn 4–6 Điều kiện Cấu hình & Lập luận Bất đối xứng", en: "Configurational Theory & Condition Selection", zh: "4-6 项前因条件遴选与非对称论证" }, goal: { vi: "Xây dựng mô hình lý thuyết cấu hình gọn sắc (tránh quá tải k > 7)", en: "Select 4-6 theory-anchored conditions avoiding limited diversity", zh: "基于理论遴选 4-6 项前因避免有限多样性" }, prompt: { vi: "Cho đề tài fsQCA [TOPIC], hãy đề xuất 5 điều kiện tiền đề (causal conditions) gắn chặt với khung lý thuyết (TOE / RBV / Dynamic Capabilities), giải thích kỳ vọng tương tác cộng hưởng (equifinality & conjunctural causation) và vì sao phân tích tuyến tính đơn thuần chưa đủ.", en: "For an fsQCA study on [TOPIC], select 5 theory-anchored causal conditions, articulate expected conjunctural interactions/equifinality, and justify why linear net-effects modeling alone is insufficient.", zh: "请为 fsQCA 课题 [TOPIC] 遴选 5 项理论前因条件，阐述预期组态并发与等效性机制，并论证为何传统线性净效应模型不足以揭示该现象。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Thiết kế Chiến lược Hiệu chuẩn (Direct Calibration + 0.50 Offset)", en: "Calibration Strategy & Anchor Defense", zh: "直接校准策略与锚点论证" }, goal: { vi: "Chọn mốc Full-in / Crossover / Full-out chuẩn lý thuyết hoặc phân vị", en: "Justify 0.95/0.50/0.05 anchors and 0.501 tie-breaking", zh: "论证三锚点设定并规避 0.50 临界样本丢失" }, prompt: { vi: "Thiết kế bảng Calibration Anchors cho 5 điều kiện và biến kết quả của đề tài [TOPIC], so sánh hiệu chuẩn theo mốc thang đo Likert (vd: 6 / 4 / 2) vs. phân vị (95 / 50 / 5%) và viết đoạn giải trình xử lý điểm 0.50 (+0.001) chuẩn Fiss (2011).", en: "Build a Calibration Anchors table for [TOPIC] comparing substantive Likert anchors vs. 95/50/5% percentiles, plus a Fiss (2011) justification for the 0.501 crossover offset.", zh: "请为 [TOPIC] 构建校准锚点表，对比理论量表锚点与 95/50/5% 分位数法，并起草 0.501 偏移处理说明。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Sinh Mã R `QCA` Đầy đủ (Necessity + Truth Table + Y & ~Y)", en: "Complete R `QCA` Pipeline (Y & ~Y)", zh: "完整 R `QCA` 正反结果分析脚本" }, goal: { vi: "Chạy đồng bộ Necessity, Truth Table (PRI >= 0.70) và Parsimonious/Intermediate", en: "Run Necessity, PRI-filtered Truth Tables, and Core/Peripheral solutions", zh: "同步运行必要条件、PRI 过滤真值表与核心/边缘解" }, prompt: { vi: "Viết script R hoàn chỉnh (`QCA` + `SetMethods`) cho đề tài [TOPIC] chạy: (1) Necessity cho Y và ~Y; (2) Truth table với incl.cut = 0.80, pri.cut = 0.70, n.cut = 2; (3) Parsimonious & Intermediate solutions cho cả Y và ~Y.", en: "Write a complete R (`QCA` + `SetMethods`) script for [TOPIC] running Necessity (Y & ~Y), Truth Tables (incl >= 0.80, PRI >= 0.70, n >= 2), and Parsimonious/Intermediate minimization.", zh: "请为 [TOPIC] 编写完整 R (`QCA` + `SetMethods`) 脚本，完成正反必要条件检验、真值表（一致性 >= 0.80, PRI >= 0.70）及简约解/中间解最小化。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Chạy Pin Kiểm định Độ bền & Holdout Predictive Validity", en: "Robustness & Holdout Predictive Validity", zh: "稳健性套件与留出预测效度脚本" }, goal: { vi: "Kiểm tra độ ổn định mốc hiệu chuẩn, ngưỡng consistency và mẫu kiểm định 50/50", en: "Verify anchor/cutoff stability and 50/50 holdout predictive validity", zh: "验证锚点/阈值稳健性及 50/50 留出样本预测效度" }, prompt: { vi: "Viết mã R cho đề tài fsQCA [TOPIC] thực hiện: (1) kiểm định độ bền khi thay đổi mốc calibration +/-10% và incl.cut lên 0.85; (2) Predictive Validity chia đôi mẫu ngẫu nhiên (Subsample 1 -> test XY-plot trên Subsample 2 theo Pappas & Woodside, 2021).", en: "Write R code for [TOPIC] running: (1) calibration (+/-10%) and consistency (0.85) robustness sweeps; (2) 50/50 holdout Predictive Validity XY-plots per Pappas & Woodside (2021).", zh: "请为 [TOPIC] 编写 R 稳健性脚本：执行校准锚点 +/-10% 与一致性 0.85 敏感性测试，以及 Pappas & Woodside (2021) 50/50 留出样本预测效度检验。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Trình bày Bảng Ký hiệu Fiss (● / ⊗) & Đặt Tên Cấu hình", en: "Fiss Notation Table & Archetype Synthesis", zh: "Fiss 符号表排版与组态命名" }, goal: { vi: "Chuyển hóa công thức Boolean thành mệnh đề lý thuyết sắc nét", en: "Translate Boolean recipes into sharp theoretical propositions", zh: "将布尔组态表达式升华为清晰理论命题" }, prompt: { vi: "Thiết kế mẫu Bảng Cấu hình chuẩn Fiss (2011) (● Core Present, • Peripheral Present, ⊗ Core Absent, khoảng trống Don't Care) cho đề tài [TOPIC] kèm Raw/Unique Coverage, Consistency và hướng dẫn đặt tên Archetype + viết Mệnh đề lý thuyết.", en: "Format a Fiss (2011) configuration table template (Core/Peripheral symbols, Raw/Unique Coverage, Consistency) for [TOPIC] with guidelines for naming archetypes and deriving propositions.", zh: "请为 [TOPIC] 生成 Fiss (2011) 符号组态表模板（含原始/唯一覆盖度与一致性），并指导如何提炼构型命名与理论命题。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn JBR / AMJ / TFSC", en: "Reviewer-2 fsQCA Rigor Audit", zh: "顶刊审稿人 2 号 fsQCA 质询" }, goal: { vi: "Chặn trước 5 lỗi kinh điển về PRI, hiệu chuẩn và quá nhiều điều kiện", en: "Pre-empt the top 5 Q1 fsQCA reviewer critiques", zh: "提前应对 fsQCA 5 大高频审稿质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của JBR/TFSC thẩm định bản thảo fsQCA về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (mốc hiệu chuẩn tùy tiện, PRI thấp, thiếu phân tích ~Y, thiếu Predictive Validity, diễn giải cấu hình thuần mô tả) và cách phản hồi.", en: "Act as a JBR/TFSC Reviewer 2 auditing an fsQCA manuscript on [TOPIC]. Pose 5 sharp critiques (arbitrary calibration, low PRI, missing ~Y, no predictive validity, descriptive recipes) and exact fixes.", zh: "请扮演 JBR/TFSC 2 号审稿人评审 [TOPIC] fsQCA 稿件，针对锚点随意、PRI 偏低、缺少 ~Y 分析、无预测效度与纯描述解读提出 5 大质疑及回应方案。" } },
    ],
  },

  "necessary-condition-analysis": {
    methodSlug: "necessary-condition-analysis",
    accent: "emerald",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phân tích Điều kiện Cần (NCA — Jan Dul) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Necessary Condition Analysis (NCA — Jan Dul) in the AI Era",
      zh: "旗舰专项升级：AI 时代的必要条件分析 (NCA — Jan Dul) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến NCA/PLS-NCA & Sinh Mã R `NCA` · Kiểm toán Effect Size d, p & Bottleneck · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: NCA Router & R Code · Effect-Size d & Bottleneck Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：NCA 选型与 R 代码 · 效应量 d 与瓶颈表审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "necessary-condition-analysis", label: "NCA ↗" },
      { slug: "effect-size-d-in-nca", label: "Effect Size d ↗" },
      { slug: "bottleneck-table-in-nca", label: "Bottleneck Table ↗" },
      { slug: "ceiling-line-techniques-in-nca-ce-fdh-cr-fdh", label: "CE-FDH / CR-FDH ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn CE-FDH / CR-FDH & Sinh Mã R", en: "1. NCA Router & R Code", zh: "1. NCA 选型与 R 代码" },
      auditor: { vi: "2. Kiểm toán d, Permutation p & Outlier", en: "2. Effect Size d & p Auditor", zh: "2. 效应量 d 与置换 p 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Xác định các điều kiện cần tối thiểu (hạ tầng dữ liệu, năng lực nhân sự AI, cam kết lãnh đạo) để đạt mức trưởng thành AI cao trong doanh nghiệp",
      en: "Identifying must-have necessary conditions (data governance, AI talent, leadership commitment) for high enterprise AI maturity",
      zh: "识别企业实现高 AI 成熟度的必要瓶颈条件（数据治理、AI 人才与高层承诺 — NCA）",
    },
    auditReportPrefix: "nca-rigor-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phân tích Điều kiện Cần Chuẩn Dul (2016, 2020) & Richter et al. (2020)",
      en: "Q1 Necessary Condition Analysis Audit (Dul 2020 / Richter et al. 2020)",
      zh: "Q1 必要条件分析 (NCA) 严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "standalone-nca",
        label: { vi: "Standalone NCA (CE-FDH cho Rời rạc / CR-FDH cho Liên tục)", en: "Standalone NCA (CE-FDH vs. CR-FDH)", zh: "独立 NCA 分析（离散 CE-FDH / 连续 CR-FDH）" },
        summary: {
          vi: "Kiểm định logic 'không có X ở mức tối thiểu thì Y chắc chắn không thể xảy ra' bằng phân tích vùng trống góc trên bên trái (upper-left empty space).",
          en: "Tests 'must-have' necessity logic ('without minimum X, Y cannot occur') via upper-left empty-space ceiling lines and permutation p-values.",
          zh: "通过左上角空白区域上限线与置换检验，验证“无最低水平 X 则必无高 Y”的必要条件逻辑。",
        },
        recommendedEstimator: {
          vi: "R `NCA::nca_analysis` (CE-FDH + CR-FDH) + Permutation Test (`test.rep = 10000`) + Bottleneck Table + Outlier Inspection",
          en: "R `NCA::nca_analysis` (CE-FDH & CR-FDH) + 10,000 Permutations + Bottleneck Table + Outlier Audit",
          zh: "R `NCA::nca_analysis` (CE-FDH 与 CR-FDH) + 10,000 次置换检验 + 瓶颈表 + 离群点核查",
        },
        robustnessPair: {
          vi: "Bắt buộc báo cáo ĐỒNG THỜI cả Effect Size d >= 0.10 lẫn Permutation p < 0.05 (Dul et al., 2020) + Kiểm tra độ chính xác trần (c-accuracy >= 95% cho CR-FDH)",
          en: "Require BOTH Effect Size d >= 0.10 AND Permutation p < 0.05 (Dul et al., 2020) + CR-FDH c-accuracy >= 95%",
          zh: "必须同时满足效应量 d >= 0.10 与置换 p < 0.05 (Dul 等, 2020) + CR-FDH 准确率 >= 95%",
        },
        rationale: {
          vi: "Dul, van der Laan & Kuik (2020, ORM) chứng minh một vùng trống nhỏ có thể chỉ xuất hiện do ngẫu nhiên mẫu — chỉ khi vừa có $d \\ge 0.10$ vừa có $p < 0.05$ mới đủ kết luận điều kiện cần thực thụ.",
          en: "Dul et al. (2020, ORM) show empty corners can arise by sampling chance; only joint $d \\ge 0.10$ and permutation $p < 0.05$ substantiate true necessity.",
          zh: "Dul 等 (2020, ORM) 证明随机抽样也可能出现左上角空白，必须同时满足 d >= 0.10 且置换 p < 0.05 才可确立必要条件。",
        },
        pitfallWarning: {
          vi: "Quên kiểm tra Outlier ngay sát đường trần góc trên-trái: chỉ 1–2 quan sát ngoại lai có thể kéo sập toàn bộ vùng trống của CE-FDH!",
          en: "Ignoring ceiling-zone outliers: just 1-2 anomalous points in the upper-left corner can collapse CE-FDH effect size d.",
          zh: "忽视左上角上限线附近的离群点：仅 1-2 个异常点即可令 CE-FDH 效应量 d 归零！",
        },
        glossaryLinks: [
          { slug: "effect-size-d-in-nca", label: "Effect Size d ↗" },
          { slug: "bottleneck-table-in-nca", label: "Bottleneck ↗" },
          { slug: "ceiling-line-techniques-in-nca-ce-fdh-cr-fdh", label: "CE/CR-FDH ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (NCA 10,000 Permutations + Bottleneck)",
            code: `# Q1 Necessary Condition Analysis (Dul, 2020 ORM)
library(NCA)

nca_res <- nca_analysis(
  data = df,
  x = c("data_gov", "ai_talent", "leader_commit"),
  y = "ai_maturity",
  ceilings = c("ce_fdh", "cr_fdh"),
  test.rep = 10000,
  test.p_confidence = 0.95
)

# 1. Effect size d, c-accuracy, and exact permutation p-values
nca_output(nca_res, summaries = TRUE, bottlenecks = TRUE, plots = TRUE)

# 2. Mandatory Outlier Audit near the ceiling line
nca_outliers(df, x = "data_gov", y = "ai_maturity")`,
          },
        ],
      },
      {
        id: "pls-sem-nca",
        label: { vi: "Combined PLS-SEM + NCA (Richter et al., 2020 — Chuẩn Q1 Marketing/IS)", en: "Combined PLS-SEM + NCA (Richter et al., 2020)", zh: "PLS-SEM + NCA 联合范式 (Richter 等, 2020)" },
        summary: {
          vi: "Kết hợp logic 'nên có' (should-have: hệ số beta của PLS-SEM) với logic 'bắt buộc có' (must-have: ngưỡng bottleneck của NCA) trên cùng điểm số biến tiềm ẩn.",
          en: "Pairs 'should-have' average effects (PLS-SEM path betas) with 'must-have' minimum thresholds (NCA bottleneck table) on latent variable scores.",
          zh: "基于潜变量得分同步揭示“应该有”（PLS-SEM 路径系数）与“必须有”（NCA 瓶颈门槛）两类管理洞察。",
        },
        recommendedEstimator: {
          vi: "PLS-SEM (`seminr` / SmartPLS 4) -> Unstandardized Latent Variable Scores -> `NCA::nca_analysis` -> 2x2 Decision Matrix",
          en: "PLS-SEM Latent Variable Scores -> `NCA` (10,000 perms) -> Richter 2x2 Should-Have vs. Must-Have Table",
          zh: "PLS-SEM 潜变量得分 -> `NCA` 万次置换检验 -> Richter 2x2 决策解读矩阵",
        },
        robustnessPair: {
          vi: "Giải thích rõ 4 kịch bản Richter et al. (2020): (1) Có ý nghĩa cả 2, (2) Chỉ PLS-SEM, (3) Chỉ NCA (rất đắt giá!), (4) Không cả 2",
          en: "Interpret all 4 Richter et al. (2020) scenarios explicitly — especially 'insignificant beta, significant NCA d'",
          zh: "完整解读 Richter 四象限情形（尤其是“路径不显著但 NCA 显著”的必要瓶颈洞见）",
        },
        rationale: {
          vi: "Một biến không có hệ số beta đáng kể trong hồi quy/SEM vẫn có thể là điều kiện cần sống còn (bottleneck): tăng vượt ngưỡng không làm tăng thêm Y nhưng thiếu nó thì Y sụp đổ.",
          en: "A predictor with a non-significant linear beta can still be a vital bottleneck: exceeding the threshold adds little, but falling below it guarantees failure.",
          zh: "线性回归不显著的变量仍可能是生死攸关的必要瓶颈：超出门槛后边际收益递减，但低于门槛则必然失败。",
        },
        pitfallWarning: {
          vi: "Dùng điểm số chuẩn hóa Z-score khó đọc trong bảng Bottleneck thay vì báo cáo theo thang % phạm vi thực tế hoặc thang gốc 1–7 dễ hành động cho nhà quản trị.",
          en: "Reporting opaque Z-scores in the bottleneck table instead of intuitive percentage-of-range or original 1-7 scale thresholds.",
          zh: "在瓶颈表中直接输出难以解读的标准化 Z 分数，而非直观的百分比范围或原始 1-7 量表门槛值。",
        },
        glossaryLinks: [
          { slug: "necessary-condition-analysis", label: "NCA ↗" },
          { slug: "bottleneck-table-in-nca", label: "Bottleneck ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (PLS-SEM Scores -> NCA)",
            code: `# Richter et al. (2020) PLS-SEM + NCA Integration
library(seminr)
library(NCA)

# Extract construct scores from estimated PLS-SEM model
lvs <- as.data.frame(pls_model$construct_scores)
nca_pls <- nca_analysis(lvs, x = c("DataGov", "AITalent", "Leadership"),
                        y = "AIMaturity", ceilings = c("ce_fdh", "cr_fdh"),
                        test.rep = 10000)
nca_output(nca_pls, summaries = TRUE, bottlenecks = TRUE)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "effect_d",
        kind: "number",
        label: { vi: "Kích thước Hiệu ứng NCA (Effect Size d)", en: "NCA Necessity Effect Size (d)", zh: "NCA 必要条件效应量 (d)" },
        min: 0,
        max: 0.6,
        step: 0.02,
        defaultValue: 0.22,
        benchmarkLabel: "d >= 0.10 (0.1–0.3 med, >= 0.3 large)",
        evaluate: (v) =>
          v >= 0.3
            ? { status: "pass", note: { vi: "Điều kiện cần mạnh (d >= 0.30): tác động nút thắt rất rõ rệt về mặt thực tiễn.", en: "Large necessity effect (d >= 0.30): strong substantive bottleneck.", zh: "强必要条件（d >= 0.30），实践瓶颈效应极为显著。" } }
            : v >= 0.1
              ? { status: "pass", note: { vi: "Điều kiện cần trung bình (0.10 <= d < 0.30): đạt ngưỡng thực tiễn Dul (2016) nếu đi kèm p < 0.05.", en: "Medium necessity effect (0.10-0.29): substantively meaningful when p < 0.05.", zh: "中等必要条件（0.10-0.29），配合 p < 0.05 具实践意义。" } }
              : { status: "fail", note: { vi: "Hiệu ứng không đáng kể (d < 0.10): không đủ ngưỡng thực tiễn để tuyên bố là điều kiện cần!", en: "Negligible effect (d < 0.10): fails Dul's practical necessity threshold.", zh: "效应微弱（d < 0.10）：未达实践门槛，不可宣称为必要条件！" } },
      },
      {
        id: "perm_p",
        kind: "number",
        label: { vi: "p-value Kiểm định Hoán vị (10,000 Permutations)", en: "Permutation Test p-value (10,000 reps)", zh: "万次置换检验 p 值" },
        min: 0,
        max: 0.2,
        step: 0.005,
        defaultValue: 0.005,
        benchmarkLabel: "p < 0.05 (ideal < 0.01)",
        evaluate: (v) =>
          v < 0.05
            ? { status: "pass", note: { vi: "Ý nghĩa thống kê vững chắc (p < 0.05): loại trừ khả năng vùng trống do ngẫu nhiên.", en: "Statistically significant (p < 0.05): rules out random empty-space artifacts.", zh: "统计显著（p < 0.05）：排除随机抽样造成的偶然空白。" } }
            : { status: "fail", note: { vi: "Không đạt ý nghĩa thống kê (p >= 0.05): không được khẳng định là điều kiện cần dù d >= 0.10!", en: "Not statistically significant (p >= 0.05): cannot claim necessity even if d >= 0.10.", zh: "未达统计显著（p >= 0.05）：即便 d >= 0.10 也不可宣称必要条件！" } },
      },
      {
        id: "c_acc",
        kind: "number",
        label: { vi: "Độ chính xác Đường trần CR-FDH (Ceiling Accuracy %)", en: "CR-FDH Ceiling Accuracy (%)", zh: "CR-FDH 上限线准确率 (%)" },
        min: 70,
        max: 100,
        step: 1,
        defaultValue: 97,
        benchmarkLabel: ">= 95% (Dul, 2020)",
        evaluate: (v) =>
          v >= 95
            ? { status: "pass", note: { vi: "Đạt chuẩn (>= 95%): đường hồi quy trần CR-FDH bám sát ranh giới dữ liệu an toàn.", en: "Meets Dul's (>= 95%) accuracy standard for CR-FDH ceiling lines.", zh: "达到 Dul 标准（>= 95%），CR-FDH 上限线拟合精准。" } }
            : { status: "warn", note: { vi: "Độ chính xác < 95%: kiểm tra lại phân bố góc trên-trái và ưu tiên báo cáo CE-FDH (luôn 100% accuracy).", en: "Accuracy < 95%: inspect upper-left outliers and prioritize CE-FDH (always 100% accurate).", zh: "准确率低于 95%：请检查左上角异常点并优先报告 CE-FDH。" } },
      },
      {
        id: "outlier_check",
        kind: "boolean",
        label: { vi: "Đã chạy `nca_outliers()` & Công bố Bảng Bottleneck theo thang dễ hành động", en: "`nca_outliers()` Audit & Actionable Bottleneck Table Reported", zh: "已执行 `nca_outliers()` 诊断并报告可操作瓶颈表" },
        defaultValue: true,
        benchmarkLabel: "Mandatory Q1 (Dul, 2020)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn báo cáo Q1: đảm bảo đường trần không bị méo bởi 1–2 quan sát lỗi và mang lại hàm ý quản trị cụ thể.", en: "Meets Q1 standards: verifies ceiling robustness and delivers actionable managerial thresholds.", zh: "符合顶刊标准：确保上限线不被个别异常值扭曲并输出清晰管理门槛。" } }
            : { status: "fail", note: { vi: "Thiếu kiểm tra outlier hoặc thiếu bảng Bottleneck: mất đi 50% giá trị cốt lõi của NCA!", en: "Missing outlier audit or bottleneck table omits the core practical payoff of NCA.", zh: "缺少离群诊断或瓶颈表将丧失 NCA 一半以上核心价值！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm xóa Outlier góc trên-trái chỉ để làm tăng Effect Size d", en: "No Dropping Upper-Left Points to Inflate Effect Size d", zh: "严禁随意剔除左上角观测点以人为放大效应量 d" }, detail: { vi: "Một quan sát hợp lệ nằm trong vùng trống chính là bằng chứng bác bỏ giả thuyết điều kiện cần; chỉ được loại nếu chứng minh lỗi nhập liệu.", en: "A valid observation in the empty zone falsifies necessity; never drop points without documented data-error proof.", zh: "左上角真实有效样本恰恰是对必要条件假说的证伪，除非确凿录入错误否则严禁剔除。" } },
      { zone: "red", title: { vi: "Cấm báo cáo Effect Size d mà không chạy Permutation Test (10,000 reps)", en: "No Reporting Effect Size d Without Permutation p-values", zh: "严禁不跑万次置换检验仅报告效应量 d" }, detail: { vi: "Từ sau Dul et al. (2020), mọi bài NCA Q1 bắt buộc báo cáo p-value hoán vị cùng ngưỡng d >= 0.10.", en: "Post-2020 Q1 standards strictly require permutation p-values alongside d >= 0.10.", zh: "2020 年后顶刊强制要求同时报告万次置换 p 值与 d >= 0.10。" } },
      { zone: "red", title: { vi: "Cấm nhầm lẫn 'Điều kiện Cần' (NCA) với 'Điều kiện Đủ' (SEM/fsQCA)", en: "No Confusing Necessity (Must-Have) with Sufficiency (Enough)", zh: "严禁混淆必要条件（必须有）与充分条件（足够导致）" }, detail: { vi: "NCA chỉ nói 'thiếu X sẽ thất bại', không nói 'có X chắc chắn thành công'.", en: "NCA proves 'without X, Y fails' — never 'having X guarantees Y'.", zh: "NCA 仅说明“缺 X 必败”，绝不等同于“有 X 必成”。" } },
      { zone: "yellow", title: { vi: "Chuyển hóa Bảng Bottleneck thành Hàm ý Quản trị (Richter 2x2)", en: "Translating Bottleneck Tables into Managerial Thresholds", zh: "将瓶颈表转化为管理门槛启示" }, detail: { vi: "Dùng AI hỗ trợ diễn giải rõ từng mức Y (50%, 70%, 90%) đòi hỏi mức tối thiểu X bao nhiêu, đối chiếu chính xác số liệu R.", en: "Translate R bottleneck rows (Y = 50%, 70%, 90%) into clear executive guidance, checking every figure against R output.", zh: "辅助将 R 输出的各层级瓶颈门槛转化为清晰管理建议并逐项核对数值。" } },
      { zone: "yellow", title: { vi: "Chọn đường trần CE-FDH vs. CR-FDH theo bản chất thang đo", en: "Ceiling Line Selection (CE-FDH vs. CR-FDH) Audit", zh: "上限线选型（CE-FDH 与 CR-FDH）核查" }, detail: { vi: "Dùng CE-FDH cho biến rời rạc/ít mức độ, CR-FDH cho biến liên tục/điểm tiềm ẩn SEM, và luôn báo cáo song song cả hai.", en: "Use CE-FDH for discrete scales and CR-FDH for continuous latent scores, reporting both for transparency.", zh: "离散变量用 CE-FDH，连续潜变量得分用 CR-FDH，建议同时报告二者。" } },
      { zone: "yellow", title: { vi: "So sánh kết quả NCA với Necessary Condition của fsQCA", en: "Cross-Checking NCA vs. fsQCA Necessity", zh: "交叉比对 NCA 与 fsQCA 必要条件结果" }, detail: { vi: "Giải thích minh bạch vì sao NCA phát hiện được điều kiện cần theo mức độ (in degree) mà fsQCA (in kind) có thể bỏ qua.", en: "Explain clearly why NCA detects necessity-in-degree where fsQCA necessity-in-kind may be silent.", zh: "清晰阐释为何 NCA 能识别程度型必要瓶颈而 fsQCA 可能未检出。" } },
      { zone: "green", title: { vi: "Sinh mã R `NCA` (10,000 hoán vị) & `nca_outliers()`", en: "Reproducible R `NCA` & Outlier Scripts", zh: "可复现 R `NCA` 与离群诊断脚本" }, detail: { vi: "Tạo nhanh script chạy cả CE-FDH, CR-FDH, bảng bottleneck và xuất đồ thị scatter có đường trần.", en: "Scaffold complete `NCA` scripts with 10,000 permutations, bottleneck tables, and ceiling plots.", zh: "一键生成含万次置换、瓶颈表与上限散点图的完整 R 脚本。" } },
      { zone: "green", title: { vi: "Tạo bảng tích hợp 2x2 PLS-SEM + NCA chuẩn Richter et al. (2020)", en: "Richter et al. (2020) Integrated Table Formatting", zh: "Richter (2020) 整合决策表排版" }, detail: { vi: "Sắp xếp sạch sẽ cột Beta (PLS-SEM), p-value, Effect size d (NCA), Permutation p và Kết luận chiến lược.", en: "Format clean combined PLS-SEM + NCA decision tables ready for journal submission.", zh: "规范排版 PLS-SEM 路径系数与 NCA 效应量联合决策表。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo NCA (Dul, 2020; Richter et al., 2020)", en: "Dul (2020) & Richter (2020) Reporting Audit", zh: "Dul (2020) 报告规范清单自查" }, detail: { vi: "Rà soát đủ scope, ceiling zone, effect size d, c-accuracy, permutation reps và bottleneck table.", en: "Verify reporting of empirical scope, ceiling zone, d, c-accuracy, permutation reps, and bottlenecks.", zh: "全面自查经验范围、上限区、效应量 d、准确率与瓶颈表。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Phân tích Điều kiện Cần (NCA) này được chạy hoàn toàn trên gói R `NCA` (Dul, 2020) với 10,000 lượt kiểm định hoán vị, báo cáo song song CE-FDH/CR-FDH, kiểm định ngoại lai `nca_outliers()` và bảng Bottleneck. AI chỉ hỗ trợ tạo khung mã R và định dạng bảng tích hợp PLS-SEM + NCA.",
      en: "This Necessary Condition Analysis was executed in R (`NCA`, Dul 2020) with 10,000 permutations, dual CE-FDH/CR-FDH reporting, `nca_outliers()` auditing, and bottleneck tables. AI tools were limited to R code scaffolding and table formatting.",
      zh: "本必要条件分析完全在 R (`NCA`, Dul 2020) 中执行，采用 10,000 次置换检验，并行报告 CE-FDH/CR-FDH、离群点诊断与瓶颈表。AI 仅用于辅助编写 R 脚本与表格排版。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Xây dựng Giả thuyết Điều kiện Cần (Necessity Logic)", en: "Formulating Necessity Hypotheses", zh: "构建必要条件逻辑假设" }, goal: { vi: "Viết giả thuyết chuẩn logic 'must-have' tách biệt khỏi giả thuyết hồi quy tuyến tính", en: "Draft true necessity hypotheses distinct from linear beta claims", zh: "撰写严格区分于线性净效应的必要条件假设" }, prompt: { vi: "Cho đề tài [TOPIC], hãy viết 3 giả thuyết điều kiện cần (Necessity Hypotheses H1n–H3n) theo đúng ngôn ngữ lý thuyết của Jan Dul (2016, 2020), giải thích rõ cơ chế lý thuyết vì sao thiếu biến X sẽ tạo ra nút thắt không thể bù đắp bởi các biến khác.", en: "For [TOPIC], formulate 3 theoretical Necessity Hypotheses (H1n-H3n) in Jan Dul's (2016, 2020) logic, explaining why low X creates an uncompensable bottleneck.", zh: "请按 Jan Dul 理论规范为 [TOPIC] 撰写 3 条必要条件假设 (H1n-H3n)，阐明为何 X 不足将形成其他因素无法替代的瓶颈。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Sinh Mã R `NCA` Đầy đủ (CE-FDH, CR-FDH, 10,000 Permutations)", en: "Complete R `NCA` + Permutation Script", zh: "完整 R `NCA` 万次置换脚本" }, goal: { vi: "Tạo script chuẩn Q1 xuất đủ d, p, c-accuracy, bottleneck và outlier", en: "Generate Q1 R script outputting d, p, c-accuracy, bottlenecks, and outliers", zh: "生成输出 d、p、准确率、瓶颈表与离群诊断的完整脚本" }, prompt: { vi: "Viết script R hoàn chỉnh sử dụng gói `NCA` cho đề tài [TOPIC] với 10,000 lượt hoán vị, báo cáo đồng thời CE-FDH và CR-FDH, xuất bảng Bottleneck theo % phạm vi thực tế và chạy kiểm tra `nca_outliers()`.", en: "Write a complete R `NCA` script for [TOPIC] with 10,000 permutations, both CE-FDH and CR-FDH, percentage-range bottleneck tables, and `nca_outliers()` checks.", zh: "请为 [TOPIC] 编写完整 R `NCA` 脚本，含 10,000 次置换、CE-FDH 与 CR-FDH、百分比瓶颈表及 `nca_outliers()` 诊断。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Tích hợp Điểm Biến Tiềm ẩn PLS-SEM -> NCA (Richter 2020)", en: "PLS-SEM + NCA Integration Workflow", zh: "PLS-SEM + NCA 联合分析流程" }, goal: { vi: "Kết nối mượt mà kết quả `seminr`/SmartPLS 4 sang phân tích nút thắt NCA", en: "Pipe PLS-SEM latent scores cleanly into NCA analysis", zh: "将 PLS-SEM 潜变量得分规范对接至 NCA 瓶颈分析" }, prompt: { vi: "Hướng dẫn quy trình tích hợp PLS-SEM + NCA chuẩn Richter et al. (2020) cho đề tài [TOPIC], kèm bảng mẫu 2x2 diễn giải 4 trường hợp kết hợp giữa ý nghĩa của Path Coefficient (beta) và Necessity Effect Size (d).", en: "Outline the Richter et al. (2020) PLS-SEM + NCA workflow for [TOPIC] with a 2x2 interpretation table covering all 4 combinations of path beta and necessity d significance.", zh: "请按 Richter 等 (2020) 规范为 [TOPIC] 规划 PLS-SEM + NCA 联合流程，并附路径系数与必要效应量四象限解读表。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Kiểm toán Outlier Vùng Trần & Độ nhạy Phạm vi (Scope)", en: "Ceiling Outlier & Scope Sensitivity Audit", zh: "上限区离群点与经验范围敏感性审计" }, goal: { vi: "Đảm bảo kết quả NCA không phụ thuộc vào 1–2 quan sát cực đoan", en: "Verify ceiling stability against upper-left anomalies and scope bounds", zh: "验证上限线对左上角异常点与边界范围的稳健性" }, prompt: { vi: "Viết quy trình kiểm tra độ bền của kết quả NCA cho đề tài [TOPIC]: cách xử lý minh bạch nếu `nca_outliers()` phát hiện 1–2 quan sát làm thay đổi d > 30%, và so sánh Empirical Scope vs. Theoretical Scope.", en: "Design an NCA robustness protocol for [TOPIC]: transparent handling if `nca_outliers()` flags points shifting d > 30%, plus Empirical vs. Theoretical Scope comparison.", zh: "请为 [TOPIC] 设计 NCA 稳健性方案：说明若 `nca_outliers()` 检出导致 d 变动超 30% 的离群点应如何透明报告，并对比经验范围与理论范围。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Chuyển hóa Bảng Bottleneck thành Khuyến nghị Quản trị", en: "Managerial Bottleneck Translation", zh: "瓶颈表向管理实践门槛转化" }, goal: { vi: "Diễn giải cụ thể ngưỡng đầu tư tối thiểu cho từng mức mục tiêu Y", en: "Convert bottleneck thresholds into concrete executive milestones", zh: "将瓶颈阈值转化为分阶段管理投入门槛" }, prompt: { vi: "Hướng dẫn cách trình bày và diễn giải Bảng Bottleneck cho đề tài [TOPIC] theo 3 mức mục tiêu Y (50% Trung bình, 80% Cao, 95% Dẫn đầu) để nhà quản trị biết chính xác nguồn lực nào cần ưu tiên gỡ nút thắt trước.", en: "Show how to interpret the Bottleneck Table for [TOPIC] at Y = 50%, 80%, and 95% so managers know which minimum resource threshold to unlock first.", zh: "请示范如何按 Y=50%、80%、95% 三个目标层级解读 [TOPIC] 瓶颈表，指导管理者按序破除核心瓶颈。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn ORM / JBR / MISQ", en: "Reviewer-2 NCA Rigor Audit", zh: "ORM / JBR 审稿人 2 号 NCA 质询" }, goal: { vi: "Phòng thủ trước 5 câu hỏi hóc búa về outlier, sai số đo lường và nhân quả", en: "Pre-empt the top 5 Q1 NCA reviewer critiques", zh: "提前应对 NCA 5 大高频审稿质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Organizational Research Methods (ORM) thẩm định bài NCA về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (measurement error at ceiling, upper-left outliers, CE vs. CR choice, causal claim limits, theoretical vs. empirical scope) và cách phản hồi.", en: "Act as an ORM Reviewer 2 auditing an NCA manuscript on [TOPIC]. Raise 5 sharp critiques (measurement error near ceiling, outliers, CE vs. CR choice, causal limits, scope definition) and concrete fixes.", zh: "请扮演 ORM 2 号审稿人评审 [TOPIC] NCA 稿件，针对上限区测量误差、离群点、CE/CR 选择、因果边界与范围界定提出 5 大质疑及回应策略。" } },
    ],
  },
};
