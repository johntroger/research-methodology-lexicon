import { removeVietnameseTones } from "@/lib/vietnamese-normalizer";

// ============================================================================
// TYPES
// ============================================================================

export type ResearchMode = "bibliometric" | "scoping";
export type LabTab = "pcc" | "boolean" | "database" | "screening" | "synthesis" | "protocol";
export type DatabaseSyntax = "scopus" | "wos";
export type FieldScope = "all" | "title";

export type BooleanTopology =
  | "A_AND_B"
  | "A_OR_B"
  | "A_AND_B_AND_C"
  | "A_ONLY"
  | "A_OR_B_AND_C"
  | "A_OR_BC"
  | "AB_NOT_C";

export interface EnTermOption {
  term: string;
  defaultSelected?: boolean;
  warningVi?: string;
  warningEn?: string;
}

export interface SubFeatureGroup {
  labelVi: string;
  labelEn: string;
  terms: EnTermOption[];
}

export interface TermEntry {
  id: string;
  kind: "concept" | "population" | "context";
  vi: string;
  en: string;
  boundaryVi: string;
  boundaryEn: string;
  terms: EnTermOption[];
  subFeature?: SubFeatureGroup;
  synonyms?: string[];
}

export interface MarketingExample {
  id: string;
  titleVi: string;
  titleEn: string;
  category: string;
  mode: ResearchMode;
  conceptId: string;
  populationId: string;
  contextId: string;
  questionVi: string;
  questionEn: string;
}

export interface QuestionAngle {
  id: string;
  code: string;
  labelVi: string;
  labelEn: string;
  templateVi: Record<
    ResearchMode,
    (c: string, p: string, ctx: string) => string
  >;
  templateEn: Record<
    ResearchMode,
    (c: string, p: string, ctx: string) => string
  >;
  goalVi: string;
  goalEn: string;
  dataNeededVi: string;
  dataNeededEn: string;
  approachVi: string;
  approachEn: string;
  limitationsVi: string;
  limitationsEn: string;
}

export interface BooleanOperatorDoc {
  id: string;
  symbol: string;
  nameVi: string;
  nameEn: string;
  group: "core" | "advanced";
  tone: "blue" | "emerald" | "rose" | "purple" | "teal" | "amber";
  shortVi: string;
  shortEn: string;
  meaningVi: string;
  meaningEn: string;
  exampleScopus: string;
  exampleWos: string;
  noteVi: string;
  noteEn: string;
}

export interface QuizQuestion {
  id: string;
  promptVi: string;
  promptEn: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanationVi: string;
  explanationEn: string;
}

export interface FixItDrill {
  id: string;
  titleVi: string;
  titleEn: string;
  promptVi: string;
  promptEn: string;
  brokenQuery: string;
  hintVi: string;
  hintEn: string;
  modelSolution: string;
  validate: (input: string) => { ok: boolean; feedbackVi: string; feedbackEn: string };
}

export interface SearchLogEntry {
  id: string;
  version: string;
  date: string;
  database: DatabaseSyntax;
  query: string;
  adjustment: string;
  reason: string;
  hits: string;
}

export interface QueryGroupInput {
  key: "A" | "B" | "C" | "D";
  label: string;
  terms: string[];
  enabled: boolean;
}

export interface HandoffPayload {
  conceptLabel: string;
  populationLabel: string;
  contextLabel: string;
  conceptTerms: string[];
  populationTerms: string[];
  contextTerms: string[];
  subTerms: string[];
  subLabel?: string;
  question?: string;
}

// ============================================================================
// 1. CATEGORIES (10 Marketing Research Domains)
// ============================================================================

export const MKT_CATEGORIES: { id: string; vi: string; en: string }[] = [
  { id: "consumer-behavior", vi: "Hành vi Người tiêu dùng & Tâm lý học", en: "Consumer Behavior & Psychology" },
  { id: "brand-imc", vi: "Thương hiệu & Truyền thông Tích hợp", en: "Branding & Integrated Communications" },
  { id: "digital-social", vi: "Digital Marketing, Mạng xã hội & Influencer", en: "Digital, Social Media & Influencer" },
  { id: "ai-martech", vi: "AI, Dữ liệu lớn & MarTech", en: "AI, Big Data & MarTech" },
  { id: "ecommerce-omnichannel", vi: "Thương mại điện tử & Đa kênh", en: "E-Commerce & Omnichannel" },
  { id: "cx-service", vi: "Trải nghiệm Khách hàng & Marketing Dịch vụ", en: "Customer Experience & Service Marketing" },
  { id: "sustainability-ethics", vi: "Marketing Bền vững, Xanh & Đạo đức", en: "Sustainable, Green & Ethical Marketing" },
  { id: "b2b-crm", vi: "Marketing B2B & Quản trị Quan hệ Khách hàng", en: "B2B Marketing & CRM" },
  { id: "pricing-innovation", vi: "Chiến lược Giá, Sản phẩm & Đổi mới", en: "Pricing, Product & Innovation" },
  { id: "retail-journey", vi: "Bán lẻ, Điểm bán & Hành trình Mua sắm", en: "Retail, Point-of-Sale & Customer Journey" },
];

// ============================================================================
// 2. DICTIONARY: CONCEPTS (25 entries)
// ============================================================================

export const MKT_CONCEPTS: TermEntry[] = [
  {
    id: "brand-trust",
    kind: "concept",
    vi: "Niềm tin thương hiệu",
    en: "Brand trust",
    boundaryVi: "Mức độ sẵn sàng của người tiêu dùng dựa vào khả năng thực hiện đúng cam kết của thương hiệu.",
    boundaryEn: "Willingness of the average consumer to rely on the ability of the brand to perform its stated function.",
    terms: [
      { term: '"brand trust"', defaultSelected: true },
      { term: '"consumer trust"', defaultSelected: true, warningVi: "Rộng hơn niềm tin thương hiệu; có thể bao gồm niềm tin vào nền tảng hoặc nhà bán.", warningEn: "Broader than brand trust; may cover platform or vendor trust." },
      { term: '"brand credibility"', defaultSelected: false },
    ],
    synonyms: ["uy tín thương hiệu", "tín nhiệm thương hiệu"],
  },
  {
    id: "purchase-intention",
    kind: "concept",
    vi: "Ý định mua hàng",
    en: "Purchase intention",
    boundaryVi: "Dự định hoặc xu hướng hành vi của người tiêu dùng trước khi đưa ra quyết định mua thực tế.",
    boundaryEn: "Consumer's stated readiness or likelihood to buy a product or service in the future.",
    terms: [
      { term: '"purchase intention*"', defaultSelected: true },
      { term: '"buying intention*"', defaultSelected: true },
      { term: '"willingness to buy"', defaultSelected: false },
      { term: '"purchase decision*"', defaultSelected: false, warningVi: "Là hành vi/quyết định thực tế, khác với ý định tiền hành vi.", warningEn: "Represents actual choice rather than pre-purchase intent." },
    ],
    synonyms: ["ý định tiêu dùng", "dự định mua"],
  },
  {
    id: "impulse-buying",
    kind: "concept",
    vi: "Mua sắm bốc đồng",
    en: "Impulse buying",
    boundaryVi: "Hành vi mua đột ngột, không có kế hoạch trước, thường bị kích hoạt bởi cảm xúc hoặc khuyến mãi tức thời.",
    boundaryEn: "Sudden, unplanned purchasing driven by emotional triggers or immediate situational cues.",
    terms: [
      { term: '"impulse buy*"', defaultSelected: true },
      { term: '"impulsive buying"', defaultSelected: true },
      { term: '"unplanned purchas*"', defaultSelected: false, warningVi: "Có thể bao gồm cả mua bổ sung theo thói quen không mang tính bốc đồng.", warningEn: "May capture habitual unplanned purchases without impulsivity." },
    ],
    synonyms: ["mua ngẫu hứng", "mua không kế hoạch"],
  },
  {
    id: "brand-equity",
    kind: "concept",
    vi: "Tài sản thương hiệu",
    en: "Brand equity",
    boundaryVi: "Giá trị gia tăng mà thương hiệu mang lại cho sản phẩm hoặc dịch vụ dưới góc nhìn khách hàng (CBBE) hoặc tài chính.",
    boundaryEn: "Added value endowed to products and services reflected in consumer thinking, feeling, and market outcomes.",
    terms: [
      { term: '"brand equity"', defaultSelected: true },
      { term: '"customer-based brand equity"', defaultSelected: true },
      { term: '"CBBE"', defaultSelected: false, warningVi: "Từ viết tắt dễ trùng với lĩnh vực kỹ thuật/y sinh nếu thiếu ngữ cảnh Marketing.", warningEn: "Acronym may collide with non-marketing fields without context." },
    ],
    synonyms: ["giá trị thương hiệu", "CBBE"],
  },
  {
    id: "brand-loyalty",
    kind: "concept",
    vi: "Lòng trung thành thương hiệu",
    en: "Brand loyalty",
    boundaryVi: "Cam kết sâu sắc nhằm mua lại hoặc ưu tiên một thương hiệu nhất quán bất chấp nỗ lực cạnh tranh.",
    boundaryEn: "Deeply held commitment to rebuy or repatronize a preferred brand consistently in the future.",
    terms: [
      { term: '"brand loyalty"', defaultSelected: true },
      { term: '"customer loyalty"', defaultSelected: true },
      { term: '"repurchase intention*"', defaultSelected: false },
    ],
    synonyms: ["trung thành khách hàng", "gắn bó thương hiệu"],
  },
  {
    id: "brand-love",
    kind: "concept",
    vi: "Tình yêu thương hiệu",
    en: "Brand love",
    boundaryVi: "Mức độ gắn kết cảm xúc mãnh liệt và say mê của khách hàng hài lòng đối với một thương hiệu cụ thể.",
    boundaryEn: "Degree of passionate emotional attachment a satisfied consumer has for a particular trade name.",
    terms: [
      { term: '"brand love"', defaultSelected: true },
      { term: '"brand attachment"', defaultSelected: false, warningVi: "Khái niệm gần nhưng đo sự gắn kết rộng hơn, không nhất thiết mang cảm xúc mãnh liệt.", warningEn: "Related construct capturing attachment broadly, not strictly passionate love." },
      { term: '"brand passion"', defaultSelected: false },
    ],
    synonyms: ["yêu thích thương hiệu", "gắn kết cảm xúc"],
  },
  {
    id: "customer-engagement",
    kind: "concept",
    vi: "Sự gắn kết khách hàng",
    en: "Customer engagement",
    boundaryVi: "Mức độ đầu tư nhận thức, cảm xúc và hành vi của khách hàng trong các tương tác với thương hiệu.",
    boundaryEn: "Consumer's positively valenced cognitive, emotional, and behavioral brand-related activity.",
    terms: [
      { term: '"customer engagement"', defaultSelected: true },
      { term: '"consumer engagement"', defaultSelected: true },
      { term: '"brand engagement"', defaultSelected: false },
    ],
    synonyms: ["tương tác khách hàng", "gắn kết thương hiệu"],
  },
  {
    id: "customer-experience",
    kind: "concept",
    vi: "Trải nghiệm khách hàng",
    en: "Customer experience",
    boundaryVi: "Phản hồi chủ quan (nhận thức, cảm xúc, xã hội, giác quan) của khách hàng qua mọi điểm chạm với doanh nghiệp.",
    boundaryEn: "Multidimensional subjective response to direct or indirect contact with a company across touchpoints.",
    terms: [
      { term: '"customer experience"', defaultSelected: true },
      { term: '"CX"', defaultSelected: false, warningVi: "Viết tắt 2 ký tự gây nhiễu rất mạnh; chỉ dùng khi đi kèm thương hiệu hoặc dịch vụ.", warningEn: "Two-letter acronym produces heavy noise across disciplines." },
      { term: '"brand experience"', defaultSelected: false },
      { term: '"service experience"', defaultSelected: false },
    ],
    synonyms: ["CX", "trải nghiệm người dùng"],
  },
  {
    id: "customer-satisfaction",
    kind: "concept",
    vi: "Sự hài lòng khách hàng",
    en: "Customer satisfaction",
    boundaryVi: "Đánh giá tổng thể sau tiêu dùng dựa trên so sánh giữa kỳ vọng và hiệu suất cảm nhận thực tế.",
    boundaryEn: "Post-consumption evaluative judgment comparing perceived performance against prior expectations.",
    terms: [
      { term: '"customer satisfaction"', defaultSelected: true },
      { term: '"consumer satisfaction"', defaultSelected: true },
      { term: '"service satisfaction"', defaultSelected: false },
    ],
    synonyms: ["hài lòng người tiêu dùng", "thỏa mãn khách hàng"],
  },
  {
    id: "ewom",
    kind: "concept",
    vi: "Truyền miệng điện tử (eWOM)",
    en: "Electronic word-of-mouth",
    boundaryVi: "Mọi nhận xét tích cực hoặc tiêu cực do khách hàng đưa ra về sản phẩm/công ty trên Internet.",
    boundaryEn: "Positive or negative statements made by potential, actual, or former customers via the Internet.",
    terms: [
      { term: '"electronic word-of-mouth"', defaultSelected: true },
      { term: '"electronic word of mouth"', defaultSelected: true },
      { term: '"eWOM"', defaultSelected: true },
      { term: '"online review*"', defaultSelected: false, warningVi: "Thu hẹp vào đánh giá dạng review, bỏ sót bình luận hoặc chia sẻ mạng xã hội.", warningEn: "Focuses on formal reviews, missing informal social chatter." },
    ],
    synonyms: ["eWOM", "word of mouth", "đánh giá trực tuyến"],
  },
  {
    id: "influencer-credibility",
    kind: "concept",
    vi: "Độ tin cậy của người ảnh hưởng",
    en: "Influencer credibility",
    boundaryVi: "Đánh giá về tính chuyên môn, đáng tin và sức hấp dẫn của KOL/KOC khi truyền tải thông điệp.",
    boundaryEn: "Perceived trustworthiness, expertise, and attractiveness of a social media influencer.",
    terms: [
      { term: '"influencer credibility"', defaultSelected: true },
      { term: '"source credibility"', defaultSelected: true, warningVi: "Rộng hơn influencer; bao gồm cả người nổi tiếng, chuyên gia và báo chí.", warningEn: "Includes celebrities, experts, and editorial sources beyond influencers." },
      { term: '"influencer marketing"', defaultSelected: false },
    ],
    synonyms: ["uy tín KOL", "độ tin cậy KOC"],
  },
  {
    id: "parasocial-interaction",
    kind: "concept",
    vi: "Tương tác cận xã hội",
    en: "Parasocial interaction",
    boundaryVi: "Cảm giác kết nối một chiều của khán giả với nhân vật truyền thông, streamer hoặc influencer như bạn bè thật.",
    boundaryEn: "Illusory sense of mutual social relationship felt by audiences toward media figures or influencers.",
    terms: [
      { term: '"parasocial interaction*"', defaultSelected: true },
      { term: '"parasocial relationship*"', defaultSelected: true },
      { term: '"para-social"', defaultSelected: false },
    ],
    synonyms: ["PSI", "quan hệ một chiều"],
  },
  {
    id: "ai-personalization",
    kind: "concept",
    vi: "Cá nhân hóa bằng AI",
    en: "AI-driven personalization",
    boundaryVi: "Ứng dụng học máy/AI để điều chỉnh nội dung, gợi ý sản phẩm hoặc ưu đãi theo từng cá nhân theo thời gian thực.",
    boundaryEn: "Use of artificial intelligence to tailor content, recommendations, or offers to individual consumers.",
    terms: [
      { term: '"AI personalization"', defaultSelected: true },
      { term: '"algorithmic personalization"', defaultSelected: true },
      { term: '"personalized marketing"', defaultSelected: false },
      { term: '"recommendation system*"', defaultSelected: false, warningVi: "Có thể kéo nhiều bài thuần khoa học máy tính về thuật toán lọc cộng tác.", warningEn: "May pull pure computer science papers on collaborative filtering." },
    ],
    synonyms: ["gợi ý cá nhân hóa", "cá nhân hóa thuật toán"],
  },
  {
    id: "chatbot-trust",
    kind: "concept",
    vi: "Niềm tin vào chatbot / trợ lý AI",
    en: "Trust in AI chatbots",
    boundaryVi: "Mức độ tin tưởng vào tính chính xác, hữu ích và bảo mật khi khách hàng tương tác với chatbot AI.",
    boundaryEn: "Consumer confidence in the reliability, competence, and privacy of conversational AI agents.",
    terms: [
      { term: '"trust in AI"', defaultSelected: true },
      { term: '"chatbot*"', defaultSelected: true },
      { term: '"conversational agent*"', defaultSelected: false },
      { term: '"virtual assistant*"', defaultSelected: false },
    ],
    synonyms: ["trợ lý ảo", "tin tưởng AI"],
  },
  {
    id: "privacy-concern",
    kind: "concept",
    vi: "Lo ngại quyền riêng tư dữ liệu",
    en: "Privacy concern",
    boundaryVi: "Nỗi lo của người tiêu dùng về cách doanh nghiệp thu thập, lưu trữ, phân tích và chia sẻ dữ liệu cá nhân.",
    boundaryEn: "Consumer apprehension regarding the collection, storage, and secondary use of personal data.",
    terms: [
      { term: '"privacy concern*"', defaultSelected: true },
      { term: '"data privacy"', defaultSelected: true },
      { term: '"information privacy"', defaultSelected: false },
      { term: '"privacy paradox"', defaultSelected: false },
    ],
    synonyms: ["nghịch lý quyền riêng tư", "bảo mật dữ liệu"],
  },
  {
    id: "green-consumption",
    kind: "concept",
    vi: "Tiêu dùng xanh",
    en: "Green consumption",
    boundaryVi: "Hành vi lựa chọn, sử dụng và xử lý sản phẩm nhằm giảm thiểu tác động tiêu cực đến môi trường.",
    boundaryEn: "Selection, use, and disposal of products in ways that minimize environmental harm.",
    terms: [
      { term: '"green consumption"', defaultSelected: true },
      { term: '"green purchase*"', defaultSelected: true },
      { term: '"sustainable consumption"', defaultSelected: false },
      { term: '"eco-friendly consumption"', defaultSelected: false },
    ],
    synonyms: ["mua sắm xanh", "tiêu dùng bền vững"],
  },
  {
    id: "greenwashing",
    kind: "concept",
    vi: "Tẩy xanh (Greenwashing)",
    en: "Greenwashing",
    boundaryVi: "Hành vi truyền thông gây hiểu nhầm khiến công chúng tin rằng sản phẩm hoặc công ty thân thiện môi trường hơn thực tế.",
    boundaryEn: "Misleading communication creating an exaggerated impression of environmental friendliness.",
    terms: [
      { term: '"greenwash*"', defaultSelected: true },
      { term: '"green skepticism"', defaultSelected: false },
      { term: '"environmental claim*"', defaultSelected: false, warningVi: "Rộng hơn tẩy xanh; bao gồm cả tuyên bố môi trường trung thực và kiểm định nhãn sinh thái.", warningEn: "Broader than greenwashing; includes legitimate eco-claims." },
    ],
    synonyms: ["hoài nghi xanh", "gian lận môi trường"],
  },
  {
    id: "wtp",
    kind: "concept",
    vi: "Mức sẵn lòng chi trả (WTP)",
    en: "Willingness to pay",
    boundaryVi: "Mức giá tối đa mà một người tiêu dùng sẵn sàng trả cho một đơn vị sản phẩm hoặc thuộc tính giá trị gia tăng.",
    boundaryEn: "Maximum price a customer is willing to sacrifice for a product, service, or attribute.",
    terms: [
      { term: '"willingness to pay"', defaultSelected: true },
      { term: '"price premium"', defaultSelected: false },
      { term: '"WTP"', defaultSelected: false, warningVi: "Trong kỹ thuật xây dựng/môi trường WTP còn nghĩa là Water Treatment Plant.", warningEn: "WTP also stands for Water Treatment Plant in engineering." },
    ],
    synonyms: ["chấp nhận giá cao", "WTP"],
  },
  {
    id: "price-fairness",
    kind: "concept",
    vi: "Nhận thức công bằng về giá",
    en: "Price fairness",
    boundaryVi: "Đánh giá của người mua về việc mức giá hoặc cơ chế định giá (đặc biệt giá động) có hợp lý và minh bạch không.",
    boundaryEn: "Consumer judgment on whether a price or pricing procedure is reasonable, acceptable, or justifiable.",
    terms: [
      { term: '"price fairness"', defaultSelected: true },
      { term: '"perceived price fairness"', defaultSelected: true },
      { term: '"dynamic pricing"', defaultSelected: false },
    ],
    synonyms: ["công bằng giá", "giá động"],
  },
  {
    id: "value-cocreation",
    kind: "concept",
    vi: "Đồng sáng tạo giá trị",
    en: "Value co-creation",
    boundaryVi: "Quá trình doanh nghiệp và khách hàng cùng tham gia kiến tạo giá trị sản phẩm, dịch vụ hoặc trải nghiệm.",
    boundaryEn: "Collaborative process in which firms and customers jointly create value through interaction.",
    terms: [
      { term: '"value co-creation"', defaultSelected: true },
      { term: '"value cocreation"', defaultSelected: true },
      { term: '"co-creation"', defaultSelected: false, warningVi: "Có thể kéo bài về đồng sáng tạo trong chính sách công hoặc y tế.", warningEn: "May retrieve public policy or healthcare co-creation studies." },
    ],
    synonyms: ["đồng kiến tạo giá trị", "S-D logic"],
  },
  {
    id: "omnichannel-integration",
    kind: "concept",
    vi: "Tích hợp đa kênh (Omnichannel)",
    en: "Omnichannel integration",
    boundaryVi: "Mức độ đồng bộ thông tin, giá cả, tồn kho và trải nghiệm xuyên suốt kênh trực tuyến và cửa hàng vật lý.",
    boundaryEn: "Seamless coordination of information, inventory, pricing, and experience across online and offline channels.",
    terms: [
      { term: '"omnichannel"', defaultSelected: true },
      { term: '"omni-channel"', defaultSelected: true },
      { term: '"channel integration"', defaultSelected: true },
      { term: '"multichannel"', defaultSelected: false, warningVi: "Khác omnichannel vì multichannel vận hành các kênh tương đối độc lập.", warningEn: "Multichannel implies siloed channels rather than seamless integration." },
    ],
    synonyms: ["đồng bộ kênh", "omni-channel"],
  },
  {
    id: "cart-abandonment",
    kind: "concept",
    vi: "Bỏ rơi giỏ hàng",
    en: "Cart abandonment",
    boundaryVi: "Tình trạng người mua trực tuyến thêm sản phẩm vào giỏ nhưng rời trang mà không hoàn tất thanh toán.",
    boundaryEn: "Online shoppers adding items to a virtual cart and leaving before completing checkout.",
    terms: [
      { term: '"cart abandonment"', defaultSelected: true },
      { term: '"shopping cart abandonment"', defaultSelected: true },
      { term: '"checkout abandonment"', defaultSelected: false },
    ],
    synonyms: ["không hoàn tất đơn hàng", "bỏ giỏ"],
  },
  {
    id: "b2b-relationship",
    kind: "concept",
    vi: "Chất lượng quan hệ B2B",
    en: "B2B relationship quality",
    boundaryVi: "Mức độ bền vững của quan hệ giữa nhà cung cấp và doanh nghiệp mua, thường gồm tin tưởng, cam kết và hài lòng.",
    boundaryEn: "Strength of inter-organizational ties encompassing trust, commitment, and satisfaction.",
    terms: [
      { term: '"relationship quality"', defaultSelected: true },
      { term: '"buyer-supplier relationship*"', defaultSelected: true },
      { term: '"B2B relationship*"', defaultSelected: false },
    ],
    synonyms: ["quan hệ khách hàng doanh nghiệp", "B2B CRM"],
  },
  {
    id: "new-product-adoption",
    kind: "concept",
    vi: "Chấp nhận sản phẩm mới",
    en: "New product adoption",
    boundaryVi: "Quá trình người tiêu dùng nhận biết, đánh giá và chấp nhận sử dụng sản phẩm hoặc đổi mới sáng tạo mới.",
    boundaryEn: "Decision process through which consumers adopt an innovative or newly launched offering.",
    terms: [
      { term: '"new product adoption"', defaultSelected: true },
      { term: '"innovation adoption"', defaultSelected: true },
      { term: '"technology acceptance"', defaultSelected: false },
    ],
    synonyms: ["tiếp nhận đổi mới", "chấp nhận công nghệ"],
  },
  {
    id: "ad-avoidance",
    kind: "concept",
    vi: "Né tránh quảng cáo",
    en: "Advertising avoidance",
    boundaryVi: "Mọi hành động nhận thức, cảm xúc hoặc hành vi (bỏ qua, chặn quảng cáo) làm giảm tiếp xúc nội dung quảng cáo.",
    boundaryEn: "User actions that differentially reduce exposure to advertising content (cognitive, affective, behavioral).",
    terms: [
      { term: '"ad avoidance"', defaultSelected: true },
      { term: '"advertising avoidance"', defaultSelected: true },
      { term: '"ad blocking"', defaultSelected: false },
    ],
    synonyms: ["bỏ qua quảng cáo", "chặn quảng cáo"],
  },
];

// ============================================================================
// 3. DICTIONARY: POPULATIONS (18 entries)
// ============================================================================

export const MKT_POPULATIONS: TermEntry[] = [
  {
    id: "gen-z",
    kind: "population",
    vi: "Thế hệ Z (Gen Z)",
    en: "Generation Z consumers",
    boundaryVi: "Người tiêu dùng sinh khoảng 1997–2012, lớn lên cùng điện thoại thông minh và mạng xã hội.",
    boundaryEn: "Digital-native cohort born roughly between 1997 and 2012.",
    terms: [
      { term: '"Gen Z"', defaultSelected: true },
      { term: '"Generation Z"', defaultSelected: true },
      { term: '"post-millennial*"', defaultSelected: false },
    ],
    synonyms: ["giới trẻ", "sinh viên gen z"],
  },
  {
    id: "millennials",
    kind: "population",
    vi: "Thế hệ Millennials (Gen Y)",
    en: "Millennials / Generation Y",
    boundaryVi: "Người tiêu dùng sinh khoảng 1981–1996, có sức mua chủ lực ở các đô thị.",
    boundaryEn: "Cohort born roughly between 1981 and 1996.",
    terms: [
      { term: 'millennial*', defaultSelected: true },
      { term: '"Generation Y"', defaultSelected: true },
      { term: '"Gen Y"', defaultSelected: false },
    ],
    synonyms: ["thế hệ Y", "gen y"],
  },
  {
    id: "online-shoppers",
    kind: "population",
    vi: "Người mua sắm trực tuyến",
    en: "Online shoppers",
    boundaryVi: "Khách hàng thực hiện tìm kiếm, so sánh hoặc mua hàng qua website, ứng dụng hoặc sàn TMĐT.",
    boundaryEn: "Consumers who browse, evaluate, or purchase goods via websites, apps, or marketplaces.",
    terms: [
      { term: '"online shopper*"', defaultSelected: true },
      { term: '"online consumer*"', defaultSelected: true },
      { term: '"e-shopper*"', defaultSelected: false },
    ],
    synonyms: ["khách hàng online", "người mua TMĐT"],
  },
  {
    id: "sm-users",
    kind: "population",
    vi: "Người dùng mạng xã hội",
    en: "Social media users",
    boundaryVi: "Cá nhân thường xuyên sử dụng TikTok, Instagram, Facebook, YouTube hoặc nền tảng tương tự.",
    boundaryEn: "Individuals actively consuming or creating content on social networking platforms.",
    terms: [
      { term: '"social media user*"', defaultSelected: true },
      { term: '"social networking user*"', defaultSelected: false },
    ],
    synonyms: ["cộng đồng mạng", "người dùng SNS"],
  },
  {
    id: "livestream-viewers",
    kind: "population",
    vi: "Người xem livestream mua sắm",
    en: "Livestream shoppers",
    boundaryVi: "Khán giả tương tác và mua hàng trực tiếp trong các phiên phát trực tiếp bán hàng.",
    boundaryEn: "Viewers engaging with and purchasing during real-time livestream selling sessions.",
    terms: [
      { term: '"livestream* viewer*"', defaultSelected: true },
      { term: '"live-streaming shopper*"', defaultSelected: true },
      { term: '"livestream* consumer*"', defaultSelected: false },
    ],
    synonyms: ["khách xem live", "người mua livestream"],
  },
  {
    id: "green-consumers",
    kind: "population",
    vi: "Người tiêu dùng xanh",
    en: "Green consumers",
    boundaryVi: "Nhóm khách hàng quan tâm đến tính bền vững, nhãn sinh thái và tác động xã hội khi mua sắm.",
    boundaryEn: "Consumers motivated by environmental sustainability and ethical product attributes.",
    terms: [
      { term: '"green consumer*"', defaultSelected: true },
      { term: '"eco-conscious consumer*"', defaultSelected: true },
      { term: '"sustainable consumer*"', defaultSelected: false },
    ],
    synonyms: ["người mua có ý thức sinh thái"],
  },
  {
    id: "luxury-consumers",
    kind: "population",
    vi: "Khách hàng hàng xa xỉ",
    en: "Luxury consumers",
    boundaryVi: "Người tiêu dùng mua các sản phẩm/dịch vụ cao cấp mang tính biểu tượng và địa vị.",
    boundaryEn: "Buyers of prestige, high-end, and symbolic luxury goods or services.",
    terms: [
      { term: '"luxury consumer*"', defaultSelected: true },
      { term: '"luxury buyer*"', defaultSelected: true },
      { term: '"affluent consumer*"', defaultSelected: false, warningVi: "Chỉ người có thu nhập cao nói chung, không nhất thiết mua hàng xa xỉ.", warningEn: "Refers to high-income individuals broadly, not strictly luxury buyers." },
    ],
    synonyms: ["khách VIP", "người mua đồ hiệu"],
  },
  {
    id: "b2b-buyers",
    kind: "population",
    vi: "Doanh nghiệp mua / B2B buyers",
    en: "B2B buyers & decision-makers",
    boundaryVi: "Các nhà quản lý thu mua, giám đốc điều hành hoặc hội đồng mua sắm đại diện cho tổ chức.",
    boundaryEn: "Organizational purchasing managers, executives, and buying-center members.",
    terms: [
      { term: '"B2B buyer*"', defaultSelected: true },
      { term: '"business buyer*"', defaultSelected: true },
      { term: '"industrial buyer*"', defaultSelected: false },
      { term: '"organizational buyer*"', defaultSelected: false },
    ],
    synonyms: ["khách hàng doanh nghiệp", "bộ phận thu mua"],
  },
  {
    id: "smes",
    kind: "population",
    vi: "Doanh nghiệp vừa và nhỏ (SMEs)",
    en: "Small and medium enterprises",
    boundaryVi: "Các doanh nghiệp có quy mô nhân sự/doanh thu vừa và nhỏ ứng dụng công cụ Marketing.",
    boundaryEn: "Small and medium-sized firms adopting or executing marketing strategies.",
    terms: [
      { term: 'SME*', defaultSelected: true },
      { term: '"small and medium* enterprise*"', defaultSelected: true },
      { term: '"small business*"', defaultSelected: false },
    ],
    synonyms: ["doanh nghiệp nhỏ", "SME"],
  },
  {
    id: "retail-customers",
    kind: "population",
    vi: "Khách hàng bán lẻ tại cửa hàng",
    en: "Retail shoppers",
    boundaryVi: "Người tiêu dùng trực tiếp đến siêu thị, trung tâm thương mại hoặc cửa hàng tiện lợi.",
    boundaryEn: "Consumers visiting physical brick-and-mortar retail stores or malls.",
    terms: [
      { term: '"retail shopper*"', defaultSelected: true },
      { term: '"retail customer*"', defaultSelected: true },
      { term: '"in-store shopper*"', defaultSelected: false },
    ],
    synonyms: ["người mua siêu thị", "khách tại điểm bán"],
  },
  {
    id: "emerging-market-consumers",
    kind: "population",
    vi: "Người tiêu dùng thị trường mới nổi",
    en: "Emerging market consumers",
    boundaryVi: "Người mua tại các nền kinh tế đang phát triển như Việt Nam, Ấn Độ, Indonesia, Brazil.",
    boundaryEn: "Consumers residing in fast-growing developing economies (e.g., Vietnam, India, ASEAN).",
    terms: [
      { term: '"emerging market* consumer*"', defaultSelected: true },
      { term: '"developing market* consumer*"', defaultSelected: false },
      { term: '"Vietnamese consumer*"', defaultSelected: false },
    ],
    synonyms: ["thị trường đang phát triển", "khách hàng Việt Nam"],
  },
  {
    id: "elderly-consumers",
    kind: "population",
    vi: "Người tiêu dùng cao tuổi",
    en: "Older / senior consumers",
    boundaryVi: "Nhóm khách hàng lớn tuổi (thường 55+ hoặc 60+) trong bối cảnh chuyển đổi số và bán lẻ.",
    boundaryEn: "Aging adult consumers (typically 55+ or 60+) navigating markets and digital services.",
    terms: [
      { term: '"older consumer*"', defaultSelected: true },
      { term: '"elderly consumer*"', defaultSelected: true },
      { term: '"senior consumer*"', defaultSelected: false },
      { term: '"silver economy"', defaultSelected: false },
    ],
    synonyms: ["người lớn tuổi", "kinh tế bạc"],
  },
  {
    id: "female-consumers",
    kind: "population",
    vi: "Người tiêu dùng nữ",
    en: "Female consumers",
    boundaryVi: "Phân khúc khách hàng nữ trong các ngành mỹ phẩm, thời trang, gia đình và chăm sóc sức khỏe.",
    boundaryEn: "Women consumers across beauty, fashion, household, and wellness categories.",
    terms: [
      { term: '"female consumer*"', defaultSelected: true },
      { term: '"women consumer*"', defaultSelected: true },
      { term: '"female shopper*"', defaultSelected: false },
    ],
    synonyms: ["phụ nữ", "khách hàng nữ"],
  },
  {
    id: "university-students",
    kind: "population",
    vi: "Sinh viên đại học",
    en: "University students",
    boundaryVi: "Nhóm sinh viên thường dùng trong thực nghiệm hành vi tiêu dùng hoặc nghiên cứu công nghệ mới.",
    boundaryEn: "College and university student populations frequently studied in consumer behavior.",
    terms: [
      { term: '"university student*"', defaultSelected: true },
      { term: '"college student*"', defaultSelected: true },
      { term: '"undergraduate*"', defaultSelected: false },
    ],
    synonyms: ["học sinh sinh viên", "người trẻ học đại học"],
  },
  {
    id: "subscribers",
    kind: "population",
    vi: "Khách hàng đăng ký gói (Subscribers)",
    en: "Subscription customers",
    boundaryVi: "Người tiêu dùng trả phí định kỳ cho dịch vụ SaaS, streaming hoặc hộp đăng ký (subscription box).",
    boundaryEn: "Customers enrolled in recurring-fee memberships, SaaS, or streaming services.",
    terms: [
      { term: 'subscriber*', defaultSelected: true },
      { term: '"subscription customer*"', defaultSelected: true },
      { term: '"member*"', defaultSelected: false, warningVi: "Quá rộng; nên giới hạn thành loyalty member hoặc paid member.", warningEn: "Too broad alone; consider qualifying with loyalty or paid." },
    ],
    synonyms: ["hội viên", "người dùng trả phí"],
  },
  {
    id: "marketing-managers",
    kind: "population",
    vi: "Nhà quản trị Marketing",
    en: "Marketing managers",
    boundaryVi: "CMO, trưởng phòng thương hiệu, chuyên gia tiếp thị trực tiếp hoạch định chiến lược và ứng dụng AI.",
    boundaryEn: "Marketing executives, CMOs, and brand managers responsible for strategy and tools.",
    terms: [
      { term: '"marketing manager*"', defaultSelected: true },
      { term: '"brand manager*"', defaultSelected: false },
      { term: '"CMO*"', defaultSelected: false },
    ],
    synonyms: ["marketer", "giám đốc marketing"],
  },
  {
    id: "influencer-followers",
    kind: "population",
    vi: "Người theo dõi Influencer",
    en: "Influencer followers",
    boundaryVi: "Khán giả đăng ký, xem và tương tác thường xuyên với nội dung của KOL/KOC trên mạng xã hội.",
    boundaryEn: "Social media audiences subscribing to and interacting with influencers.",
    terms: [
      { term: '"follower*"', defaultSelected: true, warningVi: "Rộng; nên đi cùng influencer hoặc social media ở nhóm ngữ cảnh.", warningEn: "Broad alone; pair with influencer or social media context." },
      { term: '"social media follower*"', defaultSelected: true },
      { term: '"influencer audience*"', defaultSelected: false },
    ],
    synonyms: ["fan KOL", "người xem KOC"],
  },
  {
    id: "service-employees",
    kind: "population",
    vi: "Nhân viên dịch vụ tuyến đầu",
    en: "Frontline service employees",
    boundaryVi: "Nhân viên bán hàng, tư vấn viên, lễ tân trực tiếp tạo trải nghiệm thương hiệu tại điểm chạm.",
    boundaryEn: "Customer-facing sales and service staff delivering brand interactions.",
    terms: [
      { term: '"frontline employee*"', defaultSelected: true },
      { term: '"service employee*"', defaultSelected: true },
      { term: '"salesperson*"', defaultSelected: false },
    ],
    synonyms: ["nhân viên bán hàng", "nhân viên CSKH"],
  },
];

// ============================================================================
// 4. DICTIONARY: CONTEXTS (22 entries)
// ============================================================================

export const MKT_CONTEXTS: TermEntry[] = [
  {
    id: "live-commerce",
    kind: "context",
    vi: "Thương mại phát trực tiếp (Live Commerce)",
    en: "Live-streaming commerce",
    boundaryVi: "Hoạt động bán hàng trực tiếp theo thời gian thực tích hợp tương tác chat và đặt hàng ngay trên luồng video.",
    boundaryEn: "Real-time video broadcasting integrated with interactive chat and instant purchasing.",
    terms: [
      { term: '"live commerce"', defaultSelected: true },
      { term: '"live-streaming commerce"', defaultSelected: true },
      { term: '"livestream* shopping"', defaultSelected: false },
    ],
    subFeature: {
      labelVi: "Đặc trưng bối cảnh: Thương mại điện tử / Xã hội",
      labelEn: "Context modifier: E-Commerce / Social Commerce",
      terms: [
        { term: '"social commerce"', defaultSelected: true },
        { term: '"e-commerce"', defaultSelected: false },
        { term: '"TikTok Shop"', defaultSelected: false },
      ],
    },
    synonyms: ["livestream bán hàng", "live shopping"],
  },
  {
    id: "tiktok-short-video",
    kind: "context",
    vi: "Video ngắn & TikTok",
    en: "Short-form video & TikTok",
    boundaryVi: "Nền tảng video ngắn dọc như TikTok, Instagram Reels, YouTube Shorts.",
    boundaryEn: "Vertical short-form video platforms including TikTok, Reels, and Shorts.",
    terms: [
      { term: 'TikTok', defaultSelected: true },
      { term: '"short-form video*"', defaultSelected: true },
      { term: '"short video*"', defaultSelected: false },
    ],
    synonyms: ["Reels", "Shorts", "video ngắn"],
  },
  {
    id: "social-commerce",
    kind: "context",
    vi: "Thương mại xã hội (Social Commerce)",
    en: "Social commerce",
    boundaryVi: "Mô hình mua bán hàng hóa diễn ra trực tiếp trong hệ sinh thái mạng xã hội.",
    boundaryEn: "Buying and selling goods directly inside social media platforms.",
    terms: [
      { term: '"social commerce"', defaultSelected: true },
      { term: '"s-commerce"', defaultSelected: true },
      { term: '"social shopping"', defaultSelected: false },
    ],
    synonyms: ["s-commerce", "bán hàng qua mạng xã hội"],
  },
  {
    id: "ecommerce-marketplace",
    kind: "context",
    vi: "Sàn thương mại điện tử",
    en: "E-commerce marketplaces",
    boundaryVi: "Nền tảng trung gian trực tuyến như Shopee, Lazada, Amazon, Alibaba kết nối người bán và người mua.",
    boundaryEn: "Multi-sided online retail marketplaces such as Shopee, Lazada, Amazon, or Alibaba.",
    terms: [
      { term: '"e-commerce"', defaultSelected: true },
      { term: '"online marketplace*"', defaultSelected: true },
      { term: '"electronic commerce"', defaultSelected: false },
    ],
    synonyms: ["TMĐT", "Shopee", "Amazon"],
  },
  {
    id: "generative-ai",
    kind: "context",
    vi: "AI tạo sinh (Generative AI)",
    en: "Generative AI in marketing",
    boundaryVi: "Ứng dụng ChatGPT, LLM, công cụ tạo ảnh/video AI trong sáng tạo nội dung, quảng cáo và CSKH.",
    boundaryEn: "Use of LLMs, ChatGPT, and generative models in marketing content and service delivery.",
    terms: [
      { term: '"generative AI"', defaultSelected: true },
      { term: 'ChatGPT', defaultSelected: true },
      { term: '"large language model*"', defaultSelected: false },
      { term: '"artificial intelligence"', defaultSelected: false, warningVi: "Rất rộng; chỉ thêm khi muốn mở rộng ra toàn bộ AI truyền thống.", warningEn: "Very broad; includes all non-generative AI systems." },
    ],
    synonyms: ["GenAI", "ChatGPT", "LLM"],
  },
  {
    id: "luxury-fashion",
    kind: "context",
    vi: "Ngành thời trang xa xỉ",
    en: "Luxury fashion",
    boundaryVi: "Thương hiệu thời trang, phụ kiện và mỹ phẩm cao cấp mang tính biểu tượng.",
    boundaryEn: "Prestige apparel, accessories, and high-end fashion brands.",
    terms: [
      { term: '"luxury fashion"', defaultSelected: true },
      { term: '"luxury brand*"', defaultSelected: true },
      { term: '"luxury goods"', defaultSelected: false },
    ],
    synonyms: ["hàng hiệu", "thời trang cao cấp"],
  },
  {
    id: "fast-fashion",
    kind: "context",
    vi: "Thời trang nhanh (Fast Fashion)",
    en: "Fast fashion",
    boundaryVi: "Mô hình sản xuất và phân phối quần áo tốc độ cao theo xu hướng với giá thấp.",
    boundaryEn: "Rapid-turnover, trend-driven apparel retail with low price points.",
    terms: [
      { term: '"fast fashion"', defaultSelected: true },
      { term: '"apparel retail*"', defaultSelected: false },
    ],
    synonyms: ["thời trang bình dân", "quần áo nhanh"],
  },
  {
    id: "fmcg",
    kind: "context",
    vi: "Hàng tiêu dùng nhanh (FMCG)",
    en: "FMCG & packaged goods",
    boundaryVi: "Thực phẩm đóng gói, đồ uống, hóa mỹ phẩm có vòng đời ngắn và tần suất mua cao.",
    boundaryEn: "Fast-moving consumer goods with rapid turnover and relatively low cost.",
    terms: [
      { term: 'FMCG', defaultSelected: true },
      { term: '"fast-moving consumer goods"', defaultSelected: true },
      { term: '"consumer packaged goods"', defaultSelected: false },
    ],
    synonyms: ["CPG", "hàng thiết yếu"],
  },
  {
    id: "beauty-cosmetics",
    kind: "context",
    vi: "Mỹ phẩm & Chăm sóc sắc đẹp",
    en: "Beauty & cosmetics",
    boundaryVi: "Ngành hàng dưỡng da, trang điểm, nước hoa và thiết bị làm đẹp.",
    boundaryEn: "Skincare, makeup, fragrance, and personal beauty care products.",
    terms: [
      { term: 'cosmetic*', defaultSelected: true },
      { term: '"beauty product*"', defaultSelected: true },
      { term: 'skincare', defaultSelected: false },
    ],
    synonyms: ["làm đẹp", "chăm sóc da"],
  },
  {
    id: "organic-food",
    kind: "context",
    vi: "Thực phẩm hữu cơ & Xanh",
    en: "Organic & eco-friendly food",
    boundaryVi: "Thực phẩm sản xuất không hóa chất độc hại, có chứng nhận hữu cơ hoặc phát thải thấp.",
    boundaryEn: "Certified organic, sustainably farmed, or low-carbon food offerings.",
    terms: [
      { term: '"organic food*"', defaultSelected: true },
      { term: '"green food*"', defaultSelected: false },
      { term: '"eco-labeled food*"', defaultSelected: false },
    ],
    synonyms: ["thực phẩm sạch", "ăn uống xanh"],
  },
  {
    id: "mobile-banking-fintech",
    kind: "context",
    vi: "Ngân hàng số & FinTech",
    en: "Digital banking & FinTech",
    boundaryVi: "Ứng dụng ngân hàng di động, ví điện tử, thanh toán không tiền mặt và mua trước trả sau (BNPL).",
    boundaryEn: "Mobile banking apps, e-wallets, digital payments, and BNPL services.",
    terms: [
      { term: '"mobile banking"', defaultSelected: true },
      { term: 'fintech', defaultSelected: true },
      { term: '"digital payment*"', defaultSelected: false },
      { term: '"BNPL"', defaultSelected: false },
    ],
    synonyms: ["ví điện tử", "thanh toán số", "BNPL"],
  },
  {
    id: "food-delivery",
    kind: "context",
    vi: "Ứng dụng giao đồ ăn",
    en: "Food delivery apps",
    boundaryVi: "Nền tảng đặt và giao đồ ăn trực tuyến như GrabFood, ShopeeFood, DoorDash.",
    boundaryEn: "On-demand online food delivery platforms and mobile apps.",
    terms: [
      { term: '"food delivery app*"', defaultSelected: true },
      { term: '"online food delivery"', defaultSelected: true },
      { term: 'OFD', defaultSelected: false, warningVi: "Viết tắt 3 chữ dễ trùng nghĩa ngoài Marketing.", warningEn: "Three-letter acronym can collide with unrelated fields." },
    ],
    synonyms: ["giao hàng ăn uống", "GrabFood"],
  },
  {
    id: "brick-mortar-retail",
    kind: "context",
    vi: "Bán lẻ truyền thống / Cửa hàng vật lý",
    en: "Brick-and-mortar retail",
    boundaryVi: "Không gian siêu thị, cửa hàng tiện lợi, trung tâm thương mại và trải nghiệm tại điểm bán.",
    boundaryEn: "Physical stores, supermarkets, convenience stores, and shopping malls.",
    terms: [
      { term: '"brick-and-mortar"', defaultSelected: true },
      { term: '"physical store*"', defaultSelected: true },
      { term: '"retail store*"', defaultSelected: false },
    ],
    synonyms: ["siêu thị", "cửa hàng offline"],
  },
  {
    id: "omnichannel-retail",
    kind: "context",
    vi: "Bán lẻ đa kênh (Omnichannel Retail)",
    en: "Omnichannel retail",
    boundaryVi: "Môi trường kết hợp đồng bộ web, app, mạng xã hội và cửa hàng vật lý.",
    boundaryEn: "Integrated online-and-offline retail ecosystems.",
    terms: [
      { term: '"omnichannel retail*"', defaultSelected: true },
      { term: '"omni-channel retail*"', defaultSelected: true },
      { term: '"phygital"', defaultSelected: false },
    ],
    synonyms: ["bán lẻ phygital", "online-to-offline"],
  },
  {
    id: "b2b-saas",
    kind: "context",
    vi: "Ngành B2B & SaaS",
    en: "B2B & SaaS markets",
    boundaryVi: "Thị trường cung cấp giải pháp phần mềm đám mây và dịch vụ chuyên nghiệp cho doanh nghiệp.",
    boundaryEn: "Business-to-business software-as-a-service and industrial solutions.",
    terms: [
      { term: 'B2B', defaultSelected: true },
      { term: '"business-to-business"', defaultSelected: true },
      { term: 'SaaS', defaultSelected: false },
    ],
    synonyms: ["phần mềm doanh nghiệp", "thị trường B2B"],
  },
  {
    id: "metaverse-ar",
    kind: "context",
    vi: "AR, VR & Metaverse",
    en: "AR, VR & Metaverse",
    boundaryVi: "Công nghệ thực tế tăng cường (thử đồ ảo), thực tế ảo và không gian thương hiệu trong Metaverse.",
    boundaryEn: "Augmented reality, virtual try-on, virtual reality, and metaverse brand spaces.",
    terms: [
      { term: 'metaverse', defaultSelected: true },
      { term: '"augmented reality"', defaultSelected: true },
      { term: '"virtual try-on"', defaultSelected: false },
    ],
    synonyms: ["thực tế ảo", "thử đồ ảo"],
  },
  {
    id: "green-packaging",
    kind: "context",
    vi: "Bao bì xanh / Eco-packaging",
    en: "Sustainable packaging",
    boundaryVi: "Bao bì tái chế, phân hủy sinh học hoặc tối giản nhựa trong đóng gói sản phẩm.",
    boundaryEn: "Recyclable, biodegradable, or plastic-free product packaging.",
    terms: [
      { term: '"green packaging"', defaultSelected: true },
      { term: '"sustainable packaging"', defaultSelected: true },
      { term: '"eco-packaging"', defaultSelected: false },
    ],
    synonyms: ["bao bì thân thiện môi trường", "không nhựa"],
  },
  {
    id: "ev-market",
    kind: "context",
    vi: "Thị trường xe điện (EV)",
    en: "Electric vehicle market",
    boundaryVi: "Bối cảnh tiếp nhận và định vị thương hiệu đối với ô tô/xe máy điện.",
    boundaryEn: "Consumer adoption and branding of electric automobiles and two-wheelers.",
    terms: [
      { term: '"electric vehicle*"', defaultSelected: true },
      { term: '"EV adoption"', defaultSelected: false },
      { term: '"battery electric vehicle*"', defaultSelected: false },
    ],
    synonyms: ["ô tô điện", "xe máy điện"],
  },
  {
    id: "cause-related",
    kind: "context",
    vi: "Marketing gắn với trách nhiệm xã hội (CSR)",
    en: "CSR & cause-related marketing",
    boundaryVi: "Chiến dịch thương hiệu gắn kết với mục tiêu cộng đồng, từ thiện hoặc phát triển bền vững.",
    boundaryEn: "Brand initiatives linked to corporate social responsibility or social causes.",
    terms: [
      { term: '"cause-related marketing"', defaultSelected: true },
      { term: '"corporate social responsibility"', defaultSelected: true },
      { term: 'CSR', defaultSelected: false, warningVi: "Có thể bao gồm các bài kế toán/tài chính doanh nghiệp ngoài Marketing.", warningEn: "May capture finance/accounting CSR literature outside marketing." },
    ],
    synonyms: ["trách nhiệm xã hội", "thương hiệu nhân văn"],
  },
  {
    id: "subscription-economy",
    kind: "context",
    vi: "Mô hình kinh tế đăng ký (Subscription)",
    en: "Subscription economy",
    boundaryVi: "Dịch vụ giải trí trực tuyến, phần mềm, hộp quà hoặc bán lẻ theo gói trả phí định kỳ.",
    boundaryEn: "Recurring-payment business models across streaming, boxes, and SaaS.",
    terms: [
      { term: '"subscription box*"', defaultSelected: true },
      { term: '"subscription model*"', defaultSelected: true },
      { term: '"streaming service*"', defaultSelected: false },
    ],
    synonyms: ["trả phí định kỳ", "kinh tế thuê bao"],
  },
  {
    id: "vietnam-market",
    kind: "context",
    vi: "Thị trường Việt Nam & Đông Nam Á",
    en: "Vietnam & ASEAN market",
    boundaryVi: "Bối cảnh địa lý – văn hóa Việt Nam và khu vực Đông Nam Á đang phát triển.",
    boundaryEn: "Geographic and cultural context of Vietnam and Southeast Asia.",
    terms: [
      { term: 'Vietnam*', defaultSelected: true },
      { term: '"Southeast Asia*"', defaultSelected: false },
      { term: 'ASEAN', defaultSelected: false },
    ],
    synonyms: ["Việt Nam", "Đông Nam Á", "ASEAN"],
  },
  {
    id: "influencer-campaigns",
    kind: "context",
    vi: "Chiến dịch Influencer / KOL / KOC",
    en: "Influencer marketing campaigns",
    boundaryVi: "Hoạt động hợp tác giữa thương hiệu và người sáng tạo nội dung để quảng bá sản phẩm.",
    boundaryEn: "Brand collaborations with social media creators, KOLs, and micro-influencers.",
    terms: [
      { term: '"influencer marketing"', defaultSelected: true },
      { term: '"social media influencer*"', defaultSelected: true },
      { term: '"virtual influencer*"', defaultSelected: false },
    ],
    synonyms: ["booking KOL", "KOC", "influencer ảo"],
  },
];

// ============================================================================
// 5. 36 CURATED MARKETING EXAMPLES
// ============================================================================

export const MKT_EXAMPLES: MarketingExample[] = [
  // 1. Consumer Behavior (4)
  { id: "ex-01", titleVi: "Mua sắm bốc đồng trên livestream", titleEn: "Impulse buying in live commerce", category: "consumer-behavior", mode: "bibliometric", conceptId: "impulse-buying", populationId: "livestream-viewers", contextId: "live-commerce", questionVi: "Những chủ đề và cơ chế chính nào giải thích hành vi mua sắm bốc đồng của người xem trong live commerce?", questionEn: "What core themes and mechanisms explain impulse buying among viewers in live commerce?" },
  { id: "ex-02", titleVi: "Ý định mua hàng Gen Z trên TikTok", titleEn: "Gen Z purchase intention on TikTok", category: "consumer-behavior", mode: "scoping", conceptId: "purchase-intention", populationId: "gen-z", contextId: "tiktok-short-video", questionVi: "Các yếu tố nào tác động đến ý định mua hàng của Gen Z trên nền tảng video ngắn TikTok?", questionEn: "Which factors influence Gen Z purchase intention on TikTok short-form video?" },
  { id: "ex-03", titleVi: "Bỏ rơi giỏ hàng trên sàn TMĐT", titleEn: "Cart abandonment in e-commerce", category: "consumer-behavior", mode: "scoping", conceptId: "cart-abandonment", populationId: "online-shoppers", contextId: "ecommerce-marketplace", questionVi: "Bằng chứng nghiên cứu nào giải thích nguyên nhân người mua online bỏ rơi giỏ hàng trên sàn TMĐT?", questionEn: "What empirical evidence explains cart abandonment among online shoppers on marketplaces?" },
  { id: "ex-04", titleVi: "Chấp nhận xe điện tại thị trường mới nổi", titleEn: "EV adoption in emerging markets", category: "consumer-behavior", mode: "bibliometric", conceptId: "new-product-adoption", populationId: "emerging-market-consumers", contextId: "ev-market", questionVi: "Xu hướng nghiên cứu về chấp nhận xe điện của người tiêu dùng thị trường mới nổi thay đổi ra sao?", questionEn: "How has research evolved on electric vehicle adoption among emerging market consumers?" },

  // 2. Branding & IMC (4)
  { id: "ex-05", titleVi: "Tài sản thương hiệu trong thời trang xa xỉ", titleEn: "Brand equity in luxury fashion", category: "brand-imc", mode: "bibliometric", conceptId: "brand-equity", populationId: "luxury-consumers", contextId: "luxury-fashion", questionVi: "Cấu trúc tri thức về tài sản thương hiệu trong ngành thời trang xa xỉ được hình thành như thế nào?", questionEn: "How is the intellectual structure of brand equity research shaped in luxury fashion?" },
  { id: "ex-06", titleVi: "Tình yêu thương hiệu của Gen Z", titleEn: "Brand love among Gen Z", category: "brand-imc", mode: "scoping", conceptId: "brand-love", populationId: "gen-z", contextId: "social-commerce", questionVi: "Tình yêu thương hiệu của thế hệ Z được đo lường và kích hoạt như thế nào trong thương mại xã hội?", questionEn: "How is brand love measured and triggered among Gen Z in social commerce?" },
  { id: "ex-07", titleVi: "Niềm tin thương hiệu và CSR", titleEn: "Brand trust and CSR campaigns", category: "brand-imc", mode: "scoping", conceptId: "brand-trust", populationId: "emerging-market-consumers", contextId: "cause-related", questionVi: "Hoạt động CSR xây dựng niềm tin thương hiệu ở thị trường mới nổi qua cơ chế nào?", questionEn: "Through what mechanisms does CSR build brand trust in emerging markets?" },
  { id: "ex-08", titleVi: "Né tránh quảng cáo trên video ngắn", titleEn: "Ad avoidance in short-form video", category: "brand-imc", mode: "scoping", conceptId: "ad-avoidance", populationId: "sm-users", contextId: "tiktok-short-video", questionVi: "Tại sao người dùng mạng xã hội né tránh quảng cáo trên nền tảng video ngắn?", questionEn: "Why do social media users avoid advertising on short-form video platforms?" },

  // 3. Digital, Social & Influencer (4)
  { id: "ex-09", titleVi: "Độ tin cậy KOL/KOC với người theo dõi", titleEn: "Influencer credibility among followers", category: "digital-social", mode: "bibliometric", conceptId: "influencer-credibility", populationId: "influencer-followers", contextId: "influencer-campaigns", questionVi: "Nghiên cứu về độ tin cậy của người ảnh hưởng đang dịch chuyển sang hướng nào giai đoạn gần đây?", questionEn: "How is research on influencer credibility shifting in recent literature?" },
  { id: "ex-10", titleVi: "Tương tác cận xã hội trên livestream", titleEn: "Parasocial interaction in livestreaming", category: "digital-social", mode: "scoping", conceptId: "parasocial-interaction", populationId: "livestream-viewers", contextId: "live-commerce", questionVi: "Tương tác cận xã hội tác động ra sao đến sự gắn kết và quyết định mua trong live commerce?", questionEn: "How does parasocial interaction affect engagement and buying in live commerce?" },
  { id: "ex-11", titleVi: "eWOM trong ngành mỹ phẩm", titleEn: "eWOM in beauty & cosmetics", category: "digital-social", mode: "bibliometric", conceptId: "ewom", populationId: "female-consumers", contextId: "beauty-cosmetics", questionVi: "Chủ đề truyền miệng điện tử (eWOM) của người tiêu dùng nữ ngành mỹ phẩm phát triển ra sao?", questionEn: "How has eWOM research regarding female beauty consumers developed?" },
  { id: "ex-12", titleVi: "Gắn kết khách hàng trên mạng xã hội", titleEn: "Customer engagement on social media", category: "digital-social", mode: "bibliometric", conceptId: "customer-engagement", populationId: "sm-users", contextId: "social-commerce", questionVi: "Những tiền đề và hệ quả nào của sự gắn kết khách hàng được nghiên cứu nhiều nhất trong s-commerce?", questionEn: "Which antecedents and outcomes of customer engagement dominate s-commerce literature?" },

  // 4. AI, Big Data & MarTech (4)
  { id: "ex-13", titleVi: "Cá nhân hóa bằng AI trong TMĐT", titleEn: "AI personalization in e-commerce", category: "ai-martech", mode: "bibliometric", conceptId: "ai-personalization", populationId: "online-shoppers", contextId: "ecommerce-marketplace", questionVi: "Bản đồ nghiên cứu về cá nhân hóa bằng AI đối với người mua online tập trung vào cụm chủ đề nào?", questionEn: "What clusters dominate research on AI personalization for online shoppers?" },
  { id: "ex-14", titleVi: "Niềm tin vào chatbot AI ngân hàng số", titleEn: "Trust in AI chatbots in fintech", category: "ai-martech", mode: "scoping", conceptId: "chatbot-trust", populationId: "millennials", contextId: "mobile-banking-fintech", questionVi: "Điều gì quyết định niềm tin của thế hệ Millennials đối với chatbot AI trong ngân hàng số?", questionEn: "What drives Millennials' trust in AI chatbots in digital banking and fintech?" },
  { id: "ex-15", titleVi: "Lo ngại quyền riêng tư với AI tạo sinh", titleEn: "Privacy concerns with Generative AI", category: "ai-martech", mode: "scoping", conceptId: "privacy-concern", populationId: "marketing-managers", contextId: "generative-ai", questionVi: "Nhà quản trị Marketing đối diện lo ngại quyền riêng tư dữ liệu khi triển khai AI tạo sinh như thế nào?", questionEn: "How do marketing managers address data privacy concerns when adopting generative AI?" },
  { id: "ex-16", titleVi: "Trải nghiệm AR/Metaverse cho giới trẻ", titleEn: "AR/Metaverse experience for Gen Z", category: "ai-martech", mode: "bibliometric", conceptId: "customer-experience", populationId: "gen-z", contextId: "metaverse-ar", questionVi: "Các nghiên cứu về trải nghiệm khách hàng Gen Z trong AR và Metaverse sử dụng lý thuyết nào?", questionEn: "Which theories underpin research on Gen Z customer experience in AR and the Metaverse?" },

  // 5. E-Commerce & Omnichannel (4)
  { id: "ex-17", titleVi: "Tích hợp đa kênh trong bán lẻ", titleEn: "Omnichannel integration in retail", category: "ecommerce-omnichannel", mode: "bibliometric", conceptId: "omnichannel-integration", populationId: "retail-customers", contextId: "omnichannel-retail", questionVi: "Tích hợp đa kênh ảnh hưởng ra sao đến giữ chân khách hàng bán lẻ qua các nghiên cứu?", questionEn: "How does omnichannel integration influence retail customer retention across studies?" },
  { id: "ex-18", titleVi: "Sự hài lòng ứng dụng giao đồ ăn", titleEn: "Satisfaction with food delivery apps", category: "ecommerce-omnichannel", mode: "scoping", conceptId: "customer-satisfaction", populationId: "university-students", contextId: "food-delivery", questionVi: "Các yếu tố nào định hình sự hài lòng của sinh viên đối với ứng dụng giao đồ ăn?", questionEn: "What factors shape university students' satisfaction with food delivery apps?" },
  { id: "ex-19", titleVi: "Lòng trung thành trên sàn TMĐT Việt Nam", titleEn: "Loyalty on Vietnam e-commerce", category: "ecommerce-omnichannel", mode: "scoping", conceptId: "brand-loyalty", populationId: "online-shoppers", contextId: "vietnam-market", questionVi: "Yếu tố nào củng cố lòng trung thành của người mua online tại thị trường Việt Nam?", questionEn: "Which factors reinforce online shopper loyalty in the Vietnamese market?" },
  { id: "ex-20", titleVi: "Quyền riêng tư trong thương mại xã hội", titleEn: "Privacy concern in social commerce", category: "ecommerce-omnichannel", mode: "scoping", conceptId: "privacy-concern", populationId: "sm-users", contextId: "social-commerce", questionVi: "Lo ngại bảo mật dữ liệu cản trở giao dịch trên thương mại xã hội như thế nào?", questionEn: "How do data privacy concerns inhibit transactions in social commerce?" },

  // 6. CX & Service Marketing (3)
  { id: "ex-21", titleVi: "Đồng sáng tạo giá trị dịch vụ tài chính", titleEn: "Value co-creation in fintech", category: "cx-service", mode: "bibliometric", conceptId: "value-cocreation", populationId: "millennials", contextId: "mobile-banking-fintech", questionVi: "Chủ đề đồng sáng tạo giá trị trong ngân hàng số và FinTech phát triển ra sao?", questionEn: "How has value co-creation research evolved in digital banking and fintech?" },
  { id: "ex-22", titleVi: "Trải nghiệm dịch vụ cho người cao tuổi", titleEn: "Service experience for older consumers", category: "cx-service", mode: "scoping", conceptId: "customer-experience", populationId: "elderly-consumers", contextId: "brick-mortar-retail", questionVi: "Thiết kế trải nghiệm tại cửa hàng vật lý đáp ứng nhu cầu người tiêu dùng cao tuổi thế nào?", questionEn: "How does brick-and-mortar experience design serve older consumers?" },
  { id: "ex-23", titleVi: "Gắn kết khách hàng gói thuê bao", titleEn: "Engagement in subscription economy", category: "cx-service", mode: "scoping", conceptId: "customer-engagement", populationId: "subscribers", contextId: "subscription-economy", questionVi: "Cơ chế nào duy trì gắn kết và giảm rời bỏ đối với khách hàng trả phí định kỳ?", questionEn: "What mechanisms sustain engagement and reduce churn among subscription customers?" },

  // 7. Sustainability, Green & Ethics (4)
  { id: "ex-24", titleVi: "Tiêu dùng xanh thực phẩm hữu cơ", titleEn: "Green consumption of organic food", category: "sustainability-ethics", mode: "bibliometric", conceptId: "green-consumption", populationId: "green-consumers", contextId: "organic-food", questionVi: "Những rào cản và động lực nào chi phối tiêu dùng xanh thực phẩm hữu cơ?", questionEn: "What drivers and barriers govern green consumption of organic food?" },
  { id: "ex-25", titleVi: "Tẩy xanh (Greenwashing) trong thời trang nhanh", titleEn: "Greenwashing in fast fashion", category: "sustainability-ethics", mode: "scoping", conceptId: "greenwashing", populationId: "gen-z", contextId: "fast-fashion", questionVi: "Nhận thức về tẩy xanh tác động ra sao đến niềm tin và tẩy chay thời trang nhanh của Gen Z?", questionEn: "How does perceived greenwashing affect Gen Z trust and boycotts in fast fashion?" },
  { id: "ex-26", titleVi: "Sẵn lòng trả thêm cho bao bì xanh", titleEn: "WTP for sustainable packaging", category: "sustainability-ethics", mode: "scoping", conceptId: "wtp", populationId: "green-consumers", contextId: "green-packaging", questionVi: "Khi nào người tiêu dùng xanh sẵn lòng trả mức giá cao hơn cho bao bì bền vững?", questionEn: "When are green consumers willing to pay a price premium for sustainable packaging?" },
  { id: "ex-27", titleVi: "Niềm tin thương hiệu mỹ phẩm xanh", titleEn: "Brand trust in eco cosmetics", category: "sustainability-ethics", mode: "scoping", conceptId: "brand-trust", populationId: "female-consumers", contextId: "beauty-cosmetics", questionVi: "Các tuyên bố bền vững củng cố hay làm suy yếu niềm tin thương hiệu mỹ phẩm?", questionEn: "Do sustainability claims strengthen or erode brand trust in cosmetics?" },

  // 8. B2B & CRM (3)
  { id: "ex-28", titleVi: "Chất lượng quan hệ B2B trong SaaS", titleEn: "B2B relationship quality in SaaS", category: "b2b-crm", mode: "bibliometric", conceptId: "b2b-relationship", populationId: "b2b-buyers", contextId: "b2b-saas", questionVi: "Bản đồ nghiên cứu về chất lượng quan hệ B2B trong lĩnh vực phần mềm SaaS bao gồm những nhánh nào?", questionEn: "What research streams define B2B relationship quality in SaaS markets?" },
  { id: "ex-29", titleVi: "AI cá nhân hóa CRM cho SMEs", titleEn: "AI personalization for SMEs", category: "b2b-crm", mode: "scoping", conceptId: "ai-personalization", populationId: "smes", contextId: "generative-ai", questionVi: "Doanh nghiệp SME ứng dụng AI tạo sinh để cá nhân hóa chăm sóc khách hàng gặp rào cản nào?", questionEn: "What barriers do SMEs face when adopting generative AI for CRM personalization?" },
  { id: "ex-30", titleVi: "Đồng sáng tạo giá trị giữa doanh nghiệp", titleEn: "B2B value co-creation", category: "b2b-crm", mode: "bibliometric", conceptId: "value-cocreation", populationId: "b2b-buyers", contextId: "b2b-saas", questionVi: "Các yếu tố tổ chức nào thúc đẩy đồng sáng tạo giá trị trong hợp đồng B2B công nghệ?", questionEn: "Which organizational factors enable value co-creation in B2B technology partnerships?" },

  // 9. Pricing, Product & Innovation (3)
  { id: "ex-31", titleVi: "Nhận thức công bằng giá động", titleEn: "Fairness of dynamic pricing", category: "pricing-innovation", mode: "scoping", conceptId: "price-fairness", populationId: "online-shoppers", contextId: "ecommerce-marketplace", questionVi: "Cơ chế định giá động ảnh hưởng thế nào đến nhận thức công bằng giá và lòng trung thành?", questionEn: "How does dynamic pricing influence perceived price fairness and loyalty?" },
  { id: "ex-32", titleVi: "Mức sẵn lòng chi trả hàng xa xỉ", titleEn: "WTP for luxury fashion", category: "pricing-innovation", mode: "scoping", conceptId: "wtp", populationId: "luxury-consumers", contextId: "luxury-fashion", questionVi: "Những giá trị biểu tượng nào làm tăng mức sẵn lòng chi trả của khách hàng thời trang xa xỉ?", questionEn: "Which symbolic values elevate willingness to pay among luxury fashion consumers?" },
  { id: "ex-33", titleVi: "Chấp nhận sản phẩm mới ngành FMCG", titleEn: "New product adoption in FMCG", category: "pricing-innovation", mode: "bibliometric", conceptId: "new-product-adoption", populationId: "emerging-market-consumers", contextId: "fmcg", questionVi: "Những mô hình nào được dùng nhiều nhất để dự đoán chấp nhận sản phẩm mới ngành FMCG?", questionEn: "Which models are most commonly used to predict new product adoption in FMCG?" },

  // 10. Retail & Customer Journey (3)
  { id: "ex-34", titleVi: "Trải nghiệm cửa hàng vật lý kết hợp AR", titleEn: "In-store experience with AR", category: "retail-journey", mode: "scoping", conceptId: "customer-experience", populationId: "retail-customers", contextId: "metaverse-ar", questionVi: "Thực tế tăng cường (AR) làm thay đổi trải nghiệm mua sắm tại cửa hàng vật lý ra sao?", questionEn: "How does augmented reality transform the physical retail shopping experience?" },
  { id: "ex-35", titleVi: "Nhân viên tuyến đầu tạo lòng trung thành", titleEn: "Frontline staff and loyalty", category: "retail-journey", mode: "scoping", conceptId: "brand-loyalty", populationId: "service-employees", contextId: "brick-mortar-retail", questionVi: "Hành vi của nhân viên bán lẻ tuyến đầu củng cố lòng trung thành thương hiệu như thế nào?", questionEn: "How do frontline retail employee behaviors strengthen brand loyalty?" },
  { id: "ex-36", titleVi: "Hành trình đa kênh tại Việt Nam", titleEn: "Omnichannel journey in Vietnam", category: "retail-journey", mode: "scoping", conceptId: "omnichannel-integration", populationId: "retail-customers", contextId: "vietnam-market", questionVi: "Các điểm nghẽn nào tồn tại trong hành trình khách hàng bán lẻ đa kênh tại Việt Nam?", questionEn: "What friction points exist in omnichannel retail customer journeys in Vietnam?" },
];

// ============================================================================
// 6. 12 QUESTION ANGLES
// ============================================================================

export const MKT_QUESTION_ANGLES: QuestionAngle[] = [
  {
    id: "angle-01",
    code: "01",
    labelVi: "Các chiều cạnh chính",
    labelEn: "Core dimensions",
    templateVi: {
      bibliometric: (c, p, ctx) => `Những chiều cạnh và cụm chủ đề chính nào định hình nghiên cứu về ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong bối cảnh ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Các chiều cạnh và thành phần cốt lõi nào của ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong bối cảnh ${ctx}` : ""} đã được báo cáo?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `What core thematic clusters shape research on ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What key dimensions of ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} have been mapped in the literature?`,
    },
    goalVi: "Nhận diện bức tranh cấu trúc chủ đề chính của lĩnh vực.",
    goalEn: "Identify the overarching conceptual structure of the topic.",
    dataNeededVi: "Siêu dữ liệu Scopus/WoS (từ khóa tác giả, tóm tắt, đồng trích dẫn).",
    dataNeededEn: "Scopus/WoS metadata (author keywords, abstracts, co-citations).",
    approachVi: "Phân tích đồng xuất hiện từ khóa (VOSviewer / Bibliometrix) hoặc mã hóa chủ đề.",
    approachEn: "Keyword co-occurrence clustering or thematic charting.",
    limitationsVi: "Không chứng minh được quan hệ nhân quả hay độ lớn hiệu ứng thống kê.",
    limitationsEn: "Cannot establish causal strength or statistical effect sizes.",
  },
  {
    id: "angle-02",
    code: "02",
    labelVi: "Sự phát triển chủ đề",
    labelEn: "Topic evolution",
    templateVi: {
      bibliometric: (c, p, ctx) => `Nghiên cứu về ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} đã tiến hóa theo thời gian như thế nào?`,
      scoping: (c, p, ctx) => `Cách tiếp cận và trọng tâm của ${c}${p ? ` đối với ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} đã thay đổi ra sao?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `How has research on ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} evolved over time?`,
      scoping: (c, p, ctx) => `How have perspectives and focal points of ${c}${p ? ` for ${p}` : ""}${ctx ? ` in ${ctx}` : ""} shifted over time?`,
    },
    goalVi: "Phát hiện làn sóng chủ đề mới nổi và sự chuyển dịch học thuật theo giai đoạn.",
    goalEn: "Trace emerging waves and chronological shifts in scholarship.",
    dataNeededVi: "Tập bài báo phân bố nhiều năm kèm năm xuất bản và tần suất trích dẫn.",
    dataNeededEn: "Multi-year corpus with publication years and citation counts.",
    approachVi: "Sơ đồ tiến hóa chủ đề (Thematic Evolution) và phân tích cụm theo giai đoạn.",
    approachEn: "Time-sliced thematic evolution and burst detection.",
    limitationsVi: "Các bài mới xuất bản thường chịu độ trễ trích dẫn (citation lag).",
    limitationsEn: "Recent publications suffer from citation lag bias.",
  },
  {
    id: "angle-03",
    code: "03",
    labelVi: "Yếu tố tiền đề",
    labelEn: "Antecedents & drivers",
    templateVi: {
      bibliometric: (c, p, ctx) => `Những yếu tố tiền đề nào được liên kết nhiều nhất với ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Những yếu tố tiền đề và động lực nào thúc đẩy hoặc kìm hãm ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which antecedents are most frequently linked to ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What drivers and barriers shape ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Hệ thống hóa các biến độc lập, kích thích hoặc rào cản được nghiên cứu trước đây.",
    goalEn: "Catalog independent variables, triggers, and barriers.",
    dataNeededVi: "Mô hình khái niệm, giả thuyết và biến số rút trích từ toàn văn (cho scoping).",
    dataNeededEn: "Conceptual models, hypotheses, and variables extracted from full texts.",
    approachVi: "Lập ma trận TCCM / ADO (Antecedents–Decisions–Outcomes).",
    approachEn: "ADO (Antecedents–Decisions–Outcomes) or TCCM mapping.",
    limitationsVi: "Kết quả tổng hợp phụ thuộc vào độ bao phủ cơ sở dữ liệu.",
    limitationsEn: "Completeness depends on database coverage and query recall.",
  },
  {
    id: "angle-04",
    code: "04",
    labelVi: "Kết quả và hệ quả",
    labelEn: "Outcomes & consequences",
    templateVi: {
      bibliometric: (c, p, ctx) => `Hệ quả hành vi hoặc kết quả kinh doanh nào gắn liền với ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Các nghiên cứu đã ghi nhận những kết quả tích cực và tiêu cực nào của ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which behavioral or firm outcomes co-occur most with ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What positive and unintended consequences of ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} are documented?`,
    },
    goalVi: "Khám phá tác động đầu ra đối với khách hàng, thương hiệu và hiệu suất doanh nghiệp.",
    goalEn: "Map downstream customer, brand, and business outcomes.",
    dataNeededVi: "Biến phụ thuộc, chỉ số đo lường hiệu quả và kết luận chính.",
    dataNeededEn: "Dependent variables, performance metrics, and reported findings.",
    approachVi: "Phân loại hệ quả theo cấp độ cá nhân / thương hiệu / tổ chức.",
    approachEn: "Multi-level categorization (consumer, brand, firm).",
    limitationsVi: "Scoping review không thay thế phân tích gộp (Meta-analysis).",
    limitationsEn: "Does not yield pooled effect sizes like a meta-analysis.",
  },
  {
    id: "angle-05",
    code: "05",
    labelVi: "Cơ chế giải thích",
    labelEn: "Mediating mechanisms",
    templateVi: {
      bibliometric: (c, p, ctx) => `Những cơ chế trung gian nào thường được ghép cùng ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Bằng cơ chế tâm lý hoặc hành vi nào ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} tạo ra kết quả?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which mediating mechanisms frequently appear alongside ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Through what psychological or behavioral mechanisms does ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} operate?`,
    },
    goalVi: "Làm rõ 'hộp đen' (black box) giải thích tại sao X dẫn đến Y.",
    goalEn: "Unpack the underlying mechanisms linking antecedents to outcomes.",
    dataNeededVi: "Biến trung gian và lập luận cơ chế lý thuyết trong bài thực nghiệm.",
    dataNeededEn: "Mediators and theoretical rationales from empirical studies.",
    approachVi: "Tổng hợp sơ đồ nhân quả khái niệm (conceptual synthesis).",
    approachEn: "Conceptual pathway synthesis across reviewed studies.",
    limitationsVi: "Không phải nghiên cứu nào cũng kiểm định trung gian nối tiếp.",
    limitationsEn: "Few primary studies test competing parallel mediators.",
  },
  {
    id: "angle-06",
    code: "06",
    labelVi: "Đo lường & Thang đo",
    labelEn: "Measurement & scales",
    templateVi: {
      bibliometric: (c, p, ctx) => `Các cụm từ khóa đo lường và phương pháp nào phổ biến khi nghiên cứu ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Những thang đo và chỉ báo nào đã được dùng để đo lường ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which measurement and methodological terms dominate ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What scales, indicators, and operationalizations measure ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Chuẩn hóa công cụ đo lường trước khi thiết kế bảng hỏi hoặc thực nghiệm.",
    goalEn: "Catalog validated scales and operational definitions before data collection.",
    dataNeededVi: "Nguồn thang đo gốc, số biến quan sát, Cronbach's alpha/CR/AVE.",
    dataNeededEn: "Original scale citations, item counts, and reliability metrics.",
    approachVi: "Bảng đối chiếu thang đo theo bối cảnh và cấu trúc đơn/đa hướng.",
    approachEn: "Comparative matrix of unidimensional vs. multidimensional scales.",
    limitationsVi: "Cần đọc nguyên bản bài báo gốc để xác thực quyền dùng và câu chữ mục hỏi.",
    limitationsEn: "Exact item wording must be verified in original source articles.",
  },
  {
    id: "angle-07",
    code: "07",
    labelVi: "Lý thuyết và mô hình",
    labelEn: "Theories & frameworks",
    templateVi: {
      bibliometric: (c, p, ctx) => `Các nền tảng lý thuyết và tác giả kinh điển nào dẫn dắt nghiên cứu ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Những khung lý thuyết nào được vận dụng để lý giải ${c}${p ? ` đối với ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which foundational theories and seminal works anchor ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Which theoretical frameworks have been applied to explain ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Xác định các lý thuyết trụ cột (S-O-R, TPB, TAM, UGT, S-D Logic...).",
    goalEn: "Identify anchor theories (e.g., S-O-R, TPB, TAM, UGT, S-D Logic).",
    dataNeededVi: "Danh mục tài liệu tham khảo đồng trích dẫn và mục khung lý thuyết.",
    dataNeededEn: "Co-cited reference lists and theoretical background sections.",
    approachVi: "Phân tích đồng trích dẫn tài liệu (Reference Co-citation Analysis).",
    approachEn: "Co-citation analysis and theory-frequency charting.",
    limitationsVi: "Các lý thuyết liên ngành mới có thể chưa được trích dẫn dày.",
    limitationsEn: "Emerging interdisciplinary lenses may be underrepresented.",
  },
  {
    id: "angle-08",
    code: "08",
    labelVi: "Điều kiện biên & Khác biệt",
    labelEn: "Boundary conditions",
    templateVi: {
      bibliometric: (c, p, ctx) => `Nghiên cứu về ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} khác biệt ra sao giữa các khu vực và ngành hàng?`,
      scoping: (c, p, ctx) => `Trong những điều kiện biên hoặc biến điều tiết nào tác động của ${c}${p ? ` với ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} thay đổi?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `How does research on ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} vary across countries and sectors?`,
      scoping: (c, p, ctx) => `Under what boundary conditions or moderators does ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} vary?`,
    },
    goalVi: "Phát hiện vai trò của văn hóa, giới tính, loại sản phẩm hay nền tảng.",
    goalEn: "Spot cultural, demographic, product-type, or platform moderators.",
    dataNeededVi: "Quốc gia khảo sát, loại ngành hàng và các biến điều tiết.",
    dataNeededEn: "Study geography, product categories, and tested moderators.",
    approachVi: "So sánh phân nhóm theo quốc gia/thị trường phát triển vs. mới nổi.",
    approachEn: "Cross-group comparison across developed vs. emerging contexts.",
    limitationsVi: "Phân bố nghiên cứu thường lệch về Mỹ, Trung Quốc và Tây Âu.",
    limitationsEn: "Publication counts skew heavily toward US, China, and Western Europe.",
  },
  {
    id: "angle-09",
    code: "09",
    labelVi: "Ứng dụng thực tiễn",
    labelEn: "Managerial implications",
    templateVi: {
      bibliometric: (c, p, ctx) => `Những chủ đề ứng dụng quản trị nào nổi bật nhất xung quanh ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Các bài báo đưa ra khuyến nghị thực tiễn nào để doanh nghiệp tối ưu ${c}${p ? ` với ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `What managerial themes dominate studies of ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What actionable implications are proposed for managing ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Tổng hợp gợi ý chiến lược cho CMO, thương hiệu và nền tảng.",
    goalEn: "Synthesize strategic takeaways for marketers and platform leaders.",
    dataNeededVi: "Mục Hàm ý quản trị (Managerial Implications) trong toàn văn.",
    dataNeededEn: "Managerial implications sections extracted from primary studies.",
    approachVi: "Nhóm khuyến nghị theo phễu Marketing hoặc chiến lược 4Ps.",
    approachEn: "Action matrix mapped to the marketing funnel or 4Ps.",
    limitationsVi: "Hiệu quả triển khai thực tế cần được kiểm chứng tại từng doanh nghiệp.",
    limitationsEn: "Real-world ROI requires firm-specific validation.",
  },
  {
    id: "angle-10",
    code: "10",
    labelVi: "Hướng nghiên cứu tiếp",
    labelEn: "Future research agenda",
    templateVi: {
      bibliometric: (c, p, ctx) => `Những khoảng trống và chủ đề đang nổi lên nào gợi mở hướng nghiên cứu tiếp về ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Những khoảng trống tri thức nào về ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} chưa được giải quyết đầy đủ?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `What emerging niches and gaps suggest future directions for ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What evidence gaps persist in studies of ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Xác định Research Gap thuyết phục cho đề tài luận văn/bài báo Q1.",
    goalEn: "Formulate defensible research gaps for dissertations or Q1 papers.",
    dataNeededVi: "Cụm từ khóa mới nổi (low frequency, high recency) và mục Hạn chế nghiên cứu.",
    dataNeededEn: "Low-density recent keyword clusters and study limitation sections.",
    approachVi: "Bản đồ chiến lược (Strategic Diagram) + Ma trận TCCM.",
    approachEn: "Strategic centrality-density diagram paired with TCCM matrix.",
    limitationsVi: "Khoảng trống chưa nghiên cứu không đồng nghĩa luôn có giá trị lý thuyết cao.",
    limitationsEn: "Absence of studies does not automatically imply theoretical importance.",
  },
  {
    id: "angle-11",
    code: "11",
    labelVi: "Khái niệm và cách hiểu",
    labelEn: "Conceptualizations",
    templateVi: {
      bibliometric: (c, p, ctx) => `Cách gọi và định nghĩa xoay quanh ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} phân hóa thành những trường phái nào?`,
      scoping: (c, p, ctx) => `Các tác giả định nghĩa và phân biệt ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} như thế nào?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `How do conceptual labels for ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} cluster across schools of thought?`,
      scoping: (c, p, ctx) => `How is ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""} defined and distinguished from related constructs?`,
    },
    goalVi: "Tránh trùng lặp khái niệm (Jangle/Jingle fallacy) khi viết tổng quan.",
    goalEn: "Prevent construct proliferation and jangle/jingle fallacies.",
    dataNeededVi: "Các định nghĩa nguyên văn và thuật ngữ đồng nghĩa trong tài liệu.",
    dataNeededEn: "Verbatim construct definitions and competing labels.",
    approachVi: "Đối chiếu bảng định nghĩa theo thời gian và tác giả gốc.",
    approachEn: "Chronological table comparing construct boundaries.",
    limitationsVi: "Một số từ đồng nghĩa không nằm trong từ khóa chính thức của bài báo.",
    limitationsEn: "Informal synonyms may not appear in indexed keywords.",
  },
  {
    id: "angle-12",
    code: "12",
    labelVi: "Cách nghiên cứu vấn đề",
    labelEn: "Research methods",
    templateVi: {
      bibliometric: (c, p, ctx) => `Thiết kế và phương pháp phân tích nào được trích dẫn nhiều khi nghiên cứu ${c}${p ? ` của ${p}` : ""}${ctx ? ` trong ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `Các nghiên cứu về ${c}${p ? ` ở ${p}` : ""}${ctx ? ` trong ${ctx}` : ""} sử dụng thiết kế, mẫu và kỹ thuật phân tích gì?`,
    },
    templateEn: {
      bibliometric: (c, p, ctx) => `Which methodological keywords dominate studies on ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
      scoping: (c, p, ctx) => `What research designs, samples, and analytical techniques study ${c}${p ? ` among ${p}` : ""}${ctx ? ` in ${ctx}` : ""}?`,
    },
    goalVi: "Nhận diện chuẩn phương pháp (PLS-SEM, CB-SEM, Thực nghiệm, Phỏng vấn sâu, fsQCA).",
    goalEn: "Benchmark dominant designs (PLS-SEM, experiments, qualitative, fsQCA).",
    dataNeededVi: "Thiết kế nghiên cứu, cỡ mẫu, phần mềm/kỹ thuật phân tích.",
    dataNeededEn: "Research design, sample size, and estimation techniques.",
    approachVi: "Thống kê tỷ lệ phương pháp định lượng / định tính / hỗn hợp.",
    approachEn: "Frequency charting of quantitative, qualitative, and mixed methods.",
    limitationsVi: "Tỷ lệ dùng phương pháp cao không tự động chứng minh nó là thiết kế tối ưu.",
    limitationsEn: "Popularity of a method does not guarantee causal validity.",
  },
];

// ============================================================================
// 7. BOOLEAN LAB DATA
// ============================================================================

export const BOOLEAN_OPERATORS: BooleanOperatorDoc[] = [
  {
    id: "or",
    symbol: "OR",
    nameVi: "Mở rộng đồng nghĩa",
    nameEn: "Broaden synonyms",
    group: "core",
    tone: "blue",
    shortVi: "Lấy bài có ít nhất MỘT trong các từ.",
    shortEn: "Matches records containing ANY term.",
    meaningVi: "Dùng OR để gom các cách viết khác nhau, từ đồng nghĩa hoặc từ viết tắt cùng chỉ MỘT khái niệm (ví dụ: eWOM và electronic word-of-mouth).",
    meaningEn: "Use OR to group synonyms, spelling variants, or acronyms representing the SAME concept (e.g., eWOM and electronic word-of-mouth).",
    exampleScopus: 'TITLE-ABS-KEY("brand trust" OR "consumer trust" OR "brand credibility")',
    exampleWos: 'TS=("brand trust" OR "consumer trust" OR "brand credibility")',
    noteVi: "Luôn đặt cả cụm OR vào trong dấu ngoặc đơn ( ) trước khi nối với nhóm khác bằng AND.",
    noteEn: "Always wrap OR groups inside parentheses ( ) before combining with AND.",
  },
  {
    id: "and",
    symbol: "AND",
    nameVi: "Thu hẹp giao nhau",
    nameEn: "Narrow intersection",
    group: "core",
    tone: "emerald",
    shortVi: "Lấy bài chứa ĐỒNG THỜI các nhóm.",
    shortEn: "Matches records containing ALL groups.",
    meaningVi: "Dùng AND để buộc kết quả phải đề cập đồng thời cả Đối tượng (A), Khái niệm (B) và Bối cảnh (C). Kết quả càng chính xác nhưng số bài giảm.",
    meaningEn: "Use AND to require Population (A), Concept (B), and Context (C) simultaneously. Increases precision while reducing hits.",
    exampleScopus: 'TITLE-ABS-KEY(("Gen Z" OR "Generation Z") AND ("purchase intention*") AND TikTok)',
    exampleWos: 'TS=(("Gen Z" OR "Generation Z") AND ("purchase intention*") AND TikTok)',
    noteVi: "Cẩn thận: dùng quá nhiều AND ở các nhóm quá hẹp có thể khiến kết quả trả về 0 bài.",
    noteEn: "Avoid over-constraining with too many AND blocks, which risks zero results.",
  },
  {
    id: "not",
    symbol: "NOT",
    nameVi: "Loại trừ nhiễu",
    nameEn: "Exclude noise",
    group: "core",
    tone: "rose",
    shortVi: "Loại bỏ bài chứa từ gây nhiễu.",
    shortEn: "Excludes records containing a term.",
    meaningVi: "Dùng NOT khi một từ khóa có nghĩa kép trong ngành khác (ví dụ: WTP trong môi trường = Water Treatment Plant, hoặc bài y sinh không liên quan).",
    meaningEn: "Use NOT carefully to remove homonyms or unrelated fields (e.g., removing water-treatment papers when searching WTP).",
    exampleScopus: 'TITLE-ABS-KEY(("willingness to pay" OR WTP) NOT "water treatment")',
    exampleWos: 'TS=(("willingness to pay" OR WTP) NOT "water treatment")',
    noteVi: "Dùng NOT rất thận trọng vì có thể vô tình loại mất bài liên ngành có nhắc thoáng qua từ bị loại.",
    noteEn: "Use NOT sparingly; it can accidentally drop relevant interdisciplinary papers.",
  },
  // 6 Advanced Syntax Cards
  {
    id: "parens",
    symbol: "( )",
    nameVi: "Dấu ngoặc gom nhóm",
    nameEn: "Parentheses grouping",
    group: "advanced",
    tone: "purple",
    shortVi: "Kiểm soát thứ tự ưu tiên logic.",
    shortEn: "Controls Boolean evaluation order.",
    meaningVi: "Cơ sở dữ liệu thường xử lý AND trước OR. Ngoặc đơn giúp nhóm các từ đồng nghĩa OR lại với nhau để không làm sai nghĩa câu hỏi.",
    meaningEn: "Databases evaluate AND before OR. Parentheses keep OR synonyms bound together properly.",
    exampleScopus: 'TITLE-ABS-KEY(("brand trust" OR "brand loyalty") AND "social commerce")',
    exampleWos: 'TS=(("brand trust" OR "brand loyalty") AND "social commerce")',
    noteVi: "Nếu thiếu ngoặc, câu lệnh sẽ tìm (brand trust) HOẶC (brand loyalty AND social commerce) — hoàn toàn sai phạm vi.",
    noteEn: "Without parentheses, the query splits wrongly and floods results with irrelevant papers.",
  },
  {
    id: "quotes",
    symbol: '" "',
    nameVi: "Cụm từ chính xác",
    nameEn: "Exact phrase quotes",
    group: "advanced",
    tone: "teal",
    shortVi: "Giữ đúng thứ tự các từ cạnh nhau.",
    shortEn: "Matches words in exact adjacent order.",
    meaningVi: "Đặt cụm nhiều từ trong ngoặc kép để tránh hai từ xuất hiện rời rạc ở hai câu khác nhau trong tóm tắt.",
    meaningEn: "Wrap multi-word concepts in double quotes so words appear side-by-side.",
    exampleScopus: 'TITLE-ABS-KEY("purchase intention" AND "live commerce")',
    exampleWos: 'TS=("purchase intention" AND "live commerce")',
    noteVi: "Trên Scopus, ngoặc kép tìm cụm tương đối gần đúng (gồm số ít/số nhiều); dùng { } nếu cần khớp tuyệt đối từng ký tự.",
    noteEn: "In Scopus, double quotes allow loose plural/punctuation matching; braces { } force exact matching.",
  },
  {
    id: "wildcard",
    symbol: "*",
    nameVi: "Cắt gốc từ (Truncation)",
    nameEn: "Right-hand truncation",
    group: "advanced",
    tone: "amber",
    shortVi: "Lấy mọi biến thể đuôi từ.",
    shortEn: "Matches any word ending variant.",
    meaningVi: "Ký tự * thay thế cho 0 hoặc nhiều ký tự ở cuối từ, giúp gom cả số ít, số nhiều và các từ loại phái sinh.",
    meaningEn: "The asterisk * stands for zero or more characters, capturing plurals and derivatives.",
    exampleScopus: 'TITLE-ABS-KEY(greenwash* AND consumer*)',
    exampleWos: 'TS=(greenwash* AND consumer*)',
    noteVi: "Đừng cắt gốc quá ngắn (ví dụ: mar* sẽ lấy cả marine, marriage, market, marketing).",
    noteEn: "Avoid overly short stems (e.g., mar* pulls marine, marriage, and marketing).",
  },
  {
    id: "question",
    symbol: "? / $",
    nameVi: "Thay 1 hoặc 0–1 ký tự",
    nameEn: "Single-char wildcards",
    group: "advanced",
    tone: "blue",
    shortVi: "Gom chính tả Anh–Mỹ.",
    shortEn: "Handles UK/US spelling variants.",
    meaningVi: "Dùng ? thay đúng 1 ký tự (ví dụ: organi?ation). Trên WoS, ký tự $ thay 0 hoặc 1 ký tự (ví dụ: behavio$r).",
    meaningEn: "Use ? for one character (organi?ation). In WoS, $ represents zero or one character (behavio$r).",
    exampleScopus: 'TITLE-ABS-KEY(organi?ation* AND "brand behavio*r")',
    exampleWos: 'TS=(organi?ation* AND "consumer behavio$r")',
    noteVi: "Scopus không hỗ trợ ký tự $; khi tìm trên Scopus nên viết rõ (behavior OR behaviour).",
    noteEn: "Scopus does not support $; explicitly write (behavior OR behaviour) on Scopus.",
  },
  {
    id: "proximity",
    symbol: "W/n · NEAR/n",
    nameVi: "Khoảng cách giữa hai từ",
    nameEn: "Proximity operators",
    group: "advanced",
    tone: "emerald",
    shortVi: "Hai từ nằm cách nhau tối đa n từ.",
    shortEn: "Words appearing within n terms apart.",
    meaningVi: "Giúp tìm biến thể diễn đạt linh hoạt mà ngoặc kép bỏ sót (ví dụ: trust in AI, trust toward AI, trust with AI).",
    meaningEn: "Captures phrasing variations missed by exact quotes (e.g., trust in AI, trust toward AI).",
    exampleScopus: 'TITLE-ABS-KEY(trust W/3 (AI OR chatbot*))',
    exampleWos: 'TS=(trust NEAR/3 (AI OR chatbot*))',
    noteVi: "Scopus dùng W/n (bất kỳ thứ tự) hoặc PRE/n (đúng thứ tự); Web of Science dùng NEAR/n.",
    noteEn: "Use W/n (any order) or PRE/n (ordered) in Scopus; NEAR/n in Web of Science.",
  },
  {
    id: "fields",
    symbol: "TITLE-ABS-KEY / TS",
    nameVi: "Trường tìm kiếm mục tiêu",
    nameEn: "Search field tags",
    group: "advanced",
    tone: "purple",
    shortVi: "Giới hạn vào tiêu đề, tóm tắt, từ khóa.",
    shortEn: "Restricts matching to core metadata.",
    meaningVi: "Tìm trong toàn văn thường rất nhiễu vì từ khóa có thể chỉ nằm ở tài liệu tham khảo. TITLE-ABS-KEY (Scopus) và TS (WoS) là chuẩn cho SLR/Bibliometrics.",
    meaningEn: "Full-text search adds heavy reference noise. TITLE-ABS-KEY (Scopus) and TS (WoS) are standard for reviews.",
    exampleScopus: 'TITLE("brand trust" AND "Gen Z")',
    exampleWos: 'TI=("brand trust" AND "Gen Z")',
    noteVi: "Dùng TITLE / TI khi muốn kiểm tra độ chính xác nhanh ở bước thử nghiệm đầu tiên.",
    noteEn: "Use TITLE / TI during rapid scoping pilots to inspect high-precision hits.",
  },
];

export const MKT_BOOLEAN_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    promptVi: 'Bạn muốn nhận bài dùng "consumer behavior" hoặc "consumer behaviour". Nối hai cụm từ bằng toán tử nào?',
    promptEn: 'You want articles using either "consumer behavior" or "consumer behaviour". Which operator joins them?',
    options: [
      { id: "OR", label: "OR" },
      { id: "AND", label: "AND" },
      { id: "NOT", label: "NOT" },
    ],
    correctId: "OR",
    explanationVi: "Chính xác! OR gom các biến thể chính tả Anh–Mỹ cùng chỉ một khái niệm hành vi người tiêu dùng.",
    explanationEn: "Correct! OR combines UK/US spelling variants representing the same concept.",
  },
  {
    id: "q2",
    promptVi: "Để tìm bài nghiên cứu đồng thời cả Gen Z VÀ TikTok, bạn dùng toán tử nào?",
    promptEn: "To retrieve papers addressing both Gen Z AND TikTok simultaneously, which operator do you use?",
    options: [
      { id: "OR", label: "OR" },
      { id: "AND", label: "AND" },
      { id: "NEAR", label: "NEAR/0" },
    ],
    correctId: "AND",
    explanationVi: "Đúng rồi! AND buộc kết quả phải chứa cả hai yếu tố Gen Z và TikTok.",
    explanationEn: "Correct! AND requires both Gen Z and TikTok to be present in every record.",
  },
  {
    id: "q3",
    promptVi: "Chuỗi nào viết ĐÚNG để tìm bài về (influencer HOẶC KOL) trong bối cảnh livestream?",
    promptEn: "Which string correctly searches for (influencer OR KOL) in a livestream context?",
    options: [
      { id: "a", label: "influencer OR KOL AND livestream*" },
      { id: "b", label: "(influencer OR KOL) AND livestream*" },
      { id: "c", label: "(influencer AND KOL) OR livestream*" },
    ],
    correctId: "b",
    explanationVi: "Chính xác! Phải bọc (influencer OR KOL) trong ngoặc đơn trước khi nối AND với livestream*.",
    explanationEn: "Correct! Parentheses keep the OR synonyms grouped before intersecting with livestream*.",
  },
  {
    id: "q4",
    promptVi: "Nếu gõ `greenwash*` trên Scopus/WoS, ký tự dấu sao (*) giúp ích gì?",
    promptEn: "What does the asterisk in `greenwash*` accomplish in Scopus/WoS?",
    options: [
      { id: "a", label: "Chỉ tìm đúng từ greenwash" },
      { id: "b", label: "Tìm cả greenwash, greenwashing, greenwashed, greenwasher" },
      { id: "c", label: "Loại bỏ các bài có từ greenwashing" },
    ],
    correctId: "b",
    explanationVi: "Chính xác! Dấu * thực hiện cắt gốc từ (truncation) để bắt trọn các biến thể đuôi.",
    explanationEn: "Correct! Truncation captures all morphological endings of the stem.",
  },
  {
    id: "q5",
    promptVi: "Khi tìm từ khóa viết tắt WTP (Willingness to Pay), bạn bị lẫn hàng nghìn bài về nhà máy xử lý nước (Water Treatment Plant). Nên ưu tiên cách nào?",
    promptEn: "When searching WTP, thousands of Water Treatment Plant papers appear. What is the safest fix?",
    options: [
      { id: "a", label: 'Thay bằng "willingness to pay" hoặc thêm bối cảnh consumer*/pricing' },
      { id: "b", label: "Xóa toàn bộ nhóm từ khóa giá" },
      { id: "c", label: "Dùng toán tử OR với water" },
    ],
    correctId: "a",
    explanationVi: "Chuẩn xác! Tránh viết tắt mơ hồ và luôn neo ngữ cảnh Marketing bằng AND trước khi cân nhắc dùng NOT.",
    explanationEn: "Right! Prefer full unambiguous phrases and anchor marketing context before resorting to NOT.",
  },
  {
    id: "q6",
    promptVi: "Thẻ trường tìm kiếm chuẩn cho Tiêu đề, Tóm tắt và Từ khóa trên Web of Science là gì?",
    promptEn: "What is the standard field tag for Title, Abstract, and Keywords in Web of Science?",
    options: [
      { id: "TITLE-ABS-KEY", label: "TITLE-ABS-KEY" },
      { id: "TS", label: "TS" },
      { id: "ALL", label: "ALL" },
    ],
    correctId: "TS",
    explanationVi: "Đúng! Web of Science dùng TS (Topic Search), trong khi Scopus dùng TITLE-ABS-KEY.",
    explanationEn: "Correct! Web of Science uses TS (Topic), whereas Scopus uses TITLE-ABS-KEY.",
  },
  {
    id: "q7",
    promptVi: 'Điểm khác biệt khi tìm `trust W/3 AI` (Scopus) so với `"trust in AI"` là gì?',
    promptEn: 'How does `trust W/3 AI` (Scopus) differ from `"trust in AI"`?',
    options: [
      { id: "a", label: "W/3 bắt được cả 'trust toward AI' và 'AI trust' khi cách tối đa 3 từ" },
      { id: "b", label: "W/3 chỉ tìm trong phần tài liệu tham khảo" },
      { id: "c", label: "W/3 luôn cho ít kết quả hơn ngoặc kép" },
    ],
    correctId: "a",
    explanationVi: "Chính xác! Toán tử khoảng cách linh hoạt bắt các cách diễn đạt tự nhiên hơn so với cụm cứng.",
    explanationEn: "Correct! Proximity operators capture flexible phrasing beyond exact contiguous quotes.",
  },
  {
    id: "q8",
    promptVi: "Nếu kết quả trả về quá ít bài (ví dụ: 5 bài cho chủ đề lớn), điều chỉnh nào hợp lý nhất?",
    promptEn: "If your query returns too few articles (e.g., 5 hits on a broad topic), what is the best adjustment?",
    options: [
      { id: "a", label: "Thêm nhiều nhóm AND hơn nữa" },
      { id: "b", label: "Mở rộng từ đồng nghĩa bằng OR hoặc bỏ bớt điều kiện quá hẹp" },
      { id: "c", label: "Đổi hết sang toán tử NOT" },
    ],
    correctId: "b",
    explanationVi: "Chính xác! Để tăng độ phủ (recall), cần bổ sung từ đồng nghĩa bằng OR hoặc nới lỏng nhóm bối cảnh.",
    explanationEn: "Correct! Expanding OR synonyms or loosening overly narrow AND blocks improves recall.",
  },
  {
    id: "q9",
    promptVi: "Theo chuẩn báo cáo PRISMA-S, điều gì bắt buộc phải ghi lại khi chạy tìm kiếm?",
    promptEn: "According to PRISMA-S reporting standards, what must be documented for a search?",
    options: [
      { id: "a", label: "Chỉ ghi tên 3 tác giả nổi tiếng nhất" },
      { id: "b", label: "Chuỗi tìm kiếm đầy đủ, tên CSDL, ngày chạy và số kết quả trả về" },
      { id: "c", label: "Chỉ ghi từ khóa tiếng Việt" },
    ],
    correctId: "b",
    explanationVi: "Đúng rồi! Việc lưu nhật ký tìm kiếm đảm bảo tính tái lập (reproducibility) khi phản biện quốc tế kiểm tra.",
    explanationEn: "Correct! Full search strings, database names, dates, and hit counts ensure reproducibility.",
  },
  {
    id: "q10",
    promptVi: "Cụm nào KHÔNG nên cắt gốc (truncation) thành dạng quá ngắn?",
    promptEn: "Which term should NOT be truncated too aggressively?",
    options: [
      { id: "a", label: "consumer*" },
      { id: "b", label: "mar* (ý định tìm marketing)" },
      { id: "c", label: "influencer*" },
    ],
    correctId: "b",
    explanationVi: "Chính xác! `mar*` sẽ kéo theo hàng loạt từ nhiễu như market, marine, marriage, margin.",
    explanationEn: "Correct! `mar*` matches noisy unrelated terms such as marine, marriage, and margin.",
  },
];

export const MKT_FIXIT_DRILLS: FixItDrill[] = [
  {
    id: "fix-1",
    titleVi: "1. Giữ đúng ý khi đặt ngoặc",
    titleEn: "1. Preserve logic with parentheses",
    promptVi: 'Tìm tài liệu về "brand trust" HOẶC "brand loyalty", nhưng MỌI tài liệu đều phải có "social commerce".',
    promptEn: 'Find articles on "brand trust" OR "brand loyalty", where EVERY article must include "social commerce".',
    brokenQuery: '"brand trust" OR "brand loyalty" AND "social commerce"',
    hintVi: 'Hãy đặt ngoặc đơn ( ) bao quanh cụm "brand trust" OR "brand loyalty".',
    hintEn: 'Wrap "brand trust" OR "brand loyalty" inside parentheses ( ).',
    modelSolution: '("brand trust" OR "brand loyalty") AND "social commerce"',
    validate: (input: string) => {
      const n = input.replace(/\s+/g, " ").trim().toLowerCase();
      const hasGroup = /\([^)]*brand trust[^)]*or[^)]*brand loyalty[^)]*\)/.test(n) || /\([^)]*brand loyalty[^)]*or[^)]*brand trust[^)]*\)/.test(n);
      const hasAnd = n.includes("and") && n.includes("social commerce");
      if (hasGroup && hasAnd) {
        return { ok: true, feedbackVi: "Chính xác! Dấu ngoặc đã bảo vệ đúng nhóm đồng nghĩa OR trước toán tử AND.", feedbackEn: "Correct! Parentheses properly isolate the OR group before AND." };
      }
      return { ok: false, feedbackVi: "Chưa đúng: cần nhóm hai từ thương hiệu trong ngoặc đơn ( ... OR ... ) rồi nối AND với social commerce.", feedbackEn: "Not quite: wrap the two brand terms in ( ... OR ... ) before AND social commerce." };
    },
  },
  {
    id: "fix-2",
    titleVi: "2. Gộp hai biến thể chính tả",
    titleEn: "2. Combine two spelling variants",
    promptVi: 'Chỉnh lại chuỗi để bắt được CẢ "green consumer" lẫn "green consumption" mà không loại bỏ nhầm.',
    promptEn: 'Fix the query to retrieve BOTH "green consumer" and "green consumption" instead of requiring both at once.',
    brokenQuery: '"green consumer" AND "green consumption" AND packaging',
    hintVi: "Dùng OR (kèm ngoặc đơn) giữa hai biến thể cùng chủ đề thay vì AND.",
    hintEn: "Use OR (with parentheses) between the two related green terms instead of AND.",
    modelSolution: '("green consumer" OR "green consumption") AND packaging',
    validate: (input: string) => {
      const n = input.replace(/\s+/g, " ").trim().toLowerCase();
      const hasOr = /\([^)]*green consumer[^)]*or[^)]*green consumption[^)]*\)/.test(n) || /\([^)]*green consumption[^)]*or[^)]*green consumer[^)]*\)/.test(n) || /green consum\*/.test(n);
      const hasPack = n.includes("and") && n.includes("packag");
      if (hasOr && hasPack) {
        return { ok: true, feedbackVi: "Xuất sắc! Bạn đã mở rộng đúng nhóm đồng nghĩa trước khi giao với packaging.", feedbackEn: "Great! You properly broadened the synonym group before intersecting with packaging." };
      }
      return { ok: false, feedbackVi: "Hãy thay AND giữa hai cụm green bằng OR đặt trong ngoặc đơn (hoặc dùng green consum*).", feedbackEn: "Replace AND between the two green phrases with OR inside parentheses." };
    },
  },
  {
    id: "fix-3",
    titleVi: "3. Loại bỏ nhiễu ngoài ngành có căn cứ",
    titleEn: "3. Exclude unrelated domain noise",
    promptVi: 'Tìm nghiên cứu Marketing về "WTP" hoặc "willingness to pay", đồng thời loại bỏ bài kỹ thuật về "water treatment".',
    promptEn: 'Search marketing papers on "WTP" or "willingness to pay", excluding engineering papers on "water treatment".',
    brokenQuery: '("WTP" OR "willingness to pay") AND "water treatment"',
    hintVi: 'Thay AND trước "water treatment" bằng toán tử loại trừ NOT.',
    hintEn: 'Replace AND before "water treatment" with the exclusion operator NOT.',
    modelSolution: '("WTP" OR "willingness to pay") NOT "water treatment"',
    validate: (input: string) => {
      const n = input.replace(/\s+/g, " ").trim().toLowerCase();
      const hasGroup = n.includes("wtp") && n.includes("willingness to pay") && n.includes("or");
      const hasNot = /\bnot\b.*"water treatment"|\bnot\b.*water treatment/.test(n);
      if (hasGroup && hasNot) {
        return { ok: true, feedbackVi: "Hoàn hảo! Chuỗi đã giữ nguyên nhóm WTP đồng thời loại trừ đúng bài xử lý nước.", feedbackEn: "Perfect! Your query keeps the WTP group while excluding water treatment noise." };
      }
      return { ok: false, feedbackVi: 'Cần dùng toán tử NOT ngay trước "water treatment" để loại bỏ nhiễu.', feedbackEn: 'Use NOT directly before "water treatment" to exclude the noisy term.' };
    },
  },
];

export const INITIAL_SEARCH_LOG: SearchLogEntry[] = [
  {
    id: "log-1",
    version: "v1.0",
    date: "2026-10-01",
    database: "scopus",
    query: 'TITLE-ABS-KEY(("purchase intention*" OR "buying intention*") AND ("live commerce" OR "live-streaming commerce"))',
    adjustment: "Khởi tạo chuỗi cơ bản 2 nhóm (Concept + Context)",
    reason: "Kiểm tra độ rộng ban đầu của tài liệu về mua sắm livestream",
    hits: "842",
  },
  {
    id: "log-2",
    version: "v1.1",
    date: "2026-10-03",
    database: "scopus",
    query: 'TITLE-ABS-KEY(("impulse buy*" OR "impulsive buying") AND ("live commerce" OR "live-streaming commerce") AND ("Gen Z" OR "Generation Z" OR "livestream* viewer*"))',
    adjustment: "Thu hẹp khái niệm sang impulse buying và bổ sung nhóm P",
    reason: "Tập trung vào hành vi mua bốc đồng của nhóm khán giả mục tiêu",
    hits: "196",
  },
];

// ============================================================================
// 8. PURE HELPER FUNCTIONS
// ============================================================================

export function searchTermEntries(entries: TermEntry[], rawQuery: string): TermEntry[] {
  const q = removeVietnameseTones(rawQuery.trim().toLowerCase());
  if (!q) return entries;
  return entries.filter((entry) => {
    const haystack = [
      entry.vi,
      entry.en,
      ...(entry.synonyms || []),
      ...entry.terms.map((t) => t.term),
    ]
      .join(" ")
      .toLowerCase();
    return removeVietnameseTones(haystack).includes(q);
  });
}

export function formatGroupBoolean(terms: string[]): string {
  const cleaned = Array.from(new Set(terms.map((t) => t.trim()).filter(Boolean)));
  if (cleaned.length === 0) return "";
  if (cleaned.length === 1) return cleaned[0];
  return cleaned.join(" OR ");
}

export function wrapGroup(terms: string[]): string {
  const inner = formatGroupBoolean(terms);
  if (!inner) return "";
  return `(${inner})`;
}

export function buildDatabaseQuery(
  groups: QueryGroupInput[],
  topology: BooleanTopology,
  db: DatabaseSyntax,
  scope: FieldScope
): string {
  const map: Record<string, string> = {};
  for (const g of groups) {
    if (g.enabled && g.terms.length > 0) {
      map[g.key] = wrapGroup(g.terms);
    }
  }

  const A = map["A"] || "";
  const B = map["B"] || "";
  const C = map["C"] || "";
  const D = map["D"] || "";

  let expr = "";
  switch (topology) {
    case "A_ONLY":
      expr = A;
      break;
    case "A_AND_B":
      expr = [A, B].filter(Boolean).join(" AND ");
      break;
    case "A_OR_B":
      expr = [A, B].filter(Boolean).join(" OR ");
      break;
    case "A_AND_B_AND_C":
      expr = [A, B, C].filter(Boolean).join(" AND ");
      break;
    case "A_OR_B_AND_C":
      if (A && B && C) expr = `(${A} OR ${B}) AND ${C}`;
      else expr = [A, B, C].filter(Boolean).join(" AND ");
      break;
    case "A_OR_BC":
      if (A && B && C) expr = `${A} OR (${B} AND ${C})`;
      else expr = [A, B, C].filter(Boolean).join(" OR ");
      break;
    case "AB_NOT_C":
      if ((A || B) && C) expr = `${[A, B].filter(Boolean).join(" AND ")} NOT ${C}`;
      else expr = [A, B].filter(Boolean).join(" AND ");
      break;
    default:
      expr = [A, B, C].filter(Boolean).join(" AND ");
  }

  if (D && expr) {
    expr = `(${expr}) AND ${D}`;
  } else if (D) {
    expr = D;
  }

  if (!expr) return "";

  if (db === "scopus") {
    const tag = scope === "title" ? "TITLE" : "TITLE-ABS-KEY";
    return `${tag}(${expr})`;
  } else {
    const tag = scope === "title" ? "TI" : "TS";
    return `${tag}=(${expr})`;
  }
}

export function transformTermVariant(
  rawTerm: string,
  mode: "phrase" | "and_words" | "exact" | "wildcard" | "proximity",
  db: DatabaseSyntax
): string {
  const clean = rawTerm.replace(/^["{]+|["}]+$/g, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 0) return rawTerm;

  switch (mode) {
    case "phrase":
      return words.length > 1 ? `"${clean}"` : clean;
    case "exact":
      return db === "scopus" ? `{${clean}}` : `"${clean}"`;
    case "and_words":
      return words.length > 1 ? `(${words.join(" AND ")})` : clean;
    case "wildcard": {
      const last = words[words.length - 1].replace(/[*?$]+$/g, "");
      const stem = last.length > 5 ? last.slice(0, -1) + "*" : last + "*";
      if (words.length === 1) return stem;
      return `"${[...words.slice(0, -1), stem].join(" ")}"`;
    }
    case "proximity": {
      if (words.length < 2) return clean;
      const op = db === "scopus" ? "W/3" : "NEAR/3";
      return `(${words[0]} ${op} ${words[words.length - 1]})`;
    }
    default:
      return rawTerm;
  }
}

export function generateSearchLogCsv(rows: SearchLogEntry[]): string {
  const escape = (val: string) => `"${(val || "").replace(/"/g, '""')}"`;
  const header = ["Version", "Date", "Database", "Query", "Adjustment", "Reason", "Results"];
  const lines = [
    header.map(escape).join(","),
    ...rows.map((r) =>
      [r.version, r.date, r.database.toUpperCase(), r.query, r.adjustment, r.reason, r.hits]
        .map(escape)
        .join(",")
    ),
  ];
  return lines.join("\n");
}
