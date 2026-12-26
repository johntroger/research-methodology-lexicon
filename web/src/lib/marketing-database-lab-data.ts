// ============================================================================
// MARKETING DATABASE LAB — DATA & CSV GENERATORS
// Bilingual (VI / EN) 7-Step Interactive Bibliometric Database Workshop
// ============================================================================

export type DbSourceId = "scopus" | "wos";
export type DbGoalId = "cocitation" | "screening" | "collab";
export type DbTone = "teal" | "blue" | "purple" | "amber" | "rose" | "navy";

export interface PrimarySourceCard {
  id: string;
  name: string;
  badge: string;
  tone: DbTone;
  roleVi: string;
  roleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  whatIsItVi: string;
  whatIsItEn: string;
  whenToUseVi: string;
  whenToUseEn: string;
  exampleVi: string;
  exampleEn: string;
  rememberVi: string;
  rememberEn: string;
  docUrl: string;
}

export interface CriterionComparison {
  id: string;
  num: string;
  titleVi: string;
  titleEn: string;
  promptVi: string;
  promptEn: string;
  guidanceVi: string;
  guidanceEn: string;
  rows: {
    source: string;
    noteVi: string;
    noteEn: string;
  }[];
}

export interface ScenarioItem {
  id: string;
  tabVi: string;
  tabEn: string;
  titleVi: string;
  titleEn: string;
  promptVi: string;
  promptEn: string;
  options: {
    letter: "A" | "B" | "C";
    textVi: string;
    textEn: string;
    isCorrect: boolean;
    feedbackVi: string;
    feedbackEn: string;
  }[];
}

export interface RecordFieldDef {
  id: string;
  index: string;
  code: string;
  codeHint?: string;
  viName: string;
  enName: string;
  sampleValue: string;
  whatIsItVi: string;
  whatIsItEn: string;
  usedForVi: string;
  usedForEn: string;
  pitfallVi: string;
  pitfallEn: string;
  wosTag: string;
  scopusCol: string;
  ebscoTag: string;
}

export interface ExportGoalDef {
  id: DbGoalId;
  labelVi: string;
  labelEn: string;
  requiredFields: string[];
  recommendedFields: string[];
  tipScopusVi: string;
  tipScopusEn: string;
  tipWosVi: string;
  tipWosEn: string;
}

export interface RealExportGuide {
  id: string;
  name: string;
  stepsVi: string;
  stepsEn: string;
  url: string;
}

export interface SupportSourceCard {
  id: string;
  name: string;
  badge: string;
  needVi: string;
  needEn: string;
  descVi: string;
  descEn: string;
  mustCheckVi: string;
  mustCheckEn: string;
  docUrl: string;
}

export interface ChecklistItemDef {
  id: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}

export interface DbQuizQuestion {
  id: string;
  promptVi: string;
  promptEn: string;
  options: { letter: "A" | "B" | "C" | "D"; vi: string; en: string }[];
  correct: "A" | "B" | "C" | "D";
  explanationVi: string;
  explanationEn: string;
}

// ============================================================================
// STEP 01: 5 PRIMARY MARKETING SOURCES
// ============================================================================

export const MKT_PRIMARY_SOURCES: PrimarySourceCard[] = [
  {
    id: "scopus",
    name: "Scopus",
    badge: "SC",
    tone: "amber",
    roleVi: "Cơ sở dữ liệu trích dẫn",
    roleEn: "Citation database",
    subtitleVi: "Bao quát rất rộng các tạp chí Marketing, Quản trị & Kinh doanh.",
    subtitleEn: "Broad coverage of Marketing, Business, and Management journals.",
    whatIsItVi:
      "Cơ sở dữ liệu tóm tắt và trích dẫn của Elsevier, lập chỉ mục hàng chục nghìn tạp chí phản biện, sách và kỷ yếu hội nghị đa ngành.",
    whatIsItEn:
      "Elsevier's abstract and citation database indexing peer-reviewed journals, books, and conference proceedings across disciplines.",
    whenToUseVi:
      "Ưu tiên làm nguồn chính khi lập bản đồ trắc lượng thư mục về hành vi tiêu dùng, digital marketing, thương hiệu hoặc chủ đề liên ngành (AI, bền vững).",
    whenToUseEn:
      "Ideal primary source for bibliometric mapping of consumer behavior, digital marketing, branding, or interdisciplinary topics (AI, sustainability).",
    exampleVi:
      "Lập bản đồ nghiên cứu về AI personalization và mua sắm bốc đồng trong live-streaming commerce.",
    exampleEn:
      "Mapping AI personalization and impulse buying research in live-streaming commerce.",
    rememberVi:
      "Khi xuất CSV để chạy VOSviewer hoặc bibliometrix, nhớ bật tùy chọn Include References nếu cần phân tích đồng trích dẫn.",
    rememberEn:
      "When exporting CSV for VOSviewer or bibliometrix, tick Include References if performing co-citation analysis.",
    docUrl: "https://www.elsevier.com/products/scopus",
  },
  {
    id: "wos",
    name: "Web of Science Core Collection",
    badge: "WoS",
    tone: "purple",
    roleVi: "Chỉ mục tuyển chọn cao",
    roleEn: "Selective citation index",
    subtitleVi: "Chuẩn mực vàng cho bài báo Q1 Marketing & SSCI.",
    subtitleEn: "Gold standard for Q1 Marketing & SSCI scholarship.",
    whatIsItVi:
      "Bộ sưu tập trích dẫn cốt lõi của Clarivate (SSCI, SCIE, ESCI...), nổi tiếng với tiêu chí tuyển chọn tạp chí nghiêm ngặt và metadata đồng nhất.",
    whatIsItEn:
      "Clarivate's curated Core Collection (SSCI, SCIE, ESCI) known for stringent journal selection and uniform citation metadata.",
    whenToUseVi:
      "Chọn khi tổng quan cho luận án tiến sĩ hoặc bài nộp các tạp chí hàng đầu (Journal of Marketing, JAMS, JBR) yêu cầu đối chiếu chỉ số SSCI.",
    whenToUseEn:
      "Use for doctoral dissertations or top-tier submissions (JM, JAMS, JBR) requiring SSCI/Core Collection verification.",
    exampleVi:
      "Phân tích mạng lưới đồng trích dẫn lý thuyết S-O-R và tài sản thương hiệu (CBBE) giai đoạn 2015–2026.",
    exampleEn:
      "Co-citation analysis of S-O-R theory and Customer-Based Brand Equity (2015–2026).",
    rememberVi:
      "Xuất định dạng Plain Text hoặc Tab-delimited kèm chế độ Full Record and Cited References (tối đa 500 bản ghi/lần xuất).",
    rememberEn:
      "Export Plain Text or Tab-delimited with Full Record and Cited References (up to 500 records per batch).",
    docUrl: "https://webofscience.help.clarivate.com/",
  },
  {
    id: "ebsco",
    name: "Business Source Complete (EBSCO)",
    badge: "BS",
    tone: "blue",
    roleVi: "CSDL chuyên ngành Kinh doanh",
    roleEn: "Subject business database",
    subtitleVi: "Giàu toàn văn Marketing, báo cáo ngành & hồ sơ thương hiệu.",
    subtitleEn: "Rich Marketing full-text, industry reports & brand profiles.",
    whatIsItVi:
      "Cơ sở dữ liệu chuyên sâu về Kinh doanh – Marketing của EBSCO, cung cấp toàn văn tạp chí, case study, báo cáo thị trường SWOT và hồ sơ công ty.",
    whatIsItEn:
      "EBSCO's flagship business database featuring full-text marketing journals, case studies, SWOT analyses, and market reports.",
    whenToUseVi:
      "Dùng khi thực hiện tổng quan phạm vi (Scoping Review), đọc toàn văn thang đo hoặc tìm báo cáo thực tiễn doanh nghiệp mà Scopus/WoS không có toàn văn.",
    whenToUseEn:
      "Best for scoping reviews, full-text scale inspection, and industry reports complementary to Scopus/WoS.",
    exampleVi:
      "Tổng hợp thang đo giá trị thương hiệu và báo cáo hành vi người tiêu dùng ngành hàng tiêu dùng nhanh (FMCG).",
    exampleEn:
      "Synthesizing brand equity scales and FMCG consumer trend reports.",
    rememberVi:
      "Rất mạnh về toàn văn nhưng không xuất đầy đủ mạng lưới tài liệu tham khảo (Cited References) như Scopus/WoS.",
    rememberEn:
      "Strong for full-text access, but does not offer complete cited-reference exports like Scopus/WoS.",
    docUrl: "https://www.ebsco.com/products/research-databases/business-source-complete",
  },
  {
    id: "scholar",
    name: "Google Scholar",
    badge: "GS",
    tone: "teal",
    roleVi: "Công cụ tìm kiếm học thuật",
    roleEn: "Academic search engine",
    subtitleVi: "Miễn phí, bao gồm cả tài liệu xám, luận văn và tiền ấn phẩm.",
    subtitleEn: "Free discovery covering grey literature, theses & preprints.",
    whatIsItVi:
      "Bộ máy tìm kiếm học thuật tự động thu thập bài báo, luận văn, sách, working paper và báo cáo hội thảo trên web.",
    whatIsItEn:
      "Automated scholarly web search engine indexing articles, theses, books, working papers, and conference PDFs.",
    whenToUseVi:
      "Phù hợp để tìm nhanh bài mới nổi, kiểm tra tài liệu tiếng Việt, tìm thang đo gốc hoặc dò tìm sơ bộ ý tưởng trước khi chạy truy vấn chính thức.",
    whenToUseEn:
      "Useful for rapid scoping, locating Vietnamese studies, finding original scales, and checking emerging preprints.",
    exampleVi:
      "Khảo sát nhanh các luận văn và báo cáo về xu hướng mua sắm trên TikTok Shop tại Việt Nam.",
    exampleEn:
      "Quick scan of local theses and working papers on TikTok Shop adoption in Vietnam.",
    rememberVi:
      "Không phù hợp làm nguồn duy nhất cho trắc lượng thư mục vì khó tái lập truy vấn và không xuất hàng loạt metadata chuẩn.",
    rememberEn:
      "Do not rely on Google Scholar alone for bibliometrics due to limited reproducibility and lack of bulk metadata exports.",
    docUrl: "https://scholar.google.com/intl/en/scholar/about.html",
  },
  {
    id: "pop",
    name: "Publish or Perish (PoP)",
    badge: "PoP",
    tone: "rose",
    roleVi: "Phần mềm trung gian thu thập",
    roleEn: "Citation retrieval utility",
    subtitleVi: "Lấy dữ liệu từ nguồn ngoài và tính nhanh h-index / chỉ số trích dẫn.",
    subtitleEn: "Fetches records from external APIs and computes citation metrics.",
    whatIsItVi:
      "Phần mềm máy tính của Anne-Wil Harzing giúp gửi truy vấn đến Google Scholar, OpenAlex, Crossref, Scopus hoặc WoS rồi xuất ra CSV/RIS/BibTeX.",
    whatIsItEn:
      "Desktop tool by Anne-Wil Harzing querying Google Scholar, OpenAlex, Crossref, Scopus, or WoS and exporting CSV/RIS/BibTeX.",
    whenToUseVi:
      "Hữu ích khi muốn tổng hợp nhanh chỉ số trích dẫn tác giả/tạp chí hoặc tải dữ liệu mẫu từ OpenAlex/Crossref cho lớp học.",
    whenToUseEn:
      "Helpful for rapid author/journal citation summaries or pulling clean teaching samples from OpenAlex/Crossref.",
    exampleVi:
      "Xuất bảng 100 bài viết có trích dẫn cao nhất về Influencer Marketing từ nguồn OpenAlex hoặc Crossref.",
    exampleEn:
      "Exporting the top 100 cited Influencer Marketing records via OpenAlex or Crossref.",
    rememberVi:
      "PoP không phải là cơ sở dữ liệu độc lập — chất lượng trường dữ liệu (abstract, references, country) phụ thuộc hoàn toàn vào nguồn bạn chọn bên trong.",
    rememberEn:
      "PoP is NOT an independent database; field completeness depends entirely on the underlying source queried.",
    docUrl: "https://harzing.com/resources/publish-or-perish",
  },
];

// ============================================================================
// STEP 02: 4 CRITERIA & 3 MARKETING SCENARIOS
// ============================================================================

export const MKT_CRITERIA: CriterionComparison[] = [
  {
    id: "scope",
    num: "01",
    titleVi: "Phạm vi ngành Marketing",
    titleEn: "Marketing domain coverage",
    promptVi: "Nguồn có bao phủ đúng tạp chí và tài liệu chuyên ngành mình cần không?",
    promptEn: "Does the source cover the target Marketing journals and genres?",
    guidanceVi:
      "Các chủ đề Marketing đương đại (AI, TikTok, bền vững) thường nằm giao thoa giữa Kinh doanh, Tâm lý học và Khoa học máy tính nên cần kiểm tra độ phủ liên ngành.",
    guidanceEn:
      "Contemporary Marketing topics (AI, TikTok, sustainability) span business, psychology, and computer science—verify cross-disciplinary coverage.",
    rows: [
      { source: "Scopus / WoS Core", noteVi: "Phủ tốt tạp chí quốc tế Q1–Q4, sách & kỷ yếu liên ngành.", noteEn: "Strong coverage of Q1–Q4 international journals and interdisciplinary books." },
      { source: "Business Source Complete", noteVi: "Chuyên sâu Marketing, báo cáo ngành, SWOT và toàn văn.", noteEn: "Deep Marketing focus including SWOT, market reports, and full text." },
      { source: "Google Scholar", noteVi: "Rộng nhất (gồm tài liệu xám, tiếng Việt, luận văn) nhưng khó lọc chất lượng.", noteEn: "Broadest (includes grey literature & local theses) but unfiltered." },
      { source: "Publish or Perish", noteVi: "Phụ thuộc hoàn toàn vào nguồn được kết nối bên trong.", noteEn: "Entirely dependent on the selected backend data source." },
    ],
  },
  {
    id: "metadata",
    num: "02",
    titleVi: "Chất lượng metadata",
    titleEn: "Metadata quality",
    promptVi: "Có đủ trường tác giả, cơ quan, từ khóa và tài liệu tham khảo để phân tích không?",
    promptEn: "Are author, affiliation, keyword, and reference fields complete?",
    guidanceVi:
      "Phân tích bản đồ tri thức (VOSviewer / Bibliometrix) sẽ bị thiếu nhánh nếu bản ghi thiếu từ khóa (DE/ID), địa chỉ cơ quan (C1) hoặc danh mục tham khảo (CR).",
    guidanceEn:
      "Science mapping (VOSviewer / Bibliometrix) degrades if records lack keywords (DE/ID), affiliations (C1), or cited references (CR).",
    rows: [
      { source: "Scopus / WoS Core", noteVi: "Metadata chuẩn hóa cao, có cả từ khóa tác giả lẫn tài liệu tham khảo.", noteEn: "Highly standardized metadata including author keywords and cited references." },
      { source: "Business Source Complete", noteVi: "Tốt cho tóm tắt và chủ đề chuyên ngành, hạn chế mạng trích dẫn.", noteEn: "Strong abstracts and subject terms; limited cited-reference exports." },
      { source: "Google Scholar", noteVi: "Thường thiếu abstract đầy đủ, thiếu C1/quốc gia và không có CR.", noteEn: "Often lacks full abstracts, affiliations/country, and cited references." },
      { source: "Publish or Perish", noteVi: "Tối ưu cho số trích dẫn cơ bản; cần kiểm tra lại khi chạy mạng lưới.", noteEn: "Good for basic citation counts; audit carefully for network mapping." },
    ],
  },
  {
    id: "export",
    num: "03",
    titleVi: "Khả năng xuất dữ liệu",
    titleEn: "Export capability",
    promptVi: "File xuất ra có giữ nguyên được các trường phục vụ phần mềm phân tích không?",
    promptEn: "Do exported files preserve fields needed by review software?",
    guidanceVi:
      "Trước khi chạy truy vấn chính thức, luôn xuất thử 10–20 bản ghi và mở bằng Excel hoặc R/bibliometrix để kiểm tra lỗi ký tự và cột thiếu.",
    guidanceEn:
      "Always export a 10–20 record pilot batch and inspect encoding/columns in Excel or bibliometrix before final extraction.",
    rows: [
      { source: "Scopus / WoS Core", noteVi: "Hỗ trợ xuất hàng loạt CSV, Plain Text, BibTeX, RIS giữ đủ cấu trúc.", noteEn: "Reliable bulk export in CSV, Plain Text, BibTeX, and RIS." },
      { source: "Business Source Complete", noteVi: "Xuất RIS/CSV tốt cho công cụ quản lý trích dẫn (Zotero, EndNote).", noteEn: "Good RIS/CSV exports for reference managers (Zotero, EndNote)." },
      { source: "Google Scholar", noteVi: "Không hỗ trợ xuất hàng loạt chính thức; chỉ lưu từng bài hoặc qua My Library.", noteEn: "No native bulk export; manual saves or My Library only." },
      { source: "Publish or Perish", noteVi: "Xuất CSV/RIS/BibTeX nhanh nhưng giới hạn theo API từng nguồn.", noteEn: "Quick CSV/RIS/BibTeX export subject to upstream API limits." },
    ],
  },
  {
    id: "repro",
    num: "04",
    titleVi: "Khả năng tái lập (PRISMA-S)",
    titleEn: "Reproducibility (PRISMA-S)",
    promptVi: "Người phản biện khác có thể chạy lại đúng chuỗi tìm kiếm của bạn không?",
    promptEn: "Can an independent reviewer reproduce your exact search?",
    guidanceVi:
      "Tạp chí Q1 Marketing yêu cầu ghi rõ tên CSDL, chuỗi Boolean nguyên văn, bộ lọc năm/ngôn ngữ, ngày chạy và số kết quả trả về.",
    guidanceEn:
      "Q1 Marketing journals require reporting database name, exact Boolean string, filters, search date, and hit count.",
    rows: [
      { source: "Scopus / WoS Core", noteVi: "Rất cao — lưu được chuỗi Advanced Search chính xác và lịch sử truy vấn.", noteEn: "Very high — exact Advanced Search syntax and history saved." },
      { source: "Business Source Complete", noteVi: "Cao — hỗ trợ lưu lịch sử tìm kiếm theo từng bước trên nền tảng EBSCO.", noteEn: "High — step-by-step search history available on EBSCOhost." },
      { source: "Google Scholar", noteVi: "Thấp — kết quả thay đổi theo thời gian, địa điểm và thuật toán xếp hạng.", noteEn: "Low — dynamic ranking varies by time, location, and profile." },
      { source: "Publish or Perish", noteVi: "Trung bình — cần lưu rõ nguồn backend, tham số và ngày lấy dữ liệu.", noteEn: "Moderate — must document backend source, parameters, and run date." },
    ],
  },
];

export const MKT_SCENARIOS: ScenarioItem[] = [
  {
    id: "live-commerce",
    tabVi: "Live Commerce & Gen Z",
    tabEn: "Live Commerce & Gen Z",
    titleVi: "Tình huống 1: Trắc lượng thư mục về Live Commerce",
    titleEn: "Scenario 1: Bibliometrics on Live Commerce",
    promptVi:
      "Bạn cần lập bản đồ đồng trích dẫn (co-citation) và hợp tác quốc gia cho đề tài mua sắm bốc đồng trên livestream của Gen Z. Nên chọn cách nào?",
    promptEn:
      "You want to run co-citation and country-collaboration mapping on Gen Z impulse buying in live commerce. Which option fits best?",
    options: [
      {
        letter: "A",
        textVi: "Dùng Scopus hoặc WoS Core Collection, xuất đầy đủ C1 và Cited References (CR).",
        textEn: "Use Scopus or WoS Core Collection and export full C1 and Cited References (CR).",
        isCorrect: true,
        feedbackVi:
          "Scopus và WoS Core giữ chuẩn trường cơ quan (C1) và tài liệu tham khảo (CR) để VOSviewer / bibliometrix vẽ mạng đồng trích dẫn chính xác.",
        feedbackEn:
          "Scopus and WoS Core retain clean affiliation (C1) and cited-reference (CR) metadata required by VOSviewer / bibliometrix.",
      },
      {
        letter: "B",
        textVi: "Chỉ tìm trên Google Scholar rồi chép tay 100 tiêu đề đầu tiên vào Excel.",
        textEn: "Search only Google Scholar and copy-paste the top 100 titles into Excel.",
        isCorrect: false,
        feedbackVi:
          "Google Scholar không xuất được danh mục tài liệu tham khảo (CR) hay địa chỉ tác giả chuẩn hóa để chạy đồng trích dẫn và hợp tác quốc gia.",
        feedbackEn:
          "Google Scholar cannot export cited references (CR) or standardized affiliations needed for co-citation and country maps.",
      },
      {
        letter: "C",
        textVi: "Dùng PoP mà không cần quan tâm đang lấy dữ liệu từ nguồn nào bên trong.",
        textEn: "Use PoP without checking which underlying backend source is selected.",
        isCorrect: false,
        feedbackVi:
          "PoP chỉ là công cụ trung gian. Chất lượng dữ liệu phụ thuộc hoàn toàn vào nguồn bạn chọn (ví dụ Google Scholar sẽ vẫn thiếu trường CR).",
        feedbackEn:
          "PoP is only a retrieval interface. Metadata completeness depends on the backend source you query.",
      },
    ],
  },
  {
    id: "sustainable-mkt",
    tabVi: "Marketing Bền vững & Ngành",
    tabEn: "Sustainable Marketing",
    titleVi: "Tình huống 2: Tổng quan phạm vi kèm báo cáo ngành",
    titleEn: "Scenario 2: Scoping review with industry context",
    promptVi:
      "Bạn làm tổng quan phạm vi về tẩy xanh (greenwashing) trong thời trang nhanh và cần đọc toàn văn bài báo lẫn báo cáo xu hướng doanh nghiệp. Chọn hướng nào?",
    promptEn:
      "You are scoping greenwashing in fast fashion and need full-text academic articles plus company/industry reports. What is best?",
    options: [
      {
        letter: "A",
        textVi: "Chỉ lấy từ khóa từ tiêu đề trên Google Scholar và bỏ qua báo cáo ngành.",
        textEn: "Screen titles only on Google Scholar and skip industry reports.",
        isCorrect: false,
        feedbackVi:
          "Cách này bỏ sót toàn văn tạp chí chuyên ngành Marketing và không khai thác được dữ liệu thực tiễn của ngành thời trang nhanh.",
        feedbackEn:
          "This misses full-text Marketing journals and practical fast-fashion industry context.",
      },
      {
        letter: "B",
        textVi: "Kết hợp Scopus/WoS (tìm bài học thuật chuẩn) với Business Source Complete (toàn văn & báo cáo SWOT/ngành).",
        textEn: "Combine Scopus/WoS (peer-reviewed corpus) with Business Source Complete (full text & industry reports).",
        isCorrect: true,
        feedbackVi:
          "Phối hợp này cân bằng giữa độ bao phủ học thuật có thể tái lập (Scopus/WoS) và tài nguyên thực tiễn chuyên ngành Marketing (EBSCO).",
        feedbackEn:
          "Combining Scopus/WoS with EBSCO balances reproducible academic coverage with rich Marketing industry reports.",
      },
      {
        letter: "C",
        textVi: "Cộng trực tiếp số lượt trích dẫn từ 3 nguồn khác nhau mà không khử trùng lặp.",
        textEn: "Sum raw citation counts from 3 databases without deduplication.",
        isCorrect: false,
        feedbackVi:
          "Mỗi cơ sở dữ liệu có phạm vi lập chỉ mục khác nhau. Cộng trực tiếp sẽ làm sai lệch hoàn toàn chỉ số trích dẫn.",
        feedbackEn:
          "Each database indexes a different corpus; summing raw citation counts double-counts overlapping papers.",
      },
    ],
  },
  {
    id: "open-access",
    tabVi: "Nguồn mở (OpenAlex)",
    tabEn: "Open Sources (OpenAlex)",
    titleVi: "Tình huống 3: Khi chưa có tài khoản thuê bao Scopus/WoS",
    titleEn: "Scenario 3: Researching without paid subscriptions",
    promptVi:
      "Trường hoặc cá nhân chưa có quyền truy cập Scopus/WoS nhưng muốn khảo sát công bố mở và mạng lưới trích dẫn Marketing. Phương án nào đáng cân nhắc?",
    promptEn:
      "You lack Scopus/WoS subscriptions yet want to explore open scholarly records and citation links in Marketing. What should you do?",
    options: [
      {
        letter: "A",
        textVi: "Khảo sát OpenAlex, kiểm tra độ đầy đủ metadata/DOI và lưu lại tham số truy vấn cùng ngày lấy dữ liệu.",
        textEn: "Explore OpenAlex, audit metadata/DOI completeness, and log query parameters and retrieval date.",
        isCorrect: true,
        feedbackVi:
          "OpenAlex hoàn toàn mở, có liên kết trích dẫn phong phú và xuất được dữ liệu phục vụ bibliometrix — vẫn cần kiểm tra đối sánh DOI và tác giả.",
        feedbackEn:
          "OpenAlex is fully open with rich citation links suitable for bibliometrix, provided you audit DOI and author accuracy.",
      },
      {
        letter: "B",
        textVi: "Dùng PoP vì tưởng phần mềm có sẵn kho dữ liệu độc lập giống hệt Scopus.",
        textEn: "Use PoP assuming it hosts its own complete proprietary database equal to Scopus.",
        isCorrect: false,
        feedbackVi:
          "PoP không sở hữu kho dữ liệu riêng. Nó chỉ gửi truy vấn ra nguồn ngoài và trả kết quả về máy.",
        feedbackEn:
          "PoP does not host its own database; it merely queries external sources.",
      },
      {
        letter: "C",
        textVi: "Chỉ trích dẫn từ blog cá nhân và bài tóm tắt trên mạng xã hội.",
        textEn: "Rely exclusively on personal blogs and social media summaries.",
        isCorrect: false,
        feedbackVi:
          "Tài liệu không qua phản biện không đảm bảo độ tin cậy học thuật cho tổng quan nghiên cứu.",
        feedbackEn:
          "Unreviewed web posts lack academic rigor for literature reviews.",
      },
    ],
  },
];

// ============================================================================
// STEP 03: 9 INTERACTIVE METADATA FIELDS (Fictional Marketing Paper)
// ============================================================================

export const MKT_RECORD_FIELDS: RecordFieldDef[] = [
  {
    id: "AU",
    index: "01",
    code: "AU",
    viName: "Tác giả",
    enName: "Authors",
    sampleValue: "Nguyen, Minh T.; Tran, Lan A.; Patel, Raj K.",
    whatIsItVi: "Danh sách tên tác giả đã thực hiện bài báo theo đúng thứ tự công bố.",
    whatIsItEn: "List of authors credited on the publication in published order.",
    usedForVi: "Xác định tác giả năng suất nhất, mạng lưới đồng tác giả (co-authorship) và chỉ số h-index.",
    usedForEn: "Identifies prolific scholars, co-authorship networks, and author citation metrics.",
    pitfallVi: "Tác giả Việt Nam dễ bị ghi sai họ/tên hoặc tách thành 2 nút khác nhau (VD: Nguyen, M.T. vs Nguyen, Minh).",
    pitfallEn: "Author name ambiguity (e.g., Nguyen, M.T. vs Nguyen, Minh) can split one researcher into two nodes.",
    wosTag: "AU / AF",
    scopusCol: "Authors / Author(s) ID",
    ebscoTag: "AU",
  },
  {
    id: "TI",
    index: "02",
    code: "TI",
    viName: "Tiêu đề bài báo",
    enName: "Document Title",
    sampleValue: "Generative AI personalization and impulse buying in live-streaming commerce: Evidence from Gen Z consumers in Vietnam",
    whatIsItVi: "Tên chính thức của công trình khoa học.",
    whatIsItEn: "Official published title of the scholarly article.",
    usedForVi: "Sàng lọc sơ bộ (title screening), đối chiếu trùng lặp và hiển thị bài nổi bật.",
    usedForEn: "Used in initial title screening, deduplication, and displaying landmark papers.",
    pitfallVi: "Đừng quyết định loại bài chỉ dựa trên tiêu đề nếu tóm tắt chứa biến trung gian hoặc bối cảnh bạn cần.",
    pitfallEn: "Do not exclude papers solely by title if the abstract contains relevant mediators or contexts.",
    wosTag: "TI",
    scopusCol: "Title",
    ebscoTag: "TI",
  },
  {
    id: "AB",
    index: "03",
    code: "AB",
    viName: "Tóm tắt",
    enName: "Abstract",
    sampleValue: "Drawing on S-O-R theory, this study examines how AI-driven personalization triggers impulse buying among 520 Gen Z livestream shoppers in Vietnam using PLS-SEM...",
    whatIsItVi: "Đoạn tóm lược mục tiêu, lý thuyết, mẫu khảo sát, phương pháp và kết quả chính của bài.",
    whatIsItEn: "Concise summary of purpose, theory, sample, methods, and key findings.",
    usedForVi: "Sàng lọc tiêu chí đưa vào/loại ra (PRISMA) và phân tích đồng xuất hiện từ vựng trong văn bản.",
    usedForEn: "Screening inclusion/exclusion criteria (PRISMA) and text-mining topic extraction.",
    pitfallVi: "Tóm tắt không thay thế toàn văn khi bạn cần kiểm tra câu chữ thang đo gốc hoặc bảng hệ số hồi quy.",
    pitfallEn: "Abstracts cannot replace full text when extracting exact scale items or regression tables.",
    wosTag: "AB",
    scopusCol: "Abstract",
    ebscoTag: "AB",
  },
  {
    id: "DE_ID",
    index: "04",
    code: "DE / ID",
    codeHint: "DE = Author, ID = Index",
    viName: "Từ khóa",
    enName: "Author Keywords & Index Keywords",
    sampleValue: "DE: generative AI; impulse buying; live commerce; Gen Z  |  ID: electronic commerce; consumer behavior",
    whatIsItVi: "DE là từ khóa tác giả tự đặt; ID (Keywords Plus / Index Keywords) là từ khóa hệ thống tự gán thêm từ tiêu đề tài liệu tham khảo.",
    whatIsItEn: "DE are author-supplied keywords; ID (Keywords Plus / Index Keywords) are system-generated terms.",
    usedForVi: "Vẽ bản đồ đồng xuất hiện từ khóa (keyword co-occurrence) và phát hiện cụm chủ đề mới nổi.",
    usedForEn: "Building keyword co-occurrence maps and identifying emerging thematic clusters.",
    pitfallVi: "Cần hợp nhất từ đồng nghĩa (thesaurus) trước khi vẽ bản đồ: VD gộp 'e-commerce' với 'electronic commerce' và 'Gen Z' với 'Generation Z'.",
    pitfallEn: "Always apply a thesaurus file before mapping to merge variants like 'Gen Z' and 'Generation Z'.",
    wosTag: "DE / ID",
    scopusCol: "Author Keywords / Index Keywords",
    ebscoTag: "DE / KW",
  },
  {
    id: "C1",
    index: "05",
    code: "C1",
    viName: "Cơ quan công tác",
    enName: "Author Affiliations",
    sampleValue: "¹ University A, Ho Chi Minh City, Vietnam; ² School of Marketing, University B, Singapore",
    whatIsItVi: "Tên trường đại học, viện nghiên cứu, thành phố và quốc gia của từng tác giả lúc công bố.",
    whatIsItEn: "Institutional addresses (university, city, country) of authors at publication.",
    usedForVi: "Thống kê trường đại học dẫn đầu và vẽ mạng lưới hợp tác giữa các tổ chức.",
    usedForEn: "Ranks leading institutions and maps inter-university collaboration networks.",
    pitfallVi: "Một tác giả có thể ghi nhiều cơ quan (dual affiliation) — cần lưu ý cách đếm nguyên (full counting) hay phân số (fractional counting).",
    pitfallEn: "Dual affiliations affect institution counts depending on full vs. fractional counting.",
    wosTag: "C1",
    scopusCol: "Affiliations",
    ebscoTag: "AF",
  },
  {
    id: "AU_CO",
    index: "06",
    code: "AU_CO*",
    codeHint: "Derived field",
    viName: "Quốc gia (suy ra từ C1)",
    enName: "Author Countries (derived)",
    sampleValue: "Vietnam; Singapore",
    whatIsItVi: "Trường phái sinh do phần mềm (bibliometrix/VOSviewer) tự tách từ phần cuối của địa chỉ cơ quan C1.",
    whatIsItEn: "Derived country tags extracted automatically from author affiliation strings (C1).",
    usedForVi: "Vẽ bản đồ phân bố địa lý và hợp tác quốc tế trong nghiên cứu Marketing.",
    usedForEn: "Maps geographic distribution and international co-authorship.",
    pitfallVi: "Rất dễ nhầm! Quốc gia cơ quan tác giả KHÔNG đồng nghĩa với quốc gia thu thập mẫu khảo sát hay quốc tịch cá nhân.",
    pitfallEn: "Common pitfall: author affiliation country does NOT always equal the data-collection country or nationality.",
    wosTag: "(suy từ C1)",
    scopusCol: "(suy từ Affiliations)",
    ebscoTag: "(không tự tách)",
  },
  {
    id: "DI",
    index: "07",
    code: "DI",
    viName: "Mã định danh số (DOI)",
    enName: "Digital Object Identifier",
    sampleValue: "10.1016/j.jbusres.2025.114999 (hư cấu)",
    whatIsItVi: "Mã định danh duy nhất và lâu dài gắn với mỗi bài báo điện tử.",
    whatIsItEn: "Persistent unique identifier assigned to an electronic publication.",
    usedForVi: "Khử trùng lặp chính xác nhất khi gộp dữ liệu từ Scopus + Web of Science và tìm nhanh bản gốc.",
    usedForEn: "Most reliable key for deduplicating merged Scopus + WoS datasets and locating full texts.",
    pitfallVi: "Một số kỷ yếu hội nghị hoặc bài cũ không có DOI — cần kết hợp so khớp tiêu đề + năm + tác giả đầu.",
    pitfallEn: "Older papers or proceedings may lack DOIs; combine with title + year + first-author matching.",
    wosTag: "DI",
    scopusCol: "DOI",
    ebscoTag: "DI",
  },
  {
    id: "CR",
    index: "08",
    code: "CR",
    viName: "Tài liệu tham khảo trích dẫn",
    enName: "Cited References",
    sampleValue: "Donthu N., 2021, J. Bus. Res.; Paul J., 2021, Int. J. Consum. Stud.; Henseler J., 2015, JAMS",
    whatIsItVi: "Danh sách các công trình mà bài báo A trích dẫn lại ở cuối bài (chiều đi ra: A → B, C).",
    whatIsItEn: "List of prior works cited by paper A (outgoing direction: A → B, C).",
    usedForVi: "Nền tảng bắt buộc để chạy đồng trích dẫn (co-citation), cặp thư mục (bibliographic coupling) và xác định bài kinh điển.",
    usedForEn: "Required for co-citation analysis, bibliographic coupling, and intellectual-base mapping.",
    pitfallVi: "Đừng quên tích ô Include References (Scopus) hoặc Full Record and Cited References (WoS) khi xuất file.",
    pitfallEn: "Forgetting to check Include References (Scopus) or Cited References (WoS) leaves this column blank.",
    wosTag: "CR",
    scopusCol: "References",
    ebscoTag: "(thường không đủ)",
  },
  {
    id: "TC",
    index: "09",
    code: "TC",
    viName: "Lượt trích dẫn nhận được",
    enName: "Times Cited",
    sampleValue: "42 (tại nguồn giả định, ngày 2026-11-25)",
    whatIsItVi: "Số lượng công trình khác đã trích dẫn lại bài báo A (chiều đi vào: X → A).",
    whatIsItEn: "Number of subsequent documents citing paper A (incoming direction: X → A).",
    usedForVi: "Đánh giá tầm ảnh hưởng học thuật và phát hiện các bài báo trọng yếu (most-cited articles).",
    usedForEn: "Measures citation impact and ranks most-cited articles.",
    pitfallVi: "Số trích dẫn luôn biến động theo thời gian và khác nhau giữa Scopus, WoS, Google Scholar — luôn ghi rõ ngày xuất!",
    pitfallEn: "Times Cited changes daily and differs across databases—always record the export date!",
    wosTag: "TC / Z9",
    scopusCol: "Cited by",
    ebscoTag: "(không đồng nhất)",
  },
];

// ============================================================================
// STEP 04: EXPORT SIMULATOR DATA
// ============================================================================

export const MKT_EXPORT_FORMATS: Record<DbSourceId, string[]> = {
  scopus: ["CSV", "Plain Text", "RIS", "BibTeX"],
  wos: ["Plain Text", "Tab-delimited", "Export to Excel"],
};

export const MKT_EXPORT_GOALS: ExportGoalDef[] = [
  {
    id: "cocitation",
    labelVi: "Phân tích đồng trích dẫn & mạng lưới",
    labelEn: "Co-citation & network mapping",
    requiredFields: ["AU", "TI", "DI", "CR", "TC"],
    recommendedFields: ["AU", "TI", "AB", "DE_ID", "C1", "AU_CO", "DI", "CR", "TC"],
    tipScopusVi: "Trên Scopus CSV: chọn Citation information + Bibliographical information + Abstract & keywords + Include References.",
    tipScopusEn: "On Scopus CSV: tick Citation info + Bibliographical info + Abstract & keywords + Include References.",
    tipWosVi: "Trên WoS Core: chọn Record Content = Full Record and Cited References (Plain Text hoặc Tab-delimited).",
    tipWosEn: "On WoS Core: select Record Content = Full Record and Cited References (Plain Text or Tab-delimited).",
  },
  {
    id: "screening",
    labelVi: "Sàng lọc chủ đề & từ khóa nghiên cứu",
    labelEn: "Topic & keyword screening",
    requiredFields: ["AU", "TI", "AB", "DE_ID", "DI"],
    recommendedFields: ["AU", "TI", "AB", "DE_ID", "DI", "TC"],
    tipScopusVi: "Trên Scopus: xuất CSV/RIS kèm Title, Abstract và Author/Index Keywords để nhập vào Rayyan hoặc Covidence.",
    tipScopusEn: "On Scopus: export CSV/RIS with Title, Abstract, and Keywords for Rayyan/Covidence screening.",
    tipWosVi: "Trên WoS: chọn Full Record (chưa bắt buộc Cited References ở bước sàng lọc tiêu đề – tóm tắt).",
    tipWosEn: "On WoS: Full Record suffices for initial title–abstract screening.",
  },
  {
    id: "collab",
    labelVi: "Phân tích hợp tác tác giả & quốc gia",
    labelEn: "Author & country collaboration",
    requiredFields: ["AU", "TI", "C1", "AU_CO", "DI"],
    recommendedFields: ["AU", "TI", "C1", "AU_CO", "DI", "TC"],
    tipScopusVi: "Trên Scopus: đảm bảo tích mục Bibliographical information để giữ đủ cột Affiliations.",
    tipScopusEn: "On Scopus: tick Bibliographical information to retain Affiliations.",
    tipWosVi: "Trên WoS: trường C1 lưu toàn bộ cơ quan công tác để bibliometrix tự tách quốc gia AU_CO.",
    tipWosEn: "On WoS: C1 stores full affiliation addresses so bibliometrix can extract AU_CO.",
  },
];

export const MKT_REAL_EXPORT_GUIDES: RealExportGuide[] = [
  {
    id: "scopus",
    name: "Scopus",
    stepsVi: "Chạy Advanced Search → Select all → Export → Chọn CSV (hoặc BibTeX/RIS) → Tích đủ 4 nhóm gồm Include References.",
    stepsEn: "Run Advanced Search → Select all → Export → Choose CSV (or BibTeX/RIS) → Tick all groups including References.",
    url: "https://service.elsevier.com/app/answers/detail/a_id/11270/supporthub/scopus/",
  },
  {
    id: "wos",
    name: "Web of Science Core Collection",
    stepsVi: "Chạy truy vấn TS= → Export → Plain Text File (hoặc Tab-delimited) → Chọn Record Content: Full Record and Cited References (tối đa 500 bài/lô).",
    stepsEn: "Run TS= query → Export → Plain Text File (or Tab-delimited) → Full Record and Cited References (max 500/batch).",
    url: "https://webofscience.help.clarivate.com/",
  },
  {
    id: "ebsco",
    name: "Business Source Complete (EBSCO)",
    stepsVi: "Share → Add results to folder → Mở Folder → Export → Direct Export in RIS Format hoặc Download CSV.",
    stepsEn: "Share → Add results to folder → Open Folder → Export → Direct Export in RIS Format or CSV.",
    url: "https://connect.ebsco.com/",
  },
  {
    id: "scholar",
    name: "Google Scholar",
    stepsVi: "Không có xuất hàng loạt chuẩn; có thể lưu từng bài vào My Library rồi chọn Export BibTeX/EndNote/CSV.",
    stepsEn: "No bulk export; save individual records to My Library, then export BibTeX/EndNote/CSV.",
    url: "https://scholar.google.com/intl/en/scholar/about.html",
  },
  {
    id: "pop",
    name: "Publish or Perish (PoP)",
    stepsVi: "Chọn nguồn backend (OpenAlex / Crossref / Google Scholar) → Search → File → Save Results → Results as CSV / RIS / BibTeX.",
    stepsEn: "Select backend (OpenAlex / Crossref / Google Scholar) → Search → File → Save Results → CSV / RIS / BibTeX.",
    url: "https://harzing.com/resources/publish-or-perish/manual",
  },
];

// ============================================================================
// STEP 05: SUPPLEMENTARY SOURCES & MARKETING SPECIALIST LISTS
// ============================================================================

export const MKT_SUPPORT_SOURCES: SupportSourceCard[] = [
  {
    id: "openalex",
    name: "OpenAlex",
    badge: "OA",
    needVi: "Khảo sát mở & mạng trích dẫn",
    needEn: "Open discovery & citation graph",
    descVi: "Kho dữ liệu học thuật mở miễn phí thay thế Microsoft Academic Graph, có API mở và hỗ trợ phân tích trích dẫn quy mô lớn.",
    descEn: "Open scholarly graph succeeding Microsoft Academic Graph, offering a free API and broad citation coverage.",
    mustCheckVi: "Kiểm tra lại độ đầy đủ của abstract, từ khóa tác giả và khử trùng lặp tên tác giả.",
    mustCheckEn: "Audit abstract completeness, author keywords, and author disambiguation.",
    docUrl: "https://openalex.org/",
  },
  {
    id: "crossref",
    name: "Crossref",
    badge: "CR",
    needVi: "Xác thực DOI & siêu dữ liệu gốc",
    needEn: "DOI verification & metadata",
    descVi: "Cơ quan đăng ký DOI chính thức cho tạp chí khoa học, cực kỳ tin cậy để xác thực năm xuất bản, số tập/trang và đường dẫn gốc.",
    descEn: "Official DOI registration agency ideal for verifying publication year, volume/pages, and publisher links.",
    mustCheckVi: "Không phải mọi bài trên Crossref đều có sẵn abstract hoặc danh sách tham khảo mở.",
    mustCheckEn: "Not all Crossref records include open abstracts or cited references.",
    docUrl: "https://www.crossref.org/",
  },
  {
    id: "dimensions",
    name: "Dimensions",
    badge: "DM",
    needVi: "Liên kết tài trợ, bằng sáng chế & chính sách",
    needEn: "Grants, patents & policy links",
    descVi: "Nền tảng của Digital Science kết nối bài báo khoa học với dự án tài trợ, dữ liệu mở và trích dẫn chính sách (Altmetric).",
    descEn: "Digital Science platform linking publications with grants, datasets, patents, and policy documents.",
    mustCheckVi: "Bản miễn phí giới hạn một số tính năng xuất hàng loạt nâng cao.",
    mustCheckEn: "Free tier limits certain advanced bulk export capabilities.",
    docUrl: "https://www.dimensions.ai/",
  },
  {
    id: "doaj",
    name: "DOAJ",
    badge: "DJ",
    needVi: "Kiểm tra tạp chí Truy cập Mở uy tín",
    needEn: "Vetting Open Access journals",
    descVi: "Danh mục các tạp chí Open Access có quy trình phản biện minh bạch, giúp tránh tạp chí săn mồi (predatory journals).",
    descEn: "Directory of vetted, peer-reviewed Open Access journals helping avoid predatory venues.",
    mustCheckVi: "DOAJ là danh mục tạp chí, không dùng làm kho trích dẫn để vẽ mạng đồng trích dẫn.",
    mustCheckEn: "DOAJ is a journal directory, not a citation database for co-citation mapping.",
    docUrl: "https://doaj.org/",
  },
  {
    id: "vjol",
    name: "VJOL (Tạp chí Khoa học Việt Nam)",
    badge: "VN",
    needVi: "Bổ sung nghiên cứu bối cảnh Việt Nam",
    needEn: "Local Vietnamese context",
    descVi: "Cơ sở dữ liệu tạp chí khoa học Việt Nam trực tuyến, hữu ích khi khảo sát thực trạng Marketing và hành vi người tiêu dùng trong nước.",
    descEn: "Vietnam Journals Online hosting domestic peer-reviewed research on Vietnamese consumers and markets.",
    mustCheckVi: "Thường cần nhập và chuẩn hóa thủ công sang Excel/Zotero vì chưa có xuất CSV chuẩn bibliometrix.",
    mustCheckEn: "Often requires manual structuring for review matrices since native bibliometrix export is absent.",
    docUrl: "https://vjol.info.vn/",
  },
];

export const MKT_SPECIALIST_LISTS = [
  {
    name: "ABDC Journal Quality List",
    descVi: "Bảng xếp hạng tạp chí Kinh doanh & Marketing uy tín của Úc (A*, A, B, C) dùng phổ biến để chọn tập bài chất lượng cao.",
    descEn: "Australian Business Deans Council ranking (A*, A, B, C) widely used to filter high-quality Marketing journals.",
    url: "https://abdc.edu.au/abdc-journal-quality-list/",
  },
  {
    name: "Chartered ABS / AJG",
    descVi: "Danh mục Academic Journal Guide (1–4*) dùng làm tiêu chuẩn sàng lọc chất lượng tạp chí Marketing ở châu Âu & quốc tế.",
    descEn: "Academic Journal Guide (1–4*) benchmark for Marketing and Management scholarship.",
    url: "https://charteredabs.org/academic-journal-guide/",
  },
  {
    name: "WARC (World Advertising Research Center)",
    descVi: "Kho case study quảng cáo, hiệu quả chiến dịch và báo cáo ngành Marketing thực tiễn (phù hợp cho thảo luận quản trị).",
    descEn: "Industry advertising effectiveness case studies and consumer insights complementing academic reviews.",
    url: "https://www.warc.com/",
  },
];

// ============================================================================
// STEP 06: 7-ITEM PROCESS CHECKLIST
// ============================================================================

export const MKT_CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {
    id: "chk-1",
    titleVi: "Nguồn và phạm vi",
    titleEn: "Source & collection scope",
    descVi: "Ghi rõ tên cơ sở dữ liệu, chỉ mục/collection (SSCI, ESCI, Scopus) và lý do chọn nguồn.",
    descEn: "Record exact database name, index/collection (SSCI, ESCI, Scopus), and rationale.",
  },
  {
    id: "chk-2",
    titleVi: "Truy vấn chính xác",
    titleEn: "Exact search string",
    descVi: "Lưu nguyên văn chuỗi Boolean (TITLE-ABS-KEY / TS) gồm đầy đủ ngoặc đơn và ký tự đại diện.",
    descEn: "Save the verbatim Boolean string including all parentheses and wildcards.",
  },
  {
    id: "chk-3",
    titleVi: "Bộ lọc và giới hạn",
    titleEn: "Filters & limits",
    descVi: "Ghi lại năm xuất bản, ngôn ngữ, loại tài liệu (Article/Review) và lĩnh vực (Business, Management & Accounting).",
    descEn: "Log year span, language, document types (Article/Review), and subject area filters.",
  },
  {
    id: "chk-4",
    titleVi: "Ngày tìm và số lượng",
    titleEn: "Date & hit counts",
    descVi: "Ghi ngày giờ chạy truy vấn, múi giờ, tổng số kết quả hiển thị và số bản ghi thực xuất.",
    descEn: "Record retrieval date/time, timezone, total hits displayed, and records exported.",
  },
  {
    id: "chk-5",
    titleVi: "File dữ liệu gốc",
    titleEn: "Raw data snapshot",
    descVi: "Lưu bản gốc nguyên vẹn (CSV/Plain Text) trước khi chỉnh sửa hay khử trùng lặp.",
    descEn: "Archive unmodified raw exports (CSV/Plain Text) before cleaning or deduplication.",
  },
  {
    id: "chk-6",
    titleVi: "Nhật ký xử lý & làm sạch",
    titleEn: "Cleaning & thesaurus log",
    descVi: "Ghi số bài trùng đã loại bỏ, file gộp từ đồng nghĩa (thesaurus) và quy tắc sàng lọc PRISMA.",
    descEn: "Document deduplicated counts, synonym thesaurus files, and PRISMA screening rules.",
  },
  {
    id: "chk-7",
    titleVi: "Công cụ và phiên bản",
    titleEn: "Software & versions",
    descVi: "Ghi rõ phiên bản VOSviewer, R/bibliometrix, Excel hoặc Zotero và ngày cập nhật số trích dẫn.",
    descEn: "Note exact versions of VOSviewer, R/bibliometrix, Zotero, and citation snapshot date.",
  },
];

// ============================================================================
// STEP 07: 10-QUESTION MARKETING DATABASE QUIZ
// ============================================================================

export const MKT_DB_QUIZ: DbQuizQuestion[] = [
  {
    id: "dq1",
    promptVi: "Phát biểu nào đúng nhất về Publish or Perish (PoP)?",
    promptEn: "Which statement best describes Publish or Perish (PoP)?",
    options: [
      { letter: "A", vi: "Là cơ sở dữ liệu trích dẫn độc lập ngang hàng Scopus.", en: "An independent citation database equal to Scopus." },
      { letter: "B", vi: "Là phần mềm lấy dữ liệu từ nguồn bên ngoài (OpenAlex, Crossref, Google Scholar...) và tính chỉ số.", en: "A software tool retrieving data from external sources and computing metrics." },
      { letter: "C", vi: "Chỉ dùng để tải toàn văn PDF sách giáo khoa.", en: "Only used for downloading textbook PDFs." },
      { letter: "D", vi: "Tự động bảo đảm 100% có đủ trường tài liệu tham khảo (CR).", en: "Automatically guarantees 100% complete cited references (CR)." },
    ],
    correct: "B",
    explanationVi: "PoP không sở hữu kho dữ liệu riêng; chất lượng metadata phụ thuộc hoàn toàn vào nguồn backend bạn chọn.",
    explanationEn: "PoP has no independent database; metadata completeness depends on the backend source selected.",
  },
  {
    id: "dq2",
    promptVi: "Khi phân tích đồng trích dẫn (co-citation) trong Marketing, trường dữ liệu nào BẮT BUỘC phải xuất?",
    promptEn: "Which metadata field is MANDATORY for co-citation analysis in Marketing?",
    options: [
      { letter: "A", vi: "Chỉ cần Tiêu đề (TI) và Năm xuất bản.", en: "Title (TI) and Year only." },
      { letter: "B", vi: "Tài liệu tham khảo trích dẫn (CR / References).", en: "Cited References (CR / References)." },
      { letter: "C", vi: "Số trang của bài báo.", en: "Page numbers." },
      { letter: "D", vi: "Ảnh bìa tạp chí.", en: "Journal cover image." },
    ],
    correct: "B",
    explanationVi: "Đồng trích dẫn phân tích các cặp tài liệu cùng được trích trong danh mục CR (References) của tập bài nghiên cứu.",
    explanationEn: "Co-citation measures how frequently two references appear together inside the CR (References) field.",
  },
  {
    id: "dq3",
    promptVi: "Sự khác biệt giữa trường CR và TC là gì?",
    promptEn: "What distinguishes CR from TC?",
    options: [
      { letter: "A", vi: "CR là bài A trích dẫn ai (đi ra); TC là số lần người khác trích dẫn bài A (đi vào).", en: "CR lists works cited BY A (outgoing); TC counts works citing A (incoming)." },
      { letter: "B", vi: "Hai trường này hoàn toàn giống nhau.", en: "They are identical fields." },
      { letter: "C", vi: "TC là từ khóa tác giả; CR là quốc gia.", en: "TC is keywords; CR is country." },
      { letter: "D", vi: "CR chỉ dùng cho Google Scholar.", en: "CR only exists on Google Scholar." },
    ],
    correct: "A",
    explanationVi: "Hãy nhớ: CR là chiều đi ra (A → B, C), còn TC là chiều đi vào (X → A).",
    explanationEn: "CR represents outgoing references (A → B, C); TC counts incoming citations (X → A).",
  },
  {
    id: "dq4",
    promptVi: "Trong bản ghi mẫu, quốc gia suy ra từ địa chỉ cơ quan (AU_CO*) phản ánh điều gì?",
    promptEn: "What does the derived country field (AU_CO*) reflect?",
    options: [
      { letter: "A", vi: "Quốc gia nơi thu thập mẫu khảo sát người tiêu dùng.", en: "The country where consumer survey data were collected." },
      { letter: "B", vi: "Quốc tịch hợp pháp của từng tác giả.", en: "Legal citizenship of each author." },
      { letter: "C", vi: "Quốc gia nơi đặt cơ quan công tác (C1) của tác giả lúc công bố.", en: "Country of the author's affiliated institution (C1) at publication." },
      { letter: "D", vi: "Quốc gia xuất bản tạp chí.", en: "Country of the journal publisher." },
    ],
    correct: "C",
    explanationVi: "Rất nhiều nghiên cứu bị nhầm giữa quốc gia cơ quan tác giả với bối cảnh thu thập dữ liệu khảo sát.",
    explanationEn: "Do not confuse author affiliation country with the empirical data-collection geography.",
  },
  {
    id: "dq5",
    promptVi: "Trên Web of Science, DE và ID (Keywords Plus) khác nhau thế nào?",
    promptEn: "On Web of Science, how do DE and ID (Keywords Plus) differ?",
    options: [
      { letter: "A", vi: "DE do tác giả tự đặt; ID do hệ thống tự sinh từ tiêu đề tài liệu tham khảo.", en: "DE are author-supplied; ID are algorithmically generated from cited titles." },
      { letter: "B", vi: "ID do tác giả tự đặt; DE là mã DOI.", en: "ID are author keywords; DE is the DOI." },
      { letter: "C", vi: "Cả hai đều là tên trường đại học.", en: "Both store university names." },
      { letter: "D", vi: "Chỉ ID mới xuất được sang Excel.", en: "Only ID can be exported to Excel." },
    ],
    correct: "A",
    explanationVi: "DE phản ánh ngôn ngữ chính tác giả chọn; ID giúp mở rộng chủ đề nhưng cần đọc kiểm tra vì có thể chứa từ rộng.",
    explanationEn: "DE reflects author terminology while ID broadens topic signals from cited reference titles.",
  },
  {
    id: "dq6",
    promptVi: "Khi gộp dữ liệu bài báo từ cả Scopus và Web of Science, mã nào đáng tin cậy nhất để khử trùng lặp?",
    promptEn: "When merging Scopus and Web of Science records, which identifier is best for deduplication?",
    options: [
      { letter: "A", vi: "Lượt trích dẫn (TC).", en: "Times Cited (TC)." },
      { letter: "B", vi: "Mã DOI (kết hợp kiểm tra tiêu đề + năm nếu thiếu DOI).", en: "DOI (paired with title + year for records lacking DOIs)." },
      { letter: "C", vi: "Ngôn ngữ bài viết.", en: "Article language." },
      { letter: "D", vi: "Số lượng từ khóa.", en: "Keyword count." },
    ],
    correct: "B",
    explanationVi: "DOI là mã định danh duy nhất; tuy nhiên với bài cũ thiếu DOI, cần kiểm tra thêm tiêu đề + năm + tác giả đầu.",
    explanationEn: "DOI is the cleanest unique key, backed by title/year matching for records without DOIs.",
  },
  {
    id: "dq7",
    promptVi: "Sai lầm nghiêm trọng nhất khi gộp lượt trích dẫn của cùng 1 bài từ Scopus và Google Scholar là gì?",
    promptEn: "What is the biggest mistake when merging citation counts for one article across Scopus and Google Scholar?",
    options: [
      { letter: "A", vi: "Ghi chú riêng từng nguồn.", en: "Reporting each source separately." },
      { letter: "B", vi: "Cộng trực tiếp hai con số lại với nhau (dẫn đến đếm trùng).", en: "Summing the two numbers directly (double-counting)." },
      { letter: "C", vi: "Ghi rõ ngày lấy dữ liệu.", en: "Recording the retrieval date." },
      { letter: "D", vi: "Chọn 1 nguồn chính thống nhất để báo cáo.", en: "Using one primary source consistently." },
    ],
    correct: "B",
    explanationVi: "Phạm vi lập chỉ mục của hai nguồn giao nhau rất lớn; cộng trực tiếp sẽ làm sai lệch số liệu nghiêm trọng.",
    explanationEn: "Their corpora overlap heavily; summing raw counts double-counts citing papers.",
  },
  {
    id: "dq8",
    promptVi: "Để chọn tạp chí Marketing chất lượng cao ngoài Scopus/WoS, hai danh mục uy tín nào thường được cộng đồng học thuật tham khảo?",
    promptEn: "Which two specialist ranking lists are widely used to vet Marketing journal quality?",
    options: [
      { letter: "A", vi: "ABDC Journal Quality List và Chartered ABS / AJG.", en: "ABDC Journal Quality List and Chartered ABS / AJG." },
      { letter: "B", vi: "Danh sách hashtag TikTok và blog cá nhân.", en: "TikTok hashtags and personal blogs." },
      { letter: "C", vi: "Wikipedia và diễn đàn rao vặt.", en: "Wikipedia and classifieds." },
      { letter: "D", vi: "Chỉ số tải ứng dụng di động.", en: "Mobile app download rankings." },
    ],
    correct: "A",
    explanationVi: "ABDC (A*, A, B, C) và Chartered ABS/AJG (1–4*) là hai thước đo chất lượng tạp chí chuẩn trong lĩnh vực Kinh doanh – Marketing.",
    explanationEn: "ABDC and Chartered ABS/AJG are the gold-standard quality benchmarks in Business & Marketing.",
  },
  {
    id: "dq9",
    promptVi: "Theo chuẩn tái lập PRISMA-S, hồ sơ tìm kiếm nên lưu những gì?",
    promptEn: "Under PRISMA-S reproducibility guidelines, what must be archived?",
    options: [
      { letter: "A", vi: "Chỉ cần lưu mỗi hình vẽ VOSviewer cuối cùng.", en: "Only the final VOSviewer screenshot." },
      { letter: "B", vi: "Nguồn, chuỗi Boolean chính xác, bộ lọc, ngày chạy, số kết quả và file dữ liệu gốc.", en: "Sources, exact Boolean string, filters, date, hit counts, and raw exports." },
      { letter: "C", vi: "Chỉ lưu 5 bài báo hay nhất.", en: "Only the 5 best articles." },
      { letter: "D", vi: "Không cần lưu gì nếu đã viết xong phần Kết luận.", en: "Nothing once the Conclusion is written." },
    ],
    correct: "B",
    explanationVi: "Lưu trọn bộ nhật ký và file gốc giúp phản biện quốc tế kiểm chứng và tái lập đúng quy trình của bạn.",
    explanationEn: "Full documentation allows reviewers to verify and reproduce your search protocol.",
  },
  {
    id: "dq10",
    promptVi: "Tại sao nguồn DOAJ hữu ích khi sàng lọc tạp chí Truy cập Mở (Open Access)?",
    promptEn: "Why is DOAJ valuable when screening Open Access journals?",
    options: [
      { letter: "A", vi: "Giúp xác minh tạp chí OA có quy trình phản biện minh bạch, tránh tạp chí săn mồi.", en: "It verifies peer-reviewed Open Access journals to avoid predatory venues." },
      { letter: "B", vi: "Dùng để thay thế hoàn toàn việc xuất Cited References từ Scopus.", en: "It replaces Scopus Cited References exports." },
      { letter: "C", vi: "Tự động dịch toàn văn sang tiếng Việt.", en: "It auto-translates full texts to Vietnamese." },
      { letter: "D", vi: "Tính sẵn điểm tác động JIF của Clarivate.", en: "It calculates Clarivate's Journal Impact Factor." },
    ],
    correct: "A",
    explanationVi: "DOAJ thẩm định tiêu chuẩn đạo đức và phản biện cho tạp chí mở, đóng vai trò như bộ lọc an toàn chất lượng.",
    explanationEn: "DOAJ vets editorial transparency and peer review in Open Access publishing.",
  },
];

// ============================================================================
// PURE CSV BUILDERS (UTF-8 BOM Safe)
// ============================================================================

const csvEscape = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;

export function buildSimulatedExportCsv(
  source: DbSourceId,
  format: string,
  goal: DbGoalId,
  selectedFieldIds: string[]
): string {
  const exportedAt = new Date().toISOString().slice(0, 10);
  const cols: string[] = [
    "DATA_TYPE",
    "YEAR",
    "SOURCE_ID",
    "EXPORTED_AT",
    "SIMULATED_SOURCE",
    "SIMULATED_FORMAT",
    "SIMULATED_GOAL",
  ];
  const row: string[] = [
    "PRACTICE_ONLY_NOT_REAL_DATA",
    "2025",
    "MKT-DEMO-001",
    exportedAt,
    source === "scopus" ? "Scopus" : "WoS Core Collection",
    format,
    goal,
  ];

  if (selectedFieldIds.includes("AU")) {
    cols.push("AU");
    row.push("Nguyen, Minh T.; Tran, Lan A.; Patel, Raj K.");
  }
  if (selectedFieldIds.includes("TI")) {
    cols.push("TI");
    row.push("Generative AI personalization and impulse buying in live-streaming commerce: Evidence from Gen Z consumers in Vietnam");
  }
  if (selectedFieldIds.includes("AB")) {
    cols.push("AB");
    row.push("Drawing on S-O-R theory, this study examines how AI-driven personalization triggers impulse buying among 520 Gen Z livestream shoppers in Vietnam using PLS-SEM.");
  }
  if (selectedFieldIds.includes("DE_ID")) {
    cols.push("DE", "ID");
    row.push("generative AI; impulse buying; live commerce; Gen Z", "electronic commerce; consumer behavior");
  }
  if (selectedFieldIds.includes("C1")) {
    cols.push("C1");
    row.push("University A, Ho Chi Minh City, Vietnam; University B, Singapore");
  }
  if (selectedFieldIds.includes("AU_CO")) {
    cols.push("AU_CO");
    row.push("Vietnam; Singapore");
  }
  if (selectedFieldIds.includes("DI")) {
    cols.push("DI");
    row.push("10.1016/j.jbusres.2025.114999");
  }
  if (selectedFieldIds.includes("CR")) {
    cols.push("CR");
    row.push("Donthu N., 2021, J. Bus. Res.; Paul J., 2021, Int. J. Consum. Stud.; Henseler J., 2015, JAMS");
  }
  if (selectedFieldIds.includes("TC")) {
    cols.push("TC", "CITATION_SOURCE", "CITATION_DATE");
    row.push("42", "Demo", exportedAt);
  }

  return "\uFEFF" + [cols.map(csvEscape).join(","), row.map(csvEscape).join(",")].join("\n");
}

export function buildFieldCodeTableCsv(): string {
  const header = [
    "Trường dữ liệu",
    "Viết tắt WoS/bibliometrix",
    "Tên tiếng Anh",
    "WoS Plain Text",
    "Scopus CSV",
    "EBSCO",
    "Cách dùng",
    "Lưu ý",
  ];
  const rows = MKT_RECORD_FIELDS.map((f) => [
    f.viName,
    f.code,
    f.enName,
    f.wosTag,
    f.scopusCol,
    f.ebscoTag,
    f.usedForVi,
    f.pitfallVi,
  ]);
  return "\uFEFF" + [header, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
}

export function buildSearchLogTemplateCsv(): string {
  const header = [
    "Mã truy vấn",
    "Nguồn dữ liệu",
    "Nền tảng / Công cụ",
    "Collection / Chỉ mục",
    "Phạm vi năm",
    "Câu lệnh chính xác",
    "Search Details",
    "Bộ lọc",
    "Sắp xếp",
    "Giới hạn thu thập",
    "Ngày tìm YYYY-MM-DD",
    "Giờ tìm",
    "Múi giờ",
    "Số kết quả hiển thị",
    "Số bản ghi xuất",
    "Định dạng",
    "Trường đã chọn",
    "Lô / Khoảng bản ghi",
    "Tên file gốc",
    "Phiên bản phần mềm",
    "Nguồn số trích dẫn",
    "Ngày lấy trích dẫn",
    "Ghi chú xử lý",
  ];
  const sampleRow = [
    "Q01-MKT",
    "Scopus",
    "Elsevier Scopus Web",
    "Core Scopus",
    "2018-2026",
    'TITLE-ABS-KEY(("impulse buy*" OR "impulsive buying") AND ("live commerce" OR "live-streaming commerce") AND ("Gen Z" OR "Generation Z"))',
    "Default Scopus parsing",
    "Article, Review; English; Business, Management and Accounting",
    "Date (newest)",
    "Include References ticked",
    new Date().toISOString().slice(0, 10),
    "14:30",
    "UTC+7",
    "196",
    "196",
    "CSV",
    "AU,TI,AB,DE,ID,C1,DI,CR,TC",
    "1-196",
    "scopus_livecommerce_raw.csv",
    "VOSviewer 1.6.20 / bibliometrix 4.3",
    "Scopus",
    new Date().toISOString().slice(0, 10),
    "Mẫu minh họa PRISMA-S cho Marketing",
  ];
  return "\uFEFF" + [header, sampleRow].map((r) => r.map(csvEscape).join(",")).join("\n");
}

export function buildQuizResultCsv(
  score: number,
  answers: Record<string, "A" | "B" | "C" | "D">,
  isEn: boolean
): string {
  const submittedAt = new Date().toISOString();
  const header = [
    "Quiz",
    "Score",
    "Max",
    "Submitted ISO",
    "Question #",
    "Prompt",
    "Selected",
    "Correct",
    "Result",
    "Explanation",
  ];
  const rows = MKT_DB_QUIZ.map((q, idx) => {
    const picked = answers[q.id] || "";
    const ok = picked === q.correct;
    return [
      "Marketing Database Lab",
      String(score),
      String(MKT_DB_QUIZ.length),
      submittedAt,
      String(idx + 1),
      isEn ? q.promptEn : q.promptVi,
      picked,
      q.correct,
      ok ? "Correct" : "Incorrect",
      isEn ? q.explanationEn : q.explanationVi,
    ];
  });
  return "\uFEFF" + [header, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
}
