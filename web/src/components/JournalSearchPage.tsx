"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import {
  Search,
  BookOpen,
  X,
  Info,
  QrCode,
  Sparkles,
  RefreshCw,
  Globe,
  FileWarning,
  ExternalLink,
  ArrowLeft,
  Sun,
  Moon,
  Share2,
  Check,
  Database,
  SlidersHorizontal,
  Download,
  GitCompare,
  Bookmark,
  RotateCcw,
  NotebookPen
} from "lucide-react";
import { HDGS_COUNCILS } from "@/lib/journal-constants";
import {
  JournalItemResult,
  JournalSearchFilters,
  JournalSearchResponse
} from "@/lib/journal-search";
import {
  DEFAULT_CRITERIA,
  exportJournalsToCsv,
  getJournalKey,
  JournalCriteria,
  loadCompareJournals,
  loadJournalCriteria,
  loadSavedJournals,
  saveCompareJournals,
  SavedJournalEntry,
  saveJournalCriteria,
  saveSavedJournals,
  SUBMISSION_STATUS_META,
  SubmissionStatus
} from "@/lib/journal-storage";
import JournalVerificationCard from "./JournalVerificationCard";
import JournalCompareModal from "./JournalCompareModal";
import JournalTrackerModal from "./JournalTrackerModal";
import JournalInsightsModal from "./JournalInsightsModal";
import JournalMatcherModal from "./JournalMatcherModal";

function JournalSearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchResponse, setSearchResponse] = useState<JournalSearchResponse | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "vn16" | "discontinued_biz" | "filter" | "saved">("all");
  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Advanced Multi-Filter State
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const [advFilters, setAdvFilters] = useState<JournalSearchFilters>({
    quartile: "all",
    abdc: "all",
    council: "all",
    minHdgsPoints: 0,
    status: "all",
    sort: "relevance",
    limit: 36
  });

  // Personal Saved List, Compare & Criteria State (localStorage)
  const [savedEntries, setSavedEntries] = useState<SavedJournalEntry[]>([]);
  const [savedStatusFilter, setSavedStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [compareItems, setCompareItems] = useState<JournalItemResult[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [trackerTarget, setTrackerTarget] = useState<JournalItemResult | null>(null);
  const [insightsTarget, setInsightsTarget] = useState<JournalItemResult | null>(null);
  const [showMatcherModal, setShowMatcherModal] = useState(false);
  const [criteria, setCriteria] = useState<JournalCriteria>(DEFAULT_CRITERIA);

  const isEn = languageMode === "en";

  const activeAdvFilterCount =
    (advFilters.quartile && advFilters.quartile !== "all" ? 1 : 0) +
    (advFilters.abdc && advFilters.abdc !== "all" ? 1 : 0) +
    (advFilters.council && advFilters.council !== "all" ? 1 : 0) +
    (advFilters.minHdgsPoints && advFilters.minHdgsPoints > 0 ? 1 : 0) +
    (advFilters.status && advFilters.status !== "all" ? 1 : 0);

  // Khởi tạo Theme, Ngôn ngữ & LocalStorage lists
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("rv_lexicon_mode");
      if (savedLang === "en" || savedLang === "vi") {
        setLanguageMode(savedLang);
      }

      setIsDarkMode(initDocumentTheme());
      setSavedEntries(loadSavedJournals());
      setCompareItems(loadCompareJournals());
      setCriteria(loadJournalCriteria());
    }
  }, []);

  const handleUpdateCriteria = (next: JournalCriteria) => {
    setCriteria(next);
    saveJournalCriteria(next);
  };

  const handleToggleCompare = (item: JournalItemResult) => {
    const key = getJournalKey(item);
    setCompareItems((prev) => {
      const exists = prev.some((p) => getJournalKey(p) === key);
      let next: JournalItemResult[];
      if (exists) {
        next = prev.filter((p) => getJournalKey(p) !== key);
      } else {
        if (prev.length >= 4) return prev;
        next = [...prev, item];
      }
      saveCompareJournals(next);
      return next;
    });
  };

  const handleRemoveCompareKey = (key: string) => {
    setCompareItems((prev) => {
      const next = prev.filter((p) => getJournalKey(p) !== key);
      saveCompareJournals(next);
      return next;
    });
  };

  const handleClearCompare = () => {
    setCompareItems([]);
    saveCompareJournals([]);
  };

  const handleToggleSave = (item: JournalItemResult) => {
    const key = getJournalKey(item);
    setSavedEntries((prev) => {
      const exists = prev.some((e) => e.key === key);
      const now = new Date().toISOString();
      const next = exists
        ? prev.filter((e) => e.key !== key)
        : [
            {
              key,
              item,
              submissionStatus: "interested" as SubmissionStatus,
              savedAt: now,
              updatedAt: now
            },
            ...prev
          ];
      saveSavedJournals(next);
      return next;
    });
  };

  const handleSaveTracker = (
    item: JournalItemResult,
    data: {
      submissionStatus: SubmissionStatus;
      submittedDate?: string;
      decisionDate?: string;
      notes?: string;
    }
  ) => {
    const key = getJournalKey(item);
    const now = new Date().toISOString();
    setSavedEntries((prev) => {
      const exists = prev.find((e) => e.key === key);
      const next = exists
        ? prev.map((e) =>
            e.key === key ? { ...e, ...data, item, updatedAt: now } : e
          )
        : [
            {
              key,
              item,
              ...data,
              savedAt: now,
              updatedAt: now
            },
            ...prev
          ];
      saveSavedJournals(next);
      return next;
    });
  };

  const handleDeleteSavedKey = (key: string) => {
    setSavedEntries((prev) => {
      const next = prev.filter((e) => e.key !== key);
      saveSavedJournals(next);
      return next;
    });
  };

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    applyDocumentTheme(nextDark, nextDark ? "dark" : "light");
  };

  const handleToggleLanguage = (mode: "vi" | "en") => {
    setLanguageMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("rv_lexicon_mode", mode);
    }
  };

  const buildFilterQueryString = (filters?: JournalSearchFilters): string => {
    if (!filters) return "";
    const params = new URLSearchParams();
    if (filters.quartile && filters.quartile !== "all") params.set("quartile", filters.quartile);
    if (filters.abdc && filters.abdc !== "all") params.set("abdc", filters.abdc);
    if (filters.council && filters.council !== "all") params.set("council", filters.council);
    if (filters.minHdgsPoints && filters.minHdgsPoints > 0) params.set("minHdgs", String(filters.minHdgsPoints));
    if (filters.status && filters.status !== "all") params.set("status", filters.status);
    if (filters.sort && filters.sort !== "relevance") params.set("sort", filters.sort);
    if (filters.limit) params.set("limit", String(filters.limit));
    return params.toString();
  };

  const handleSearch = async (
    queryText: string,
    mode?: string,
    updateUrl = true,
    filtersOverride?: JournalSearchFilters
  ) => {
    const q = queryText.trim();
    const effectiveFilters = filtersOverride ?? advFilters;
    const filterQs = buildFilterQueryString(effectiveFilters);

    if (!q && !mode && !filterQs) {
      setSearchResponse(null);
      if (updateUrl && typeof window !== "undefined") {
        window.history.replaceState(null, "", "/tap-chi");
      }
      return;
    }

    setLoading(true);
    try {
      const apiParams = new URLSearchParams();
      if (mode) apiParams.set("mode", mode);
      if (q) apiParams.set("q", q);
      if (effectiveFilters.quartile && effectiveFilters.quartile !== "all") apiParams.set("quartile", effectiveFilters.quartile);
      if (effectiveFilters.abdc && effectiveFilters.abdc !== "all") apiParams.set("abdc", effectiveFilters.abdc);
      if (effectiveFilters.council && effectiveFilters.council !== "all") apiParams.set("council", effectiveFilters.council);
      if (effectiveFilters.minHdgsPoints && effectiveFilters.minHdgsPoints > 0) apiParams.set("minHdgs", String(effectiveFilters.minHdgsPoints));
      if (effectiveFilters.status && effectiveFilters.status !== "all") apiParams.set("status", effectiveFilters.status);
      if (effectiveFilters.sort && effectiveFilters.sort !== "relevance") apiParams.set("sort", effectiveFilters.sort);
      if (effectiveFilters.limit) apiParams.set("limit", String(effectiveFilters.limit));

      const url = `/api/journals/search?${apiParams.toString()}`;

      if (updateUrl && typeof window !== "undefined") {
        const nextUrlParams = new URLSearchParams();
        if (mode && mode !== "filter") nextUrlParams.set("mode", mode);
        if (q) nextUrlParams.set("q", q);
        if (nextUrlParams.toString()) {
          window.history.replaceState(null, "", `/tap-chi?${nextUrlParams.toString()}`);
        } else {
          window.history.replaceState(null, "", "/tap-chi");
        }
      }

      const res = await fetch(url);
      if (res.ok) {
        const data: JournalSearchResponse = await res.json();
        setSearchResponse(data);
      }
    } catch (err) {
      console.error("Lỗi khi tra cứu tạp chí:", err);
    } finally {
      setLoading(false);
    }
  };

  // Đọc params từ URL khi vào trang lần đầu
  useEffect(() => {
    const initialQuery = searchParams.get("q");
    const initialMode = searchParams.get("mode");
    const initialCompare = searchParams.get("compare");

    if (initialCompare) {
      fetch(`/api/journals/search?mode=by_issns&issns=${encodeURIComponent(initialCompare)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data: JournalSearchResponse | null) => {
          if (data?.results && data.results.length > 0) {
            setCompareItems(data.results.slice(0, 4));
            saveCompareJournals(data.results.slice(0, 4));
            setShowCompareModal(true);
          }
        })
        .catch((err) => console.error("Lỗi nạp link so sánh:", err));
    }

    if (initialMode === "vn16" || initialMode === "discontinued_biz") {
      setActiveFilter(initialMode);
      setSearchTerm("");
      handleSearch("", initialMode, false);
    } else if (initialQuery) {
      setActiveFilter("all");
      setSearchTerm(initialQuery);
      handleSearch(initialQuery, undefined, false);
    } else {
      // Mặc định hiện Top 16 tạp chí VN vào Scopus
      setActiveFilter("vn16");
      handleSearch("", "vn16", false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Debounced search khi người dùng gõ
  useEffect(() => {
    if (activeFilter !== "all") return;
    const q = searchTerm.trim();
    if (q.length < 2) return;

    const timer = setTimeout(() => {
      handleSearch(q, undefined, true);
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeFilter]);

  const handleQuickFilter = (mode: "vn16" | "discontinued_biz") => {
    setActiveFilter(mode);
    setSearchTerm("");
    handleSearch("", mode, true);
  };

  const handleApplyAdvancedFilters = (nextFilters?: JournalSearchFilters) => {
    const f = nextFilters ?? advFilters;
    setAdvFilters(f);
    if (activeFilter === "saved") setActiveFilter("filter");
    if (searchTerm.trim().length >= 2) {
      handleSearch(searchTerm.trim(), undefined, true, f);
    } else if (activeFilter === "vn16" || activeFilter === "discontinued_biz") {
      handleSearch("", activeFilter, true, f);
    } else {
      setActiveFilter("filter");
      handleSearch("", "filter", false, f);
    }
  };

  const handleClearAdvancedFilters = () => {
    const cleared: JournalSearchFilters = {
      quartile: "all",
      abdc: "all",
      council: "all",
      minHdgsPoints: 0,
      status: "all",
      sort: "relevance",
      limit: 36
    };
    setAdvFilters(cleared);
    if (searchTerm.trim().length >= 2) {
      handleSearch(searchTerm.trim(), undefined, true, cleared);
    } else {
      setActiveFilter("vn16");
      handleSearch("", "vn16", true, cleared);
    }
  };

  const handleResetSearch = () => {
    setSearchTerm("");
    setActiveFilter("all");
    setSearchResponse(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/tap-chi");
    }
    inputRef.current?.focus();
  };

  const handleCopyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className={isDarkMode ? "dark min-h-screen bg-[#070B14] text-slate-100" : "min-h-screen bg-slate-50 text-slate-900"}>
      {/* 1. TOP HEADER (Cố định, đồng bộ phong cách với toàn trang) */}
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            href="/"
            className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-sm overflow-hidden p-0.5 shrink-0 hover:scale-105 transition"
            title="Trang chủ Hệ sinh thái Phương pháp Nghiên cứu"
          >
            <img
              src="/images/logo.png"
              alt="VNEconomics Research Methodology Lexicon"
              className="w-full h-full object-contain"
            />
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-blue-400 font-semibold uppercase block">
                JOURNAL VERIFICATION PORTAL
              </span>
              <span className="hidden sm:inline-block px-2 py-0.2 rounded-full text-[9px] font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-700 uppercase">
                Bot Zalo Sync
              </span>
            </div>
            <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
              {isEn ? "Scholarly Journal Integrity & Index Verifier" : "Thẩm định & Tra cứu Tạp chí Khoa học"}
            </h1>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Nút dẫn nhẹ sang Kho Dữ liệu Mở (/data) */}
          <Link
            href="/data"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-semibold transition"
            title="Mở Kho Dữ liệu Mở cho Nghiên cứu Khoa học (/data)"
          >
            <Database size={14} />
            <span>{isEn ? "Open Datasets" : "Kho Dữ liệu Mở"}</span>
          </Link>

          {/* Nút Copy Share Link */}
          <button
            onClick={handleCopyShareLink}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition cursor-pointer"
            title="Sao chép liên kết trang tra cứu này để chia sẻ"
          >
            {copiedLink ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
            <span>{copiedLink ? "Đã chép link!" : "Chia sẻ link"}</span>
          </button>

          {/* Bộ chọn ngôn ngữ Song ngữ / English */}
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold">
            <button
              onClick={() => handleToggleLanguage("vi")}
              className={`px-2.5 py-1 rounded-md transition flex items-center gap-1 ${
                languageMode === "vi"
                  ? "bg-white dark:bg-blue-600 text-blue-700 dark:text-white shadow-xs font-bold"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
              }`}
            >
              <span>🇻🇳</span>
              <span className="hidden md:inline">Song ngữ</span>
            </button>
            <button
              onClick={() => handleToggleLanguage("en")}
              className={`px-2.5 py-1 rounded-md transition flex items-center gap-1 ${
                languageMode === "en"
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
              }`}
            >
              <Globe size={12} />
              <span className="hidden md:inline">English</span>
            </button>
          </div>

          <BuyMeCoffeeButton
            languageMode={languageMode}
            size="sm"
            labelClassName="hidden lg:inline"
          />

          {/* Nút Đổi Sáng / Tối */}
          <button
            onClick={handleToggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title={isDarkMode ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"}
          >
            {isDarkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
          </button>

          {/* Nút Tra cứu Từ điển */}
          <Link
            href="/tra-cuu-tu-dien"
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 shadow-sm"
          >
            <BookOpen size={15} />
            <span className="hidden sm:inline">{isEn ? "Dictionary" : "Tra cứu Từ điển"}</span>
          </Link>
        </div>
      </header>

      {/* 2. BODY CHÍNH (Full width, rộng mở tối đa màn hình) */}
      <main className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 space-y-6">
        
        {/* Banner tiêu đề giới thiệu */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-blue-800/40">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
              <Sparkles size={13} className="text-amber-400" />
              <span>Hệ thống Thẩm định Tạp chí Khoa học & Cảnh báo Sớm</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Tra cứu phân vị Scopus, Web of Science, ABDC & Khung điểm HĐGSNN
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Xác thực tức thì độ tin cậy của tạp chí khoa học trước khi nộp bài: Kiểm tra chỉ số SJR, phân hạng Q1–Q4, danh sách tạp chí bị loại khỏi Scopus <em>(Discontinued)</em>, bị WoS loại <em>(Delisted/On Hold)</em>, tạp chí bị cướp tên miền <em>(Hijacked)</em> và số lượng bài bị rút từ <em>Retraction Watch</em>.
            </p>

            {/* Quick Stats Pill */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur border border-white/10">
                📚 <strong>31.753</strong> Tạp chí Scopus SJR
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-red-500/20 border border-red-500/30 text-red-200">
                ⚠️ <strong>1.169</strong> Tạp chí bị Scopus loại
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-200">
                🏆 <strong>2.648</strong> Tạp chí xếp hạng ABDC
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-200">
                🇻🇳 <strong>663</strong> Tạp chí tính điểm HĐGSNN
              </span>
            </div>
          </div>
        </div>

        {/* Thanh tìm kiếm chính & Bộ lọc */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="relative flex items-center">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setActiveFilter("all");
              }}
              placeholder={
                isEn
                  ? "Search by ISSN (0148-2963), acronym (JABES, JBR, VJCS) or journal title..."
                  : "Tra cứu theo mã ISSN (vd: 0148-2963), tên viết tắt (JABES, JBR, VJCS) hoặc tên tạp chí..."
              }
              className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-xs"
            />
            {searchTerm && (
              <button
                onClick={handleResetSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-md transition"
                title="Xóa tìm kiếm"
              >
                <X size={16} />
              </button>
            )}
            {loading && (
              <div className="absolute right-12 top-1/2 -translate-y-1/2">
                <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
              </div>
            )}
          </div>

          {/* Quick Filter Tags & Utility Controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
              <Sparkles size={13} className="text-amber-500" />
              Chế độ xem:
            </span>

            <button
              onClick={() => handleQuickFilter("vn16")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "vn16"
                  ? "bg-blue-600 text-white border-blue-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400"
              }`}
            >
              <span>🇻🇳</span>
              <span>16 Tạp chí VN (Scopus/WoS)</span>
            </button>

            <button
              onClick={() => handleQuickFilter("discontinued_biz")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "discontinued_biz"
                  ? "bg-red-600 text-white border-red-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/50 hover:border-red-400"
              }`}
            >
              <FileWarning size={14} />
              <span>Kinh tế bị Scopus loại</span>
            </button>

            <button
              onClick={() => setShowFiltersDrawer((v) => !v)}
              className={`lg:hidden px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                showFiltersDrawer || activeAdvFilterCount > 0
                  ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700 font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
              }`}
            >
              <SlidersHorizontal size={14} />
              <span>Bộ lọc nâng cao</span>
              {activeAdvFilterCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                  {activeAdvFilterCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveFilter(activeFilter === "saved" ? "vn16" : "saved")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "saved"
                  ? "bg-amber-500 text-white border-amber-500 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
              }`}
            >
              <Bookmark size={14} />
              <span>Đã lưu ({savedEntries.length})</span>
            </button>

            <button
              onClick={() => setShowCompareModal(true)}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                compareItems.length > 0
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
              }`}
            >
              <GitCompare size={14} />
              <span>So sánh ({compareItems.length}/4)</span>
            </button>

            <button
              onClick={() => setShowMatcherModal(true)}
              className="px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer border flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border-violet-600 shadow-xs"
              title="Dán tiêu đề & tóm tắt bản thảo để tìm tạp chí phù hợp và kiểm định liêm chính tự động"
            >
              <Sparkles size={14} />
              <span>Gợi ý từ Bản thảo</span>
            </button>

            <button
              onClick={() => {
                const listToExport =
                  activeFilter === "saved"
                    ? savedEntries.map((e) => e.item)
                    : searchResponse?.results || [];
                if (listToExport.length > 0) {
                  exportJournalsToCsv(listToExport);
                }
              }}
              disabled={
                activeFilter === "saved"
                  ? savedEntries.length === 0
                  : !searchResponse?.results?.length
              }
              className="px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 disabled:opacity-45 disabled:cursor-not-allowed ml-auto"
              title="Xuất danh sách kết quả hiện tại ra tệp CSV (hỗ trợ mở tiếng Việt bằng Excel)"
            >
              <Download size={14} />
              <span>
                Xuất CSV (
                {activeFilter === "saved"
                  ? savedEntries.length
                  : searchResponse?.results?.length || 0}
                )
              </span>
            </button>
          </div>

        </div>

        {/* 2b. SIDEBAR BỘ LỌC (bên trái) + KẾT QUẢ */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <aside
            className={`${showFiltersDrawer ? "block" : "hidden"} lg:block w-full lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto`}
          >
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-indigo-600" />
                  <span>Bộ lọc</span>
                  {activeAdvFilterCount > 0 && (
                    <span className="px-1.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">{activeAdvFilterCount}</span>
                  )}
                </h3>
                <button
                  onClick={() => setShowFiltersDrawer(false)}
                  className="lg:hidden p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Đóng bộ lọc"
                >
                  <X size={16} />
                </button>
              </div>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Scopus Quartile</span>
                <select
                  value={advFilters.quartile || "all"}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, quartile: e.target.value as JournalSearchFilters["quartile"] }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">Tất cả phân vị</option>
                  <option value="Q1">Q1</option>
                  <option value="Q2">Q2</option>
                  <option value="Q3">Q3</option>
                  <option value="Q4">Q4</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Xếp hạng ABDC</span>
                <select
                  value={advFilters.abdc || "all"}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, abdc: e.target.value as JournalSearchFilters["abdc"] }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">Tất cả</option>
                  <option value="any">Có trong ABDC</option>
                  <option value="A*">A*</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Hội đồng HĐGSNN</span>
                <select
                  value={advFilters.council || "all"}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, council: e.target.value }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">Tất cả 27 hội đồng</option>
                  {HDGS_COUNCILS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Điểm HĐGSNN tối thiểu</span>
                <select
                  value={advFilters.minHdgsPoints || 0}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, minHdgsPoints: parseFloat(e.target.value) || 0 }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value={0}>Không giới hạn</option>
                  <option value={0.5}>≥ 0,50 điểm</option>
                  <option value={0.75}>≥ 0,75 điểm</option>
                  <option value={1}>≥ 1,00 điểm</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Trạng thái Liêm chính</span>
                <select
                  value={advFilters.status || "all"}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, status: e.target.value as JournalSearchFilters["status"] }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="safe">An toàn (Đang hoạt động)</option>
                  <option value="warning">Cảnh báo (Beall / Retraction)</option>
                  <option value="danger">Bị loại / Giả mạo (Hijacked)</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">Sắp xếp theo</span>
                <select
                  value={advFilters.sort || "relevance"}
                  onChange={(e) => setAdvFilters((p) => ({ ...p, sort: e.target.value as JournalSearchFilters["sort"] }))}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="relevance">Mặc định</option>
                  <option value="sjr_desc">SJR cao → thấp</option>
                  <option value="hdgs_desc">HĐGSNN cao → thấp</option>
                  <option value="title_asc">Tên tạp chí A → Z</option>
                </select>
              </label>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={handleClearAdvancedFilters}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1 transition cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Xóa lọc</span>
                </button>
                <button
                  onClick={() => {
                    handleApplyAdvancedFilters();
                    setShowFiltersDrawer(false);
                  }}
                  className="flex-1 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                >
                  <Search size={13} />
                  <span>Áp dụng</span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="text-[11px] text-slate-400 dark:text-slate-500">Gợi ý tra cứu:</span>
                <div className="flex flex-wrap gap-1.5">
                  {["JABES", "JBR", "0148-2963", "VJCS", "Kinh tế và Phát triển"].map((kw) => (
                    <button
                      key={kw}
                      onClick={() => {
                        setSearchTerm(kw);
                        setActiveFilter("all");
                        handleSearch(kw);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 font-mono text-[11px] transition cursor-pointer"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0 space-y-6">
            {/* 3. VÙNG KẾT QUẢ TRA CỨU / DANH SÁCH ĐÃ LƯU */}
            {activeFilter === "saved" ? (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Danh sách tạp chí đã lưu trên trình duyệt: <strong className="text-slate-900 dark:text-white">{savedEntries.length}</strong>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <button
                      onClick={() => setSavedStatusFilter("all")}
                      className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                        savedStatusFilter === "all"
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900"
                          : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      Tất cả ({savedEntries.length})
                    </button>
                    {(Object.keys(SUBMISSION_STATUS_META) as SubmissionStatus[]).map((st) => {
                      const count = savedEntries.filter((e) => e.submissionStatus === st).length;
                      if (count === 0) return null;
                      return (
                        <button
                          key={st}
                          onClick={() => setSavedStatusFilter(st)}
                          className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                            savedStatusFilter === st
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {SUBMISSION_STATUS_META[st].labelVi} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {savedEntries.length === 0 ? (
                  <div className="text-center py-16 px-4 bg-white dark:bg-[#0c1222] rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                    <Bookmark className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                      Chưa có tạp chí nào được lưu
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Bấm nút <strong>Lưu</strong> hoặc <strong>Ghi chú</strong> trên bất kỳ thẻ tạp chí nào để theo dõi tiến độ nộp bài (lưu cục bộ, không cần đăng nhập).
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
                    {savedEntries
                      .filter((e) => savedStatusFilter === "all" || e.submissionStatus === savedStatusFilter)
                      .map((entry) => {
                        const key = entry.key;
                        const isCompared = compareItems.some((c) => getJournalKey(c) === key);
                        return (
                          <div key={key} className="space-y-2">
                            {(entry.notes || entry.submittedDate || entry.decisionDate) && (
                              <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 flex items-start justify-between gap-2">
                                <div className="space-y-0.5">
                                  {entry.submittedDate && (
                                    <span className="inline-block mr-3 font-mono">
                                      Ngày nộp: <strong>{entry.submittedDate}</strong>
                                    </span>
                                  )}
                                  {entry.decisionDate && (
                                    <span className="inline-block font-mono">
                                      Kết quả: <strong>{entry.decisionDate}</strong>
                                    </span>
                                  )}
                                  {entry.notes && <p className="text-slate-700 dark:text-slate-200">{entry.notes}</p>}
                                </div>
                                <button
                                  onClick={() => setTrackerTarget(entry.item)}
                                  className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-semibold shrink-0 flex items-center gap-1 cursor-pointer"
                                >
                                  <NotebookPen size={11} />
                                  Sửa
                                </button>
                              </div>
                            )}
                            <JournalVerificationCard
                              item={entry.item}
                              isCompared={isCompared}
                              compareFull={compareItems.length >= 4}
                              onToggleCompare={handleToggleCompare}
                              isSaved={true}
                              savedStatus={entry.submissionStatus}
                              onToggleSave={handleToggleSave}
                              onOpenTracker={setTrackerTarget}
                              onOpenInsights={setInsightsTarget}
                              criteria={criteria}
                            />
                          </div>
                        );
                      })}
                  </div>
                )}
              </section>
            ) : (
              <section className="space-y-4">
                {searchResponse && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-1">
                    <span>
                      Hiển thị <strong className="text-slate-900 dark:text-white font-bold">{searchResponse.totalFound}</strong>
                      {searchResponse.totalMatched && searchResponse.totalMatched > searchResponse.totalFound
                        ? ` / ${searchResponse.totalMatched}`
                        : ""}{" "}
                      kết quả tạp chí
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeFilter === "discontinued_biz"
                        ? "Danh mục Scopus Discontinued (T9/2026)"
                        : "Dữ liệu CSDL: Cập nhật T9/2026"}
                    </span>
                  </div>
                )}

                {/* Lưới kết quả Responsive Grid 2 cột trên màn hình rộng */}
                {searchResponse?.results && searchResponse.results.length > 0 ? (
                  <div className={searchResponse.results.length > 1 ? "grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6" : "space-y-4"}>
                    {searchResponse.results.map((item) => {
                      const key = getJournalKey(item);
                      const savedEntry = savedEntries.find((e) => e.key === key);
                      const isCompared = compareItems.some((c) => getJournalKey(c) === key);
                      return (
                        <JournalVerificationCard
                          key={item.id}
                          item={item}
                          isCompared={isCompared}
                          compareFull={compareItems.length >= 4}
                          onToggleCompare={handleToggleCompare}
                          isSaved={Boolean(savedEntry)}
                          savedStatus={savedEntry?.submissionStatus}
                          onToggleSave={handleToggleSave}
                          onOpenTracker={setTrackerTarget}
                          onOpenInsights={setInsightsTarget}
                          criteria={criteria}
                        />
                      );
                    })}
                  </div>
                ) : searchResponse && searchResponse.totalFound === 0 ? (
                  <div className="text-center py-16 px-4 bg-white dark:bg-[#0c1222] rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                    <Info className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                      Không tìm thấy tạp chí nào khớp với từ khóa hoặc bộ lọc
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Hãy thử kiểm tra lại mã số ISSN (vd: 0148-2963), tên viết tắt tiếng Anh (JABES, JBR) hoặc nới lỏng bộ lọc nâng cao.
                    </p>

                    {searchResponse.didYouMean && searchResponse.didYouMean.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
                        <span className="text-xs text-slate-500 mr-2">Gợi ý gần đúng:</span>
                        <div className="inline-flex flex-wrap gap-2 mt-2">
                          {searchResponse.didYouMean.map((title, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setSearchTerm(title);
                                setActiveFilter("all");
                                handleSearch(title);
                              }}
                              className="px-3 py-1 rounded-lg text-xs bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 font-medium transition cursor-pointer"
                            >
                              {title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </section>
            )}
          </div>
        </div>

        {/* 4. FOOTER CARD KẾT NỐI ZALO BOT KÈM MÃ QR CODE */}
        <section className="pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white shadow-2xl relative overflow-hidden border border-blue-800/60">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
              {/* QR Code Container */}
              <div className="p-3.5 bg-white rounded-2xl shadow-xl shrink-0 flex flex-col items-center group">
                <img
                  src="/images/zalo-bot-qr.svg"
                  alt="QR Code Zalo Bot Tra Cứu Tạp Chí"
                  className="w-36 h-36 sm:w-40 sm:h-40 object-contain group-hover:scale-105 transition-transform duration-200"
                />
                <span className="text-[11px] font-bold text-slate-800 mt-2 uppercase tracking-wider flex items-center gap-1.5">
                  <QrCode size={13} className="text-blue-600" />
                  Quét mã trên Zalo
                </span>
              </div>

              {/* Nội dung và Nút hành động */}
              <div className="flex-1 text-center lg:text-left space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
                  <span>🤖 ZALO BOT TRA CỨU TẠP CHÍ & CẢNH BÁO TỰ ĐỘNG</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Đồng bộ tra cứu & nhận cảnh báo bài bị rút ngay trong Zalo mỗi ngày
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Quét mã QR bằng ứng dụng Zalo trên điện thoại hoặc bấm nút mở bên dưới để kết nối với Bot Zalo. Bạn có thể nhắn tin tra cứu nhanh ISSN, phân vị Scopus, chỉ số SJR, ABDC và nhận cảnh báo sớm nguy cơ tạp chí bị loại khỏi Scopus/WoS hoàn toàn tự động và miễn phí.
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a
                    href="https://bot.zaloplatforms.com/bots/916143010038410261"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-sm transition flex items-center gap-2 shadow-lg shadow-blue-500/30 cursor-pointer"
                  >
                    <span>Mở Bot trên Zalo (bot.zaloplatforms.com)</span>
                    <ExternalLink size={16} />
                  </a>

                  <div className="text-xs text-slate-400">
                    ID Bot Zalo: <strong className="font-mono text-slate-200 text-sm">916143010038410261</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 5. BOTTOM FOOTER */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
        <p>
          Hệ thống Thẩm định Tạp chí Khoa học & Từ điển Phương pháp Nghiên cứu Khoa học chuẩn mực quốc tế.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          <Link href="/" className="hover:text-blue-600 transition">Trang chủ (/)</Link>
          <span>•</span>
          <Link href="/tra-cuu-tu-dien" className="hover:text-blue-600 transition">Tra cứu Từ điển (/tra-cuu-tu-dien)</Link>
          <span>•</span>
          <Link href="/data" className="hover:text-emerald-600 transition">Kho Dữ liệu Mở (/data)</Link>
          <span>•</span>
          <Link href="/hall-of-fame" className="hover:text-blue-600 transition">Bảng Vinh danh Học giả</Link>
          <span>•</span>
          <Link href="/founder" className="hover:text-blue-600 transition">Admin / Founder (/founder)</Link>
          <span>•</span>
          <a
            href="https://bot.zaloplatforms.com/bots/916143010038410261"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 transition flex items-center gap-1"
          >
            <span>Zalo Bot ↗</span>
          </a>
        </div>
        <div className="pt-2 flex justify-center">
          <BuyMeCoffeeButton languageMode={languageMode} size="sm" />
        </div>
      </footer>

      {/* Floating Compare Bar khi đã chọn ít nhất 1 tạp chí */}
      {compareItems.length > 0 && !showCompareModal && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-indigo-950 text-white shadow-2xl border border-indigo-500/40 flex items-center gap-3 text-xs sm:text-sm max-w-[94vw]">
          <GitCompare size={16} className="text-indigo-300 shrink-0" />
          <span className="font-semibold truncate">
            Đã chọn <strong>{compareItems.length}/4</strong> tạp chí để so sánh
          </span>
          <button
            onClick={() => setShowCompareModal(true)}
            className="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs transition shrink-0 cursor-pointer"
          >
            Mở bảng so sánh
          </button>
          <button
            onClick={handleClearCompare}
            className="p-1 text-slate-400 hover:text-white rounded shrink-0 cursor-pointer"
            title="Xóa danh sách so sánh"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <JournalCompareModal
          items={compareItems}
          criteria={criteria}
          onChangeCriteria={handleUpdateCriteria}
          onRemoveItem={handleRemoveCompareKey}
          onClearAll={handleClearCompare}
          onClose={() => setShowCompareModal(false)}
        />
      )}

      {/* Personal Submission Tracker Modal */}
      {trackerTarget && (
        <JournalTrackerModal
          item={trackerTarget}
          existing={savedEntries.find((e) => e.key === getJournalKey(trackerTarget))}
          onSave={(data) => handleSaveTracker(trackerTarget, data)}
          onDelete={() => handleDeleteSavedKey(getJournalKey(trackerTarget))}
          onClose={() => setTrackerTarget(null)}
        />
      )}

      {/* Deep Insights Modal (OpenAlex + Crossref) */}
      {insightsTarget && (
        <JournalInsightsModal
          item={insightsTarget}
          onClose={() => setInsightsTarget(null)}
        />
      )}

      {/* Abstract Matcher Modal */}
      {showMatcherModal && (
        <JournalMatcherModal
          compareKeys={new Set(compareItems.map(getJournalKey))}
          compareFull={compareItems.length >= 4}
          savedKeys={new Set(savedEntries.map((e) => e.key))}
          onToggleCompare={handleToggleCompare}
          onToggleSave={handleToggleSave}
          onOpenInsights={(item) => setInsightsTarget(item)}
          onClose={() => setShowMatcherModal(false)}
        />
      )}
    </div>
  );
}

export default function JournalSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-[#070B14] flex items-center justify-center">
          <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>Đang tải Cổng Tra cứu Tạp chí...</span>
          </div>
        </div>
      }
    >
      <JournalSearchContent />
    </Suspense>
  );
}
