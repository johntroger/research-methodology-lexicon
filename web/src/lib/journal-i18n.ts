export type JournalLang = "vi" | "en";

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
  dossierTitle: "Hồ sơ thẩm định chi tiết"
};

const EN: JournalStrings = {
  heroBadge: "International Journal Integrity & Verification Portal",
  heroTitle: "Scholarly Journal Verification: Scopus, WoS, ABDC & HĐGSNN",
  heroSubtitle:
    "Research-grade journal screening and benchmarking: inspect Scopus Q1–Q4 quartiles, SJR, ABDC ratings, Vietnam HĐGSNN scores, discontinued/delisted trackers, hijacked-domain alerts, OpenAlex/Crossref open metrics, and Retraction Watch history.",
  methodologyBtn: "Methodology & Sources",
  statScopus: "Scopus SJR",
  statDiscontinued: "Scopus Discontinued",
  statHijacked: "Hijacked Alerts",
  statAbdc: "ABDC Ranked",
  statHdgs: "HĐGSNN Listed",
  statOpenAlex: "OpenAlex Open",
  searchPlaceholder: "Search by ISSN (0148-2963), acronym (JABES, JBR, VJCS) or journal title...",
  searchShortcutHint: "Press / to search",
  clearSearch: "Clear search",
  curatedLabel: "Collections:",
  modeVn16: "16 VN Journals (Scopus/WoS)",
  modeTopQ1: "Top Q1 & ABDC A*/A",
  modeWatchlist: "Integrity Watchlist",
  modeDiscBiz: "Discontinued (Business/Econ)",
  modeHdgs2025: "HĐGSNN 2025",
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
  filterCouncil: "HĐGSNN Council",
  filterCouncilAll: "All 27 councils",
  filterMinHdgs: "Min. HĐGSNN Score",
  filterMinHdgsAll: "No minimum",
  filterStatus: "Integrity Status",
  filterStatusAll: "All statuses",
  filterStatusSafe: "Safe (Active)",
  filterStatusWarning: "Warning (Beall / Retraction)",
  filterStatusDanger: "Discontinued / Hijacked",
  filterSort: "Sort by",
  sortRelevance: "Relevance",
  sortSjrDesc: "SJR high → low",
  sortHdgsDesc: "HĐGSNN high → low",
  sortTitleAsc: "Title A → Z",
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
  dataUpdatedNote: "DB updated Sep 2026 • OpenAlex fallback enabled",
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
    "Click Save or Notes on any journal to track your submission pipeline locally — no account required.",
  editNotes: "Edit",
  submittedOn: "Submitted:",
  decisionOn: "Decision:",
  floatingComparePrefix: "Selected",
  floatingCompareSuffix: "journals to compare",
  floatingCompareOpen: "Open comparison",
  cardSec1: "1. Identification & Publisher",
  cardSec2: "2. Vietnam Standards, NAFOSTED & HĐGSNN",
  cardSec3: "3. International Rankings (Scopus / ABDC)",
  cardSec4: "4. Integrity & Risk Screening",
  cardSec5: "5. Submission Verdict",
  cardOpenAlexTitle: "Open Metadata (OpenAlex)",
  cardOpenAlexBanner: "UNVERIFIED: OpenAlex metadata only",
  cardOpenAlexDisclaimer:
    "This journal is not present in our local verification databases (Scopus, ABDC, HĐGSNN, discontinued/hijacked/predatory lists). Quartiles, HĐGSNN points, and integrity checks are not available. Verify using the external registry links below before submitting.",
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
  tblHdgs: "HĐGSNN",
  tblRetractions: "Retractions",
  tblActions: "Actions",
  tblDossier: "Dossier",
  tblSafe: "Safe",
  tblWarning: "Warning",
  tblDisc: "Discontinued",
  tblWosDel: "WoS Delisted",
  tblHijacked: "Hijacked",
  tblUnverified: "OpenAlex only",
  dossierTitle: "Full Verification Dossier"
};

export function getJournalStrings(lang: JournalLang): JournalStrings {
  return lang === "en" ? EN : VI;
}
