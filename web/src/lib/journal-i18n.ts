export type JournalLang = "vi" | "en" | "zh";

export interface JournalStrings {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  methodologyBtn: string;
  statScopus: string;
  statDiscontinued: string;
  statHijacked: string;
  statAbdc: string;
  statHdgs: string;
  statOpenAlex: string;
  searchPlaceholder: string;
  searchShortcutHint: string;
  clearSearch: string;
  curatedLabel: string;
  modeVn16: string;
  modeTopQ1: string;
  modeWatchlist: string;
  modeDiscBiz: string;
  modeHdgs2025: string;
  modeSaved: string;
  btnFilters: string;
  btnCompare: string;
  btnMatcher: string;
  btnBatch: string;
  btnExportCsv: string;
  viewTable: string;
  viewDossier: string;
  sidebarTitle: string;
  filterQuartile: string;
  filterQuartileAll: string;
  filterAbdc: string;
  filterAbdcAll: string;
  filterAbdcAny: string;
  filterCouncil: string;
  filterCouncilAll: string;
  filterMinHdgs: string;
  filterMinHdgsAll: string;
  filterStatus: string;
  filterStatusAll: string;
  filterStatusSafe: string;
  filterStatusWarning: string;
  filterStatusDanger: string;
  filterSort: string;
  sortRelevance: string;
  sortSjrDesc: string;
  sortHdgsDesc: string;
  sortTitleAsc: string;
  btnClearFilters: string;
  btnApplyFilters: string;
  quickSuggestions: string;
  activeFiltersLabel: string;
  clearAllChips: string;
  criteriaBannerLabel: string;
  criteriaEditBtn: string;
  criteriaResetBtn: string;
  showingResults: string;
  journalsUnit: string;
  dataUpdatedNote: string;
  dataDiscontinuedNote: string;
  loadMore: string;
  noResultsTitle: string;
  noResultsDesc: string;
  didYouMean: string;
  savedListTitle: string;
  savedAll: string;
  savedEmptyTitle: string;
  savedEmptyDesc: string;
  editNotes: string;
  submittedOn: string;
  decisionOn: string;
  floatingComparePrefix: string;
  floatingCompareSuffix: string;
  floatingCompareOpen: string;
  // Card
  cardSec1: string;
  cardSec2: string;
  cardSec3: string;
  cardSec4: string;
  cardSec5: string;
  cardOpenAlexTitle: string;
  cardOpenAlexBanner: string;
  cardOpenAlexDisclaimer: string;
  cardExternalLabel: string;
  cardInsightsBtn: string;
  cardCopyReport: string;
  cardCopiedReport: string;
  cardPrintBtn: string;
  cardCompare: string;
  cardComparing: string;
  cardSave: string;
  cardSaved: string;
  cardNotes: string;
  cardCriteriaPass: string;
  cardCriteriaFail: string;
  // Table
  tblJournal: string;
  tblIntegrity: string;
  tblScopus: string;
  tblAbdc: string;
  tblHdgs: string;
  tblRetractions: string;
  tblActions: string;
  tblDossier: string;
  tblSafe: string;
  tblWarning: string;
  tblDisc: string;
  tblWosDel: string;
  tblHijacked: string;
  tblUnverified: string;
  // Dossier modal
  dossierTitle: string;
}

const VI: JournalStrings = {
  heroBadge: "Cổng Thẩm định Tạp chí Quốc tế & Cảnh báo Liêm chính",
  heroTitle: "Thẩm định Tạp chí Khoa học theo chuẩn Scopus, WoS, ABDC & HĐGSNN",
  heroSubtitle:
    "Nền tảng tra cứu, đối chiếu và cảnh báo sớm dành cho học giả: kiểm tra phân vị Q1–Q4, chỉ số SJR, ABDC, khung điểm HĐGSNN, danh sách ngừng chỉ mục (Discontinued/Delisted), tạp chí giả mạo (Hijacked), dữ liệu OpenAlex/Crossref và Retraction Watch.",
  methodologyBtn: "Phương pháp & Nguồn dữ liệu",
  statScopus: "Scopus SJR",
  statDiscontinued: "Bị Scopus loại",
  statHijacked: "Hijacked / Giả mạo",
  statAbdc: "Xếp hạng ABDC",
  statHdgs: "Điểm HĐGSNN",
  statOpenAlex: "OpenAlex Mở",
  searchPlaceholder: "Tra cứu theo mã ISSN (0148-2963), tên viết tắt (JABES, JBR, VJCS) hoặc tên tạp chí...",
  searchShortcutHint: "Nhấn / để tìm",
  clearSearch: "Xóa tìm kiếm",
  curatedLabel: "Danh mục:",
  modeVn16: "16 Tạp chí VN (Scopus/WoS)",
  modeTopQ1: "Top Q1 & ABDC A*/A",
  modeWatchlist: "Cảnh báo Liêm chính",
  modeDiscBiz: "Kinh tế bị Scopus loại",
  modeHdgs2025: "HĐGSNN 2025",
  modeSaved: "Đã lưu",
  btnFilters: "Bộ lọc",
  btnCompare: "So sánh",
  btnMatcher: "Gợi ý từ Bản thảo",
  btnBatch: "Kiểm tra hàng loạt",
  btnExportCsv: "Xuất CSV",
  viewTable: "Bảng",
  viewDossier: "Hồ sơ",
  sidebarTitle: "Bộ lọc chuyên sâu",
  filterQuartile: "Scopus Quartile",
  filterQuartileAll: "Tất cả phân vị",
  filterAbdc: "Xếp hạng ABDC (Úc)",
  filterAbdcAll: "Tất cả",
  filterAbdcAny: "Có trong ABDC",
  filterCouncil: "Hội đồng HĐGSNN",
  filterCouncilAll: "Tất cả 27 hội đồng",
  filterMinHdgs: "Điểm HĐGSNN tối thiểu",
  filterMinHdgsAll: "Không giới hạn",
  filterStatus: "Trạng thái Liêm chính",
  filterStatusAll: "Tất cả trạng thái",
  filterStatusSafe: "An toàn (Đang hoạt động)",
  filterStatusWarning: "Cảnh báo (Beall / Retraction)",
  filterStatusDanger: "Bị loại / Giả mạo (Hijacked)",
  filterSort: "Sắp xếp theo",
  sortRelevance: "Độ phù hợp",
  sortSjrDesc: "SJR cao → thấp",
  sortHdgsDesc: "HĐGSNN cao → thấp",
  sortTitleAsc: "Tên tạp chí A → Z",
  btnClearFilters: "Xóa lọc",
  btnApplyFilters: "Áp dụng",
  quickSuggestions: "Gợi ý tra cứu:",
  activeFiltersLabel: "Đang lọc:",
  clearAllChips: "Xóa tất cả",
  criteriaBannerLabel: "Đang áp dụng bộ tiêu chí:",
  criteriaEditBtn: "Chỉnh sửa tiêu chí",
  criteriaResetBtn: "Tắt",
  showingResults: "Hiển thị",
  journalsUnit: "tạp chí",
  dataUpdatedNote: "CSDL cập nhật T9/2026 • Dự phòng OpenAlex mở",
  dataDiscontinuedNote: "Danh mục Scopus Discontinued (T9/2026)",
  loadMore: "Tải thêm kết quả",
  noResultsTitle: "Không tìm thấy tạp chí phù hợp",
  noResultsDesc:
    "Hãy kiểm tra lại mã ISSN (vd: 0148-2963), tên viết tắt tiếng Anh (JABES, JBR) hoặc nới lỏng bộ lọc ở thanh bên trái.",
  didYouMean: "Gợi ý gần đúng:",
  savedListTitle: "Danh sách tạp chí đã lưu trên trình duyệt",
  savedAll: "Tất cả",
  savedEmptyTitle: "Chưa có tạp chí nào được lưu",
  savedEmptyDesc:
    "Bấm nút Lưu hoặc Ghi chú trên bất kỳ tạp chí nào để theo dõi tiến độ nộp bài (lưu cục bộ, không cần đăng nhập).",
  editNotes: "Sửa",
  submittedOn: "Ngày nộp:",
  decisionOn: "Kết quả:",
  floatingComparePrefix: "Đã chọn",
  floatingCompareSuffix: "tạp chí để so sánh",
  floatingCompareOpen: "Mở bảng so sánh",
  cardSec1: "1. Định danh & Cơ quan chủ quản",
  cardSec2: "2. Tiêu chuẩn Việt Nam, NAFOSTED & HĐGSNN",
  cardSec3: "3. Xếp hạng Quốc tế (Scopus / ABDC)",
  cardSec4: "4. Kiểm định Liêm chính & Rủi ro",
  cardSec5: "5. Khuyến nghị nộp bài (Verdict)",
  cardOpenAlexTitle: "Dữ liệu mở (OpenAlex)",
  cardOpenAlexBanner: "CHƯA KIỂM ĐỊNH: chỉ có dữ liệu mở OpenAlex",
  cardOpenAlexDisclaimer:
    "Tạp chí này không có trong CSDL kiểm định cục bộ (Scopus, ABDC, HĐGSNN, danh sách loại/giả mạo/săn mồi). Chưa có phân vị Q1–Q4 hay điểm HĐGSNN và chưa được kiểm tra rủi ro liêm chính. Hãy đối chiếu qua các liên kết kiểm chứng bên dưới trước khi nộp bài.",
  cardExternalLabel: "Kiểm chứng ngoài:",
  cardInsightsBtn: "Phân tích sâu (APC & Phản biện)",
  cardCopyReport: "Sao chép Báo cáo",
  cardCopiedReport: "Đã sao chép!",
  cardPrintBtn: "In / PDF",
  cardCompare: "So sánh",
  cardComparing: "Đang so sánh",
  cardSave: "Lưu",
  cardSaved: "Đã lưu",
  cardNotes: "Ghi chú",
  cardCriteriaPass: "Đạt tiêu chí",
  cardCriteriaFail: "Chưa đạt tiêu chí",
  tblJournal: "Tạp chí / ISSN",
  tblIntegrity: "Liêm chính",
  tblScopus: "Scopus / SJR",
  tblAbdc: "ABDC",
  tblHdgs: "HĐGSNN",
  tblRetractions: "Rút bài",
  tblActions: "Thao tác",
  tblDossier: "Hồ sơ",
  tblSafe: "An toàn",
  tblWarning: "Cảnh báo",
  tblDisc: "Bị loại Scopus",
  tblWosDel: "Bị loại WoS",
  tblHijacked: "Giả mạo",
  tblUnverified: "OpenAlex (chưa kiểm định)",
  dossierTitle: "Hồ sơ thẩm định chi tiết",
};

const EN: JournalStrings = {
  heroBadge: "International Journal Integrity & Verification Portal",
  heroTitle: "Scholarly Journal Verification: Scopus, WoS, ABDC & HDGSNN",
  heroSubtitle:
    "Research-grade journal screening and benchmarking: inspect Scopus Q1-Q4 quartiles, SJR, ABDC ratings, Vietnam HDGSNN scores, discontinued/delisted trackers, hijacked-domain alerts, OpenAlex/Crossref open metrics, and Retraction Watch history.",
  methodologyBtn: "Methodology & Sources",
  statScopus: "Scopus SJR",
  statDiscontinued: "Scopus Discontinued",
  statHijacked: "Hijacked Alerts",
  statAbdc: "ABDC Ranked",
  statHdgs: "HDGSNN Listed",
  statOpenAlex: "OpenAlex Open",
  searchPlaceholder: "Search by ISSN (0148-2963), acronym (JABES, JBR, VJCS) or journal title...",
  searchShortcutHint: "Press / to search",
  clearSearch: "Clear search",
  curatedLabel: "Collections:",
  modeVn16: "16 VN Journals (Scopus/WoS)",
  modeTopQ1: "Top Q1 & ABDC A*/A",
  modeWatchlist: "Integrity Watchlist",
  modeDiscBiz: "Discontinued (Business/Econ)",
  modeHdgs2025: "HDGSNN 2025",
  modeSaved: "Saved",
  btnFilters: "Filters",
  btnCompare: "Compare",
  btnMatcher: "Abstract Matcher",
  btnBatch: "Batch Verify",
  btnExportCsv: "Export CSV",
  viewTable: "Table",
  viewDossier: "Dossier",
  sidebarTitle: "Advanced Filters",
  filterQuartile: "Scopus Quartile",
  filterQuartileAll: "All quartiles",
  filterAbdc: "ABDC Rating (AU)",
  filterAbdcAll: "All ratings",
  filterAbdcAny: "Listed in ABDC",
  filterCouncil: "HDGSNN Council",
  filterCouncilAll: "All 27 councils",
  filterMinHdgs: "Min. HDGSNN Score",
  filterMinHdgsAll: "No minimum",
  filterStatus: "Integrity Status",
  filterStatusAll: "All statuses",
  filterStatusSafe: "Safe (Active)",
  filterStatusWarning: "Warning (Beall / Retraction)",
  filterStatusDanger: "Discontinued / Hijacked",
  filterSort: "Sort by",
  sortRelevance: "Relevance",
  sortSjrDesc: "SJR high -> low",
  sortHdgsDesc: "HDGSNN high -> low",
  sortTitleAsc: "Title A -> Z",
  btnClearFilters: "Reset",
  btnApplyFilters: "Apply",
  quickSuggestions: "Quick queries:",
  activeFiltersLabel: "Active filters:",
  clearAllChips: "Clear all",
  criteriaBannerLabel: "Active criteria:",
  criteriaEditBtn: "Edit criteria",
  criteriaResetBtn: "Disable",
  showingResults: "Showing",
  journalsUnit: "journals",
  dataUpdatedNote: "DB updated Sep 2026 - OpenAlex fallback enabled",
  dataDiscontinuedNote: "Scopus Discontinued List (Sep 2026)",
  loadMore: "Load more results",
  noResultsTitle: "No matching journals found",
  noResultsDesc:
    "Check the ISSN (e.g., 0148-2963), acronym (JABES, JBR), or relax the filters in the left sidebar.",
  didYouMean: "Did you mean:",
  savedListTitle: "Saved journals (stored locally in your browser)",
  savedAll: "All",
  savedEmptyTitle: "No saved journals yet",
  savedEmptyDesc:
    "Click Save or Notes on any journal to track your submission pipeline locally - no account required.",
  editNotes: "Edit",
  submittedOn: "Submitted:",
  decisionOn: "Decision:",
  floatingComparePrefix: "Selected",
  floatingCompareSuffix: "journals to compare",
  floatingCompareOpen: "Open comparison",
  cardSec1: "1. Identification & Publisher",
  cardSec2: "2. Vietnam Standards, NAFOSTED & HDGSNN",
  cardSec3: "3. International Rankings (Scopus / ABDC)",
  cardSec4: "4. Integrity & Risk Screening",
  cardSec5: "5. Submission Verdict",
  cardOpenAlexTitle: "Open Metadata (OpenAlex)",
  cardOpenAlexBanner: "UNVERIFIED: OpenAlex metadata only",
  cardOpenAlexDisclaimer:
    "This journal is not present in our local verification databases (Scopus, ABDC, HDGSNN, discontinued/hijacked/predatory lists). Quartiles, HDGSNN points, and integrity checks are not available. Verify using the external registry links below before submitting.",
  cardExternalLabel: "Verify externally:",
  cardInsightsBtn: "Deep Insights (APC & Review Speed)",
  cardCopyReport: "Copy Report",
  cardCopiedReport: "Copied!",
  cardPrintBtn: "Print / PDF",
  cardCompare: "Compare",
  cardComparing: "Comparing",
  cardSave: "Save",
  cardSaved: "Saved",
  cardNotes: "Notes",
  cardCriteriaPass: "Meets criteria",
  cardCriteriaFail: "Outside criteria",
  tblJournal: "Journal / ISSN",
  tblIntegrity: "Integrity",
  tblScopus: "Scopus / SJR",
  tblAbdc: "ABDC",
  tblHdgs: "HDGSNN",
  tblRetractions: "Retractions",
  tblActions: "Actions",
  tblDossier: "Dossier",
  tblSafe: "Safe",
  tblWarning: "Warning",
  tblDisc: "Discontinued",
  tblWosDel: "WoS Delisted",
  tblHijacked: "Hijacked",
  tblUnverified: "OpenAlex only",
  dossierTitle: "Full Verification Dossier",
};

const ZH: JournalStrings = {
  heroBadge: "国际学术期刊核验与学术诚信预警门户",
  heroTitle: "学术期刊综合核验：Scopus、WoS、ABDC 与 HDGSNN",
  heroSubtitle:
    "面向学者的期刊检索、分级比对与早期预警平台：核查 Scopus Q1–Q4 分区、SJR 指标、ABDC 分级、越南 HDGSNN 评分、剔除名单（Discontinued/Delisted）、劫持期刊（Hijacked）预警、OpenAlex/Crossref 开放数据及 Retraction Watch 撤稿记录。",
  methodologyBtn: "核验方法与数据来源",
  statScopus: "Scopus SJR",
  statDiscontinued: "Scopus 剔除名单",
  statHijacked: "劫持/假冒预警",
  statAbdc: "ABDC 分级",
  statHdgs: "HDGSNN 收录",
  statOpenAlex: "OpenAlex 开放库",
  searchPlaceholder: "按 ISSN（0148-2963）、缩写（JABES、JBR、VJCS）或期刊全称检索...",
  searchShortcutHint: "按 / 快速检索",
  clearSearch: "清空检索",
  curatedLabel: "精选榜单：",
  modeVn16: "16 本越南期刊（Scopus/WoS）",
  modeTopQ1: "顶尖 Q1 与 ABDC A*/A",
  modeWatchlist: "学术诚信预警库",
  modeDiscBiz: "经管类被 Scopus 剔除",
  modeHdgs2025: "HDGSNN 2025",
  modeSaved: "已收藏",
  btnFilters: "筛选",
  btnCompare: "对比",
  btnMatcher: "摘要智能匹配",
  btnBatch: "批量核验",
  btnExportCsv: "导出 CSV",
  viewTable: "表格",
  viewDossier: "档案",
  sidebarTitle: "高级筛选",
  filterQuartile: "Scopus 分区",
  filterQuartileAll: "全部分区",
  filterAbdc: "ABDC 分级（澳大利亚）",
  filterAbdcAll: "全部分级",
  filterAbdcAny: "已入选 ABDC",
  filterCouncil: "HDGSNN 学科委员会",
  filterCouncilAll: "全部 27 个委员会",
  filterMinHdgs: "最低 HDGSNN 分值",
  filterMinHdgsAll: "不限",
  filterStatus: "学术诚信状态",
  filterStatusAll: "全部状态",
  filterStatusSafe: "安全（正常收录）",
  filterStatusWarning: "预警（Beall / 撤稿记录）",
  filterStatusDanger: "已剔除 / 劫持假冒（Hijacked）",
  filterSort: "排序方式",
  sortRelevance: "相关度",
  sortSjrDesc: "SJR 高 → 低",
  sortHdgsDesc: "HDGSNN 高 → 低",
  sortTitleAsc: "刊名 A → Z",
  btnClearFilters: "重置筛选",
  btnApplyFilters: "应用",
  quickSuggestions: "快捷检索：",
  activeFiltersLabel: "当前筛选：",
  clearAllChips: "清空全部",
  criteriaBannerLabel: "当前启用筛选标准：",
  criteriaEditBtn: "编辑标准",
  criteriaResetBtn: "关闭",
  showingResults: "当前显示",
  journalsUnit: "本期刊",
  dataUpdatedNote: "数据库更新至 2026 年 9 月 • 已启用 OpenAlex 开放回退",
  dataDiscontinuedNote: "Scopus Discontinued 名单（2026 年 9 月）",
  loadMore: "加载更多结果",
  noResultsTitle: "未找到匹配的期刊",
  noResultsDesc:
    "请检查 ISSN（如 0148-2963）、英文缩写（JABES、JBR），或放宽左侧筛选条件。",
  didYouMean: "您是否在找：",
  savedListTitle: "浏览器本地收藏期刊列表",
  savedAll: "全部",
  savedEmptyTitle: "尚未收藏任何期刊",
  savedEmptyDesc:
    "点击任意期刊卡片上的“收藏”或“备注”按钮，即可在本地跟踪投稿进度（无需登录）。",
  editNotes: "编辑",
  submittedOn: "投稿日期：",
  decisionOn: "审稿结果：",
  floatingComparePrefix: "已选择",
  floatingCompareSuffix: "本期刊进行对比",
  floatingCompareOpen: "打开对比表",
  cardSec1: "1. 期刊标识与出版机构",
  cardSec2: "2. 越南标准、NAFOSTED 与 HDGSNN",
  cardSec3: "3. 国际期刊分级（Scopus / ABDC）",
  cardSec4: "4. 学术诚信与风险筛查",
  cardSec5: "5. 投稿建议（Verdict）",
  cardOpenAlexTitle: "开放元数据（OpenAlex）",
  cardOpenAlexBanner: "未经核验：仅含 OpenAlex 开放数据",
  cardOpenAlexDisclaimer:
    "该期刊未在本地核验数据库（Scopus、ABDC、HDGSNN、剔除/劫持/掠夺性名单）中收录，暂无 Q1–Q4 分区、HDGSNN 分值及诚信筛查结果。投稿前请通过下方外部权威数据库链接人工核实。",
  cardExternalLabel: "外部权威核验：",
  cardInsightsBtn: "深度分析（APC 与审稿周期）",
  cardCopyReport: "复制核验报告",
  cardCopiedReport: "已复制！",
  cardPrintBtn: "打印 / PDF",
  cardCompare: "加入对比",
  cardComparing: "已加入对比",
  cardSave: "收藏",
  cardSaved: "已收藏",
  cardNotes: "备注",
  cardCriteriaPass: "符合标准",
  cardCriteriaFail: "未达标准",
  tblJournal: "期刊名称 / ISSN",
  tblIntegrity: "诚信状态",
  tblScopus: "Scopus / SJR",
  tblAbdc: "ABDC",
  tblHdgs: "HDGSNN",
  tblRetractions: "撤稿数",
  tblActions: "操作",
  tblDossier: "档案",
  tblSafe: "安全",
  tblWarning: "预警",
  tblDisc: "Scopus 剔除",
  tblWosDel: "WoS 剔除",
  tblHijacked: "劫持假冒",
  tblUnverified: "仅 OpenAlex",
  dossierTitle: "期刊完整核验档案",
};

export function getJournalStrings(lang: JournalLang): JournalStrings {
  if (lang === "zh") return ZH;
  if (lang === "en") return EN;
  return VI;
}
