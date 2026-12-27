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
export const KNOWN_VIETNAM_GLOBAL_NAMES = new Set([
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
