import { z } from "zod";

/**
 * Cấu trúc Biến thể nội hàm / Thuật ngữ con liên quan
 */
export interface CorpusVariant {
  v: string;             // Tên tiếng Anh của biến thể
  vn: string;            // Bản dịch tiếng Việt
  rel?: string;           // Mối quan hệ logic hoặc điều kiện ngưỡng
  src?: string;           // Nguồn trích dẫn (ví dụ: Hair et al. 2018)
  rel_en?: string;        // Mối quan hệ bằng tiếng Anh
  zh?: string;            // Bản dịch tiếng Trung Giản thể
  rel_zh?: string;        // Mối quan hệ bằng tiếng Trung Giản thể
}

/**
 * Cấu trúc Mục từ Chuẩn Từ điển Phương pháp Nghiên cứu Khoa học
 */
export interface MethodologyTerm {
  id: string;                                // Slug URL duy nhất (ví dụ: "construct-validity")
  term: string;                              // Tên thuật ngữ tiếng Anh gốc
  ipa?: string;                              // Phiên âm quốc tế IPA
  part_of_speech?: string;                   // Từ loại: [Danh từ - n.], [Động từ - v.], ...
  vietnamese: string;                        // Bản dịch tiếng Việt chuẩn hóa
  vietnamese_variants?: string[];            // Các dị bản dịch thường gặp tại Việt Nam
  domain_tags: string[];                     // Các nhãn chuyên ngành phân loại
  category?: string;                         // Phân loại lĩnh vực học thuật / chuyên ngành
  core_definition: string;                   // Định nghĩa cốt lõi chuẩn xác
  operational_mechanism?: string;            // Cơ chế vận hành toán học / phương pháp luận
  paradigm_debates?: string;                 // Tranh luận học thuật & so sánh trường phái
  benchmarks?: string;                       // Ngưỡng tham chiếu số liệu thực nghiệm vàng
  pitfalls?: string;                         // Cảnh báo bẫy dùng sai từ và lỗi hội đồng hay bắt bẻ
  academic_example?: string;                 // Ví dụ câu thực tế trích trong bài báo khoa học
  syntactic_patterns?: string;               // Mẫu cú pháp và giới từ bắt buộc đi kèm (control for, regress on)
  apa_reporting_rules?: string;              // Quy chuẩn viết ký hiệu thống kê theo APA 7th
  reporting_tips?: string;                   // Mẹo viết: Luận án tiến sĩ vs. Bài báo Q1
  vietnam_contextual_note?: string;          // Lưu ý thu thập số liệu trong bối cảnh Việt Nam
  seminal_citation?: string;                 // Bài báo gốc khai sinh khái niệm
  apa_intext?: string;                       // Trích dẫn mẫu trong bài viết (In-text)
  apa_reference?: string;                    // Tài liệu tham khảo hoàn chỉnh chuẩn APA 7th
  corpus_variants?: CorpusVariant[];         // Các thuật ngữ con / nhánh đo lường trực thuộc
  related_terms?: string[];                  // Các ID thuật ngữ liên quan
  tier?: string;                             // Phân tầng: "flagship" | "textbook" | "creswell" | "curated" | "encyclopedia" | "awl"
  is_flagship?: boolean;                     // Cờ đánh dấu đạt chuẩn Flagship Q1/Doctoral
  stt?: number;                              // Số thứ tự
  expert_status?: "verified" | "needs_review"; // Trạng thái thẩm định
  expert_notes?: string;                     // Ghi chú hiệu đính của chuyên gia
  expert_checks?: {
    vietnamese?: boolean;
    definition?: boolean;
    benchmark?: boolean;
    pitfalls?: boolean;
    needs_edit?: boolean;
  };
  example?: string;                          // Ví dụ minh họa ngắn (số liệu giả định)
  // Các trường tiếng Anh cho phiên bản Anh - Anh thuần túy (Monolingual English)
  core_definition_en?: string;
  operational_mechanism_en?: string;
  example_en?: string;
  paradigm_debates_en?: string;
  benchmarks_en?: string;
  pitfalls_en?: string;
  domain_tags_en?: string[];
  // Các trường tiếng Trung Giản thể (Simplified Chinese zh-CN)
  term_zh?: string;
  core_definition_zh?: string;
  operational_mechanism_zh?: string;
  example_zh?: string;
  paradigm_debates_zh?: string;
  benchmarks_zh?: string;
  pitfalls_zh?: string;
  domain_tags_zh?: string[];
}

/**
 * Cấu trúc Thuật ngữ Viết tắt Học thuật (Acronyms)
 */
export interface AcademicAcronym {
  full_name: string;                         // Tên tiếng Anh đầy đủ
  vietnamese: string;                        // Tên dịch tiếng Việt
  purpose: string;                           // Mục đích & bản chất trong nghiên cứu
  benchmark?: string;                        // Ngưỡng định lượng tham chiếu
  domain?: string;                           // Lĩnh vực chuyên môn
  expert_status?: "verified" | "needs_review";
  expert_notes?: string;
  // Các trường tiếng Anh cho phiên bản Anh - Anh
  purpose_en?: string;
  benchmark_en?: string;
  domain_en?: string;
  // Các trường tiếng Trung Giản thể (Simplified Chinese zh-CN)
  zh?: string;
  purpose_zh?: string;
  benchmark_zh?: string;
  domain_zh?: string;
}

/**
 * Chỉ mục Tra cứu Rút gọn (Search Entry siêu nhẹ cho MiniSearch)
 */
export interface SearchItem {
  id: string;                                // Khóa chính liên kết
  term: string;                              // Từ khóa tiếng Anh
  vietnamese: string;                        // Từ khóa tiếng Việt
  vietnamese_variants?: string[];            // Dị bản tiếng Việt
  type: "term" | "acronym";                  // Phân loại: Thuật ngữ chính hay từ viết tắt
  domain: string;                            // Chuyên ngành / Lĩnh vực
  snippet: string;                           // Trích đoạn tóm tắt ngắn
  acronym_key?: string;                      // Khóa viết tắt (nếu là acronym)
  snippet_en?: string;
  domain_en?: string;
}

/**
 * Dữ liệu Đề xuất Chỉnh sửa Mục từ (Wiki-Style Revision)
 */
export interface TermRevisionInput {
  termId: string;
  termName: string;
  section: "all" | "vietnamese" | "definition" | "benchmarks" | "pitfalls" | "debates" | "citations";
  languageMode: "vi" | "en";
  authorUid?: string;
  authorName: string;
  authorEmail?: string;
  authorInstitution?: string;
  editSummary: string;               // Lý do chỉnh sửa (bắt buộc)
  supportingSources: string;          // Nguồn trích dẫn / DOI (bắt buộc)
  originalContent: {
    vietnamese?: string;
    vietnameseVariants?: string[];
    coreDefinition?: string;
    benchmarks?: string;
    pitfalls?: string;
    debates?: string;
    seminalCitation?: string;
    apaReference?: string;
  };
  proposedContent: {
    vietnamese?: string;
    vietnameseVariants?: string[];
    coreDefinition?: string;
    benchmarks?: string;
    pitfalls?: string;
    debates?: string;
    seminalCitation?: string;
    apaReference?: string;
  };
  status?: "pending" | "approved" | "rejected";
  createdAt?: string;
  aiEvaluation?: AiReviewEvaluation;
}

/**
 * Cấu trúc Thẩm định Học thuật của Trí tuệ Nhân tạo (Gemini AI Evaluation)
 */
export interface AiReviewCriteria {
  definition_rigor: number;         // 0 - 100: Độ chính xác, rõ ràng và tính khái niệm hóa của định nghĩa
  empirical_benchmarks: number;     // 0 - 100: Độ tin cậy của ngưỡng số liệu thực nghiệm
  pitfalls_validity: number;        // 0 - 100: Tính xác thực của cạm bẫy phương pháp luận
  citation_integrity: number;       // 0 - 100: Độ chính xác của trích dẫn, chống bịa nguồn/DOI
  academic_tone: number;            // 0 - 100: Văn phong học thuật chuẩn mực, không dùng từ ngữ cảm tính/văn nói
}

export interface AiReviewEvaluation {
  verdict: "approve" | "reject" | "needs_revision"; // Quyết định khuyến nghị
  academic_score: number;                            // Điểm tổng quát (0 - 100)
  summary: string;                                   // Tóm tắt lý do thẩm định (2-3 câu súc tích bằng tiếng Việt)
  criteria: AiReviewCriteria;
  red_flags: string[];                               // Danh sách các cảnh báo vi phạm nghiêm trọng (nếu có)
  key_strengths: string[];                           // Các điểm mạnh đáng ghi nhận
  suggested_editorial_notes: string;                 // Gợi ý phản hồi biên tập cho tác giả
  evaluated_at: string;                              // Thời gian thẩm định (ISO)
  model: string;                                     // Tên model thực hiện thẩm định (ví dụ: gemini-2.5-flash)
}

export interface AiReviewRequest {
  type: "revision" | "new_term";
  termName: string;
  payload: TermRevisionInput | NewTermProposalInput;
  adminPasscode?: string;
}

export interface AiReviewResponse {
  success: boolean;
  evaluation?: AiReviewEvaluation;
  error?: string;
}

/**
 * Dữ liệu Đề xuất Tạo Thuật ngữ Mới
 */
export interface NewTermProposalInput {
  term: string;                      // Tên tiếng Anh (bắt buộc)
  ipa?: string;
  partOfSpeech?: string;
  vietnamese: string;                // Tiếng Việt (bắt buộc)
  vietnameseVariants?: string[];
  domainTags: string[];
  coreDefinition: string;            // Bắt buộc
  coreDefinitionEn?: string;
  benchmarks?: string;
  benchmarksEn?: string;
  pitfalls?: string;
  pitfallsEn?: string;
  paradigmDebates?: string;
  paradigmDebatesEn?: string;
  seminalCitation?: string;
  apaReference?: string;
  proposalReason: string;            // Lý do đề xuất (bắt buộc)
  supportingSources: string;         // Nguồn tài liệu uy tín (bắt buộc)
  authorUid?: string;
  authorName: string;
  authorEmail?: string;
  authorInstitution?: string;
  status?: "pending" | "approved" | "rejected";
  createdAt?: string;
  aiEvaluation?: AiReviewEvaluation;
}

/**
 * Phân loại Chủ đề Thảo luận Học thuật (Talk Page Category)
 */
export type DiscussionCategory = 
  | "methodology_debate" 
  | "benchmark_dispute" 
  | "translation_nuance" 
  | "general";

/**
 * Bình luận Phản hồi trong Luồng Thảo luận (Discussion Reply)
 */
export interface DiscussionReply {
  id: string;
  authorUid?: string;
  authorName: string;
  authorInstitution?: string;
  content: string;
  createdAt: string;
}

/**
 * Mục Thảo luận Học thuật (Talk Page Thread)
 */
export interface DiscussionItem {
  id: string;
  termId: string;
  termName: string;
  authorUid?: string;
  authorName: string;
  authorEmail?: string;
  authorInstitution?: string;
  category: DiscussionCategory;
  title: string;
  content: string;
  doiRef?: string;
  upvotes: number;
  upvotedBy?: string[];
  replies: DiscussionReply[];
  createdAt: string;
}

/**
 * Bản ghi Lịch sử Phiên bản Mục từ (Revision History Entry)
 */
export interface TermHistoryEntry {
  id: string;
  version: string;
  termId: string;
  termName?: string;
  authorName: string;
  authorInstitution?: string;
  editSummary: string;
  sectionModified: string;
  supportingSources?: string;
  timestamp: string;
  isInitialVersion?: boolean;
  diffData?: {
    original: string;
    proposed: string;
    sectionName: string;
  };
}

/**
 * Hồ sơ Học giả trên Bảng Vinh Danh (Scholarly Hall of Fame Profile)
 */
export interface ScholarContributor {
  id: string;
  name: string;
  institution: string;
  badge: "senior_fellow" | "contributing_scholar" | "peer_reviewer";
  approvedRevisionsCount: number;
  approvedNewTermsCount: number;
  totalContributions: number;
  recentTermsContributed: string[];
  avatarUrl?: string;
  joinedAt?: string;
}
