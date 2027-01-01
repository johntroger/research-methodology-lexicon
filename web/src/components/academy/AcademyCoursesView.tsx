"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, type ReadonlyURLSearchParams } from "next/navigation";
import SearchParamsSync from "@/components/SearchParamsSync";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  KeyRound,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  EXTERNAL_OPEN_COURSES,
  LEVEL_LABELS,
  PARADIGM_LABELS,
  pickAcademyTri,
} from "@/lib/academy";
import {
  LMS_ACADEMIC_LEVEL_META,
  LMS_COVER_THEMES,
  LMS_RESEARCH_CATEGORIES,
  computeLmsCatalogFacets,
  enrollInLmsCourse,
  filterAndSortLmsCatalog,
  getLmsCatalogCourses,
  getResearchCategoryMeta,
  loadAllLmsProgress,
  loadLearnerProfile,
  loadLmsEnrollments,
  resolveJoinCode,
  saveLearnerProfile,
  type LmsAcademicLevel,
  type LmsCatalogCourse,
  type LmsCatalogEnrollFilter,
  type LmsCatalogFilterState,
  type LmsCatalogSortOption,
  type LmsEnrollmentRecord,
  type LmsLearnerProfile,
  type LmsProgressRecord,
  type LmsResearchCategoryId,
} from "@/lib/lms";
import LmsClassroomView from "./lms/LmsClassroomView";

const LMS_COURSES_PER_PAGE = 9;

interface AcademyCoursesViewProps {
  initialCourseCode?: string;
  onLmsProgressChanged?: () => void;
}

export default function AcademyCoursesView({
  initialCourseCode,
  onLmsProgressChanged,
}: AcademyCoursesViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const router = useRouter();
  const [searchParams, setSearchParams] = useState<ReadonlyURLSearchParams | null>(null);
  const catalogRef = useRef<HTMLElement | null>(null);

  const [activeJoinCode, setActiveJoinCode] = useState<string>(() => {
    if (!initialCourseCode) return "";
    return (
      resolveJoinCode(initialCourseCode) ||
      initialCourseCode.trim().toUpperCase()
    );
  });

  // Sync with ?course= query param for backward compatibility with legacy links
  useEffect(() => {
    if (initialCourseCode) {
      setActiveJoinCode(
        resolveJoinCode(initialCourseCode) ||
          initialCourseCode.trim().toUpperCase(),
      );
      return;
    }
    const qCourse = searchParams?.get("course");
    if (qCourse) {
      const resolved = resolveJoinCode(qCourse);
      if (resolved) {
        setActiveJoinCode(resolved);
      }
    }
  }, [initialCourseCode, searchParams]);

  // Client storage state
  const [enrollments, setEnrollments] = useState<
    Record<string, LmsEnrollmentRecord>
  >({});
  const [allProgress, setAllProgress] = useState<
    Record<string, Record<string, LmsProgressRecord>>
  >({});
  const [learner, setLearner] = useState<LmsLearnerProfile>(() =>
    loadLearnerProfile(),
  );

  const refreshLocalLmsState = () => {
    setEnrollments(loadLmsEnrollments());
    setAllProgress(loadAllLmsProgress());
    setLearner(loadLearnerProfile());
    onLmsProgressChanged?.();
  };

  useEffect(() => {
    refreshLocalLmsState();
  }, []);

  // Filter & Pagination state
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<LmsResearchCategoryId[]>([]);
  const [level, setLevel] = useState<LmsAcademicLevel | "ALL">("ALL");
  const [enrollFilter, setEnrollFilter] =
    useState<LmsCatalogEnrollFilter>("ALL");
  const [credits, setCredits] = useState<number | null>(null);
  const [sort, setSort] = useState<LmsCatalogSortOption>("RECOMMENDED");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Quick 6-char Join Code box & Toast & Profile Modal
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [toast, setToast] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [profName, setProfName] = useState("");
  const [profCode, setProfCode] = useState("");
  const [profInst, setProfInst] = useState("");

  const showToastMsg = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((c) => (c === msg ? "" : c)), 2800);
  };

  const catalogCourses = useMemo(() => getLmsCatalogCourses(lang), [lang]);

  const enrolledClassIds = useMemo(() => {
    const ids = new Set<string>(Object.keys(enrollments));
    for (const [cid, pmap] of Object.entries(allProgress)) {
      if (Object.keys(pmap).length > 0) ids.add(cid);
    }
    return ids;
  }, [enrollments, allProgress]);

  // Compute per-course completion percentages
  const courseProgressPctMap = useMemo(() => {
    const out: Record<string, { done: number; total: number; pct: number }> =
      {};
    for (const c of catalogCourses) {
      const pmap = allProgress[c.id] || {};
      const done = Object.values(pmap).filter(
        (r) => r.status === "COMPLETED",
      ).length;
      const total = Math.max(1, c.itemsCount);
      const pct = Math.min(100, Math.round((done / total) * 100));
      out[c.id] = { done, total: c.itemsCount, pct };
    }
    return out;
  }, [catalogCourses, allProgress]);

  // Personal Learning Space KPI stats
  const personalStats = useMemo(() => {
    const enrolledList = catalogCourses.filter((c) =>
      enrolledClassIds.has(c.id),
    );
    let completedCourses = 0;
    let totalDoneItems = 0;
    let totalEnrolledItems = 0;
    for (const c of enrolledList) {
      const st = courseProgressPctMap[c.id];
      if (st) {
        totalDoneItems += st.done;
        totalEnrolledItems += st.total;
        if (st.pct >= 80) completedCourses++;
      }
    }
    const overallPct =
      totalEnrolledItems > 0
        ? Math.round((totalDoneItems / totalEnrolledItems) * 100)
        : 0;
    return {
      enrolledCourses: enrolledList,
      inProgressCount: Math.max(0, enrolledList.length - completedCourses),
      completedCourses,
      notStartedCount: Math.max(0, catalogCourses.length - enrolledList.length),
      totalDoneItems,
      overallPct,
    };
  }, [catalogCourses, enrolledClassIds, courseProgressPctMap]);

  const filterState: LmsCatalogFilterState = useMemo(
    () => ({
      search,
      categories,
      level,
      enrollFilter,
      credits,
      sort,
    }),
    [search, categories, level, enrollFilter, credits, sort],
  );

  const filteredCatalog = useMemo(
    () => filterAndSortLmsCatalog(catalogCourses, filterState, enrolledClassIds),
    [catalogCourses, filterState, enrolledClassIds],
  );

  const facets = useMemo(
    () => computeLmsCatalogFacets(catalogCourses, filterState, enrolledClassIds),
    [catalogCourses, filterState, enrolledClassIds],
  );

  useEffect(() => {
    setPage(1);
  }, [search, categories, level, enrollFilter, credits, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCatalog.length / LMS_COURSES_PER_PAGE),
  );
  const safePage = Math.min(page, totalPages);
  const paginatedCourses = useMemo(
    () =>
      filteredCatalog.slice(
        (safePage - 1) * LMS_COURSES_PER_PAGE,
        safePage * LMS_COURSES_PER_PAGE,
      ),
    [filteredCatalog, safePage],
  );

  const toggleCategory = (catId: LmsResearchCategoryId) => {
    setCategories((prev) =>
      prev.includes(catId) ? prev.filter((x) => x !== catId) : [...prev, catId],
    );
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    categories.length > 0 ||
    level !== "ALL" ||
    enrollFilter !== "ALL" ||
    credits !== null;

  const activeFilterCount =
    categories.length +
    (level !== "ALL" ? 1 : 0) +
    (enrollFilter !== "ALL" ? 1 : 0) +
    (credits !== null ? 1 : 0);

  const resetFilters = () => {
    setSearch("");
    setCategories([]);
    setLevel("ALL");
    setEnrollFilter("ALL");
    setCredits(null);
  };

  const handleOpenOrEnrollCourse = (course: LmsCatalogCourse) => {
    enrollInLmsCourse(course.id, course.joinCode);
    refreshLocalLmsState();
    router.push(localizePath(`/hoc-vien/khoa-hoc/${course.joinCode}`));
  };

  const handleQuickJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    const resolved = resolveJoinCode(joinCodeInput);
    if (!resolved) {
      showToastMsg(
        tx({
          vi: `Không tìm thấy mã khóa học "${joinCodeInput.trim().toUpperCase()}". Hãy thử RESM01, STAT01, Q1SEM1, CAUS01...`,
          en: `Course code "${joinCodeInput.trim().toUpperCase()}" not found. Try RESM01, STAT01, Q1SEM1, CAUS01...`,
          zh: `未找到课程代码“${joinCodeInput.trim().toUpperCase()}”，请尝试 RESM01、STAT01、Q1SEM1、CAUS01 等。`,
        }),
      );
      return;
    }
    const found = catalogCourses.find((c) => c.joinCode === resolved);
    if (found) {
      enrollInLmsCourse(found.id, found.joinCode);
      refreshLocalLmsState();
    }
    setJoinCodeInput("");
    router.push(localizePath(`/hoc-vien/khoa-hoc/${resolved}`));
  };

  const handleCopyCourseLink = async (code: string) => {
    const path = localizePath(`/hoc-vien/khoa-hoc/${code}`);
    const url =
      typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    try {
      await navigator.clipboard.writeText(url);
      showToastMsg(
        tx({
          vi: `Đã chép liên kết: ${url}`,
          en: `Copied course link: ${url}`,
          zh: `已复制课程链接：${url}`,
        }),
      );
    } catch {
      showToastMsg(url);
    }
  };

  // If currently inside a course classroom (via /hoc-vien/khoa-hoc/[code] or ?course=...)
  if (activeJoinCode) {
    return (
      <LmsClassroomView
        joinCode={activeJoinCode}
        onBackToCatalog={
          initialCourseCode
            ? undefined
            : () => {
                setActiveJoinCode("");
                router.push(localizePath("/hoc-vien/khoa-hoc"));
              }
        }
        onProgressUpdated={refreshLocalLmsState}
      />
    );
  }

  return (
    <div className="space-y-8">
      <SearchParamsSync onChange={setSearchParams} />
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xl border border-slate-700">
          {toast}
        </div>
      )}

      {/* 1. PERSONAL LEARNING SPACE + QUICK 6-CHAR JOIN CODE BOX (VNEconomics LMS v2.2) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Không gian Học tập Cá nhân (VNEconomics LMS v2.2)",
                    en: "Personal Learning Workspace (VNEconomics LMS v2.2)",
                    zh: "个人开放学习空间 (VNEconomics LMS v2.2)",
                  })}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tx({
                    vi: "Ghi danh miễn phí 1 chạm không cần tạo tài khoản — tự động lưu tiến độ, điểm Quiz, Sổ câu sai & xuất Chứng nhận PDF.",
                    en: "1-click free enrollment with zero login barrier — local progress, Timed Quizzes, Wrong-Answer Notebook & PDF Certificate.",
                    zh: "免注册一键免费修读 —— 自动保存学习进度、计时测验成绩、错题本，达标即发 PDF 结业证书。",
                  })}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setProfName(learner.fullName);
                setProfCode(learner.studentCode);
                setProfInst(learner.institution);
                setProfileOpen(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <User className="w-3.5 h-3.5" />
              <span className="truncate max-w-[160px]">{learner.fullName}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {tx({ vi: "Đang theo học", en: "In Progress", zh: "正在修读" })}
              </div>
              <div className="text-xl font-mono font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {personalStats.inProgressCount}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {tx({
                  vi: "Đạt chuẩn (≥80%)",
                  en: "Completed (≥80%)",
                  zh: "已结业 (≥80%)",
                })}
              </div>
              <div className="text-xl font-mono font-extrabold text-indigo-700 dark:text-indigo-400 mt-0.5">
                {personalStats.completedCourses}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {tx({ vi: "Chưa ghi danh", en: "Open Available", zh: "待探索课程" })}
              </div>
              <div className="text-xl font-mono font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">
                {personalStats.notStartedCount}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {tx({
                  vi: "Tổng tiến độ",
                  en: "Overall Progress",
                  zh: "综合完成率",
                })}
              </div>
              <div className="text-xl font-mono font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">
                {personalStats.overallPct}%
              </div>
            </div>
          </div>
        </div>

        {/* Quick 6-Char Course Code Entry Card */}
        <form
          onSubmit={handleQuickJoinByCode}
          className="xl:col-span-4 rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-slate-900 text-white p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-mono font-extrabold uppercase tracking-wider">
              <KeyRound className="w-3 h-3" />
              <span>
                {tx({
                  vi: "Vào Lớp Nhanh Bằng Mã 6 Ký Tự",
                  en: "Quick Open via 6-Char Code",
                  zh: "凭 6 位课程代码直达课堂",
                })}
              </span>
            </div>
            <h3 className="text-base font-serif font-extrabold">
              {tx({
                vi: "Nhập mã học phần LMS",
                en: "Enter LMS Join Code",
                zh: "输入课程专属代码",
              })}
            </h3>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              {tx({
                vi: "Ví dụ: RESM01 (PPNCKH 4TC), STAT01 (Thống kê), Q1SEM1 (PLS-SEM), CAUS01 (Nhân quả DID/IV)...",
                en: "Examples: RESM01 (Research Methods), STAT01 (Statistics), Q1SEM1 (PLS-SEM), CAUS01 (Causal DID/IV)...",
                zh: "示例：RESM01（研究方法 4 学分）、STAT01（商业统计）、Q1SEM1（问卷 SEM）、CAUS01（因果计量）...",
              })}
            </p>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              maxLength={16}
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value)}
              placeholder="RESM01 / Q1SEM1"
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/95 text-slate-900 font-mono text-xs font-extrabold uppercase placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shrink-0 cursor-pointer transition"
            >
              {tx({ vi: "Vào học →", en: "Open →", zh: "进入 →" })}
            </button>
          </div>
        </form>
      </section>

      {/* Quick Resume Strip for Enrolled Courses */}
      {personalStats.enrolledCourses.length > 0 && (
        <section className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/70 p-4 space-y-2.5">
          <div className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>
              {tx({
                vi: `Khóa học của tôi (${personalStats.enrolledCourses.length}) — Học tiếp 1 chạm:`,
                en: `My Enrolled Courses (${personalStats.enrolledCourses.length}) — Resume in 1 click:`,
                zh: `我的在修课程 (${personalStats.enrolledCourses.length}) —— 一键继续学习：`,
              })}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {personalStats.enrolledCourses.map((c) => {
              const st = courseProgressPctMap[c.id];
              return (
                <Link
                  key={c.id}
                  href={localizePath(`/hoc-vien/khoa-hoc/${c.joinCode}`)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 shadow-2xs transition"
                >
                  <span className="font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                    #{c.joinCode}
                  </span>
                  <span className="truncate max-w-[200px]">{c.title}</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-mono text-[10px] font-extrabold">
                    {st?.pct ?? 0}%
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. OPEN FREE COURSES CATALOG (SEARCH + LEFT FILTER SIDEBAR + 3-COL GRID) */}
      <section ref={catalogRef} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                {tx({
                  vi: "Danh mục Khóa học Mở Miễn phí Chuẩn VNEconomics LMS v2.2",
                  en: "Open Free Courses Catalog (VNEconomics LMS v2.2 Standard)",
                  zh: "公开免费学术课程目录（VNEconomics LMS v2.2 标准）",
                })}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx({
                  vi: "Từ học phần nền tảng Đại học (4 Tín chỉ) đến các chuyên đề Thạc sĩ, Tiến sĩ & Công bố Quốc tế Scopus Q1.",
                  en: "Spanning full 4-credit university foundation courses to specialized Master's, Doctoral, and Scopus Q1 tracks.",
                  zh: "完整覆盖本科核心学分课程至硕士、博士及 Scopus Q1 国际顶刊方法专题课。",
                })}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
            {catalogCourses.length}{" "}
            {tx({ vi: "khóa mở", en: "open courses", zh: "门公开课" })}
          </span>
        </div>

        {/* Full-Width Smart Accent-Insensitive Search Bar */}
        <div
          role="search"
          className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-500 dark:border-emerald-700 shadow-xs p-4 sm:p-5 space-y-2"
        >
          <label
            htmlFor="lms-catalog-search"
            className="text-sm font-extrabold text-slate-900 dark:text-white block"
          >
            {tx({
              vi: "Tìm kiếm khóa học phương pháp nghiên cứu",
              en: "Find a research methodology course",
              zh: "检索科学研究方法课程",
            })}
          </label>
          <div className="relative">
            <Search className="w-5 h-5 text-emerald-600 dark:text-emerald-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="lms-catalog-search"
              type="text"
              autoComplete="off"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tx({
                vi: "Nhập tên môn, mã lớp (RESM01, Q1SEM1, CAUS01) hoặc khái niệm (PLS-SEM, DID, PRISMA, SPSS)...",
                en: "Search by title, join code (RESM01, Q1SEM1, CAUS01), or method (PLS-SEM, DID, PRISMA, SPSS)...",
                zh: "输入课程名称、课程代码（RESM01、Q1SEM1、CAUS01）或方法关键词（PLS-SEM、DID、PRISMA）...",
              })}
              className="w-full h-12 pl-12 pr-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-semibold text-slate-900 dark:text-white placeholder:font-normal placeholder:text-slate-400 outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label={tx({
                  vi: "Xóa từ khóa",
                  en: "Clear search",
                  zh: "清除搜索词",
                })}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {search.trim() !== ""
              ? tx({
                  vi: `Tìm thấy ${filteredCatalog.length} khóa học phù hợp.`,
                  en: `Matching courses: ${filteredCatalog.length}`,
                  zh: `找到 ${filteredCatalog.length} 门匹配课程。`,
                })
              : tx({
                  vi: 'Hỗ trợ tìm không dấu — ví dụ: "thong ke kinh doanh", "nhan qua", "077317" hoặc "RESM01".',
                  en: 'Try searching "econometrics", "PLS-SEM", "PRISMA", "077317", or "RESM01".',
                  zh: '支持按方法术语或代码精准查找，如 “PLS-SEM”、“DID”、“077317” 或 “RESM01”。',
                })}
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="w-full lg:hidden flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 shadow-2xs text-xs font-extrabold text-slate-900 dark:text-white cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span>
              {tx({
                vi: "Bộ lọc khóa học mở",
                en: "Open Course Filters",
                zh: "公开课多维筛选",
              })}
            </span>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px]">
                {activeFilterCount}
              </span>
            )}
          </span>
          <span className="text-emerald-700 dark:text-emerald-400">
            {mobileFiltersOpen
              ? tx({ vi: "Thu gọn", en: "Hide", zh: "收起" })
              : tx({ vi: "Mở bộ lọc", en: "Show filters", zh: "展开筛选" })}
          </span>
        </button>

        {/* Main 2-Column Filter Sidebar + Course Cards Grid */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/* LEFT FILTER SIDEBAR */}
          <aside
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } lg:block w-full lg:w-[276px] xl:w-[292px] shrink-0 lg:sticky lg:top-20 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-slate-800 shadow-xs p-4 space-y-4`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Bộ lọc khóa mở",
                    en: "Course Filters",
                    zh: "课程筛选栏",
                  })}
                </h3>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}</span>
                </button>
              )}
            </div>

            {/* Domain Multi-Select */}
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {tx({
                    vi: "Chuyên ngành Phương pháp",
                    en: "Methodological Track",
                    zh: "方法学专题领域",
                  })}
                </span>
                <span className="text-[10px] text-slate-400">
                  {tx({ vi: "Chọn nhiều", en: "Multi-select", zh: "可多选" })}
                </span>
              </div>
              <div className="space-y-1">
                {LMS_RESEARCH_CATEGORIES.map((cat) => {
                  const active = categories.includes(cat.id);
                  const cnt = facets.categories[cat.id];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      disabled={cnt === 0 && !active}
                      className={`w-full px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        active
                          ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                          : "bg-slate-50/80 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300 enabled:hover:bg-slate-100 dark:enabled:hover:bg-slate-800"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0 text-left">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${cat.dotClass}`}
                        />
                        <span className="truncate">{tx(cat.shortLabel)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono shrink-0">
                        {cnt}
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Academic Level Single-Select */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {tx({
                  vi: "Cấp độ Học thuật",
                  en: "Academic Level",
                  zh: "适用学术阶段",
                })}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setLevel("ALL")}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    level === "ALL"
                      ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                      : "bg-slate-50 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {tx({ vi: "Tất cả", en: "All", zh: "全部" })}
                </button>
                {(
                  ["undergrad", "masters", "phd", "q1-scholar"] as const
                ).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      level === lvl
                        ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                        : "bg-slate-50 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>{tx(LMS_ACADEMIC_LEVEL_META[lvl].shortLabel)}</span>
                    <span className="text-[11px] font-mono opacity-75">
                      {facets.levels[lvl]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Enrollment Filter */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {tx({
                  vi: "Trạng thái Ghi danh",
                  en: "Enrollment",
                  zh: "报名状态",
                })}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["ALL", tx({ vi: "Tất cả", en: "All", zh: "全部" }), null],
                    [
                      "ENROLLED",
                      tx({
                        vi: "Đã ghi danh",
                        en: "Enrolled",
                        zh: "已报名",
                      }),
                      facets.enroll.ENROLLED,
                    ],
                    [
                      "NOT_ENROLLED",
                      tx({
                        vi: "Chưa ghi danh",
                        en: "Not enrolled",
                        zh: "未报名",
                      }),
                      facets.enroll.NOT_ENROLLED,
                    ],
                  ] as const
                ).map(([val, label, cnt]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setEnrollFilter(val)}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      enrollFilter === val
                        ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                        : "bg-slate-50 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>{label}</span>
                    {cnt !== null && (
                      <span className="text-[11px] font-mono opacity-75">
                        {cnt}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Credits Filter */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {tx({ vi: "Quy mô Tín chỉ", en: "Credits", zh: "课程学分" })}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCredits(null)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    credits === null
                      ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                      : "bg-slate-50 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {tx({ vi: "Tất cả", en: "All", zh: "全部" })}
                </button>
                {facets.credits.map(({ credits: cr, count }) => (
                  <button
                    key={cr}
                    type="button"
                    onClick={() => setCredits(cr)}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                      credits === cr
                        ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                        : "bg-slate-50 dark:bg-slate-950/50 border-transparent text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>
                      {tx({
                        vi: `${cr} tín chỉ`,
                        en: `${cr} credits`,
                        zh: `${cr} 学分`,
                      })}
                    </span>
                    <span className="text-[11px] font-mono opacity-75">
                      {count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT CATALOG GRID + SORT + PAGINATION */}
          <div className="w-full flex-1 min-w-0 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: `Hiển thị ${filteredCatalog.length} khóa học mở`,
                  en: `Showing ${filteredCatalog.length} open courses`,
                  zh: `共 ${filteredCatalog.length} 门符合条件的公开课`,
                })}
              </p>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="lms-catalog-sort"
                  className="text-xs font-bold text-slate-500 hidden sm:block"
                >
                  {tx({ vi: "Sắp xếp:", en: "Sort by:", zh: "排序：" })}
                </label>
                <select
                  id="lms-catalog-sort"
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value as LmsCatalogSortOption)
                  }
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 outline-none focus:border-emerald-500"
                >
                  <option value="RECOMMENDED">
                    {tx({
                      vi: "Lộ trình đề xuất (ĐH -> Q1)",
                      en: "Recommended Progression",
                      zh: "学术进阶推荐顺序",
                    })}
                  </option>
                  <option value="ITEMS">
                    {tx({
                      vi: "Nhiều học liệu nhất",
                      en: "Most Activities",
                      zh: "活动数量最多",
                    })}
                  </option>
                  <option value="CREDITS">
                    {tx({
                      vi: "Số tín chỉ (Cao -> Thấp)",
                      en: "Credits (High to Low)",
                      zh: "学分由高到低",
                    })}
                  </option>
                  <option value="NAME">
                    {tx({
                      vi: "Tên khóa học (A–Z)",
                      en: "Course Title (A–Z)",
                      zh: "课程名称 (A–Z)",
                    })}
                  </option>
                  <option value="COURSE_CODE">
                    {tx({
                      vi: "Mã lớp 6 ký tự (A–Z)",
                      en: "Join Code (A–Z)",
                      zh: "课程代码 (A–Z)",
                    })}
                  </option>
                </select>
              </div>
            </div>

            {filteredCatalog.length === 0 ? (
              <div className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-emerald-300 dark:border-slate-700 text-center space-y-2.5">
                <Sparkles className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {tx({
                    vi: "Không tìm thấy khóa học mở phù hợp với bộ lọc hiện tại",
                    en: "No open courses match your current filters",
                    zh: "未找到符合当前筛选条件的公开课程",
                  })}
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: "Xóa bộ lọc",
                      en: "Clear all filters",
                      zh: "重置全部筛选",
                    })}
                  </span>
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {paginatedCourses.map((course) => {
                    const theme =
                      LMS_COVER_THEMES[course.coverTheme] ||
                      LMS_COVER_THEMES["ocean-indigo"];
                    const alreadyEnrolled = enrolledClassIds.has(course.id);
                    const catMeta = getResearchCategoryMeta(course.categoryId);
                    const lvlMeta = course.academicLevel
                      ? LMS_ACADEMIC_LEVEL_META[course.academicLevel]
                      : null;
                    const prog = courseProgressPctMap[course.id];

                    return (
                      <article
                        key={course.id}
                        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-700 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                      >
                        {/* Cover Gradient Header */}
                        <div
                          className={`p-4 bg-gradient-to-r ${theme.gradient} text-white space-y-2`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                            <div className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold tracking-wide shadow-2xs">
                                {tx({
                                  vi: "MIỄN PHÍ",
                                  en: "FREE",
                                  zh: "免费",
                                })}
                              </span>
                              {course.semester && (
                                <span className="px-2 py-0.5 rounded bg-white/20 font-semibold truncate max-w-[165px]">
                                  {course.semester}
                                </span>
                              )}
                            </div>
                            <span className="font-mono font-bold bg-black/25 px-2 py-0.5 rounded">
                              #{course.joinCode}
                            </span>
                          </div>
                          <Link
                            href={localizePath(
                              `/hoc-vien/khoa-hoc/${course.joinCode}`,
                            )}
                            className="block text-base font-serif font-extrabold leading-snug line-clamp-2 hover:underline"
                          >
                            {course.title}
                          </Link>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold ${catMeta.badgeClass}`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${catMeta.dotClass}`}
                                />
                                <span>{tx(catMeta.shortLabel)}</span>
                              </span>
                              {lvlMeta && (
                                <span
                                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${lvlMeta.badgeClass}`}
                                >
                                  {tx(lvlMeta.shortLabel)}
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                              {course.description}
                            </p>

                            {course.syllabus?.instructorName && (
                              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                                <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span className="truncate">
                                  {course.syllabus.instructorName}
                                </span>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                              <span>
                                {course.modulesCount}{" "}
                                {tx({
                                  vi: "Chủ đề",
                                  en: "Topics",
                                  zh: "主题",
                                })}
                              </span>
                              <span>•</span>
                              <span>
                                {course.itemsCount}{" "}
                                {tx({
                                  vi: "Hoạt động",
                                  en: "Activities",
                                  zh: "项活动",
                                })}
                              </span>
                              {course.quizzesCount > 0 && (
                                <>
                                  <span>•</span>
                                  <span>
                                    {course.quizzesCount} Quiz
                                  </span>
                                </>
                              )}
                            </div>

                            {/* Dictionary Concept Pills Preview */}
                            {course.dictionarySlugs &&
                              course.dictionarySlugs.length > 0 && (
                                <div className="flex flex-wrap gap-1 pt-0.5">
                                  {course.dictionarySlugs
                                    .slice(0, 2)
                                    .map((slug) => (
                                      <GlossaryLink
                                        key={slug}
                                        slug={slug}
                                        compact
                                      />
                                    ))}
                                </div>
                              )}

                            {/* Live Progress Bar if Enrolled */}
                            {alreadyEnrolled && prog && (
                              <div className="space-y-1 pt-1">
                                <div className="flex items-center justify-between text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                                  <span>
                                    {prog.done}/{prog.total}{" "}
                                    {tx({
                                      vi: "hoàn thành",
                                      en: "completed",
                                      zh: "已完成",
                                    })}
                                  </span>
                                  <span>{prog.pct}%</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full bg-emerald-500 transition-all duration-300"
                                    style={{ width: `${prog.pct}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Card Footer CTA */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleOpenOrEnrollCourse(course)}
                              className={`flex-1 py-2.5 px-3 rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer ${
                                alreadyEnrolled
                                  ? "bg-emerald-600 hover:bg-emerald-700"
                                  : "bg-orange-600 hover:bg-orange-700"
                              }`}
                            >
                              {alreadyEnrolled ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>
                                    {tx({
                                      vi: "Đã ghi danh • Vào học →",
                                      en: "Enrolled • Enter Course →",
                                      zh: "已报名 • 进入学习 →",
                                    })}
                                  </span>
                                </>
                              ) : (
                                <span>
                                  {tx({
                                    vi: "Ghi danh miễn phí →",
                                    en: "Enroll for Free →",
                                    zh: "免费报名学习 →",
                                  })}
                                </span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyCourseLink(course.joinCode)
                              }
                              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
                              title={tx({
                                vi: `Chép link /hoc-vien/khoa-hoc/${course.joinCode}`,
                                en: `Copy link /hoc-vien/khoa-hoc/${course.joinCode}`,
                                zh: `复制链接 /hoc-vien/khoa-hoc/${course.joinCode}`,
                              })}
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination (9 courses / page) */}
                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="text-xs text-slate-500 font-medium">
                      {tx({
                        vi: `Hiển thị ${(safePage - 1) * LMS_COURSES_PER_PAGE + 1}–${Math.min(safePage * LMS_COURSES_PER_PAGE, filteredCatalog.length)} / ${filteredCatalog.length} khóa mở`,
                        en: `Showing ${(safePage - 1) * LMS_COURSES_PER_PAGE + 1}–${Math.min(safePage * LMS_COURSES_PER_PAGE, filteredCatalog.length)} of ${filteredCatalog.length} open courses`,
                        zh: `显示第 ${(safePage - 1) * LMS_COURSES_PER_PAGE + 1}–${Math.min(safePage * LMS_COURSES_PER_PAGE, filteredCatalog.length)} / 共 ${filteredCatalog.length} 门公开课`,
                      })}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => {
                          setPage((p) => Math.max(1, p - 1));
                          catalogRef.current?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>
                          {tx({ vi: "Trước", en: "Prev", zh: "上一页" })}
                        </span>
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (pg) => (
                          <button
                            key={pg}
                            type="button"
                            onClick={() => {
                              setPage(pg);
                              catalogRef.current?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            }}
                            className={`min-w-[32px] h-8 px-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                              pg === safePage
                                ? "bg-emerald-600 text-white shadow-2xs"
                                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                            }`}
                          >
                            {pg}
                          </button>
                        ),
                      )}
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => {
                          setPage((p) => Math.min(totalPages, p + 1));
                          catalogRef.current?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                      >
                        <span>
                          {tx({ vi: "Sau", en: "Next", zh: "下一页" })}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3. VETTED INTERNATIONAL EXTERNAL OPEN COURSES (MIT OCW, STANFORD, HARVARD, COCHRANE, OSF) */}
      <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-2xs">
              <Globe size={18} />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Học liệu Mở Quốc tế Tuyển chọn (MIT OCW, Stanford, HarvardX, Cochrane & OSF)",
                  en: "Vetted International Open Courses (MIT OCW, Stanford, HarvardX, Cochrane & OSF)",
                  zh: "国际顶尖高校开放课程精选（MIT OCW、Stanford、HarvardX、Cochrane 与 OSF）",
                })}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx({
                  vi: "8 khóa học mở miễn phí từ các trường đại học hàng đầu thế giới giúp bổ trợ bài giảng video và bài tập chuyên sâu.",
                  en: "8 verified open-access university courses providing supplemental lecture videos and problem sets.",
                  zh: "精选 8 门世界一流高校与学术机构免费公开课程，提供补充视频讲义与进阶习题。",
                })}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {EXTERNAL_OPEN_COURSES.map((ext) => (
            <a
              key={ext.id}
              href={ext.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 hover:border-blue-500 dark:hover:border-blue-700 hover:shadow-md transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                    {ext.institution}
                  </span>
                  <ExternalLink
                    size={13}
                    className="text-slate-400 group-hover:text-blue-600 transition"
                  />
                </div>
                <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition leading-snug">
                  {pickAcademyTri(lang, ext.title)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {pickAcademyTri(lang, ext.highlight)}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                <span>{pickAcademyTri(lang, PARADIGM_LABELS[ext.paradigm])}</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {pickAcademyTri(lang, LEVEL_LABELS[ext.level])}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Learner Profile Modal */}
      {profileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const updated = saveLearnerProfile({
                fullName: profName,
                studentCode: profCode,
                institution: profInst,
              });
              setLearner(updated);
              setProfileOpen(false);
              showToastMsg(
                tx({
                  vi: "Đã lưu hồ sơ học viên trên trình duyệt ✓",
                  en: "Learner profile saved locally ✓",
                  zh: "学员资料已在本地保存 ✓",
                }),
              );
            }}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
                {tx({
                  vi: "Hồ sơ Học viên (In trên Chứng nhận PDF)",
                  en: "Learner Profile (For Completion Certificate)",
                  zh: "学员个人资料（用于结业证书打印）",
                })}
              </h3>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({ vi: "Họ và tên", en: "Full Name", zh: "姓名" })}
                </label>
                <input
                  type="text"
                  required
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({
                    vi: "Mã số SV / Học viên / ORCID",
                    en: "Student / Researcher ID",
                    zh: "学号 / 研究人员编号",
                  })}
                </label>
                <input
                  type="text"
                  value={profCode}
                  onChange={(e) => setProfCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({
                    vi: "Trường / Viện / Đơn vị",
                    en: "University / Institution",
                    zh: "所属高校 / 研究机构",
                  })}
                </label>
                <input
                  type="text"
                  value={profInst}
                  onChange={(e) => setProfInst(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {tx({ vi: "Đóng", en: "Cancel", zh: "取消" })}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                {tx({ vi: "Lưu", en: "Save", zh: "保存" })}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
