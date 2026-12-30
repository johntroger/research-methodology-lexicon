import type { AiResearchArticle } from "./ai-articles-types.ts";

/**
 * Categories 01, 02, 03 (6 Pillar Monographs):
 * - 01: Policy, Ethics & AI Disclosure (2 articles)
 * - 02: Systematic Review (SLR), RAG & Citation Auditing (2 articles)
 * - 03: Reproducible Scientific Prompting & Context Control (2 articles)
 */
export const AI_ARTICLES_PART_1: AiResearchArticle[] = [
  /* ----------------------------------------------------------------------- */
  /* ART 01 — Category 01: Policy & AI Ethics                                */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-01",
    slug: "chinh-sach-ai-elsevier-nature-springer-apa-cope",
    category: "ai-governance",
    paradigm: "publishing",
    level: "q1-scholar",
    readingTimeMin: 11,
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-30",
    title: {
      vi: "Đối chiếu Chính sách AI của 6 Nhà xuất bản Lớn (Nature, Elsevier, Springer, Wiley, APA, IEEE) & Chuẩn COPE/ICMJE",
      en: "Comparing AI Policies Across Six Major Publishers (Nature, Elsevier, Springer, Wiley, APA, IEEE) Under COPE & ICMJE",
      zh: "六大国际出版商（Nature、Elsevier、Springer、Wiley、APA、IEEE）AI 政策与 COPE/ICMJE 规范全景对照",
    },
    abstractSummary: {
      vi: "Tổng hợp và đối chiếu quy định sử dụng AI tạo sinh (Generative AI) mới nhất của 6 nhà xuất bản khoa học hàng đầu theo khung COPE & ICMJE, kèm bảng ma trận khai báo AI Disclosure giúp bản thảo tránh bị Desk-Reject hoặc rút bài.",
      en: "A structured cross-publisher audit of Generative AI rules across Nature, Elsevier, Springer, Wiley, APA, and IEEE aligned with COPE and ICMJE, with actionable AI Disclosure templates.",
      zh: "系统对照 Nature、Elsevier、Springer、Wiley、APA 与 IEEE 基于 COPE/ICMJE 框架的最新生成式 AI 政策，提供可落地的 AI 披露声明模板，规避初审拒稿与撤稿风险。",
    },
    directAnswer: {
      vi: "Cả 6 nhà xuất bản khoa học lớn (Nature, Elsevier, Springer, Wiley, APA, IEEE) và COPE/ICMJE đều thống nhất 3 nguyên tắc vàng: (1) Cấm tuyệt đối ghi AI làm đồng tác giả; (2) Cho phép dùng LLM hỗ trợ biên tập ngôn ngữ, lập trình hoặc sàng lọc có kiểm chứng của con người; (3) Bắt buộc khai báo minh bạch tên công cụ, phiên bản và phạm vi sử dụng trong mục AI Disclosure hoặc Methods.",
      en: "All six major scholarly publishers (Nature, Elsevier, Springer, Wiley, APA, IEEE) alongside COPE and ICMJE enforce three core rules: (1) AI tools can never be listed as authors; (2) supervised use for language editing, coding, or screening is permitted with full human accountability; and (3) authors must disclose the model name, version, and exact scope in the Methods or AI Disclosure section.",
      zh: "六大国际出版商（Nature、Elsevier、Springer、Wiley、APA、IEEE）及 COPE/ICMJE 共同确立三条铁律：（1）严禁将 AI 列为共同作者；（2）允许在人类全程把关下将 LLM 用于语言润色、代码辅助或文献初筛；（3）必须在方法部分或专门的 AI 披露声明中透明标注工具名称、版本及具体用途。",
    },
    executiveTakeaways: [
      {
        vi: "Theo COPE (2023) & ICMJE (2024), AI không có tư cách pháp lý để chịu trách nhiệm về tính chính trực dữ liệu nên không bao giờ thỏa mãn tiêu chí tác giả (CRediT).",
        en: "Per COPE (2023) and ICMJE (2024), AI lacks legal accountability for data integrity and therefore fails every authorship criterion under CRediT.",
        zh: "根据 COPE（2023）与 ICMJE（2024），AI 无法承担数据诚信的法律责任，永远不满足 CRediT 署名资格。",
      },
      {
        vi: "Nature cấm hình ảnh và video do AI tạo sinh trong bài báo nghiên cứu (trừ khi AI là đối tượng nghiên cứu); Elsevier cho phép biên tập ngôn ngữ nhưng cấm tải bản thảo bình duyệt lên LLM công cộng.",
        en: "Nature prohibits AI-generated figures/images in research papers (unless AI is the object of study); Elsevier permits readability editing but bans uploading peer-review manuscripts to public LLMs.",
        zh: "Nature 原则上禁止论文中使用 AI 生成图像（除非 AI 本身是研究对象）；Elsevier 允许语言润色，但严禁审稿人将待审稿件上传至公共 LLM。",
      },
      {
        vi: "Một tuyên bố AI Disclosure đạt chuẩn Q1 chỉ cần 3–5 câu nhưng phải đủ 4 trường: Công cụ + Phiên bản, Mục đích cụ thể, Quy trình con người kiểm chứng (HITL), và Cam kết chịu trách nhiệm hoàn toàn.",
        en: "A compliant Q1 AI Disclosure statement takes 3–5 sentences covering four fields: Tool & Version, Specific Task, Human-in-the-Loop Verification, and Full Author Accountability.",
        zh: "一份合格的 Q1 级 AI 披露声明只需 3–5 句话，但须涵盖四要素：工具与版本、具体任务、人工核验流程（HITL）及作者全责承诺。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Đối chiếu Chính sách AI Tạo sinh giữa 6 Nhà xuất bản Khoa học Hàng đầu",
        en: "Table 1. Generative AI Policy Matrix Across Six Major Academic Publishers",
        zh: "表 1. 六大国际学术出版商生成式 AI 政策核心对照表",
      },
      headers: [
        { vi: "Nhà xuất bản / Tổ chức", en: "Publisher / Body", zh: "出版商 / 机构" },
        { vi: "Đồng tác giả AI", en: "AI Authorship", zh: "AI 署名" },
        { vi: "Vị trí Khai báo bắt buộc", en: "Mandatory Disclosure Placement", zh: "强制披露位置" },
        { vi: "Quy định Hình ảnh AI", en: "AI-Generated Figures", zh: "AI 生成图像规定" },
      ],
      rows: [
        [
          { vi: "Elsevier", en: "Elsevier", zh: "Elsevier（爱思唯尔）" },
          { vi: "Cấm tuyệt đối", en: "Strictly prohibited", zh: "严格禁止" },
          { vi: "Mục riêng trước Tài liệu tham khảo", en: "Dedicated statement before References", zh: "参考文献前的独立声明栏" },
          { vi: "Cấm trừ khi thuộc quy trình thiết kế nghiên cứu", en: "Banned unless part of research design", zh: "除非属于研究设计本身，否则禁止" },
        ],
        [
          { vi: "Springer Nature / Nature", en: "Springer Nature / Nature", zh: "Springer Nature / Nature（施普林格·自然）" },
          { vi: "Cấm tuyệt đối", en: "Strictly prohibited", zh: "严格禁止" },
          { vi: "Mục Methods (phân tích) / Acknowledgements (biên tập)", en: "Methods (research use) / Acknowledgements (editing)", zh: "方法部分（研究使用）/ 致谢（润色）" },
          { vi: "Nature cấm hình ảnh tạo sinh trong bài nghiên cứu", en: "Nature bans generative AI images in papers", zh: "Nature 禁止论文使用生成式 AI 图像" },
        ],
        [
          { vi: "APA (7th Edition)", en: "APA (7th Edition)", zh: "APA（第 7 版）" },
          { vi: "Cấm tuyệt đối", en: "Strictly prohibited", zh: "严格禁止" },
          { vi: "Mục Method + Trích dẫn phần mềm & Phụ lục Prompt", en: "Method section + Software citation & Prompt Appendix", zh: "方法部分 + 软件引用与提示词附录" },
          { vi: "Khai báo công cụ & kiểm chứng bản quyền", en: "Disclose tool & verify licensing", zh: "须披露工具并核验版权" },
        ],
        [
          { vi: "Wiley & Taylor & Francis", en: "Wiley & Taylor & Francis", zh: "Wiley 与 Taylor & Francis" },
          { vi: "Cấm tuyệt đối", en: "Strictly prohibited", zh: "严格禁止" },
          { vi: "Mục Methods hoặc Acknowledgements", en: "Methods or Acknowledgements section", zh: "方法或致谢部分" },
          { vi: "Yêu cầu khai báo rõ & không thay đổi dữ liệu gốc", en: "Must disclose & never alter raw data", zh: "必须明示且不得篡改原始数据" },
        ],
        [
          { vi: "IEEE", en: "IEEE", zh: "IEEE（电气电子工程师学会）" },
          { vi: "Cấm tuyệt đối", en: "Strictly prohibited", zh: "严格禁止" },
          { vi: "Acknowledgements + Ghi rõ phần văn bản có AI hỗ trợ", en: "Acknowledgements + Specify AI-assisted sections", zh: "致谢部分 + 注明 AI 辅助章节" },
          { vi: "Chỉ cho phép nếu ghi chú rõ nguồn tạo sinh", en: "Allowed only with explicit generation notice", zh: "仅在明确标注生成来源时允许" },
        ],
      ],
    },
    sections: [
      {
        id: "why-ai-cannot-be-author",
        heading: {
          vi: "1. Vì sao COPE và ICMJE cấm tuyệt đối ghi AI làm đồng tác giả?",
          en: "1. Why Do COPE and ICMJE Strictly Prohibit AI Authorship?",
          zh: "1. 为何 COPE 与 ICMJE 严禁将 AI 列为共同作者？",
        },
        leadAnswer: {
          vi: "Tư cách tác giả khoa học gắn liền với trách nhiệm giải trình (accountability) và năng lực ký cam kết đạo đức. Vì mô hình ngôn ngữ lớn (LLM) không thể chịu trách nhiệm pháp lý nếu dữ liệu sai lệch hoặc vi phạm bản quyền, COPE (2023) và ICMJE (2024) khẳng định mọi trách nhiệm về tính chính xác đều thuộc về tác giả con người.",
          en: "Scientific authorship requires legal accountability and the capacity to approve final manuscripts and conflict-of-interest forms. Because LLMs cannot assume responsibility for errors or ethical breaches, COPE (2023) and ICMJE (2024) mandate that human authors retain 100% accountability.",
          zh: "学术署名权与问责制不可分割，作者必须能够签署伦理与利益冲突声明。由于大语言模型无法对数据错误或学术不端承担法律责任，COPE（2023）和 ICMJE（2024）明确规定人类作者须对全文负 100% 责任。",
        },
        paragraphs: [
          {
            vi: "Theo khung phân vai CRediT (Contributor Roles Taxonomy), mỗi tác giả phải đóng góp thực chất vào thiết kế, phân tích hoặc viết bản thảo và có quyền phê duyệt bản cuối cùng. Các công cụ AI như ChatGPT, Claude hay Gemini chỉ đóng vai trò tương tự phần mềm thống kê (R, Stata, NVivo) — được ghi nhận ở phần Phương pháp hoặc Khai báo AI chứ không phải trong danh sách tác giả.",
            en: "Under the CRediT taxonomy, authorship demands substantive intellectual contribution plus final approval authority. Generative AI tools such as ChatGPT, Claude, and Gemini function strictly as research instruments—analogous to R, Stata, or NVivo—and belong in the Methods or Disclosure statement.",
            zh: "依据 CRediT 贡献者角色分类标准，署名作者须具备实质性智力贡献及终稿审批权。ChatGPT、Claude、Gemini 等生成式 AI 属于研究工具（类似于 R、Stata 或 NVivo），应在方法或披露声明中说明，而非列入作者栏。",
          },
        ],
        calloutRule: {
          vi: "Quy tắc Vàng COPE: Không bao giờ ẩn giấu việc sử dụng AI trong quy trình nghiên cứu; sự minh bạch bảo vệ tác giả trước nghi ngờ đạo văn công nghệ, còn việc che giấu là cơ sở trực tiếp dẫn đến rút bài (Retraction).",
          en: "COPE Golden Rule: Transparent AI disclosure protects authors during editorial screening, whereas undisclosed AI generation of analysis or text is grounds for immediate desk rejection or retraction.",
          zh: "COPE 黄金准则：透明披露 AI 使用能够保护作者顺利通过编辑核查，而隐瞒 AI 生成分析或正文则是直接拒稿乃至撤稿的核心依据。",
        },
      },
      {
        id: "how-to-write-disclosure",
        heading: {
          vi: "2. Cách viết Tuyên bố Khai báo AI (AI Disclosure Statement) đạt chuẩn 100%",
          en: "2. How to Write an Audit-Proof AI Disclosure Statement",
          zh: "2. 如何撰写 100% 合规的 AI 使用披露声明？",
        },
        leadAnswer: {
          vi: "Một tuyên bố AI Disclosure chuẩn Q1 cần nêu rõ 4 yếu tố: (1) tên công cụ và phiên bản cụ thể kèm tháng/năm sử dụng, (2) tác vụ giới hạn (vd: chỉ kiểm tra ngữ pháp hoặc gợi ý mã R), (3) quy trình tác giả con người kiểm tra lại toàn bộ đầu ra, và (4) tuyên bố không dùng AI để bịa dữ liệu hay trích dẫn.",
          en: "An audit-proof AI Disclosure statement specifies four elements: (1) exact tool name, version, and access date; (2) bounded task scope; (3) human-in-the-loop verification protocol; and (4) explicit confirmation that no data, findings, or citations were fabricated.",
          zh: "一份无懈可击的 AI 披露声明需包含四项要素：（1）具体工具名称、版本号与使用日期；（2）明确限定的辅助范围；（3）人类作者逐项核验流程（HITL）；（4）明确声明未使用 AI 伪造数据、结果或参考文献。",
        },
        paragraphs: [
          {
            vi: "Tránh viết những câu chung chung kiểu 'Chúng tôi có dùng ChatGPT để hỗ trợ viết bài'. Tổng biên tập sẽ lập tức nghi ngờ bạn giao toàn bộ phần Kết quả hoặc Thảo luận cho AI. Hãy tách bạch rõ phần nào do con người tư duy và phần nào AI chỉ hỗ trợ rà soát ngôn ngữ hoặc định dạng bảng.",
            en: "Avoid vague statements like 'ChatGPT was used to assist writing.' Editors immediately suspect outsourced reasoning or hallucinated literature. Explicitly distinguish human intellectual synthesis from bounded AI copy-editing or syntax debugging.",
            zh: "切忌笼统地写“本文使用 ChatGPT 辅助写作”，这会让主编怀疑作者外包了核心论证。必须清晰区分人类的独立思考与 AI 仅承担的语言校对或代码排错边界。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Mẫu Tuyên bố Khai báo AI chuẩn Elsevier / APA 7th (Chỉnh sửa điền thông tin)",
        en: "Ready-to-Use Q1 AI Disclosure Template (Elsevier / APA 7th Compliant)",
        zh: "符合 Elsevier / APA 7th 规范的 AI 披露声明标准模板",
      },
      modelParams: "Applies to: GPT-4o / Claude 3.5 / Gemini 2.5 | Placement: Before References or Methods",
      promptText: {
        vi: "Declaration of Generative AI and AI-Assisted Technologies: During the preparation of this manuscript, the authors used [Model Name, Version, Access Month/Year] solely to improve English readability and verify R/Stata syntax. All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors. After using this tool, the authors reviewed and edited the content as needed and take full responsibility for the publication.",
        en: "Declaration of Generative AI and AI-Assisted Technologies: During the preparation of this manuscript, the authors used [Model Name, Version, Access Month/Year] solely to improve readability and verify R/Stata syntax. All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors. After using this tool, the authors reviewed and edited the content as needed and take full responsibility for the publication.",
        zh: "（英文投稿标准披露模板）Declaration of Generative AI and AI-Assisted Technologies: During the preparation of this manuscript, the authors used [Model Name, Version, Access Month/Year] solely to improve English readability and verify R/Stata syntax. All theoretical framing, data collection, statistical estimation, and citation verification were conducted independently by the authors. After using this tool, the authors reviewed and edited the content as needed and take full responsibility for the publication.",
      },
      hitlCheck: {
        vi: "Kiểm tra lại Guide for Authors của đúng tạp chí mục tiêu trước khi nộp: một số tạp chí yêu cầu khai báo riêng trong hệ thống Editorial Manager ngoài phần văn bản.",
        en: "Always double-check your target journal's Guide for Authors: some Editorial Manager portals require a separate checkbox declaration in addition to the manuscript text.",
        zh: "投稿前务必核对目标期刊的《作者指南》：部分投稿系统（如 Editorial Manager）除正文声明外，还要求在表单中单独勾选确认。",
      },
    },
    checklist: [
      {
        vi: "Không có bất kỳ công cụ AI nào xuất hiện trong danh sách tác giả hoặc mục đóng góp CRediT.",
        en: "No AI tool appears in the author byline or CRediT contributor list.",
        zh: "作者署名栏与 CRediT 贡献清单中未出现任何 AI 工具。",
      },
      {
        vi: "Ghi rõ tên model, phiên bản, tháng/năm sử dụng và phạm vi tác vụ cụ thể.",
        en: "Exact model name, version, date, and bounded task scope are explicitly disclosed.",
        zh: "明确标注模型名称、版本号、使用日期及限定任务范围。",
      },
      {
        vi: "Toàn bộ hình ảnh/biểu đồ trong bài là ảnh thực nghiệm hoặc vẽ từ dữ liệu gốc bằng R/Python (không dùng ảnh AI tạo sinh nếu nộp Nature/Science).",
        en: "All figures are empirical plots generated from raw data (zero AI-generated images for Nature/Science).",
        zh: "所有图表均由原始数据通过 R/Python 绘制，不含违规 AI 生成图像。",
      },
      {
        vi: "100% tài liệu tham khảo và số liệu thống kê đã được tác giả tự kiểm chứng độc lập với nguồn gốc.",
        en: "100% of references and statistical outputs have been independently verified against primary sources.",
        zh: "100% 的参考文献与统计结果均已由人类作者对照原始出处独立核验。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Chỉ dùng AI sửa lỗi ngữ pháp tiếng Anh (Grammarly / ChatGPT) có cần khai báo không?",
          en: "Do I need to disclose using AI solely for English grammar and spell-checking?",
          zh: "仅使用 AI（如 Grammarly / ChatGPT）检查英语语法需要披露吗？",
        },
        a: {
          vi: "Kiểm tra chính tả cơ bản thường được miễn, nhưng nếu dùng LLM viết lại câu (paraphrasing) hoặc chỉnh văn phong học thuật, hầu hết NXB lớn (Elsevier, Wiley, APA) khuyến nghị khai báo ngắn gọn 2 câu để đảm bảo minh bạch tuyệt đối.",
          en: "Basic spell-checking is typically exempt, but if an LLM rewrites sentences or polishes academic style, Elsevier, Wiley, and APA recommend a brief 2-sentence disclosure for full transparency.",
          zh: "基础拼写检查通常豁免，但若使用 LLM 进行句式改写或学术润色，Elsevier、Wiley 与 APA 均建议附加 2 句简短披露声明以防审稿争议。",
        },
      },
      {
        q: {
          vi: "Khai báo có dùng AI có làm tăng nguy cơ bị Tổng biên tập từ chối (Desk-Reject) không?",
          en: "Does disclosing responsible AI use increase the risk of desk rejection?",
          zh: "如实披露合规使用 AI 会增加主编初审拒稿（Desk-Reject）的风险吗？",
        },
        a: {
          vi: "Không. Các tạp chí Q1 đánh giá cao sự minh bạch khi AI chỉ dùng đúng phạm vi hợp lệ (biên tập, kiểm thử mã). Ngược lại, việc không khai báo nhưng để sót câu mẫu 'As an AI language model' hoặc trích dẫn bịa mới là nguyên nhân hàng đầu dẫn tới Desk-Reject ngay lập tức.",
          en: "No. Q1 editors reward transparent disclosure of legitimate AI assistance. By contrast, undisclosed use coupled with hallucinated citations or unedited LLM artifacts triggers immediate desk rejection.",
          zh: "不会。Q1 主编高度认可合规范围内的透明披露；相反，隐瞒使用却留下虚假引文或 AI 模板痕迹才是立刻触发初审拒稿的头号原因。",
        },
      },
      {
        q: {
          vi: "Có cần nộp kèm toàn bộ lịch sử hội thoại Prompt vào Phụ lục không?",
          en: "Must authors submit full prompt transcripts in an Appendix?",
          zh: "必须将完整的提示词对话记录放进论文附录吗？",
        },
        a: {
          vi: "Nếu AI chỉ dùng biên tập ngôn ngữ thì không cần. Nếu AI tham gia quy trình nghiên cứu (sàng lọc SLR, mã hóa định tính, tạo kích thích thí nghiệm), chuẩn APA 7th và Open Science khuyến nghị đính kèm Prompt chính xác vào Phụ lục hoặc kho OSF để đảm bảo tái lập.",
          en: "Not required for light copy-editing. However, when AI participates in the methodology (SLR screening, qualitative coding, stimulus generation), APA 7th and Open Science standards recommend archiving exact prompts in an Appendix or OSF repository.",
          zh: "仅做语言润色无需附对话记录；但若 AI 参与研究方法流程（如文献筛选、质性编码或实验材料生成），APA 7th 与开放科学标准建议将精确提示词存入附录或 OSF 仓库以供复现。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "COPE Council. (2023). COPE position statement: Authorship and AI tools. Committee on Publication Ethics.",
        url: "https://publicationethics.org/cope-position-statements/ai-author",
      },
      {
        apa: "International Committee of Medical Journal Editors (ICMJE). (2024). Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals.",
        url: "https://www.icmje.org/recommendations/",
      },
      {
        apa: "Elsevier. (2024). The use of generative AI and AI-assisted technologies in writing for Elsevier.",
        url: "https://www.elsevier.com/about/policies-and-standards/the-use-of-generative-ai-and-ai-assisted-technologies-in-writing-for-elsevier",
      },
    ],
    dictionarySlugs: [
      "ai-disclosure-statement",
      "ai-governance-research",
      "authorship-contributorship-matrix-credit",
      "cope-flowcharts-committee-on-publication-ethics",
    ],
    actionLabHref: "/ai-nghien-cuu/khai-bao",
    actionLabLabel: {
      vi: "Tạo Mẫu Khai báo AI Tự động tại Lab Khai báo",
      en: "Generate Custom AI Disclosure in Disclosure Lab",
      zh: "前往 AI 披露声明生成器定制合规文本",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 02 — Category 01: Policy & AI Ethics                                */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-02",
    slug: "khung-quan-tri-uy-quyen-ai-va-bao-mat-du-lieu-irb",
    category: "ai-governance",
    paradigm: "publishing",
    level: "phd",
    readingTimeMin: 10,
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-30",
    title: {
      vi: "Khung Quản trị Ủy quyền AI (AI Delegation Plan) & Bảo mật Dữ liệu Người tham gia (IRB) trong Dự án Nghiên cứu",
      en: "AI Delegation Plans & IRB Human-Subjects Data Privacy in Academic Research Projects",
      zh: "科研项目中的 AI 委派治理框架（Delegation Plan）与受试者隐私（IRB）合规指南",
    },
    abstractSummary: {
      vi: "Hướng dẫn thiết lập Kế hoạch Ủy quyền AI 3 Vùng (Xanh – Vàng – Đỏ) cho nhóm nghiên cứu, bảo vệ dữ liệu phỏng vấn/y sinh theo chuẩn IRB & GDPR, và nguyên tắc cấm tải bản thảo bình duyệt kín lên LLM công cộng.",
      en: "A practical governance blueprint for research labs: 3-zone AI Delegation Plans, IRB/GDPR anonymization before LLM processing, and strict zero-retention rules for confidential peer review.",
      zh: "为课题组提供三区（绿/黄/红）AI 委派治理蓝图，详解数据脱敏与 IRB/GDPR 合规流程，以及匿名审稿稿件严禁上传公共大模型的保密红线。",
    },
    directAnswer: {
      vi: "Trước khi dùng AI trong một đề tài hoặc luận án, nhóm nghiên cứu cần lập Kế hoạch Ủy quyền AI (AI Delegation Plan) phân ranh rõ 3 vùng: Vùng Xanh (tự do hỗ trợ kỹ thuật), Vùng Vàng (bắt buộc kiểm toán HITL & khai báo) và Vùng Đỏ (cấm tuyệt đối). Đặc biệt, dữ liệu định danh người tham gia (IRB) và bản thảo đang bình duyệt kín tuyệt đối không được tải lên LLM công cộng không có thỏa thuận Zero-Data-Retention.",
      en: "Every research team should adopt a 3-zone AI Delegation Plan (Green: technical support, Amber: audited HITL + disclosure, Red: strictly prohibited) before data collection. Identifiable human-subjects (IRB) transcripts and confidential peer-review manuscripts must never be uploaded to public LLMs lacking Zero-Data-Retention agreements.",
      zh: "课题组应在数据采集前建立绿/黄/红三区 AI 委派治理计划：绿区为合规技术辅助，黄区须经人工核验与披露，红区绝对禁止。凡涉及 IRB 受试者可识别隐私或匿名评审稿件，严禁上传至未签署零数据留存（Zero-Data-Retention）协议的公共大模型。",
    },
    executiveTakeaways: [
      {
        vi: "Phân tách rạch ròi 3 cấp độ ủy quyền giúp nghiên cứu sinh tránh rơi vào vùng xám đạo đức khi làm luận án tiến sĩ hoặc đề tài cấp nhà nước.",
        en: "Explicit 3-tier delegation eliminates ethical gray zones for PhD candidates and multi-author grant teams.",
        zh: "明确三级委派边界能够有效消除博士生与跨机构课题组在 AI 使用中的伦理灰色地带。",
      },
      {
        vi: "Nếu cần phân tích dữ liệu nhạy cảm bằng LLM, bắt buộc khử định danh (de-identification) triệt để hoặc chạy mô hình mã nguồn mở cục bộ (Local LLM) không kết nối Internet.",
        en: "Sensitive qualitative transcripts require full de-identification or offline open-weights local LLMs before any automated processing.",
        zh: "处理敏感访谈文本前必须彻底去标识化，或在断网环境下部署本地开源大语言模型。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Ma trận Phân ranh 3 Vùng Quản trị AI (Traffic-Light Governance) trong Nghiên cứu",
        en: "Table 1. Traffic-Light AI Governance Matrix for Scientific Research",
        zh: "表 1. 科学研究 AI 委派三区治理矩阵",
      },
      headers: [
        { vi: "Vùng Quản trị", en: "Governance Zone", zh: "治理分区" },
        { vi: "Tác vụ điển hình", en: "Typical Tasks", zh: "典型任务" },
        { vi: "Yêu cầu Kiểm toán & Khai báo", en: "Audit & Disclosure Requirement", zh: "审计与披露要求" },
      ],
      rows: [
        [
          { vi: "Vùng Xanh (Hợp lệ)", en: "Green Zone (Permitted)", zh: "绿区（合规允许）" },
          { vi: "Sửa ngữ pháp, gợi ý từ khóa Boolean, giải thích lỗi code R/Python", en: "Grammar checks, Boolean keyword brainstorming, debugging R/Python syntax", zh: "语法润色、布尔检索词拓展、R/Python 代码排错" },
          { vi: "Tác giả rà soát lại; khai báo ngắn nếu biên tập lại câu", en: "Author review; brief disclosure if prose is rewritten", zh: "作者复核；若改写句段建议简短披露" },
        ],
        [
          { vi: "Vùng Vàng (Kiểm toán HITL)", en: "Amber Zone (Audited HITL)", zh: "黄区（须人工审计与披露）" },
          { vi: "Sàng lọc SLR, mã hóa định tính, dịch thang đo, tạo kịch bản pilot", en: "SLR screening, qualitative coding, scale translation, pilot stimuli", zh: "系统综述初筛、质性编码、量表翻译、预实验材料" },
          { vi: "Bắt buộc báo cáo κ/α/Recall + lưu Prompt vào OSF + AI Disclosure", en: "Must report kappa/alpha/Recall + archive prompts on OSF + AI Disclosure", zh: "必须报告 κ/α/召回率 + OSF 归档提示词 + 正式披露" },
        ],
        [
          { vi: "Vùng Đỏ (Cấm tuyệt đối)", en: "Red Zone (Prohibited)", zh: "红区（绝对禁止）" },
          { vi: "Ghi AI làm đồng tác giả, bịa số liệu/trích dẫn, tải file IRB/bài bình duyệt lên LLM mở", en: "AI authorship, fabricated data/citations, uploading IRB/peer-review files to public LLMs", zh: "AI 署名、伪造数据或引文、上传 IRB 隐私或匿名审稿稿件" },
          { vi: "Vi phạm đạo đức COPE / nguy cơ rút bài & kỷ luật học thuật", en: "COPE ethics breach / grounds for retraction & disciplinary action", zh: "违反 COPE 出版伦理 / 面临撤稿与学术处分" },
        ],
      ],
    },
    sections: [
      {
        id: "irb-data-sanitization",
        heading: {
          vi: "1. Quy tắc 4 bước Bảo vệ Dữ liệu Người tham gia (IRB) trước khi dùng AI",
          en: "1. Four-Step IRB Data Sanitization Protocol Before Using Any AI Tool",
          zh: "1. 使用 AI 前保护受试者隐私（IRB）的四步脱敏规程",
        },
        leadAnswer: {
          vi: "Dữ liệu phỏng vấn sâu, khảo sát nhân sự hoặc hồ sơ y tế chứa thông tin định danh trực tiếp và gián tiếp (quasi-identifiers). Nếu tải thẳng lên LLM thương mại mặc định lưu lịch sử huấn luyện, nhóm nghiên cứu vi phạm nghiêm trọng cam kết bảo mật IRB (Informed Consent).",
          en: "Interview transcripts and organizational surveys contain direct and quasi-identifiers. Uploading raw files to consumer LLMs with training-data retention violates IRB informed-consent confidentiality pledges.",
          zh: "深度访谈记录与组织调查数据包含直接及准标识符。若直接上传至默认留存训练数据的消费级大模型，将严重违反 IRB 知情同意书的保密承诺。",
        },
        paragraphs: [
          {
            vi: "Quy trình chuẩn gồm 4 bước: (1) Xóa toàn bộ tên riêng, tổ chức, chức danh đặc thù, địa danh nhỏ và thay bằng mã giả danh (`[P01]`, `[ORG_A]`); (2) Tắt chế độ huấn luyện mô hình hoặc sử dụng API doanh nghiệp có hợp đồng Zero-Data-Retention (ZDR); (3) Ghi rõ việc sử dụng phần mềm xử lý văn bản tự động trong phiếu đồng thuận IRB; (4) Với dữ liệu tuyệt mật, triển khai Local LLM hoàn toàn ngoại tuyến.",
            en: "Follow four mandatory steps: (1) strip all names, rare job titles, and micro-locations using pseudonym tokens (`[P01]`, `[ORG_A]`); (2) disable model training or use Enterprise Zero-Data-Retention APIs; (3) disclose automated text processing in the IRB consent form; and (4) deploy offline local LLMs for high-sensitivity datasets.",
            zh: "严格执行四步规程：（1）剔除姓名、具体单位、稀有职务与小地名，统一替换为匿名编码（如 `[P01]`、`[ORG_A]`）；（2）关闭模型训练或使用具备零数据留存（ZDR）协议的企业级 API；（3）在 IRB 知情同意书中如实告知自动化文本处理；（4）高敏数据须采用完全离线的本地大模型。",
          },
        ],
        calloutRule: {
          vi: "Lệnh cấm tuyệt đối cho Phản biện viên (NIH / Nature / Elsevier): Không bao giờ tải bản thảo đang bình duyệt kín lên ChatGPT hay bất kỳ công cụ AI đám mây nào — hành vi này vi phạm quyền bảo mật bản quyền tác giả trước công bố.",
          en: "Strict Peer-Reviewer Ban (NIH / Nature / Elsevier): Never upload confidential manuscripts under peer review to ChatGPT or public cloud AI services—doing so breaches pre-publication confidentiality.",
          zh: "审稿人红线禁令（NIH / Nature / Elsevier）：严禁将匿名评审中的未发表稿件上传至 ChatGPT 或任何公有云 AI 服务，此举直接侵犯发表前保密义务。",
        },
      },
    ],
    samplePrompt: {
      title: {
        vi: "Mẫu Cam kết Quản trị AI trong Đề cương Nghiên cứu / Hồ sơ IRB",
        en: "AI Governance & Privacy Clause for Research Proposals & IRB Protocols",
        zh: "开题报告与 IRB 伦理审查书中的 AI 治理与隐私条款模板",
      },
      modelParams: "Scope: Dissertation Prospectus / Grant Proposal / IRB Protocol",
      promptText: {
        vi: "AI Governance & Data Privacy Protocol: All human-subjects transcripts will be fully de-identified (direct and indirect identifiers replaced with alphanumeric codes) prior to any computer-assisted analysis. No raw identifiable data will be transmitted to public AI services that retain inputs for model training. Any AI-assisted coding or screening will operate under a documented Human-in-the-Loop (HITL) audit with independent inter-coder reliability verification.",
        en: "AI Governance & Data Privacy Protocol: All human-subjects transcripts will be fully de-identified (direct and indirect identifiers replaced with alphanumeric codes) prior to any computer-assisted analysis. No raw identifiable data will be transmitted to public AI services that retain inputs for model training. Any AI-assisted coding or screening will operate under a documented Human-in-the-Loop (HITL) audit with independent inter-coder reliability verification.",
        zh: "（英文开题/IRB 隐私合规标准条款）AI Governance & Data Privacy Protocol: All human-subjects transcripts will be fully de-identified (direct and indirect identifiers replaced with alphanumeric codes) prior to any computer-assisted analysis. No raw identifiable data will be transmitted to public AI services that retain inputs for model training. Any AI-assisted coding or screening will operate under a documented Human-in-the-Loop (HITL) audit with independent inter-coder reliability verification.",
      },
      hitlCheck: {
        vi: "Đính kèm bảng kiểm khử định danh (De-identification Log) do ít nhất 2 thành viên nhóm nghiên cứu ký xác nhận trước khi chạy phân tích.",
        en: "Maintain a signed de-identification log verified by two team members before any automated text processing.",
        zh: "运行自动化文本处理前，须由两名课题组成员双人复核并签署去标识化核查记录。",
      },
    },
    checklist: [
      {
        vi: "Đã lập Kế hoạch Ủy quyền AI 3 vùng thống nhất giữa các đồng tác giả trước khi viết bài.",
        en: "All co-authors agreed on a written 3-zone AI Delegation Plan prior to drafting.",
        zh: "所有共同作者在动笔前已就书面三区 AI 委派计划达成一致。",
      },
      {
        vi: "100% dữ liệu phỏng vấn/khảo sát đã khử định danh trực tiếp và gián tiếp trước khi xử lý.",
        en: "100% of transcripts/surveys are stripped of direct and quasi-identifiers prior to processing.",
        zh: "100% 的访谈与问卷文本在处理前已完成直接及间接去标识化。",
      },
      {
        vi: "Tuyệt đối không tải bản thảo bình duyệt kín của người khác lên LLM công cộng.",
        en: "Zero confidential peer-review manuscripts are uploaded to public LLMs.",
        zh: "绝不将他人的匿名待审稿件上传至公共大语言模型。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Tắt 'Chat History & Training' trên bản trả phí có đủ an toàn cho dữ liệu IRB không?",
          en: "Is toggling off 'Chat History & Training' sufficient for IRB human-subjects data?",
          zh: "在付费版大模型中关闭“对话历史与模型训练”足以满足 IRB 隐私要求吗？",
        },
        a: {
          vi: "Chưa đủ đối với dữ liệu y sinh hoặc nhạy cảm cao, vì nhiều nhà cung cấp vẫn lưu log tạm 30 ngày để kiểm duyệt lạm dụng. Hãy khử định danh hoàn toàn trước khi tải lên hoặc xin duyệt Enterprise ZDR / Local LLM từ Hội đồng IRB.",
          en: "Not for high-sensitivity or medical data, as consumer tiers often retain abuse-monitoring logs for 30 days. Always de-identify completely or secure IRB approval for an Enterprise ZDR or offline local LLM.",
          zh: "对医疗或高度敏感数据仍不够充分，因为消费级版本通常保留 30 天滥用监测日志。务必先彻底脱敏，或向 IRB 申请企业级 ZDR 协议与本地离线模型。",
        },
      },
      {
        q: {
          vi: "UNESCO khuyến nghị nguyên tắc cốt lõi nào cho AI trong giáo dục đại học và nghiên cứu?",
          en: "What core principles does UNESCO recommend for Generative AI in higher education and research?",
          zh: "联合国教科文组织（UNESCO）对高等教育与科研中的生成式 AI 提出哪些核心原则？",
        },
        a: {
          vi: "UNESCO nhấn mạnh 4 trụ cột: Lấy con người làm trung tâm (Human-centered), Minh bạch giải trình (Transparency), Bảo vệ quyền riêng tư dữ liệu (Data Privacy), và Giảm thiểu thiên kiến thuật toán (Algorithmic Bias Mitigation).",
          en: "UNESCO emphasizes four pillars: human-centered agency, full transparency, strict data privacy, and active mitigation of algorithmic bias.",
          zh: "UNESCO 强调四大支柱：以人为本的学术主体性、全流程透明可解释、严格的数据隐私保护以及主动缓释算法偏见。",
        },
      },
      {
        q: {
          vi: "Ai chịu trách nhiệm nếu đồng tác giả lén dùng AI bịa số liệu?",
          en: "Who bears responsibility if one co-author secretly uses AI to fabricate data?",
          zh: "如果某位共同作者私下用 AI 伪造数据，谁来承担责任？",
        },
        a: {
          vi: "Theo chuẩn ICMJE, tác giả liên hệ (Corresponding Author) và các tác giả phụ trách mục phân tích phải cùng chịu trách nhiệm liên đới về tính toàn vẹn công trình; do đó mọi nhóm nghiên cứu cần kiểm tra chéo mã gốc và dữ liệu thô trước khi nộp.",
          en: "Under ICMJE guidelines, the corresponding author and analytical contributors share collective accountability for integrity, making pre-submission raw-data and code audits essential.",
          zh: "依据 ICMJE 准则，通讯作者与分析负责作者需对论文整体诚信承担连带责任，因此投稿前交叉核验原始数据与代码至关重要。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "UNESCO. (2023). Guidance for generative AI in education and research. United Nations Educational, Scientific and Cultural Organization.",
        url: "https://unesdoc.unesco.org/ark:/48223/pf0000386693",
      },
      {
        apa: "National Institutes of Health (NIH). (2023). The use of generative artificial intelligence technologies is prohibited for the NIH peer review process (NOT-OD-23-149).",
        url: "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html",
      },
    ],
    dictionarySlugs: [
      "ai-governance-research",
      "human-in-the-loop-ai",
      "institutional-review-board-ethical-approval",
      "code-of-ethics",
    ],
    actionLabHref: "/ai-nghien-cuu/hoach-dinh",
    actionLabLabel: {
      vi: "Lập Kế hoạch Ủy quyền AI tại Lab Hoạch định",
      en: "Build Your AI Delegation Plan in Planning Lab",
      zh: "前往 AI 研究规划实验室制定委派方案",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 03 — Category 02: SLR, RAG & Citation Auditing                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-03",
    slug: "ao-giac-ai-va-quy-trinh-kiem-toan-trich-dan-5-lop",
    category: "ai-literature-rag",
    paradigm: "synthesis",
    level: "undergrad",
    readingTimeMin: 10,
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-30",
    title: {
      vi: "Ảo giác AI (AI Hallucination) & Bịa đặt Trích dẫn: Quy trình Kiểm toán Trung thực Trích dẫn 5 Lớp Chuẩn Q1",
      en: "AI Hallucinations & Citation Fabrication: A 5-Layer Citation Faithfulness Audit Protocol for Q1 Manuscripts",
      zh: "AI 幻觉与虚假引文：面向 Q1 论文投稿的五层引文忠实度审计规程",
    },
    abstractSummary: {
      vi: "Giải mã cơ chế khiến LLM bịa đặt DOI và gán ghép sai kết quả nghiên cứu (Citation Misattribution), đồng thời cung cấp quy trình kiểm toán 5 lớp đảm bảo 0% trích dẫn ảo trước khi nộp khóa luận, luận án hoặc bài báo Scopus.",
      en: "Explains why autoregressive LLMs fabricate DOIs and distort empirical claims (Citation Misattribution), paired with a 5-layer verification protocol guaranteeing zero hallucinated references.",
      zh: "剖析自回归大语言模型伪造 DOI 及歪曲原文献结论（引文归属错误）的底层机理，并给出确保零虚假引文的五层核验规程。",
    },
    directAnswer: {
      vi: "Mô hình ngôn ngữ lớn dự đoán chuỗi token theo xác suất chứ không tra cứu cơ sở dữ liệu thư mục, nên thường sinh ra trích dẫn trông rất thật nhưng hoàn toàn không tồn tại hoặc gán sai nội dung cho bài báo có thật. Quy trình kiểm toán 5 lớp chuẩn Q1 gồm: (1) Cấm sinh trích dẫn từ trí nhớ LLM; (2) Xác thực sống 100% DOI qua Crossref/OpenAlex; (3) Khớp metadata tác giả-năm-tạp chí; (4) Đọc trực tiếp đoạn gốc trong PDF để kiểm tra Claim Faithfulness; (5) Kiểm tra trạng thái Retraction.",
      en: "Because LLMs predict probable token sequences rather than querying bibliographic databases, they frequently fabricate plausible DOIs or misattribute claims to real papers. The 5-layer Q1 audit eliminates this risk: (1) never generate references from LLM memory; (2) resolve 100% of DOIs via Crossref/OpenAlex; (3) verify author-year-journal metadata; (4) check exact claim faithfulness in the primary PDF; and (5) screen for retractions.",
      zh: "由于大语言模型基于概率预测词元而非实时检索书目库，常会编造逼真的 DOI 或将错误结论强加给真实文献。五层 Q1 引文审计规程包括：（1）禁止凭模型记忆生成文献；（2）通过 Crossref/OpenAlex 逐条核验 DOI；（3）比对作者、年份与期刊元数据；（4）回读原始 PDF 核实论点忠实度；（5）排查撤稿状态。",
    },
    executiveTakeaways: [
      {
        vi: "Ảo giác trích dẫn chia làm 2 dạng nguy hiểm ngang nhau: Bịa nguồn hoàn toàn (Fabricated Reference) và Bóp méo phát hiện của nguồn có thật (Citation Misattribution).",
        en: "Hallucination takes two equally fatal forms: completely fabricated references and subtle claim misattribution attached to real papers.",
        zh: "引文幻觉分为两类同等致命的形态：完全虚构的参考文献，以及附着在真实论文上的结论歪曲（引文错配）。",
      },
      {
        vi: "Một bài báo chỉ cần chứa 1 trích dẫn bịa đặt (Fake DOI) cũng đủ khiến Tổng biên tập loại thẳng (Desk-Reject) và gắn cờ đạo đức trên hệ thống nộp bài.",
        en: "Even a single fabricated DOI can trigger immediate desk rejection and an editorial integrity flag.",
        zh: "哪怕论文中仅出现 1 条伪造 DOI，也足以触发主编直接拒稿并在投稿系统留下诚信警示。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Quy trình Kiểm toán Trung thực Trích dẫn 5 Lớp (5-Layer Citation Faithfulness Audit)",
        en: "Table 1. Five-Layer Citation Faithfulness Audit Workflow",
        zh: "表 1. 五层引文忠实度审计标准流程",
      },
      headers: [
        { vi: "Lớp Kiểm toán", en: "Audit Layer", zh: "审计层级" },
        { vi: "Mục tiêu kiểm tra", en: "What It Catches", zh: "排查目标" },
        { vi: "Công cụ xác minh chuẩn", en: "Authoritative Verification Tool", zh: "权威核验工具" },
      ],
      rows: [
        [
          { vi: "Lớp 1: Tồn tại (Existence)", en: "Layer 1: Existence", zh: "第 1 层：存在性" },
          { vi: "Bài báo và DOI có thực sự tồn tại không?", en: "Does the article and DOI genuinely exist?", zh: "论文与 DOI 是否真实存在？" },
          { vi: "Crossref API / doi.org / OpenAlex", en: "Crossref API / doi.org / OpenAlex", zh: "Crossref API / doi.org / OpenAlex 检索核验" },
        ],
        [
          { vi: "Lớp 2: Siêu dữ liệu (Metadata)", en: "Layer 2: Metadata Match", zh: "第 2 层：元数据一致" },
          { vi: "Tác giả, năm, số tập, trang có bị LLM ghép râu ông nọ cắm cằm bà kia?", en: "Did the LLM splice real authors onto a wrong title or year?", zh: "作者、年份、卷期页码是否存在张冠李戴？" },
          { vi: "Scopus / WoS / Zotero DOI Lookup", en: "Scopus / WoS / Zotero DOI Lookup", zh: "Scopus / WoS / Zotero DOI 解析" },
        ],
        [
          { vi: "Lớp 3: Trung thực Luận điểm (Claim Faithfulness)", en: "Layer 3: Claim Faithfulness", zh: "第 3 层：论点忠实度" },
          { vi: "Bài gốc có thực sự kết luận đúng chiều hướng & con số ta trích không?", en: "Does the primary PDF actually support the exact direction and magnitude cited?", zh: "原始 PDF 是否真正支持所引用的方向与数值？" },
          { vi: "Đọc trực tiếp trang/bảng trong PDF gốc", en: "Direct inspection of primary PDF table/page", zh: "直接核读原始 PDF 正文与统计表" },
        ],
        [
          { vi: "Lớp 4: Chất lượng Nguồn (Journal Standing)", en: "Layer 4: Journal Integrity", zh: "第 4 层：期刊合规性" },
          { vi: "Tạp chí có bị loại khỏi Scopus hoặc thuộc danh sách săn mồi không?", en: "Is the journal delisted from Scopus or predatory?", zh: "目标期刊是否被踢出 Scopus 或属掠夺性期刊？" },
          { vi: "Trình thẩm định /tap-chi (31.700+ tạp chí)", en: "Journal Verifier (/tap-chi, 31,700+ titles)", zh: "本站期刊核验库（/tap-chi，31,700+ 刊）" },
        ],
        [
          { vi: "Lớp 5: Trạng thái Rút bài (Retraction Check)", en: "Layer 5: Retraction Status", zh: "第 5 层：撤稿排查" },
          { vi: "Bài báo kinh điển có bị rút bài (Retracted) gần đây không?", en: "Has the cited paper been retracted?", zh: "所引文献近期是否已被撤稿（Retracted）？" },
          { vi: "Retraction Watch Database / Zotero Alert", en: "Retraction Watch Database / Zotero Alert", zh: "Retraction Watch 数据库 / Zotero 预警" },
        ],
      ],
    },
    sections: [
      {
        id: "why-llms-hallucinate-citations",
        heading: {
          vi: "1. Bản chất thống kê của Ảo giác Trích dẫn và Lỗi Gán ghép Sai",
          en: "1. Why Autoregressive LLMs Hallucinate and Misattribute Citations",
          zh: "1. 自回归大模型产生引文幻觉与归属错配的统计本质",
        },
        leadAnswer: {
          vi: "Khi người dùng yêu cầu 'Hãy liệt kê 10 bài báo Q1 về AI trong marketing kèm DOI', mô hình không có kết nối trực tiếp tới thư viện Scopus mà chỉ nối các họ tác giả nổi tiếng, cụm từ tiêu đề phổ biến và chuỗi số DOI có xác suất cao nhất — tạo ra bài báo lai ghép không hề tồn tại.",
          en: "When asked to list 10 Q1 papers with DOIs from memory, an LLM stitches together high-probability author surnames, plausible titles, and valid-looking DOI prefixes—producing synthetic 'Frankenstein citations' that do not exist.",
          zh: "当要求大模型凭记忆列出 10 篇含 DOI 的 Q1 论文时，模型会将高频知名作者姓氏、常见标题词组和看似规范的 DOI 前缀拼接在一起，生成完全不存在的“缝合怪引文”。",
        },
        paragraphs: [
          {
            vi: "Nguy hiểm hơn nữa là dạng ảo giác tinh vi: trích dẫn đúng bài báo có thật, nhưng lại gán cho bài đó một kết quả ngược chiều hoặc phóng đại cỡ mẫu. Phản biện viên (đôi khi chính là tác giả bài gốc đó!) phát hiện ra ngay lập tức và kết luận tác giả chưa hề đọc tài liệu mình trích dẫn.",
            en: "Even more insidious is Citation Misattribution: citing a real paper while inverting its finding or inflating its sample size. Peer reviewers—frequently the authors of those very papers—spot this instantly.",
            zh: "更具隐蔽性的是“引文归属错误”：文献本身真实存在，但模型将其结论方向说反或夸大效应量。审稿人（往往正是该原文献的作者）一眼就能识破，直接质疑作者的学术严谨性。",
          },
        ],
        calloutRule: {
          vi: "Nguyên tắc Bất khả xâm phạm: Không bao giờ trích dẫn một bài báo nếu bạn chưa tự tay mở file PDF (hoặc ít nhất trang DOI chính thức) và đối chiếu đúng câu khẳng định trong bài.",
          en: "Inviolable Rule: Never cite any source you have not personally opened via its verified DOI or primary PDF to confirm the exact claim.",
          zh: "不可逾越的红线：凡未经本人亲手打开 DOI 落地页或原始 PDF 核实对应论断的文献，一律不得引用。",
        },
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Chống Ảo giác khi Tóm tắt Tài liệu từ PDF đã tải lên (Grounded Extraction)",
        en: "Anti-Hallucination Grounded Extraction Prompt for Uploaded PDFs",
        zh: "基于已上传 PDF 的零幻觉严格提取提示词",
      },
      modelParams: "Temperature: 0.0–0.1 | Mode: RAG / File Upload Only (Never Web-Free Memory)",
      promptText: {
        vi: "Chỉ sử dụng DUY NHẤT nội dung từ file PDF tôi đính kèm. Trích xuất: (1) Câu hỏi nghiên cứu, (2) Cỡ mẫu N & phương pháp ước lượng, (3) Kết quả chính kèm số liệu gốc, (4) Hạn chế tác giả tự nêu. Với mỗi ý, BẮT BUỘC ghi số trang (p. X) và trích nguyên văn 1 câu minh chứng. Nếu thông tin không có trong PDF, ghi rõ 'KHÔNG TÌM THẤY TRONG VĂN BẢN' — tuyệt đối không suy diễn hay bổ sung kiến thức bên ngoài.",
        en: "Use EXCLUSIVELY the attached PDF text. Extract: (1) Research question, (2) Sample size N & estimation method, (3) Main empirical findings with exact numbers, and (4) Author-stated limitations. For every point, cite the exact page number (p. X) and a verbatim supporting quote. If absent from the PDF, write 'NOT FOUND IN SOURCE'—never extrapolate or add external memory.",
        zh: "请仅依据我上传的 PDF 原文提取以下信息：（1）研究问题；（2）样本量 N 与估计方法；（3）核心实证发现及精确数值；（4）作者自述局限。每条信息必须标注原始页码（p. X）并附一句原句摘录。若原文未提及，请直接回复“原文未提供”，严禁推测或补充外部记忆。",
      },
      hitlCheck: {
        vi: "Mở PDF gốc, Ctrl+F đúng câu trích dẫn nguyên văn và số trang để xác thực 100% trước khi đưa vào tổng quan tài liệu.",
        en: "Open the primary PDF and Ctrl+F the verbatim quote and page number before integrating the claim into your Literature Review.",
        zh: "在写入文献综述前，打开原始 PDF 并用 Ctrl+F 核验原句与页码，确保 100% 忠实于原文。",
      },
    },
    checklist: [
      {
        vi: "100% DOI trong danh mục tài liệu tham khảo đã mở được trang gốc Crossref/NXB.",
        en: "100% of DOIs in the reference list resolve to live publisher pages.",
        zh: "参考文献列表中 100% 的 DOI 均可跳转至真实出版商页面。",
      },
      {
        vi: "Tất cả số liệu định lượng trích từ bài trước đã đối chiếu trực tiếp với Bảng kết quả gốc.",
        en: "Every cited statistic has been cross-checked directly against the original Results table.",
        zh: "所有引用的定量指标均已直接对照原文献结果表核实。",
      },
      {
        vi: "Đã chạy kiểm tra Retraction Watch (qua Zotero) để chắc chắn không trích dẫn bài đã bị rút.",
        en: "Screened via Retraction Watch (Zotero) to confirm zero retracted references.",
        zh: "已通过 Retraction Watch（Zotero 插件）排查，确保未引用任何已撤稿论文。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Công cụ tìm kiếm học thuật có RAG (Consensus, Elicit, Scite, Semantic Scholar) có còn bị ảo giác không?",
          en: "Can RAG-powered academic search tools (Consensus, Elicit, Scite) still hallucinate?",
          zh: "采用 RAG 技术的学术检索工具（Consensus、Elicit、Scite）还会产生幻觉吗？",
        },
        a: {
          vi: "Chúng giảm mạnh lỗi bịa bài báo không có thật vì truy xuất từ chỉ mục thật, nhưng vẫn có thể tóm tắt sai sắc thái (ví dụ nhầm tương quan thành nhân quả hoặc bỏ qua điều kiện biên). Tác giả vẫn bắt buộc đọc PDF gốc của các bài trụ cột.",
          en: "They drastically reduce fabricated references by grounding in real indexes, yet can still misstate nuance (e.g., turning correlations into causal claims). Authors must still read the primary PDFs of anchor citations.",
          zh: "它们基于真实学术索引显著降低了编造文献的概率，但仍可能在摘要提炼时混淆相关性与因果性。核心奠基文献仍须作者精读原始 PDF。",
        },
      },
      {
        q: {
          vi: "Làm sao kiểm tra nhanh 50 tài liệu tham khảo trước khi nộp luận văn?",
          en: "How can I audit 50 references quickly before thesis submission?",
          zh: "学位论文提交前如何快速批量核验 50 条参考文献？",
        },
        a: {
          vi: "Nhập toàn bộ danh mục vào Zotero bằng DOI/ISBN, dùng tính năng kiểm tra Retraction tự động, kết hợp kiểm tra tên tạp chí tại mục /tap-chi của hệ thống để lọc sạch tạp chí săn mồi hoặc bị loại Scopus.",
          en: "Import all entries into Zotero via DOI/ISBN, enable automatic Retraction Watch alerts, and verify every journal title against our /tap-chi verifier.",
          zh: "通过 DOI/ISBN 将全部文献导入 Zotero 开启自动撤稿提醒，并结合本站 /tap-chi 期刊核验工具排查掠夺性或被剔除期刊。",
        },
      },
      {
        q: {
          vi: "Vì sao nhiệt độ (Temperature = 0) vẫn không xóa bỏ hoàn toàn ảo giác nếu không có RAG?",
          en: "Why does setting Temperature = 0 not eliminate hallucinations without RAG?",
          zh: "没有 RAG 时，将 Temperature 设为 0 为何依然无法彻底消除幻觉？",
        },
        a: {
          vi: "Temperature = 0 chỉ giúp mô hình chọn chuỗi token có xác suất cao nhất một cách ổn định; nếu kiến thức gốc không tồn tại trong trọng số mô hình, nó vẫn trả về câu bịa đặt với độ tự tin rất cao.",
          en: "Temperature = 0 merely makes decoding deterministic; if the exact citation is absent from model weights, the LLM deterministically outputs the most probable fabrication.",
          zh: "Temperature = 0 仅使解码过程趋于确定性；若模型参数中并未精确记住该文献，它仍会稳定地输出概率最高的虚构引文。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, 14045.",
        url: "https://doi.org/10.1038/s41598-023-41032-5",
      },
      {
        apa: "Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., ... & Fung, P. (2023). Survey of hallucination in natural language generation. ACM Computing Surveys, 55(12), 1–38.",
        url: "https://doi.org/10.1145/3571730",
      },
    ],
    dictionarySlugs: [
      "ai-hallucination",
      "citation-misattribution-faithfulness",
      "large-language-models-in-research",
      "snowballing-citation-chaining",
    ],
    actionLabHref: "/tap-chi",
    actionLabLabel: {
      vi: "Thẩm định 31.700+ Tạp chí Scopus & HĐGSNN",
      en: "Verify 31,700+ Scopus & National Journals",
      zh: "前往 31,700+ 国际期刊核验系统",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 04 — Category 02: SLR, RAG & Citation Auditing                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-04",
    slug: "rag-va-tong-quan-he-thong-prisma-2020-bang-ai",
    category: "ai-literature-rag",
    paradigm: "synthesis",
    level: "masters",
    readingTimeMin: 11,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-30",
    title: {
      vi: "Ứng dụng RAG & AI trong Tổng quan Hệ thống (SLR) chuẩn PRISMA 2020 & PRISMA-S: Tối ưu Độ nhạy Recall ≥ 95%",
      en: "AI & RAG Workflows for PRISMA 2020 / PRISMA-S Systematic Literature Reviews: Achieving ≥ 95% Screening Recall",
      zh: "基于 RAG 与 AI 的 PRISMA 2020 / PRISMA-S 系统文献综述（SLR）工作流：实现 ≥ 95% 筛选召回率",
    },
    abstractSummary: {
      vi: "Thiết kế quy trình tích hợp AI và Retrieval-Augmented Generation (RAG) vào 4 giai đoạn của Tổng quan Hệ thống (SLR): xây chuỗi Boolean PRISMA-S, sàng lọc Active Learning (ASReview), trích xuất dữ liệu có kiểm chứng và báo cáo minh bạch theo PRISMA 2020.",
      en: "A rigorous blueprint for integrating RAG and Active Learning (ASReview) into PRISMA 2020 & PRISMA-S systematic reviews without sacrificing recall or auditability.",
      zh: "详解如何将 RAG 与主动学习（ASReview）无缝融入 PRISMA 2020 与 PRISMA-S 系统综述四大环节，兼顾高召回率与全流程可复现性。",
    },
    directAnswer: {
      vi: "Trong Tổng quan Hệ thống (SLR) chuẩn Q1, AI và RAG không thay thế cơ sở dữ liệu chỉ mục (Scopus, WoS, PubMed) mà đóng vai trò bộ tăng tốc có kiểm soát: (1) mở rộng từ đồng nghĩa cho chuỗi Boolean (PRISMA-S); (2) ưu tiên xếp hạng sàng lọc tiêu đề/tóm tắt bằng Active Learning (như ASReview) nhằm đạt độ nhạy Recall ≥ 95%; và (3) hỗ trợ trích xuất ma trận dữ liệu song song với người chấm độc lập (Dual-Reviewer HITL).",
      en: "In Q1 Systematic Literature Reviews, AI and RAG never replace bibliographic databases (Scopus, WoS, PubMed); instead they act as audited accelerators for (1) PRISMA-S Boolean synonym expansion, (2) Active Learning title/abstract prioritization targeting >= 95% recall, and (3) dual human-AI data extraction with transparent reconciliation.",
      zh: "在 Q1 系统综述（SLR）中，AI 与 RAG 不能替代 Scopus/WoS/PubMed 检索库，而是作为受控加速器用于：（1）拓展 PRISMA-S 布尔检索同义词；（2）借助主动学习（如 ASReview）重排初筛顺序以达成 ≥ 95% 召回率；（3）执行人机双人平行数据提取与分歧仲裁。",
    },
    executiveTakeaways: [
      {
        vi: "Chuỗi tìm kiếm chính thức vẫn bắt buộc chạy trực tiếp trên Scopus, Web of Science, PubMed và xuất tệp RIS/BibTeX gốc để báo cáo đủ PRISMA-S.",
        en: "Primary Boolean queries must still execute directly on Scopus, Web of Science, or PubMed with raw RIS/BibTeX exports archived for PRISMA-S.",
        zh: "正式检索式仍须直接在 Scopus、WoS 或 PubMed 运行并归档原始 RIS/BibTeX 导出文件，以满足 PRISMA-S 规范。",
      },
      {
        vi: "Ở bước sàng lọc, sai lầm bỏ sót bài phù hợp (False Negative) nghiêm trọng hơn nhiều so với giữ nhầm bài (False Positive); do đó luôn tối ưu độ nhạy Recall ≥ 95% thay vì chỉ tối ưu Accuracy.",
        en: "In SLR screening, missing a relevant paper (False Negative) is far costlier than retaining an irrelevant one; always optimize for Recall >= 95% rather than raw accuracy.",
        zh: "文献筛选阶段，漏选相关文献（假阴性）的代价远高于误留无关文献（假阳性），因此必须以召回率 Recall ≥ 95% 为核心目标。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Vai trò của AI & Con người (HITL) qua 4 Giai đoạn PRISMA 2020",
        en: "Table 1. Human-in-the-Loop (HITL) vs. AI Responsibilities Across PRISMA 2020 Stages",
        zh: "表 1. PRISMA 2020 四阶段中 AI 与人类研究者（HITL）的分工矩阵",
      },
      headers: [
        { vi: "Giai đoạn PRISMA 2020", en: "PRISMA 2020 Stage", zh: "PRISMA 2020 阶段" },
        { vi: "Tác vụ AI / RAG đảm nhiệm", en: "Permitted AI / RAG Role", zh: "AI / RAG 合规辅助职责" },
        { vi: "Chốt kiểm soát bắt buộc của Con người", en: "Mandatory Human Verification Gate", zh: "人类强制把关节点" },
      ],
      rows: [
        [
          { vi: "1. Identification (Tìm kiếm)", en: "1. Identification", zh: "1. 文献检索" },
          { vi: "Gợi ý từ đồng nghĩa, thuật ngữ MeSH & cấu trúc Boolean", en: "Suggest synonyms, MeSH terms & Boolean syntax", zh: "拓展同义词、MeSH 主题词与布尔逻辑" },
          { vi: "Chạy truy vấn trực tiếp trên Scopus/WoS + ghi ngày & số kết quả", en: "Run queries directly on Scopus/WoS + log exact date & hit counts", zh: "在 Scopus/WoS 亲自检索并记录精确日期与命中数" },
        ],
        [
          { vi: "2. Screening (Sàng lọc)", en: "2. Title/Abstract Screening", zh: "2. 标题摘要筛选" },
          { vi: "Active Learning (ASReview) hoặc LLM chấm nháp theo tiêu chí PICOS", en: "Active Learning ranking or LLM draft screening via PICOS", zh: "主动学习排序或基于 PICOS 的 LLM 初筛" },
          { vi: "2 người chấm đối chiếu mẫu hiệu chuẩn (n ≥ 100) đạt κ ≥ 0.80 & Recall ≥ 95%", en: "Dual human calibration (n >= 100) achieving kappa >= 0.80 & Recall >= 95%", zh: "双人校准样本（n ≥ 100）达到 κ ≥ 0.80 且 Recall ≥ 95%" },
        ],
        [
          { vi: "3. Extraction (Trích xuất)", en: "3. Full-Text Extraction", zh: "3. 全文数据提取" },
          { vi: "RAG trích xuất trường N, biến số, phương pháp kèm số trang", en: "RAG structured extraction of N, variables & methods with page refs", zh: "RAG 按字段提取样本量、变量与方法并标注页码" },
          { vi: "Kiểm tra thủ công 100% số liệu hiệu ứng & bảng tổng hợp", en: "100% manual verification of effect sizes and synthesis tables", zh: "100% 人工复核效应量数值与综合分析表" },
        ],
        [
          { vi: "4. Synthesis (Tổng hợp)", en: "4. Evidence Synthesis", zh: "4. 证据综合" },
          { vi: "Gợi ý phân cụm chủ đề & kiểm tra độ bao phủ khung TCCM/ADO", en: "Theme clustering & TCCM/ADO framework coverage checks", zh: "主题聚类辅助与 TCCM/ADO 框架覆盖检查" },
          { vi: "Đánh giá Risk of Bias (RoB 2) & kiến tạo đóng góp lý thuyết gốc", en: "Formal Risk of Bias (RoB 2) appraisal & original theory building", zh: "正式偏倚风险评估（RoB 2）与原创理论建构" },
        ],
      ],
    },
    sections: [
      {
        id: "rag-vs-raw-llm-slr",
        heading: {
          vi: "1. Vì sao RAG vượt trội hơn LLM thuần trong Tổng quan Hệ thống?",
          en: "1. Why Retrieval-Augmented Generation (RAG) Outperforms Raw LLMs in SLRs",
          zh: "1. 为何检索增强生成（RAG）在系统综述中远胜纯大语言模型？",
        },
        leadAnswer: {
          vi: "Kiến trúc RAG tách biệt bước truy xuất tài liệu (Retrieval từ kho PDF đã lọc của chính bạn) khỏi bước sinh câu trả lời (Generation), buộc mô hình chỉ tổng hợp dựa trên các đoạn văn bản thực tế có kèm mã bài và số trang, giảm trên 80% nguy cơ trộn lẫn kiến thức bên ngoài.",
          en: "RAG decouples document retrieval (searching exclusively your curated PDF corpus) from answer synthesis, grounding every extracted fact in traceable chunks with paper IDs and page numbers.",
          zh: "RAG 架构将文档检索（仅限作者已筛选的 PDF 语料库）与文本生成分离，强制模型依据可追溯的原文片段与页码作答，大幅阻断外部记忆混入。",
        },
        paragraphs: [
          {
            vi: "Khi báo cáo bài SLR có dùng AI/RAG gửi tạp chí Q1, bạn cần mô tả rõ trong mục Methods: tên công cụ/model, tiêu chí chọn lọc (Inclusion/Exclusion), quy tắc dừng (Stopping Rule — ví dụ dừng sau 100 bản ghi liên tiếp bị loại trong ASReview), và hệ số đồng thuận giữa AI với người chấm trên tập kiểm chứng độc lập.",
            en: "For Q1 reporting, document four items in your Methods section: tool/model version, explicit inclusion/exclusion rules, stopping criterion (e.g., 100 consecutive irrelevant records in ASReview), and human-AI validation metrics.",
            zh: "向 Q1 期刊报告 AI/RAG 辅助系统综述时，须在方法部分写明四项信息：工具与模型版本、纳排标准、停止规则（如 ASReview 连续剔除 100 篇无关文献）以及独立验证集上的人机一致性指标。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Sàng lọc Tiêu đề & Tóm tắt theo Tiêu chí PICOS (Ưu tiên Recall Cao)",
        en: "High-Recall PICOS Title/Abstract Screening Prompt",
        zh: "高召回率 PICOS 标题与摘要初筛提示词",
      },
      modelParams: "Temperature: 0.0 | Batch Size: 10–15 abstracts per call | Rule: When uncertain, INCLUDE for full-text check",
      promptText: {
        vi: "Bạn là trợ lý sàng lọc Tổng quan Hệ thống chuẩn PRISMA 2020. Đánh giá từng bản ghi theo 3 tiêu chí: (P) Doanh nghiệp/Người tiêu dùng, (I) Ứng dụng AI tạo sinh, (O) Kết quả thực nghiệm định lượng hoặc định tính. Phân loại: INCLUDE, EXCLUDE (kèm 1 mã lý do), hoặc UNCERTAIN. Nguyên tắc bảo toàn độ nhạy: nếu thông tin trong tóm tắt chưa đủ rõ để loại chắc chắn, BẮT BUỘC xếp UNCERTAIN để người nghiên cứu đọc toàn văn.",
        en: "You are a PRISMA 2020 systematic review screening assistant. Evaluate each record on: (P) Firms or consumers, (I) Generative AI intervention, (O) Empirical quantitative or qualitative outcome. Output JSON: {id, decision: INCLUDE | EXCLUDE | UNCERTAIN, reason}. High-recall rule: whenever the abstract lacks sufficient detail to exclude with certainty, classify as UNCERTAIN for human full-text review.",
        zh: "你是 PRISMA 2020 系统综述初筛助手。请依据三项标准评估每条摘要：（P）企业或消费者样本；（I）生成式 AI 干预；（O）实证定量或质性结果。输出决策：INCLUDE、EXCLUDE（附单一剔除代码）或 UNCERTAIN。高召回原则：凡摘要信息不足以百分百确认剔除者，必须标为 UNCERTAIN 交由人工全文复核。",
      },
      hitlCheck: {
        vi: "Kiểm tra lại toàn bộ nhóm INCLUDE + UNCERTAIN và rút ngẫu nhiên 10% nhóm EXCLUDE để đo tỷ lệ bỏ sót (False Negative Rate).",
        en: "Human reviewers inspect 100% of INCLUDE + UNCERTAIN records plus a random 10% audit of EXCLUDE records to verify False Negative Rate.",
        zh: "人类研究者需 100% 复核 INCLUDE 与 UNCERTAIN 文献，并随机抽检 10% 的 EXCLUDE 文献以评估漏检率。",
      },
    },
    checklist: [
      {
        vi: "Đã tiền đăng ký giao thức SLR (PROSPERO hoặc OSF) ghi rõ kế hoạch sử dụng công cụ AI sàng lọc.",
        en: "Preregistered SLR protocol (PROSPERO or OSF) explicitly stating AI screening rules.",
        zh: "已在 PROSPERO 或 OSF 预注册综述方案，并写明 AI 辅助筛选规则。",
      },
      {
        vi: "Xuất sơ đồ luồng PRISMA 2020 có ghi tách bạch số bản ghi lọc bằng công cụ tự động và lọc bởi con người.",
        en: "PRISMA 2020 flow diagram distinguishes records marked ineligible by automation tools vs. humans.",
        zh: "PRISMA 2020 流程图清晰区分自动化工具剔除数与人工剔除数。",
      },
      {
        vi: "Báo cáo đầy đủ ma trận tìm kiếm PRISMA-S cho từng cơ sở dữ liệu (Scopus, WoS, PubMed).",
        en: "Complete PRISMA-S search strings reported verbatim for each database.",
        zh: "按 PRISMA-S 规范逐库完整报告原始布尔检索式与检索日期。",
      },
    ],
    faq: [
      {
        q: {
          vi: "PRISMA 2020 có ô riêng để khai báo số lượng bài bị loại bởi công cụ AI không?",
          en: "Does the official PRISMA 2020 flow diagram have a box for AI/automation exclusions?",
          zh: "PRISMA 2020 官方流程图是否设有专门字段汇报 AI 自动化剔除数量？",
        },
        a: {
          vi: "Có! Sơ đồ PRISMA 2020 chính thức có dòng 'Records marked as ineligible by automation tools (n = ...)' ngay trong khối Identification/Screening để đảm bảo minh bạch tuyệt đối.",
          en: "Yes! The official PRISMA 2020 diagram explicitly includes 'Records marked as ineligible by automation tools (n = ...)' for full auditability.",
          zh: "是的！PRISMA 2020 官方流程图专门包含“自动化工具判定不符记录数（Records marked as ineligible by automation tools）”一栏。",
        },
      },
      {
        q: {
          vi: "ASReview khác gì so với việc dán 500 bản tóm tắt vào ChatGPT?",
          en: "How does ASReview differ from pasting 500 abstracts into ChatGPT?",
          zh: "ASReview 主动学习工具与直接把 500 篇摘要贴给 ChatGPT 有何区别？",
        },
        a: {
          vi: "ASReview là phần mềm mã nguồn mở chuẩn khoa học chạy Active Learning cục bộ, ghi lại toàn bộ nhật ký quyết định từng bản ghi để tái lập 100% và được hàng trăm bài báo Q1 công nhận.",
          en: "ASReview is an open-source Active Learning platform running locally with deterministic audit logs of every screening decision, widely validated in peer-reviewed Q1 literature.",
          zh: "ASReview 是本地运行的开源主动学习工具，完整记录每条文献的筛选日志以实现 100% 可复现，已被数百篇 Q1 系统综述采纳。",
        },
      },
      {
        q: {
          vi: "Ngưỡng Recall tối thiểu để tạp chí Q1 chấp nhận sàng lọc có AI hỗ trợ là bao nhiêu?",
          en: "What minimum recall benchmark do Q1 journals expect for AI-assisted screening?",
          zh: "Q1 期刊对 AI 辅助文献筛选通常要求达到多少召回率？",
        },
        a: {
          vi: "Chuẩn đồng thuận hiện nay trong y sinh và khoa học xã hội là Recall ≥ 95% trên tập kiểm chứng độc lập do con người gắn nhãn trước.",
          en: "The prevailing benchmark across biomedicine and social sciences is >= 95% recall on a human-labeled validation set.",
          zh: "生物医学与社会科学领域的普遍共识是在人工标注的独立验证集上达到 Recall ≥ 95%。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., ... & Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
        url: "https://doi.org/10.1136/bmj.n71",
      },
      {
        apa: "van de Schoot, R., de Bruin, J., Schram, R., Zahedi, P., de Boer, J., Weijdema, F., ... & Oberski, D. L. (2021). An open source machine learning framework for efficient and transparent systematic reviews. Nature Machine Intelligence, 3(2), 125–133.",
        url: "https://doi.org/10.1038/s42256-020-00287-7",
      },
    ],
    dictionarySlugs: [
      "retrieval-augmented-generation-rag",
      "systematic-literature-review",
      "prisma-2020-statement",
      "prisma-s-search-reporting",
    ],
    actionLabHref: "/research-lab",
    actionLabLabel: {
      vi: "Thực hành Quy trình SLR & PRISMA tại Research Lab",
      en: "Run PRISMA 2020 & Boolean Workflows in Research Lab",
      zh: "前往系统综述实验室实操 PRISMA 2020",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 05 — Category 03: Reproducible Scientific Prompting                 */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-05",
    slug: "hieu-ung-lost-in-the-middle-va-chien-luoc-batching-llm",
    category: "ai-prompt-design",
    paradigm: "foundations",
    level: "masters",
    readingTimeMin: 9,
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-30",
    title: {
      vi: "Hiệu ứng Suy giảm Giữa ngữ cảnh (Lost-in-the-Middle) khi Đọc 50+ Bài báo bằng LLM & Chiến lược Chia lô (Batching) Tái lập",
      en: "Overcoming Lost-in-the-Middle Context Degradation When Synthesizing 50+ Papers with LLMs: Reproducible Batching Strategies",
      zh: "使用大模型综合 50+ 篇文献时的“中间遗忘效应”（Lost-in-the-Middle）与可复现分批（Batching）策略",
    },
    abstractSummary: {
      vi: "Phân tích hiện tượng đường cong hình chữ U (Lost-in-the-Middle, Liu et al., 2024) khiến LLM bỏ sót thông tin nằm ở giữa cửa sổ ngữ cảnh dài và hướng dẫn kỹ thuật chia lô (Map-Reduce Batching) đảm bảo độ chính xác cao khi tổng hợp hàng chục bài báo.",
      en: "Explains the U-shaped Lost-in-the-Middle attention curve (Liu et al., 2024) in long-context LLMs and presents a reproducible Map-Reduce batching workflow for multi-paper synthesis.",
      zh: "解析长上下文大模型中的 U 型注意力衰减曲线（Liu et al., 2024），提供面向多文献综合的 Map-Reduce 可复现分批处理方案。",
    },
    directAnswer: {
      vi: "Dù các LLM hiện đại quảng cáo cửa sổ ngữ cảnh 128K–1M token, nghiên cứu thực nghiệm của Liu et al. (2024, TACL) chứng minh độ chính xác truy xuất thông tin của LLM giảm mạnh theo hình chữ U khi dữ liệu nằm ở phần giữa tài liệu dài (Lost-in-the-Middle). Giải pháp chuẩn nghiên cứu là không nhồi 50 PDF vào 1 prompt duy nhất mà áp dụng chiến lược Map–Reduce Batching: trích xuất cấu trúc theo lô nhỏ (1–5 bài/lần) thành bảng JSON/CSV rồi mới tổng hợp chéo.",
      en: "Even with 128K–1M token context windows, Liu et al. (2024, TACL) proved that LLM retrieval accuracy follows a U-shaped curve, degrading sharply for information placed in the middle of long inputs. The scientific remedy is Map-Reduce Batching: extract structured fields in small batches (1–5 papers per call) into a verified table before cross-study synthesis.",
      zh: "即便现代大模型宣称支持 128K–1M 长上下文，Liu 等（2024, TACL）实证表明其信息提取精度呈 U 型分布，位于长文本中段的证据极易被遗漏。科研级对策是采用 Map-Reduce 分批策略：每次仅处理 1–5 篇文献提取结构化表格，经核验后再执行跨文献汇总。",
    },
    executiveTakeaways: [
      {
        vi: "Đừng nhầm giữa 'Độ dài cửa sổ đầu vào tối đa' (Context Window) và 'Độ dài suy luận hiệu dụng' (Effective Context Length).",
        en: "Never confuse maximum advertised Context Window with Effective Reasoning Context Length.",
        zh: "切勿将“最大输入上下文窗口”等同于“有效精准推理长度”。",
      },
      {
        vi: "Kiến trúc Map–Reduce (Trích xuất từng bài -> Bảng chuẩn hóa -> Tổng hợp xu hướng) vừa chống bỏ sót vừa tạo dấu vết kiểm toán (audit trail) từng ô dữ liệu.",
        en: "Map-Reduce extraction (Per-paper JSON -> Verified Matrix -> Cross-paper Synthesis) prevents silent omissions and builds a cell-level audit trail.",
        zh: "Map-Reduce 架构（单篇提取 -> 校验矩阵 -> 跨篇综合）既防止静默漏检，又为每个数据单元格建立可追溯审计链。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. So sánh Nhồi toàn bộ PDF (Stuffing) vs. Chia lô Map–Reduce Chuẩn Khoa học",
        en: "Table 1. Single-Prompt Context Stuffing vs. Reproducible Map-Reduce Batching",
        zh: "表 1. 单次全量塞入（Stuffing）与科研级 Map-Reduce 分批策略对比",
      },
      headers: [
        { vi: "Tiêu chí", en: "Criterion", zh: "评估维度" },
        { vi: "Nhồi 30–50 PDF vào 1 Prompt", en: "Stuffing 30–50 PDFs in One Call", zh: "单次塞入 30–50 篇 PDF" },
        { vi: "Map–Reduce Batching (1–5 bài/lô)", en: "Map-Reduce Batching (1–5/batch)", zh: "Map-Reduce 分批（每次 1–5 篇）" },
      ],
      rows: [
        [
          { vi: "Nguy cơ bỏ sót bài ở giữa", en: "Mid-context omission risk", zh: "中段文献漏检风险" },
          { vi: "Rất cao (suy giảm chữ U)", en: "Very high (U-shaped drop)", zh: "极高（U 型显著衰减）" },
          { vi: "Thấp (< 5% khi có kiểm toán)", en: "Low (< 5% with schema check)", zh: "低（配合结构校验 < 5%）" },
        ],
        [
          { vi: "Khả năng truy vết nguồn", en: "Cell-level traceability", zh: "单元格级溯源能力" },
          { vi: "Kém, dễ trộn số liệu giữa các bài", en: "Poor; cross-paper blending common", zh: "差，极易混淆不同论文数值" },
          { vi: "Cao (mỗi dòng gắn 1 DOI + số trang)", en: "High (1 row per DOI + page ref)", zh: "高（每行绑定唯一 DOI 与页码）" },
        ],
        [
          { vi: "Tính tái lập khi nộp Phụ lục", en: "Reproducibility for Appendix", zh: "附录可复现性" },
          { vi: "Khó kiểm chứng lại", en: "Hard to verify or audit", zh: "难以复查与审计" },
          { vi: "Xuất thẳng bảng CSV/Excel chuẩn SLR", en: "Exports clean SLR CSV/Excel matrix", zh: "直接产出规范的 SLR 特征矩阵表" },
        ],
      ],
    },
    sections: [
      {
        id: "map-reduce-protocol",
        heading: {
          vi: "1. Quy trình Map–Reduce 3 Bước khi Tổng hợp 50+ Bài báo bằng AI",
          en: "1. Three-Step Map-Reduce Protocol for Synthesizing 50+ Studies",
          zh: "1. 综合 50+ 篇文献的三步 Map-Reduce 实战规程",
        },
        leadAnswer: {
          vi: "Thay vì yêu cầu LLM 'Viết phần tổng quan tài liệu từ 40 bài này', hãy tách thành 3 bước độc lập: Bước Map (trích xuất bảng dữ liệu cố định cho từng bài), Bước Audit (con người rà soát các ô trống và số liệu), và Bước Reduce (tổng hợp mẫu hình, mâu thuẫn thực nghiệm và khoảng trống nghiên cứu từ bảng đã sạch).",
          en: "Instead of asking an LLM to 'write a literature review from 40 PDFs,' split the workflow into three stages: Map (extract fixed schema per paper), Audit (human verification of numbers and blanks), and Reduce (synthesize patterns and empirical conflicts from the verified table).",
          zh: "不要要求大模型“根据这 40 篇 PDF 直接写文献综述”，而应拆分为三步：Map（逐篇按固定字段提取特征）、Audit（人工校验关键数值与缺失项）、Reduce（基于清洗后的矩阵表归纳研究脉络与实证分歧）。",
        },
        paragraphs: [
          {
            vi: "Ngoài ra, hãy đặt hướng dẫn quan trọng nhất (tiêu chí trích xuất và định dạng đầu ra) ở cả ĐẦU và CUỐI prompt (Sandwich Prompting), đồng thời giữ mỗi lô phân tích dưới 15–20 bản ghi tóm tắt hoặc 1–3 bài toàn văn để tránh bão hòa chú ý (attention dilution).",
            en: "Additionally, place critical schema constraints at both the beginning and end of your prompt, and cap each batch at 15–20 abstracts or 1–3 full-text papers to prevent attention dilution.",
            zh: "此外，建议将关键输出约束置于提示词的开头与结尾（三明治结构），并将每批处理量控制在 15–20 篇摘要或 1–3 篇全文以内，防止注意力稀释。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Bước MAP: Trích xuất Bảng Đặc trưng Nghiên cứu Chuẩn Hóa (CSV/JSON)",
        en: "MAP-Stage Structured Study-Characteristics Extraction Prompt",
        zh: "MAP 阶段：单篇文献标准化特征提取提示词",
      },
      modelParams: "Temperature: 0.0 | Batch: 1–3 full-text PDFs | Output: Markdown Table / JSON",
      promptText: {
        vi: "Trích xuất thông tin từng bài báo đính kèm vào đúng 7 cột: [Citation_Key | Theory_Lens | Country_Sample_N | Method_Estimator | IV_DV_Mediator_Moderator | Key_Empirical_Finding_With_Numbers | Stated_Limitation]. Mỗi bài là đúng 1 dòng. Ghi 'NR' (Not Reported) nếu bài không nêu rõ.",
        en: "Extract each attached paper into exactly 7 columns: [Citation_Key | Theory_Lens | Country_Sample_N | Method_Estimator | IV_DV_Mediator_Moderator | Key_Empirical_Finding_With_Numbers | Stated_Limitation]. Output exactly one row per study. Write 'NR' (Not Reported) for missing fields.",
        zh: "请将每篇附带论文按固定 7 列提取为表格：[Citation_Key | Theory_Lens | Country_Sample_N | Method_Estimator | IV_DV_Mediator_Moderator | Key_Empirical_Finding_With_Numbers | Stated_Limitation]。每篇占 1 行，未报告项填 'NR'。",
      },
      hitlCheck: {
        vi: "Kiểm tra nhanh tất cả ô 'NR' và các giá trị cỡ mẫu N, hệ số beta/p-value trước khi đưa bảng sang bước Reduce.",
        en: "Inspect all 'NR' cells plus sample sizes N and effect statistics before running cross-study synthesis.",
        zh: "在进入跨文献综合前，人工核查所有 'NR' 单元格及样本量 N 与核心回归系数。",
      },
    },
    checklist: [
      {
        vi: "Giới hạn mỗi lô xử lý ≤ 3 bài toàn văn hoặc ≤ 15–20 bản tóm tắt.",
        en: "Each batch capped at <= 3 full-text PDFs or <= 15–20 abstracts.",
        zh: "每批处理严格控制在 ≤ 3 篇全文或 ≤ 15–20 篇摘要。",
      },
      {
        vi: "Dùng lược đồ cột cố định (Fixed Schema) trước khi tổng hợp luận điểm.",
        en: "Fixed extraction schema applied prior to narrative synthesis.",
        zh: "在撰写综述文字前先完成固定字段矩阵提取。",
      },
      {
        vi: "Lưu toàn bộ bảng trích xuất đã kiểm toán làm Tài liệu Bổ trợ (Supplementary Material).",
        en: "Audited extraction table archived as Supplementary Material.",
        zh: "将人工核验后的特征提取表归档作为论文补充材料。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Tại sao LLM thường nhớ rất rõ bài đầu tiên và bài cuối cùng trong tệp tổng hợp?",
          en: "Why do LLMs recall the first and last papers in a long prompt best?",
          zh: "为什么大模型对长提示词开头和结尾的文献记忆最清楚？",
        },
        a: {
          vi: "Đây là hiệu ứng vị trí đầu–cuối (Primacy & Recency bias) trong cơ chế tự chú ý (Self-Attention) của kiến trúc Transformer, được Liu et al. (2024) chứng minh trên nhiều thế hệ LLM khác nhau.",
          en: "This reflects primacy and recency bias in Transformer self-attention, empirically documented across model families by Liu et al. (2024).",
          zh: "这是 Transformer 自注意力机制中的首因与近因效应，已由 Liu 等（2024）在多代主流大模型上实证证实。",
        },
      },
      {
        q: {
          vi: "Có nên dùng cùng một cửa sổ chat kéo dài 50 lượt cho cả luận án không?",
          en: "Should I keep one 50-turn chat thread for my entire literature review?",
          zh: "撰写整篇文献综述时，应该一直复用同一个长达 50 轮的对话窗口吗？",
        },
        a: {
          vi: "Không. Hội thoại càng dài càng tích tụ nhiễu ngữ cảnh và suy giảm tuân thủ hướng dẫn. Hãy mở phiên sạch (Fresh Context) cho mỗi lô dữ liệu với cùng một System Prompt chuẩn hóa.",
          en: "No. Long chat threads accumulate context drift and instruction decay. Start a fresh stateless session per batch using the exact same standardized prompt.",
          zh: "不应该。对话轮次越长，上下文漂移与指令遵循衰减越严重。应对每一批文献开启全新无状态会话并复用同一套标准提示词。",
        },
      },
      {
        q: {
          vi: "Làm sao phát hiện mô hình đã bỏ sót bài ở giữa khi chạy tóm tắt?",
          en: "How can I detect whether an LLM silently skipped middle papers?",
          zh: "如何快速检测模型在汇总时是否静默遗漏了中段文献？",
        },
        a: {
          vi: "Yêu cầu đầu ra dạng bảng có đánh số thứ tự khớp 1-1 với danh sách `Citation_Key` đầu vào; đếm số dòng đầu ra phải bằng đúng số bài đầu vào.",
          en: "Require a structured table keyed 1-to-1 by your input `Citation_Key` list and assert that output row count equals input paper count.",
          zh: "强制要求输出与输入 `Citation_Key` 一一对应的结构化表格，并核验输出行数是否严格等于输入文献篇数。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). Lost in the middle: How language models use long contexts. Transactions of the Association for Computational Linguistics, 12, 157–173.",
        url: "https://doi.org/10.1162/tacl_a_00638",
      },
    ],
    dictionarySlugs: [
      "lost-in-the-middle-llm-context",
      "prompt-engineering-research",
      "few-shot-zero-shot-prompting",
      "human-in-the-loop-ai",
    ],
    actionLabHref: "/ai-nghien-cuu/prompt",
    actionLabLabel: {
      vi: "Mở Thư viện Prompt Khoa học tại /ai-nghien-cuu/prompt",
      en: "Open Scientific Prompt Builder at /ai-nghien-cuu/prompt",
      zh: "前往科研提示词实验室构建标准模板",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 06 — Category 03: Reproducible Scientific Prompting                 */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-06",
    slug: "prompt-engineering-chuan-khoa-hoc-zero-shot-few-shot-rubric",
    category: "ai-prompt-design",
    paradigm: "foundations",
    level: "undergrad",
    readingTimeMin: 9,
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-30",
    title: {
      vi: "Kỹ thuật Prompt Học thuật Chuẩn Tái lập: Zero-Shot, Few-Shot, Chain-of-Thought & Rubric-Guided Prompting",
      en: "Reproducible Scientific Prompt Engineering: Zero-Shot, Few-Shot, Chain-of-Thought & Rubric-Guided Design",
      zh: "可复现科研提示词工程：零样本、少样本、思维链与量表驱动（Rubric-Guided）设计指南",
    },
    abstractSummary: {
      vi: "Chuyển hóa cách viết câu lệnh AI cảm tính thành quy chuẩn Prompt Engineering khoa học: phân biệt khi nào dùng Zero-Shot vs. Few-Shot, thiết kế thang đo Rubric tường minh, khóa cấu trúc đầu ra JSON/Bảng và lưu trữ phiên bản Prompt để tái lập nghiên cứu.",
      en: "Transforms ad-hoc chatting into reproducible scientific prompting: choosing Zero-Shot vs. Few-Shot, authoring explicit scoring rubrics, enforcing structured outputs, and versioning prompts.",
      zh: "将随意对话升级为严谨的可复现科研提示工程：厘清零样本与少样本适用边界、编写显性评分量表、锁定结构化输出并实施提示词版本归档。",
    },
    directAnswer: {
      vi: "Prompt Engineering chuẩn nghiên cứu khoa học khác hoàn toàn với trò chuyện thông thường ở 4 tiêu chuẩn: (1) Tách biệt quy tắc nhiệm vụ (System Instructions) khỏi dữ liệu đầu vào; (2) Cung cấp định nghĩa khái niệm + ví dụ biên (Few-Shot Anchors) thay vì mô tả mơ hồ; (3) Ép định dạng đầu ra có cấu trúc (JSON/Table) đi kèm lý do ngắn gọn; (4) Khai báo cố định Model, Temperature và lưu nguyên văn bản Prompt để người khác có thể lặp lại thí nghiệm.",
      en: "Scientific prompt engineering differs from casual chatting on four standards: (1) separating task rules from raw input data, (2) supplying formal construct definitions plus boundary Few-Shot anchors, (3) enforcing structured JSON/table outputs with brief rationales, and (4) logging exact model, temperature, and prompt text for replication.",
      zh: "科研级提示词工程与日常聊天的本质区别在于四项规范：（1）将任务规则与原始数据严格隔离；（2）提供明确构念定义与边界少样本锚点（Few-Shot）；（3）锁定 JSON/表格等结构化输出并附简短依据；（4）完整记录模型版本、温度参数与提示词原文以供复现。",
    },
    executiveTakeaways: [
      {
        vi: "Few-Shot Prompting (kèm 2–5 ví dụ điển hình và ví dụ khó ở ranh giới) thường tăng mạnh độ nhất quán phân loại so với Zero-Shot.",
        en: "Few-Shot prompting with 2–5 canonical plus boundary examples consistently improves classification stability over Zero-Shot.",
        zh: "包含 2–5 个典型案例及边界反例的少样本提示（Few-Shot），其分类一致性通常显著高于零样本。",
      },
      {
        vi: "Luôn đưa tùy chọn 'Không xác định / Ngoài phạm vi' vào Rubric để tránh ép mô hình phải đoán bừa (Forced-Choice Hallucination).",
        en: "Always include an 'Uncertain / Not Applicable' class in your rubric to prevent forced-choice hallucination.",
        zh: "量表中务必设置“不确定 / 不适用”选项，避免强制模型在信息不足时胡乱猜测。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Ma trận Lựa chọn Kỹ thuật Prompt theo Tác vụ Nghiên cứu",
        en: "Table 1. Selecting the Right Prompting Technique by Research Task",
        zh: "表 1. 不同科研任务的最优提示技术选择矩阵",
      },
      headers: [
        { vi: "Kỹ thuật Prompt", en: "Prompting Technique", zh: "提示技术" },
        { vi: "Phù hợp nhất cho", en: "Best Suited For", zh: "最佳适用场景" },
        { vi: "Rủi ro cần kiểm soát", en: "Key Pitfall to Control", zh: "需管控的风险" },
      ],
      rows: [
        [
          { vi: "Zero-Shot (Không ví dụ)", en: "Zero-Shot", zh: "零样本（Zero-Shot）" },
          { vi: "Tác vụ định nghĩa chuẩn rõ ràng (dịch thuật, rút từ khóa, phân loại nhị phân đơn giản)", en: "Well-defined tasks (translation, keyword extraction, simple binary checks)", zh: "定义清晰的基础任务（翻译、关键词提取）" },
          { vi: "Độ nhạy cao với cách diễn đạt câu chữ", en: "High sensitivity to wording nuances", zh: "对措辞微调敏感度较高" },
        ],
        [
          { vi: "Few-Shot (2–5 ví dụ neo)", en: "Few-Shot (2–5 Anchors)", zh: "少样本（2–5 个锚点）" },
          { vi: "Mã hóa định tính, phân loại cảm xúc/lập trường, sàng lọc PICOS", en: "Qualitative coding, stance classification, PICOS screening", zh: "质性编码、立场分类、PICOS 文献初筛" },
          { vi: "Thiên kiến nhãn nếu ví dụ không cân bằng các lớp", en: "Label bias if examples are unbalanced", zh: "若示例类别失衡易引入标签偏见" },
        ],
        [
          { vi: "Rubric-Guided + Structured CoT", en: "Rubric-Guided + Structured CoT", zh: "量表驱动 + 结构化思维链" },
          { vi: "Đánh giá chất lượng bài báo, chấm điểm đề cương, phản biện phương pháp", en: "Quality appraisal, proposal scoring, methodological critique", zh: "论文质量评估、开题评分、方法学审稿" },
          { vi: "Cần tách bước lập luận và bước chấm điểm để tránh thiên kiến vị trí", en: "Must separate rationale from score to avoid anchoring bias", zh: "需分离推理与打分步骤以防锚定偏差" },
        ],
      ],
    },
    sections: [
      {
        id: "prompt-versioning-reproducibility",
        heading: {
          vi: "1. Khung 5 Thành phần của Một Prompt Khoa học Chuẩn Tái lập (R-C-D-F-V)",
          en: "1. The 5-Part Reproducible Scientific Prompt Architecture (R-C-D-F-V)",
          zh: "1. 可复现科研提示词的五要素架构（R-C-D-F-V）",
        },
        leadAnswer: {
          vi: "Mỗi Prompt nghiên cứu cần viết tường minh 5 thành phần: Role & Task (Vai trò & nhiệm vụ hẹp), Construct Definition (Định nghĩa học thuật gốc), Decision Rubric & Few-Shot (Quy tắc biên & ví dụ), Format Schema (Đầu ra JSON/Bảng), và Verification Escape Hatch (Cơ chế báo 'Không đủ thông tin').",
          en: "Every scientific prompt should explicitly encode five blocks: Role & Bounded Task, Construct Definition, Decision Rubric & Few-Shot Anchors, Output Format Schema, and a Verification Escape Hatch ('Insufficient Evidence').",
          zh: "每条科研提示词应明确包含五大模块：限定角色与任务、学术构念定义、判定量表与少样本锚点、结构化输出格式以及证据不足退出机制。",
        },
        paragraphs: [
          {
            vi: "Giống như bảng hỏi khảo sát phải chạy Pilot (n = 30), Prompt nghiên cứu cũng phải được hiệu chuẩn trên một tập dữ liệu thử (Calibration Set khoảng 20–30 mẫu) và lưu số phiên bản (`prompt_v1.0`, `prompt_v1.1`) trước khi chạy trên toàn bộ tập dữ liệu chính thức.",
            en: "Just as survey questionnaires require pilot testing, scientific prompts must be calibrated on a 20–30 item pilot set and version-locked (`prompt_v1.0`, `prompt_v1.1`) before full-scale execution.",
            zh: "正如调查问卷须经预测试一样，科研提示词也应在 20–30 条校准样本上反复调优并锁定版本号（如 `prompt_v1.0`），再应用于全量正式数据。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Mẫu Prompt 5 Thành phần (R-C-D-F-V) cho Phân loại Văn bản Học thuật",
        en: "5-Part (R-C-D-F-V) Scientific Classification Prompt Template",
        zh: "五要素（R-C-D-F-V）学术文本分类标准提示词模板",
      },
      modelParams: "Temperature: 0.0 | Prompt Version: v1.0 | Seeded Validation Set: n = 30",
      promptText: {
        vi: "[ROLE] Bạn là nhà mã hóa độc lập theo chuẩn phân tích nội dung định lượng. [CONSTRUCT] 'Minh bạch thuật toán' được định nghĩa là việc văn bản mô tả rõ tiêu chí ra quyết định của hệ thống AI. [RUBRIC] 1 = Có mô tả tiêu chí cụ thể; 0 = Không mô tả; NA = Ngoài phạm vi. [FEW-SHOT] Ví dụ 1: '...' -> 1. Ví dụ 2: '...' -> 0. [FORMAT] Trả về JSON {id, label, evidence_quote, confidence}. Nếu mơ hồ, trả về label: 'NA'.",
        en: "[ROLE] You are an independent quantitative content coder. [CONSTRUCT] 'Algorithmic Transparency' is defined as explicitly describing decision criteria of an AI system. [RUBRIC] 1 = Explicit criteria stated; 0 = No criteria stated; NA = Out of scope. [FEW-SHOT] Ex1: '...' -> 1. Ex2: '...' -> 0. [FORMAT] Return JSON {id, label, evidence_quote, confidence}. If ambiguous, output 'NA'.",
        zh: "[ROLE] 你是一名定量内容分析独立编码员。[CONSTRUCT]“算法透明度”定义为文本明确披露 AI 系统的决策依据。[RUBRIC] 1 = 明确说明依据；0 = 未说明；NA = 超出范围。[FEW-SHOT] 示例 1：'...' -> 1；示例 2：'...' -> 0。[FORMAT] 返回 JSON {id, label, evidence_quote, confidence}，存疑则标 'NA'。",
      },
      hitlCheck: {
        vi: "Chạy thử Prompt trên 30 mẫu độc lập và so sánh với người chấm để tinh chỉnh định nghĩa trước khi khóa phiên bản chạy đại trà.",
        en: "Pilot the prompt on 30 human-coded examples and inspect disagreements before locking the version for full deployment.",
        zh: "先在 30 条人工编码样本上试跑，分析分歧并修订定义后再锁定正式版本。",
      },
    },
    checklist: [
      {
        vi: "Định nghĩa khái niệm trong Prompt trích từ tài liệu gốc có trích dẫn rõ ràng.",
        en: "Construct definition inside the prompt is anchored in published literature.",
        zh: "提示词中的构念定义源自权威学术文献。",
      },
      {
        vi: "Có tùy chọn 'NA / Uncertain' và có ví dụ biên (Edge-Case Few-Shot).",
        en: "Includes an 'NA / Uncertain' escape hatch and edge-case Few-Shot examples.",
        zh: "包含 'NA / 不确定' 退出项及边界少样本示例。",
      },
      {
        vi: "Đã khóa phiên bản Prompt, tên Model và Temperature trước khi chạy tập chính thức.",
        en: "Prompt version, model ID, and temperature are locked prior to main run.",
        zh: "正式运行前已锁定提示词版本号、模型标识与温度参数。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Có nên yêu cầu AI đóng vai 'Giáo sư Harvard' trong Prompt nghiên cứu không?",
          en: "Does telling an LLM to 'act as a Harvard professor' improve scientific accuracy?",
          zh: "在科研提示词中写“请你扮演哈佛教授”真的能提升准确性吗？",
        },
        a: {
          vi: "Các nghiên cứu thực nghiệm gần đây cho thấy gán chức danh hoa mỹ gần như không tăng độ chính xác phân tích bằng việc cung cấp định nghĩa khái niệm chặt chẽ, tiêu chí loại trừ rõ ràng và 3–5 ví dụ Few-Shot chất lượng cao.",
          en: "Recent benchmarks show grandiose personas add minimal accuracy compared to rigorous construct definitions, explicit exclusion rules, and 3–5 high-quality Few-Shot anchors.",
          zh: "最新基准研究表明，夸大的身份设定对准确率提升微乎其微，真正有效的是严谨的构念定义、清晰的排除规则和 3–5 个高质量少样本锚点。",
        },
      },
      {
        q: {
          vi: "Nên đặt Temperature bằng bao nhiêu cho tác vụ mã hóa và trích xuất dữ liệu?",
          en: "What Temperature setting should be used for coding and data extraction?",
          zh: "科研编码与数据提取任务应将 Temperature 设为多少？",
        },
        a: {
          vi: "Đặt Temperature = 0.0 (hoặc thấp nhất mà API cho phép) để tối đa hóa tính ổn định giữa các lần chạy lặp lại (test-retest stability).",
          en: "Set Temperature = 0.0 (or the lowest API value) to maximize test-retest stability across runs.",
          zh: "建议设为 Temperature = 0.0（或 API 允许的最小值），以最大化多次运行间的重测稳定性。",
        },
      },
      {
        q: {
          vi: "Làm sao báo cáo Prompt Engineering trong bài báo Q1 mà không làm dài quá giới hạn từ?",
          en: "How should I report prompts in a Q1 paper without exceeding word limits?",
          zh: "如何在不超字数限制的前提下于 Q1 论文中规范报告提示词？",
        },
        a: {
          vi: "Tóm tắt cấu trúc Prompt, Model và chỉ số kiểm định trong 1–2 đoạn ở mục Methods, còn toàn văn các phiên bản Prompt đặt trong Online Appendix hoặc kho OSF kèm đường dẫn DOI.",
          en: "Summarize the prompt architecture, model version, and validation metrics in 1–2 paragraphs in Methods, and archive verbatim prompts in an Online Appendix or OSF DOI.",
          zh: "在正文方法部分用 1–2 段概括提示词架构、模型版本与验证指标，将完整提示词原文归档至在线附录或 OSF 平台并附 DOI。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Brown, T., Mann, B., Ryder, N., Subbiah, M., Kaplan, J. D., Dhariwal, P., ... & Amodei, D. (2020). Language models are few-shot learners. Advances in Neural Information Processing Systems, 33, 1877–1901.",
        url: "https://arxiv.org/abs/2005.14165",
      },
      {
        apa: "Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., ... & Zhou, D. (2022). Chain-of-thought prompting elicits reasoning in large language models. Advances in Neural Information Processing Systems, 35, 24824–24837.",
        url: "https://arxiv.org/abs/2201.11903",
      },
    ],
    dictionarySlugs: [
      "prompt-engineering-research",
      "few-shot-zero-shot-prompting",
      "llm-as-a-judge",
      "reproducible-research-workflow",
    ],
    actionLabHref: "/ai-nghien-cuu/prompt",
    actionLabLabel: {
      vi: "Thực hành Viết Prompt Chuẩn tại /ai-nghien-cuu/prompt",
      en: "Practice Structured Prompting in Prompt Lab",
      zh: "前往提示词实验室演练标准化模板",
    },
  },
];
