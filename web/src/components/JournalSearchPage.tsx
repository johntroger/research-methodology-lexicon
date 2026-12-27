"use client";

import React, { useState, useEffect, useRef, useMemo, Suspense } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import SiteHeader from "@/components/SiteHeader";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import {
  Search,
  X,
  Info,
  QrCode,
  Sparkles,
  RefreshCw,
  FileWarning,
  ExternalLink,
  SlidersHorizontal,
  Download,
  GitCompare,
  Bookmark,
  RotateCcw,
  NotebookPen,
  LayoutGrid,
  Table2,
  ShieldAlert,
  Award,
  Landmark,
  ListChecks,
  BookMarked,
  ChevronDown
} from "lucide-react";
import { HDGS_COUNCILS } from "@/lib/journal-constants";
import type {
  JournalItemResult,
  JournalSearchFilters,
  JournalSearchResponse
} from "@/lib/journal-search";
import {
  CRITERIA_PRESETS,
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
import { getJournalStrings } from "@/lib/journal-i18n";
import JournalVerificationCard from "./JournalVerificationCard";
import JournalTableView from "./JournalTableView";

const JournalCompareModal = dynamic(() => import("./JournalCompareModal"), { ssr: false });
const JournalTrackerModal = dynamic(() => import("./JournalTrackerModal"), { ssr: false });
const JournalInsightsModal = dynamic(() => import("./JournalInsightsModal"), { ssr: false });
const JournalMatcherModal = dynamic(() => import("./JournalMatcherModal"), { ssr: false });
const JournalBatchModal = dynamic(() => import("./JournalBatchModal"), { ssr: false });
const JournalMethodologyModal = dynamic(() => import("./JournalMethodologyModal"), { ssr: false });

type ActiveMode =
  | "all"
  | "vn16"
  | "top_q1_abdc"
  | "integrity_watchlist"
  | "discontinued_biz"
  | "hdgs_2025"
  | "filter"
  | "saved";

const DEFAULT_FILTERS: JournalSearchFilters = {
  quartile: "all",
  abdc: "all",
  council: "all",
  minHdgsPoints: 0,
  status: "all",
  sort: "relevance",
  limit: 36
};

const CURATED_MODES = new Set<string>([
  "vn16",
  "top_q1_abdc",
  "integrity_watchlist",
  "discontinued_biz",
  "hdgs_2025"
]);

const SUBMISSION_STATUS_ZH: Record<SubmissionStatus, string> = {
  interested: "关注中",
  drafting: "撰写中",
  submitted: "已投稿",
  revising: "修改中 (R&R)",
  accepted: "已录用",
  rejected: "已拒稿"
};

const CRITERIA_PRESET_LABELS: Record<string, { en: string; zh: string }> = {
  phd_vn: { en: "PhD Output Standard", zh: "博士毕业发表标准" },
  scopus_q1q2_safe: { en: "Scopus Q1–Q2 & Safe", zh: "Scopus Q1–Q2 且安全" },
  hdgs_1: { en: "HDGSNN >= 1.0 pt", zh: "HDGSNN >= 1.0 分" },
  abdc_a_star_a: { en: "ABDC A* / A", zh: "ABDC A* / A 级" }
};

function JournalSearchContent() {
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchResponse, setSearchResponse] = useState<JournalSearchResponse | null>(null);
  const [activeFilter, setActiveFilter] = useState<ActiveMode>("vn16");
  const { lang: siteLang, setLanguage: setSiteLanguage, tx, localizePath } = useLanguage();
  const languageMode: "vi" | "en" | "zh" = siteLang;
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "cards">("cards");
  const inputRef = useRef<HTMLInputElement>(null);

  // Advanced Multi-Filter State
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const [advFilters, setAdvFilters] = useState<JournalSearchFilters>(DEFAULT_FILTERS);

  // Personal Saved List, Compare & Criteria State (localStorage)
  const [savedEntries, setSavedEntries] = useState<SavedJournalEntry[]>([]);
  const [savedStatusFilter, setSavedStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [compareItems, setCompareItems] = useState<JournalItemResult[]>([]);
  const [criteria, setCriteria] = useState<JournalCriteria>(DEFAULT_CRITERIA);

  // Modals
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [trackerTarget, setTrackerTarget] = useState<JournalItemResult | null>(null);
  const [insightsTarget, setInsightsTarget] = useState<JournalItemResult | null>(null);
  const [dossierTarget, setDossierTarget] = useState<JournalItemResult | null>(null);
  const [showMatcherModal, setShowMatcherModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showMethodologyModal, setShowMethodologyModal] = useState(false);
  const searchAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      searchAbortRef.current?.abort();
    };
  }, []);

  const isEn = languageMode !== "vi";
  const s = useMemo(() => getJournalStrings(languageMode), [languageMode]);

  const compareKeys = useMemo(
    () => new Set(compareItems.map(getJournalKey)),
    [compareItems]
  );

  const savedMap = useMemo(() => {
    const map = new Map<string, SavedJournalEntry>();
    for (const e of savedEntries) map.set(e.key, e);
    return map;
  }, [savedEntries]);

  const activeAdvFilterCount =
    (advFilters.quartile && advFilters.quartile !== "all" ? 1 : 0) +
    (advFilters.abdc && advFilters.abdc !== "all" ? 1 : 0) +
    (advFilters.council && advFilters.council !== "all" ? 1 : 0) +
    (advFilters.minHdgsPoints && advFilters.minHdgsPoints > 0 ? 1 : 0) +
    (advFilters.status && advFilters.status !== "all" ? 1 : 0);

  const isCriteriaActive = Boolean(
    criteria.minQuartile ||
      criteria.minAbdc ||
      (criteria.minHdgsPoints !== null && criteria.minHdgsPoints > 0) ||
      criteria.requireSafe ||
      criteria.maxRetractions !== null
  );

  const activeCriteriaLabel = useMemo(() => {
    if (!isCriteriaActive) return "";
    const presetObj = CRITERIA_PRESETS.find((p) => p.id === criteria.preset);
    if (presetObj && presetObj.id !== "none") {
      const localized = CRITERIA_PRESET_LABELS[presetObj.id];
      return localized
        ? tx({ vi: presetObj.labelVi, en: localized.en, zh: localized.zh })
        : presetObj.labelVi;
    }
    const parts: string[] = [];
    if (criteria.minQuartile) parts.push(`Scopus ≥ ${criteria.minQuartile}`);
    if (criteria.minAbdc) parts.push(`ABDC ≥ ${criteria.minAbdc}`);
    if (criteria.minHdgsPoints) parts.push(`${tx({ vi: "HĐGSNN", en: "HDGSNN", zh: "HDGSNN" })} ≥ ${criteria.minHdgsPoints}`);
    if (criteria.requireSafe) parts.push(tx({ vi: "An toàn", en: "Safe only", zh: "仅限安全期刊" }));
    if (criteria.maxRetractions !== null) parts.push(`Retr. ≤ ${criteria.maxRetractions}`);
    return parts.join(" • ");
  }, [criteria, isCriteriaActive, tx]);

  // Init Theme, Language & localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsDarkMode(initDocumentTheme());
      setSavedEntries(loadSavedJournals());
      setCompareItems(loadCompareJournals());
      setCriteria(loadJournalCriteria());
    }
  }, []);

  // Keyboard shortcuts: "/" focuses search, "Escape" closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowCompareModal(false);
        setTrackerTarget(null);
        setInsightsTarget(null);
        setDossierTarget(null);
        setShowMatcherModal(false);
        setShowBatchModal(false);
        setShowMethodologyModal(false);
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement?.tagName || "").toLowerCase();
        if (tag !== "input" && tag !== "textarea" && tag !== "select") {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    applyDocumentTheme(nextDark, nextDark ? "dark" : "light");
  };

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setSiteLanguage(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("rv_lexicon_mode", mode);
    }
  };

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
        : [{ key, item, ...data, savedAt: now, updatedAt: now }, ...prev];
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

  const buildApiAndUrlParams = (
    queryText: string,
    mode: string | undefined,
    filters: JournalSearchFilters
  ) => {
    const apiParams = new URLSearchParams();
    const urlParams = new URLSearchParams();
    const q = queryText.trim();

    if (mode) {
      apiParams.set("mode", mode);
      if (mode !== "filter") urlParams.set("mode", mode);
    }
    if (q) {
      apiParams.set("q", q);
      urlParams.set("q", q);
    }
    if (filters.quartile && filters.quartile !== "all") {
      apiParams.set("quartile", filters.quartile);
      urlParams.set("quartile", filters.quartile);
    }
    if (filters.abdc && filters.abdc !== "all") {
      apiParams.set("abdc", filters.abdc);
      urlParams.set("abdc", filters.abdc);
    }
    if (filters.council && filters.council !== "all") {
      apiParams.set("council", filters.council);
      urlParams.set("council", filters.council);
    }
    if (filters.minHdgsPoints && filters.minHdgsPoints > 0) {
      apiParams.set("minHdgs", String(filters.minHdgsPoints));
      urlParams.set("minHdgs", String(filters.minHdgsPoints));
    }
    if (filters.status && filters.status !== "all") {
      apiParams.set("status", filters.status);
      urlParams.set("status", filters.status);
    }
    if (filters.sort && filters.sort !== "relevance") {
      apiParams.set("sort", filters.sort);
      urlParams.set("sort", filters.sort);
    }
    if (filters.limit) {
      apiParams.set("limit", String(filters.limit));
    }
    return { apiParams, urlParams };
  };

  const handleSearch = async (
    queryText: string,
    mode?: string,
    updateUrl = true,
    filtersOverride?: JournalSearchFilters
  ) => {
    const q = queryText.trim();
    const effectiveFilters = filtersOverride ?? advFilters;
    const { apiParams, urlParams } = buildApiAndUrlParams(q, mode, effectiveFilters);

    const hasAnyFilter =
      (effectiveFilters.quartile && effectiveFilters.quartile !== "all") ||
      (effectiveFilters.abdc && effectiveFilters.abdc !== "all") ||
      (effectiveFilters.council && effectiveFilters.council !== "all") ||
      (effectiveFilters.minHdgsPoints && effectiveFilters.minHdgsPoints > 0) ||
      (effectiveFilters.status && effectiveFilters.status !== "all");

    if (!q && !mode && !hasAnyFilter) {
      setSearchResponse(null);
      if (updateUrl && typeof window !== "undefined") {
        window.history.replaceState(null, "", "/tap-chi");
      }
      return;
    }

    setLoading(true);
    if (searchAbortRef.current) {
      searchAbortRef.current.abort();
    }
    const controller = new AbortController();
    searchAbortRef.current = controller;

    try {
      if (updateUrl && typeof window !== "undefined") {
        const qs = urlParams.toString();
        window.history.replaceState(null, "", qs ? `/tap-chi?${qs}` : "/tap-chi");
      }

      const res = await fetch(`/api/journals/search?${apiParams.toString()}`, {
        signal: controller.signal,
      });
      if (res.ok && !controller.signal.aborted) {
        const data: JournalSearchResponse = await res.json();
        setSearchResponse(data);
        // Smart view: show dossier cards for 1-2 targeted results, otherwise keep user preference
        if (q && data.results.length <= 2 && data.results.length > 0) {
          setViewMode("cards");
        }
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      console.error("Error searching journals:", err);
    } finally {
      if (searchAbortRef.current === controller) {
        setLoading(false);
      }
    }
  };

  // Read initial URL params once on mount/param change
  useEffect(() => {
    const initialQuery = searchParams.get("q") || "";
    const initialMode = searchParams.get("mode") || "";
    const initialCompare = searchParams.get("compare");

    const parsedFilters: JournalSearchFilters = {
      quartile: (searchParams.get("quartile") as JournalSearchFilters["quartile"]) || "all",
      abdc: (searchParams.get("abdc") as JournalSearchFilters["abdc"]) || "all",
      council: searchParams.get("council") || "all",
      minHdgsPoints: searchParams.get("minHdgs") ? parseFloat(searchParams.get("minHdgs")!) || 0 : 0,
      status: (searchParams.get("status") as JournalSearchFilters["status"]) || "all",
      sort: (searchParams.get("sort") as JournalSearchFilters["sort"]) || "relevance",
      limit: 36
    };
    setAdvFilters(parsedFilters);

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
        .catch((err) => console.error("Error loading shared compare URL:", err));
    }

    const hasUrlFilter = Boolean(
      (parsedFilters.quartile && parsedFilters.quartile !== "all") ||
        (parsedFilters.abdc && parsedFilters.abdc !== "all") ||
        (parsedFilters.council && parsedFilters.council !== "all") ||
        (parsedFilters.minHdgsPoints && parsedFilters.minHdgsPoints > 0) ||
        (parsedFilters.status && parsedFilters.status !== "all")
    );

    if (CURATED_MODES.has(initialMode)) {
      setActiveFilter(initialMode as ActiveMode);
      setSearchTerm("");
      handleSearch("", initialMode, false, parsedFilters);
    } else if (initialQuery) {
      setActiveFilter("all");
      setSearchTerm(initialQuery);
      handleSearch(initialQuery, undefined, false, parsedFilters);
    } else if (hasUrlFilter) {
      setActiveFilter("filter");
      setSearchTerm("");
      handleSearch("", "filter", false, parsedFilters);
    } else {
      setActiveFilter("vn16");
      handleSearch("", "vn16", false, parsedFilters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Debounced search when typing
  useEffect(() => {
    if (activeFilter !== "all") return;
    const q = searchTerm.trim();
    if (q.length < 2) return;
    const timer = setTimeout(() => {
      handleSearch(q, undefined, true);
    }, 320);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeFilter]);

  const handleQuickFilter = (mode: Exclude<ActiveMode, "all" | "filter" | "saved">) => {
    setActiveFilter(mode);
    setSearchTerm("");
    const resetLimit = { ...advFilters, limit: 36 };
    setAdvFilters(resetLimit);
    handleSearch("", mode, true, resetLimit);
  };

  // Instant-apply sidebar filter updates
  const updateFilterAndApply = (patch: Partial<JournalSearchFilters>) => {
    const next: JournalSearchFilters = { ...advFilters, limit: 36, ...patch };
    setAdvFilters(next);

    if (activeFilter === "saved") {
      setActiveFilter("filter");
      handleSearch("", "filter", true, next);
      return;
    }

    if (searchTerm.trim().length >= 2) {
      handleSearch(searchTerm.trim(), undefined, true, next);
    } else if (CURATED_MODES.has(activeFilter)) {
      handleSearch("", activeFilter, true, next);
    } else {
      setActiveFilter("filter");
      handleSearch("", "filter", true, next);
    }
  };

  const handleClearAdvancedFilters = () => {
    setAdvFilters(DEFAULT_FILTERS);
    if (searchTerm.trim().length >= 2) {
      handleSearch(searchTerm.trim(), undefined, true, DEFAULT_FILTERS);
    } else {
      setActiveFilter("vn16");
      handleSearch("", "vn16", true, DEFAULT_FILTERS);
    }
  };

  const handleLoadMore = () => {
    const nextLimit = Math.min((advFilters.limit || 36) + 36, 120);
    const next = { ...advFilters, limit: nextLimit };
    setAdvFilters(next);
    if (searchTerm.trim().length >= 2) {
      handleSearch(searchTerm.trim(), undefined, false, next);
    } else if (CURATED_MODES.has(activeFilter)) {
      handleSearch("", activeFilter, false, next);
    } else {
      handleSearch("", "filter", false, next);
    }
  };

  const handleResetSearch = () => {
    setSearchTerm("");
    setActiveFilter("vn16");
    handleSearch("", "vn16", true, advFilters);
    inputRef.current?.focus();
  };

  // Active filter chips for quick removal
  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  if (advFilters.quartile && advFilters.quartile !== "all") {
    activeChips.push({
      key: "quartile",
      label: `Scopus ${advFilters.quartile}`,
      onRemove: () => updateFilterAndApply({ quartile: "all" })
    });
  }
  if (advFilters.abdc && advFilters.abdc !== "all") {
    activeChips.push({
      key: "abdc",
      label: advFilters.abdc === "any" ? "ABDC Listed" : `ABDC ${advFilters.abdc}`,
      onRemove: () => updateFilterAndApply({ abdc: "all" })
    });
  }
  if (advFilters.council && advFilters.council !== "all") {
    activeChips.push({
      key: "council",
      label: `${advFilters.council}`,
      onRemove: () => updateFilterAndApply({ council: "all" })
    });
  }
  if (advFilters.minHdgsPoints && advFilters.minHdgsPoints > 0) {
    activeChips.push({
      key: "minHdgs",
      label: `${tx({ vi: "HĐGSNN", en: "HDGSNN", zh: "HDGSNN" })} ≥ ${advFilters.minHdgsPoints}`,
      onRemove: () => updateFilterAndApply({ minHdgsPoints: 0 })
    });
  }
  if (advFilters.status && advFilters.status !== "all") {
    const labelMap = {
      safe: s.filterStatusSafe,
      warning: s.filterStatusWarning,
      danger: s.filterStatusDanger
    };
    activeChips.push({
      key: "status",
      label: labelMap[advFilters.status],
      onRemove: () => updateFilterAndApply({ status: "all" })
    });
  }

  const numberLocale = tx({ vi: "vi-VN", en: "en-US", zh: "zh-CN" });
  const statsDisplay = {
    scopus: (searchResponse?.stats?.totalScopus || 31753).toLocaleString(numberLocale),
    disc: (searchResponse?.stats?.totalDiscontinued || 1169).toLocaleString(numberLocale),
    hijacked: (searchResponse?.stats?.totalHijacked || 593).toLocaleString(numberLocale),
    abdc: (searchResponse?.stats?.totalAbdc || 2648).toLocaleString(numberLocale),
    hdgs: (searchResponse?.stats?.totalHdgs || 663).toLocaleString(numberLocale)
  };

  const canLoadMore = Boolean(
    activeFilter !== "saved" &&
      searchResponse &&
      searchResponse.totalMatched &&
      searchResponse.totalMatched > searchResponse.totalFound &&
      (advFilters.limit || 36) < 120
  );

  return (
    <div className={isDarkMode ? "dark min-h-screen bg-[#070B14] text-slate-100" : "min-h-screen bg-slate-50 text-slate-900"}>
      {/* 1. UNIFIED SITE HEADER */}
      <SiteHeader
        languageMode={siteLang}
        onToggleLanguage={handleToggleLanguage}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* 2. MAIN BODY */}
      <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 space-y-6">
        {/* Authoritative Academic Hero */}
        <section className="no-print bg-gradient-to-br from-[#0c1a3a] via-[#101f42] to-[#080f20] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-blue-900/50">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="max-w-4xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold">
                  <Sparkles size={13} className="text-amber-400" />
                  <span>{s.heroBadge}</span>
                </span>
                <button
                  onClick={() => setShowMethodologyModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 text-xs font-semibold transition cursor-pointer"
                >
                  <BookMarked size={12} />
                  <span>{s.methodologyBtn}</span>
                </button>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                {s.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {s.heroSubtitle}
              </p>
            </div>

            {/* Live KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0 text-xs font-mono">
              <div className="px-3 py-2 rounded-xl bg-white/8 border border-white/10 backdrop-blur-xs">
                <div className="text-base font-extrabold text-white">{statsDisplay.scopus}</div>
                <div className="text-[10px] text-slate-300 font-sans">{s.statScopus}</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-red-500/15 border border-red-400/25">
                <div className="text-base font-extrabold text-red-200">{statsDisplay.disc}</div>
                <div className="text-[10px] text-red-200/80 font-sans">{s.statDiscontinued}</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/25">
                <div className="text-base font-extrabold text-rose-200">{statsDisplay.hijacked}</div>
                <div className="text-[10px] text-rose-200/80 font-sans">{s.statHijacked}</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/25">
                <div className="text-base font-extrabold text-amber-200">{statsDisplay.abdc}</div>
                <div className="text-[10px] text-amber-200/80 font-sans">{s.statAbdc}</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/25">
                <div className="text-base font-extrabold text-emerald-200">{statsDisplay.hdgs}</div>
                <div className="text-[10px] text-emerald-200/80 font-sans">{s.statHdgs}</div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-teal-500/15 border border-teal-400/25">
                <div className="text-base font-extrabold text-teal-200">229k+</div>
                <div className="text-[10px] text-teal-200/80 font-sans">{s.statOpenAlex}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Unified Action Toolbar */}
        <section className="no-print p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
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
              placeholder={s.searchPlaceholder}
              className="w-full pl-12 pr-28 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-xs"
            />
            {!searchTerm && (
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                {s.searchShortcutHint}
              </kbd>
            )}
            {searchTerm && (
              <button
                onClick={handleResetSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-md transition cursor-pointer"
                title={s.clearSearch}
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

          {/* Curated Collection Tabs */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-0.5">
              {s.curatedLabel}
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
              <span>{s.modeVn16}</span>
            </button>

            <button
              onClick={() => handleQuickFilter("top_q1_abdc")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "top_q1_abdc"
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-400"
              }`}
            >
              <Award size={13} />
              <span>{s.modeTopQ1}</span>
            </button>

            <button
              onClick={() => handleQuickFilter("integrity_watchlist")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "integrity_watchlist"
                  ? "bg-rose-600 text-white border-rose-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900/60 hover:border-rose-400"
              }`}
            >
              <ShieldAlert size={13} />
              <span>{s.modeWatchlist}</span>
            </button>

            <button
              onClick={() => handleQuickFilter("discontinued_biz")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "discontinued_biz"
                  ? "bg-red-600 text-white border-red-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/50 hover:border-red-400"
              }`}
            >
              <FileWarning size={13} />
              <span>{s.modeDiscBiz}</span>
            </button>

            <button
              onClick={() => handleQuickFilter("hdgs_2025")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "hdgs_2025"
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-900/60 hover:border-indigo-400"
              }`}
            >
              <Landmark size={13} />
              <span>{s.modeHdgs2025}</span>
            </button>

            <button
              onClick={() => setActiveFilter(activeFilter === "saved" ? "vn16" : "saved")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                activeFilter === "saved"
                  ? "bg-amber-500 text-white border-amber-500 shadow-xs font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
              }`}
            >
              <Bookmark size={13} />
              <span>
                {s.modeSaved} ({savedEntries.length})
              </span>
            </button>
          </div>

          {/* Research Tools Row */}
          <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setShowFiltersDrawer((v) => !v)}
              className={`lg:hidden px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 ${
                showFiltersDrawer || activeAdvFilterCount > 0
                  ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700 font-semibold"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              <SlidersHorizontal size={14} />
              <span>{s.btnFilters}</span>
              {activeAdvFilterCount > 0 && (
                <span className="px-1.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                  {activeAdvFilterCount}
                </span>
              )}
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
              <span>
                {s.btnCompare} ({compareItems.length}/4)
              </span>
            </button>

            <button
              onClick={() => setShowMatcherModal(true)}
              className="px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer border flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border-violet-600 shadow-xs"
            >
              <Sparkles size={14} />
              <span>{s.btnMatcher}</span>
            </button>

            <button
              onClick={() => setShowBatchModal(true)}
              className="px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer border flex items-center gap-1.5 bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900/60 hover:bg-blue-50 dark:hover:bg-blue-950/40"
            >
              <ListChecks size={14} />
              <span>{s.btnBatch}</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              {/* View Toggle (Table vs Dossier Cards) */}
              {activeFilter !== "saved" && (
                <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 p-0.5">
                  <button
                    onClick={() => setViewMode("table")}
                    className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition cursor-pointer ${
                      viewMode === "table"
                        ? "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    <Table2 size={13} />
                    <span className="hidden sm:inline">{s.viewTable}</span>
                  </button>
                  <button
                    onClick={() => setViewMode("cards")}
                    className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition cursor-pointer ${
                      viewMode === "cards"
                        ? "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    <LayoutGrid size={13} />
                    <span className="hidden sm:inline">{s.viewDossier}</span>
                  </button>
                </div>
              )}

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
                className="px-3 py-1.5 rounded-lg font-medium transition cursor-pointer border flex items-center gap-1.5 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Download size={14} />
                <span>
                  {s.btnExportCsv} (
                  {activeFilter === "saved"
                    ? savedEntries.length
                    : searchResponse?.results?.length || 0}
                  )
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Active Criteria Banner */}
        {isCriteriaActive && (
          <div className="no-print px-4 py-2.5 rounded-xl bg-indigo-50/90 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900/60 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-900 dark:text-indigo-200">
            <div className="flex items-center gap-2">
              <GitCompare size={14} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>
                {s.criteriaBannerLabel} <strong>{activeCriteriaLabel}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowCompareModal(true)}
                className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-semibold cursor-pointer"
              >
                {s.criteriaEditBtn}
              </button>
              <button
                onClick={() => handleUpdateCriteria(DEFAULT_CRITERIA)}
                className="px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 font-semibold cursor-pointer"
              >
                {s.criteriaResetBtn}
              </button>
            </div>
          </div>
        )}

        {/* 3. LEFT STICKY SIDEBAR + RESULTS */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <aside
            className={`no-print ${
              showFiltersDrawer ? "block" : "hidden"
            } lg:block w-full lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto`}
          >
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-indigo-600" />
                  <span>{s.sidebarTitle}</span>
                  {activeAdvFilterCount > 0 && (
                    <span className="px-1.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                      {activeAdvFilterCount}
                    </span>
                  )}
                </h3>
                <button
                  onClick={() => setShowFiltersDrawer(false)}
                  className="lg:hidden p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Close filters"
                >
                  <X size={16} />
                </button>
              </div>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterQuartile}
                </span>
                <select
                  value={advFilters.quartile || "all"}
                  onChange={(e) =>
                    updateFilterAndApply({
                      quartile: e.target.value as JournalSearchFilters["quartile"]
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">{s.filterQuartileAll}</option>
                  <option value="Q1">Q1</option>
                  <option value="Q2">Q2</option>
                  <option value="Q3">Q3</option>
                  <option value="Q4">Q4</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterAbdc}
                </span>
                <select
                  value={advFilters.abdc || "all"}
                  onChange={(e) =>
                    updateFilterAndApply({
                      abdc: e.target.value as JournalSearchFilters["abdc"]
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">{s.filterAbdcAll}</option>
                  <option value="any">{s.filterAbdcAny}</option>
                  <option value="A*">A*</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterCouncil}
                </span>
                <select
                  value={advFilters.council || "all"}
                  onChange={(e) => updateFilterAndApply({ council: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">{s.filterCouncilAll}</option>
                  {HDGS_COUNCILS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterMinHdgs}
                </span>
                <select
                  value={advFilters.minHdgsPoints || 0}
                  onChange={(e) =>
                    updateFilterAndApply({
                      minHdgsPoints: parseFloat(e.target.value) || 0
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value={0}>{s.filterMinHdgsAll}</option>
                  <option value={0.5}>≥ 0,50</option>
                  <option value={0.75}>≥ 0,75</option>
                  <option value={1}>≥ 1,00</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterStatus}
                </span>
                <select
                  value={advFilters.status || "all"}
                  onChange={(e) =>
                    updateFilterAndApply({
                      status: e.target.value as JournalSearchFilters["status"]
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="all">{s.filterStatusAll}</option>
                  <option value="safe">{s.filterStatusSafe}</option>
                  <option value="warning">{s.filterStatusWarning}</option>
                  <option value="danger">{s.filterStatusDanger}</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400 text-xs">
                  {s.filterSort}
                </span>
                <select
                  value={advFilters.sort || "relevance"}
                  onChange={(e) =>
                    updateFilterAndApply({
                      sort: e.target.value as JournalSearchFilters["sort"]
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                >
                  <option value="relevance">{s.sortRelevance}</option>
                  <option value="sjr_desc">{s.sortSjrDesc}</option>
                  <option value="hdgs_desc">{s.sortHdgsDesc}</option>
                  <option value="title_asc">{s.sortTitleAsc}</option>
                </select>
              </label>

              {activeAdvFilterCount > 0 && (
                <button
                  onClick={handleClearAdvancedFilters}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>{s.btnClearFilters}</span>
                </button>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  {s.quickSuggestions}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "JABES",
                    "JBR",
                    "0148-2963",
                    "VJCS",
                    "Sustainability",
                    "Journal of Marketing Education"
                  ].map((kw) => (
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

          <div className="flex-1 min-w-0 space-y-4">
            {/* Active Filter Chips */}
            {activeChips.length > 0 && activeFilter !== "saved" && (
              <div className="no-print flex flex-wrap items-center gap-1.5 text-xs px-1">
                <span className="text-slate-500 font-semibold mr-1">
                  {s.activeFiltersLabel}
                </span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold hover:bg-indigo-100 transition cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X size={12} />
                  </button>
                ))}
                <button
                  onClick={handleClearAdvancedFilters}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline ml-1 cursor-pointer"
                >
                  {s.clearAllChips}
                </button>
              </div>
            )}

            {/* RESULTS AREA */}
            {activeFilter === "saved" ? (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {s.savedListTitle}:{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {savedEntries.length}
                    </strong>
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
                      {s.savedAll} ({savedEntries.length})
                    </button>
                    {(Object.keys(SUBMISSION_STATUS_META) as SubmissionStatus[]).map(
                      (st) => {
                        const count = savedEntries.filter(
                          (e) => e.submissionStatus === st
                        ).length;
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
                            {tx({
                              vi: SUBMISSION_STATUS_META[st].labelVi,
                              en: SUBMISSION_STATUS_META[st].labelEn,
                              zh: SUBMISSION_STATUS_ZH[st]
                            })}{" "}
                            ({count})
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                {savedEntries.length === 0 ? (
                  <div className="text-center py-16 px-4 bg-white dark:bg-[#0c1222] rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                    <Bookmark className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                      {s.savedEmptyTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      {s.savedEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
                    {savedEntries
                      .filter(
                        (e) =>
                          savedStatusFilter === "all" ||
                          e.submissionStatus === savedStatusFilter
                      )
                      .map((entry) => {
                        const key = entry.key;
                        return (
                          <div key={key} className="space-y-2">
                            {(entry.notes || entry.submittedDate || entry.decisionDate) && (
                              <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 flex items-start justify-between gap-2">
                                <div className="space-y-0.5">
                                  {entry.submittedDate && (
                                    <span className="inline-block mr-3 font-mono">
                                      {s.submittedOn}{" "}
                                      <strong>{entry.submittedDate}</strong>
                                    </span>
                                  )}
                                  {entry.decisionDate && (
                                    <span className="inline-block font-mono">
                                      {s.decisionOn}{" "}
                                      <strong>{entry.decisionDate}</strong>
                                    </span>
                                  )}
                                  {entry.notes && (
                                    <p className="text-slate-700 dark:text-slate-200">
                                      {entry.notes}
                                    </p>
                                  )}
                                </div>
                                <button
                                  onClick={() => setTrackerTarget(entry.item)}
                                  className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-semibold shrink-0 flex items-center gap-1 cursor-pointer"
                                >
                                  <NotebookPen size={11} />
                                  {s.editNotes}
                                </button>
                              </div>
                            )}
                            <JournalVerificationCard
                              item={entry.item}
                              isCompared={compareKeys.has(key)}
                              compareFull={compareItems.length >= 4}
                              onToggleCompare={handleToggleCompare}
                              isSaved={true}
                              savedStatus={entry.submissionStatus}
                              onToggleSave={handleToggleSave}
                              onOpenTracker={setTrackerTarget}
                              onOpenInsights={setInsightsTarget}
                              criteria={criteria}
                              languageMode={languageMode}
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
                      {s.showingResults}{" "}
                      <strong className="text-slate-900 dark:text-white font-bold">
                        {searchResponse.totalFound}
                      </strong>
                      {searchResponse.totalMatched &&
                      searchResponse.totalMatched > searchResponse.totalFound
                        ? ` / ${searchResponse.totalMatched}`
                        : ""}{" "}
                      {s.journalsUnit}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeFilter === "discontinued_biz"
                        ? s.dataDiscontinuedNote
                        : s.dataUpdatedNote}
                    </span>
                  </div>
                )}

                {searchResponse?.results && searchResponse.results.length > 0 ? (
                  <>
                    {viewMode === "table" ? (
                      <JournalTableView
                        items={searchResponse.results}
                        languageMode={languageMode}
                        compareKeys={compareKeys}
                        compareFull={compareItems.length >= 4}
                        savedMap={savedMap}
                        criteria={criteria}
                        onToggleCompare={handleToggleCompare}
                        onToggleSave={handleToggleSave}
                        onOpenTracker={setTrackerTarget}
                        onOpenInsights={setInsightsTarget}
                        onOpenDossier={setDossierTarget}
                      />
                    ) : (
                      <div
                        className={
                          searchResponse.results.length > 1
                            ? "grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6"
                            : "space-y-4"
                        }
                      >
                        {searchResponse.results.map((item) => {
                          const key = getJournalKey(item);
                          const savedEntry = savedMap.get(key);
                          return (
                            <JournalVerificationCard
                              key={item.id}
                              item={item}
                              isCompared={compareKeys.has(key)}
                              compareFull={compareItems.length >= 4}
                              onToggleCompare={handleToggleCompare}
                              isSaved={Boolean(savedEntry)}
                              savedStatus={savedEntry?.submissionStatus}
                              onToggleSave={handleToggleSave}
                              onOpenTracker={setTrackerTarget}
                              onOpenInsights={setInsightsTarget}
                              criteria={criteria}
                              languageMode={languageMode}
                            />
                          );
                        })}
                      </div>
                    )}

                    {canLoadMore && (
                      <div className="no-print flex justify-center pt-2">
                        <button
                          onClick={handleLoadMore}
                          disabled={loading}
                          className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-blue-500 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
                        >
                          {loading ? (
                            <RefreshCw size={14} className="animate-spin" />
                          ) : (
                            <ChevronDown size={15} />
                          )}
                          <span>{s.loadMore}</span>
                        </button>
                      </div>
                    )}
                  </>
                ) : searchResponse && searchResponse.totalFound === 0 ? (
                  <div className="text-center py-16 px-4 bg-white dark:bg-[#0c1222] rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                    <Info className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                      {s.noResultsTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      {s.noResultsDesc}
                    </p>

                    {searchResponse.didYouMean &&
                      searchResponse.didYouMean.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
                          <span className="text-xs text-slate-500 mr-2">
                            {s.didYouMean}
                          </span>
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

        {/* 4. ZALO BOT CONNECT CARD */}
        <section className="no-print pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white shadow-2xl relative overflow-hidden border border-blue-800/60">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
              <div className="p-3.5 bg-white rounded-2xl shadow-xl shrink-0 flex flex-col items-center group">
                <img
                  src="/images/zalo-bot-qr.svg"
                  alt="QR Code Zalo Bot Tra Cứu Tạp Chí"
                  className="w-36 h-36 sm:w-40 sm:h-40 object-contain group-hover:scale-105 transition-transform duration-200"
                />
                <span className="text-[11px] font-bold text-slate-800 mt-2 uppercase tracking-wider flex items-center gap-1.5">
                  <QrCode size={13} className="text-blue-600" />
                  {tx({ vi: "Quét mã trên Zalo", en: "Scan on Zalo", zh: "使用 Zalo 扫码" })}
                </span>
              </div>

              <div className="flex-1 text-center lg:text-left space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
                  <span>
                    {tx({
                      vi: "🤖 ZALO BOT TRA CỨU TẠP CHÍ & CẢNH BÁO TỰ ĐỘNG",
                      en: "🤖 ZALO JOURNAL SCREENING & ALERT BOT",
                      zh: "🤖 ZALO 期刊检索与自动预警机器人",
                    })}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {tx({
                    vi: "Đồng bộ tra cứu & nhận cảnh báo bài bị rút ngay trong Zalo mỗi ngày",
                    en: "Instant journal screening & retraction alerts inside Zalo",
                    zh: "在 Zalo 移动端即时查询期刊分级与撤稿/剔除预警",
                  })}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {tx({
                    vi: "Quét mã QR bằng ứng dụng Zalo trên điện thoại hoặc bấm nút mở bên dưới để kết nối với Bot Zalo. Bạn có thể nhắn tin tra cứu nhanh ISSN, phân vị Scopus, chỉ số SJR, ABDC và nhận cảnh báo sớm nguy cơ tạp chí bị loại khỏi Scopus/WoS hoàn toàn tự động và miễn phí.",
                    en: "Scan the QR code with Zalo or open the bot below to check ISSNs, Scopus quartiles, SJR, ABDC, and discontinued alerts directly on mobile — completely free.",
                    zh: "使用手机 Zalo 扫描二维码或点击下方按钮，即可免费查询 ISSN、Scopus 分区、SJR、ABDC 分级以及 Scopus/WoS 剔除风险预警。",
                  })}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a
                    href="https://bot.zaloplatforms.com/bots/916143010038410261"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-sm transition flex items-center gap-2 shadow-lg shadow-blue-500/30 cursor-pointer"
                  >
                    <span>
                      {tx({
                        vi: "Mở Bot trên Zalo (bot.zaloplatforms.com)",
                        en: "Open Bot on Zalo",
                        zh: "在 Zalo 中打开机器人",
                      })}
                    </span>
                    <ExternalLink size={16} />
                  </a>

                  <div className="text-xs text-slate-400">
                    Zalo Bot ID:{" "}
                    <strong className="font-mono text-slate-200 text-sm">
                      916143010038410261
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. FOOTER */}
      <footer className="no-print mt-12 border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
        <p>
          {tx({
            vi: "Hệ thống Thẩm định Tạp chí Khoa học & Từ điển Phương pháp Nghiên cứu Khoa học chuẩn mực quốc tế.",
            en: "International-Standard Scholarly Journal Integrity Portal & Research Methodology Ecosystem.",
            zh: "国际标准学术期刊核验门户与科学研究方法生态系统。",
          })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          <Link href={localizePath("/tra-cuu-tu-dien")} className="hover:text-blue-600 transition">
            {tx({ vi: "Không gian Tra cứu Từ điển", en: "Methodology Dictionary", zh: "学术词典检索" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/")} className="hover:text-blue-600 transition">
            {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/data")} className="hover:text-emerald-600 transition">
            {tx({ vi: "Kho Dữ liệu Mở", en: "Open Datasets", zh: "开放数据集" })}
          </Link>
          <span>•</span>
          <button
            onClick={() => setShowMethodologyModal(true)}
            className="hover:text-blue-600 transition cursor-pointer"
          >
            {s.methodologyBtn}
          </button>
          <span>•</span>
          <a
            href="https://bot.zaloplatforms.com/bots/916143010038410261"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 transition"
          >
            Zalo Bot ↗
          </a>
        </div>
        <CcByLicenseNotice languageMode={languageMode} align="center" className="pt-1" />
      </footer>

      {/* Floating Compare Bar */}
      {compareItems.length > 0 && !showCompareModal && (
        <div className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-indigo-950 text-white shadow-2xl border border-indigo-500/40 flex items-center gap-3 text-xs sm:text-sm max-w-[94vw]">
          <GitCompare size={16} className="text-indigo-300 shrink-0" />
          <span className="font-semibold truncate">
            {s.floatingComparePrefix} <strong>{compareItems.length}/4</strong>{" "}
            {s.floatingCompareSuffix}
          </span>
          <button
            onClick={() => setShowCompareModal(true)}
            className="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs transition shrink-0 cursor-pointer"
          >
            {s.floatingCompareOpen}
          </button>
          <button
            onClick={handleClearCompare}
            className="p-1 text-slate-400 hover:text-white rounded shrink-0 cursor-pointer"
            title={s.clearAllChips}
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Full Dossier Modal (when opened from Table view) */}
      {dossierTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setDossierTarget(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[92vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-print px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {s.dossierTitle}
              </h3>
              <button
                onClick={() => setDossierTarget(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto print-clean">
              <JournalVerificationCard
                item={dossierTarget}
                isCompared={compareKeys.has(getJournalKey(dossierTarget))}
                compareFull={compareItems.length >= 4}
                onToggleCompare={handleToggleCompare}
                isSaved={savedMap.has(getJournalKey(dossierTarget))}
                savedStatus={savedMap.get(getJournalKey(dossierTarget))?.submissionStatus}
                onToggleSave={handleToggleSave}
                onOpenTracker={setTrackerTarget}
                onOpenInsights={setInsightsTarget}
                criteria={criteria}
                languageMode={languageMode}
              />
            </div>
          </div>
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
          languageMode={languageMode}
        />
      )}

      {/* Personal Submission Tracker Modal */}
      {trackerTarget && (
        <JournalTrackerModal
          item={trackerTarget}
          existing={savedMap.get(getJournalKey(trackerTarget))}
          onSave={(data) => handleSaveTracker(trackerTarget, data)}
          onDelete={() => handleDeleteSavedKey(getJournalKey(trackerTarget))}
          onClose={() => setTrackerTarget(null)}
          languageMode={languageMode}
        />
      )}

      {/* Deep Insights Modal (OpenAlex + Crossref) */}
      {insightsTarget && (
        <JournalInsightsModal
          item={insightsTarget}
          onClose={() => setInsightsTarget(null)}
          languageMode={languageMode}
        />
      )}

      {/* Abstract Matcher Modal */}
      {showMatcherModal && (
        <JournalMatcherModal
          compareKeys={compareKeys}
          compareFull={compareItems.length >= 4}
          savedKeys={new Set(savedEntries.map((e) => e.key))}
          onToggleCompare={handleToggleCompare}
          onToggleSave={handleToggleSave}
          onOpenInsights={(item) => setInsightsTarget(item)}
          onClose={() => setShowMatcherModal(false)}
          languageMode={languageMode}
        />
      )}

      {/* Batch Verifier Modal */}
      {showBatchModal && (
        <JournalBatchModal
          languageMode={languageMode}
          onClose={() => setShowBatchModal(false)}
        />
      )}

      {/* Methodology & Data Provenance Modal */}
      {showMethodologyModal && (
        <JournalMethodologyModal
          languageMode={languageMode}
          onClose={() => setShowMethodologyModal(false)}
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
            <span>Loading Journal Verification Portal...</span>
          </div>
        </div>
      }
    >
      <JournalSearchContent />
    </Suspense>
  );
}
