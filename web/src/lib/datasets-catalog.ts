import { EXTRA_BUSINESS_MARKETING_DATASETS } from "./datasets/extra-business-marketing";
import { EXTRA_ECONOMICS_FINANCE_DATASETS } from "./datasets/extra-economics-finance";
import { EXTRA_VIETNAM_ASIA_DATASETS } from "./datasets/extra-vietnam-asia";
import { EXTRA_SOCIETY_EDUCATION_HEALTH_DATASETS } from "./datasets/extra-society-education-health";
import { EXTRA_GOV_AI_REPOS_DATASETS } from "./datasets/extra-gov-ai-repos";
import awesomePublicCurated from "./datasets/awesome-public-curated.json";

export interface DatasetItem {
  name: string;
  url: string;
  cat_key: string;
  cat: string;
  cat_vi: string;
  desc?: string;
  desc_en?: string;
  desc_zh?: string;
  years?: string;
  access?: string;
  featured?: boolean;
  has_vietnam?: boolean;
}

export interface DatasetCategory {
  key: string;
  name: string;
  name_vi: string;
  count: number;
}

export interface DatasetsPayload {
  ok: boolean;
  source_name: string;
  source_url: string;
  updated_at: string;
  total: number;
  filtered_total: number;
  categories: DatasetCategory[];
  items: DatasetItem[];
  data_origin?: "worker_api" | "github_raw" | "fallback";
}

export type DomainKey =
  | "all"
  | "biz_mkt"
  | "vn_asean"
  | "econ_fin"
  | "edu_soc"
  | "health_env"
  | "gov_repo";

export interface DomainGroupConfig {
  key: DomainKey;
  label_vi: string;
  label_en: string;
  label_zh: string;
  short_vi: string;
  short_en: string;
  short_zh: string;
  categories: string[];
}

export const WORKER_DATASETS_API_URL =
  "https://scopus-wos-zalo-bot.nttu-kts-johntroger.workers.dev/api/datasets";

export const GITHUB_RAW_DATASETS_URL =
  "https://raw.githubusercontent.com/johntroger/scopus-wos-bot/main/research_datasets.json";

export const CAT_VI: Record<string, string> = {
  // Nhóm chủ đề mới bổ sung (Business, Management, Marketing, VN/ASEAN, Repos)
  management_and_esg: "Quản trị, Khởi nghiệp & ESG",
  marketing_and_consumer: "Marketing & Hành vi tiêu dùng",
  tourism_and_hospitality: "Du lịch & Khách sạn",
  vietnam_and_asean: "Việt Nam & ASEAN",
  trade_and_development: "Thương mại & Phát triển toàn cầu",
  agriculture_and_food: "Nông nghiệp & Lương thực",
  academic_repositories: "Kho dữ liệu Bài báo & Khảo sát",
  ai_and_data_science: "AI, NLP & Dữ liệu Mở",

  // 34 chủ đề gốc từ scopus-wos-bot
  finance: "Tài chính",
  personal_finance: "Tài chính cá nhân",
  businesses: "Doanh nghiệp",
  macroeconomics: "Kinh tế vĩ mô",
  inflation_and_cost_of_living: "Lạm phát & Chi phí SH",
  working: "Lao động & Việc làm",
  shopping: "Tiêu dùng & Mua sắm",
  real_estate: "Bất động sản",
  patents: "Sáng chế",
  education: "Giáo dục",
  academia: "Học thuật & ĐH",
  household_surveys: "Khảo sát hộ gia đình",
  us_censuses_and_economic_history: "Tổng điều tra & LS KT",
  time_use: "Sử dụng thời gian",
  family: "Gia đình",
  mobility_and_migration: "Di cư & Dịch chuyển",
  demography: "Nhân khẩu học",
  beliefs_and_values: "Niềm tin & Giá trị",
  social_networks: "Mạng xã hội",
  religion: "Tôn giáo",
  health_public_health_and_epidemiology: "Y tế & Dịch tễ học",
  injury_and_death: "Chấn thương & Tử vong",
  environment_and_energy: "Môi trường & Năng lượng",
  weather: "Thời tiết & Khí hậu",
  maps_and_geography: "Bản đồ & Địa lý",
  crashes_and_traffic: "Tai nạn & Giao thông",
  government: "Chính phủ",
  politics_and_voting: "Chính trị & Bầu cử",
  law: "Pháp luật",
  crime: "Tội phạm",
  states_conflict_and_regimes: "Quốc gia & Xung đột",
  sports: "Thể thao",
  names: "Tên gọi & Nhân danh",
  misc: "Tổng hợp (OWID, Gapminder)",
};

export const CAT_ZH: Record<string, string> = {
  management_and_esg: "管理、创业与 ESG",
  marketing_and_consumer: "营销与消费者行为",
  tourism_and_hospitality: "旅游与酒店管理",
  vietnam_and_asean: "越南与东盟（ASEAN）",
  trade_and_development: "全球贸易与发展",
  agriculture_and_food: "农业与粮食",
  academic_repositories: "学术论文与调查数据库",
  ai_and_data_science: "AI、NLP 与开放数据",
  finance: "金融",
  personal_finance: "个人理财",
  businesses: "企业数据",
  macroeconomics: "宏观经济",
  inflation_and_cost_of_living: "通胀与生活成本",
  working: "劳动与就业",
  shopping: "消费与零售",
  real_estate: "房地产",
  patents: "专利数据",
  education: "教育",
  academia: "学术与高等教育",
  household_surveys: "家庭住户调查",
  us_censuses_and_economic_history: "人口普查与经济史",
  time_use: "时间利用调查",
  family: "家庭",
  mobility_and_migration: "迁移与人口流动",
  demography: "人口统计学",
  beliefs_and_values: "信念与价值观",
  social_networks: "社交网络",
  religion: "宗教",
  health_public_health_and_epidemiology: "公共卫生与流行病学",
  injury_and_death: "伤亡与健康统计",
  environment_and_energy: "环境与能源",
  weather: "气象与气候",
  maps_and_geography: "地图与地理空间",
  crashes_and_traffic: "交通与事故",
  government: "政府公开数据",
  politics_and_voting: "政治与选举",
  law: "法律与司法",
  crime: "犯罪统计",
  states_conflict_and_regimes: "国家、冲突与政体",
  sports: "体育数据",
  names: "姓名与人口名录",
  misc: "综合数据库（OWID、Gapminder）",
};

const VN_CHAR_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

export function getLocalizedDatasetDesc(
  item: DatasetItem,
  lang: "vi" | "en" | "zh",
): string {
  if (lang === "vi") {
    return (
      item.desc ||
      `Nguồn dữ liệu học thuật mở thuộc chủ đề ${item.cat_vi || CAT_VI[item.cat_key] || item.cat}.`
    );
  }
  if (lang === "en") {
    if (item.desc_en) return item.desc_en;
    if (item.desc && !VN_CHAR_RE.test(item.desc)) return item.desc;
    const parts: string[] = [
      `Open research dataset under ${item.cat || item.cat_key}`,
    ];
    if (item.years) parts.push(`covering ${item.years}`);
    if (item.has_vietnam) parts.push("including Vietnam / ASEAN coverage");
    if (item.access) parts.push(`Access: ${item.access}`);
    return `${parts.join(", ")}.`;
  }
  // zh: Simplified Chinese, ZERO Vietnamese
  if (item.desc_zh) return item.desc_zh;
  const catZh = CAT_ZH[item.cat_key] || item.cat;
  const parts: string[] = [`开放学术数据集，所属类别：${catZh}`];
  if (item.years) parts.push(`时间范围：${item.years}`);
  if (item.has_vietnam) parts.push("涵盖越南 / 东盟（ASEAN）数据");
  if (item.access) parts.push(`访问方式：${item.access}`);
  return `${parts.join("；")}。`;
}

export const DOMAIN_GROUPS: DomainGroupConfig[] = [
  {
    key: "all",
    label_vi: "Tất cả lĩnh vực",
    label_en: "All Domains",
    label_zh: "全部领域",
    short_vi: "Tất cả",
    short_en: "All",
    short_zh: "全部",
    categories: [],
  },
  {
    key: "biz_mkt",
    label_vi: "Quản trị – Marketing – Doanh nghiệp",
    label_en: "Business, Management & Marketing",
    label_zh: "管理、营销与企业",
    short_vi: "Quản trị & Marketing",
    short_en: "Business & Mkt",
    short_zh: "管理与营销",
    categories: [
      "management_and_esg",
      "marketing_and_consumer",
      "tourism_and_hospitality",
      "businesses",
      "shopping",
      "patents",
    ],
  },
  {
    key: "vn_asean",
    label_vi: "Việt Nam & ASEAN",
    label_en: "Vietnam & ASEAN",
    label_zh: "越南与东盟",
    short_vi: "Việt Nam & ASEAN",
    short_en: "Vietnam & ASEAN",
    short_zh: "越南与东盟",
    categories: ["vietnam_and_asean"],
  },
  {
    key: "econ_fin",
    label_vi: "Kinh tế – Tài chính – Thương mại",
    label_en: "Economics, Finance & Trade",
    label_zh: "经济、金融与贸易",
    short_vi: "Kinh tế & Tài chính",
    short_en: "Econ & Finance",
    short_zh: "经济与金融",
    categories: [
      "finance",
      "personal_finance",
      "macroeconomics",
      "trade_and_development",
      "agriculture_and_food",
      "working",
      "real_estate",
      "inflation_and_cost_of_living",
    ],
  },
  {
    key: "edu_soc",
    label_vi: "Giáo dục – Xã hội – Nhân khẩu",
    label_en: "Education, Society & Demography",
    label_zh: "教育、社会与人口",
    short_vi: "Giáo dục & Xã hội",
    short_en: "Edu & Society",
    short_zh: "教育与社会",
    categories: [
      "education",
      "academia",
      "household_surveys",
      "us_censuses_and_economic_history",
      "family",
      "demography",
      "mobility_and_migration",
      "time_use",
      "beliefs_and_values",
      "social_networks",
    ],
  },
  {
    key: "health_env",
    label_vi: "Y tế – Môi trường – Khí hậu",
    label_en: "Health, Environment & Climate",
    label_zh: "医疗、环境与气候",
    short_vi: "Y tế & Môi trường",
    short_en: "Health & Env",
    short_zh: "医疗与环境",
    categories: [
      "health_public_health_and_epidemiology",
      "injury_and_death",
      "environment_and_energy",
      "weather",
      "maps_and_geography",
      "crashes_and_traffic",
    ],
  },
  {
    key: "gov_repo",
    label_vi: "Chính phủ – Pháp luật – Kho Học thuật",
    label_en: "Gov, Law & Academic Repos",
    label_zh: "政府、法律与学术库",
    short_vi: "Chính phủ & Kho NCKH",
    short_en: "Gov & Repos",
    short_zh: "政府与学术库",
    categories: [
      "academic_repositories",
      "ai_and_data_science",
      "government",
      "politics_and_voting",
      "law",
      "crime",
      "states_conflict_and_regimes",
      "religion",
      "sports",
      "names",
      "misc",
    ],
  },
];

// 28 nguồn dữ liệu mở chuẩn Q1 tuyển chọn bổ sung (Business, Management, Marketing, Economics, VN/ASEAN, Academic Repos)
export const CURATED_EXTRA_DATASETS: DatasetItem[] = [
  // === 1. BUSINESS, MANAGEMENT & ESG ===
  {
    name: "World Management Survey (WMS)",
    url: "https://worldmanagementsurvey.org/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Dự án Stanford/LSE (Nick Bloom & cộng sự) đo lường chất lượng thực hành quản trị (operations, monitoring, targets, incentives) tại hàng chục nghìn doanh nghiệp, bệnh viện và trường học ở 35+ quốc gia.",
    years: "2004-present",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Bank Enterprise Surveys (WBES)",
    url: "https://www.enterprisesurveys.org/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Dữ liệu vi mô cấp doanh nghiệp tại 155+ quốc gia (có nhiều sóng của Việt Nam như 2015, 2023) về tiếp cận tài chính, đổi mới sáng tạo, tham nhũng, giới tính lãnh đạo và năng suất (Stata/SPSS/CSV).",
    years: "2006-2025",
    access: "Free with registration",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Global Entrepreneurship Monitor (GEM)",
    url: "https://www.gemconsortium.org/data",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Khảo sát toàn cầu hàng đầu về ý định khởi nghiệp (APS) và hệ sinh thái khởi nghiệp quốc gia (NES) tại 120+ nền kinh tế, bao gồm Việt Nam.",
    years: "2001-present",
    access: "Public (3-year lag) / Academic",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "SEC EDGAR Corporate Filings",
    url: "https://www.sec.gov/edgar/searchedgar/companysearch",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Kho báo cáo tài chính (10-K, 10-Q, 8-K, DEF 14A) và thông tin quản trị công ty của toàn bộ doanh nghiệp niêm yết tại Mỹ. Rất mạnh cho nghiên cứu Kế toán, Tài chính doanh nghiệp & Text Analytics.",
    years: "1994-present",
    access: "Public (Open API)",
    featured: true,
  },
  {
    name: "WikiRate Open ESG Data",
    url: "https://wikirate.org/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Nền tảng dữ liệu mở về chỉ số ESG, phát thải carbon, nhân quyền trong chuỗi cung ứng và báo cáo phát triển bền vững (CSR/GRI) của các tập đoàn toàn cầu.",
    years: "2014-present",
    access: "Public (CC BY 4.0 / API)",
    featured: true,
  },

  // === 2. MARKETING, CONSUMER BEHAVIOR & E-COMMERCE ===
  {
    name: "ResearchBox (Wharton / UPenn)",
    url: "https://researchbox.org/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Kho lưu trữ dữ liệu thực nghiệm (experimental data), bảng hỏi và mã phân tích từ các bài báo đăng trên Journal of Consumer Research (JCR), JMR, Marketing Science & Management Science.",
    years: "2019-present",
    access: "Public",
    featured: true,
  },
  {
    name: "Amazon Reviews 2023 (UCSD McAuley Lab)",
    url: "https://amazon-reviews-2023.github.io/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Hơn 570 triệu đánh giá sản phẩm, điểm xếp hạng và siêu dữ liệu thuộc 33 ngành hàng. Bộ dữ liệu kinh điển cho bài báo Q1 về eWOM, Online Reviews, hành vi tiêu dùng & phân tích cảm xúc (NLP).",
    years: "1996-2023",
    access: "Public (Research use)",
    featured: true,
  },
  {
    name: "Yelp Open Dataset",
    url: "https://www.yelp.com/dataset",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Gần 7 triệu đánh giá khách hàng, 150.000+ cơ sở kinh doanh và dữ liệu check-in. Rất phổ biến trong nghiên cứu Marketing dịch vụ, Trải nghiệm khách hàng & Du lịch – Khách sạn.",
    years: "2005-present",
    access: "Free for academic use",
    featured: true,
  },
  {
    name: "Google Merchandise Store (GA4 BigQuery)",
    url: "https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Dữ liệu hành trình người dùng thực tế (clickstream, nguồn lưu lượng, phễu chuyển đổi, giao dịch) từ cửa hàng trực tuyến Google trên BigQuery. Chuẩn cho Digital Marketing Analytics.",
    years: "2020-2021",
    access: "Public (Google Cloud)",
    featured: true,
  },
  {
    name: "UCI Online Retail II Dataset",
    url: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Hơn 1 triệu giao dịch bán lẻ trực tuyến thực tế tại Anh (2009–2011). Bộ chuẩn quốc tế để tính chỉ số RFM, giá trị vòng đời khách hàng (CLV), phân khúc và dự báo rời bỏ (Churn).",
    years: "2009-2011",
    access: "Public (CC BY 4.0)",
    featured: true,
  },
  {
    name: "Olist Brazilian E-Commerce Dataset",
    url: "https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "100.000 đơn hàng thương mại điện tử thực tế kèm dữ liệu thanh toán, thời gian giao hàng, vị trí địa lý và đánh giá hài lòng khách hàng. Rất tốt cho nghiên cứu E-commerce & Logistics.",
    years: "2016-2018",
    access: "Public (CC BY-NC-SA 4.0)",
    featured: true,
  },
  {
    name: "Instacart Market Basket Analysis",
    url: "https://www.kaggle.com/c/instacart-market-basket-analysis/data",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Hơn 3 triệu đơn hàng tạp hóa trực tuyến từ 200.000+ người dùng. Chuẩn cho nghiên cứu hành vi mua lặp lại, phân tích giỏ hàng (Market Basket) và hệ thống gợi ý sản phẩm.",
    years: "2017",
    access: "Free for non-commercial research",
  },

  // === 3. KINH TẾ VĨ MÔ, TÀI CHÍNH & THƯƠNG MẠI TOÀN CẦU ===
  {
    name: "Kenneth French Data Library (Fama-French)",
    url: "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
    cat_key: "finance",
    cat: "Finance",
    cat_vi: "Tài chính",
    desc: "Bộ dữ liệu chuẩn vàng của ngành Tài chính định lượng: các nhân tố Fama-French (3-factor, 5-factor), Momentum, danh mục ngành và thị trường quốc tế cập nhật liên tục.",
    years: "1926-present",
    access: "Public",
    featured: true,
  },
  {
    name: "World Bank Global Findex Database",
    url: "https://www.worldbank.org/en/publication/globalfindex",
    cat_key: "finance",
    cat: "Finance",
    cat_vi: "Tài chính",
    desc: "Dữ liệu khảo sát toàn cầu toàn diện nhất về Tài chính toàn diện (Financial Inclusion), thanh toán số, tiết kiệm, tín dụng và sức chống chịu tài chính tại 140+ nước (có Việt Nam).",
    years: "2011-2025",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "FRED (Federal Reserve Economic Data)",
    url: "https://fred.stlouisfed.org/",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Hơn 800.000 chuỗi thời gian kinh tế, lãi suất, lạm phát, tỷ giá, việc làm và chỉ số tài chính Mỹ & quốc tế do Cục Dự trữ Liên bang St. Louis cung cấp (hỗ trợ API Python/R).",
    years: "1919-present",
    access: "Public (Open API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Bank Open Data (WDI & WGI)",
    url: "https://databank.worldbank.org/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Hệ thống chỉ số Phát triển Thế giới (WDI) và Chỉ số Quản trị Toàn cầu (WGI — tham nhũng, pháp quyền, ổn định chính trị) cho 217 nền kinh tế, bao gồm chuỗi dài của Việt Nam.",
    years: "1960-present",
    access: "Public (CC BY 4.0 / API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "UN Comtrade Database",
    url: "https://comtradeplus.un.org/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Cơ sở dữ liệu thương mại quốc tế chi tiết nhất của Liên Hợp Quốc về xuất nhập khẩu song phương theo mã hàng hóa HS của hầu hết các quốc gia (có dữ liệu Việt Nam).",
    years: "1962-present",
    access: "Public (Free API tier)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Penn World Table (PWT)",
    url: "https://www.rug.nl/ggdc/productivity/pwt/",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Bộ dữ liệu kinh điển so sánh GDP thực theo sức mua tương đương (PPP), năng suất nhân tố tổng hợp (TFP), tích lũy vốn và vốn nhân lực của 183 quốc gia (có Việt Nam).",
    years: "1950-present",
    access: "Public (CC BY 4.0)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Inequality Database (WID.world)",
    url: "https://wid.world/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Cơ sở dữ liệu toàn cầu về bất bình đẳng thu nhập, phân phối tài sản và bất bình đẳng phát thải carbon (do nhóm Thomas Piketty & cộng sự xây dựng).",
    years: "1800-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "IMF Data Portal (WEO & IFS)",
    url: "https://data.imf.org/",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Thống kê Tài chính Quốc tế (IFS), Triển vọng Kinh tế Thế giới (WEO), cán cân thanh toán (BOP), nợ công và dự báo kinh tế vĩ mô toàn cầu của Quỹ Tiền tệ Quốc tế.",
    years: "1948-present",
    access: "Public",
    has_vietnam: true,
  },
  {
    name: "OECD Data Explorer",
    url: "https://data-explorer.oecd.org/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Kho dữ liệu chuẩn hóa của OECD về kinh tế số, thuế, đổi mới sáng tạo, thương mại giá trị gia tăng (TiVA), giáo dục và chính sách công (có dữ liệu đối chiếu với Việt Nam).",
    years: "1960-present",
    access: "Public (Open API)",
    has_vietnam: true,
  },

  // === 4. DỮ LIỆU ĐẶC THÙ VIỆT NAM & ASEAN ===
  {
    name: "UNU-WIDER Viet Nam SME Database",
    url: "https://www.wider.unu.edu/database/viet-nam-sme-database",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Bộ dữ liệu bảng (panel data) khảo sát hơn 2.500 doanh nghiệp nhỏ và vừa (SME) chế biến chế tạo tại 10 tỉnh/thành Việt Nam. Nguồn dữ liệu của hàng trăm bài báo Q1 về doanh nghiệp VN.",
    years: "2005-2015",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "PCI Vietnam (Chỉ số Năng lực Cạnh tranh Cấp tỉnh)",
    url: "https://pcivietnam.vn/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Dữ liệu thường niên của VCCI & USAID đánh giá chất lượng điều hành kinh tế, môi trường kinh doanh, chi phí không chính thức và cải cách thủ tục tại 63 tỉnh/thành Việt Nam.",
    years: "2006-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "PAPI Vietnam (Hiệu quả Quản trị & Hành chính công)",
    url: "https://papi.org.vn/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Khảo sát trải nghiệm người dân quy mô lớn nhất Việt Nam (UNDP) về tham gia ở cấp cơ sở, công khai minh bạch, kiểm soát tham nhũng và cung ứng dịch vụ công cấp tỉnh.",
    years: "2011-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Tổng cục Thống kê Việt Nam (GSO Open Data)",
    url: "https://www.gso.gov.vn/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Cổng dữ liệu chính thức của Tổng cục Thống kê Việt Nam: Niên giám thống kê, GRDP cấp tỉnh, dân số – lao động, chỉ số giá tiêu dùng (CPI), thương mại, đầu tư và bảng tổng hợp VHLSS.",
    years: "1995-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "ASEANstats Data Portal",
    url: "https://data.aseanstats.org/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Cổng thống kê chính thức của khối ASEAN với dữ liệu chuẩn hóa về thương mại nội khối, dòng vốn FDI, tăng trưởng kinh tế, du lịch và mục tiêu phát triển bền vững (SDGs).",
    years: "2000-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },

  // === 5. KHO LƯU TRỮ DỮ LIỆU HỌC THUẬT & KHẢO SÁT (REPLICATION / SEM / LIKERT) ===
  {
    name: "Harvard Dataverse",
    url: "https://dataverse.harvard.edu/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Kho lưu trữ dữ liệu mở lớn nhất của Đại học Harvard với hàng trăm nghìn bộ dữ liệu sao chép (replication datasets) từ các bài báo khoa học xã hội, kinh tế, quản trị và chính sách.",
    years: "Ongoing",
    access: "Public",
    featured: true,
  },
  {
    name: "Mendeley Data (Elsevier)",
    url: "https://data.mendeley.com/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Kho dữ liệu mở của Elsevier chứa rất nhiều bộ dữ liệu khảo sát thang đo Likert (CSV/SPSS) đi kèm bài báo Data in Brief về Marketing, Hành vi người tiêu dùng, Quản trị & Kinh doanh.",
    years: "Ongoing",
    access: "Public (CC BY 4.0)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "openICPSR (University of Michigan)",
    url: "https://www.openicpsr.org/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Kho lưu trữ dữ liệu mở chính thức của Hiệp hội Kinh tế Hoa Kỳ (AEA — tạp chí AER, AEJ) và hàng nghìn nghiên cứu định lượng Khoa học Xã hội & Hành vi.",
    years: "Ongoing",
    access: "Public (Free registration)",
    featured: true,
  },
  {
    name: "Google Dataset Search",
    url: "https://datasetsearch.research.google.com/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Công cụ tìm kiếm chuyên biệt tương tự Google Scholar nhưng dành riêng cho bộ dữ liệu, lập chỉ mục hàng chục triệu dataset từ các trường đại học, chính phủ và kho lưu trữ mở toàn cầu.",
    years: "Ongoing",
    access: "Public",
    featured: true,
  },

  // === ĐỢT 2: MARKETING ĐỊNH LƯỢNG, QUẢNG CÁO SỐ, CHUỖI CUNG ỨNG, ĐỔI MỚI, RỦI RO CHÍNH SÁCH & VN ===
  {
    name: "Kilts Center – Dominick's Finer Foods",
    url: "https://www.chicagobooth.edu/research/kilts/research-data/dominicks",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Bộ dữ liệu máy quét siêu thị (scanner data) huyền thoại của ĐH Chicago Booth ghi nhận giá bán, doanh số, biên lợi nhuận và khuyến mãi hàng tuần. Chuẩn vàng cho nghiên cứu Định giá & Độ co giãn cầu.",
    years: "1989-1997",
    access: "Free for academic research",
    featured: true,
  },
  {
    name: "dunnhumby Source Files (The Complete Journey)",
    url: "https://www.dunnhumby.com/source-files/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Dữ liệu giao dịch cấp hộ gia đình, lịch sử mua lặp lại và phản ứng của người tiêu dùng với các chiến dịch khuyến mãi bán lẻ trong nhiều năm.",
    years: "Multi-year panels",
    access: "Free for education & research",
    featured: true,
  },
  {
    name: "Criteo AI Lab Research Datasets",
    url: "https://ailab.criteo.com/ressources/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Tập dữ liệu quảng cáo số quy mô lớn (Criteo 1TB Click Logs, Uplift Modeling, Attribution) chuyên cho nghiên cứu Marketing định lượng, đấu giá quảng cáo và đo lường hiệu quả chiến dịch.",
    years: "2014-present",
    access: "Public (Research use)",
    featured: true,
  },
  {
    name: "Meta Ad Library",
    url: "https://www.facebook.com/ads/library/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Kho toàn bộ quảng cáo đang chạy và lịch sử trên Facebook & Instagram toàn cầu (có Việt Nam). Cực mạnh cho nghiên cứu Digital Marketing, chiến lược sáng tạo nội dung và truyền thông.",
    years: "2018-present",
    access: "Public (Web & Official API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Inside Airbnb",
    url: "https://insideairbnb.com/get-the-data/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Dữ liệu mở chi tiết về danh sách lưu trú, giá phòng, lịch trống và hàng triệu đánh giá khách hàng trên Airbnb tại hàng trăm thành phố. Nguồn chuẩn Q1 cho Kinh tế chia sẻ & Du lịch – Khách sạn.",
    years: "2015-present",
    access: "Public (CC0 1.0)",
    featured: true,
  },
  {
    name: "Google Trends",
    url: "https://trends.google.com/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Dữ liệu cường độ tìm kiếm thời gian thực theo từ khóa và khu vực (có dữ liệu chi tiết Việt Nam). Phổ biến trong nghiên cứu đo lường mức độ quan tâm thương hiệu, Nowcasting & Tài chính hành vi.",
    years: "2004-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "WIPO Global Innovation Index (GII)",
    url: "https://www.wipo.int/en/web/global-innovation-index",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Xếp hạng và khoảng 80 chỉ số chi tiết của Tổ chức Sở hữu Trí tuệ Thế giới (WIPO) về hệ sinh thái đổi mới sáng tạo, R&D, vốn nhân lực và đầu ra sáng tạo của 130+ quốc gia (có Việt Nam).",
    years: "2007-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Bank Logistics Performance Index (LPI)",
    url: "https://lpi.worldbank.org/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Bộ chỉ số hàng đầu của Ngân hàng Thế giới đánh giá hiệu quả chuỗi cung ứng, hải quan, hạ tầng logistics và độ tin cậy vận tải quốc tế tại 160+ nền kinh tế (có Việt Nam).",
    years: "2007-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Bank B-READY (Business Ready)",
    url: "https://www.worldbank.org/en/businessready",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Hệ thống dữ liệu mới thay thế Doing Business của World Bank, đánh giá khung pháp lý, chất lượng dịch vụ công và hiệu quả vận hành môi trường kinh doanh doanh nghiệp (có Việt Nam).",
    years: "2024-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "USPTO Open Data Portal (PatentsView)",
    url: "https://data.uspto.gov/",
    cat_key: "patents",
    cat: "Patents",
    cat_vi: "Sáng chế",
    desc: "Cổng dữ liệu sáng chế Mỹ (bao gồm PatentsView đã chuẩn hóa thực thể) liên kết nhà sáng chế, doanh nghiệp sở hữu và phân loại công nghệ. Chuẩn vàng cho nghiên cứu Chiến lược, R&D & Đổi mới.",
    years: "1976-present",
    access: "Public (Bulk & API)",
    featured: true,
  },
  {
    name: "ILOSTAT (International Labour Organization)",
    url: "https://ilostat.ilo.org/",
    cat_key: "working",
    cat: "Working",
    cat_vi: "Lao động & Việc làm",
    desc: "Cơ sở dữ liệu toàn cầu chuẩn nhất của Tổ chức Lao động Quốc tế (ILO) về việc làm, thất nghiệp, tiền lương, giờ làm việc, lao động phi chính thức và bình đẳng giới (có Việt Nam).",
    years: "1969-present",
    access: "Public (Bulk CSV & API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Eurofound Working Conditions Survey (EWCS)",
    url: "https://www.eurofound.europa.eu/en/surveys/european-working-conditions-surveys",
    cat_key: "working",
    cat: "Working",
    cat_vi: "Lao động & Việc làm",
    desc: "Khảo sát vi mô quy mô lớn về điều kiện làm việc, cân bằng công việc – cuộc sống, tự chủ nghề nghiệp và sức khỏe tinh thần nhân viên. Nguồn rất mạnh cho Quản trị Nhân lực (HRM) & Hành vi Tổ chức (OB).",
    years: "1991-present",
    access: "Free via UK Data Service",
    featured: true,
  },
  {
    name: "Economic Policy Uncertainty (EPU) Index",
    url: "https://www.policyuncertainty.com/",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Bộ chỉ số nổi tiếng của Baker, Bloom & Davis đo lường mức độ bất ổn chính sách kinh tế toàn cầu (GEPU), thương mại và tiền tệ — biến kinh điển trong hàng nghìn bài báo Q1 Tài chính & Doanh nghiệp.",
    years: "1985-present",
    access: "Public (Excel/CSV)",
    featured: true,
  },
  {
    name: "BIS Statistics (Bank for International Settlements)",
    url: "https://data.bis.org/",
    cat_key: "finance",
    cat: "Finance",
    cat_vi: "Tài chính",
    desc: "Thống kê tài chính và ngân hàng quốc tế từ Ngân hàng Thanh toán Quốc tế (BIS): tín dụng khu vực tư nhân, nợ trái phiếu, thanh khoản toàn cầu, phái sinh và chỉ số giá bất động sản (có Việt Nam).",
    years: "1950-present",
    access: "Public (CSV/API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "UNCTADstat (UN Trade & Development)",
    url: "https://unctadstat.unctad.org/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Kho dữ liệu chuẩn của Liên Hợp Quốc với 150+ chuỗi chỉ số về dòng vốn đầu tư trực tiếp nước ngoài (FDI), thương mại dịch vụ, chuỗi giá trị toàn cầu và vận tải biển (có Việt Nam).",
    years: "1970-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "ADB Key Indicators Database (KIDB)",
    url: "https://kidb.adb.org/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Cơ sở dữ liệu thống kê trọng tâm của Ngân hàng Phát triển Châu Á (ADB) về kinh tế vĩ mô, tài chính, thương mại, kinh tế số và xã hội của các nền kinh tế Châu Á – Thái Bình Dương (có Việt Nam).",
    years: "2000-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Corruption Perceptions Index (Transparency Int.)",
    url: "https://www.transparency.org/en/cpi",
    cat_key: "government",
    cat: "Government",
    cat_vi: "Chính phủ",
    desc: "Chỉ số cảm nhận tham nhũng toàn cầu uy tín nhất của Tổ chức Minh bạch Quốc tế cho 180 quốc gia và vùng lãnh thổ (có Việt Nam) — biến đo lường chất lượng thể chế kinh điển.",
    years: "1995-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Young Lives Vietnam (University of Oxford)",
    url: "https://www.younglives.org.uk/data",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Khảo sát dọc (longitudinal) 7 vòng của ĐH Oxford theo dõi hàng nghìn trẻ em và hộ gia đình Việt Nam về giáo dục, y tế, kỹ năng và kinh tế hộ. Nguồn của rất nhiều bài báo Q1 về Việt Nam.",
    years: "2002-2024",
    access: "Free via UK Data Service",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "OSF (Open Science Framework)",
    url: "https://osf.io/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Nền tảng khoa học mở hàng đầu cho dữ liệu thực nghiệm, bảng hỏi khảo sát, mã phân tích và tiền đăng ký nghiên cứu trong Tâm lý học, Hành vi tiêu dùng, Marketing và Quản trị tổ chức.",
    years: "Ongoing",
    access: "Public",
    featured: true,
  },
  {
    name: "Zenodo (CERN / OpenAIRE)",
    url: "https://zenodo.org/",
    cat_key: "academic_repositories",
    cat: "Academic & Survey Repositories",
    cat_vi: "Kho dữ liệu Bài báo & Khảo sát",
    desc: "Kho lưu trữ dữ liệu mở đa ngành do CERN & Ủy ban Châu Âu vận hành; mọi bộ dữ liệu đều được cấp mã DOI chuẩn để trích dẫn trực tiếp trong bài báo khoa học quốc tế.",
    years: "Ongoing",
    access: "Public (DOI-minted)",
    featured: true,
  },

  // === ĐỢT 3: KINH DOANH QUỐC TẾ, VĂN HÓA, ĐỊA CHÍNH TRỊ, THƯƠNG MẠI (GRAVITY), KHÍ HẬU & VI MÔ VN ===
  {
    name: "GLOBE Project (Cultural Dimensions & Leadership)",
    url: "https://globeproject.com/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Bộ chỉ số chuẩn vàng về 9 chiều văn hóa xã hội, văn hóa tổ chức và phong cách lãnh đạo xuyên quốc gia — được trích dẫn rộng rãi trên JIBS, AMJ, SMJ.",
    years: "2004-present",
    access: "Public",
    featured: true,
  },
  {
    name: "OpenCorporates",
    url: "https://opencorporates.com/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Cơ sở dữ liệu mở lớn nhất thế giới với hơn 220 triệu hồ sơ pháp nhân doanh nghiệp, mạng lưới sở hữu công ty mẹ – con và đăng ký kinh doanh toàn cầu.",
    years: "Ongoing",
    access: "Free for academic / Open API",
    featured: true,
  },
  {
    name: "Kauffman Indicators of Entrepreneurship",
    url: "https://indicators.kauffman.org/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Bộ chỉ số chuẩn của Quỹ Kauffman về tỷ lệ thành lập doanh nghiệp mới, tỷ lệ sống sót sớm, cơ hội khởi nghiệp và tăng trưởng startup theo bang và khu vực.",
    years: "1996-present",
    access: "Public",
    featured: true,
  },
  {
    name: "CDP Open Data Portal (Carbon & Climate)",
    url: "https://data.cdp.net/",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Cổng dữ liệu mở của Carbon Disclosure Project về công bố phát thải khí nhà kính, mục tiêu Net-Zero, rủi ro khí hậu và quản trị nước của doanh nghiệp và đô thị.",
    years: "2011-present",
    access: "Public",
    featured: true,
  },
  {
    name: "Climate Watch (World Resources Institute)",
    url: "https://www.climatewatchdata.org/",
    cat_key: "environment_and_energy",
    cat: "Environment and Energy",
    cat_vi: "Môi trường & Năng lượng",
    desc: "Kho dữ liệu toàn diện về phát thải khí nhà kính lịch sử theo ngành, cam kết NDC, chiến lược dài hạn Net-Zero và chuyển đổi xanh của 190+ quốc gia (có Việt Nam).",
    years: "1850-present",
    access: "Public (CC BY 4.0 / API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Geopolitical Risk (GPR) Index (Caldara & Iacoviello)",
    url: "https://www.matteoiacoviello.com/gpr.htm",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Chỉ số đo lường rủi ro địa chính trị toàn cầu và theo quốc gia dựa trên khai phá văn bản báo chí từ năm 1900 — cặp biến kinh điển cùng EPU Index trong bài báo Q1 Tài chính & Doanh nghiệp.",
    years: "1900-present",
    access: "Public (Excel/CSV)",
    featured: true,
  },
  {
    name: "CEPII BACI & Gravity Database",
    url: "http://www.cepii.fr/cepii/en/bdd_modele/bdd_modele.asp",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Chuẩn vàng cho mô hình lực hấp dẫn thương mại (Gravity Model): dữ liệu xuất nhập khẩu song phương 6-digit HS (BACI) kèm khoảng cách địa lý, ngôn ngữ, hiệp định thương mại (có Việt Nam).",
    years: "1948-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "WTO Stats (World Trade Organization)",
    url: "https://stats.wto.org/",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Cổng dữ liệu chính thức của Tổ chức Thương mại Thế giới về thương mại hàng hóa, thương mại dịch vụ, biểu thuế quan MFN và chỉ số hội nhập toàn cầu (có Việt Nam).",
    years: "1948-present",
    access: "Public (CSV & API)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Maddison Project Database (MPD)",
    url: "https://www.rug.nl/ggdc/historicaldevelopment/maddison/research",
    cat_key: "macroeconomics",
    cat: "Macroeconomics",
    cat_vi: "Kinh tế vĩ mô",
    desc: "Chuỗi dữ liệu lịch sử dài hạn nhất thế giới (ĐH Groningen) về GDP bình quân đầu người, dân số và tăng trưởng kinh tế so sánh xuyên thế kỷ của gần 170 quốc gia (có Việt Nam).",
    years: "1-present",
    access: "Public (CC BY 4.0)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "UN Tourism (UNWTO) Data Dashboard",
    url: "https://www.unwto.org/tourism-data/un-tourism-tourism-dashboard",
    cat_key: "trade_and_development",
    cat: "Global Trade & Development",
    cat_vi: "Thương mại & Phát triển toàn cầu",
    desc: "Thống kê du lịch quốc tế chính thức của Tổ chức Du lịch Liên Hợp Quốc: lượng khách quốc tế, doanh thu du lịch, công suất lưu trú và phục hồi ngành (có Việt Nam).",
    years: "1995-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Stanford SNAP (Large Network Datasets)",
    url: "https://snap.stanford.edu/data/",
    cat_key: "social_networks",
    cat: "Social Networks",
    cat_vi: "Mạng xã hội",
    desc: "Kho đồ thị mạng quy mô lớn của ĐH Stanford: mạng đồng mua sắm Amazon (co-purchasing), đồ thị đánh giá sản phẩm, mạng xã hội và lan truyền thông tin (Word-of-Mouth).",
    years: "Ongoing",
    access: "Public",
    featured: true,
  },
  {
    name: "GroupLens – MovieLens Datasets",
    url: "https://grouplens.org/datasets/movielens/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Hàng chục triệu lượt đánh giá và gắn thẻ của người dùng từ phòng thí nghiệm GroupLens (ĐH Minnesota) — chuẩn vàng nghiên cứu hành vi lựa chọn tiêu dùng & hệ thống gợi ý (RecSys).",
    years: "1995-present",
    access: "Free for non-commercial research",
    featured: true,
  },
  {
    name: "H&M Personalized Fashion Recommendations",
    url: "https://www.kaggle.com/competitions/h-and-m-personalized-fashion-recommendations/data",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Hơn 31 triệu giao dịch bán lẻ thời trang thực tế kèm thuộc tính sản phẩm và khách hàng — cực mạnh cho nghiên cứu Fashion Marketing, phân khúc & hành vi mua sắm đa kênh.",
    years: "2018-2020",
    access: "Free for research (Kaggle)",
    featured: true,
  },
  {
    name: "Crossref Open Metadata & Citation API",
    url: "https://www.crossref.org/services/metadata-delivery/",
    cat_key: "academia",
    cat: "Academia",
    cat_vi: "Học thuật & ĐH",
    desc: "Siêu dữ liệu mở và mạng lưới trích dẫn của hàng trăm triệu bài báo khoa học, sách và kỷ yếu — nguồn nền tảng cho nghiên cứu Trắc lượng Thư mục (Bibliometrics) & Khoa học học.",
    years: "Ongoing",
    access: "Public (Open REST API)",
    featured: true,
  },
  {
    name: "World Bank Microdata Library",
    url: "https://microdata.worldbank.org/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Cổng tra cứu hơn 4.000 bộ dữ liệu vi mô hộ gia đình, doanh nghiệp và điều tra dân số tại các nước đang phát triển (có bộ lọc riêng hàng chục cuộc khảo sát tại Việt Nam).",
    years: "1980-present",
    access: "Free with registration",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Asian Barometer Survey (ABS)",
    url: "https://www.asianbarometer.org/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Khảo sát so sánh quy mô lớn về giá trị xã hội, niềm tin vào thể chế, quản trị công và hành vi công dân tại Đông Á và Đông Nam Á (có nhiều sóng khảo sát tại Việt Nam).",
    years: "2001-present",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "UNICEF MICS (Multiple Indicator Cluster Surveys)",
    url: "https://mics.unicef.org/surveys",
    cat_key: "household_surveys",
    cat: "Household Surveys",
    cat_vi: "Khảo sát hộ gia đình",
    desc: "Chương trình khảo sát hộ gia đình quốc tế của UNICEF (phối hợp Tổng cục Thống kê VN) về giáo dục, y tế, bình đẳng giới, chuyển đổi số và mức sống (có sóng Việt Nam 2020–2021).",
    years: "1995-present",
    access: "Free with registration",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "DHS Program (Demographic & Health Surveys)",
    url: "https://dhsprogram.com/data/",
    cat_key: "household_surveys",
    cat: "Household Surveys",
    cat_vi: "Khảo sát hộ gia đình",
    desc: "Hệ thống khảo sát nhân khẩu học, kinh tế hộ gia đình và y tế cộng đồng chuẩn hóa quốc tế tại hơn 90 quốc gia đang phát triển (có dữ liệu Việt Nam).",
    years: "1984-present",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },

  // === ĐỢT 4: CHUYÊN SÂU VIỆT NAM (BUSINESS, MANAGEMENT, MARKETING, CONSUMER BEHAVIOR & PANEL DATA) ===
  {
    name: "UNU-WIDER Viet Nam Technology & Competitiveness (TCS)",
    url: "https://www.wider.unu.edu/data",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Dữ liệu vi mô cấp doanh nghiệp Việt Nam (ghép nối với Điều tra Doanh nghiệp GSO) chuyên sâu về R&D, đổi mới công nghệ, trách nhiệm xã hội (CSR) và năng lực cạnh tranh (kèm file Stata).",
    years: "2010-2014",
    access: "Public (Stata & Codebook)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "PGI Vietnam (Chỉ số Xanh Cấp tỉnh – VCCI)",
    url: "https://pcivietnam.vn/du-lieu-pgi",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Đo lường chất lượng quản trị môi trường cấp tỉnh tại Việt Nam dưới góc nhìn doanh nghiệp (VCCI & USAID). Rất hot cho nghiên cứu ESG, quản trị xanh, tuân thủ môi trường & FDI bền vững.",
    years: "2022-present",
    access: "Public (Excel download)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "PII Vietnam (Chỉ số Đổi mới Sáng tạo Cấp địa phương)",
    url: "https://pii.vn/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Bộ chỉ số chính thức của Bộ KH&CN (mô phỏng WIPO GII) gồm 52 chỉ số cho 63 tỉnh/thành Việt Nam về thể chế, nhân lực R&D, hệ sinh thái khởi nghiệp và năng lực đổi mới doanh nghiệp.",
    years: "2023-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "World Bank Firm-Level Adoption of Technology (FAT – Vietnam)",
    url: "https://www.worldbank.org/en/programs/firm-level-adoption-of-technology",
    cat_key: "management_and_esg",
    cat: "Management, Entrepreneurship & ESG",
    cat_vi: "Quản trị, Khởi nghiệp & ESG",
    desc: "Khảo sát doanh nghiệp chuyên sâu về mức độ chuyển đổi số, ứng dụng công nghệ 4.0 (ERP, Cloud, E-commerce, AI) và mối liên hệ với năng lực quản trị tại Việt Nam và các nước đang phát triển.",
    years: "2019-present",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "Open Development Vietnam (ODV)",
    url: "https://data.vietnam.opendevelopmentmekong.net/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Kho dữ liệu mở có cấu trúc (CSV, GeoJSON) về kinh tế, đầu tư, hạ tầng, năng lượng, nông nghiệp, môi trường và phát triển vùng tại Việt Nam thuộc mạng lưới Open Development Mekong.",
    years: "Ongoing",
    access: "Public (CC BY-SA 4.0)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "UIT-ViSFD (Vietnamese E-Commerce Feedback Dataset)",
    url: "https://github.com/LuongPhan/UIT-ViSFD",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "11.122 đánh giá khách hàng thực tế trên sàn TMĐT Việt Nam (ĐH CNTT – ĐHQG TP.HCM) gán nhãn chi tiết theo từng khía cạnh (giá, giao hàng, CSKH, chất lượng). Chuẩn cho nghiên cứu eWOM & ABSA.",
    years: "2021",
    access: "Public (GitHub / Research)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "VLSP 2018 ABSA (Nhà hàng & Khách sạn Việt Nam)",
    url: "https://github.com/ds4v/absa-vlsp-2018",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Bộ dữ liệu đánh giá khách hàng tiếng Việt chuẩn hội nghị VLSP cho 2 ngành Nhà hàng và Khách sạn tại Việt Nam (gán nhãn chi tiết dịch vụ, không gian, giá cả, vị trí) — phù hợp Marketing dịch vụ & Hospitality.",
    years: "2018",
    access: "Public (Academic benchmark)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "VECOM EBI (Chỉ số Thương mại Điện tử Việt Nam)",
    url: "https://vecom.vn/",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Báo cáo và bộ chỉ số Thương mại Điện tử Việt Nam (EBI) thường niên của Hiệp hội VECOM cho 63 tỉnh/thành về nguồn nhân lực số, giao dịch B2C, B2B và thanh toán trực tuyến.",
    years: "2012-present",
    access: "Public (Annual reports & tables)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "DataReportal – Digital Vietnam",
    url: "https://datareportal.com/reports/digital-2025-vietnam",
    cat_key: "marketing_and_consumer",
    cat: "Marketing & Consumer Behavior",
    cat_vi: "Marketing & Hành vi tiêu dùng",
    desc: "Tổng hợp số liệu hành vi tiêu dùng số, thói quen mua sắm trực tuyến, thời lượng mạng xã hội (Facebook, TikTok, Zalo) và tiếp cận quảng cáo số tại Việt Nam cập nhật hàng năm.",
    years: "2016-present",
    access: "Public",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "TVSEP (Thailand Vietnam Socio Economic Panel)",
    url: "https://www.tvsep.de/",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Dữ liệu bảng dọc đa sóng nổi tiếng chuẩn Q1 (ĐH Leibniz Hannover) theo dõi hàng nghìn hộ gia đình Việt Nam & Thái Lan về chi tiêu tiêu dùng, khẩu vị rủi ro, tín dụng, hộ kinh doanh và cú sốc kinh tế.",
    years: "2007-present",
    access: "Free for academic research",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "VARHS (Vietnam Access to Resources Household Survey)",
    url: "https://www.wider.unu.edu/project/varhs-viet-nam-access-resources-household-survey",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Dữ liệu bảng hộ gia đình và doanh nghiệp nông thôn Việt Nam (UNU-WIDER, CIEM & ĐH Copenhagen) kèm file Stata & codebook mở 100%, chuyên cho nghiên cứu tín dụng, đất đai, mạng lưới xã hội & sinh kế.",
    years: "2006-2016",
    access: "Public (Stata & Codebook)",
    featured: true,
    has_vietnam: true,
  },
  {
    name: "VHLSS (Khảo sát Mức sống Dân cư Việt Nam)",
    url: "https://microdata.worldbank.org/index.php/catalog/?sk=Vietnam+Household+Living+Standards+Survey",
    cat_key: "vietnam_and_asean",
    cat: "Vietnam & ASEAN Data",
    cat_vi: "Việt Nam & ASEAN",
    desc: "Cuộc điều tra lớn nhất Việt Nam (GSO & World Bank) về cơ cấu chi tiêu tiêu dùng, thu nhập, tiết kiệm, giáo dục, y tế và việc làm hộ gia đình trên toàn quốc.",
    years: "1992-present",
    access: "Public (Summary & WB Microdata)",
    featured: true,
    has_vietnam: true,
  },
  ...EXTRA_BUSINESS_MARKETING_DATASETS,
  ...EXTRA_ECONOMICS_FINANCE_DATASETS,
  ...EXTRA_VIETNAM_ASIA_DATASETS,
  ...EXTRA_SOCIETY_EDUCATION_HEALTH_DATASETS,
  ...EXTRA_GOV_AI_REPOS_DATASETS,
];

export const CAT_ALIASES: Record<string, string[]> = {
  // Aliases mới cho Business, Management, Marketing, VN/ASEAN
  marketing: ["marketing_and_consumer", "shopping"],
  "hanh vi tieu dung": ["marketing_and_consumer", "shopping"],
  "nguoi tieu dung": ["marketing_and_consumer", "shopping"],
  "thuong mai dien tu": ["marketing_and_consumer", "shopping"],
  ecommerce: ["marketing_and_consumer", "shopping"],
  "e commerce": ["marketing_and_consumer", "shopping"],
  "quan tri": ["management_and_esg", "businesses"],
  management: ["management_and_esg"],
  "khoi nghiep": ["management_and_esg"],
  entrepreneurship: ["management_and_esg"],
  esg: ["management_and_esg"],
  csr: ["management_and_esg"],
  "viet nam": ["vietnam_and_asean"],
  vietnam: ["vietnam_and_asean"],
  asean: ["vietnam_and_asean"],
  "thuong mai": ["trade_and_development"],
  "xuat nhap khau": ["trade_and_development"],
  "phat trien": ["trade_and_development"],
  "kho du lieu": ["academic_repositories", "ai_and_data_science"],
  ai: ["ai_and_data_science"],
  nlp: ["ai_and_data_science"],
  "hoc may": ["ai_and_data_science"],
  "machine learning": ["ai_and_data_science"],
  "du lich": ["tourism_and_hospitality"],
  tourism: ["tourism_and_hospitality"],
  hospitality: ["tourism_and_hospitality"],
  "nong nghiep": ["agriculture_and_food"],
  agriculture: ["agriculture_and_food"],
  "luong thuc": ["agriculture_and_food"],
  food: ["agriculture_and_food"],
  replication: ["academic_repositories"],
  likert: ["academic_repositories", "marketing_and_consumer"],
  sem: ["academic_repositories", "marketing_and_consumer"],

  // Aliases gốc
  "tai chinh": ["finance", "personal_finance"],
  "tai chinh ca nhan": ["personal_finance"],
  "kinh te": ["macroeconomics", "businesses", "inflation_and_cost_of_living", "finance", "trade_and_development"],
  "kinh te vi mo": ["macroeconomics"],
  "vi mo": ["macroeconomics"],
  "doanh nghiep": ["businesses", "management_and_esg"],
  "cong ty": ["businesses", "management_and_esg"],
  "kinh doanh": ["businesses", "management_and_esg", "marketing_and_consumer"],
  "lao dong": ["working"],
  "viec lam": ["working"],
  "nhan luc": ["working"],
  "giao duc": ["education", "academia"],
  "hoc thuat": ["academia", "academic_repositories"],
  "dai hoc": ["academia", "education"],
  "y te": ["health_public_health_and_epidemiology"],
  "y hoc": ["health_public_health_and_epidemiology"],
  "suc khoe": ["health_public_health_and_epidemiology"],
  "dich te": ["health_public_health_and_epidemiology"],
  "moi truong": ["environment_and_energy", "weather"],
  "nang luong": ["environment_and_energy"],
  "thoi tiet": ["weather"],
  "khi hau": ["weather", "environment_and_energy"],
  "bat dong san": ["real_estate"],
  "nha dat": ["real_estate"],
  "nha o": ["real_estate"],
  "tieu dung": ["shopping", "marketing_and_consumer"],
  "mua sam": ["shopping", "marketing_and_consumer"],
  "ban le": ["shopping", "marketing_and_consumer"],
  "ho gia dinh": ["household_surveys"],
  "khao sat": ["household_surveys", "academic_repositories"],
  "khao sat ho gia dinh": ["household_surveys"],
  "gia dinh": ["family"],
  "toi pham": ["crime"],
  "phap luat": ["law"],
  luat: ["law"],
  "chinh phu": ["government"],
  "chinh tri": ["politics_and_voting"],
  "bau cu": ["politics_and_voting"],
  "di cu": ["mobility_and_migration"],
  "dan so": ["demography"],
  "nhan khau": ["demography"],
  "nhan khau hoc": ["demography"],
  "sang che": ["patents"],
  "mang xa hoi": ["social_networks"],
  "lam phat": ["inflation_and_cost_of_living"],
  "chi phi": ["inflation_and_cost_of_living"],
  "giao thong": ["crashes_and_traffic"],
  "tai nan": ["crashes_and_traffic", "injury_and_death"],
  "tu vong": ["injury_and_death", "demography"],
  "thoi gian": ["time_use"],
  "ban do": ["maps_and_geography"],
  "dia ly": ["maps_and_geography"],
  "ton giao": ["religion"],
  "van hoa": ["beliefs_and_values"],
  "niem tin": ["beliefs_and_values"],
  "gia tri": ["beliefs_and_values"],
  "xung dot": ["states_conflict_and_regimes"],
  "chien tranh": ["states_conflict_and_regimes"],
  "the thao": ["sports"],
  "tong dieu tra": ["us_censuses_and_economic_history"],
  "lich su": ["us_censuses_and_economic_history"],
  ten: ["names"],
  "tong hop": ["misc"],
  khac: ["misc"],
  finance: ["finance", "personal_finance"],
  "personal finance": ["personal_finance"],
  business: ["businesses", "management_and_esg"],
  businesses: ["businesses", "management_and_esg"],
  macro: ["macroeconomics"],
  macroeconomics: ["macroeconomics"],
  working: ["working"],
  work: ["working"],
  labor: ["working"],
  labour: ["working"],
  education: ["education"],
  academia: ["academia"],
  academic: ["academia", "academic_repositories"],
  health: ["health_public_health_and_epidemiology"],
  epidemiology: ["health_public_health_and_epidemiology"],
  environment: ["environment_and_energy"],
  energy: ["environment_and_energy"],
  weather: ["weather"],
  climate: ["weather", "environment_and_energy"],
  "real estate": ["real_estate"],
  housing: ["real_estate"],
  shopping: ["shopping", "marketing_and_consumer"],
  household: ["household_surveys"],
  surveys: ["household_surveys", "academic_repositories"],
  census: ["us_censuses_and_economic_history"],
  history: ["us_censuses_and_economic_history"],
  family: ["family"],
  crime: ["crime"],
  law: ["law"],
  government: ["government"],
  politics: ["politics_and_voting"],
  voting: ["politics_and_voting"],
  migration: ["mobility_and_migration"],
  mobility: ["mobility_and_migration"],
  demography: ["demography"],
  patent: ["patents"],
  patents: ["patents"],
  social: ["social_networks"],
  "social networks": ["social_networks"],
  inflation: ["inflation_and_cost_of_living"],
  cpi: ["inflation_and_cost_of_living"],
  traffic: ["crashes_and_traffic"],
  crash: ["crashes_and_traffic"],
  crashes: ["crashes_and_traffic"],
  injury: ["injury_and_death"],
  death: ["injury_and_death"],
  time: ["time_use"],
  "time use": ["time_use"],
  map: ["maps_and_geography"],
  maps: ["maps_and_geography"],
  geo: ["maps_and_geography"],
  geography: ["maps_and_geography"],
  religion: ["religion"],
  beliefs: ["beliefs_and_values"],
  values: ["beliefs_and_values"],
  conflict: ["states_conflict_and_regimes"],
  war: ["states_conflict_and_regimes"],
  states: ["states_conflict_and_regimes"],
  sports: ["sports"],
  sport: ["sports"],
  names: ["names"],
  misc: ["misc"],
};

export const VI_TOKENS: Record<string, string[]> = {
  // Token mới cho Business, Management, Marketing, VN
  "hanh vi": ["consumer", "behavior", "shopping", "review", "marketing"],
  "khach hang": ["customer", "consumer", "retail", "review", "rfm", "clv"],
  "danh gia": ["review", "reviews", "ewom", "yelp", "amazon"],
  "ban le": ["retail", "ecommerce", "shopping", "amazon", "olist"],
  "quan tri": ["management", "governance", "corporate", "wms", "pci", "papi"],
  "khoi nghiep": ["entrepreneurship", "gem", "startup"],
  "ben vung": ["esg", "sustainability", "csr", "sdg", "wikirate"],
  "bat binh dang": ["inequality", "wid", "income"],
  "xuat nhap khau": ["trade", "comtrade", "export", "import"],
  "tai chinh toan dien": ["findex", "inclusion", "banking", "payment"],
  "doanh nghiep nho": ["sme", "enterprise", "wbes"],
  "nang luc canh tranh": ["pci", "competitiveness", "governance"],
  "hanh chinh cong": ["papi", "governance", "public"],
  "quang cao": ["ad", "ads", "advertising", "criteo", "meta"],
  "chuoi cung ung": ["logistics", "supply chain", "lpi", "trade"],
  logistics: ["logistics", "lpi", "maritime", "shipping"],
  "doi moi sang tao": ["innovation", "gii", "wipo", "patent", "rd"],
  "bat on chinh sach": ["uncertainty", "epu", "policy"],
  "tham nhung": ["corruption", "cpi", "governance"],
  "du lich": ["airbnb", "tourism", "hospitality", "yelp"],
  "khach san": ["airbnb", "hospitality", "yelp"],
  "nhan su": ["working", "ewcs", "ilo", "hrm", "employee"],
  fdi: ["fdi", "unctad", "investment"],
  "dia chinh tri": ["geopolitical", "gpr", "conflict"],
  "van hoa": ["cultural", "globe", "values", "barometer"],
  "lanh dao": ["leadership", "globe", "management"],
  "thoi trang": ["fashion", "hm", "retail"],
  "trac luong": ["bibliometrics", "crossref", "openalex", "citation"],
  "thu muc": ["bibliometrics", "crossref", "openalex"],
  "thue quan": ["tariff", "wto", "trade", "cepii"],
  "net zero": ["climate", "cdp", "emission", "carbon"],
  "khi nha kinh": ["climate", "cdp", "emission", "carbon"],
  "vi mo ho gia dinh": ["microdata", "mics", "dhs", "household"],
  "chi so xanh": ["pgi", "green", "esg", "vietnam"],
  "chuyen doi so": ["technology", "digital", "fat", "vecom", "ebi"],
  "nha hang": ["restaurant", "vlsp", "yelp", "hospitality"],
  "muc song": ["vhlss", "living standards", "tvsep", "varhs"],
  tmdt: ["ecommerce", "vecom", "uit", "visfd", "amazon", "olist", "taobao", "retailrocket"],
  ewom: ["review", "reviews", "visfd", "vlsp", "amazon", "yelp", "tripadvisor", "goodreads"],
  "dinh gia": ["damodaran", "valuation", "beta", "wacc", "shiller", "pricing"],
  "trai phieu": ["bond", "bonds", "treasury", "debt", "asianbondsonline"],
  "thien tai": ["disaster", "em dat", "flood", "climate"],
  "mat rung": ["forest", "deforestation", "eudr"],
  "hai quan": ["customs", "tariff", "trade", "wits"],
  "nang luong tai tao": ["renewable", "irena", "solar", "wind", "energy"],
  "du lieu lon": ["bigquery", "aws", "common crawl", "gdelt", "kaggle"],
  "tieng viet": ["vietnam", "vietnamese", "uit", "vlsp", "huggingface", "common voice"],

  // Token gốc
  "bien doi khi hau": ["weather", "temperature", "environmental", "precipitation"],
  "khi hau": ["weather", "temperature", "environmental"],
  "tien luong": ["wage", "salary", "earnings", "income", "pay"],
  luong: ["wage", "salary", "earnings", "income", "pay"],
  "thu nhap": ["income", "earnings"],
  thue: ["tax"],
  "ngan hang": ["bank", "central bank", "monetary", "credit"],
  "chinh sach tien te": ["monetary policy", "central bank"],
  "tien te": ["monetary", "bank"],
  "chung khoan": ["equity", "stock", "ownership", "corporate", "fama", "french"],
  "so huu": ["ownership", "voteholders"],
  "sinh vien": ["student", "college", "university"],
  "hoc sinh": ["student", "school", "k 12"],
  "dai hoc": ["college", "university", "phd", "faculty"],
  "giao vien": ["teacher", "faculty", "school"],
  "benh vien": ["hospital", "healthcare", "medical"],
  "y te": ["health", "medical", "mortality"],
  "o nhiem": ["pollution", "air", "environment", "environmental", "hazards"],
  "phat thai": ["emission", "pollution", "energy", "carbon"],
  dien: ["electricity", "energy", "power"],
  "gia nha": ["home price", "housing", "zillow", "property"],
  "bat dong san": ["housing", "home", "property", "zillow"],
  "hon nhan": ["marriage", "divorce", "family"],
  "ly hon": ["divorce", "marriage"],
  "sinh san": ["fertility", "birth"],
  "tu vong": ["mortality", "death"],
  "canh sat": ["police", "crime"],
  "toa an": ["court", "judge", "law"],
  "thuong mai": ["trade", "amazon", "e commerce", "comtrade"],
  "mua sam": ["purchase", "amazon", "e commerce", "retail"],
  "viec lam": ["employment", "job", "occupation", "workforce"],
  "that nghiep": ["unemployment", "employment", "work"],
  "di cu": ["migration", "mobility"],
  "sang che": ["patent"],
  "bau cu": ["voting", "election", "voter", "congress"],
  "nghi vien": ["congress", "legislator"],
  "hanh phuc": ["happiness", "flourishing"],
  "ti le": ["rate"],
};

const STOPWORDS = new Set([
  "ve",
  "cua",
  "cho",
  "voi",
  "va",
  "trong",
  "tu",
  "cac",
  "nhung",
  "nganh",
  "linh",
  "vuc",
  "chu",
  "de",
  "du",
  "lieu",
  "data",
  "dataset",
  "datasets",
  "mien",
  "phi",
  "mo",
  "tim",
]);

// Đánh dấu thêm các bộ toàn cầu trong nguồn gốc cũng có dữ liệu Việt Nam mạnh
const KNOWN_VIETNAM_GLOBAL_NAMES = new Set([
  "world values survey",
  "our world in data",
  "gapminder",
  "un world population prospects",
  "v-dem",
  "ipums international",
  "pisa",
  "global flourishing study",
  "world risk poll & resilience index",
]);

export function normVn(str?: string): string {
  if (!str) return "";
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getDomainForCategory(catKey: string): DomainKey {
  for (const group of DOMAIN_GROUPS) {
    if (group.key !== "all" && group.categories.includes(catKey)) {
      return group.key;
    }
  }
  return "gov_repo";
}

export type AccessFilter = "all" | "direct_public" | "has_api" | "academic_reg";

export type SortMode = "relevance" | "featured" | "vietnam_first" | "az";

export function matchesAccessFilter(item: DatasetItem, accessFilter: AccessFilter): boolean {
  if (accessFilter === "all") return true;
  const acc = (item.access || "").toLowerCase();
  const desc = (item.desc || "").toLowerCase();

  if (accessFilter === "direct_public") {
    if (!acc) return true;
    const isOpen =
      acc.includes("public") ||
      acc.includes("open") ||
      acc.includes("cc0") ||
      acc.includes("cc by") ||
      acc.includes("odbl");
    const needsGate =
      acc.includes("registration") ||
      acc.includes("agreement") ||
      acc.includes("credentialed") ||
      acc.includes("request") ||
      acc.includes("member") ||
      acc.includes("account") ||
      acc.includes("lag");
    return isOpen && !needsGate;
  }

  if (accessFilter === "has_api") {
    const hay = `${acc} ${desc}`;
    return (
      hay.includes("api") ||
      hay.includes("bigquery") ||
      hay.includes(" s3") ||
      hay.includes("aws s3") ||
      hay.includes("bulk") ||
      hay.includes("github") ||
      hay.includes("odata") ||
      hay.includes("sdmx") ||
      hay.includes("sparql")
    );
  }

  if (accessFilter === "academic_reg") {
    return (
      acc.includes("academic") ||
      acc.includes("registration") ||
      acc.includes("research") ||
      acc.includes("education") ||
      acc.includes("uk data") ||
      acc.includes("request") ||
      acc.includes("member") ||
      acc.includes("agreement") ||
      acc.includes("credentialed") ||
      acc.includes("account")
    );
  }

  return true;
}

export function filterAndScoreDatasets(
  items: DatasetItem[],
  options: {
    domain?: DomainKey;
    cat?: string;
    query?: string;
    onlyPublic?: boolean;
    onlyFeatured?: boolean;
    onlyVietnam?: boolean;
    accessFilter?: AccessFilter;
    sortBy?: SortMode;
  }
): DatasetItem[] {
  const {
    domain = "all",
    cat = "all",
    query = "",
    onlyPublic = false,
    onlyFeatured = false,
    onlyVietnam = false,
    accessFilter = "all",
    sortBy = "relevance",
  } = options;

  const domainConfig = DOMAIN_GROUPS.find((d) => d.key === domain);
  const domKeys = domain === "all" ? null : domainConfig?.categories || [];

  const baseFiltered = items.filter((it) => {
    if (domain === "vn_asean") {
      if (it.cat_key !== "vietnam_and_asean" && !it.has_vietnam) return false;
    } else if (domKeys && !domKeys.includes(it.cat_key)) {
      return false;
    }
    if (cat !== "all" && it.cat_key !== cat) return false;
    if (onlyFeatured && !it.featured) return false;
    if (onlyVietnam && !it.has_vietnam && it.cat_key !== "vietnam_and_asean") return false;
    if (accessFilter !== "all" && !matchesAccessFilter(it, accessFilter)) return false;
    if (onlyPublic) {
      const acc = (it.access || "").toLowerCase();
      if (acc && !acc.includes("public") && !acc.includes("open") && !acc.includes("free")) {
        return false;
      }
    }
    return true;
  });

  const qRaw = query.trim();
  const qNorm = normVn(qRaw).replace(/^(?:ve|nganh|chu de|linh vuc)\s+/, "").trim();

  if (!qNorm) {
    const result = [...baseFiltered];
    if (sortBy === "az") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "vietnam_first") {
      result.sort((a, b) => {
        const va = a.has_vietnam || a.cat_key === "vietnam_and_asean" ? 1 : 0;
        const vb = b.has_vietnam || b.cat_key === "vietnam_and_asean" ? 1 : 0;
        if (vb !== va) return vb - va;
        const fa = a.featured ? 1 : 0;
        const fb = b.featured ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return a.name.localeCompare(b.name);
      });
    } else {
      // Mặc định ưu tiên các bộ nổi bật Q1 lên đầu để người dùng dễ khám phá
      result.sort((a, b) => {
        const fa = a.featured ? 1 : 0;
        const fb = b.featured ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return a.name.localeCompare(b.name);
      });
    }
    return result;
  }

  // Khớp trực tiếp theo alias chủ đề khi chưa chọn chủ đề cụ thể
  if (cat === "all" && CAT_ALIASES[qNorm]) {
    const aliasSet = CAT_ALIASES[qNorm];
    const aliasHits = baseFiltered.filter(
      (it) =>
        aliasSet.includes(it.cat_key) ||
        (aliasSet.includes("vietnam_and_asean") && it.has_vietnam)
    );
    if (aliasHits.length > 0) {
      if (sortBy === "az") {
        return aliasHits.sort((a, b) => a.name.localeCompare(b.name));
      }
      if (sortBy === "vietnam_first") {
        return aliasHits.sort((a, b) => {
          const va = a.has_vietnam || a.cat_key === "vietnam_and_asean" ? 1 : 0;
          const vb = b.has_vietnam || b.cat_key === "vietnam_and_asean" ? 1 : 0;
          if (vb !== va) return vb - va;
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.name.localeCompare(b.name);
        });
      }
      return aliasHits.sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.name.localeCompare(b.name)
      );
    }
  }

  // Dịch cụm từ khóa tiếng Việt sang tiếng Anh
  const translatedSet = new Set<string>();
  for (const [vp, enTerms] of Object.entries(VI_TOKENS)) {
    if (qNorm.includes(vp)) {
      enTerms.forEach((en) => translatedSet.add(en));
    }
  }

  const rawWords = qNorm.split(" ").filter((w) => w.length >= 2 && !STOPWORDS.has(w));
  for (const rw of rawWords) {
    if (VI_TOKENS[rw]) {
      VI_TOKENS[rw].forEach((en) => translatedSet.add(en));
    }
  }
  const transKeys = Array.from(translatedSet);

  const scored: { item: DatasetItem; score: number }[] = [];

  for (const it of baseFiltered) {
    const nN = normVn(it.name);
    const cN = normVn(it.cat);
    const cvN = normVn(it.cat_vi || CAT_VI[it.cat_key] || "");
    const dN = normVn(it.desc || "");
    const uL = (it.url || "").toLowerCase();
    const yN = normVn(it.years || "");
    const aN = normVn(it.access || "");

    let score = 0;

    if (nN === qNorm) score += 120;
    else if (nN.startsWith(qNorm)) score += 75;
    else if (qNorm.length >= 2 && nN.includes(qNorm)) score += 60;

    if (qNorm.length >= 2 && (dN.includes(qNorm) || uL.includes(qNorm))) score += 45;
    if (cN.includes(qNorm) || cvN.includes(qNorm)) score += 35;
    if (yN.includes(qNorm) || aN.includes(qNorm)) score += 20;

    for (const rw of rawWords) {
      if (nN.includes(rw)) score += 22;
      if (dN.includes(rw)) score += 14;
      if (cN.includes(rw) || cvN.includes(rw)) score += 16;
      if (uL.includes(rw)) score += 10;
    }

    for (const tk of transKeys) {
      if (nN.includes(tk)) score += 26;
      if (dN.includes(tk)) score += 18;
      if (cN.includes(tk)) score += 14;
    }

    if (score > 0) {
      if (it.featured) score += 8;
      scored.push({ item: it, score });
    }
  }

  if (sortBy === "az") {
    scored.sort((a, b) => a.item.name.localeCompare(b.item.name));
  } else if (sortBy === "vietnam_first") {
    scored.sort((a, b) => {
      const va = a.item.has_vietnam || a.item.cat_key === "vietnam_and_asean" ? 1 : 0;
      const vb = b.item.has_vietnam || b.item.cat_key === "vietnam_and_asean" ? 1 : 0;
      if (vb !== va) return vb - va;
      return b.score - a.score || a.item.name.localeCompare(b.item.name);
    });
  } else {
    scored.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
  }
  return scored.map((s) => s.item);
}

function mergeWithCuratedDatasets(baseItems: DatasetItem[]): {
  items: DatasetItem[];
  categories: DatasetCategory[];
} {
  const seenUrls = new Set<string>();
  const seenNames = new Set<string>();
  const merged: DatasetItem[] = [];

  // 1. Đưa các bộ tuyển chọn Q1 mới vào trước (ưu tiên mô tả song ngữ giàu thông tin)
  for (const extra of CURATED_EXTRA_DATASETS) {
    const normUrl = extra.url.replace(/\/+$/, "").toLowerCase();
    const normName = normVn(extra.name);
    seenUrls.add(normUrl);
    seenNames.add(normName);
    merged.push(extra);
  }

  // 2. Gộp nguồn từ Workers API / GitHub (bỏ qua nếu trùng URL/tên)
  for (const item of baseItems) {
    const normUrl = (item.url || "").replace(/\/+$/, "").toLowerCase();
    const normName = normVn(item.name);
    if (seenUrls.has(normUrl) || seenNames.has(normName)) continue;

    seenUrls.add(normUrl);
    seenNames.add(normName);
    const hasVn =
      item.has_vietnam || KNOWN_VIETNAM_GLOBAL_NAMES.has(item.name.trim().toLowerCase());
    merged.push({
      ...item,
      has_vietnam: hasVn,
    });
  }

  // 3. Gộp thêm ~505 nguồn đã xác minh link sống từ awesomedata/awesome-public-datasets
  for (const item of awesomePublicCurated as DatasetItem[]) {
    const normUrl = (item.url || "").replace(/\/+$/, "").toLowerCase();
    const normName = normVn(item.name);
    if (seenUrls.has(normUrl) || seenNames.has(normName)) continue;

    seenUrls.add(normUrl);
    seenNames.add(normName);
    merged.push(item);
  }

  // 4. Tính lại đầy đủ danh sách categories kèm số lượng
  const catMap = new Map<string, DatasetCategory>();
  for (const it of merged) {
    const existing = catMap.get(it.cat_key);
    if (existing) {
      existing.count += 1;
    } else {
      catMap.set(it.cat_key, {
        key: it.cat_key,
        name: it.cat,
        name_vi: it.cat_vi || CAT_VI[it.cat_key] || it.cat,
        count: 1,
      });
    }
  }

  const categories = Array.from(catMap.values()).sort((a, b) => b.count - a.count);
  return { items: merged, categories };
}

function normalizePayload(
  raw: Partial<DatasetsPayload> & {
    items?: Partial<DatasetItem>[];
    categories?: Partial<DatasetCategory>[];
  },
  origin: "worker_api" | "github_raw"
): DatasetsPayload {
  const rawItems: DatasetItem[] = (raw.items || []).map((it) => {
    const catKey = it.cat_key || "misc";
    return {
      name: it.name || "Untitled Dataset",
      url: it.url || "#",
      cat_key: catKey,
      cat: it.cat || "Misc.",
      cat_vi: it.cat_vi || CAT_VI[catKey] || it.cat || "Khác",
      desc: it.desc,
      years: it.years,
      access: it.access,
    };
  });

  const { items, categories } = mergeWithCuratedDatasets(rawItems);

  return {
    ok: true,
    source_name:
      "Todd Jones Open Datasets + VNResearch Q1 Curated (Business, Marketing & Vietnam/ASEAN)",
    source_url: raw.source_url || "https://github.com/toddrjones/datasets",
    updated_at: raw.updated_at || new Date().toISOString(),
    total: items.length,
    filtered_total: items.length,
    categories,
    items,
    data_origin: origin,
  };
}

export async function fetchDatasetsCatalog(): Promise<DatasetsPayload> {
  // 1. Ưu tiên Workers API (đã kèm sẵn nhãn tiếng Việt name_vi / cat_vi)
  try {
    const res = await fetch(WORKER_DATASETS_API_URL, {
      next: { revalidate: 86400 },
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.items) && json.items.length > 0) {
        return normalizePayload(json, "worker_api");
      }
    }
  } catch (err) {
    console.warn("Worker datasets API unavailable, falling back to GitHub raw JSON:", err);
  }

  // 2. Fallback sang file JSON gốc trên GitHub
  try {
    const res = await fetch(GITHUB_RAW_DATASETS_URL, {
      next: { revalidate: 86400 },
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.items) && json.items.length > 0) {
        return normalizePayload(json, "github_raw");
      }
    }
  } catch (err) {
    console.error("GitHub raw datasets JSON unavailable:", err);
  }

  // 3. Nếu cả 2 nguồn ngoài tạm thời gián đoạn, vẫn phục vụ bộ 28+ nguồn tuyển chọn Q1
  const { items, categories } = mergeWithCuratedDatasets([]);
  return {
    ok: true,
    source_name: "VNResearch Q1 Curated Datasets",
    source_url: "https://github.com/toddrjones/datasets",
    updated_at: new Date().toISOString(),
    total: items.length,
    filtered_total: items.length,
    categories,
    items,
    data_origin: "fallback",
  };
}
