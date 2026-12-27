export type AiHubTab =
  | "workflow"
  | "tools"
  | "prompts"
  | "disclosure"
  | "guides";

export type StageId =
  | "ideation"
  | "literature"
  | "methods"
  | "writing"
  | "review"
  | "ethics";

export type ToolCategory =
  | "literature"
  | "citation-map"
  | "screening"
  | "reading-pdf"
  | "writing"
  | "coding-data";

export type ToolPricing = "free" | "freemium" | "edu";

export type CitationReliability =
  | "verified-doi"
  | "grounded-source"
  | "verify-required";

export interface EcosystemLink {
  labelVi: string;
  labelEn: string;
  href: string;
}

export interface WorkflowStage {
  id: StageId;
  number: string;
  titleVi: string;
  titleEn: string;
  shortTitleVi: string;
  shortTitleEn: string;
  summaryVi: string;
  summaryEn: string;
  greenTasksVi: string[];
  greenTasksEn: string[];
  amberTasksVi: string[];
  amberTasksEn: string[];
  redTasksVi: string[];
  redTasksEn: string[];
  recommendedToolIds: string[];
  ecosystemLinks: EcosystemLink[];
}

export interface AiToolItem {
  id: string;
  name: string;
  url: string;
  category: ToolCategory;
  stageIds: StageId[];
  pricing: ToolPricing;
  citationReliability: CitationReliability;
  dataPrivacyVi: string;
  dataPrivacyEn: string;
  summaryVi: string;
  summaryEn: string;
  strengthsVi: string[];
  strengthsEn: string[];
  caveatsVi: string[];
  caveatsEn: string[];
  bestForVi: string;
  bestForEn: string;
}

export type PromptCategory =
  | "gap-question"
  | "search-boolean"
  | "synthesis"
  | "methods-code"
  | "qualitative"
  | "writing-edit"
  | "peer-review";

export interface AcademicPrompt {
  id: string;
  category: PromptCategory;
  titleVi: string;
  titleEn: string;
  goalVi: string;
  goalEn: string;
  variables: string[];
  promptVi: string;
  promptEn: string;
  verificationStepsVi: string[];
  verificationStepsEn: string[];
  antiHallucinationNoteVi: string;
  antiHallucinationNoteEn: string;
}

export interface PublisherPolicy {
  id: string;
  name: string;
  shortName: string;
  officialUrl: string;
  aiAuthorshipAllowed: false;
  allowedUsesVi: string[];
  allowedUsesEn: string[];
  prohibitedUsesVi: string[];
  prohibitedUsesEn: string[];
  disclosureRequiredVi: string;
  disclosureRequiredEn: string;
  disclosurePlacementVi: string;
  disclosurePlacementEn: string;
  imagePolicyVi: string;
  imagePolicyEn: string;
  templateEn: string;
  templateVi: string;
}

export interface DisclosureOption {
  id: string;
  labelVi: string;
  labelEn: string;
  defaultModel?: string;
}

export interface AiGuideSection {
  id: string;
  headingVi: string;
  headingEn: string;
  bodyVi: string[];
  bodyEn: string[];
  calloutVi?: string;
  calloutEn?: string;
}

export interface AiGuide {
  id: string;
  readTimeMin: number;
  tagVi: string;
  tagEn: string;
  titleVi: string;
  titleEn: string;
  summaryVi: string;
  summaryEn: string;
  keyTakeawaysVi: string[];
  keyTakeawaysEn: string[];
  sections: AiGuideSection[];
  references: string[];
  relatedTerms: { id: string; label: string }[];
  relatedLabHref?: { href: string; labelVi: string; labelEn: string };
}

export const TOOL_CATEGORY_LABELS: Record<
  ToolCategory,
  { vi: string; en: string }
> = {
  literature: { vi: "Tìm kiếm tài liệu", en: "Literature Discovery" },
  "citation-map": { vi: "Bản đồ trích dẫn", en: "Citation Mapping" },
  screening: { vi: "Sàng lọc SLR", en: "SLR Screening" },
  "reading-pdf": { vi: "Đọc & Tổng hợp PDF", en: "PDF Synthesis & Zotero" },
  writing: { vi: "Viết & Biên tập", en: "Academic Writing & Editing" },
  "coding-data": { vi: "LLM đa năng & Code", en: "General LLM & Coding" },
};

export const PROMPT_CATEGORY_LABELS: Record<
  PromptCategory,
  { vi: string; en: string }
> = {
  "gap-question": { vi: "Câu hỏi & Research Gap", en: "Questions & Gap" },
  "search-boolean": { vi: "Từ khóa & Boolean", en: "Keywords & Boolean" },
  synthesis: { vi: "Tổng hợp tài liệu", en: "Literature Synthesis" },
  "methods-code": { vi: "Phương pháp & Code", en: "Methods & Code" },
  qualitative: { vi: "Phân tích định tính", en: "Qualitative Coding" },
  "writing-edit": { vi: "Biên tập học thuật", en: "Academic Editing" },
  "peer-review": { vi: "Phản biện & Nộp bài", en: "Peer Review & Response" },
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "ideation",
    number: "01",
    titleVi: "Ý tưởng & Khoảng trống nghiên cứu",
    titleEn: "Ideation & Research Gap Framing",
    shortTitleVi: "Ý tưởng & Gap",
    shortTitleEn: "Ideation & Gap",
    summaryVi:
      "Dùng AI như một đối tác phản biện (sparring partner) để mở rộng góc nhìn, phân rã khung PCC/PICO và stress-test câu hỏi nghiên cứu trước khi chốt đề tài.",
    summaryEn:
      "Use AI as a critical sparring partner to broaden perspectives, decompose PCC/PICO frameworks, and stress-test research questions before locking the proposal.",
    greenTasksVi: [
      "Phân rã chủ đề theo khung PICO, PCC hoặc TCCM để xác định biên phạm vi nghiên cứu.",
      "Đề xuất các lý thuyết nền (Theoretical Lens) có thể đối chiếu và so sánh.",
      "Liệt kê các từ đồng nghĩa, thuật ngữ liên ngành và khái niệm gần nghĩa (construct overlap).",
    ],
    greenTasksEn: [
      "Decompose a topic into PICO, PCC, or TCCM frameworks to clarify study boundaries.",
      "Brainstorm competing theoretical lenses to compare and contrast.",
      "Generate synonyms, cross-disciplinary terminology, and adjacent constructs to check overlap.",
    ],
    amberTasksVi: [
      "Nhờ AI gợi ý khoảng trống nghiên cứu (Research Gap) — bắt buộc đối chiếu lại bằng Scopus/WoS.",
      "Phác thảo mô hình khái niệm và giả thuyết ban đầu — phải tự kiểm chứng cơ chế nhân quả.",
    ],
    amberTasksEn: [
      "Asking AI to suggest research gaps — always verify empirically in Scopus/Web of Science.",
      "Drafting initial conceptual models and hypotheses — verify causal mechanisms yourself.",
    ],
    redTasksVi: [
      "Khẳng định một đề tài 'chưa ai từng nghiên cứu' chỉ dựa trên trả lời của chatbot.",
      "Sao chép nguyên văn khung lý thuyết do AI sinh ra mà chưa đọc các bài báo gốc (seminal papers).",
    ],
    redTasksEn: [
      "Claiming 'no prior study exists' solely on the basis of an LLM response.",
      "Copying AI-generated theoretical frameworks without reading the seminal primary papers.",
    ],
    recommendedToolIds: ["consensus", "elicit", "claude", "chatgpt"],
    ecosystemLinks: [
      {
        labelVi: "Thực hành đa khung PCC/PICO/CIMO (Research Lab)",
        labelEn: "Practice Frameworks (Research Lab)",
        href: "/research-lab/frameworks",
      },
      {
        labelVi: "Tra cứu Research Gap trong Từ điển",
        labelEn: "Look up Research Gap in Dictionary",
        href: "/tra-cuu-tu-dien?term=research-gap",
      },
    ],
  },
  {
    id: "literature",
    number: "02",
    titleVi: "Tổng quan tài liệu & Sàng lọc",
    titleEn: "Literature Discovery & Screening",
    shortTitleVi: "Tổng quan & Sàng lọc",
    shortTitleEn: "Literature & Screening",
    summaryVi:
      "Kết hợp công cụ tìm kiếm học thuật có gắn DOI thật, bản đồ trích dẫn và học máy bán tự động (ASReview) để tăng tốc tìm bài mà vẫn tái lập được theo PRISMA 2020.",
    summaryEn:
      "Combine DOI-grounded discovery engines, citation mapping, and active-learning screening (ASReview) to accelerate reviews while staying PRISMA-2020 reproducible.",
    greenTasksVi: [
      "Xây dựng và kiểm lỗi ngoặc/toán tử cho chuỗi Boolean trên Scopus (TITLE-ABS-KEY) và WoS (TS).",
      "Mở rộng mạng lưới tài liệu từ 3–5 bài hạt giống (seed papers) bằng bản đồ trích dẫn.",
      "Dùng NotebookLM hoặc Zotero để truy vấn trực tiếp trên tập file PDF thật do chính bạn tải về.",
      "Ghi nhật ký tìm kiếm và quy trình sàng lọc có sự hỗ trợ của công cụ theo chuẩn PRISMA-S.",
    ],
    greenTasksEn: [
      "Draft and debug Boolean query syntax (parentheses, proximity operators) for Scopus and WoS.",
      "Snowball forward and backward citations from 3–5 verified seed papers.",
      "Use NotebookLM or Zotero to interrogate your own curated library of verified PDFs.",
      "Document AI-assisted search and screening logs transparently under PRISMA-S.",
    ],
    amberTasksVi: [
      "Trích xuất bảng tổng hợp (Synthesis Matrix) từ PDF — bắt buộc kiểm tra số liệu mẫu, p-value và phát hiện gốc.",
      "Sử dụng AI để hỗ trợ gắn nhãn ban đầu khi sàng lọc tiêu đề/tóm tắt (cần người kiểm định mẫu chéo).",
    ],
    amberTasksEn: [
      "Extracting Synthesis Matrix tables from PDFs — manually verify sample sizes, p-values, and findings.",
      "Using AI-assisted prioritization during title/abstract screening (validate with human dual-review).",
    ],
    redTasksVi: [
      "Chép trực tiếp danh mục tài liệu tham khảo do LLM tổng quát sinh ra mà không kiểm tra DOI/ISSN.",
      "Thay thế hoàn toàn việc tìm kiếm hệ thống trên CSDL học thuật bằng câu trả lời của Perplexity/ChatGPT.",
    ],
    redTasksEn: [
      "Pasting bibliography entries generated by general-purpose LLMs without verifying DOI/ISSN.",
      "Replacing systematic database searches (Scopus/WoS) with chatbot summaries.",
    ],
    recommendedToolIds: [
      "semantic-scholar",
      "scite",
      "connected-papers",
      "research-rabbit",
      "litmaps",
      "asreview",
      "notebooklm",
      "zotero",
    ],
    ecosystemLinks: [
      {
        labelVi: "Thực hành chuỗi Boolean & Seed Check (Research Lab)",
        labelEn: "Practice Boolean & Seed Check (Research Lab)",
        href: "/research-lab/boolean",
      },
      {
        labelVi: "Khử trùng & PRISMA 2020 SVG (Research Lab)",
        labelEn: "Deduplication & PRISMA 2020 SVG (Research Lab)",
        href: "/research-lab/data-prisma",
      },
    ],
  },
  {
    id: "methods",
    number: "03",
    titleVi: "Thiết kế phương pháp & Phân tích dữ liệu",
    titleEn: "Methods Design & Data Analysis",
    shortTitleVi: "Phương pháp & Dữ liệu",
    shortTitleEn: "Methods & Data",
    summaryVi:
      "AI phát huy sức mạnh rõ rệt nhất khi hỗ trợ viết, tối ưu và gỡ lỗi mã lệnh thống kê (R, Python, Stata, Mplus), nhưng mọi diễn giải thống kê phải do tác giả chịu trách nhiệm.",
    summaryEn:
      "AI shines when writing, refactoring, and debugging statistical code (R, Python, Stata, Mplus), yet every analytical decision and interpretation remains the author's responsibility.",
    greenTasksVi: [
      "Viết, tối ưu và gỡ lỗi script R, Python, Stata, SPSS syntax hoặc Mplus để làm sạch và trực quan hóa dữ liệu.",
      "Giải thích thông báo lỗi, cú pháp kiểm định độ vững (robustness checks) và chuẩn báo cáo bảng biểu.",
      "Xây dựng bộ kiểm thử tái lập (reproducibility script) và chú thích mã nguồn.",
    ],
    greenTasksEn: [
      "Write, refactor, and debug R, Python, Stata, SPSS syntax, or Mplus scripts for cleaning and plotting.",
      "Explain statistical error messages, robustness-check syntax, and table formatting conventions.",
      "Document code thoroughly for replication packages and supplementary appendices.",
    ],
    amberTasksVi: [
      "Hỗ trợ mã hóa sơ bộ dữ liệu định tính (1st-order codes) — chỉ dùng dữ liệu đã ẩn danh và phải kiểm định lại.",
      "Kiểm tra danh sách kiểm định giả định (nội sinh, phương sai thay đổi, đa cộng tuyến, HTMT).",
    ],
    amberTasksEn: [
      "Assisting initial qualitative coding — only on de-identified transcripts and always human-verified.",
      "Checking assumption-test checklists (endogeneity, heteroskedasticity, multicollinearity, HTMT).",
    ],
    redTasksVi: [
      "Tạo dữ liệu khảo sát giả / dữ liệu tổng hợp để thay thế dữ liệu thực nghiệm mà không khai báo.",
      "Tải dữ liệu cá nhân nhạy cảm, phỏng vấn chưa ẩn danh (chưa được IRB/người tham gia đồng ý) lên AI công khai.",
      "Sao chép diễn giải kết quả thống kê mà không tự chạy lại code và kiểm tra bảng output gốc.",
    ],
    redTasksEn: [
      "Fabricating survey or synthetic responses to substitute for empirical data collection.",
      "Uploading identifiable interviews or confidential datasets to public AI tools without IRB clearance.",
      "Reporting AI-written statistical interpretations without executing and checking the raw output.",
    ],
    recommendedToolIds: ["claude", "chatgpt", "gemini", "zotero"],
    ecosystemLinks: [
      {
        labelVi: "Khám phá Kho Dữ liệu Mở (/data)",
        labelEn: "Explore Open Research Datasets (/data)",
        href: "/data",
      },
      {
        labelVi: "Tra cứu ngưỡng Endogeneity & HTMT",
        labelEn: "Check Endogeneity & HTMT Cutoffs",
        href: "/tra-cuu-tu-dien?term=endogeneity",
      },
    ],
  },
  {
    id: "writing",
    number: "04",
    titleVi: "Viết & Biên tập học thuật",
    titleEn: "Academic Writing & Editing",
    shortTitleVi: "Viết & Biên tập",
    shortTitleEn: "Writing & Editing",
    summaryVi:
      "Sử dụng AI để nâng chất lượng diễn đạt, tính mạch lạc và chuẩn hóa ngữ pháp tiếng Anh học thuật cho bản thảo do chính bạn lập luận — tuyệt đối không giao phó tư duy gốc.",
    summaryEn:
      "Use AI to sharpen clarity, coherence, and academic English grammar on your own drafts — never outsource original scholarly argumentation.",
    greenTasksVi: [
      "Chỉnh sửa ngữ pháp, chính tả, câu bị động/chủ động và độ súc tích cho bản nháp do bạn tự viết.",
      "Rà soát tính nhất quán thuật ngữ song ngữ Việt–Anh trong toàn bộ luận văn/bài báo.",
      "Cải thiện sự chuyển ý giữa các đoạn văn và định dạng bảng biểu, chú thích theo APA 7th.",
    ],
    greenTasksEn: [
      "Proofread grammar, phrasing, conciseness, and academic tone on author-written drafts.",
      "Check terminology consistency across sections and bilingual abstracts.",
      "Improve paragraph transitions and format tables/captions under APA 7th style.",
    ],
    amberTasksVi: [
      "Dịch bản nháp tiếng Việt sang tiếng Anh học thuật — cần đọc lại để tránh lệch nghĩa thuật ngữ chuyên ngành.",
      "Tóm tắt đoạn thảo luận dài thành bullet tóm tắt hoặc viết bản nháp Abstract (kiểm tra lại số liệu từng chữ).",
    ],
    amberTasksEn: [
      "Translating Vietnamese drafts into academic English — audit every specialized construct term.",
      "Condensing long discussion drafts or drafting abstracts — double-check every empirical figure.",
    ],
    redTasksVi: [
      "Yêu cầu AI viết toàn bộ phần Thảo luận (Discussion), Đóng góp lý thuyết hoặc Kết luận.",
      "Dùng công cụ 'paraphrase né AI detector' làm sai lệch thuật ngữ và mất dấu vết trích dẫn gốc.",
    ],
    redTasksEn: [
      "Generating entire Discussion, Theoretical Contributions, or Conclusion sections with AI.",
      "Running text through 'humanizer' tools to evade AI detectors, which corrupts scholarly accuracy.",
    ],
    recommendedToolIds: ["writefull", "paperpal", "claude", "chatgpt", "gemini"],
    ecosystemLinks: [
      {
        labelVi: "Chuẩn hóa thuật ngữ trong Từ điển",
        labelEn: "Standardize Terms in Dictionary",
        href: "/tra-cuu-tu-dien",
      },
    ],
  },
  {
    id: "review",
    number: "05",
    titleVi: "Phản biện giả lập & Nộp bài",
    titleEn: "Simulated Peer Review & Submission",
    shortTitleVi: "Phản biện & Nộp bài",
    shortTitleEn: "Review & Submission",
    summaryVi:
      "Trước khi gửi tạp chí, hãy dùng AI đóng vai 'Reviewer 2' khắt khe để soi lỗ hổng lập luận và lập cấu trúc bảng phản hồi phản biện (Response to Reviewers) chuyên nghiệp.",
    summaryEn:
      "Before submission, simulate a rigorous 'Reviewer 2' to stress-test logical gaps and organize polite, point-by-point Response to Reviewers tables.",
    greenTasksVi: [
      "Kiểm tra tính logic giữa Câu hỏi nghiên cứu – Giả thuyết – Phương pháp – Kết quả – Kết luận.",
      "Phác thảo dàn ý phản hồi phản biện (Response to Reviewers) lịch sự, rõ ràng và có cấu trúc bảng.",
      "Soát lỗi trước khi nộp (cover letter, highlights, danh mục bảng/hình, định dạng tạp chí).",
    ],
    greenTasksEn: [
      "Audit internal alignment across Research Questions, Hypotheses, Methods, Results, and Conclusions.",
      "Structure polite, point-by-point Response to Reviewers tables.",
      "Run pre-submission checklists (cover letter, highlights, table/figure callouts).",
    ],
    amberTasksVi: [
      "Giả lập câu hỏi phản biện khắt khe (mock review) — tự đánh giá ý kiến nào thực sự có giá trị khoa học.",
      "Gợi ý danh sách tạp chí phù hợp — luôn xác minh lại trên cổng Thẩm định Tạp chí để tránh Discontinued/Hijacked.",
    ],
    amberTasksEn: [
      "Running mock peer reviews — apply your own disciplinary judgment to filter valid critiques.",
      "Soliciting journal suggestions — always verify status in the Journal Integrity Verifier.",
    ],
    redTasksVi: [
      "Tải bản thảo của người khác mà bạn đang nhận phản biện (confidential peer review) lên bất kỳ AI công khai nào.",
      "Dùng AI viết toàn bộ nhận xét phản biện rồi gửi cho ban biên tập như đánh giá chuyên môn của mình.",
    ],
    redTasksEn: [
      "Uploading a confidential manuscript under peer review into any public generative AI tool.",
      "Submitting an AI-written peer-review report to an editor as your own scholarly evaluation.",
    ],
    recommendedToolIds: ["claude", "chatgpt", "paperpal", "writefull"],
    ecosystemLinks: [
      {
        labelVi: "Thẩm định & Chọn tạp chí (/tap-chi)",
        labelEn: "Verify Target Journals (/tap-chi)",
        href: "/tap-chi",
      },
    ],
  },
  {
    id: "ethics",
    number: "06",
    titleVi: "Minh bạch hóa & Đạo đức công bố",
    titleEn: "Transparency & Publication Ethics",
    shortTitleVi: "Minh bạch & Đạo đức",
    shortTitleEn: "Ethics & Disclosure",
    summaryVi:
      "Mọi tạp chí Q1 và tổ chức xuất bản quốc tế (COPE, ICMJE, Elsevier, Springer Nature, Wiley) đều yêu cầu không ghi AI làm tác giả và khai báo minh bạch mục đích sử dụng.",
    summaryEn:
      "Leading Q1 journals and ethics bodies (COPE, ICMJE, Elsevier, Springer Nature, Wiley) uniformly forbid AI authorship and require transparent disclosure.",
    greenTasksVi: [
      "Soạn tuyên bố AI Disclosure đúng vị trí và văn phong yêu cầu của nhà xuất bản.",
      "Trích dẫn chính xác công cụ AI (nếu đưa vào nội dung học thuật) theo chuẩn APA 7th.",
      "Lưu lại lịch sử prompt và phiên bản công cụ đã dùng (audit trail) khi cần giải trình.",
    ],
    greenTasksEn: [
      "Draft an accurate AI Disclosure statement in the publisher's required section.",
      "Cite AI tools properly under APA 7th when referenced as substantive content or software.",
      "Retain a concise prompt and tool-version log (audit trail) for editorial transparency.",
    ],
    amberTasksVi: [
      "Kiểm tra chính sách riêng của từng tạp chí (một số tạp chí có quy định chặt hơn chính sách chung của NXB).",
      "Lưu ý quy định khai báo AI đối với luận văn/luận án của từng trường đại học.",
    ],
    amberTasksEn: [
      "Checking journal-specific author guidelines (some journals enforce stricter rules than their publisher).",
      "Confirming institutional AI-disclosure rules for theses and dissertations.",
    ],
    redTasksVi: [
      "Liệt kê ChatGPT/Claude/Gemini hoặc bất kỳ công cụ AI nào làm đồng tác giả (co-author).",
      "Che giấu việc sử dụng AI tạo sinh để phân tích, sinh nội dung hoặc chỉnh sửa hình ảnh khi tạp chí yêu cầu khai báo.",
    ],
    redTasksEn: [
      "Listing ChatGPT, Claude, Gemini, or any AI tool as a co-author.",
      "Omitting required disclosures of generative AI use in writing, analysis, or figure creation.",
    ],
    recommendedToolIds: ["scite", "zotero", "perplexity"],
    ecosystemLinks: [
      {
        labelVi: "Mở Trình tạo Khai báo AI",
        labelEn: "Open AI Disclosure Builder",
        href: "/ai-nghien-cuu/khai-bao",
      },
      {
        labelVi: "Đọc cẩm nang Kiểm chứng trích dẫn",
        labelEn: "Read Citation Verification Guide",
        href: "/ai-nghien-cuu/cam-nang",
      },
    ],
  },
];

export const AI_TOOLS: AiToolItem[] = [
  {
    id: "elicit",
    name: "Elicit",
    url: "https://elicit.com",
    category: "literature",
    stageIds: ["ideation", "literature"],
    pricing: "freemium",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Không dùng dữ liệu tài liệu tải lên để huấn luyện mô hình công khai trên các gói trả phí/enterprise.",
    dataPrivacyEn: "Paid/institutional plans exclude uploaded papers from public model training.",
    summaryVi:
      "Trợ lý tổng quan tài liệu truy xuất trực tiếp từ cơ sở dữ liệu Semantic Scholar, tự động trích xuất bảng tổng hợp (cỡ mẫu, phương pháp, phát hiện chính).",
    summaryEn:
      "Literature review assistant grounded in Semantic Scholar that extracts structured tables (sample size, methods, key findings).",
    strengthsVi: [
      "Trích xuất bảng ma trận từ nhiều bài báo rất nhanh.",
      "Mọi kết quả đều liên kết ngược về bài báo gốc có DOI/Semantic Scholar ID.",
    ],
    strengthsEn: [
      "Rapidly extracts structured synthesis columns across multiple papers.",
      "Every row links back to real papers with DOIs or Semantic Scholar records.",
    ],
    caveatsVi: [
      "Phủ tốt nhất trên nhóm bài Open Access; nhiều bài kinh tế/quản trị sau tường phí chỉ đọc được abstract.",
      "Cần kiểm tra thủ công các con số hệ số hồi quy và p-value trong bảng tự động.",
    ],
    caveatsEn: [
      "Strongest coverage on Open Access papers; paywalled studies may only expose abstracts.",
      "Always manually double-check extracted coefficients, sample sizes, and p-values.",
    ],
    bestForVi: "Khởi tạo Synthesis Matrix và sàng lọc nhanh 20–50 bài nền tảng.",
    bestForEn: "Bootstrapping Synthesis Matrices and screening 20–50 foundational papers.",
  },
  {
    id: "consensus",
    name: "Consensus",
    url: "https://consensus.app",
    category: "literature",
    stageIds: ["ideation", "literature"],
    pricing: "freemium",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Chỉ truy vấn trên kho bài báo đã xuất bản; không nên nhập dữ liệu mật chưa công bố.",
    dataPrivacyEn: "Searches published literature; avoid pasting confidential unpublished data.",
    summaryVi:
      "Công cụ tìm kiếm học thuật dạng câu hỏi Có/Không/Bằng chứng, cung cấp chỉ số Consensus Meter tổng hợp mức độ đồng thuận của tài liệu thực nghiệm.",
    summaryEn:
      "Question-based academic search engine featuring a Consensus Meter summarizing agreement across empirical studies.",
    strengthsVi: [
      "Phù hợp để kiểm tra nhanh giả thuyết hoặc mối quan hệ giữa 2 biến nghiên cứu.",
      "Mỗi nhận định gắn trực tiếp với trích dẫn bài báo thật.",
    ],
    strengthsEn: [
      "Great for quickly checking empirical consensus on a specific hypothesis or relationship.",
      "Claims link directly to real peer-reviewed studies.",
    ],
    caveatsVi: [
      "Không thay thế được quy trình tìm kiếm có hệ thống (SLR) trên Scopus/WoS.",
      "Consensus Meter có thể nhạy với cách đặt câu hỏi và thiếu bối cảnh vùng miền (ví dụ Việt Nam).",
    ],
    caveatsEn: [
      "Does not substitute for systematic database searches in Scopus or Web of Science.",
      "Consensus Meter is sensitive to query phrasing and may under-represent regional contexts.",
    ],
    bestForVi: "Thử nghiệm nhanh hướng bằng chứng thực nghiệm ở bước hình thành đề tài.",
    bestForEn: "Quick evidence checks during topic ideation and hypothesis scoping.",
  },
  {
    id: "scite",
    name: "Scite.ai",
    url: "https://scite.ai",
    category: "literature",
    stageIds: ["literature", "ethics"],
    pricing: "edu",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Hỗ trợ tài khoản trường đại học/tổ chức; có chính sách bảo mật doanh nghiệp rõ ràng.",
    dataPrivacyEn: "Offers institutional licensing with clear academic privacy commitments.",
    summaryVi:
      "Nền tảng Smart Citations phân loại các trích dẫn thành: Ủng hộ (Supporting), Phản bác (Contrasting) và Đề cập (Mentioning), giúp phát hiện bài báo đã bị rút (Retracted).",
    summaryEn:
      "Smart Citations platform classifying citations as Supporting, Contrasting, or Mentioning, and flagging retracted papers.",
    strengthsVi: [
      "Phát hiện nhanh tranh luận học thuật và kết quả không lặp lại được.",
      "Kiểm tra trạng thái retracted/corrected của tài liệu tham khảo trước khi nộp bài.",
    ],
    strengthsEn: [
      "Surfaces scholarly disagreements and replication failures quickly.",
      "Checks retraction and correction notices on your reference list before submission.",
    ],
    caveatsVi: [
      "Hầu hết tính năng chuyên sâu yêu cầu gói trả phí hoặc tài khoản thư viện trường.",
    ],
    caveatsEn: [
      "Full Smart Citation history and Assistant features generally require a paid or library subscription.",
    ],
    bestForVi: "Kiểm chứng độ tin cậy nguồn trích dẫn và tìm bằng chứng trái chiều cho phần Thảo luận.",
    bestForEn: "Auditing reference integrity and locating contrasting evidence for Discussions.",
  },
  {
    id: "semantic-scholar",
    name: "Semantic Scholar",
    url: "https://www.semanticscholar.org",
    category: "literature",
    stageIds: ["literature"],
    pricing: "free",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Nền tảng phi lợi nhuận của Allen Institute for AI; tra cứu công khai miễn phí.",
    dataPrivacyEn: "Free public research engine maintained by the Allen Institute for AI.",
    summaryVi:
      "Cơ sở dữ liệu học thuật miễn phí tích hợp AI tóm tắt TL;DR một câu, trích dẫn có ảnh hưởng cao (Highly Influential Citations) và API mở.",
    summaryEn:
      "Free AI-powered academic search index featuring TL;DR summaries, Highly Influential Citations, and an open API.",
    strengthsVi: [
      "Miễn phí hoàn toàn, dữ liệu DOI/BibTeX sạch và đáng tin cậy.",
      "Dùng làm nguồn hạt giống chuẩn để kết nối với Connected Papers hoặc Elicit.",
    ],
    strengthsEn: [
      "Completely free with clean DOI and BibTeX metadata.",
      "Ideal backbone for seeding citation-mapping tools like Connected Papers.",
    ],
    caveatsVi: [
      "Không cung cấp chỉ số phân vị Q1–Q4 hay trạng thái Scopus/WoS (cần kiểm tra thêm ở cổng Tạp chí).",
    ],
    caveatsEn: [
      "Does not show Scopus/WoS indexing or quartile rankings (verify separately in our Journal Verifier).",
    ],
    bestForVi: "Tra cứu nhanh nguồn gốc, kiểm tra DOI và lấy hạt giống cho bản đồ trích dẫn.",
    bestForEn: "Fast DOI verification and discovering seminal seed papers.",
  },
  {
    id: "connected-papers",
    name: "Connected Papers",
    url: "https://www.connectedpapers.com",
    category: "citation-map",
    stageIds: ["literature"],
    pricing: "freemium",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Chỉ xử lý metadata bài báo công khai qua DOI/tiêu đề.",
    dataPrivacyEn: "Operates exclusively on public bibliographic metadata via DOI or title.",
    summaryVi:
      "Trực quan hóa mạng lưới các bài báo tương đồng về nội dung trích dẫn (co-citation & bibliographic coupling) từ một bài báo gốc.",
    summaryEn:
      "Visualizes graphs of semantically related papers using co-citation and bibliographic coupling from a single seed paper.",
    strengthsVi: [
      "Nhìn rõ ngay các bài Prior Works (nền tảng) và Derivative Works (phát triển tiếp theo).",
      "Giao diện trực quan, dễ làm quen cho nghiên cứu sinh và sinh viên làm khóa luận.",
    ],
    strengthsEn: [
      "Instantly highlights Prior Works and Derivative Works around a core paper.",
      "Intuitive graph view well-suited for graduate students and thesis writers.",
    ],
    caveatsVi: [
      "Gói miễn phí giới hạn số lượng đồ thị tạo mới mỗi tháng.",
    ],
    caveatsEn: [
      "Free tier caps the number of new citation graphs generated per month.",
    ],
    bestForVi: "Quét nhanh các công trình kinh điển và hướng mới từ 1 bài báo chuẩn.",
    bestForEn: "Visualizing prior foundations and derivative work from a key seed article.",
  },
  {
    id: "research-rabbit",
    name: "ResearchRabbit",
    url: "https://www.researchrabbit.ai",
    category: "citation-map",
    stageIds: ["literature"],
    pricing: "free",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Đồng bộ hai chiều với Zotero để quản lý bộ sưu tập cá nhân.",
    dataPrivacyEn: "Two-way synchronization with Zotero for personal literature collections.",
    summaryVi:
      "Ứng dụng bản đồ trích dẫn miễn phí ('Spotify cho bài báo'), cho phép xây bộ sưu tập, theo dõi tác giả và nhận gợi ý bài mới định kỳ.",
    summaryEn:
      "Free citation-mapping workspace that tracks collections, authors, and alerts you to newly published related studies.",
    strengthsVi: [
      "Đồng bộ mượt mà với Zotero và hỗ trợ nhiều bài hạt giống cùng lúc.",
      "Chế độ Timeline giúp nhìn rõ sự tiến hóa của chủ đề theo năm.",
    ],
    strengthsEn: [
      "Seamless Zotero sync and multi-seed collection discovery.",
      "Timeline view reveals how a research stream evolved over time.",
    ],
    caveatsVi: [
      "Metadata phụ thuộc nguồn mở (Semantic Scholar/OpenAlex), đôi khi thiếu bài từ tạp chí trong nước.",
    ],
    caveatsEn: [
      "Relies on open metadata indexes, so some regional/non-English journals may be missing.",
    ],
    bestForVi: "Quản lý danh mục tài liệu sống cho luận án tiến sĩ và đề tài dài hạn.",
    bestForEn: "Maintaining living literature collections for dissertations and long-term projects.",
  },
  {
    id: "litmaps",
    name: "Litmaps",
    url: "https://www.litmaps.com",
    category: "citation-map",
    stageIds: ["literature"],
    pricing: "freemium",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Lưu trữ danh mục trích dẫn; không tải lên dữ liệu khảo sát nhạy cảm.",
    dataPrivacyEn: "Stores bibliographic lists; not intended for sensitive empirical datasets.",
    summaryVi:
      "Bản đồ trích dẫn theo trục thời gian và số lượt trích dẫn, hỗ trợ xuất file BibTeX và thiết lập cảnh báo bài mới theo chủ đề.",
    summaryEn:
      "Chronological citation mapping plotted by publication date and citation count, with BibTeX export and literature alerts.",
    strengthsVi: [
      "Cấu trúc trục X (năm) – Y (lượt trích dẫn) rất trực quan để giải thích lịch sử nghiên cứu.",
      "Có thể nhập trực tiếp file RIS/BibTeX từ Scopus/WoS.",
    ],
    strengthsEn: [
      "Year-by-citation layout clearly communicates the evolution of a field.",
      "Imports RIS/BibTeX exports directly from Scopus or Web of Science.",
    ],
    caveatsVi: [
      "Một số tính năng lọc sâu và theo dõi nhiều dự án yêu cầu bản trả phí.",
    ],
    caveatsEn: [
      "Advanced filtering and multiple monitored collections require a paid plan.",
    ],
    bestForVi: "Vẽ sơ đồ tiến hóa tài liệu và theo dõi bài mới hàng tuần.",
    bestForEn: "Mapping literature evolution and monitoring new publications automatically.",
  },
  {
    id: "asreview",
    name: "ASReview LAB",
    url: "https://asreview.nl",
    category: "screening",
    stageIds: ["literature"],
    pricing: "free",
    citationReliability: "grounded-source",
    dataPrivacyVi: "Chạy cục bộ (local) 100% trên máy tính của bạn — bảo mật tuyệt đối dữ liệu tổng quan.",
    dataPrivacyEn: "Runs 100% locally on your machine — complete privacy for screening files.",
    summaryVi:
      "Phần mềm mã nguồn mở dùng Học máy chủ động (Active Learning) hỗ trợ sàng lọc tiêu đề và tóm tắt (Title/Abstract Screening) cho SLR/Scoping Review.",
    summaryEn:
      "Open-source active-learning software designed specifically to prioritize title/abstract screening in systematic and scoping reviews.",
    strengthsVi: [
      "Miễn phí, mã nguồn mở, được chấp nhận rộng rãi bởi nhiều tạp chí Q1 khi khai báo đúng quy trình.",
      "Con người vẫn là người ra quyết định bao gồm/loại trừ từng bài (Human-in-the-loop thực thụ).",
    ],
    strengthsEn: [
      "Open source, transparent, and widely accepted in Q1 systematic reviews when properly reported.",
      "Keeps human reviewers in full control of every inclusion/exclusion decision.",
    ],
    caveatsVi: [
      "Cần cài đặt Python trên máy; phải xác định rõ quy tắc dừng (stopping criterion) trước khi chạy.",
    ],
    caveatsEn: [
      "Requires local Python setup and a pre-specified stopping criterion documented in your protocol.",
    ],
    bestForVi: "Sàng lọc bộ dữ liệu lớn từ 500 đến 10.000+ bài từ Scopus/WoS.",
    bestForEn: "Screening large Scopus/WoS exports (500–10,000+ records) reproducibly.",
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    url: "https://notebooklm.google",
    category: "reading-pdf",
    stageIds: ["literature", "writing"],
    pricing: "free",
    citationReliability: "grounded-source",
    dataPrivacyVi: "Tài khoản Workspace/Enterprise và quy định mặc định không dùng nội dung notebook để huấn luyện lại mô hình.",
    dataPrivacyEn: "Notebooks stay grounded in your uploads and are not used to train foundation models under standard terms.",
    summaryVi:
      "Trợ lý đọc và đối chiếu tài liệu của Google chỉ trả lời dựa trên chính các file PDF/nguồn bạn tải lên (Source-grounded RAG), kèm trích dẫn số trang/đoạn cụ thể.",
    summaryEn:
      "Google's source-grounded research notebook that answers exclusively from your uploaded PDFs with inline passage citations.",
    strengthsVi: [
      "Giảm mạnh rủi ro bịa nguồn (hallucination) vì mọi câu trả lời đều bấm vào để xem đúng đoạn gốc trong PDF.",
      "Rất mạnh khi so sánh khái niệm, phương pháp và kết quả giữa 10–30 bài báo bạn đã tuyển chọn.",
    ],
    strengthsEn: [
      "Substantially lowers hallucination risk with clickable citations directly inside your PDFs.",
      "Excellent for comparing constructs, methods, and findings across 10–30 curated articles.",
    ],
    caveatsVi: [
      "Chất lượng đầu ra phụ thuộc hoàn toàn vào chất lượng tập PDF bạn đưa vào.",
      "Không nên tải phỏng vấn thô chứa thông tin định danh cá nhân chưa ẩn danh.",
    ],
    caveatsEn: [
      "Output quality is bounded by the papers you upload.",
      "Avoid uploading raw identifiable interview transcripts without IRB approval.",
    ],
    bestForVi: "Đọc sâu, đối chiếu lập luận giữa các bài báo đã tải về máy.",
    bestForEn: "Deep reading and cross-paper comparison on verified PDF libraries.",
  },
  {
    id: "zotero",
    name: "Zotero (+ AI Plugins)",
    url: "https://www.zotero.org",
    category: "reading-pdf",
    stageIds: ["literature", "ethics"],
    pricing: "free",
    citationReliability: "verified-doi",
    dataPrivacyVi: "Lưu trữ thư viện gốc tại máy cục bộ; bạn kiểm soát khóa API nếu dùng plugin AI bên thứ ba.",
    dataPrivacyEn: "Local-first reference library; you control API keys if attaching third-party AI plugins.",
    summaryVi:
      "Trình quản lý tài liệu tham khảo mã nguồn mở chuẩn mực, có thể mở rộng với các plugin đọc/tóm tắt PDF (như Aria/Zotero GPT) mà vẫn giữ dữ liệu trích dẫn chuẩn.",
    summaryEn:
      "Open-source reference manager that pairs authoritative citation metadata with optional AI reading/annotation plugins.",
    strengthsVi: [
      "Bảo toàn 100% tính chuẩn xác của siêu dữ liệu trích dẫn (DOI, volume, issue, pages).",
      "Tích hợp trực tiếp với Word, Google Docs, Overleaf và ResearchRabbit.",
    ],
    strengthsEn: [
      "Preserves authoritative DOI, volume, issue, and page metadata.",
      "Integrates natively with Word, Google Docs, Overleaf, and ResearchRabbit.",
    ],
    caveatsVi: [
      "Nếu dùng plugin bên thứ ba gửi PDF ra API ngoài, hãy kiểm tra điều khoản bảo mật của nhà cung cấp API.",
    ],
    caveatsEn: [
      "Review API provider data-retention policies before enabling third-party PDF summarization plugins.",
    ],
    bestForVi: "Quản lý trích dẫn gốc chuẩn xác và gắn kết suốt vòng đời nghiên cứu.",
    bestForEn: "Authoritative reference management across the full research lifecycle.",
  },
  {
    id: "writefull",
    name: "Writefull",
    url: "https://www.writefull.com",
    category: "writing",
    stageIds: ["writing", "review"],
    pricing: "freemium",
    citationReliability: "grounded-source",
    dataPrivacyVi: "Được thiết kế chuyên biệt cho bản thảo học thuật (thuộc Digital Science) với cam kết bảo mật văn bản không lưu giữ để huấn luyện chung.",
    dataPrivacyEn: "Purpose-built for academic manuscripts (Digital Science) with privacy controls for unpublished text.",
    summaryVi:
      "Công cụ biên tập ngôn ngữ tiếng Anh học thuật được huấn luyện trên hàng triệu bài báo khoa học, tích hợp trực tiếp trên Word và Overleaf.",
    summaryEn:
      "Academic English proofreading and phrasing assistant trained on peer-reviewed literature, integrated into Word and Overleaf.",
    strengthsVi: [
      "Gợi ý cụm từ học thuật tự nhiên (Academizer, Language Search) đúng văn phong Q1.",
      "Phù hợp đặc biệt với tác giả Việt Nam khi cần biên tập mà vẫn giữ nguyên cấu trúc lập luận gốc.",
    ],
    strengthsEn: [
      "Suggests field-appropriate academic phrasing directly inside Word and Overleaf.",
      "Well-suited for non-native English authors polishing clarity without altering arguments.",
    ],
    caveatsVi: [
      "Bản miễn phí giới hạn số lượt chỉnh sửa nâng cao mỗi ngày.",
    ],
    caveatsEn: [
      "Free tier limits daily advanced rewrite quotas.",
    ],
    bestForVi: "Chỉnh sửa ngữ pháp, văn phong học thuật ngay trong Word/Overleaf trước khi nộp bài.",
    bestForEn: "Polishing academic English directly inside Word or Overleaf prior to submission.",
  },
  {
    id: "paperpal",
    name: "Paperpal",
    url: "https://paperpal.com",
    category: "writing",
    stageIds: ["writing", "review"],
    pricing: "freemium",
    citationReliability: "grounded-source",
    dataPrivacyVi: "Phát triển bởi Cactus Communications (Editage); hỗ trợ kiểm tra bản thảo trước khi gửi tạp chí.",
    dataPrivacyEn: "Developed by Cactus Communications (Editage) with manuscript pre-flight checks.",
    summaryVi:
      "Trợ lý biên tập & kiểm tra sẵn sàng nộp bài (Submission Readiness Check) tích hợp kiểm tra tính nhất quán bảng biểu, trích dẫn và văn phong học thuật.",
    summaryEn:
      "Academic editing and submission-readiness assistant that checks language, table consistency, and journal conventions.",
    strengthsVi: [
      "Bộ kiểm tra trước khi nộp bài rất hữu ích để phát hiện lỗi nhỏ dễ gây desk-reject.",
      "Hỗ trợ biên tập dịch thuật học thuật giữ giọng văn trang trọng.",
    ],
    strengthsEn: [
      "Pre-submission checks catch formatting and consistency issues that trigger desk rejections.",
      "Maintains formal scholarly register during language refinement.",
    ],
    caveatsVi: [
      "Một số tính năng gợi ý viết lại sâu có thể làm thay đổi sắc thái nghĩa — luôn duyệt từng dòng (Accept/Reject).",
    ],
    caveatsEn: [
      "Deep rewrite suggestions can shift technical nuance — review every tracked change manually.",
    ],
    bestForVi: "Rà soát ngôn ngữ và kỹ thuật nộp bài lần cuối cho bản thảo quốc tế.",
    bestForEn: "Final language polishing and technical pre-submission readiness checks.",
  },
  {
    id: "claude",
    name: "Claude (Anthropic)",
    url: "https://claude.ai",
    category: "coding-data",
    stageIds: ["ideation", "methods", "writing", "review"],
    pricing: "freemium",
    citationReliability: "verify-required",
    dataPrivacyVi: "Cài đặt mặc định/Pro/Team cho phép tắt huấn luyện dữ liệu; kiểm tra mục Privacy trước khi tải tài liệu nhạy cảm.",
    dataPrivacyEn: "Consumer/Team tiers provide clear opt-out/no-training controls; confirm settings before uploading drafts.",
    summaryVi:
      "LLM đa năng mạnh vượt trội về đọc hiểu văn bản dài, suy luận phản biện (Reviewer 2), phân tích định tính và viết/gỡ lỗi code R, Python, Stata.",
    summaryEn:
      "General-purpose LLM particularly strong at long-context reading, critical reasoning, qualitative coding support, and R/Python/Stata coding.",
    strengthsVi: [
      "Giữ mạch văn học thuật tự nhiên, phân tích lập luận sâu và bám sát ràng buộc prompt.",
      "Cửa sổ ngữ cảnh lớn, thuận tiện rà soát tính nhất quán giữa các chương/mục.",
    ],
    strengthsEn: [
      "Nuanced scholarly tone, deep analytical critique, and strong instruction following.",
      "Large context window suited for cross-section consistency audits.",
    ],
    caveatsVi: [
      "Vẫn có thể bịa trích dẫn (DOI/năm/tên tạp chí) nếu không cung cấp văn bản gốc trực tiếp.",
    ],
    caveatsEn: [
      "Can still hallucinate citations (DOIs, years, journals) when answering without grounded source text.",
    ],
    bestForVi: "Phản biện giả lập, gỡ lỗi code thống kê và biên tập đoạn văn bản do bạn tự viết.",
    bestForEn: "Mock peer review, statistical code debugging, and careful manuscript editing.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT (OpenAI)",
    url: "https://chatgpt.com",
    category: "coding-data",
    stageIds: ["ideation", "methods", "writing", "review"],
    pricing: "freemium",
    citationReliability: "verify-required",
    dataPrivacyVi: "Có thể tắt 'Improve the model for everyone' trong Cài đặt; tránh dán dữ liệu cá nhân/phỏng vấn mật.",
    dataPrivacyEn: "Opt out of model training in Settings; never paste identifiable or IRB-restricted participant data.",
    summaryVi:
      "Trợ lý AI đa năng phổ biến nhất, mạnh về phác thảo ý tưởng, tạo code Python/R/Stata, định dạng bảng biểu và chuyển đổi trích dẫn (BibTeX/APA).",
    summaryEn:
      "Widely adopted LLM useful for brainstorming, R/Python/Stata scripting, table formatting, and restructuring references.",
    strengthsVi: [
      "Hệ sinh thái phong phú, khả năng chạy code Python trực tiếp (Data Analysis) để vẽ biểu đồ khám phá.",
      "Hỗ trợ tốt tiếng Việt và song ngữ Anh–Việt.",
    ],
    strengthsEn: [
      "Integrated Python execution environment for quick exploratory plotting and checks.",
      "Strong bilingual English–Vietnamese capability.",
    ],
    caveatsVi: [
      "Tuyệt đối không tin tưởng trích dẫn trả về nếu chưa tự mở DOI/Google Scholar kiểm tra.",
    ],
    caveatsEn: [
      "Never trust generated citations without independently verifying each DOI or source record.",
    ],
    bestForVi: "Lập trình thống kê, kiểm tra logic ý tưởng và định dạng văn bản học thuật.",
    bestForEn: "Statistical scripting, ideation stress-testing, and formatting workflows.",
  },
  {
    id: "gemini",
    name: "Gemini (Google)",
    url: "https://gemini.google.com",
    category: "coding-data",
    stageIds: ["ideation", "methods", "writing"],
    pricing: "freemium",
    citationReliability: "verify-required",
    dataPrivacyVi: "Gói Google Workspace for Education cung cấp cam kết bảo mật cấp tổ chức cho giảng viên và sinh viên.",
    dataPrivacyEn: "Google Workspace for Education plans include enterprise-grade data protection.",
    summaryVi:
      "Mô hình đa phương thức của Google, tích hợp mượt mà với Google Docs/Sheets/Drive và cửa sổ ngữ cảnh rất lớn để đọc tài liệu dài.",
    summaryEn:
      "Google's multimodal LLM integrating cleanly with Google Docs, Sheets, and Drive with very large context capacity.",
    strengthsVi: [
      "Xử lý tốt bảng biểu, hình ảnh biểu đồ và file PDF dung lượng lớn.",
      "Thuận tiện cho nhóm nghiên cứu làm việc trên Google Workspace.",
    ],
    caveatsVi: [
      "Tương tự mọi LLM đa năng, bắt buộc xác minh độc lập mọi trích dẫn và số liệu thực nghiệm.",
    ],
    caveatsEn: [
      "As with all general LLMs, independently verify every citation and numerical claim.",
    ],
    strengthsEn: [
      "Handles long PDFs, tables, and chart interpretation effectively.",
      "Natural fit for collaborative teams working inside Google Workspace.",
    ],
    bestForVi: "Đọc lướt tài liệu dài, làm việc nhóm trên Docs/Drive và hỗ trợ code.",
    bestForEn: "Long-document exploration, Workspace collaboration, and scripting support.",
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    url: "https://www.perplexity.ai",
    category: "literature",
    stageIds: ["ideation", "literature", "ethics"],
    pricing: "freemium",
    citationReliability: "verify-required",
    dataPrivacyVi: "Nên tắt AI Data Retention trong Settings nếu tra cứu đề tài mới chưa công bố.",
    dataPrivacyEn: "Disable AI Data Retention in Settings when researching unpublished topics.",
    summaryVi:
      "Công cụ tìm kiếm kết hợp AI có gắn link nguồn web/học thuật (chế độ Academic Focus), hữu ích để định vị nhanh báo cáo chính sách, thống kê vĩ mô và hướng dẫn NXB.",
    summaryEn:
      "Answer engine with inline web citations and an Academic search mode, helpful for locating policy reports, publisher guidelines, and grey literature.",
    strengthsVi: [
      "Nhanh chóng tìm chính sách AI mới nhất của tạp chí/NXB hoặc báo cáo của World Bank, OECD.",
      "Có đường dẫn trực tiếp để bấm mở kiểm tra ngay nguồn gốc.",
    ],
    strengthsEn: [
      "Quickly finds updated publisher AI policies, World Bank/OECD reports, and official guidelines.",
      "Inline links let you jump straight to the underlying webpage to verify.",
    ],
    caveatsVi: [
      "Đôi khi tóm tắt sai lệch hoặc trộn lẫn nguồn blog với bài báo khoa học bình duyệt.",
    ],
    caveatsEn: [
      "May occasionally paraphrase inaccurately or blend non-peer-reviewed blogs with scholarly articles.",
    ],
    bestForVi: "Tìm nhanh tài liệu xám (grey literature), báo cáo chính sách và hướng dẫn chính thức.",
    bestForEn: "Locating grey literature, policy reports, and current official guidelines.",
  },
];

export const ACADEMIC_PROMPTS: AcademicPrompt[] = [
  {
    id: "pcc-framing",
    category: "gap-question",
    titleVi: "Phân rã câu hỏi nghiên cứu theo khung JBI PCC / PICO",
    titleEn: "Frame Research Question via JBI PCC / PICO",
    goalVi: "Làm rõ phạm vi tổng quan và tạo bộ từ khóa đồng nghĩa song ngữ ban đầu.",
    goalEn: "Clarify scoping review boundaries and seed an initial synonym list.",
    variables: ["[Chủ đề]", "[Ngành/Lĩnh vực]", "[Bối cảnh địa lý hoặc giai đoạn]"],
    promptVi: `Bạn là chuyên gia phương pháp tổng quan hệ thống (Scoping Review theo JBI).
Tôi đang xây dựng câu hỏi nghiên cứu về chủ đề: [Chủ đề] trong lĩnh vực [Ngành/Lĩnh vực], bối cảnh [Bối cảnh địa lý hoặc giai đoạn].

Hãy giúp tôi:
1. Đề xuất 2 phương án câu hỏi nghiên cứu theo khung PCC (Population – Concept – Context).
2. Với mỗi thành phần P, C, C, liệt kê 5–8 từ khóa tiếng Anh học thuật, từ đồng nghĩa và biến thể chính tả Anh–Mỹ.
3. Chỉ ra 3 điểm dễ bị quá rộng hoặc quá hẹp trong phạm vi câu hỏi này.

Ràng buộc bắt buộc: KHÔNG bịa tên tác giả, năm xuất bản hay DOI. Chỉ tập trung vào cấu trúc phương pháp và từ khóa.`,
    promptEn: `You are a systematic and scoping review methodologist following JBI guidelines.
I am developing a research question on: [Chủ đề] within [Ngành/Lĩnh vực], focused on [Bối cảnh địa lý hoặc giai đoạn].

Please help me:
1. Propose 2 crisp research question options structured under PCC (Population – Concept – Context).
2. For each element (P, C, C), list 5–8 scholarly English keywords, synonyms, and UK/US spelling variants.
3. Identify 3 potential scope risks (too broad, too narrow, or ambiguous constructs).

Strict constraint: Do NOT invent author names, publication years, or DOIs. Focus solely on methodological framing and terminology.`,
    verificationStepsVi: [
      "Kiểm tra xem thuật ngữ Concept có đúng tên gọi phổ biến trên các bài báo Q1 trong ngành không.",
      "Đưa bộ từ khóa sang Research Lab (/research-lab/frameworks) để rà soát và chuyển thành chuỗi Boolean.",
    ],
    verificationStepsEn: [
      "Verify each Concept keyword against terminology actually used in Q1 titles/abstracts.",
      "Move the refined terms into Research Lab (/research-lab/frameworks) to build Boolean syntax.",
    ],
    antiHallucinationNoteVi: "Chặn hoàn toàn yêu cầu trích dẫn để AI tập trung vào tư duy cấu trúc.",
    antiHallucinationNoteEn: "Explicitly blocks citation generation so the model stays focused on structure.",
  },
  {
    id: "boolean-scopus-wos",
    category: "search-boolean",
    titleVi: "Tạo & kiểm lỗi chuỗi tìm kiếm Boolean (Scopus & WoS)",
    titleEn: "Build & Debug Boolean Strings (Scopus & WoS)",
    goalVi: "Chuyển đổi danh sách từ khóa thành cú pháp chính xác, sẵn sàng ghi vào PRISMA-S.",
    goalEn: "Convert keyword groups into clean syntax ready for PRISMA-S reporting.",
    variables: ["[Nhóm từ khóa 1]", "[Nhóm từ khóa 2]", "[Nhóm từ khóa 3]", "[Khoảng cách từ, vd: 3]"],
    promptVi: `Bạn là thủ thư nghiên cứu (Academic Research Librarian) chuyên về tổng quan hệ thống.
Hãy chuyển 3 nhóm từ khóa sau thành chuỗi tìm kiếm Boolean chính xác:
- Nhóm 1 (Population): [Nhóm từ khóa 1]
- Nhóm 2 (Concept): [Nhóm từ khóa 2]
- Nhóm 3 (Context): [Nhóm từ khóa 3]

Yêu cầu đầu ra:
1. Chuỗi hoàn chỉnh cho Scopus dùng trường TITLE-ABS-KEY(...) và toán tử gần W/[Khoảng cách từ, vd: 3].
2. Chuỗi tương đương cho Web of Science dùng trường TS=(...) và toán tử gần NEAR/[Khoảng cách từ, vd: 3].
3. Giải thích ngắn các dấu ngoặc, dấu ngoặc kép và ký tự đại diện (*) để tránh lỗi cú pháp.
4. Gợi ý 2 cách thu hẹp (tăng precision) nếu số kết quả vượt quá 2.000 bài.

KHÔNG tự ước đoán số lượng bài báo trên Scopus/WoS.`,
    promptEn: `You are an Academic Research Librarian specializing in systematic literature searches.
Convert the following 3 keyword blocks into accurate Boolean search strings:
- Block 1 (Population): [Nhóm từ khóa 1]
- Block 2 (Concept): [Nhóm từ khóa 2]
- Block 3 (Context): [Nhóm từ khóa 3]

Required output:
1. Complete Scopus query using TITLE-ABS-KEY(...) and W/[Khoảng cách từ, vd: 3] proximity where appropriate.
2. Equivalent Web of Science query using TS=(...) and NEAR/[Khoảng cách từ, vd: 3].
3. Brief syntax audit of parentheses, quotation marks, and truncation (*).
4. Two concrete ways to tighten precision if results exceed 2,000 records.

Do NOT fabricate or estimate hit counts on Scopus or WoS.`,
    verificationStepsVi: [
      "Chạy thử trên Scopus/WoS và kiểm tra 5 bài hạt giống đã biết có nằm trong kết quả hay không (recall check).",
      "Ghi lại chính xác ngày chạy, bộ lọc và tổng số bản ghi vào nhật ký PRISMA-S.",
    ],
    verificationStepsEn: [
      "Test on Scopus/WoS and verify that 5 known seed papers appear in the retrieved set (recall check).",
      "Record the exact search date, filters, and hit count in your PRISMA-S log.",
    ],
    antiHallucinationNoteVi: "Cấm AI bịa con số kết quả tìm kiếm (hit count).",
    antiHallucinationNoteEn: "Prevents fabricated database hit counts.",
  },
  {
    id: "synthesis-matrix",
    category: "synthesis",
    titleVi: "Trích xuất Ma trận tổng hợp (Synthesis Matrix) từ văn bản PDF",
    titleEn: "Extract a Synthesis Matrix from Provided Text",
    goalVi: "Tóm tắt có cấu trúc nhiều bài báo mà không suy diễn ngoài văn bản được cung cấp.",
    goalEn: "Extract structured comparison rows strictly grounded in pasted article text.",
    variables: ["[Dán nội dung Abstract / Methods / Results của bài báo]"],
    promptVi: `Bạn là trợ lý nghiên cứu cẩn trọng. Chỉ sử dụng thông tin có TRỰC TIẾP trong văn bản tôi dán dưới đây. Tuyệt đối KHÔNG suy đoán hay bổ sung kiến thức bên ngoài. Nếu bài báo không nêu rõ thông tin nào, hãy ghi đúng chữ "Không báo cáo trong đoạn văn".

Văn bản bài báo:
"""
[Dán nội dung Abstract / Methods / Results của bài báo]
"""

Hãy xuất ra bảng Markdown gồm các cột:
1. Tác giả & Năm (theo đúng văn bản)
2. Mục tiêu / Câu hỏi chính
3. Lý thuyết nền (nếu có)
4. Bối cảnh & Cỡ mẫu (n)
5. Phương pháp phân tích (vd: PLS-SEM, DID, Qualitative)
6. Kết quả chính (giữ nguyên con số nếu có)
7. Hạn chế do chính tác giả nêu & Gợi ý nghiên cứu tiếp theo`,
    promptEn: `You are a meticulous research assistant. Use ONLY information stated EXPLICITLY in the excerpt provided below. Do NOT extrapolate or add outside knowledge. If an item is missing, write exactly "Not reported in excerpt."

Article excerpt:
"""
[Dán nội dung Abstract / Methods / Results của bài báo]
"""

Output a Markdown table with columns:
1. Author & Year (as stated)
2. Core Objective / RQ
3. Theoretical Lens (if stated)
4. Context & Sample Size (n)
5. Empirical Method (e.g., PLS-SEM, DID, Qualitative)
6. Key Findings (preserve exact numbers if present)
7. Author-stated Limitations & Future Directions`,
    verificationStepsVi: [
      "Đối chiếu lại cỡ mẫu n, tên phương pháp và chiều tác động (+/-) với bảng gốc trong file PDF.",
    ],
    verificationStepsEn: [
      "Cross-check sample size n, statistical method, and effect signs against the original PDF tables.",
    ],
    antiHallucinationNoteVi: "Cơ chế 'Không báo cáo trong đoạn văn' giúp giảm tối đa việc AI tự điền số liệu giả.",
    antiHallucinationNoteEn: "Explicit 'Not reported in excerpt' fallback curbs fabricated details.",
  },
  {
    id: "gap-stress-test",
    category: "gap-question",
    titleVi: "Stress-test Khoảng trống nghiên cứu (Bài test 'So What?')",
    titleEn: "Stress-Test a Research Gap ('So What?' Audit)",
    goalVi: "Phản biện lại chính khoảng trống nghiên cứu của mình trước khi viết đề cương/bài báo Q1.",
    goalEn: "Critique your proposed research gap before committing to a manuscript or proposal.",
    variables: ["[Mô tả ngắn gọn Research Gap hiện tại]", "[Đóng góp lý thuyết dự kiến]", "[Bối cảnh nghiên cứu]"],
    promptVi: `Bạn là Tổng biên tập (Editor-in-Chief) của một tạp chí Q1 trong lĩnh vực Kinh tế & Quản trị.
Hãy phản biện thẳng thắn khoảng trống nghiên cứu sau đây:
- Khoảng trống tôi đang đề xuất: [Mô tả ngắn gọn Research Gap hiện tại]
- Đóng góp lý thuyết dự kiến: [Đóng góp lý thuyết dự kiến]
- Bối cảnh thực nghiệm: [Bối cảnh nghiên cứu]

Hãy kiểm tra qua 3 câu hỏi khắt khe:
1. "So What?" Test: Đây có phải khoảng trống thực sự mang lại giá trị lý thuyết, hay chỉ là "chưa làm ở quốc gia/ngành X" (gap-spotting yếu)?
2. Construct / Jargon Overlap: Có nguy cơ khái niệm tôi nêu chỉ là tên mới của một khái niệm cũ?
3. Feasibility & Identification: Thiết kế nghiên cứu nào đủ mạnh để thuyết phục phản biện chấp nhận đóng góp này?

Kết luận bằng 3 gợi ý cụ thể giúp nâng tầm cách lập luận khoảng trống. Không bịa trích dẫn.`,
    promptEn: `You are the Editor-in-Chief of a Q1 journal in Business and Economics.
Critique the following proposed research gap candidly:
- Proposed gap: [Mô tả ngắn gọn Research Gap hiện tại]
- Intended theoretical contribution: [Đóng góp lý thuyết dự kiến]
- Empirical context: [Bối cảnh nghiên cứu]

Evaluate it against 3 tough tests:
1. "So What?" Test: Does this offer genuine theoretical insight, or is it merely geographic/context gap-spotting?
2. Construct / Jargon Overlap: Could the focal concept overlap with an established construct under a new label?
3. Feasibility & Identification: What research design would be credible enough to defend this claim in peer review?

Conclude with 3 actionable ways to sharpen the framing. Do not invent citations.`,
    verificationStepsVi: [
      "Chọn lọc các câu hỏi sắc bén nhất và giải quyết trực tiếp bằng bằng chứng từ tài liệu đã đọc.",
    ],
    verificationStepsEn: [
      "Address the sharpest critiques directly using verified primary literature.",
    ],
    antiHallucinationNoteVi: "Tránh câu trả lời khen ngợi chung chung bằng vai trò Tổng biên tập Q1 khắt khe.",
    antiHallucinationNoteEn: "Editor-in-Chief persona counters sycophantic agreement.",
  },
  {
    id: "stats-code-debug",
    category: "methods-code",
    titleVi: "Viết & gỡ lỗi mã lệnh thống kê (R / Python / Stata / Mplus)",
    titleEn: "Write & Debug Statistical Code (R / Python / Stata)",
    goalVi: "Tạo script phân tích có chú thích rõ ràng, chuẩn tái lập mà không cần tải dữ liệu mật.",
    goalEn: "Generate reproducible analysis scripts without exposing raw sensitive datasets.",
    variables: ["[Ngôn ngữ: R/Python/Stata]", "[Tên mô hình/kiểm định]", "[Tên biến & kiểu dữ liệu]", "[Thông báo lỗi nếu có]"],
    promptVi: `Bạn là chuyên gia kinh tế lượng và khoa học dữ liệu.
Hãy viết/sửa mã lệnh bằng [Ngôn ngữ: R/Python/Stata] cho phân tích sau:
- Mô hình / kiểm định cần chạy: [Tên mô hình/kiểm định]
- Cấu trúc biến (chỉ tên biến, KHÔNG có dữ liệu thật): [Tên biến & kiểu dữ liệu]
- Lỗi hiện gặp (nếu có): [Thông báo lỗi nếu có]

Yêu cầu:
1. Xuất mã nguồn sạch, chạy được ngay, có chú thích từng bước bằng tiếng Việt.
2. Nêu rõ các giả định thống kê cần kiểm tra kèm theo mô hình này (vd: cụm sai số chuẩn, đa cộng tuyến, xu hướng song song...).
3. Gợi ý cách xuất bảng kết quả gọn gàng theo chuẩn tạp chí học thuật.`,
    promptEn: `You are an econometrics and statistical computing specialist.
Write or debug a script in [Ngôn ngữ: R/Python/Stata] for the following task:
- Model / test required: [Tên mô hình/kiểm định]
- Schema (variable names & types ONLY, no raw data): [Tên biến & kiểu dữ liệu]
- Current error message (if any): [Thông báo lỗi nếu có]

Requirements:
1. Return clean, well-commented, reproducible code.
2. Flag the key diagnostic/assumption checks that accompany this estimator (e.g., clustered SEs, VIF, parallel trends).
3. Suggest how to export a clean, publication-ready table.`,
    verificationStepsVi: [
      "Tự chạy code trên máy của bạn và kiểm tra lại kết quả với tài liệu gốc của package (vd: fixest, lavaan, statsmodels).",
      "Kiểm tra chắc chắn không dán dòng dữ liệu cá nhân thật vào prompt.",
    ],
    verificationStepsEn: [
      "Execute locally and verify package defaults against official documentation (e.g., fixest, lavaan, statsmodels).",
      "Ensure no identifiable participant rows were pasted into the prompt.",
    ],
    antiHallucinationNoteVi: "Chỉ gửi tên biến/cấu trúc dữ liệu để bảo mật tuyệt đối dữ liệu nghiên cứu.",
    antiHallucinationNoteEn: "Shares schema only, keeping raw research data private.",
  },
  {
    id: "qualitative-coding",
    category: "qualitative",
    titleVi: "Hỗ trợ mã hóa sơ bộ định tính (1st-Order Codes — Gioia)",
    titleEn: "Assist Initial Qualitative Coding (Gioia 1st-Order)",
    goalVi: "Gợi ý các mã sơ bộ bám sát ngôn ngữ người phỏng vấn đã ẩn danh, làm điểm đối chiếu với coder người.",
    goalEn: "Suggest informant-centric preliminary codes from de-identified transcripts for human validation.",
    variables: ["[Câu hỏi nghiên cứu định tính]", "[Đoạn trích phỏng vấn ĐÃ ẨN DANH]"],
    promptVi: `Bạn là trợ lý phân tích định tính theo phương pháp Gioia (Gioia, Corley, & Hamilton, 2013).
Câu hỏi nghiên cứu: [Câu hỏi nghiên cứu định tính]

Dưới đây là đoạn trích phỏng vấn ĐÃ ẨN DANH:
"""
[Đoạn trích phỏng vấn ĐÃ ẨN DANH]
"""

Hãy đề xuất các khái niệm bậc 1 (1st-order concepts) đáp ứng:
1. Bám sát ngôn ngữ nguyên bản của người trả lời (in-vivo codes), không vội áp đặt thuật ngữ lý thuyết.
2. Trích nguyên văn câu chữ gốc đi kèm mỗi mã (tuyệt đối KHÔNG chỉnh sửa hoặc bịa trích dẫn).
3. Cuối bảng, ghi chú 2–3 hướng câu hỏi gợi mở có thể phát sinh nếu gom lên chủ đề bậc 2 (2nd-order themes) — ghi rõ đây chỉ là gợi ý để nhà nghiên cứu thẩm định.`,
    promptEn: `You are a qualitative research assistant following the Gioia methodology (Gioia, Corley, & Hamilton, 2013).
Research question: [Câu hỏi nghiên cứu định tính]

Below is a DE-IDENTIFIED interview excerpt:
"""
[Đoạn trích phỏng vấn ĐÃ ẨN DANH]
"""

Propose preliminary 1st-order concepts:
1. Stay close to informant-centric wording (in-vivo codes) without prematurely imposing theory.
2. Attach the exact verbatim quote supporting each code (do NOT alter or fabricate quotes).
3. At the end, note 2–3 tentative 2nd-order theme directions strictly flagged as suggestions for human validation.`,
    verificationStepsVi: [
      "Bắt buộc so khớp từng câu trích dẫn trong output với bản gỡ băng gốc.",
      "Tự thực hiện gom nhóm 2nd-order themes và Aggregate Dimensions; mô tả rõ vai trò của AI trong mục Methods.",
    ],
    verificationStepsEn: [
      "Verify every verbatim quote matches the original transcript word-for-word.",
      "Perform final 2nd-order theme and aggregate dimension abstraction manually, and disclose AI support in Methods.",
    ],
    antiHallucinationNoteVi: "Chỉ dùng dữ liệu đã xóa tên, tổ chức, địa chỉ và thông tin định danh.",
    antiHallucinationNoteEn: "Use strictly de-identified transcripts with IRB authorization.",
  },
  {
    id: "academic-editing",
    category: "writing-edit",
    titleVi: "Biên tập tiếng Anh học thuật (Bảo toàn 100% ý gốc)",
    titleEn: "Academic English Copy-Editing (Preserve Meaning)",
    goalVi: "Cải thiện độ rõ ràng, học thuật và mạch lạc mà không tự ý thêm ý mới hay đổi thuật ngữ.",
    goalEn: "Polish clarity and academic tone without introducing new claims or changing constructs.",
    variables: ["[Đoạn văn bản gốc cần biên tập]", "[Mục tiêu: súc tích / trang trọng / dễ đọc hơn]"],
    promptVi: `Bạn là biên tập viên ngôn ngữ bản ngữ (Academic Copy-Editor) cho các tạp chí Q1.
Hãy biên tập đoạn văn dưới đây với mục tiêu: [Mục tiêu: súc tích / trang trọng / dễ đọc hơn].

Quy tắc NGHIÊM NGẶT:
- Giữ nguyên 100% ý nghĩa khoa học, số liệu, tên biến và mọi trích dẫn (Author, Year).
- KHÔNG tự thêm lập luận, dẫn chứng, hay cụm từ sáo rỗng ("delve into", "it is crucial to note", "in the ever-evolving landscape"...).
- Trình bày 2 phần:
  (1) Đoạn văn đã biên tập hoàn chỉnh.
  (2) Bảng liệt kê ngắn 3–5 chỉnh sửa quan trọng nhất và lý do.`,
    promptEn: `You are a native-level academic copy-editor for Q1 journals.
Edit the paragraph below with the goal: [Mục tiêu: súc tích / trang trọng / dễ đọc hơn].

STRICT rules:
- Preserve 100% of the scientific meaning, numbers, construct names, and citations (Author, Year).
- Do NOT introduce new claims, references, or cliché filler phrases ("delve into", "ever-evolving landscape", "pivotal role").
- Output 2 parts:
  (1) The polished paragraph.
  (2) A brief bulleted summary of the 3–5 most important edits and why.`,
    verificationStepsVi: [
      "So sánh câu trước và sau để chắc chắn không đổi mức độ khẳng định (vd: từ 'suggests' thành 'proves').",
    ],
    verificationStepsEn: [
      "Compare hedging verbs carefully to ensure claims were not overstated (e.g., 'suggests' -> 'proves').",
    ],
    antiHallucinationNoteVi: "Cấm thêm sáo ngữ đặc trưng của LLM và bắt buộc giữ nguyên hedging học thuật.",
    antiHallucinationNoteEn: "Blocks cliché AI phrasing and protects scholarly hedging.",
  },
  {
    id: "reviewer-2-sim",
    category: "peer-review",
    titleVi: "Phản biện giả lập 'Reviewer 2' (Kiểm tra lỗi Desk-Reject)",
    titleEn: "Simulated 'Reviewer 2' Desk-Reject Audit",
    goalVi: "Phát hiện sớm các điểm yếu về lập luận, phương pháp và tính nhất quán trước khi nộp tạp chí.",
    goalEn: "Catch logical, methodological, and alignment flaws before journal submission.",
    variables: ["[Loại tạp chí mục tiêu, vd: Q1 Marketing]", "[Tóm tắt / Mở đầu / Phương pháp]"],
    promptVi: `Hãy đóng vai một Reviewer 2 khắt khe nhưng công tâm của tạp chí [Loại tạp chí mục tiêu, vd: Q1 Marketing].
Đọc phần bản thảo tôi cung cấp dưới đây:
"""
[Tóm tắt / Mở đầu / Phương pháp]
"""

Hãy đánh giá theo cấu trúc báo cáo phản biện thật:
1. Tóm tắt ngắn điểm mạnh cốt lõi (2–3 ý).
2. Major Concerns (3–5 vấn đề nghiêm trọng nhất về lý thuyết, nội sinh/giả định, thiết kế nghiên cứu hoặc tính khái quát).
3. Minor Concerns (3–5 điểm cần làm rõ về diễn đạt, cấu trúc hoặc báo cáo).
4. Gợi ý cụ thể cách tác giả có thể khắc phục từng Major Concern trong vòng 2 tuần.

Không bịa tên bài báo để khuyên tôi trích dẫn.`,
    promptEn: `Act as a rigorous, constructive Reviewer 2 for a [Loại tạp chí mục tiêu, vd: Q1 Marketing] journal.
Read the manuscript excerpt below:
"""
[Tóm tắt / Mở đầu / Phương pháp]
"""

Provide feedback formatted like a real peer-review report:
1. Core strengths (2–3 concise points).
2. Major Concerns (3–5 serious issues regarding theory, identification/endogeneity, design, or generalizability).
3. Minor Concerns (3–5 clarity, structure, or reporting items).
4. Concrete actions the authors can take to address each Major Concern.

Do NOT invent paper titles to recommend citing.`,
    verificationStepsVi: [
      "Tự đánh giá tính chính đáng của từng ý kiến; không máy móc sửa theo mọi gợi ý của AI.",
    ],
    verificationStepsEn: [
      "Apply domain expertise to judge which critiques genuinely merit revision.",
    ],
    antiHallucinationNoteVi: "Tránh việc AI đề xuất chèn các tài liệu tham khảo không có thật.",
    antiHallucinationNoteEn: "Prevents fabricated 'suggested citations' inside mock reviews.",
  },
  {
    id: "response-to-reviewers",
    category: "peer-review",
    titleVi: "Lập cấu trúc bảng Phản hồi Phản biện (Response to Reviewers)",
    titleEn: "Draft Structured Response to Reviewers Table",
    goalVi: "Chuyển ghi chú chỉnh sửa của tác giả thành giọng văn học thuật nhã nhặn, tôn trọng và thuyết phục.",
    goalEn: "Turn author revision notes into a polite, clear, point-by-point response letter.",
    variables: ["[Nguyên văn ý kiến Reviewer]", "[Nội dung bạn ĐÃ thực sự chỉnh sửa]"],
    promptVi: `Bạn là biên tập viên hỗ trợ soạn thảo thư phản hồi phản biện (Response to Reviewers).
- Ý kiến của phản biện: "[Nguyên văn ý kiến Reviewer]"
- Việc tôi đã thực sự làm trong bản sửa: "[Nội dung bạn ĐÃ thực sự chỉnh sửa]"

Hãy soạn đoạn phản hồi bằng tiếng Anh học thuật:
1. Cảm ơn ngắn gọn, chân thành và ghi nhận giá trị của góp ý (không xu nịnh quá mức).
2. Trả lời trực tiếp vào trọng tâm câu hỏi và chỉ rõ thay đổi nằm ở mục nào (để trống chỗ [Section X, p. Y] để tôi tự điền).
3. Giữ nguyên 100% sự thật từ phần tôi cung cấp, tuyệt đối KHÔNG hứa hẹn hay bịa thêm kết quả kiểm định chưa chạy.`,
    promptEn: `Help me draft a professional academic Response to Reviewers entry.
- Reviewer comment: "[Nguyên văn ý kiến Reviewer]"
- Actual revision I completed: "[Nội dung bạn ĐÃ thực sự chỉnh sửa]"

Draft the response in polite, concise academic English:
1. Briefly thank the reviewer without excessive flattery.
2. Directly address the comment and insert placeholders [Section X, p. Y] for exact manuscript locations.
3. Stay strictly faithful to the revision I actually completed; do NOT claim extra tests or results not mentioned.`,
    verificationStepsVi: [
      "Thay thế đầy đủ vị trí [Section X, p. Y] và kiểm tra trích dẫn đoạn văn đã sửa (tracked changes).",
    ],
    verificationStepsEn: [
      "Replace all [Section X, p. Y] placeholders and verify quoted revised text matches tracked changes.",
    ],
    antiHallucinationNoteVi: "Cấm tự bịa thêm kết quả kiểm định độ vững hay bảng phụ lục.",
    antiHallucinationNoteEn: "Prevents claiming unperformed robustness checks.",
  },
  {
    id: "alignment-check",
    category: "methods-code",
    titleVi: "Kiểm tra tính nhất quán (Golden Thread Audit)",
    titleEn: "Golden Thread Alignment Audit",
    goalVi: "Rà soát sự khớp nối giữa Tên đề tài – Câu hỏi – Giả thuyết – Biến đo – Kết quả – Kết luận.",
    goalEn: "Audit end-to-end alignment across Title, RQ, Hypotheses, Measures, Results, and Conclusions.",
    variables: ["[Dán tóm tắt: Tên đề tài, RQ, H1..Hn, Bảng biến, Kết luận chính]"],
    promptVi: `Hãy kiểm tra tính nhất quán xuyên suốt ("Golden Thread") cho khung nghiên cứu sau:
"""
[Dán tóm tắt: Tên đề tài, RQ, H1..Hn, Bảng biến, Kết luận chính]
"""

Hãy xuất ra bảng kiểm tra:
- Cột 1: Mục tiêu / Câu hỏi nghiên cứu
- Cột 2: Giả thuyết & Biến đo tương ứng
- Cột 3: Kết quả / Kết luận đề cập
- Cột 4: Đánh giá độ khớp (Khớp / Lệch nhẹ / Mất liên kết) & ghi chú cụ thể.

Cuối cùng, liệt kê tối đa 3 điểm "hở sườn" lớn nhất mà hội đồng hoặc phản biện dễ chất vấn.`,
    promptEn: `Audit the "Golden Thread" alignment of the research framework below:
"""
[Dán tóm tắt: Tên đề tài, RQ, H1..Hn, Bảng biến, Kết luận chính]
"""

Output an alignment matrix table:
- Column 1: Objective / Research Question
- Column 2: Corresponding Hypothesis & Construct Measure
- Column 3: Reported Finding / Conclusion
- Column 4: Alignment Status (Aligned / Minor Drift / Gap) & Note.

Conclude with the top 3 mismatches a thesis committee or journal reviewer is most likely to question.`,
    verificationStepsVi: [
      "Sửa lại câu chữ tên biến để thống nhất 100% giữa bảng kết quả, hình vẽ mô hình và phần thảo luận.",
    ],
    verificationStepsEn: [
      "Harmonize construct names identically across figures, regression tables, and discussion text.",
    ],
    antiHallucinationNoteVi: "Giúp phát hiện sớm lỗi 'hứa một đằng, đo một nẻo' trong luận văn và bài báo.",
    antiHallucinationNoteEn: "Catches mismatch between conceptual promises and empirical execution.",
  },
];

export const PUBLISHER_POLICIES: PublisherPolicy[] = [
  {
    id: "elsevier",
    name: "Elsevier",
    shortName: "Elsevier",
    officialUrl: "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Cải thiện khả năng đọc và ngôn ngữ học thuật (readability & language) trong quá trình viết.",
      "Hỗ trợ có giám sát con người (human oversight and control).",
    ],
    allowedUsesEn: [
      "Improving readability and language of the manuscript under human oversight.",
      "Technical assistance where authors carefully review and edit the output.",
    ],
    prohibitedUsesVi: [
      "Liệt kê công cụ AI làm tác giả hoặc đồng tác giả.",
      "Dùng AI để tạo, chỉnh sửa hoặc thay đổi hình ảnh/biểu đồ nghiên cứu (trừ khi thuộc thiết kế phương pháp được mô tả rõ).",
      "Phản biện viên tải bản thảo mật lên công cụ AI.",
    ],
    prohibitedUsesEn: [
      "Listing AI tools as authors or co-authors.",
      "Using generative AI to create or alter research figures/images (unless part of documented methods).",
      "Reviewers uploading confidential manuscripts to AI tools.",
    ],
    disclosureRequiredVi: "Bắt buộc khai báo (trừ kiểm tra chính tả/ngữ pháp cơ bản không dùng AI tạo sinh).",
    disclosureRequiredEn: "Mandatory disclosure statement for generative AI used in the writing process.",
    disclosurePlacementVi: "Mục riêng ngay trước Tài liệu tham khảo (References): 'Declaration of generative AI and AI-assisted technologies in the writing process'.",
    disclosurePlacementEn: "Dedicated section immediately before References titled 'Declaration of generative AI and AI-assisted technologies in the writing process'.",
    imagePolicyVi: "Không cho phép tạo hoặc chỉnh sửa ảnh dữ liệu bằng AI tạo sinh.",
    imagePolicyEn: "Not permitted for creating or altering images/figures unless part of the research method itself.",
    templateEn:
      "During the preparation of this work the author(s) used {TOOLS} in order to {PURPOSES}. After using this tool/service, the author(s) reviewed and edited the content as needed and take(s) full responsibility for the content of the published article.",
    templateVi:
      "Trong quá trình chuẩn bị bản thảo này, tác giả đã sử dụng {TOOLS} nhằm mục đích {PURPOSES}. Sau khi sử dụng công cụ này, tác giả đã rà soát, chỉnh sửa nội dung cần thiết và hoàn toàn chịu trách nhiệm về nội dung bài báo được công bố.",
  },
  {
    id: "springer-nature",
    name: "Springer Nature",
    shortName: "Springer Nature",
    officialUrl: "https://www.springernature.com/gp/policies/editorial-policies",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Hỗ trợ biên tập ngôn ngữ (AI-assisted copy editing) để cải thiện độ rõ ràng.",
      "Hỗ trợ kỹ thuật/lập trình có ghi nhận minh bạch trong phần Phương pháp.",
    ],
    allowedUsesEn: [
      "AI-assisted copy editing to improve readability and language quality.",
      "Research/coding assistance when transparently documented in Methods.",
    ],
    prohibitedUsesVi: [
      "Ghi nhận LLM làm tác giả.",
      "Sử dụng hình ảnh hoặc video tạo bởi AI tạo sinh trong công bố (theo chính sách chung hiện hành).",
    ],
    prohibitedUsesEn: [
      "Crediting LLMs as authors.",
      "Generative AI images/videos in published articles (with narrow documented exceptions).",
    ],
    disclosureRequiredVi: "Bắt buộc mô tả rõ trong phần Methods (nếu dùng trong nghiên cứu/phân tích); không bắt buộc riêng cho chỉnh sửa ngữ pháp đơn giản nhưng nên ghi chú nếu dùng rộng rãi.",
    disclosureRequiredEn: "Required in Methods (or suitable section) when used substantively in research or drafting.",
    disclosurePlacementVi: "Mục Methods (hoặc Acknowledgements / Declaration tùy tạp chí).",
    disclosurePlacementEn: "Methods section (or dedicated Declaration/Acknowledgements section).",
    imagePolicyVi: "Cấm sử dụng hình ảnh minh họa tạo bằng AI tạo sinh.",
    imagePolicyEn: "Generative AI images are generally not permitted in Springer Nature journals.",
    templateEn:
      "The author(s) used {TOOLS} for {PURPOSES}. All outputs were critically verified, edited, and approved by the author(s), who retain full responsibility for the integrity and accuracy of the manuscript.",
    templateVi:
      "Tác giả đã sử dụng {TOOLS} để {PURPOSES}. Mọi kết quả đầu ra đều được tác giả kiểm chứng, chỉnh sửa và phê duyệt nghiêm cẩn; tác giả chịu hoàn toàn trách nhiệm về tính chính xác và liêm chính của bản thảo.",
  },
  {
    id: "wiley",
    name: "Wiley",
    shortName: "Wiley",
    officialUrl: "https://authorservices.wiley.com/ethics-guidelines/index.html",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Hỗ trợ biên tập câu chữ, cấu trúc và hiệu chỉnh kỹ thuật dưới sự kiểm soát của tác giả.",
    ],
    allowedUsesEn: [
      "Language editing, drafting support, and technical assistance under author oversight.",
    ],
    prohibitedUsesVi: [
      "Đưa AI vào danh sách tác giả.",
      "Trích dẫn bịa đặt hoặc để AI thay thế trách nhiệm kiểm chứng nguồn của tác giả.",
    ],
    prohibitedUsesEn: [
      "Listing AI as an author.",
      "Unverified references or delegating scientific responsibility to AI.",
    ],
    disclosureRequiredVi: "Bắt buộc mô tả chi tiết công cụ, phiên bản và cách thức sử dụng nếu dùng AI tạo sinh.",
    disclosureRequiredEn: "Mandatory disclosure detailing which AI tool was used and how.",
    disclosurePlacementVi: "Mục Methods hoặc Acknowledgements tùy hướng dẫn của từng tạp chí.",
    disclosurePlacementEn: "Methods or Acknowledgements section per journal instructions.",
    imagePolicyVi: "Không sử dụng hình ảnh AI gây hiểu nhầm về dữ liệu thực nghiệm.",
    imagePolicyEn: "AI-generated visuals must not fabricate or misrepresent empirical data.",
    templateEn:
      "The author(s) acknowledge the use of {TOOLS} to assist with {PURPOSES}. The author(s) reviewed and verified all generated material and accept full responsibility for the published work.",
    templateVi:
      "Tác giả ghi nhận việc sử dụng {TOOLS} để hỗ trợ {PURPOSES}. Tác giả đã rà soát, kiểm chứng toàn bộ nội dung liên quan và chịu hoàn toàn trách nhiệm về công trình được công bố.",
  },
  {
    id: "taylor-francis",
    name: "Taylor & Francis",
    shortName: "Taylor & Francis",
    officialUrl: "https://taylorandfrancis.com/our-policies/ai-policy/",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Hỗ trợ tìm kiếm ý tưởng ban đầu, cải thiện ngôn ngữ và hỗ trợ code/phương pháp có khai báo.",
    ],
    allowedUsesEn: [
      "Idea generation, language polishing, and documented methodological/coding assistance.",
    ],
    prohibitedUsesVi: [
      "Ghi AI làm đồng tác giả.",
      "Phản biện viên dùng AI xử lý bản thảo mật đang phản biện.",
    ],
    prohibitedUsesEn: [
      "Listing AI as a co-author.",
      "Peer reviewers feeding confidential manuscripts into AI systems.",
    ],
    disclosureRequiredVi: "Bắt buộc khai báo tên công cụ, phiên bản, ngày/giai đoạn dùng và mục đích cụ thể.",
    disclosureRequiredEn: "Must clearly disclose tool name, version, and purpose of use.",
    disclosurePlacementVi: "Mục Acknowledgements hoặc Methods.",
    disclosurePlacementEn: "Acknowledgements or Methods section.",
    imagePolicyVi: "Cần phê duyệt rõ ràng và tuyệt đối không dùng để tạo dữ liệu hình ảnh giả.",
    imagePolicyEn: "Subject to editorial policy; never used to fabricate empirical imagery.",
    templateEn:
      "In preparing this manuscript, the author(s) used {TOOLS} solely for {PURPOSES}. All content was subsequently verified and revised by the author(s), who assume complete responsibility for the final text.",
    templateVi:
      "Trong quá trình hoàn thiện bản thảo, tác giả chỉ sử dụng {TOOLS} cho mục đích {PURPOSES}. Toàn bộ nội dung đã được tác giả kiểm chứng và biên tập lại, chịu trách nhiệm hoàn toàn về bản thảo cuối cùng.",
  },
  {
    id: "sage",
    name: "Sage Publishing",
    shortName: "Sage",
    officialUrl: "https://us.sagepub.com/en-us/nam/chatgpt-and-generative-ai",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Công cụ hỗ trợ (Assistive AI) như sửa ngữ pháp, chính tả, định dạng; AI tạo sinh khi khai báo minh bạch.",
    ],
    allowedUsesEn: [
      "Assistive AI for grammar/spelling/formatting, and disclosed generative AI support.",
    ],
    prohibitedUsesVi: [
      "Tác giả AI hoặc che giấu việc dùng AI tạo sinh để sản xuất phần lớn nội dung.",
    ],
    prohibitedUsesEn: [
      "AI authorship or undisclosed generative AI content creation.",
    ],
    disclosureRequiredVi: "Bắt buộc khai báo rõ việc sử dụng Generative AI trong mục Methods hoặc Acknowledgements.",
    disclosureRequiredEn: "Required disclosure of generative AI usage in Methods or Acknowledgements.",
    disclosurePlacementVi: "Methods / Acknowledgements / Declaration.",
    disclosurePlacementEn: "Methods, Acknowledgements, or Declarations section.",
    imagePolicyVi: "Phải khai báo nếu có minh họa hỗ trợ và không làm sai lệch dữ liệu khoa học.",
    imagePolicyEn: "Must disclose if applicable and never compromise scientific accuracy.",
    templateEn:
      "The author(s) disclose the use of {TOOLS} for {PURPOSES} during manuscript preparation. All arguments, analyses, and conclusions were independently verified by the author(s).",
    templateVi:
      "Tác giả khai báo đã sử dụng {TOOLS} cho mục đích {PURPOSES} trong quá trình chuẩn bị bản thảo. Mọi lập luận, phân tích và kết luận đều được tác giả kiểm chứng độc lập.",
  },
  {
    id: "ieee",
    name: "IEEE",
    shortName: "IEEE",
    officialUrl: "https://journals.ieeeauthorcenter.ieee.org/become-an-ieee-journal-author/publishing-ethics/guidelines-and-policies/submission-and-peer-review-policies/",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Chỉnh sửa ngữ pháp nhẹ hoặc hỗ trợ tạo mã nguồn/tài liệu có trích dẫn và khai báo đầy đủ.",
    ],
    allowedUsesEn: [
      "Light editing or disclosed assistance with text, figures, or code.",
    ],
    prohibitedUsesVi: [
      "AI làm tác giả; sử dụng nội dung AI không khai báo.",
    ],
    prohibitedUsesEn: [
      "AI authorship; undisclosed AI-generated manuscript content.",
    ],
    disclosureRequiredVi: "Bắt buộc khai báo cụ thể phần nào của bài báo có sử dụng nội dung từ hệ thống AI.",
    disclosureRequiredEn: "Must clearly identify AI-generated sections and the system used.",
    disclosurePlacementVi: "Mục Acknowledgments của bài báo.",
    disclosurePlacementEn: "Acknowledgments section of the article.",
    imagePolicyVi: "Mọi hình ảnh hoặc sơ đồ do AI tạo đều phải được khai báo rõ ràng.",
    imagePolicyEn: "Any AI-generated figure or diagram must be explicitly identified.",
    templateEn:
      "The author(s) utilized {TOOLS} to assist with {PURPOSES}. The author(s) reviewed, validated, and take full responsibility for all content presented in this paper.",
    templateVi:
      "Tác giả đã sử dụng {TOOLS} để hỗ trợ {PURPOSES}. Tác giả đã rà soát, thẩm định và hoàn toàn chịu trách nhiệm đối với toàn bộ nội dung bài báo.",
  },
  {
    id: "apa",
    name: "APA (7th Edition)",
    shortName: "APA",
    officialUrl: "https://apastyle.apa.org/blog/how-to-cite-chatgpt",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Hỗ trợ nghiên cứu, phác thảo, biên tập và tạo mã khi mô tả minh bạch cách dùng và trích dẫn đúng chuẩn.",
    ],
    allowedUsesEn: [
      "Facilitating research or editing when transparently described in Method/Introduction and cited properly.",
    ],
    prohibitedUsesVi: [
      "Sử dụng AI như tác giả học thuật hoặc nguồn chứng cứ sơ cấp không kiểm chứng.",
    ],
    prohibitedUsesEn: [
      "Treating AI as an author or as an authoritative primary scholarly source.",
    ],
    disclosureRequiredVi: "Mô tả cách dùng trong Method (hoặc Introduction) kèm trích dẫn in-text và mục References theo mẫu phần mềm.",
    disclosureRequiredEn: "Describe how the tool was used in Method/Introduction and include software-style reference entries.",
    disclosurePlacementVi: "Method / Introduction và References (hoặc Appendix nếu kèm prompt gốc).",
    disclosurePlacementEn: "Method or Introduction, References, and optional Appendix for prompts.",
    imagePolicyVi: "Khai báo rõ nguồn công cụ nếu đưa hình ảnh tạo bởi AI.",
    imagePolicyEn: "Credit the tool explicitly if AI-generated visuals are included.",
    templateEn:
      "In preparing this manuscript, the author(s) used {TOOLS} to support {PURPOSES}. Specific outputs were reviewed and verified by the author(s), who assume full responsibility for the final manuscript.",
    templateVi:
      "Trong quá trình thực hiện bài viết, tác giả đã sử dụng {TOOLS} để hỗ trợ {PURPOSES}. Toàn bộ kết quả đầu ra đã được tác giả rà soát, kiểm chứng và chịu hoàn toàn trách nhiệm.",
  },
  {
    id: "cope-icmje",
    name: "COPE & ICMJE",
    shortName: "COPE/ICMJE",
    officialUrl: "https://publicationethics.org/cope-position-statements/ai-author",
    aiAuthorshipAllowed: false,
    allowedUsesVi: [
      "Bộ khung chuẩn đạo đức toàn cầu cho phép tác giả dùng AI làm công cụ hỗ trợ minh bạch dưới trách nhiệm con người.",
    ],
    allowedUsesEn: [
      "Global ethical benchmark permitting transparent assistive AI use under human accountability.",
    ],
    prohibitedUsesVi: [
      "AI không đủ tư cách pháp lý chịu trách nhiệm về tính liêm chính công bố nên không thể là tác giả.",
    ],
    prohibitedUsesEn: [
      "AI cannot accept accountability, manage conflicts of interest, or sign copyright agreements.",
    ],
    disclosureRequiredVi: "Tác giả phải minh bạch công cụ đã dùng và cách công cụ tham gia vào nghiên cứu/viết bài.",
    disclosureRequiredEn: "Authors must disclose AI tool use and how it contributed to research or writing.",
    disclosurePlacementVi: "Cover letter khi nộp bài và phần Methods/Acknowledgements/Disclosure.",
    disclosurePlacementEn: "Cover letter upon submission plus Methods/Acknowledgements/Disclosure.",
    imagePolicyVi: "Mọi thao tác xử lý/sinh hình ảnh cần đảm bảo tính toàn vẹn dữ liệu.",
    imagePolicyEn: "All visual generation or editing must preserve scientific integrity.",
    templateEn:
      "Consistent with COPE and ICMJE guidance, the author(s) disclose that {TOOLS} were used for {PURPOSES}. AI tools are not listed as authors, and the human author(s) remain fully accountable for the accuracy, originality, and integrity of this work.",
    templateVi:
      "Tuân thủ hướng dẫn đạo đức của COPE và ICMJE, tác giả khai báo đã sử dụng {TOOLS} cho mục đích {PURPOSES}. Công cụ AI không được liệt kê làm tác giả, và tác giả hoàn toàn chịu trách nhiệm về tính chính xác, nguyên bản và liêm chính của công trình.",
  },
];

export const THESIS_VN_TEMPLATE = {
  id: "thesis-vn",
  name: "Luận văn / Luận án ĐH Việt Nam",
  shortName: "Luận văn VN",
  templateVi:
    "Trong quá trình thực hiện đề tài, học viên/nghiên cứu sinh có sử dụng công cụ {TOOLS} để hỗ trợ {PURPOSES}. Các công cụ này không được sử dụng để tạo dữ liệu giả, bịa đặt trích dẫn hay thay thế lập luận khoa học độc lập của tác giả. Mọi thông tin, số liệu, nguồn trích dẫn và nội dung học thuật cuối cùng đều đã được tác giả kiểm chứng từ tài liệu gốc và hoàn toàn chịu trách nhiệm về tính liêm chính học thuật của công trình.",
  templateEn:
    "During the preparation of this thesis/dissertation, the author used {TOOLS} solely to assist with {PURPOSES}. These tools were not used to fabricate data, invent citations, or substitute for the author's independent scholarly reasoning. All final claims, data, references, and interpretations were verified against primary sources by the author, who assumes full academic responsibility.",
};

export const DISCLOSURE_TOOLS: DisclosureOption[] = [
  { id: "chatgpt", labelVi: "ChatGPT (OpenAI)", labelEn: "ChatGPT (OpenAI)", defaultModel: "GPT-4o" },
  { id: "claude", labelVi: "Claude (Anthropic)", labelEn: "Claude (Anthropic)", defaultModel: "Claude 3.7" },
  { id: "gemini", labelVi: "Gemini (Google)", labelEn: "Gemini (Google)", defaultModel: "Gemini 2.5" },
  { id: "writefull", labelVi: "Writefull", labelEn: "Writefull" },
  { id: "paperpal", labelVi: "Paperpal", labelEn: "Paperpal" },
  { id: "elicit", labelVi: "Elicit", labelEn: "Elicit" },
  { id: "consensus", labelVi: "Consensus", labelEn: "Consensus" },
  { id: "notebooklm", labelVi: "NotebookLM", labelEn: "NotebookLM" },
  { id: "asreview", labelVi: "ASReview LAB", labelEn: "ASReview LAB" },
  { id: "scite", labelVi: "Scite.ai", labelEn: "Scite.ai" },
];

export const DISCLOSURE_PURPOSES: DisclosureOption[] = [
  {
    id: "language-editing",
    labelVi: "chỉnh sửa ngữ pháp, chính tả và cải thiện độ rõ ràng của văn phong học thuật",
    labelEn: "improving grammar, clarity, and academic language readability",
  },
  {
    id: "translation-check",
    labelVi: "hỗ trợ đối chiếu thuật ngữ và dịch thuật song ngữ Anh–Việt",
    labelEn: "bilingual terminology checking and translation assistance",
  },
  {
    id: "code-debugging",
    labelVi: "hỗ trợ viết và gỡ lỗi mã lệnh phân tích dữ liệu (R/Python/Stata)",
    labelEn: "assisting with statistical code scripting and debugging (R/Python/Stata)",
  },
  {
    id: "literature-discovery",
    labelVi: "hỗ trợ tìm kiếm, sàng lọc ban đầu và sắp xếp tài liệu tham khảo",
    labelEn: "assisting initial literature discovery and screening prioritization",
  },
  {
    id: "structure-feedback",
    labelVi: "rà soát tính mạch lạc của bố cục và phản biện thử trước khi nộp bài",
    labelEn: "checking structural coherence and drafting preliminary self-review prompts",
  },
  {
    id: "table-formatting",
    labelVi: "chuẩn hóa định dạng bảng biểu, danh mục và trích dẫn BibTeX/APA 7th",
    labelEn: "formatting tables, checklists, and BibTeX/APA 7th citations",
  },
];

export const AI_GUIDES: AiGuide[] = [
  {
    id: "citation-verification",
    readTimeMin: 6,
    tagVi: "Kiểm chứng trích dẫn",
    tagEn: "Citation Integrity",
    titleVi: "Quy trình 5 bước kiểm chứng 100% trích dẫn khi làm việc với AI",
    titleEn: "A 5-Step Protocol to Verify 100% of Citations When Using AI",
    summaryVi:
      "Vì sao các mô hình ngôn ngữ lớn vẫn có thể bịa DOI cực kỳ thuyết phục, và quy trình thực chiến để đảm bảo không một nguồn trích dẫn ma (phantom citation) nào lọt vào bản thảo.",
    summaryEn:
      "Why LLMs still produce convincing phantom DOIs, and a practical workflow ensuring zero fabricated citations slip into your manuscript.",
    keyTakeawaysVi: [
      "Không bao giờ sao chép trực tiếp danh mục tài liệu tham khảo do chatbot đa năng sinh ra.",
      "Luôn kiểm chứng đủ 4 yếu tố: Tồn tại thật (DOI/ISSN) – Đúng metadata – Đúng nội dung bài – Chưa bị rút (Retracted).",
      "Lưu toàn bộ nguồn chuẩn vào Zotero trước khi trích dẫn vào Word/LaTeX.",
    ],
    keyTakeawaysEn: [
      "Never paste a bibliography generated directly by a general-purpose chatbot.",
      "Verify 4 dimensions: Existence (DOI/ISSN), Metadata accuracy, Claim faithfulness, and Retraction status.",
      "Store verified records in Zotero before inserting citations into Word or LaTeX.",
    ],
    sections: [
      {
        id: "why-hallucinate",
        headingVi: "1. Vì sao AI bịa nguồn trích dẫn nghe rất thật?",
        headingEn: "1. Why Do LLMs Invent Realistic Citations?",
        bodyVi: [
          "Các mô hình ngôn ngữ lớn dự đoán chuỗi từ có xác suất hợp lý nhất, chứ không truy xuất trực tiếp một hàng dữ liệu trong cơ sở dữ liệu thư mục trừ khi được kết nối công cụ tìm kiếm (RAG/grounded search). Do đó, chúng dễ ghép tên hai tác giả nổi tiếng cùng một tạp chí Q1 có thật và một dãy số DOI đúng cấu trúc nhưng không hề tồn tại.",
        ],
        bodyEn: [
          "Large language models predict statistically plausible token sequences rather than querying authoritative bibliographic databases—unless explicitly grounded with retrieval tools. As a result, they often stitch together real author names, real Q1 journals, and syntactically valid yet nonexistent DOIs.",
        ],
      },
      {
        id: "five-steps",
        headingVi: "2. Quy trình 5 bước kiểm chứng trước khi nộp bài",
        headingEn: "2. The 5-Step Pre-Submission Verification Workflow",
        bodyVi: [
          "Bước 1 — Tìm nguồn trên nền tảng có DOI thật: Dùng Scopus, Web of Science, Google Scholar, Semantic Scholar hoặc Consensus/Elicit thay vì hỏi thẳng chatbot.",
          "Bước 2 — Mở trực tiếp đường dẫn DOI (https://doi.org/...): Xác nhận bài báo mở đúng trang nhà xuất bản và khớp cả tên tác giả, năm, số tập, số trang.",
          "Bước 3 — Kiểm tra nội dung claim (Faithfulness Check): Đọc phần Abstract hoặc đoạn tương ứng trong PDF để chắc chắn bài báo THỰC SỰ nói điều bạn gán cho nó (nhiều lỗi bịa nguồn là nguồn có thật nhưng gán sai kết luận).",
          "Bước 4 — Quét trạng thái rút bài (Retraction Check): Kiểm tra trên Scite.ai hoặc Crossref/Retraction Watch Database để tránh trích dẫn bài đã bị rút hoặc tạp chí Discontinued.",
          "Bước 5 — Nhập BibTeX/RIS gốc vào Zotero: Không gõ tay từ output của AI.",
        ],
        bodyEn: [
          "Step 1 — Discover on DOI-grounded engines: Use Scopus, Web of Science, Google Scholar, Semantic Scholar, Elicit, or Consensus instead of ungrounded chatbots.",
          "Step 2 — Resolve every DOI directly (https://doi.org/...): Confirm title, authors, year, volume, and pages match the publisher's landing page.",
          "Step 3 — Audit claim faithfulness: Open the PDF or abstract to verify the paper genuinely supports the exact claim attributed to it.",
          "Step 4 — Check retraction and journal integrity: Screen via Scite.ai or Crossref/Retraction Watch and verify discontinued status.",
          "Step 5 — Import canonical BibTeX/RIS into Zotero rather than typing AI output manually.",
        ],
        calloutVi: "Quy tắc vàng: Một trích dẫn sai hoặc bịa đặt có thể khiến phản biện nghi ngờ toàn bộ độ tin cậy của phần còn lại trong bài báo.",
        calloutEn: "Rule of thumb: A single fabricated or misattributed citation undermines reviewer trust in the entire manuscript.",
      },
    ],
    references: [
      "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, 14045. https://doi.org/10.1038/s41598-023-41032-5",
      "American Psychological Association. (2024). How to cite ChatGPT. APA Style. https://apastyle.apa.org/blog/how-to-cite-chatgpt",
    ],
    relatedTerms: [
      { id: "systematic-literature-review", label: "Systematic Literature Review" },
      { id: "publication-bias", label: "Publication Bias" },
    ],
    relatedLabHref: {
      href: "/tap-chi",
      labelVi: "Kiểm tra uy tín tạp chí tại /tap-chi",
      labelEn: "Verify journal integrity at /tap-chi",
    },
  },
  {
    id: "qualitative-llm",
    readTimeMin: 7,
    tagVi: "Phương pháp định tính",
    tagEn: "Qualitative Rigor",
    titleVi: "Ứng dụng LLM hỗ trợ phân tích định tính (Gioia / Thematic) đảm bảo độ tin cậy",
    titleEn: "Using LLMs to Support Qualitative Coding Without Losing Rigor",
    summaryVi:
      "Cách kết hợp AI ở vai trò 'đồng coder thăm dò' mà vẫn giữ nguyên tiếng nói người trong cuộc (informant-centric), khả năng truy nguyên và minh bạch trong mục Methods.",
    summaryEn:
      "How to position AI as a preliminary coding assistant while preserving informant-centric depth, audit trails, and transparency in Methods.",
    keyTakeawaysVi: [
      "Ẩn danh triệt để bản gỡ băng trước khi xử lý trên bất kỳ công cụ đám mây nào.",
      "Chỉ dùng AI gợi ý mã sơ bộ (1st-order) hoặc rà soát điểm mù; con người giữ quyền xây dựng 2nd-order themes và mô hình lý thuyết.",
      "Báo cáo rõ tên công cụ, prompt chính và quy trình con người kiểm chứng lại (trustworthiness).",
    ],
    keyTakeawaysEn: [
      "Strictly anonymize transcripts before touching any cloud-based AI tool.",
      "Restrict AI to preliminary 1st-order suggestions or consistency checks; humans own theoretical abstraction.",
      "Document tool names, prompt logic, and human validation steps to protect trustworthiness.",
    ],
    sections: [
      {
        id: "human-role",
        headingVi: "1. Ranh giới giữa hỗ trợ mã hóa và tự động hóa diễn giải",
        headingEn: "1. Coding Assistance vs. Automated Interpretation",
        bodyVi: [
          "Trong nghiên cứu định tính theo trường phái Gioia (2013) hoặc Thematic Analysis của Braun & Clarke (2006), giá trị cốt lõi nằm ở sự nhạy cảm lý thuyết của nhà nghiên cứu khi đọc hiểu ngữ cảnh văn hóa, sắc thái cảm xúc và sự im lặng của người trả lời. LLM có thể tăng tốc việc rà soát lặp lại hàng trăm trang transcript, nhưng không có trải nghiệm thực địa để thay thế sự suy ngẫm diễn giải.",
        ],
        bodyEn: [
          "In Gioia (2013) inductive research or Braun & Clarke (2006) thematic analysis, scholarly rigor hinges on the researcher's contextual sensitivity and theoretical judgment. LLMs can speed up scanning lengthy transcripts, yet they lack lived field engagement and cannot replace interpretive reflexivity.",
        ],
      },
      {
        id: "audit-trail",
        headingVi: "2. Quy trình 4 bước minh bạch (Trustworthiness)",
        headingEn: "2. Four Steps for a Defensible Audit Trail",
        bodyVi: [
          "1. Ẩn danh hóa: Xóa tên thật, chức danh đặc thù, tên công ty/địa phương nhạy cảm trước khi nhập vào prompt.",
          "2. Mã hóa độc lập trước (Human-first): Tự đọc và mã hóa ít nhất 2–3 bản phỏng vấn đầu để hình thành cảm nhận dữ liệu gốc trước khi hỏi AI.",
          "3. Đối chiếu chéo: Xem danh sách 1st-order concepts của AI như một 'coder thứ hai' để phát hiện góc nhìn bỏ sót — kiểm tra từng câu trích dẫn nguyên văn.",
          "4. Lưu trữ hồ sơ minh bạch: Ghi lại phiên bản mô hình, nội dung prompt cốt lõi và quy tắc bạn loại bỏ gợi ý không phù hợp để đưa vào mục Methods/Appendix.",
        ],
        bodyEn: [
          "1. De-identify thoroughly: Strip personal names, unique titles, and identifying organizations before prompting.",
          "2. Human-first reading: Code at least 2–3 transcripts manually before consulting AI to anchor your interpretive lens.",
          "3. Cross-check quotes: Treat AI-suggested 1st-order codes as a secondary prompt for reflection and verify every quote verbatim.",
          "4. Maintain an audit trail: Log the model version, core prompt structure, and reconciliation notes for Methods or Appendices.",
        ],
      },
    ],
    references: [
      "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31. https://doi.org/10.1177/1094428112452151",
      "Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101. https://doi.org/10.1191/1478088706qp063oa",
    ],
    relatedTerms: [
      { id: "gioia-methodology", label: "Gioia Methodology" },
      { id: "trustworthiness", label: "Trustworthiness" },
    ],
  },
  {
    id: "ai-detectors",
    readTimeMin: 5,
    tagVi: "AI Detector & Tác giả Việt",
    tagEn: "AI Detectors",
    titleVi: "Hiểu đúng về AI Detector và lỗi nhận diện nhầm (False Positives)",
    titleEn: "Understanding AI Detectors and False Positives for Non-Native Authors",
    summaryVi:
      "Nghiên cứu thực nghiệm từ Stanford (Liang et al., 2023) cho thấy công cụ phát hiện AI có tỷ lệ gắn cờ nhầm rất cao đối với tác giả không phải người bản ngữ tiếng Anh.",
    summaryEn:
      "Empirical evidence (Liang et al., 2023) shows AI detectors systematically misclassify clear, structured writing by non-native English authors.",
    keyTakeawaysVi: [
      "AI Detector KHÔNG phải bằng chứng pháp lý kết luận gian lận học thuật.",
      "Tác giả Việt viết tiếng Anh đúng ngữ pháp, câu cú mạch lạc dễ bị nhận diện nhầm là văn AI (high false-positive rate).",
      "Bảo vệ bản thân tốt nhất bằng lịch sử phiên bản (Version History) và tài liệu gốc thay vì dùng 'công cụ né AI'.",
    ],
    keyTakeawaysEn: [
      "AI detectors are probabilistic heuristics, not definitive proof of misconduct.",
      "Clear, concise prose by non-native English speakers is disproportionately flagged as AI-written.",
      "Protect yourself with Google Docs/Word version history and research notes—never 'AI humanizer' tools.",
    ],
    sections: [
      {
        id: "stanford-finding",
        headingVi: "1. Bằng chứng khoa học về thiên lệch của AI Detector",
        headingEn: "1. Empirical Evidence of Detector Bias",
        bodyVi: [
          "Trong nghiên cứu công bố trên tạp chí Patterns (Cell Press), Liang et al. (2023) kiểm tra 7 công cụ phát hiện GPT phổ biến và nhận thấy chúng gắn cờ nhầm hơn một nửa số bài viết hoàn toàn do người viết không phải bản ngữ tiếng Anh (TOEFL essays), trong khi gần như không gắn cờ nhầm bài của người bản ngữ. Nguyên nhân là văn viết chuẩn mực của người học tiếng Anh thường có độ đa dạng từ vựng (perplexity) thấp hơn — vốn là đặc điểm mà bộ dò AI hay quy chụp là văn máy.",
        ],
        bodyEn: [
          "In a widely cited study published in Patterns (Cell Press), Liang et al. (2023) tested seven popular GPT detectors and found they misclassified over half of essays written by non-native English speakers (TOEFL essays) as AI-generated, while remaining far more accurate on native prose. Lower perplexity and predictable formal structures trigger false positives.",
        ],
      },
      {
        id: "protect-yourself",
        headingVi: "2. Cách bảo vệ tính nguyên bản khi nộp luận văn / bài báo",
        headingEn: "2. How to Document Original Authorship",
        bodyVi: [
          "Lưu lịch sử soạn thảo: Viết trên Google Docs, Word (bật Track Changes/Version History) hoặc Git/Overleaf để chứng minh quá trình viết tự nhiên theo thời gian.",
          "Giữ bản nháp sơ khai và ghi chú đọc tài liệu: Điều này chứng minh lập luận xuất phát từ chính quá trình nghiên cứu của bạn.",
          "Khai báo trung thực nếu có dùng AI chỉnh ngữ pháp: Sự minh bạch chủ động luôn đáng tin cậy hơn việc che giấu.",
        ],
        bodyEn: [
          "Keep version history: Draft in Google Docs, Word (Version History), or Git/Overleaf to document incremental revision over time.",
          "Retain outlines and reading notes: These substantiate genuine authorial development.",
          "Proactively disclose legitimate copy-editing: Transparent disclosure beats defensive evasion every time.",
        ],
        calloutVi: "Tránh xa các dịch vụ 'AI bypasser/humanizer' — chúng thường làm biến dạng thuật ngữ khoa học và phá hỏng chất lượng bài viết.",
        calloutEn: "Avoid 'AI bypasser/humanizer' tools — they routinely distort technical terminology and degrade scholarly prose.",
      },
    ],
    references: [
      "Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779. https://doi.org/10.1016/j.patter.2023.100779",
    ],
    relatedTerms: [
      { id: "plagiarism", label: "Academic Integrity" },
    ],
  },
  {
    id: "data-privacy-irb",
    readTimeMin: 6,
    tagVi: "Bảo mật & Đạo đức IRB",
    tagEn: "Data Privacy & IRB",
    titleVi: "Bảo mật dữ liệu nghiên cứu, IRB & Đạo đức khi dùng AI",
    titleEn: "Research Data Privacy, IRB Compliance, and Ethical AI Use",
    summaryVi:
      "Danh mục kiểm tra nhanh giúp bạn phân biệt dữ liệu nào được phép đưa vào AI, dữ liệu nào bắt buộc giữ ngoại tuyến để bảo vệ người tham gia và tuân thủ hội đồng đạo đức (IRB).",
    summaryEn: "A practical checklist separating safe public materials from confidential data that must remain offline to protect participants and satisfy IRB obligations.",
    keyTakeawaysVi: [
      "Không bao giờ tải dữ liệu thô chứa PII (tên, SĐT, email, mã số, giọng nói) lên AI công khai.",
      "Tắt tính năng dùng dữ liệu để huấn luyện lại mô hình (opt-out) trong phần cài đặt tài khoản.",
      "Đối với bản thảo đang phản biện (peer review), tuyệt đối tuân thủ bảo mật của ban biên tập.",
    ],
    keyTakeawaysEn: [
      "Never upload personally identifiable information (PII) to public AI endpoints.",
      "Opt out of model training in account privacy settings wherever possible.",
      "Never upload confidential manuscripts entrusted to you for peer review.",
    ],
    sections: [
      {
        id: "data-tiers",
        headingVi: "1. Phân loại 3 tầng dữ liệu trước khi dán vào AI",
        headingEn: "1. A 3-Tier Data Classification Rule",
        bodyVi: [
          "Tầng 1 — Dữ liệu công khai (An toàn): Bài báo đã xuất bản công khai, báo cáo thường niên niêm yết, câu hỏi nghiên cứu tổng quát, tên biến (không kèm dòng dữ liệu thật).",
          "Tầng 2 — Dữ liệu nội bộ đã ẩn danh (Thận trọng): Bản gỡ băng đã xóa sạch thông tin định danh, bản nháp bài báo của chính bạn (nên dùng gói Team/Edu/API không lưu huấn luyện).",
          "Tầng 3 — Dữ liệu mật/nhạy cảm (Cấm đưa lên AI công khai): Phiếu khảo sát chứa thông tin cá nhân, hồ sơ y tế/tài chính khách hàng, phỏng vấn chưa ẩn danh, bản thảo đang phản biện mật của đồng nghiệp.",
        ],
        bodyEn: [
          "Tier 1 — Public (Safe): Published Open Access articles, public corporate reports, conceptual frameworks, and schema variable names (no real rows).",
          "Tier 2 — De-identified / Author Drafts (Caution): Properly anonymized transcripts and your own unpublished drafts (prefer institutional/no-training tiers).",
          "Tier 3 — Confidential / Sensitive (Prohibited on public AI): Identifiable surveys, clinical/financial microdata, raw interviews, and peer-review manuscripts.",
        ],
      },
      {
        id: "irb-checklist",
        headingVi: "2. Lưu ý khi xin phép Hội đồng Đạo đức (IRB) và người tham gia",
        headingEn: "2. IRB and Informed Consent Considerations",
        bodyVi: [
          "Nếu dự kiến sử dụng công cụ AI đám mây trong quy trình phân tích dữ liệu người tham gia (dù đã ẩn danh), hãy nêu rõ trong hồ sơ IRB và phiếu đồng thuận (Informed Consent) để đảm bảo minh bạch hoàn toàn với người được phỏng vấn.",
        ],
        bodyEn: [
          "If cloud-based AI tools will touch participant data—even de-identified text—disclose the exact tool and data-handling safeguard in your IRB protocol and informed consent form.",
        ],
      },
    ],
    references: [
      "Committee on Publication Ethics (COPE). (2023). Authorship and AI tools: COPE position statement. https://publicationethics.org/cope-position-statements/ai-author",
      "International Committee of Medical Journal Editors (ICMJE). (2024). Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals. https://www.icmje.org/",
    ],
    relatedTerms: [
      { id: "informed-consent", label: "Informed Consent" },
      { id: "common-method-bias", label: "Common Method Bias" },
    ],
  },
];

export const OFFICIAL_AI_POLICY_LINKS = [
  {
    label: "COPE Position on AI",
    href: "https://publicationethics.org/cope-position-statements/ai-author",
  },
  {
    label: "ICMJE Recommendations",
    href: "https://www.icmje.org/",
  },
  {
    label: "Elsevier AI Policy",
    href: "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals",
  },
  {
    label: "Springer Nature AI Policy",
    href: "https://www.springernature.com/gp/policies/editorial-policies",
  },
  {
    label: "APA Style: Citing AI",
    href: "https://apastyle.apa.org/blog/how-to-cite-chatgpt",
  },
];

/* ==========================================================================
 * INTERACTIVE WORKBENCH: Types, Presets, Recommenders & Auditors
 * ========================================================================== */

export type ResearchType = "quantitative" | "qualitative" | "mixed" | "slr";
export type PrivacyLevel = "public" | "deidentified" | "sensitive";
export type OutputGoal = "q1" | "thesis" | "conference" | "domestic";

export interface ResearchProjectContext {
  topic: string;
  discipline: string;
  researchType: ResearchType;
  stageId: StageId;
  privacyLevel: PrivacyLevel;
  outputGoal: OutputGoal;
}

export const SAMPLE_RESEARCH_PROJECTS: {
  id: string;
  labelVi: string;
  labelEn: string;
  context: ResearchProjectContext;
}[] = [
  {
    id: "green-marketing",
    labelVi: "Greenwashing & Niềm tin thương hiệu (PLS-SEM)",
    labelEn: "Greenwashing & Brand Trust (PLS-SEM)",
    context: {
      topic: "Tác động của Greenwashing đến Niềm tin thương hiệu xanh và Ý định mua lại của Gen Z",
      discipline: "Marketing & Consumer Behavior",
      researchType: "quantitative",
      stageId: "ideation",
      privacyLevel: "deidentified",
      outputGoal: "q1",
    },
  },
  {
    id: "ai-banking-qual",
    labelVi: "Nhân viên ngân hàng dùng GenAI (Gioia)",
    labelEn: "Bank Employees Adopting GenAI (Gioia)",
    context: {
      topic: "Trải nghiệm thích ứng và lo ngại mất việc của nhân viên ngân hàng khi triển khai GenAI",
      discipline: "Management & Organizational Behavior",
      researchType: "qualitative",
      stageId: "methods",
      privacyLevel: "sensitive",
      outputGoal: "q1",
    },
  },
  {
    id: "slr-ecommerce",
    labelVi: "Tổng quan SLR Live-stream Commerce",
    labelEn: "SLR: Live-stream Commerce",
    context: {
      topic: "Tổng quan hệ thống các yếu tố thúc đẩy mua sắm bốc đồng trong Live-stream Commerce (2020–2026)",
      discipline: "Digital Marketing / E-Commerce",
      researchType: "slr",
      stageId: "literature",
      privacyLevel: "public",
      outputGoal: "q1",
    },
  },
  {
    id: "esg-firm-value",
    labelVi: "ESG & Giá trị doanh nghiệp (Staggered DID)",
    labelEn: "ESG & Firm Value (Staggered DID)",
    context: {
      topic: "Tác động của công bố thông tin ESG đến hiệu quả tài chính các doanh nghiệp niêm yết ASEAN",
      discipline: "Corporate Finance & Accounting",
      researchType: "quantitative",
      stageId: "review",
      privacyLevel: "public",
      outputGoal: "thesis",
    },
  },
];

export interface WorkflowRecommendation {
  recommendedToolIds: string[];
  recommendedPromptIds: string[];
  actionChecklistVi: string[];
  actionChecklistEn: string[];
  privacyAlertVi: string;
  privacyAlertEn: string;
  privacyTone: "emerald" | "amber" | "rose";
}

export function computeWorkflowRecommendation(
  ctx: ResearchProjectContext
): WorkflowRecommendation {
  const toolSet = new Set<string>();
  const promptSet = new Set<string>();

  // Stage-driven core
  if (ctx.stageId === "ideation") {
    toolSet.add("consensus");
    toolSet.add("elicit");
    promptSet.add("pcc-framing");
    promptSet.add("gap-stress-test");
  } else if (ctx.stageId === "literature") {
    toolSet.add("semantic-scholar");
    toolSet.add("scite");
    toolSet.add("connected-papers");
    promptSet.add("boolean-scopus-wos");
    promptSet.add("synthesis-matrix");
  } else if (ctx.stageId === "methods") {
    toolSet.add("claude");
    toolSet.add("chatgpt");
    promptSet.add("stats-code-debug");
    promptSet.add("alignment-check");
  } else if (ctx.stageId === "writing") {
    toolSet.add("writefull");
    toolSet.add("paperpal");
    promptSet.add("academic-editing");
    promptSet.add("alignment-check");
  } else if (ctx.stageId === "review") {
    toolSet.add("claude");
    toolSet.add("paperpal");
    promptSet.add("reviewer-2-sim");
    promptSet.add("response-to-reviewers");
  } else {
    toolSet.add("scite");
    toolSet.add("zotero");
    promptSet.add("alignment-check");
    promptSet.add("academic-editing");
  }

  // Research-type boosts
  if (ctx.researchType === "qualitative") {
    toolSet.add("notebooklm");
    toolSet.add("claude");
    promptSet.add("qualitative-coding");
  } else if (ctx.researchType === "slr") {
    toolSet.add("asreview");
    toolSet.add("research-rabbit");
    promptSet.add("boolean-scopus-wos");
    promptSet.add("synthesis-matrix");
  } else if (ctx.researchType === "quantitative") {
    toolSet.add("zotero");
    promptSet.add("stats-code-debug");
  }

  // Privacy-safe swap
  if (ctx.privacyLevel === "sensitive") {
    toolSet.add("asreview");
    toolSet.add("zotero");
  }

  const checklistVi: string[] = [];
  const checklistEn: string[] = [];

  if (ctx.researchType === "slr") {
    checklistVi.push("Khóa chuỗi Boolean trên Scopus/WoS và lưu ngày chạy vào nhật ký PRISMA-S.");
    checklistEn.push("Lock Scopus/WoS Boolean strings and log exact dates under PRISMA-S.");
  } else if (ctx.researchType === "qualitative") {
    checklistVi.push("Ẩn danh 100% tên riêng, tổ chức trước khi xử lý trích đoạn phỏng vấn.");
    checklistEn.push("De-identify 100% of names and organizations before touching any AI tool.");
  } else {
    checklistVi.push("Kiểm tra danh sách biến đo & chiến lược định danh (nội sinh, HTMT, VIF) bằng mã lệnh tái lập.");
    checklistEn.push("Verify construct measures and identification checks (endogeneity, HTMT, VIF) in reproducible code.");
  }

  checklistVi.push("Mở trực tiếp https://doi.org/ để xác thực toàn bộ bài báo hạt giống trước khi trích dẫn.");
  checklistEn.push("Resolve every https://doi.org/ link directly before citing any seed paper.");

  if (ctx.outputGoal === "q1") {
    checklistVi.push("Chạy Stress-test 'So What?' và giả lập phản biện Reviewer 2 để phòng lỗi desk-reject.");
    checklistEn.push("Run the 'So What?' gap audit and simulated Reviewer 2 check to avoid desk rejection.");
  } else {
    checklistVi.push("Soạn sẵn mục Khai báo sử dụng AI theo mẫu của trường/tạp chí mục tiêu.");
    checklistEn.push("Prepare an AI Disclosure statement aligned with your university or journal guidelines.");
  }

  checklistVi.push("Lưu lịch sử bản thảo (Version History) để minh chứng quá trình nghiên cứu độc lập.");
  checklistEn.push("Keep Version History enabled to document original scholarly authorship.");

  const privacyTone: "emerald" | "amber" | "rose" =
    ctx.privacyLevel === "sensitive"
      ? "rose"
      : ctx.privacyLevel === "deidentified"
        ? "amber"
        : "emerald";

  const privacyAlertVi =
    ctx.privacyLevel === "sensitive"
      ? "Cảnh báo cao: Dữ liệu mật/chưa ẩn danh KHÔNG được phép đưa lên chatbot công khai. Ưu tiên công cụ chạy cục bộ (ASReview, Zotero, R/Python) và chỉ gửi tên biến (schema)."
      : ctx.privacyLevel === "deidentified"
        ? "Mức thận trọng: Dữ liệu đã ẩn danh chỉ nên dùng trên tài khoản tắt lưu huấn luyện (opt-out) và cần nêu rõ trong hồ sơ IRB/Informed Consent."
        : "An toàn: Dữ liệu công khai có thể khai thác thuận tiện cùng các công cụ gắn DOI thật; vẫn luôn kiểm chứng nguồn gốc.";

  const privacyAlertEn =
    ctx.privacyLevel === "sensitive"
      ? "High alert: Confidential/identifiable data MUST NOT be uploaded to public AI tools. Use local tools (ASReview, Zotero, R/Python) and share variable schemas only."
      : ctx.privacyLevel === "deidentified"
        ? "Caution tier: Use de-identified excerpts only with training opt-out enabled and confirm IRB/consent disclosure."
        : "Public tier: Safe to use with DOI-grounded tools, while still verifying every citation and metric manually.";

  return {
    recommendedToolIds: Array.from(toolSet).slice(0, 4),
    recommendedPromptIds: Array.from(promptSet).slice(0, 2),
    actionChecklistVi: checklistVi.slice(0, 4),
    actionChecklistEn: checklistEn.slice(0, 4),
    privacyAlertVi,
    privacyAlertEn,
    privacyTone,
  };
}

export type StackGoal = ToolCategory;
export type StackBudget = "free" | "freemium" | "any";

export interface StackRecommendation {
  topTools: (AiToolItem & { matchScore: number })[];
  workflowStepsVi: string[];
  workflowStepsEn: string[];
  handoffToolIds: string[];
}

export function recommendToolStack(
  goal: StackGoal,
  budget: StackBudget,
  sensitivity: PrivacyLevel
): StackRecommendation {
  const scored = AI_TOOLS.map((tool) => {
    let score = 50;
    if (tool.category === goal) score += 32;
    if (
      (goal === "literature" && tool.category === "citation-map") ||
      (goal === "citation-map" && tool.category === "literature") ||
      (goal === "screening" && tool.category === "literature") ||
      (goal === "reading-pdf" && tool.category === "literature")
    ) {
      score += 12;
    }

    if (budget === "free") {
      score += tool.pricing === "free" ? 18 : tool.pricing === "freemium" ? -4 : -22;
    } else if (budget === "freemium") {
      score += tool.pricing !== "edu" ? 10 : -8;
    } else {
      score += 6;
    }

    if (tool.citationReliability === "verified-doi") score += 10;
    else if (tool.citationReliability === "grounded-source") score += 7;

    if (sensitivity === "sensitive") {
      if (tool.id === "asreview" || tool.id === "zotero") score += 22;
      else if (tool.citationReliability === "verify-required") score -= 18;
    }

    return {
      ...tool,
      matchScore: Math.max(40, Math.min(99, score)),
    };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  const workflowStepsVi = [
    `Khởi đầu bằng ${scored[0]?.name ?? "công cụ 1"} để hoàn thành tác vụ lõi và giữ metadata gốc.`,
    `Chuyển kết quả sang ${scored[1]?.name ?? "công cụ 2"} để đối chiếu chéo / kiểm chứng độ tin cậy.`,
    `Lưu trữ và chuẩn hóa đầu ra với ${scored[2]?.name ?? "công cụ 3"}, sau đó khai báo minh bạch nếu có dùng AI tạo sinh.`,
  ];

  const workflowStepsEn = [
    `Start with ${scored[0]?.name ?? "Tool 1"} for core discovery or execution while retaining source metadata.`,
    `Cross-check and refine outputs using ${scored[1]?.name ?? "Tool 2"}.`,
    `Consolidate verified records in ${scored[2]?.name ?? "Tool 3"} and document disclosure if generative AI assisted.`,
  ];

  return {
    topTools: scored,
    workflowStepsVi,
    workflowStepsEn,
    handoffToolIds: scored
      .map((t) => t.id)
      .filter((id) => DISCLOSURE_TOOLS.some((d) => d.id === id)),
  };
}

export interface ComplianceActivity {
  id: string;
  labelVi: string;
  labelEn: string;
  severity: "safe" | "caution" | "high-risk";
  noteVi: string;
  noteEn: string;
  mappedPurposeId?: string;
}

export const COMPLIANCE_ACTIVITIES: ComplianceActivity[] = [
  {
    id: "grammar-polish",
    labelVi: "Chỉnh sửa ngữ pháp, chính tả và độ rõ ràng của câu văn tự viết",
    labelEn: "Grammar, spelling, and clarity editing on author-written text",
    severity: "safe",
    noteVi: "Được hầu hết NXB chấp nhận (nên ghi chú minh bạch nếu dùng công cụ AI tạo sinh).",
    noteEn: "Broadly permitted across publishers (disclose if generative AI performed rewriting).",
    mappedPurposeId: "language-editing",
  },
  {
    id: "code-debug",
    labelVi: "Viết, tối ưu hoặc gỡ lỗi mã lệnh R / Python / Stata (chỉ gửi tên biến)",
    labelEn: "Writing or debugging R / Python / Stata code (variable schema only)",
    severity: "safe",
    noteVi: "Hợp lệ và an toàn nếu tác giả tự chạy lại code và chịu trách nhiệm kết quả.",
    noteEn: "Acceptable when authors execute, verify, and retain accountability for outputs.",
    mappedPurposeId: "code-debugging",
  },
  {
    id: "lit-screening",
    labelVi: "Hỗ trợ tìm kiếm tài liệu, tạo chuỗi Boolean hoặc sàng lọc ban đầu",
    labelEn: "Assisting literature discovery, Boolean syntax, or screening prioritization",
    severity: "caution",
    noteVi: "Cần mô tả rõ trong phần Methods / PRISMA-S và kiểm chứng 100% DOI.",
    noteEn: "Document clearly in Methods / PRISMA-S and verify 100% of DOIs.",
    mappedPurposeId: "literature-discovery",
  },
  {
    id: "translation-assist",
    labelVi: "Dịch bản nháp từ tiếng Việt sang tiếng Anh học thuật",
    labelEn: "Translating drafts from Vietnamese into academic English",
    severity: "caution",
    noteVi: "Bắt buộc rà soát lại thuật ngữ chuyên ngành và khai báo theo quy định tạp chí.",
    noteEn: "Audit technical terminology closely and disclose under journal guidelines.",
    mappedPurposeId: "translation-check",
  },
  {
    id: "ai-figures",
    labelVi: "Dùng AI tạo sinh để tạo hoặc chỉnh sửa hình ảnh / biểu đồ dữ liệu",
    labelEn: "Using generative AI to create or alter research figures/images",
    severity: "high-risk",
    noteVi: "Nhiều NXB (như Elsevier, Springer Nature) cấm hoặc kiểm soát rất gắt việc tạo/sửa ảnh dữ liệu bằng AI.",
    noteEn: "Elsevier, Springer Nature, and peers restrict or prohibit AI-generated/altered research imagery.",
  },
  {
    id: "ai-coauthor",
    labelVi: "Liệt kê ChatGPT / Claude / AI vào danh sách đồng tác giả",
    labelEn: "Listing ChatGPT / Claude / AI as a co-author",
    severity: "high-risk",
    noteVi: "VI PHẠM CHÍNH SÁCH: COPE, ICMJE và 100% NXB lớn nghiêm cấm ghi AI làm tác giả.",
    noteEn: "POLICY VIOLATION: COPE, ICMJE, and all major publishers strictly forbid AI authorship.",
  },
  {
    id: "confidential-review",
    labelVi: "Tải bản thảo đang nhận phản biện mật lên AI công khai",
    labelEn: "Uploading a confidential manuscript under peer review to public AI",
    severity: "high-risk",
    noteVi: "VI PHẠM BẢO MẬT NGHIÊM TRỌNG: Có thể bị loại khỏi ban phản biện và kỷ luật đạo đức.",
    noteEn: "SEVERE CONFIDENTIALITY BREACH: Violates editorial peer-review agreements.",
  },
  {
    id: "synthetic-survey",
    labelVi: "Sinh dữ liệu khảo sát giả bằng AI để thay thế mẫu thực tế",
    labelEn: "Fabricating survey responses with AI to substitute empirical data",
    severity: "high-risk",
    noteVi: "GIAN LẬN KHOA HỌC: Nguy cơ bị từ chối hoặc rút bài (retraction) vĩnh viễn.",
    noteEn: "RESEARCH MISCONDUCT: Grounds for desk rejection or permanent retraction.",
  },
];

export interface ComplianceEvaluation {
  status: "safe" | "caution" | "high-risk";
  headlineVi: string;
  headlineEn: string;
  findings: { activity: ComplianceActivity }[];
  mappedPurposeIds: string[];
}

export function evaluateCompliance(
  selectedIds: string[]
): ComplianceEvaluation {
  const picked = COMPLIANCE_ACTIVITIES.filter((a) => selectedIds.includes(a.id));
  const hasHighRisk = picked.some((a) => a.severity === "high-risk");
  const hasCaution = picked.some((a) => a.severity === "caution");
  const mappedPurposeIds = Array.from(
    new Set(picked.map((a) => a.mappedPurposeId).filter(Boolean) as string[])
  );

  if (picked.length === 0) {
    return {
      status: "safe",
      headlineVi: "Chọn ít nhất 1 hoạt động để chẩn đoán mức độ tuân thủ chính sách.",
      headlineEn: "Select at least one activity to diagnose policy compliance.",
      findings: [],
      mappedPurposeIds: [],
    };
  }

  if (hasHighRisk) {
    return {
      status: "high-risk",
      headlineVi: "Nguy cơ vi phạm chính sách NXB / đạo đức công bố — cần loại bỏ ngay các hành vi cảnh báo đỏ.",
      headlineEn: "High risk of publisher policy violation — remove red-flagged practices before submission.",
      findings: picked.map((activity) => ({ activity })),
      mappedPurposeIds,
    };
  }

  if (hasCaution) {
    return {
      status: "caution",
      headlineVi: "Có thể sử dụng nhưng BẮT BUỘC khai báo minh bạch và kiểm chứng lại kết quả.",
      headlineEn: "Permitted with mandatory transparent disclosure and manual verification.",
      findings: picked.map((activity) => ({ activity })),
      mappedPurposeIds,
    };
  }

  return {
    status: "safe",
    headlineVi: "An toàn & phù hợp chuẩn mực quốc tế — khuyến nghị đính kèm câu khai báo ngắn gọn.",
    headlineEn: "Safe and aligned with international guidelines — include a concise disclosure note.",
    findings: picked.map((activity) => ({ activity })),
    mappedPurposeIds,
  };
}

export interface AiClicheEntry {
  phrase: string;
  kind: "cliche" | "overclaim";
  suggestionEn: string;
  noteVi: string;
}

export const AI_CLICHE_DICTIONARY: AiClicheEntry[] = [
  { phrase: "delve into", kind: "cliche", suggestionEn: "examine / investigate", noteVi: "Sáo ngữ LLM rất phổ biến" },
  { phrase: "delves into", kind: "cliche", suggestionEn: "examines / investigates", noteVi: "Sáo ngữ LLM rất phổ biến" },
  { phrase: "tapestry", kind: "cliche", suggestionEn: "network / body of literature", noteVi: "Ẩn dụ hoa mỹ không phù hợp văn phong Q1" },
  { phrase: "ever-evolving landscape", kind: "cliche", suggestionEn: "evolving market / changing context", noteVi: "Cụm mở bài sáo rỗng" },
  { phrase: "pivotal role", kind: "cliche", suggestionEn: "key role / significant factor", noteVi: "Nên thay bằng từ trung tính hơn" },
  { phrase: "testament to", kind: "cliche", suggestionEn: "evidence of / reflects", noteVi: "Diễn đạt cảm tính" },
  { phrase: "multifaceted", kind: "cliche", suggestionEn: "complex / multidimensional", noteVi: "Thường bị lặp nhiều trong văn AI" },
  { phrase: "underscore the importance", kind: "cliche", suggestionEn: "highlight the need / suggest", noteVi: "Hơi cường điệu" },
  { phrase: "crucial to note", kind: "cliche", suggestionEn: "notably / importantly", noteVi: "Cụm chuyển ý máy móc" },
  { phrase: "realm of", kind: "cliche", suggestionEn: "domain of / field of", noteVi: "Thiếu tự nhiên trong bài báo kinh tế/quản trị" },
  { phrase: "unlock the potential", kind: "cliche", suggestionEn: "improve / enable", noteVi: "Văn phong quảng cáo" },
  { phrase: "game-changer", kind: "cliche", suggestionEn: "major shift / substantive change", noteVi: "Không phù hợp văn phong học thuật" },
  { phrase: "comprehensive understanding", kind: "cliche", suggestionEn: "broader understanding / fuller picture", noteVi: "Dễ lặp lại sáo rỗng" },
  { phrase: "in conclusion, this study", kind: "cliche", suggestionEn: "overall, these findings", noteVi: "Nên đi thẳng vào phát hiện" },
  { phrase: "seamlessly", kind: "cliche", suggestionEn: "smoothly / directly", noteVi: "Tính từ/trạng từ kiểu tiếp thị" },
  { phrase: "harness the power", kind: "cliche", suggestionEn: "apply / leverage", noteVi: "Diễn đạt khoa trương" },
  { phrase: "proves that", kind: "overclaim", suggestionEn: "suggests that / indicates that", noteVi: "Khẳng định nhân quả quá đà (thiếu hedging)" },
  { phrase: "definitely", kind: "overclaim", suggestionEn: "likely / generally", noteVi: "Quá tuyệt đối trong nghiên cứu thực nghiệm" },
  { phrase: "undoubtedly", kind: "overclaim", suggestionEn: "consistent with / plausibly", noteVi: "Cần thận trọng khi diễn giải p-value" },
  { phrase: "always causes", kind: "overclaim", suggestionEn: "is associated with / tends to affect", noteVi: "Ngộ nhận nhân quả phổ quát" },
  { phrase: "never fails to", kind: "overclaim", suggestionEn: "consistently tends to", noteVi: "Khẳng định tuyệt đối hóa" },
];

export interface TextAuditResult {
  wordCount: number;
  cleanlinessScore: number;
  hits: (AiClicheEntry & { count: number })[];
  clicheCount: number;
  overclaimCount: number;
}

export function auditAcademicText(text: string): TextAuditResult {
  const trimmed = text.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const lower = trimmed.toLowerCase();

  const hits: (AiClicheEntry & { count: number })[] = [];
  let clicheCount = 0;
  let overclaimCount = 0;

  for (const entry of AI_CLICHE_DICTIONARY) {
    const escaped = entry.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "gi");
    const matches = lower.match(regex);
    if (matches && matches.length > 0) {
      hits.push({ ...entry, count: matches.length });
      if (entry.kind === "cliche") clicheCount += matches.length;
      else overclaimCount += matches.length;
    }
  }

  const penalty = clicheCount * 7 + overclaimCount * 10;
  const cleanlinessScore = wordCount === 0 ? 100 : Math.max(20, 100 - penalty);

  return {
    wordCount,
    cleanlinessScore,
    hits,
    clicheCount,
    overclaimCount,
  };
}

export interface CitationAuditResult {
  dois: string[];
  inTextCitations: string[];
  suspiciousLines: string[];
  referenceLineCount: number;
  missingDoiLineCount: number;
}

export function auditCitationsText(text: string): CitationAuditResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      dois: [],
      inTextCitations: [],
      suspiciousLines: [],
      referenceLineCount: 0,
      missingDoiLineCount: 0,
    };
  }

  const doiRegex = /10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g;
  const rawDois = trimmed.match(doiRegex) || [];
  const dois = Array.from(
    new Set(rawDois.map((d) => d.replace(/[.,;)\]]+$/, "")))
  );

  const inTextRegex = /\([A-Z][A-Za-zÀ-ỹ\s&.,'-]{1,40}(?:19|20)\d{2}[a-z]?\)/g;
  const inTextCitations = Array.from(new Set(trimmed.match(inTextRegex) || []));

  const lines = trimmed
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 25);

  const currentYear = new Date().getFullYear();
  const suspiciousLines: string[] = [];
  let missingDoiLineCount = 0;

  for (const line of lines) {
    const looksLikeRef = /\((?:19|20)\d{2}[a-z]?\)/.test(line) && line.includes(".");
    if (looksLikeRef && !/10\.\d{4,9}\//.test(line)) {
      missingDoiLineCount += 1;
    }
    const years = line.match(/\b(20\d{2})\b/g) || [];
    if (years.some((y) => Number(y) > currentYear + 1)) {
      suspiciousLines.push(line.slice(0, 120));
    }
  }

  return {
    dois,
    inTextCitations,
    suspiciousLines,
    referenceLineCount: lines.filter((l) => /\((?:19|20)\d{2}[a-z]?\)/.test(l)).length,
    missingDoiLineCount,
  };
}

