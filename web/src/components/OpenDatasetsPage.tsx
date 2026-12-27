"use client";

import React, { useState, useEffect, useMemo, useRef, useDeferredValue, Suspense } from "react";
import Link from "next/link";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  Database,
  ExternalLink,
  Copy,
  Check,
  Calendar,
  LockOpen,
  ShieldCheck,
  KeyRound,
  Globe,
  Sun,
  Moon,
  ArrowLeft,
  Share2,
  Sparkles,
  BookOpen,
  QrCode,
  RefreshCw,
  Filter,
  Landmark,
  GraduationCap,
  HeartPulse,
  Scale,
  Layers,
  RotateCcw,
  Briefcase,
  Flag,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
} from "lucide-react";
import {
  DatasetsPayload,
  DatasetItem,
  DomainKey,
  AccessFilter,
  SortMode,
  DOMAIN_GROUPS,
  CAT_VI,
  CAT_ZH,
  getLocalizedDatasetDesc,
  filterAndScoreDatasets,
  getDomainForCategory,
  matchesAccessFilter,
  normVn,
} from "@/lib/datasets-helpers";

interface OpenDatasetsPageProps {
  initialData: DatasetsPayload;
}

function getHostname(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getAccessBadgeStyle(access: string | undefined, lang: SupportedLanguage): {
  tone: "emerald" | "blue" | "amber" | "slate";
  label: string;
} {
  if (!access || !access.trim()) {
    return {
      tone: "emerald",
      label: lang === "zh" ? "开放 / 免费" : lang === "en" ? "Open / Free" : "Mở / Miễn phí"
    };
  }
  const lower = access.toLowerCase();
  if (
    lower.includes("public") ||
    lower.includes("open") ||
    lower.includes("cc0") ||
    lower.includes("cc by")
  ) {
    return { tone: "emerald", label: access };
  }
  if (lower.includes("academic") || lower.includes("free") || lower.includes("research")) {
    return { tone: "blue", label: access };
  }
  return { tone: "amber", label: access };
}

function formatUpdatedDate(iso: string, lang: SupportedLanguage): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const locale = lang === "zh" ? "zh-CN" : lang === "en" ? "en-US" : "vi-VN";
    return d.toLocaleDateString(locale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  } catch {
    return iso;
  }
}

function buildPaginationRange(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("...");
  pages.push(total);
  return pages;
}

const DOMAIN_ICONS: Record<DomainKey, React.ReactNode> = {
  all: <Layers size={14} />,
  biz_mkt: <Briefcase size={14} />,
  vn_asean: <Flag size={14} />,
  econ_fin: <Landmark size={14} />,
  edu_soc: <GraduationCap size={14} />,
  health_env: <HeartPulse size={14} />,
  gov_repo: <Scale size={14} />,
};

const QUICK_SEARCH_SUGGESTIONS: Array<{
  vi: string;
  en: string;
  zh: string;
  queryEn: string;
}> = [
  { vi: "Marketing", en: "Marketing", zh: "市场营销", queryEn: "Marketing" },
  { vi: "Quản trị", en: "Management", zh: "企业管理", queryEn: "Management" },
  { vi: "Việt Nam", en: "Vietnam", zh: "越南", queryEn: "Vietnam" },
  { vi: "ESG", en: "ESG", zh: "ESG", queryEn: "ESG" },
  { vi: "Khởi nghiệp", en: "Entrepreneurship", zh: "创业", queryEn: "Entrepreneurship" },
  { vi: "Tài chính", en: "Finance", zh: "金融", queryEn: "Finance" },
  { vi: "Tiền lương", en: "Education", zh: "教育", queryEn: "Education" },
  { vi: "Biến đổi khí hậu", en: "Climate", zh: "气候变化", queryEn: "Climate" },
  { vi: "Giáo dục", en: "Replication", zh: "复现数据", queryEn: "Replication" },
];

const COLLAPSED_TOPICS_LIMIT = 10;

const ACCESS_FILTER_OPTIONS: {
  key: AccessFilter;
  label_vi: string;
  label_en: string;
  label_zh: string;
}[] = [
  { key: "all", label_vi: "Tất cả", label_en: "All", label_zh: "全部" },
  { key: "direct_public", label_vi: "Tải trực tiếp", label_en: "Direct open", label_zh: "直接下载" },
  { key: "has_api", label_vi: "Có API / Bulk", label_en: "API / Bulk", label_zh: "API / 批量" },
  { key: "academic_reg", label_vi: "Đăng ký học thuật", label_en: "Academic reg.", label_zh: "学术注册" },
];

function OpenDatasetsContent({ initialData }: OpenDatasetsPageProps) {
  const searchParams = useSearchParams();

  const [catalog, setCatalog] = useState<DatasetsPayload>(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDomain, setActiveDomain] = useState<DomainKey>("all");
  const [activeCat, setActiveCat] = useState<string>("all");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyVietnam, setOnlyVietnam] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>("relevance");
  const [topicQuery, setTopicQuery] = useState("");
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [openSections, setOpenSections] = useState({
    criteria: true,
    domains: true,
    topics: true,
  });

  const toggleSection = (key: "criteria" | "domains" | "topics") => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(12);

  const { lang: siteLang, setLanguage: setSiteLanguage, tx, localizePath } = useLanguage();
  const languageMode: "vi" | "en" | "zh" = siteLang;
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsTopRef = useRef<HTMLDivElement>(null);
  const isEn = languageMode !== "vi";
  const isZh = languageMode === "zh";

  // Đồng bộ Theme từ localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsDarkMode(initDocumentTheme());
    }
  }, []);

  // Đọc URL query params lần đầu (?q=...&cat=...&domain=...&access=...&q1=1&vn=1)
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const cat = searchParams.get("cat") || "all";
    const dom = (searchParams.get("domain") || "all") as DomainKey;
    const access = (searchParams.get("access") || "all") as AccessFilter;
    const q1 = searchParams.get("q1");
    const vn = searchParams.get("vn");

    const validDomains: DomainKey[] = [
      "all",
      "biz_mkt",
      "vn_asean",
      "econ_fin",
      "edu_soc",
      "health_env",
      "gov_repo",
    ];
    const validAccess: AccessFilter[] = ["all", "direct_public", "has_api", "academic_reg"];

    if (q) setSearchTerm(q);
    if (cat && cat !== "all") {
      setActiveCat(cat);
      setActiveDomain(getDomainForCategory(cat));
    } else if (validDomains.includes(dom)) {
      setActiveDomain(dom);
    }
    if (validAccess.includes(access)) setAccessFilter(access);
    if (q1 === "1") setOnlyFeatured(true);
    if (vn === "1") setOnlyVietnam(true);
  }, [searchParams]);

  // Reset về trang 1 mỗi khi bộ lọc hoặc từ khóa thay đổi
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeDomain, activeCat, accessFilter, onlyFeatured, onlyVietnam, sortBy, pageSize]);

  // Đồng bộ state lọc lên URL (/data?...)
  const syncUrlParams = (next: {
    q?: string;
    domain?: DomainKey;
    cat?: string;
    access?: AccessFilter;
    q1?: boolean;
    vn?: boolean;
  }) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (next.domain && next.domain !== "all") params.set("domain", next.domain);
    if (next.cat && next.cat !== "all") params.set("cat", next.cat);
    if (next.access && next.access !== "all") params.set("access", next.access);
    if (next.q1) params.set("q1", "1");
    if (next.vn) params.set("vn", "1");
    if (next.q && next.q.trim()) params.set("q", next.q.trim());
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/data?${qs}` : "/data");
  };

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

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/datasets");
      if (res.ok) {
        const fresh: DatasetsPayload = await res.json();
        if (fresh && Array.isArray(fresh.items) && fresh.items.length > 0) {
          setCatalog(fresh);
        }
      }
    } catch (err) {
      console.error("Không thể làm mới danh mục dữ liệu:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const currentUrlState = (overrides: Partial<{
    q: string;
    domain: DomainKey;
    cat: string;
    access: AccessFilter;
    q1: boolean;
    vn: boolean;
  }>) => ({
    q: overrides.q ?? searchTerm,
    domain: overrides.domain ?? activeDomain,
    cat: overrides.cat ?? activeCat,
    access: overrides.access ?? accessFilter,
    q1: overrides.q1 ?? onlyFeatured,
    vn: overrides.vn ?? onlyVietnam,
  });

  const handleDomainSelect = (domain: DomainKey) => {
    setActiveDomain(domain);
    setActiveCat("all");
    setTopicQuery("");
    setShowAllTopics(false);
    syncUrlParams(currentUrlState({ domain, cat: "all" }));
  };

  const handleCategorySelect = (catKey: string) => {
    const nextCat = activeCat === catKey ? "all" : catKey;
    setActiveCat(nextCat);
    syncUrlParams(currentUrlState({ cat: nextCat }));
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    syncUrlParams(currentUrlState({ q: value }));
  };

  const handleToggleFeatured = () => {
    const next = !onlyFeatured;
    setOnlyFeatured(next);
    syncUrlParams(currentUrlState({ q1: next }));
  };

  const handleToggleVietnam = () => {
    const next = !onlyVietnam;
    setOnlyVietnam(next);
    syncUrlParams(currentUrlState({ vn: next }));
  };

  const handleAccessChange = (next: AccessFilter) => {
    setAccessFilter(next);
    syncUrlParams(currentUrlState({ access: next }));
  };

  const handleQuickSearch = (keyword: string) => {
    setSearchTerm(keyword);
    setActiveDomain("all");
    setActiveCat("all");
    setOnlyFeatured(false);
    setOnlyVietnam(false);
    setAccessFilter("all");
    setTopicQuery("");
    syncUrlParams({ q: keyword, domain: "all", cat: "all", access: "all", q1: false, vn: false });
    inputRef.current?.focus();
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setActiveDomain("all");
    setActiveCat("all");
    setAccessFilter("all");
    setOnlyFeatured(false);
    setOnlyVietnam(false);
    setTopicQuery("");
    setSortBy("relevance");
    setCurrentPage(1);
    syncUrlParams({});
    inputRef.current?.focus();
  };

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    if (resultsTopRef.current) {
      resultsTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyItemUrl = (url: string) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl((prev) => (prev === url ? null : prev)), 1800);
    }
  };

  const handleCopyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2000);
    }
  };

  const deferredSearchTerm = useDeferredValue(searchTerm);

  // Tập dữ liệu đã lọc theo từ khóa + Q1 + VN + Quyền truy cập (chưa áp dụng domain/cat) để tính faceted counts động
  const facetBaseItems = useMemo(() => {
    return filterAndScoreDatasets(catalog.items, {
      domain: "all",
      cat: "all",
      query: deferredSearchTerm,
      accessFilter,
      onlyFeatured,
      onlyVietnam,
      sortBy: "relevance",
    });
  }, [catalog.items, deferredSearchTerm, accessFilter, onlyFeatured, onlyVietnam]);

  // Số đếm động cho từng nhóm ngành
  const domainCounts = useMemo(() => {
    const counts: Record<DomainKey, number> = {
      all: facetBaseItems.length,
      biz_mkt: 0,
      vn_asean: 0,
      econ_fin: 0,
      edu_soc: 0,
      health_env: 0,
      gov_repo: 0,
    };
    for (const item of facetBaseItems) {
      const dom = getDomainForCategory(item.cat_key);
      counts[dom] = (counts[dom] || 0) + 1;
      if (item.has_vietnam && dom !== "vn_asean") {
        counts.vn_asean += 1;
      }
    }
    return counts;
  }, [facetBaseItems]);

  // Tập dữ liệu đã lọc theo domain + từ khóa + Q1 + VN + Access (dùng đếm chủ đề động)
  const topicFacetItems = useMemo(() => {
    return filterAndScoreDatasets(catalog.items, {
      domain: activeDomain,
      cat: "all",
      query: searchTerm,
      accessFilter,
      onlyFeatured,
      onlyVietnam,
      sortBy: "relevance",
    });
  }, [catalog.items, activeDomain, searchTerm, accessFilter, onlyFeatured, onlyVietnam]);

  // Số đếm động cho từng điều kiện truy cập
  const accessCounts = useMemo(() => {
    const base = filterAndScoreDatasets(catalog.items, {
      domain: activeDomain,
      cat: activeCat,
      query: searchTerm,
      onlyFeatured,
      onlyVietnam,
      sortBy: "relevance",
    });
    return {
      all: base.length,
      direct_public: base.filter((it) => matchesAccessFilter(it, "direct_public")).length,
      has_api: base.filter((it) => matchesAccessFilter(it, "has_api")).length,
      academic_reg: base.filter((it) => matchesAccessFilter(it, "academic_reg")).length,
    };
  }, [catalog.items, activeDomain, activeCat, searchTerm, onlyFeatured, onlyVietnam]);

  // Danh sách chủ đề hiển thị theo nhóm ngành & tìm nhanh chủ đề
  const visibleCategories = useMemo(() => {
    const liveCatCounts = new Map<string, number>();
    for (const it of topicFacetItems) {
      liveCatCounts.set(it.cat_key, (liveCatCounts.get(it.cat_key) || 0) + 1);
    }

    const domCfg = DOMAIN_GROUPS.find((d) => d.key === activeDomain);
    let list =
      activeDomain === "all" || activeDomain === "vn_asean"
        ? catalog.categories
        : catalog.categories.filter((c) => domCfg?.categories.includes(c.key));

    // Khi đang ở vn_asean hoặc đang lọc sâu, ưu tiên hiện chủ đề còn kết quả
    const isNarrowing =
      activeDomain === "vn_asean" ||
      searchTerm.trim().length > 0 ||
      onlyFeatured ||
      onlyVietnam ||
      accessFilter !== "all";

    list = list
      .map((c) => ({ ...c, count: liveCatCounts.get(c.key) || 0 }))
      .filter((c) => (isNarrowing ? c.count > 0 || c.key === activeCat : true));

    const tNorm = normVn(topicQuery);
    if (tNorm) {
      list = list.filter((c) => {
        const vi = normVn(c.name_vi || CAT_VI[c.key] || "");
        const en = normVn(c.name || "");
        return vi.includes(tNorm) || en.includes(tNorm) || c.key.includes(tNorm);
      });
    }

    return list.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [
    catalog.categories,
    topicFacetItems,
    activeDomain,
    activeCat,
    topicQuery,
    searchTerm,
    onlyFeatured,
    onlyVietnam,
    accessFilter,
  ]);

  // Rút gọn danh sách chip chủ đề khi ở chế độ "Tất cả" và chưa gõ tìm chủ đề
  const displayedCategories = useMemo(() => {
    if (
      showAllTopics ||
      topicQuery.trim().length > 0 ||
      activeDomain !== "all" ||
      visibleCategories.length <= COLLAPSED_TOPICS_LIMIT
    ) {
      return visibleCategories;
    }
    const sliced = visibleCategories.slice(0, COLLAPSED_TOPICS_LIMIT);
    if (activeCat !== "all" && !sliced.some((c) => c.key === activeCat)) {
      const activeObj = visibleCategories.find((c) => c.key === activeCat);
      if (activeObj) sliced.push(activeObj);
    }
    return sliced;
  }, [visibleCategories, showAllTopics, topicQuery, activeDomain, activeCat]);

  const hiddenTopicsCount = Math.max(0, visibleCategories.length - displayedCategories.length);

  // Kết quả lọc & chấm điểm song ngữ tức thì
  const filteredItems = useMemo(() => {
    return filterAndScoreDatasets(catalog.items, {
      domain: activeDomain,
      cat: activeCat,
      query: searchTerm,
      accessFilter,
      onlyFeatured,
      onlyVietnam,
      sortBy,
    });
  }, [
    catalog.items,
    activeDomain,
    activeCat,
    searchTerm,
    accessFilter,
    onlyFeatured,
    onlyVietnam,
    sortBy,
  ]);

  // Tính phân trang
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, filteredItems.length);
  const paginatedItems = useMemo(
    () => filteredItems.slice(startIdx, endIdx),
    [filteredItems, startIdx, endIdx]
  );
  const paginationRange = useMemo(
    () => buildPaginationRange(safePage, totalPages),
    [safePage, totalPages]
  );

  const featuredCount = useMemo(
    () => catalog.items.filter((i) => i.featured).length,
    [catalog.items]
  );
  const vietnamCount = useMemo(
    () => catalog.items.filter((i) => i.has_vietnam || i.cat_key === "vietnam_and_asean").length,
    [catalog.items]
  );

  const activeFilterCount =
    (activeDomain !== "all" ? 1 : 0) +
    (activeCat !== "all" ? 1 : 0) +
    (searchTerm.trim().length > 0 ? 1 : 0) +
    (accessFilter !== "all" ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (onlyVietnam ? 1 : 0);

  const hasActiveFilter = activeFilterCount > 0;

  return (
    <div
      className={
        isDarkMode
          ? "dark min-h-screen bg-[#070B14] text-slate-100"
          : "min-h-screen bg-slate-50 text-slate-900"
      }
    >
      {/* 1. UNIFIED SITE HEADER */}
      <SiteHeader
        languageMode={siteLang}
        onToggleLanguage={handleToggleLanguage}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* 2. BODY CHÍNH */}
      <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-7 space-y-5">
        {/* Hero Banner (Gọn gàng hơn để người dùng thấy bộ lọc & kết quả ngay) */}
        <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-white rounded-2xl p-5 sm:p-7 shadow-xl relative overflow-hidden border border-emerald-800/40">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-4xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                <Sparkles size={13} className="text-amber-400" />
                <span>
                  {tx({
                    vi: "Thư viện Dữ liệu Thứ cấp Mở chuẩn Q1 — Quản trị, Marketing, Kinh tế & Xã hội",
                    en: "Curated Q1 Empirical Data + Open Social Science Catalog",
                    zh: "Q1 精选二手开放数据库 — 管理、营销、经济与社会科学",
                  })}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
                {tx({
                  vi: `Tra cứu ${catalog.total} Bộ Dữ liệu Mở cho Nghiên cứu Khoa học & Luận án`,
                  en: `Explore ${catalog.total} Free Research Datasets Across 6 Domains`,
                  zh: `检索 ${catalog.total} 个覆盖六大领域的免费科研开放数据集`,
                })}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {tx({
                  vi: "Kết hợp nguồn dữ liệu quốc tế (Todd Jones) cùng bộ tuyển chọn Q1 cho Quản trị, Marketing, Hành vi tiêu dùng, Tài chính định lượng (Fama-French, WBES, WMS, ResearchBox, Amazon Reviews) và dữ liệu Việt Nam – ASEAN (PCI, PAPI, UNU-WIDER SME, GSO).",
                  en: "Search across Business, Management, Marketing, Consumer Behavior, Economics, Public Policy, and Vietnam/ASEAN empirical datasets.",
                  zh: "整合国际权威来源（Todd Jones）与 Q1 精选数据集，涵盖管理、营销、消费者行为、定量金融（Fama-French、WBES、WMS、ResearchBox、Amazon Reviews）及越南/东盟（PCI、PAPI、UNU-WIDER SME、GSO）数据。",
                })}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-200">
                <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10">
                  📊 <strong>{catalog.total}</strong> {tx({ vi: "Bộ dữ liệu", en: "Datasets", zh: "个数据集" })}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-200">
                  ⭐ <strong>{featuredCount}</strong> {tx({ vi: "Tuyển chọn Q1", en: "Q1 Curated", zh: "Q1 精选" })}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/30 text-rose-200">
                  🇻🇳 <strong>{vietnamCount}</strong> {tx({ vi: "Có dữ liệu VN", en: "Vietnam Coverage", zh: "含越南数据" })}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-teal-500/20 border border-teal-400/30 text-teal-200">
                  🏷️ <strong>{catalog.categories.length}</strong> {tx({ vi: "Chủ đề", en: "Topics", zh: "个主题" })}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={handleRefreshData}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs text-emerald-200 font-semibold transition cursor-pointer disabled:opacity-50"
              >
                <RefreshCw size={13} className={isRefreshing ? "animate-spin" : ""} />
                <span>
                  {isRefreshing
                    ? tx({ vi: "Đang đồng bộ...", en: "Syncing...", zh: "正在同步..." })
                    : tx({
                        vi: `Đồng bộ (${formatUpdatedDate(catalog.updated_at, "vi")})`,
                        en: `Updated ${formatUpdatedDate(catalog.updated_at, "en")}`,
                        zh: `更新于 ${formatUpdatedDate(catalog.updated_at, "zh")}`,
                      })}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. BỐ CỤC 2 CỘT: SIDEBAR BỘ LỌC BÊN TRÁI + KHU VỰC TÌM KIẾM & KẾT QUẢ BÊN PHẢI */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Nút bật/tắt bộ lọc trên mobile/tablet */}
          <div className="w-full lg:hidden flex items-center justify-between gap-2">
            <button
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="flex-1 flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-2xs cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Filter size={15} className="text-emerald-600 dark:text-emerald-400" />
                <span>{tx({ vi: "Bộ lọc Ngành & Chủ đề", en: "Filters & Topics", zh: "领域与主题筛选" })}</span>
                {hasActiveFilter && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold">
                    {filteredItems.length}
                  </span>
                )}
              </span>
              {mobileFiltersOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {hasActiveFilter && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>{tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}</span>
              </button>
            )}
          </div>

          {/* SIDEBAR TRÁI: BỘ LỌC NGÀNH, TIÊU CHÍ, TRUY CẬP & CHỦ ĐỀ (CUỘN ĐỘC LẬP) */}
          <aside
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } lg:block w-full lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-5.75rem)] lg:overflow-y-auto lg:pr-1`}
          >
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              {/* Header Sidebar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                  <Filter size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Bộ lọc dữ liệu", en: "Filter Datasets", zh: "数据集筛选" })}</span>
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-emerald-600 text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                {hasActiveFilter && (
                  <button
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 transition cursor-pointer"
                  >
                    <RotateCcw size={11} />
                    <span>{tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}</span>
                  </button>
                )}
              </div>

              {/* 1. Tiêu chí nổi bật & Điều kiện truy cập */}
              <div className="space-y-2.5">
                <button
                  onClick={() => toggleSection("criteria")}
                  className="w-full flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer"
                >
                  <span>{tx({ vi: "Tiêu chí & Truy cập", en: "Criteria & Access", zh: "筛选条件与访问权限" })}</span>
                  {openSections.criteria ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>

                {openSections.criteria && (
                  <div className="space-y-3 pt-0.5">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        onClick={handleToggleFeatured}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          onlyFeatured
                            ? "bg-amber-500 text-white border-amber-500 shadow-2xs"
                            : "bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/70 hover:bg-amber-100 dark:hover:bg-amber-950/60"
                        }`}
                      >
                        <Star size={12} className={onlyFeatured ? "fill-white" : ""} />
                        <span>{tx({ vi: "Tuyển chọn Q1", en: "Q1 Curated", zh: "Q1 精选" })}</span>
                      </button>

                      <button
                        onClick={handleToggleVietnam}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          onlyVietnam
                            ? "bg-rose-600 text-white border-rose-600 shadow-2xs"
                            : "bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-800/70 hover:bg-rose-100 dark:hover:bg-rose-950/60"
                        }`}
                      >
                        <span>🇻🇳</span>
                        <span>{tx({ vi: "Có dữ liệu VN", en: "Vietnam Data", zh: "含越南数据" })}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {ACCESS_FILTER_OPTIONS.map((opt) => {
                        const active = accessFilter === opt.key;
                        const cnt = accessCounts[opt.key];
                        return (
                          <button
                            key={opt.key}
                            onClick={() => handleAccessChange(opt.key)}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border transition flex items-center justify-between gap-1 cursor-pointer ${
                              active
                                ? "bg-emerald-600 text-white border-emerald-600 font-semibold shadow-2xs"
                                : "bg-slate-50/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700"
                            }`}
                          >
                            <span className="truncate">
                              {tx({ vi: opt.label_vi, en: opt.label_en, zh: opt.label_zh })}
                            </span>
                            <span
                              className={`text-[10px] font-mono px-1 rounded ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "text-slate-400 dark:text-slate-500"
                              }`}
                            >
                              {cnt}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Nhóm ngành nghiên cứu (Faceted counts động) */}
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  onClick={() => toggleSection("domains")}
                  className="w-full flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer"
                >
                  <span>{tx({ vi: "Nhóm ngành nghiên cứu", en: "Research Domains", zh: "研究领域分组" })}</span>
                  {openSections.domains ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>

                {openSections.domains && (
                  <div className="space-y-1 pt-0.5">
                    {DOMAIN_GROUPS.map((dom) => {
                      const active = activeDomain === dom.key;
                      const count = domainCounts[dom.key] || 0;
                      const isZero = count === 0 && !active;
                      return (
                        <button
                          key={dom.key}
                          onClick={() => handleDomainSelect(dom.key)}
                          className={`w-full px-3 py-2 rounded-xl text-left border transition flex items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                              : isZero
                                ? "bg-slate-50/40 dark:bg-slate-900/20 text-slate-400 dark:text-slate-600 border-transparent opacity-60 hover:opacity-100"
                                : "bg-slate-50/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 border-transparent hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50/50 dark:hover:bg-slate-800/70"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={
                                active
                                  ? "text-emerald-100 shrink-0"
                                  : isZero
                                    ? "text-slate-400 dark:text-slate-600 shrink-0"
                                    : "text-emerald-600 dark:text-emerald-400 shrink-0"
                              }
                            >
                              {DOMAIN_ICONS[dom.key]}
                            </span>
                            <span className="text-xs font-semibold truncate">
                              {tx({ vi: dom.short_vi, en: dom.short_en, zh: dom.short_zh })}
                            </span>
                          </div>
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold shrink-0 ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3. Chủ đề chuyên sâu (Có ô tìm nhanh trong 47 chủ đề) */}
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleSection("topics")}
                    className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer"
                  >
                    <span>
                      {tx({
                        vi: `Chủ đề (${visibleCategories.length})`,
                        en: `Topics (${visibleCategories.length})`,
                        zh: `主题 (${visibleCategories.length})`,
                      })}
                    </span>
                    {openSections.topics ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                  {activeCat !== "all" && (
                    <button
                      onClick={() => handleCategorySelect("all")}
                      className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      {tx({ vi: "Tất cả", en: "All", zh: "全部" })}
                    </button>
                  )}
                </div>

                {openSections.topics && (
                  <div className="space-y-2 pt-0.5">
                    {/* Ô tìm nhanh chủ đề */}
                    <div className="relative">
                      <Search
                        size={12}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />
                      <input
                        type="text"
                        value={topicQuery}
                        onChange={(e) => setTopicQuery(e.target.value)}
                        placeholder={tx({ vi: "Tìm nhanh chủ đề...", en: "Filter topics...", zh: "快速筛选主题..." })}
                        className="w-full pl-7 pr-7 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                      {topicQuery && (
                        <button
                          onClick={() => setTopicQuery("")}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                          title="Xóa tìm chủ đề"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>

                    <div className="space-y-1 max-h-[280px] overflow-y-auto pr-1">
                      <button
                        onClick={() => handleCategorySelect("all")}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center justify-between cursor-pointer ${
                          activeCat === "all"
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white"
                            : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400"
                        }`}
                      >
                        <span>{tx({ vi: "Tất cả chủ đề", en: "All Topics", zh: "全部主题" })}</span>
                        <span className="text-[10px] font-mono opacity-80">
                          {visibleCategories.length}
                        </span>
                      </button>

                      {displayedCategories.map((cat) => {
                        const isSelected = activeCat === cat.key;
                        const label = tx({
                          vi: cat.name_vi || CAT_VI[cat.key] || cat.name,
                          en: cat.name,
                          zh: CAT_ZH[cat.key] || cat.name,
                        });
                        return (
                          <button
                            key={cat.key}
                            onClick={() => handleCategorySelect(cat.key)}
                            title={`${cat.name_vi || CAT_VI[cat.key] || cat.name} — ${cat.name}`}
                            className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium border transition flex items-center justify-between gap-2 text-left cursor-pointer ${
                              isSelected
                                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs font-semibold"
                                : "bg-slate-50/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 border-transparent hover:border-emerald-300 dark:hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-300"
                            }`}
                          >
                            <span className="truncate">{label}</span>
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.2 rounded shrink-0 ${
                                isSelected
                                  ? "bg-white/20 text-white"
                                  : "bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              {cat.count}
                            </span>
                          </button>
                        );
                      })}

                      {visibleCategories.length === 0 && (
                        <div className="py-3 text-center text-[11px] text-slate-400">
                          {tx({ vi: "Không có chủ đề phù hợp", en: "No matching topic", zh: "未找到匹配主题" })}
                        </div>
                      )}
                    </div>

                    {hiddenTopicsCount > 0 && (
                      <button
                        onClick={() => setShowAllTopics(true)}
                        className="w-full py-1.5 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span>
                          {tx({
                            vi: `Xem thêm (+${hiddenTopicsCount} chủ đề)`,
                            en: `+${hiddenTopicsCount} more topics`,
                            zh: `展开更多 (+${hiddenTopicsCount} 个主题)`,
                          })}
                        </span>
                        <ChevronDown size={13} />
                      </button>
                    )}

                    {showAllTopics &&
                      !topicQuery.trim() &&
                      activeDomain === "all" &&
                      visibleCategories.length > COLLAPSED_TOPICS_LIMIT && (
                        <button
                          onClick={() => setShowAllTopics(false)}
                          className="w-full py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>{tx({ vi: "Thu gọn chủ đề", en: "Show less", zh: "收起主题" })}</span>
                          <ChevronUp size={13} />
                        </button>
                      )}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* CỘT PHẢI: THANH TÌM KIẾM + KẾT QUẢ PHÂN TRANG */}
          <div className="flex-1 min-w-0 w-full space-y-5">
            {/* Ô tìm kiếm song ngữ Việt-Anh + Gợi ý nhanh */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="relative flex items-center">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={tx({
                    vi: "Tìm nhanh song ngữ Việt–Anh (vd: marketing, quản trị, Việt Nam, ESG, khởi nghiệp, tài chính, hành vi tiêu dùng, PCI)...",
                    en: "Search by dataset name, domain, or keyword (e.g., marketing, ESG, Vietnam, Fama-French, WBES, climate)...",
                    zh: "按数据集名称、研究领域或关键词检索（如 marketing、ESG、Vietnam、Fama-French、WBES、climate）...",
                  })}
                  className="w-full pl-12 pr-12 py-3 text-sm sm:text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/90 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition shadow-inner"
                />
                {searchTerm && (
                  <button
                    onClick={() => handleSearchChange("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
                    title="Xóa từ khóa"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium mr-1">
                  {tx({ vi: "Tìm nhanh:", en: "Popular:", zh: "热门检索：" })}
                </span>
                {QUICK_SEARCH_SUGGESTIONS.map((kw) => {
                  const displayLabel = tx({ vi: kw.vi, en: kw.en, zh: kw.zh });
                  const searchQuery = languageMode === "vi" ? kw.vi : kw.queryEn;
                  return (
                    <button
                      key={kw.queryEn}
                      onClick={() => handleQuickSearch(searchQuery)}
                      className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 transition cursor-pointer"
                    >
                      {displayLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. THANH TRẠNG THÁI, BỘ LỌC ĐANG BẬT, SẮP XẾP & PHÂN TRANG ĐẦU DANH SÁCH */}
            <section ref={resultsTopRef} className="space-y-4 scroll-mt-20">
              {/* Thanh chip bộ lọc đang áp dụng (Active Filter Chips) */}
              {hasActiveFilter && (
                <div className="flex flex-wrap items-center gap-1.5 px-1">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mr-1">
                    {tx({ vi: "Đang lọc:", en: "Active filters:", zh: "当前筛选：" })}
                  </span>

                  {searchTerm.trim() && (
                    <button
                      onClick={() => handleSearchChange("")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                    >
                      <span>&ldquo;{searchTerm.trim()}&rdquo;</span>
                      <X size={11} />
                    </button>
                  )}

                  {activeDomain !== "all" && (
                    <button
                      onClick={() => handleDomainSelect("all")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
                    >
                      <span>
                        {tx({
                          vi: DOMAIN_GROUPS.find((d) => d.key === activeDomain)?.short_vi || "",
                          en: DOMAIN_GROUPS.find((d) => d.key === activeDomain)?.short_en || "",
                          zh: DOMAIN_GROUPS.find((d) => d.key === activeDomain)?.short_zh || "",
                        })}
                      </span>
                      <X size={11} />
                    </button>
                  )}

                  {activeCat !== "all" && (
                    <button
                      onClick={() => handleCategorySelect("all")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800 hover:bg-teal-100 transition cursor-pointer"
                    >
                      <span>
                        {tx({
                          vi: CAT_VI[activeCat] || activeCat,
                          en: catalog.categories.find((c) => c.key === activeCat)?.name || activeCat,
                          zh: CAT_ZH[activeCat] || activeCat,
                        })}
                      </span>
                      <X size={11} />
                    </button>
                  )}

                  {onlyFeatured && (
                    <button
                      onClick={handleToggleFeatured}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800 hover:bg-amber-100 transition cursor-pointer"
                    >
                      <span>⭐ {tx({ vi: "Tuyển chọn Q1", en: "Q1 Curated", zh: "Q1 精选" })}</span>
                      <X size={11} />
                    </button>
                  )}

                  {onlyVietnam && (
                    <button
                      onClick={handleToggleVietnam}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800 hover:bg-rose-100 transition cursor-pointer"
                    >
                      <span>🇻🇳 {tx({ vi: "Có dữ liệu VN", en: "Vietnam Data", zh: "含越南数据" })}</span>
                      <X size={11} />
                    </button>
                  )}

                  {accessFilter !== "all" && (
                    <button
                      onClick={() => handleAccessChange("all")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800 hover:bg-blue-100 transition cursor-pointer"
                    >
                      <span>
                        {tx({
                          vi: ACCESS_FILTER_OPTIONS.find((o) => o.key === accessFilter)?.label_vi || "",
                          en: ACCESS_FILTER_OPTIONS.find((o) => o.key === accessFilter)?.label_en || "",
                          zh: ACCESS_FILTER_OPTIONS.find((o) => o.key === accessFilter)?.label_zh || "",
                        })}
                      </span>
                      <X size={11} />
                    </button>
                  )}

                  <button
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <RotateCcw size={11} />
                    <span>{tx({ vi: "Xóa tất cả", en: "Clear all", zh: "清空全部" })}</span>
                  </button>
                </div>
              )}

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              {filteredItems.length > 0 ? (
                <>
                  {tx({ vi: "Đang xem ", en: "Showing ", zh: "当前显示 " })}
                  <strong className="text-slate-900 dark:text-white font-bold">
                    {startIdx + 1}–{endIdx}
                  </strong>
                  {tx({ vi: " trong ", en: " of ", zh: " / " })}
                  <strong className="text-slate-900 dark:text-white font-bold">
                    {filteredItems.length}
                  </strong>
                  {tx({ vi: " bộ dữ liệu", en: " datasets", zh: " 个数据集" })}
                  {totalPages > 1 && (
                    <span className="ml-2 text-xs text-slate-400 dark:text-slate-500 font-mono">
                      ({tx({ vi: "Trang", en: "Page", zh: "第" })} {safePage}/{totalPages})
                    </span>
                  )}
                </>
              ) : (
                <span>{tx({ vi: "Không có bộ dữ liệu phù hợp", en: "0 matching datasets", zh: "未找到匹配的数据集" })}</span>
              )}
            </div>

            {/* Điều khiển Sắp xếp & Số lượng mỗi trang */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800">
                <ArrowUpDown size={13} className="text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="bg-transparent text-slate-700 dark:text-slate-200 font-medium focus:outline-none cursor-pointer"
                  aria-label={tx({ vi: "Sắp xếp kết quả", en: "Sort results", zh: "排序方式" })}
                >
                  <option value="relevance" className="dark:bg-slate-900">
                    {tx({ vi: "Sắp xếp: Nổi bật / Phù hợp", en: "Sort: Featured / Relevance", zh: "排序：精选 / 相关度" })}
                  </option>
                  <option value="vietnam_first" className="dark:bg-slate-900">
                    {tx({ vi: "Sắp xếp: Ưu tiên Việt Nam", en: "Sort: Vietnam Data First", zh: "排序：越南数据优先" })}
                  </option>
                  <option value="az" className="dark:bg-slate-900">
                    {tx({ vi: "Sắp xếp: Tên A → Z", en: "Sort: Name A → Z", zh: "排序：名称 A → Z" })}
                  </option>
                </select>
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800">
                <span className="text-slate-400 px-1">{tx({ vi: "Hiển thị:", en: "Per page:", zh: "每页：" })}</span>
                {[12, 24, 36].map((size) => (
                  <button
                    key={size}
                    onClick={() => setPageSize(size)}
                    className={`px-2 py-0.5 rounded font-mono font-semibold transition cursor-pointer ${
                      pageSize === size
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. LƯỚI THẺ DỮ LIỆU (ĐÃ PHÂN TRANG) */}
          {paginatedItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 sm:gap-5">
                {paginatedItems.map((item: DatasetItem, idx: number) => {
                  const accessBadge = getAccessBadgeStyle(item.access, languageMode);
                  const hostname = getHostname(item.url);
                  const isCopied = copiedUrl === item.url;
                  const catLabelVi = item.cat_vi || CAT_VI[item.cat_key] || item.cat;
                  const catLabelZh = CAT_ZH[item.cat_key] || item.cat;
                  const catDisplay = tx({ vi: catLabelVi, en: item.cat, zh: catLabelZh });

                  const badgeColors = {
                    emerald:
                      "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800",
                    blue: "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800",
                    amber:
                      "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800",
                    slate:
                      "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
                  }[accessBadge.tone];

                  return (
                    <article
                      key={`${item.cat_key}-${item.name}-${startIdx + idx}`}
                      className="group flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200/90 dark:border-slate-800 hover:border-emerald-400/80 dark:hover:border-emerald-600/80 shadow-xs hover:shadow-md transition-all duration-200"
                    >
                      <div className="space-y-3">
                        {/* Top Badges: Chủ đề + Q1 / VN + Năm */}
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              onClick={() => handleCategorySelect(item.cat_key)}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 hover:text-emerald-800 dark:hover:text-emerald-300 transition cursor-pointer"
                              title={tx({
                                vi: `${catLabelVi} (${item.cat})`,
                                en: item.cat,
                                zh: `${catLabelZh} (${item.cat})`,
                              })}
                            >
                              <span>{catDisplay}</span>
                            </button>

                            {item.featured && (
                              <span
                                className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/70"
                                title="Nguồn dữ liệu chuẩn Q1 nổi bật"
                              >
                                <Star size={10} className="fill-amber-500 text-amber-500" />
                                <span>Q1 Pick</span>
                              </span>
                            )}

                            {(item.has_vietnam || item.cat_key === "vietnam_and_asean") && (
                              <span
                                className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/70"
                                title="Có dữ liệu về Việt Nam"
                              >
                                <span>🇻🇳 VN</span>
                              </span>
                            )}
                          </div>

                          {item.years && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70">
                              <Calendar size={11} />
                              <span className="truncate max-w-[130px]" title={item.years}>
                                {item.years}
                              </span>
                            </span>
                          )}
                        </div>

                        {/* Tên bộ dữ liệu */}
                        <div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition leading-snug inline-flex items-start gap-1.5"
                          >
                            <span>{item.name}</span>
                          </a>
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">
                            {!isEn && <span>{item.cat} • </span>}
                            <span className="font-mono">{hostname}</span>
                          </div>
                        </div>

                        {/* Mô tả */}
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
                          {getLocalizedDatasetDesc(item, languageMode)}
                        </p>
                      </div>

                      {/* Footer thẻ */}
                      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                        <div
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium max-w-full ${badgeColors}`}
                          title={accessBadge.label}
                        >
                          {accessBadge.tone === "emerald" ? (
                            <LockOpen size={12} className="shrink-0" />
                          ) : accessBadge.tone === "blue" ? (
                            <ShieldCheck size={12} className="shrink-0" />
                          ) : (
                            <KeyRound size={12} className="shrink-0" />
                          )}
                          <span className="truncate">{accessBadge.label}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition shadow-2xs"
                          >
                            <span>{tx({ vi: "Mở nguồn dữ liệu", en: "Open Source", zh: "访问数据源" })}</span>
                            <ExternalLink size={13} />
                          </a>

                          <button
                            onClick={() => handleCopyItemUrl(item.url)}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium transition cursor-pointer shrink-0"
                            title="Sao chép đường dẫn nguồn dữ liệu"
                          >
                            {isCopied ? (
                              <>
                                <Check size={13} className="text-emerald-500" />
                                <span className="text-emerald-600 dark:text-emerald-400">
                                  {tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })}
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy size={13} />
                                <span>{tx({ vi: "Copy link", en: "Copy", zh: "复制链接" })}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* THANH PHÂN TRANG (PAGINATION BAR) */}
              {totalPages > 1 && (
                <nav
                  aria-label="Phân trang Kho Dữ liệu Mở"
                  className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/80 dark:border-slate-800"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {tx({ vi: "Trang ", en: "Page ", zh: "第 " })}
                    <strong className="text-slate-900 dark:text-white">{safePage}</strong>
                    {" / "}
                    <strong>{totalPages}</strong>
                    {" • "}
                    <span>
                      {startIdx + 1}–{endIdx} / {filteredItems.length}{" "}
                      {tx({ vi: "bộ dữ liệu", en: "datasets", zh: "个数据集" })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                      disabled={safePage === 1}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft size={14} />
                      <span className="hidden sm:inline">{tx({ vi: "Trang trước", en: "Prev", zh: "上一页" })}</span>
                    </button>

                    <div className="flex items-center gap-1">
                      {paginationRange.map((entry, i) =>
                        entry === "..." ? (
                          <span
                            key={`dots-${i}`}
                            className="px-2 py-1 text-xs text-slate-400 select-none"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            key={entry}
                            onClick={() => handlePageChange(entry)}
                            className={`min-w-[34px] h-[34px] px-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                              entry === safePage
                                ? "bg-emerald-600 text-white shadow-sm"
                                : "bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
                            }`}
                          >
                            {entry}
                          </button>
                        )
                      )}
                    </div>

                    <button
                      onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                      disabled={safePage === totalPages}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <span className="hidden sm:inline">{tx({ vi: "Trang sau", en: "Next", zh: "下一页" })}</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </nav>
              )}
            </>
          ) : (
            <div className="p-12 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <Database className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Không tìm thấy bộ dữ liệu nào phù hợp",
                  en: "No matching datasets found",
                  zh: "未找到匹配的数据集",
                })}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {tx({
                  vi: "Thử tìm bằng từ khóa rộng hơn (tiếng Việt hoặc tiếng Anh) hoặc đặt lại bộ lọc nhóm ngành/chủ đề.",
                  en: "Try broadening your keywords or clearing the active domain/topic filters.",
                  zh: "请尝试使用更宽泛的关键词，或重置当前的领域/主题筛选条件。",
                })}
              </p>
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>
                  {tx({
                    vi: "Đặt lại tất cả bộ lọc",
                    en: "Reset filters",
                    zh: "重置全部筛选",
                  })}
                </span>
              </button>
            </div>
          )}
        </section>
          </div>
        </div>

        {/* 6. FOOTER CARD KẾT NỐI ZALO BOT KÈM MÃ QR CODE */}
        <section className="pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white shadow-2xl relative overflow-hidden border border-blue-800/60">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
              <div className="p-3.5 bg-white rounded-2xl shadow-xl shrink-0 flex flex-col items-center group">
                <img
                  src="/images/zalo-bot-qr.svg"
                  alt="QR Code Zalo Bot Tra Cứu Tạp Chí & Dữ Liệu Mở"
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
                      vi: "🤖 ZALO BOT HỖ TRỢ NGHIÊN CỨU KHOA HỌC (TẠP CHÍ & DỮ LIỆU MỞ)",
                      en: "🤖 ZALO RESEARCH ASSISTANT BOT (JOURNALS & OPEN DATA)",
                      zh: "🤖 ZALO 科研助手机器人（期刊核验与开放数据）",
                    })}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {tx({
                    vi: "Tra cứu nhanh tạp chí Scopus/WoS/HĐGSNN & Kho dữ liệu ngay trên Zalo",
                    en: "Screen Scopus/WoS/HDGSNN journals & open datasets directly on Zalo",
                    zh: "在 Zalo 移动端即时查询 Scopus/WoS/HDGSNN 期刊与开放数据集",
                  })}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {tx({
                    vi: "Quét mã QR bằng ứng dụng Zalo hoặc mở liên kết bên dưới để nhắn tin trực tiếp với Bot. Hệ thống đồng bộ dữ liệu liên tục giúp bạn kiểm tra phân vị tạp chí, cảnh báo bài rút và tìm nguồn dữ liệu thứ cấp mọi lúc, mọi nơi.",
                    en: "Scan the QR code with Zalo or open the link below to message the bot directly. Continuously synced to help you check journal quartiles, retraction alerts, and secondary datasets anytime, anywhere.",
                    zh: "使用 Zalo 扫描二维码或点击下方链接即可直接与机器人对话。系统持续同步数据，助您随时随地核查期刊分区、撤稿预警并检索二手科研数据集。",
                  })}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href="https://bot.zaloplatforms.com/bots/916143010038410261"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-sm transition flex items-center gap-2 shadow-lg shadow-blue-500/30"
                  >
                    <span>{tx({ vi: "Mở Bot trên Zalo", en: "Open Bot on Zalo", zh: "在 Zalo 中打开机器人" })}</span>
                    <ExternalLink size={16} />
                  </a>

                  <Link
                    href={localizePath("/tap-chi")}
                    className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-sm transition flex items-center gap-2"
                  >
                    <BookOpen size={15} />
                    <span>
                      {tx({
                        vi: "Mở Cổng Tra cứu Tạp chí (/tap-chi)",
                        en: "Open Journal Verification Portal",
                        zh: "打开期刊核验门户",
                      })}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. BOTTOM FOOTER */}
      <footer className="mt-10 border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
        <p>
          {tx({
            vi: "Kho Dữ liệu Mở & Từ điển Phương pháp Nghiên cứu Khoa học — Tổng hợp từ ",
            en: "Open Research Datasets & Methodology Dictionary — Compiled from ",
            zh: "科研开放数据库与研究方法词典 — 整合自 ",
          })}
          <a
            href={catalog.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-emerald-600"
          >
            Todd Jones Open Datasets
          </a>{" "}
          {tx({
            vi: "& bộ tuyển chọn Q1 (Business, Management, Marketing & Vietnam/ASEAN).",
            en: "& Q1 Curated Catalog (Business, Management, Marketing & Vietnam/ASEAN).",
            zh: "及 Q1 精选目录（商业、管理、市场营销与越南/东盟）。",
          })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          <Link href={localizePath("/")} className="hover:text-blue-600 transition">
            {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/tra-cuu-tu-dien")} className="hover:text-blue-600 transition">
            {tx({ vi: "Tra cứu Từ điển", en: "Dictionary", zh: "学术词典" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/tap-chi")} className="hover:text-blue-600 transition">
            {tx({ vi: "Tra cứu Tạp chí", en: "Journals", zh: "期刊核验" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/hall-of-fame")} className="hover:text-blue-600 transition">
            {tx({ vi: "Bảng Vinh danh Học giả", en: "Hall of Fame", zh: "学者荣誉榜" })}
          </Link>
          <span>•</span>
          <Link href={localizePath("/founder")} className="hover:text-blue-600 transition">
            {tx({ vi: "Admin / Founder", en: "Founder", zh: "创始人" })}
          </Link>
        </div>
        <div className="pt-2 flex justify-center">
          <BuyMeCoffeeButton languageMode={languageMode} size="sm" />
        </div>
        <CcByLicenseNotice languageMode={languageMode} align="center" className="pt-1" />
      </footer>
    </div>
  );
}

export default function OpenDatasetsPage({ initialData }: OpenDatasetsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-[#070B14] flex items-center justify-center">
          <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>Đang tải Kho Dữ liệu Mở...</span>
          </div>
        </div>
      }
    >
      <OpenDatasetsContent initialData={initialData} />
    </Suspense>
  );
}
