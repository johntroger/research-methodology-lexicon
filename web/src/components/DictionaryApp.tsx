"use client";

import React, { useState, useEffect, useMemo, useRef, useDeferredValue, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import { resolveTermId } from "@/lib/merged-terms";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import {
  Search,
  BookOpen,
  Volume2,
  Copy,
  Check,
  Bookmark,
  Star,
  Share2,
  Printer,
  Maximize2,
  Minimize2,
  Type,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Sparkles,
  AlertTriangle,
  ExternalLink,
  Tag,
  GraduationCap,
  Layers,
  ArrowRight,
  X,
  FileText,
  VolumeX,
  Link as LinkIcon,
  LogIn,
  LogOut,
  MessageSquarePlus,
  User as UserIcon,
  Globe,
  GitPullRequest,
  PlusCircle,
  Edit3,
  ShieldCheck,
  Clock,
  MessageSquare,
  Trophy,
  Award,
  Users,
  Cpu,
  Lightbulb,
  Network,
  Database
} from "lucide-react";
import { MethodologyTerm, AcademicAcronym, SearchItem } from "@/lib/types";
import { getSearchEngine, SearchOutputItem } from "@/lib/search-engine";
import { speakAcademicTerm } from "@/lib/speech-helper";
import FormattedAcademicText, {
  formatAcademicPlainText,
  renderAcademicInline
} from "./FormattedAcademicText";
import type { RecentSearchItem } from "./CommandPalette";
import StickyTableOfContents, { TocSectionItem } from "./StickyTableOfContents";

const CitationModal = dynamic(() => import("./CitationModal"), { ssr: false });
const FeedbackModal = dynamic(() => import("./FeedbackModal").then((m) => m.FeedbackModal), { ssr: false });
const EditTermModal = dynamic(() => import("./EditTermModal"), { ssr: false });
const NewTermModal = dynamic(() => import("./NewTermModal"), { ssr: false });
const TermHistoryView = dynamic(() => import("./TermHistoryView"), { ssr: false });
const TermDiscussionView = dynamic(() => import("./TermDiscussionView"), { ssr: false });
const LoginModal = dynamic(() => import("./LoginModal"), { ssr: false });
const JournalVerificationModal = dynamic(() => import("./JournalVerificationModal"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
import {
  UI_I18N,
  getTermDefinition,
  getTermOperationalMechanism,
  getTermBenchmarks,
  getTermExample,
  getTermPitfalls,
  getTermDebates,
  getTermDomainTags,
  getAcronymPurpose,
  getAcronymBenchmark,
  getAcronymDomain
} from "@/lib/monolingual-academic-data";
import { 
  loginWithGoogle, 
  logoutUser, 
  subscribeToAuth, 
  fetchUserBookmarks, 
  toggleUserBookmark 
} from "@/lib/firebase-service";
import type { User } from "firebase/auth";

interface DictionaryAppProps {
  initialTerms?: MethodologyTerm[];
  initialAcronyms?: Record<string, AcademicAcronym>;
  initialStats?: {
    termsCount: number;
    acronymsCount: number;
    totalCount: number;
  };
}

// Bộ nhớ đệm phía client giúp chuyển trang trong SPA không cần tải lại JSON tĩnh
const cachedClientTerms = new Map<string, MethodologyTerm[]>();
let cachedClientAcronyms: Record<string, AcademicAcronym> | null = null;
const cachedFullTerms = new Map<string, MethodologyTerm>();

function normalizeClientText(val: unknown): string {
  if (Array.isArray(val)) {
    return val
      .map((s) => (String(s).trim().startsWith("•") ? String(s).trim() : `• ${String(s).trim()}`))
      .join("\n");
  }
  return typeof val === "string" ? val : "";
}

function normalizeClientTerm(item: Record<string, unknown>): MethodologyTerm {
  const apaRef = typeof item.apa_reference === "string" ? item.apa_reference : "";
  return {
    ...(item as unknown as MethodologyTerm),
    id: (typeof item.id === "string" && item.id) || `term-${Math.random().toString(36).substring(2, 9)}`,
    term: (typeof item.term === "string" && item.term) || "Unnamed Term",
    ipa: typeof item.ipa === "string" ? item.ipa : "",
    part_of_speech: typeof item.part_of_speech === "string" ? item.part_of_speech : "Noun",
    vietnamese: typeof item.vietnamese === "string" ? item.vietnamese : "",
    vietnamese_variants: Array.isArray(item.vietnamese_variants) ? (item.vietnamese_variants as string[]) : [],
    domain_tags: Array.isArray(item.domain_tags) && item.domain_tags.length > 0
      ? (item.domain_tags as string[])
      : ["Methodology"],
    category: typeof item.category === "string" ? item.category : "",
    core_definition: typeof item.core_definition === "string" ? item.core_definition : "",
    operational_mechanism: typeof item.operational_mechanism === "string" ? item.operational_mechanism : "",
    paradigm_debates: typeof item.paradigm_debates === "string" ? item.paradigm_debates : "",
    benchmarks: normalizeClientText(item.benchmarks),
    pitfalls: normalizeClientText(item.pitfalls),
    academic_example: typeof item.academic_example === "string" ? item.academic_example : "",
    syntactic_patterns: typeof item.syntactic_patterns === "string" ? item.syntactic_patterns : "",
    apa_reporting_rules: typeof item.apa_reporting_rules === "string" ? item.apa_reporting_rules : "",
    reporting_tips: typeof item.reporting_tips === "string" ? item.reporting_tips : "",
    vietnam_contextual_note: typeof item.vietnam_contextual_note === "string" ? item.vietnam_contextual_note : "",
    seminal_citation: typeof item.seminal_citation === "string" ? item.seminal_citation : "",
    apa_intext: typeof item.apa_intext === "string" ? item.apa_intext : "",
    apa_reference: apaRef,
    corpus_variants: Array.isArray(item.corpus_variants)
      ? (item.corpus_variants as MethodologyTerm["corpus_variants"])
      : [],
    related_terms: Array.isArray(item.related_terms) ? (item.related_terms as string[]) : [],
    tier: (item.tier as MethodologyTerm["tier"]) || (apaRef ? "flagship" : "textbook"),
    is_flagship: typeof item.is_flagship === "boolean" ? item.is_flagship : Boolean(apaRef.trim().length > 0),
    benchmarks_en: normalizeClientText(item.benchmarks_en) || undefined,
    pitfalls_en: normalizeClientText(item.pitfalls_en) || undefined,
    term_zh: typeof item.term_zh === "string" ? item.term_zh : undefined,
    core_definition_zh: typeof item.core_definition_zh === "string" ? item.core_definition_zh : undefined,
    example: typeof item.example === "string" ? item.example : undefined,
    example_en: typeof item.example_en === "string" ? item.example_en : undefined,
    example_zh: typeof item.example_zh === "string" ? item.example_zh : undefined,
    operational_mechanism_zh: typeof item.operational_mechanism_zh === "string" ? item.operational_mechanism_zh : undefined,
    paradigm_debates_zh: typeof item.paradigm_debates_zh === "string" ? item.paradigm_debates_zh : undefined,
    benchmarks_zh: normalizeClientText(item.benchmarks_zh) || undefined,
    pitfalls_zh: normalizeClientText(item.pitfalls_zh) || undefined,
    domain_tags_zh: Array.isArray(item.domain_tags_zh) ? (item.domain_tags_zh as string[]) : undefined,
  };
}

export default function DictionaryApp({
  initialTerms,
  initialAcronyms,
  initialStats,
}: DictionaryAppProps) {
  const { lang: siteLang, setLanguage: setSiteLanguage, t: ti18n } = useLanguage();
  const hasServerData = Boolean(initialTerms && initialTerms.length > 0);
  const [terms, setTerms] = useState<MethodologyTerm[]>(
    () => (hasServerData ? initialTerms! : cachedClientTerms.get(siteLang) ?? [])
  );
  const [acronyms, setAcronyms] = useState<Record<string, AcademicAcronym>>(
    () => (initialAcronyms && Object.keys(initialAcronyms).length > 0 ? initialAcronyms : cachedClientAcronyms ?? {})
  );
  const [isDataLoading, setIsDataLoading] = useState<boolean>(
    () => !hasServerData && !cachedClientTerms.has(siteLang)
  );
  const [dataLoadError, setDataLoadError] = useState<boolean>(false);
  const [fullTermVersion, setFullTermVersion] = useState<number>(0);

  // Tải chỉ mục siêu nhẹ của riêng ngôn ngữ đang xem (/api/lexicon/<lang>) + acronyms
  useEffect(() => {
    const cached = hasServerData ? initialTerms! : cachedClientTerms.get(siteLang);
    if (cached) {
      setTerms(cached);
      setIsDataLoading(false);
      return;
    }

    let cancelled = false;
    setIsDataLoading(true);
    setDataLoadError(false);

    const fetchTermsIndex = async () => {
      const liteRes = await fetch(`/api/lexicon/${siteLang}`);
      if (liteRes.ok) return liteRes.json();
      const fullRes = await fetch("/data/methodology_terms.json", { cache: "force-cache" });
      if (!fullRes.ok) throw new Error(`Terms HTTP ${fullRes.status}`);
      return fullRes.json();
    };

    Promise.all([
      fetchTermsIndex(),
      fetch("/data/acronyms.json", { cache: "force-cache" }).then((r) => {
        if (!r.ok) throw new Error(`Acronyms HTTP ${r.status}`);
        return r.json();
      }),
    ])
      .then(([termsJson, acronymsJson]) => {
        if (cancelled) return;
        const rawTerms = Array.isArray(termsJson?.terms) ? termsJson.terms : [];
        const normalizedTerms = rawTerms.map((item: Record<string, unknown>) =>
          normalizeClientTerm(item)
        );
        const loadedAcronyms: Record<string, AcademicAcronym> =
          acronymsJson?.acronyms && typeof acronymsJson.acronyms === "object"
            ? acronymsJson.acronyms
            : {};

        cachedClientTerms.set(siteLang, normalizedTerms);
        cachedClientAcronyms = loadedAcronyms;
        setTerms(normalizedTerms);
        setAcronyms(loadedAcronyms);
        setIsDataLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("[DictionaryApp] Failed to load static lexicon data:", err);
        setDataLoadError(true);
        setIsDataLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initialTerms is fixed for the page
  }, [siteLang, hasServerData]);

  const displayTermsCount = terms.length || initialStats?.termsCount || 0;
  const displayAcronymsCount = Object.keys(acronyms).length || initialStats?.acronymsCount || 0;

  // State tìm kiếm & danh sách (mặc định không tự động nhảy vào mục từ nào khi mở /tra-cuu-tu-dien)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("");
  const [filterType, setFilterType] = useState<"term" | "acronym" | "saved">("term");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<"list" | "detail">("list");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isCitationModalOpen, setIsCitationModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);

  // Global Command Palette & Lịch sử Tra cứu gần đây (Phase 1)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>([]);

  // Tải Lịch sử Tra cứu từ localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("rv_recent_searches");
        if (raw) {
          setRecentSearches(JSON.parse(raw));
        }
      } catch (e) {
        console.warn("Lỗi đọc recent searches:", e);
      }
    }
  }, []);

  // Wiki Community Contribution State (Phase 1 & Phase 3)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editSection, setEditSection] = useState<"all" | "vietnamese" | "definition" | "benchmarks" | "pitfalls" | "debates" | "citations">("all");
  const [isNewTermModalOpen, setIsNewTermModalOpen] = useState(false);
  const [termSubTab, setTermSubTab] = useState<"article" | "history" | "talk">("article");

  const handleOpenSectionEdit = (section: "all" | "vietnamese" | "definition" | "benchmarks" | "pitfalls" | "debates" | "citations") => {
    setEditSection(section);
    setIsEditModalOpen(true);
  };
  
  // Phiên bản ngôn ngữ: toàn site hỗ trợ VI / EN / ZH; Từ điển dùng dictLang ("vi" | "en" | "zh", fallback EN cho mục từ chưa dịch ZH)
  const [languageMode, setLanguageMode] = useState<"vi" | "en">(siteLang === "vi" ? "vi" : "en");
  const dictLang: "vi" | "en" | "zh" = siteLang === "zh" ? "zh" : languageMode;
  const t = UI_I18N[dictLang];

  useEffect(() => {
    setLanguageMode(siteLang === "vi" ? "vi" : "en");
  }, [siteLang]);

  // Firebase Auth & Cloud Bookmarks
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [authLoading, setAuthLoading] = useState(false);

  // Map tra cứu nhanh mục từ theo ID phục vụ liên kết chéo (Cross-reference lookup)
  const termsMap = useMemo(() => new Map(terms.map((t) => [t.id, t])), [terms]);
  const bookmarksSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  // Lắng nghe trạng thái đăng nhập và tải Bookmarks (ngôn ngữ luôn đồng bộ theo URL siteLang)
  useEffect(() => {
    fetchUserBookmarks().then((bks) => setBookmarks(bks));

    if (typeof window !== "undefined") {
      setIsDarkMode(initDocumentTheme());
    }

    const unsubscribe = subscribeToAuth((user) => {
      setCurrentUser(user);
      if (user) {
        fetchUserBookmarks(user.uid).then((bks) => setBookmarks(bks));
      }
    });
    return () => unsubscribe();
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    applyDocumentTheme(nextDark, nextDark ? "dark" : "light");
  };

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setSiteLanguage(mode);
    const dictMode: "vi" | "en" = mode === "vi" ? "vi" : "en";
    setLanguageMode(dictMode);
    if (typeof window !== "undefined") {
      localStorage.setItem("rv_lexicon_mode", dictMode);
    }
  };

  const handleToggleBookmark = async (termId: string) => {
    const updated = await toggleUserBookmark(termId, bookmarks, currentUser?.uid);
    setBookmarks(updated);
  };

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    try {
      const user = await loginWithGoogle();
      if (user) {
        setCurrentUser(user);
        const bks = await fetchUserBookmarks(user.uid);
        setBookmarks(bks);
      }
    } catch (err: any) {
      console.warn("Đăng nhập:", err);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
  };

  // Cập nhật Lịch sử Tra cứu khi chuyển mục từ
  useEffect(() => {
    if (!selectedId || typeof window === "undefined") return;

    const termItem = terms.find((t) => t.id === selectedId);
    let itemToAdd: RecentSearchItem | null = null;

    if (termItem) {
      itemToAdd = {
        id: termItem.id,
        term: termItem.term,
        vietnamese: termItem.vietnamese,
        doc_type: "term"
      };
    } else if (selectedId.startsWith("acronym-")) {
      const key = Object.keys(acronyms).find(
        (k) => `acronym-${k.toLowerCase().replace(/[^a-z0-9]/g, "-")}` === selectedId
      );
      if (key && acronyms[key]) {
        itemToAdd = {
          id: selectedId,
          term: `${key} - ${acronyms[key].full_name}`,
          vietnamese: acronyms[key].vietnamese,
          doc_type: "acronym"
        };
      }
    }

    if (itemToAdd) {
      setRecentSearches((prev) => {
        const filtered = prev.filter((item) => item.id !== itemToAdd!.id);
        const updated = [itemToAdd!, ...filtered].slice(0, 10);
        try {
          localStorage.setItem("rv_recent_searches", JSON.stringify(updated));
        } catch (err) {
          // ignore
        }
        return updated;
      });
    }
  }, [selectedId, terms, acronyms]);

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("rv_recent_searches");
    }
  };

  const searchInputRef = useRef<HTMLInputElement>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [visibleListCount, setVisibleListCount] = useState(80);

  // Khởi tạo search engine
  const searchEngine = useMemo(() => {
    const engine = getSearchEngine();
    if (engine.getCount() === 0 && (terms.length > 0 || Object.keys(acronyms).length > 0)) {
      engine.indexData(terms, acronyms);
    }
    return engine;
  }, [terms, acronyms]);

  // ĐỒNG BỘ URL LẦN ĐẦU TẢI TRANG (Deep URL Linking: ?term=slug hoặc ?q=search)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const requestedTerm = params.get("term");
      const termParam = requestedTerm ? resolveTermId(requestedTerm) : null;
      const qParam = params.get("q");
      const langParam = params.get("lang");

      if (langParam === "en" || langParam === "vi") {
        setLanguageMode(langParam);
      }

      if (qParam) {
        setSearchQuery(qParam);
      }

      if (termParam) {
        const exists =
          terms.some((t) => t.id === termParam) ||
          Object.keys(acronyms).some(
            (k) => `acronym-${k.toLowerCase().replace(/[^a-z0-9]/g, "-")}` === termParam
          );
        if (exists) {
          setSelectedId(termParam);
          setMobileTab("detail");
        }
      }
    }
  }, [terms, acronyms]);

  // CẬP NHẬT URL KHI NGƯỜI DÙNG CHỦ ĐỘNG CHỌN TỪ HOẶC TÌM KIẾM (Không tự nhảy vào cụm từ khi mở /tra-cuu-tu-dien)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!selectedId && !searchQuery.trim()) return;

    const currentUrl = new URL(window.location.href);
    if (selectedId) {
      currentUrl.searchParams.set("term", selectedId);
    } else {
      currentUrl.searchParams.delete("term");
    }
    if (searchQuery.trim()) {
      currentUrl.searchParams.set("q", searchQuery.trim());
    } else {
      currentUrl.searchParams.delete("q");
    }
    currentUrl.searchParams.set("lang", languageMode);
    window.history.replaceState(null, "", currentUrl.toString());
  }, [selectedId, searchQuery, languageMode]);

  // LUÔN CUỘN LÊN ĐỈNH KHI CHỌN MỤC TỪ MỚI
  useEffect(() => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
    setTermSubTab("article");
  }, [selectedId]);

  useEffect(() => {
    setVisibleListCount(80);
  }, [deferredSearchQuery, filterType]);

  // Kết quả tìm kiếm (dùng deferredSearchQuery + bookmarksSet O(1) để tránh giật khi gõ)
  const searchResults: SearchOutputItem[] = useMemo(() => {
    if (!deferredSearchQuery.trim()) {
      const termItems: SearchOutputItem[] = terms.map((t) => ({
        id: t.id,
        doc_type: "term",
        term: t.term,
        vietnamese: dictLang === "vi" ? t.vietnamese : dictLang === "zh" ? (t.term_zh || "") : "",
        domain: dictLang === "vi" ? (t.category || t.domain_tags[0] || "Phương pháp") : (getTermDomainTags(t, dictLang)[0] || "Methodology"),
        snippet: getTermDefinition(t, dictLang).slice(0, 110) + "...",
        score: 1,
        raw_term: t
      }));

      const acronymItems: SearchOutputItem[] = Object.entries(acronyms).map(
        ([key, val]) => ({
          id: `acronym-${key.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
          doc_type: "acronym",
          term: `${key} - ${val.full_name}`,
          vietnamese: dictLang === "vi" ? val.vietnamese : dictLang === "zh" ? (val.zh || "") : "",
          domain: dictLang === "vi" ? "Từ viết tắt" : getAcronymDomain(val, dictLang),
          snippet: getAcronymPurpose(val, dictLang).slice(0, 110) + "...",
          score: 1,
          raw_acronym: val
        })
      );

      const all = [...termItems, ...acronymItems].sort((a, b) =>
        a.term.localeCompare(b.term)
      );

      if (filterType === "term") return all.filter((i) => i.doc_type === "term");
      if (filterType === "acronym") return all.filter((i) => i.doc_type === "acronym");
      if (filterType === "saved") return all.filter((i) => bookmarksSet.has(i.id));
      return all;
    }

    const rawRes = searchEngine.search(deferredSearchQuery, 100);
    const res = rawRes.map((item) => {
      if (dictLang !== "vi") {
        if (item.doc_type === "term" && item.raw_term) {
          return {
            ...item,
            vietnamese: dictLang === "zh" ? (item.raw_term.term_zh || "") : "",
            domain: getTermDomainTags(item.raw_term, dictLang)[0] || "Methodology",
            snippet: getTermDefinition(item.raw_term, dictLang).slice(0, 110) + "..."
          };
        }
        if (item.doc_type === "acronym" && item.raw_acronym) {
          return {
            ...item,
            vietnamese: dictLang === "zh" ? (item.raw_acronym.zh || "") : "",
            domain: getAcronymDomain(item.raw_acronym, dictLang),
            snippet: getAcronymPurpose(item.raw_acronym, dictLang).slice(0, 110) + "..."
          };
        }
      }
      return item;
    });

    if (filterType === "term") return res.filter((i) => i.doc_type === "term");
    if (filterType === "acronym") return res.filter((i) => i.doc_type === "acronym");
    if (filterType === "saved") return res.filter((i) => bookmarksSet.has(i.id));
    return res;
  }, [deferredSearchQuery, filterType, searchEngine, terms, acronyms, bookmarksSet, dictLang]);

  // Tải chi tiết đầy đủ theo nhu cầu (~4 KB qua CDN /api/terms/[id]) khi người dùng chọn mục từ từ bản chỉ mục nhẹ
  useEffect(() => {
    if (!selectedId || selectedId.startsWith("acronym-")) return;
    if (cachedFullTerms.has(selectedId)) return;

    const stub = termsMap.get(selectedId) as (MethodologyTerm & { _lite?: boolean }) | undefined;
    if (stub && !stub._lite) {
      cachedFullTerms.set(selectedId, stub);
      return;
    }

    const controller = new AbortController();
    fetch(`/api/terms/${encodeURIComponent(selectedId)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.term || controller.signal.aborted) return;
        const fullTerm = normalizeClientTerm(data.term as Record<string, unknown>);
        cachedFullTerms.set(selectedId, fullTerm);
        setFullTermVersion((v) => v + 1);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        console.warn("[DictionaryApp] On-demand term detail fetch failed:", err);
      });

    return () => controller.abort();
  }, [selectedId, termsMap]);

  // Lấy mục từ chi tiết đang được chọn (ưu tiên bản đầy đủ đã tải, fallback O(1) qua termsMap)
  const activeTerm = useMemo(() => {
    if (!selectedId) return undefined;
    return cachedFullTerms.get(selectedId) ?? termsMap.get(selectedId);
  }, [termsMap, selectedId, fullTermVersion]);

  const activeAcronym = useMemo(() => {
    if (selectedId.startsWith("acronym-")) {
      const key = Object.keys(acronyms).find(
        (k) => `acronym-${k.toLowerCase().replace(/[^a-z0-9]/g, "-")}` === selectedId
      );
      return key ? { key, ...acronyms[key] } : null;
    }
    return null;
  }, [acronyms, selectedId]);

  // Danh sách các phân mục chi tiết của mục từ (phục vụ Table of Contents / Scrollspy)
  const tocSections: TocSectionItem[] = useMemo(() => {
    if (!activeTerm) return [];
    const list: TocSectionItem[] = [
      {
        id: "section-definition",
        label: languageMode === "en" ? "Core Definition" : "Định nghĩa cốt lõi",
        shortLabel: languageMode === "en" ? "Definition" : "Định nghĩa",
        icon: BookOpen
      }
    ];

    if (getTermExample(activeTerm, languageMode)) {
      list.push({
        id: "section-example",
        label: languageMode === "en" ? "Example" : "Ví dụ",
        shortLabel: languageMode === "en" ? "Example" : "Ví dụ",
        icon: Lightbulb
      });
    }

    if (getTermOperationalMechanism(activeTerm, languageMode)) {
      list.push({
        id: "section-mechanism",
        label: languageMode === "en" ? "Mechanism" : "Cơ chế vận hành",
        shortLabel: languageMode === "en" ? "Mechanism" : "Cơ chế",
        icon: Cpu
      });
    }

    if (getTermPitfalls(activeTerm, languageMode)) {
      list.push({
        id: "section-pitfalls",
        label: languageMode === "en" ? "Pitfalls & Mistakes" : "Cạm bẫy dùng từ",
        shortLabel: languageMode === "en" ? "Pitfalls" : "Cạm bẫy",
        icon: AlertTriangle
      });
    }

    if (getTermBenchmarks(activeTerm, languageMode) || getTermDebates(activeTerm, languageMode)) {
      list.push({
        id: "section-benchmarks",
        label: languageMode === "en" ? "Benchmarks & Debates" : "Ngưỡng số & Tranh luận",
        shortLabel: languageMode === "en" ? "Benchmarks" : "Ngưỡng số",
        icon: Sparkles
      });
    }

    if (activeTerm.corpus_variants && activeTerm.corpus_variants.length > 0) {
      list.push({
        id: "section-variants",
        label: languageMode === "en" ? "Corpus Variants" : "Biến thể nội hàm",
        shortLabel: languageMode === "en" ? "Variants" : "Biến thể",
        icon: Layers
      });
    }

    if (activeTerm.expert_notes && languageMode === "vi") {
      list.push({
        id: "section-expert-notes",
        label: "Ghi chú hiệu đính",
        shortLabel: "Hiệu đính",
        icon: ShieldCheck
      });
    }

    if (activeTerm.related_terms && activeTerm.related_terms.length > 0) {
      list.push({
        id: "section-related",
        label: languageMode === "en" ? "Related Terms" : "Thuật ngữ liên quan",
        shortLabel: languageMode === "en" ? "Related" : "Liên quan",
        icon: Network
      });
    }

    if (activeTerm.apa_reference || activeTerm.seminal_citation) {
      list.push({
        id: "section-citations",
        label: languageMode === "en" ? "Citations & APA" : "Trích dẫn kinh điển",
        shortLabel: languageMode === "en" ? "Citations" : "Trích dẫn",
        icon: GraduationCap
      });
    }

    list.push({
      id: "section-provenance",
      label: languageMode === "en" ? "Scholarly Provenance" : "Ghi nhận đóng góp",
      shortLabel: languageMode === "en" ? "Provenance" : "Vinh danh",
      icon: Award
    });

    return list;
  }, [activeTerm, languageMode]);

  // Dải chữ cái A-Z
  const alphabetLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const item of searchResults) {
      const firstChar = item.term.charAt(0).toUpperCase();
      if (/[A-Z]/.test(firstChar)) {
        letters.add(firstChar);
      }
    }
    return Array.from(letters).sort();
  }, [searchResults]);

  // Nhảy tới chữ cái trong danh sách
  const scrollToLetter = (letter: string) => {
    const targetIdx = searchResults.findIndex((item) =>
      item.term.toUpperCase().startsWith(letter)
    );
    if (targetIdx !== -1) {
      const target = searchResults[targetIdx];
      if (targetIdx + 20 > visibleListCount) {
        setVisibleListCount(Math.min(searchResults.length, targetIdx + 60));
      }
      setSelectedId(target.id);
      requestAnimationFrame(() => {
        const element = document.getElementById(`list-item-${target.id}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }
  };

  // Điều khiển thanh tiến độ cuộn đọc qua DOM ref + rAF (0 React re-render khi cuộn)
  const handleScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = contentScrollRef.current;
      const bar = progressBarRef.current;
      if (!el || !bar) return;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    });
  }, []);

  const handleSidebarScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 240) {
        setVisibleListCount((prev) =>
          prev < searchResults.length ? Math.min(searchResults.length, prev + 80) : prev
        );
      }
    },
    [searchResults.length]
  );

  const visibleSearchResults = useMemo(
    () => searchResults.slice(0, visibleListCount),
    [searchResults, visibleListCount]
  );

  // Nhảy liên kết siêu văn bản tới biến thể / thuật ngữ liên quan
  const handleJumpToVariant = (variantName: string) => {
    const cleanName = variantName.trim().toLowerCase();
    const match = terms.find(
      (t) =>
        t.term.toLowerCase() === cleanName ||
        t.term.toLowerCase().startsWith(cleanName + " (") ||
        t.term.toLowerCase().includes(`(${cleanName})`) ||
        t.id.toLowerCase() === cleanName.replace(/[^a-z0-9]/g, "-")
    );
    if (match) {
      setSelectedId(match.id);
      setMobileTab("detail");
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      setSearchQuery(variantName);
      setMobileTab("list");
    }
  };

  // Sao chép văn bản
  const handleCopy = (text: string, sectionKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  // Sao chép liên kết chia sẻ trực tiếp
  const handleShareLink = () => {
    if (typeof window !== "undefined") {
      const url = window.location.href;
      handleCopy(url, "share_url");
    }
  };

  // Phát âm âm thanh
  const handlePronounce = (termText: string) => {
    setIsPlayingAudio(true);
    speakAcademicTerm(
      termText,
      "en-US",
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false),
      () => setIsPlayingAudio(false)
    );
  };

  // Đổi phông chữ
  const getFontSizeClass = () => {
    switch (fontSizeLevel) {
      case -1:
        return "text-sm";
      case 1:
        return "text-lg";
      case 2:
        return "text-xl";
      default:
        return "text-base";
    }
  };

  // Lắng nghe phím tắt: `/` (tìm kiếm), `Ctrl+B` (thu gọn sidebar), `F` (zen mode), `↓` / `↑` (chuyển mục từ)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Bỏ qua nếu đang mở bất kỳ modal nào (tránh can thiệp nhập liệu trong form)
      const isAnyModalOpen =
        isCommandPaletteOpen ||
        isCitationModalOpen ||
        isFeedbackModalOpen ||
        isLoginModalOpen ||
        isJournalModalOpen ||
        isEditModalOpen ||
        isNewTermModalOpen;

      // Phím tắt toàn cầu mở Command Palette: Ctrl + K hoặc Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key === "/" && document.activeElement !== searchInputRef.current && !isAnyModalOpen) {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
        return;
      }

      if (
        (e.key === "f" || e.key === "F") &&
        document.activeElement !== searchInputRef.current &&
        !e.ctrlKey &&
        !e.metaKey &&
        !isAnyModalOpen
      ) {
        e.preventDefault();
        setIsZenMode((prev) => !prev);
        return;
      }

      // Di chuyển lên / xuống giữa các mục từ bằng phím mũi tên ArrowDown và ArrowUp
      if (!isAnyModalOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        // Chỉ xử lý nếu không đang gõ trong một textarea hoặc input khác ngoài thanh tìm kiếm
        const isTypingInOtherInput =
          document.activeElement &&
          document.activeElement !== searchInputRef.current &&
          (document.activeElement.tagName === "INPUT" ||
            document.activeElement.tagName === "TEXTAREA");

        if (!isTypingInOtherInput && searchResults.length > 0) {
          e.preventDefault();
          const currentIndex = searchResults.findIndex((item) => item.id === selectedId);

          let nextIndex = currentIndex;
          if (e.key === "ArrowDown") {
            nextIndex = currentIndex < searchResults.length - 1 ? currentIndex + 1 : 0;
          } else if (e.key === "ArrowUp") {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : searchResults.length - 1;
          }

          const nextItem = searchResults[nextIndex];
          if (nextItem) {
            setSelectedId(nextItem.id);
            // Cuộn mượt danh sách để mục từ được chọn luôn hiển thị trong tầm mắt
            const el = document.getElementById(`list-item-${nextItem.id}`);
            if (el) {
              el.scrollIntoView({ block: "nearest", behavior: "smooth" });
            }
          }
          return;
        }
      }

      if (!isAnyModalOpen && e.key === "Enter" && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur();
        return;
      }

      if (e.key === "Escape") {
        if (isCommandPaletteOpen) {
          setIsCommandPaletteOpen(false);
        } else if (isCitationModalOpen) {
          setIsCitationModalOpen(false);
        } else if (isFeedbackModalOpen) {
          setIsFeedbackModalOpen(false);
        } else if (isLoginModalOpen) {
          setIsLoginModalOpen(false);
        } else if (isJournalModalOpen) {
          setIsJournalModalOpen(false);
        } else if (isEditModalOpen) {
          setIsEditModalOpen(false);
        } else if (isNewTermModalOpen) {
          setIsNewTermModalOpen(false);
        } else if (isZenMode) {
          setIsZenMode(false);
        } else if (searchQuery) {
          setSearchQuery("");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isZenMode,
    searchQuery,
    isCommandPaletteOpen,
    isCitationModalOpen,
    isFeedbackModalOpen,
    isLoginModalOpen,
    isJournalModalOpen,
    isEditModalOpen,
    isNewTermModalOpen,
    searchResults,
    selectedId
  ]);

  return (
    <div
      className={`h-screen h-dvh flex flex-col overflow-hidden ${
        isDarkMode ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* 1. THANH HEADER DÙNG CHUNG TOÀN WEBSITE + THANH CÔNG CỤ TỪ ĐIỂN */}
      {!isZenMode && (
        <>
          <SiteHeader
            languageMode={siteLang}
            onToggleLanguage={handleToggleLanguage}
            isDarkMode={isDarkMode}
            onToggleTheme={handleToggleTheme}
          />
          {siteLang === "zh" && (
            <div className="no-print border-b border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/40 px-3 sm:px-6 xl:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-2 min-w-0">
                <Globe size={14} className="text-amber-600 dark:text-amber-400 shrink-0" />
                <span className="leading-snug">{ti18n("dictionaryNotice.message")}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleLanguage("en")}
                  className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
                >
                  {ti18n("dictionaryNotice.switchEn")}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleLanguage("vi")}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-amber-300 dark:border-amber-700 font-semibold transition cursor-pointer"
                >
                  {ti18n("dictionaryNotice.switchVi")}
                </button>
              </div>
            </div>
          )}
          <div className="no-print border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/80 px-3 sm:px-6 xl:px-10 py-1.5 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                {languageMode === "en"
                  ? "Methodology Dictionary Workspace"
                  : "Không gian Tra cứu Từ điển Thuật ngữ"}
              </span>
              <span className="hidden md:inline text-[11px] font-mono text-slate-400 dark:text-slate-500">
                · {displayTermsCount.toLocaleString(languageMode === "en" ? "en-US" : "vi-VN")}{" "}
                {languageMode === "en" ? "terms" : "thuật ngữ"} ·{" "}
                {displayAcronymsCount}{" "}
                {languageMode === "en" ? "acronyms" : "từ viết tắt"}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setIsFeedbackModalOpen(true)}
                className="px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 rounded-lg transition flex items-center gap-1 cursor-pointer"
                title={t.feedback_tooltip}
              >
                <MessageSquarePlus size={13} />
                <span className="hidden sm:inline">{t.feedback_button}</span>
              </button>

              <button
                onClick={() => setIsZenMode(true)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition hidden md:inline-flex cursor-pointer"
                title={t.zen_tooltip}
              >
                <Maximize2 size={14} />
              </button>

              <button
                onClick={() => window.print()}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition hidden md:inline-flex cursor-pointer"
                title={t.print_tooltip}
              >
                <Printer size={14} />
              </button>

              <Link
                href="/moderation"
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 transition hidden sm:inline-flex"
                title={
                  languageMode === "en"
                    ? "Editorial Moderation Dashboard"
                    : "Bảng điều khiển Kiểm duyệt Học thuật"
                }
              >
                <ShieldCheck size={14} className="text-blue-600 dark:text-blue-400" />
              </Link>

              <div className="border-l border-slate-200 dark:border-slate-700 pl-1.5 ml-0.5">
                {currentUser ? (
                  <div className="flex items-center gap-1.5">
                    {currentUser.photoURL ? (
                      <img
                        src={currentUser.photoURL}
                        alt={currentUser.displayName || "User"}
                        className="w-6 h-6 rounded-full border border-blue-500 shadow-xs"
                        title={currentUser.displayName || currentUser.email || "User"}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-[11px]">
                        {currentUser.email ? currentUser.email[0].toUpperCase() : "U"}
                      </div>
                    )}
                    <Link
                      href="/my-contributions"
                      className="p-1 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition"
                      title={
                        languageMode === "en"
                          ? "My Submissions & Certificates"
                          : "Hồ sơ Đóng góp & Chứng nhận của tôi"
                      }
                    >
                      <FileText size={14} />
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-1 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                      title={t.logout_tooltip}
                    >
                      <LogOut size={14} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    disabled={authLoading}
                    className="px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition flex items-center gap-1 shadow-2xs cursor-pointer"
                    title={t.login_tooltip}
                  >
                    <LogIn size={13} className="text-blue-600 dark:text-blue-400" />
                    <span className="hidden sm:inline">{authLoading ? "..." : t.login_button}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* NÚT THOÁT ZEN MODE KHI ĐANG BẬT */}
      {isZenMode && (
        <button
          onClick={() => setIsZenMode(false)}
          className="no-print fixed top-4 right-4 z-50 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 backdrop-blur shadow-lg transition flex items-center gap-1.5 text-xs font-medium"
        >
          <Minimize2 size={15} /> {t.exit_zen}
        </button>
      )}

      {/* NÚT CHUYỂN TAB TRÊN ĐIỆN THOẠI DI ĐỘNG */}
      <div className="no-print sm:hidden flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-14 z-30">
        <button
          onClick={() => setMobileTab("list")}
          className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition ${
            mobileTab === "list"
              ? "border-blue-600 text-blue-600 dark:text-blue-400"
              : "border-transparent text-slate-500"
          }`}
        >
          {t.mobile_tab_list} ({searchResults.length})
        </button>
        <button
          onClick={() => setMobileTab("detail")}
          className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition ${
            mobileTab === "detail"
              ? "border-blue-600 text-blue-600 dark:text-blue-400"
              : "border-transparent text-slate-500"
          }`}
        >
          {t.mobile_tab_detail}
        </button>
      </div>

      {/* 2. KHUNG BỐ CỤC 2 CỘT CHÍNH (MAIN TWO-COLUMN WORKSPACE) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* ========================================================
            CỘT BÊN TRÁI (30%): DANH SÁCH TRA CỨU & BỘ CHỈ MỤC
            ======================================================== */}
        <aside
          className={`no-print border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-full transition-all duration-200 ${
            isSidebarCollapsed ? "w-0 overflow-hidden border-none" : "w-full sm:w-80 md:w-96"
          } ${mobileTab === "detail" ? "hidden sm:flex" : "flex"}`}
        >
          {/* Ô Tìm kiếm ghim đầu danh sách */}
          <div className="shrink-0 p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-2">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.search_placeholder}
                className="w-full pl-9 pr-14 sm:pr-16 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white placeholder:text-slate-400 shadow-sm"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5"
                >
                  <X size={14} />
                </button>
              ) : (
                <button
                  onClick={() => setIsCommandPaletteOpen(true)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-600 transition border border-slate-200 dark:border-slate-600"
                  title={languageMode === "en" ? "Open Global Command Palette (Ctrl + K)" : "Mở Bảng Lệnh Toàn Cầu (Ctrl + K)"}
                >
                  <span>Ctrl K</span>
                </button>
              )}
            </div>

            {/* Lịch sử Tra cứu gần đây (Recent Searches Quick Chips) */}
            {recentSearches.length > 0 && !searchQuery && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-[11px]">
                <span className="text-slate-400 shrink-0 font-medium">
                  {languageMode === "en" ? "Recent:" : "Gần đây:"}
                </span>
                {recentSearches.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedId(item.id);
                      setMobileTab("detail");
                    }}
                    className={`shrink-0 px-2 py-0.5 rounded-md border text-[11px] transition ${
                      item.id === selectedId
                        ? "bg-blue-100 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-semibold"
                        : "bg-slate-100/70 dark:bg-slate-800 border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:border-blue-300"
                    }`}
                  >
                    {item.term.split(" - ")[0]}
                  </button>
                ))}
              </div>
            )}

            {/* Bộ lọc Tab & Số đếm */}
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 p-0.5 rounded-md">
                <button
                  onClick={() => setFilterType("term")}
                  className={`px-2 py-0.5 rounded font-medium transition ${
                    filterType === "term"
                      ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {t.tab_terms}
                </button>
                <button
                  onClick={() => setFilterType("acronym")}
                  className={`px-2 py-0.5 rounded font-medium transition ${
                    filterType === "acronym"
                      ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {t.tab_acronyms}
                </button>
                <button
                  onClick={() => setFilterType("saved")}
                  className={`px-2 py-0.5 rounded font-medium transition flex items-center gap-1 ${
                    filterType === "saved"
                      ? "bg-amber-400 text-amber-950 shadow-xs font-semibold"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                  title={languageMode === "vi" ? "Danh sách các thuật ngữ đã lưu của bạn" : "Your bookmarked items"}
                >
                  <Star size={11} className={filterType === "saved" ? "fill-amber-950" : "fill-amber-400"} />
                  <span>{t.tab_saved} ({bookmarks.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
                <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] px-1 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold" title={languageMode === "en" ? "Use Up/Down Arrow keys to navigate terms" : "Dùng phím Mũi tên Lên/Xuống để chuyển từ"}>
                  ↑↓
                </span>
                <span>
                  {searchResults.length} {t.terms_count}
                </span>
              </div>
            </div>

            {/* Nút Đề xuất thuật ngữ mới (Wiki Contribution Phase 1) */}
            <button
              onClick={() => setIsNewTermModalOpen(true)}
              className="w-full py-1.5 px-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 rounded-lg transition flex items-center justify-center gap-1.5 shadow-xs"
              title={t.tooltip_new_term}
            >
              <PlusCircle size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>{t.btn_new_term}</span>
            </button>
          </div>

          {/* Dải nhảy nhanh A-Z: Hiển thị đầy đủ toàn bộ chữ cái từ A đến Z */}
          {alphabetLetters.length > 0 && (
            <div className="shrink-0 px-2 py-1.5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/60">
              <div className="flex flex-wrap items-center justify-between gap-y-1 text-[11px] font-mono">
                {alphabetLetters.map((l) => (
                  <button
                    key={l}
                    onClick={() => scrollToLetter(l)}
                    className="w-5 h-5 sm:w-5.5 flex items-center justify-center rounded text-slate-500 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-blue-100/70 dark:hover:bg-slate-800 transition font-medium"
                    title={languageMode === "en" ? `Jump to letter ${l}` : `Nhảy tới vần ${l}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Danh sách mục từ cuộn độc lập (render theo lô để giữ DOM nhẹ & mượt) */}
          <div
            onScroll={handleSidebarScroll}
            className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60"
          >
            {isDataLoading ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <Clock size={24} className="mx-auto text-blue-500 animate-spin" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {languageMode === "en"
                    ? "Loading methodology lexicon..."
                    : "Đang tải kho từ điển thuật ngữ..."}
                </p>
              </div>
            ) : dataLoadError ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <AlertTriangle size={24} className="mx-auto text-amber-500" />
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {languageMode === "en"
                    ? "Unable to load dictionary data. Please refresh."
                    : "Không thể tải dữ liệu từ điển. Vui lòng tải lại trang."}
                </p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <BookOpen size={28} className="mx-auto text-slate-300 dark:text-slate-600" />
                <p className="text-sm font-medium">{t.empty_search_title}</p>
                <p className="text-xs">
                  {filterType === "saved" ? t.empty_saved_desc : t.empty_search_desc}
                </p>
              </div>
            ) : (
              <>
                {visibleSearchResults.map((item, idx) => {
                const isSelected = item.id === selectedId;
                const isBookmarked = bookmarksSet.has(item.id);
                return (
                  <button
                    key={item.id}
                    id={`list-item-${item.id}`}
                    onClick={() => {
                      setSelectedId(item.id);
                      setMobileTab("detail");
                    }}
                    className={`w-full text-left p-3 transition flex flex-col gap-1 ${
                      isSelected
                        ? "bg-blue-50/80 dark:bg-blue-950/40 border-l-4 border-blue-600 pl-2.5"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {isBookmarked && (
                          <Star size={12} className="shrink-0 fill-amber-400 text-amber-500" />
                        )}
                        <span
                          className={`text-sm font-semibold tracking-tight truncate ${
                            isSelected
                              ? "text-blue-700 dark:text-blue-300"
                              : "text-slate-800 dark:text-slate-200"
                          }`}
                        >
                          {item.term}
                        </span>
                      </div>
                      {item.doc_type === "acronym" ? (
                        <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                          ACR
                        </span>
                      ) : (
                        <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                    {/* Ở chế độ tiếng Việt: hiển thị nghĩa tiếng Việt; Ở chế độ English: hiển thị đoạn trích nghĩa tiếng Anh */}
                    {languageMode === "vi" ? (
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        {item.vietnamese}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 font-serif">
                        {formatAcademicPlainText(item.snippet)}
                      </p>
                    )}
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                      {item.domain}
                    </span>
                  </button>
                );
              })}
                {visibleListCount < searchResults.length && (
                  <div className="p-3 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleListCount((prev) =>
                          Math.min(searchResults.length, prev + 120)
                        )
                      }
                      className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/30"
                    >
                      {languageMode === "en"
                        ? `Load more (${searchResults.length - visibleListCount} remaining)`
                        : `Tải thêm (còn ${searchResults.length - visibleListCount} mục)`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
          <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 shrink-0">
            <BuyMeCoffeeButton
              languageMode={languageMode}
              size="sm"
              className="w-full justify-center"
            />
          </div>
        </aside>

        {/* NÚT THU GỌN / MỞ RỘNG SIDEBAR */}
        {!isZenMode && (
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="no-print hidden sm:flex absolute left-0 z-20 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-r-md p-1 shadow-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            style={{
              left: isSidebarCollapsed
                ? "0px"
                : "clamp(320px, 20vw + 100px, 384px)"
            }}
            title={isSidebarCollapsed ? t.expand_sidebar : t.collapse_sidebar}
          >
            {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        )}

        {/* ========================================================
            CỘT BÊN PHẢI (70%): NỘI DUNG CHI TIẾT MỤC TỪ ĐIỂN
            ======================================================== */}
        <main
          ref={contentScrollRef}
          onScroll={handleScroll}
          className={`h-full flex-1 overflow-y-auto bg-white dark:bg-slate-900 px-4 sm:px-6 md:px-8 lg:px-10 py-6 transition-all ${
            mobileTab === "list" ? "hidden sm:block" : "block"
          }`}
        >
          {/* Thanh Tiến độ Cuộn đọc (cập nhật trực tiếp qua GPU transform scaleX) */}
          <div
            ref={progressBarRef}
            className="no-print fixed top-14 left-0 w-full h-0.5 bg-blue-600 z-50 origin-left will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />

          {/* KHUNG NỘI DUNG FULL-SCREEN */}
          <div
            className={`w-full space-y-6 ${getFontSizeClass()} print-clean`}
          >
            {/* Thanh điều hướng tức thì trên Mobile (Mobile Instant Navigation Header) */}
            <div className="no-print sm:hidden flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setMobileTab("list")}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-900 transition"
              >
                <ChevronLeft size={16} />
                <span>{languageMode === "en" ? "← Back to Terms List" : "← Danh mục tra cứu"}</span>
              </button>
              <button
                onClick={() => setIsCommandPaletteOpen(true)}
                className="flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-2xs"
              >
                <Search size={13} className="text-blue-600 dark:text-blue-400" />
                <span>Ctrl+K</span>
              </button>
            </div>

            {/* TH1: HIỂN THỊ MỤC TỪ CHÍNH (METHODOLOGY TERM) */}
            {activeTerm && (
              <article className="space-y-6">
                {/* 1. TIÊU ĐỀ THUẬT NGỮ & PHÁT ÂM */}
                <header className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-serif">
                          {activeTerm.term}
                        </h2>
                        {activeTerm.part_of_speech && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 italic">
                            [{activeTerm.part_of_speech}]
                          </span>
                        )}
                        {activeTerm.tier === "flagship" || activeTerm.is_flagship || Boolean(activeTerm.apa_reference && activeTerm.apa_reference.trim().length > 0) ? (
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800 font-bold flex items-center gap-1">
                            ★ {languageMode === "en" ? "Flagship Core" : "Thuật ngữ Cốt lõi"}
                          </span>
                        ) : activeTerm.tier ? (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium capitalize">
                            {activeTerm.tier}
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                            {t.concept_level_badge}
                          </span>
                        )}

                        {activeTerm.expert_status === "verified" ? (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-semibold flex items-center gap-1">
                            <ShieldCheck size={12} /> {languageMode === "en" ? "Verified" : "Đã Thẩm Định"}
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium flex items-center gap-1">
                            <Clock size={12} /> {languageMode === "en" ? "Editorial Dossier" : "Hồ sơ Rà soát"}
                          </span>
                        )}
                      </div>

                      {/* Phiên âm IPA & Nút loa phát âm */}
                      <div className="flex items-center gap-2 text-sm text-slate-500 font-mono">
                        <span>{activeTerm.ipa || "/.../"}</span>
                        <button
                          onClick={() => handlePronounce(activeTerm.term)}
                          className={`no-print p-1.5 rounded-md transition flex items-center gap-1 text-xs font-sans ${
                            isPlayingAudio
                              ? "bg-blue-600 text-white animate-pulse"
                              : "text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-slate-800"
                          }`}
                          title={t.pronounce_tooltip}
                        >
                          <Volume2 size={16} />
                          <span className="text-[11px] font-medium hidden sm:inline">{t.pronounce_button}</span>
                        </button>
                      </div>
                    </div>

                    {/* Nút Bookmark, Xuất Trích Dẫn, Chia sẻ Link & Góp ý */}
                    <div className="no-print flex items-center gap-1.5 shrink-0 flex-wrap sm:flex-nowrap">
                      {/* Nút Bookmark ⭐ */}
                      <button
                        onClick={() => handleToggleBookmark(activeTerm.id)}
                        className={`p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium border rounded-md transition flex items-center gap-1 ${
                          bookmarks.includes(activeTerm.id)
                            ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 font-semibold"
                            : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                        title={bookmarks.includes(activeTerm.id) ? t.save_tooltip_remove : t.save_tooltip_add}
                      >
                        <Bookmark
                          size={14}
                          className={bookmarks.includes(activeTerm.id) ? "fill-amber-400 text-amber-500" : "text-slate-400"}
                        />
                        <span className="hidden sm:inline">
                          {bookmarks.includes(activeTerm.id) ? t.saved_button : t.save_button}
                        </span>
                      </button>

                      <button
                        onClick={handleShareLink}
                        className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-center gap-1 text-slate-700 dark:text-slate-300"
                        title={t.share_button}
                      >
                        {copiedSection === "share_url" ? (
                          <>
                            <Check size={14} className="text-green-600" />
                            <span className="hidden sm:inline">{t.share_copied}</span>
                          </>
                        ) : (
                          <>
                            <LinkIcon size={14} />
                            <span className="hidden sm:inline">{t.share_button}</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => setIsCitationModalOpen(true)}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md transition flex items-center gap-1.5 shadow-xs"
                        title={t.cite_tooltip}
                      >
                        <FileText size={14} />
                        <span>{t.cite_button}</span>
                      </button>

                      {/* Nút Đề xuất Chỉnh sửa Mục từ (Wiki Revision) */}
                      <button
                        onClick={() => handleOpenSectionEdit("all")}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-md transition flex items-center gap-1.5 shadow-xs"
                        title={t.tooltip_edit_term}
                      >
                        <GitPullRequest size={14} className="text-blue-600 dark:text-blue-400" />
                        <span className="hidden sm:inline">{t.btn_edit_term}</span>
                      </button>

                      <button
                        onClick={() => setIsFeedbackModalOpen(true)}
                        className="p-1.5 sm:px-2 sm:py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:border-emerald-300 text-slate-500 hover:text-emerald-600 transition"
                        title={t.feedback_tooltip}
                      >
                        <MessageSquarePlus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Bản dịch tiếng Việt chuẩn hóa & Dị bản (VI) hoặc Tên thuật ngữ tiếng Trung (ZH) */}
                  {dictLang === "vi" && activeTerm.vietnamese && (
                    <div className="space-y-1 group/vn relative">
                      <div className="flex items-center gap-2">
                        <p className="text-lg font-bold text-blue-800 dark:text-blue-400">
                          {activeTerm.vietnamese}
                        </p>
                        <button
                          onClick={() => handleOpenSectionEdit("vietnamese")}
                          className="no-print opacity-60 hover:opacity-100 hover:text-blue-600 dark:hover:text-blue-400 transition p-1 rounded hover:bg-blue-50 dark:hover:bg-slate-800 inline-flex items-center gap-1 text-[11px] font-medium text-slate-400"
                          title="Đề xuất sửa bản dịch tiếng Việt hoặc dị bản"
                        >
                          <Edit3 size={13} />
                          <span className="hidden sm:inline">Sửa bản dịch</span>
                        </button>
                      </div>
                      {activeTerm.vietnamese_variants && activeTerm.vietnamese_variants.length > 0 && (
                        <p className="text-xs text-slate-500 italic">
                          Dị bản thường gặp: {activeTerm.vietnamese_variants.join(" • ")}
                        </p>
                      )}
                    </div>
                  )}
                  {dictLang === "zh" && activeTerm.term_zh && (
                    <div className="space-y-1">
                      <p className="text-lg font-bold text-blue-800 dark:text-blue-400">
                        {activeTerm.term_zh}
                      </p>
                    </div>
                  )}

                  {/* Nhãn phân loại chuyên ngành */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    {getTermDomainTags(activeTerm, dictLang).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </header>

                {/* THANH ĐIỀU HƯỚNG SUB-TABS: MỤC TỪ (ARTICLE) | LỊCH SỬ (HISTORY) | THẢO LUẬN (TALK PAGE) */}
                <nav className="no-print flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs">
                  <button
                    onClick={() => setTermSubTab("article")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                      termSubTab === "article"
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <BookOpen size={13} />
                    <span>{languageMode === "en" ? "Article" : "Mục từ"}</span>
                  </button>

                  <button
                    onClick={() => setTermSubTab("history")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                      termSubTab === "history"
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Clock size={13} />
                    <span>{languageMode === "en" ? "History & Provenance" : "Lịch sử Phiên bản"}</span>
                  </button>

                  <button
                    onClick={() => setTermSubTab("talk")}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                      termSubTab === "talk"
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <MessageSquare size={13} />
                    <span>{languageMode === "en" ? "Talk & Debates" : "Thảo luận Học thuật"}</span>
                  </button>
                </nav>

                {termSubTab === "article" && (
                  <div className="space-y-6">
                    {/* DẢI ĐIỀU HƯỚNG NHANH CÁC PHÂN MỤC TRONG BÀI (IN-FLOW SECTION ANCHORS) */}
                    <StickyTableOfContents
                      sections={tocSections}
                      containerRef={contentScrollRef}
                      languageMode={languageMode}
                    />

                {/* 2. KHỐI ĐỊNH NGHĨA CỐT LÕI */}
                <section id="section-definition" className="p-4 rounded-xl border-l-4 border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} /> {t.sec_definition}
                    </span>
                    <div className="flex items-center gap-1.5 no-print">
                      <button
                        onClick={() => handleOpenSectionEdit("definition")}
                        className="text-slate-400 hover:text-blue-600 transition p-0.5 rounded"
                        title={t.btn_edit_section}
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => handleCopy(getTermDefinition(activeTerm, dictLang), "def")}
                        className="text-slate-400 hover:text-blue-600 transition p-0.5 rounded"
                        title={t.copy_tooltip}
                      >
                        {copiedSection === "def" ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>
                  <FormattedAcademicText
                    content={getTermDefinition(activeTerm, dictLang)}
                    className="text-slate-800 dark:text-slate-200 font-serif text-base sm:text-lg"
                    variant="definition"
                  />
                </section>

                {/* KHỐI VÍ DỤ MINH HỌA */}
                {getTermExample(activeTerm, dictLang) && (
                  <section id="section-example" className="p-4 rounded-xl border-l-4 border-sky-500 bg-sky-50/40 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-900 dark:text-sky-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Lightbulb size={14} /> {t.sec_example}
                      </span>
                      <button
                        onClick={() => handleCopy(getTermExample(activeTerm, dictLang) || "", "example")}
                        className="no-print text-slate-400 hover:text-sky-600 transition p-0.5 rounded"
                        title={t.copy_tooltip}
                      >
                        {copiedSection === "example" ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                      </button>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                      {getTermExample(activeTerm, dictLang)}
                    </p>
                  </section>
                )}

                {/* 2.5 KHỐI CƠ CHẾ VẬN HÀNH & MÔ HÌNH PHƯƠNG PHÁP LUẬN */}
                {getTermOperationalMechanism(activeTerm, dictLang) && (
                  <section id="section-mechanism" className="p-4 rounded-xl border-l-4 border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <Cpu size={14} /> {t.sec_operational_mechanism}
                      </span>
                      <div className="flex items-center gap-1.5 no-print">
                        <button
                          onClick={() => handleCopy(getTermOperationalMechanism(activeTerm, dictLang) || "", "op_mech")}
                          className="text-slate-400 hover:text-indigo-600 transition p-0.5 rounded"
                          title={t.copy_tooltip}
                        >
                          {copiedSection === "op_mech" ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
                        </button>
                      </div>
                    </div>
                    <FormattedAcademicText
                      content={getTermOperationalMechanism(activeTerm, dictLang)}
                      className="text-slate-700 dark:text-slate-300 text-sm sm:text-base"
                      variant="mechanism"
                    />
                  </section>
                )}

                {/* 3. KHỐI BẪY DÙNG TỪ & LỖI THƯỜNG GẶP */}
                {getTermPitfalls(activeTerm, dictLang) && (
                  <section id="section-pitfalls" className="p-4 rounded-xl border-l-4 border-amber-500 bg-amber-50/40 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <AlertTriangle size={14} /> {t.sec_pitfalls}
                      </span>
                      <div className="flex items-center gap-1.5 no-print">
                        <button
                          onClick={() => handleOpenSectionEdit("pitfalls")}
                          className="text-slate-400 hover:text-amber-600 transition p-0.5 rounded"
                          title={t.btn_edit_section}
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => handleCopy(getTermPitfalls(activeTerm, dictLang) || "", "pitfalls")}
                          className="text-slate-400 hover:text-amber-600 transition p-0.5 rounded"
                          title={t.copy_tooltip}
                        >
                          {copiedSection === "pitfalls" ? (
                            <Check size={13} className="text-green-600" />
                          ) : (
                            <Copy size={13} />
                          )}
                        </button>
                      </div>
                    </div>
                    <FormattedAcademicText
                      content={getTermPitfalls(activeTerm, dictLang)}
                      className="text-slate-700 dark:text-slate-300 text-sm sm:text-base"
                      variant="pitfalls"
                    />
                  </section>
                )}

                {/* 4. KHỐI CHỈ SỐ NGƯỠNG HOẶC ĐỐI ĐẦU HỌC THUẬT */}
                {(getTermBenchmarks(activeTerm, dictLang) || getTermDebates(activeTerm, dictLang)) && (
                  <section id="section-benchmarks" className="p-4 rounded-xl border-l-4 border-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 space-y-3">
                    {getTermBenchmarks(activeTerm, dictLang) && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
                          <span className="flex items-center gap-1.5">
                            <Sparkles size={14} /> {t.sec_benchmarks}
                          </span>
                          <div className="flex items-center gap-1.5 no-print">
                            <button
                              onClick={() => handleOpenSectionEdit("benchmarks")}
                              className="text-slate-400 hover:text-emerald-600 transition p-0.5 rounded"
                              title={t.btn_edit_section}
                            >
                              <Edit3 size={13} />
                            </button>
                            <button
                              onClick={() => handleCopy(getTermBenchmarks(activeTerm, dictLang) || "", "benchmarks")}
                              className="text-slate-400 hover:text-emerald-600 transition p-0.5 rounded"
                              title={t.copy_tooltip}
                            >
                              {copiedSection === "benchmarks" ? (
                                <Check size={13} className="text-green-600" />
                              ) : (
                                <Copy size={13} />
                              )}
                            </button>
                          </div>
                        </div>
                        <FormattedAcademicText
                          content={getTermBenchmarks(activeTerm, dictLang)}
                          className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-mono"
                          variant="benchmarks"
                        />
                      </div>
                    )}

                    {getTermDebates(activeTerm, dictLang) && (
                      <div className="space-y-1 pt-2 border-t border-emerald-200/60 dark:border-emerald-900/40">
                        <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
                          {t.sec_debates}
                        </span>
                        <FormattedAcademicText
                          content={getTermDebates(activeTerm, dictLang)}
                          className="text-slate-700 dark:text-slate-300 text-sm sm:text-base"
                          variant="default"
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* 5. CÁC BIẾN THỂ CON / THUẬT NGỮ LIÊN ĐỚI */}
                {activeTerm.corpus_variants && activeTerm.corpus_variants.length > 0 && (
                  <section id="section-variants" className="space-y-2.5 pt-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers size={14} /> {t.sec_variants}
                      </h3>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium hidden sm:inline">
                        {languageMode === "en" ? "Click any variant to jump" : "Nhấp vào biến thể để tra cứu nhanh"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {activeTerm.corpus_variants.map((v, i) => (
                        <div
                          key={i}
                          onClick={() => handleJumpToVariant(v.v)}
                          className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-blue-50/70 dark:hover:bg-slate-800/90 hover:border-blue-300 dark:hover:border-blue-600 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 group shadow-2xs"
                        >
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                                {v.v}
                              </span>{" "}
                              {dictLang === "vi" && v.vn && (
                                <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                                  ({v.vn})
                                </span>
                              )}
                              {dictLang === "zh" && v.zh && (
                                <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                                  （{v.zh}）
                                </span>
                              )}
                              <ArrowRight size={13} className="text-blue-500 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition shrink-0" />
                            </div>
                            {v.rel && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {dictLang === "vi" ? v.rel : dictLang === "zh" ? (v.rel_zh || v.rel_en || v.rel) : (v.rel_en || v.rel)}
                              </p>
                            )}
                          </div>
                          {v.src && (
                            <span className="shrink-0 text-[11px] font-mono text-slate-400">
                              {v.src}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 6. Ý KIẾN THẨM ĐỊNH CỦA HỘI ĐỒNG CHUYÊN GIA (EXPERT REVIEW DOSSIER) */}
                {languageMode === "vi" && activeTerm.expert_notes && (
                  <section id="section-expert-notes" className="p-4 rounded-xl border-l-4 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-950 dark:text-indigo-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={15} className="text-indigo-600 dark:text-indigo-400" />
                        Ghi Chú Hiệu Đính Của Chuyên Gia Thẩm Định
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300">
                        ThS. Trần Thanh Tùng (NTTU)
                      </span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                      {activeTerm.expert_notes}
                    </p>
                  </section>
                )}

                {/* 6.5 KHỐI THUẬT NGỮ LIÊN QUAN & XEM THÊM (RELATED TERMS & CROSS-REFERENCES) */}
                {activeTerm.related_terms && activeTerm.related_terms.length > 0 && (
                  <section id="section-related" className="p-4 sm:p-5 rounded-xl border border-blue-200/80 dark:border-blue-900/50 bg-blue-50/30 dark:bg-blue-950/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
                          <Network size={16} />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                            {t.sec_related_terms}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {t.related_terms_hint}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                      {activeTerm.related_terms.map((relId) => {
                        const relTerm = termsMap.get(relId);
                        if (!relTerm) return null;
                        const relDomainTags = getTermDomainTags(relTerm, languageMode);
                        return (
                          <button
                            key={relId}
                            onClick={() => {
                              setSelectedId(relId);
                              setMobileTab("detail");
                              contentScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                              const el = document.getElementById(`list-item-${relId}`);
                              if (el) {
                                el.scrollIntoView({ block: "nearest", behavior: "smooth" });
                              }
                            }}
                            className="group text-left p-3 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/90 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xs hover:bg-blue-50/40 dark:hover:bg-slate-800 transition flex flex-col justify-between gap-1.5"
                            title={t.jump_tooltip}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-1">
                                {relTerm.term}
                              </span>
                              <ArrowRight size={13} className="shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition" />
                            </div>
                            {dictLang === "vi" && relTerm.vietnamese && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1">
                                {relTerm.vietnamese}
                              </p>
                            )}
                            {dictLang === "zh" && relTerm.term_zh && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1">
                                {relTerm.term_zh}
                              </p>
                            )}
                            <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                              {relDomainTags[0] && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-medium">
                                  {relDomainTags[0]}
                                </span>
                              )}
                              {relDomainTags[1] && relDomainTags[1] !== relDomainTags[0] && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400 font-mono">
                                  #{relDomainTags[1]}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 7. KHỐI TRÍCH DẪN UY TÍN */}
                <footer id="section-citations" className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <GraduationCap size={15} /> {t.sec_literature}
                    </span>
                    <div className="flex items-center gap-1.5 no-print">
                      <button
                        onClick={() => handleOpenSectionEdit("citations")}
                        className="text-slate-400 hover:text-purple-600 transition p-0.5 rounded"
                        title={t.btn_edit_section}
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() =>
                          handleCopy(
                            `${activeTerm.apa_reference || activeTerm.seminal_citation}`,
                            "footer_ref"
                          )
                        }
                        className="text-slate-400 hover:text-purple-600 transition p-0.5 rounded"
                        title={t.copy_tooltip}
                      >
                        {copiedSection === "footer_ref" ? (
                          <Check size={13} className="text-green-600" />
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-600 dark:text-slate-400">
                    {activeTerm.seminal_citation && (
                      <p>
                        <strong className="text-slate-700 dark:text-slate-300">
                          {t.seminal_paper_label}
                        </strong>{" "}
                        {renderAcademicInline(activeTerm.seminal_citation)}
                      </p>
                    )}
                    {activeTerm.apa_reference && (
                      <p>
                        <strong className="text-slate-700 dark:text-slate-300">
                          {t.textbook_apa_label}
                        </strong>{" "}
                        {renderAcademicInline(activeTerm.apa_reference)}
                      </p>
                    )}
                  </div>
                </footer>

                {/* 11. KHỐI VINH DANH HỌC GIẢ HIỆU ĐÍNH (SCHOLARLY CONTRIBUTORS ATTRIBUTION) */}
                <section id="section-provenance" className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
                  <div className="flex items-center justify-between text-xs border-b border-slate-200/60 dark:border-slate-800 pb-2">
                    <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-bold">
                      <Award size={14} className="text-amber-500" />
                      <span>{languageMode === "en" ? "Scholarly Attribution & Provenance" : "Ghi Nhận Đóng Góp & Thẩm Định Học Thuật"}</span>
                    </div>
                    <Link 
                      href="/hall-of-fame" 
                      className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>{languageMode === "en" ? "Hall of Fame" : "Bảng Vinh danh"}</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-start gap-2">
                      <ShieldCheck size={16} className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                      <div>
                        <strong className="text-slate-900 dark:text-white block font-sans">
                          {languageMode === "en" ? "Foundation Editorial Board" : "Hội đồng Biên soạn & Khởi tạo"}
                        </strong>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                          {languageMode === "en" 
                            ? "Research Methodology Lexicon Editorial Committee & Peer Reviewers" 
                            : "Hội đồng Biên soạn Từ điển Phương pháp Nghiên cứu Khoa học"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Users size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <div>
                        <strong className="text-slate-900 dark:text-white block font-sans">
                          {languageMode === "en" ? "Community Peer Review" : "Đóng góp & Hiệu đính Cộng đồng"}
                        </strong>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                          {languageMode === "en"
                            ? "Approved scholarly revisions earn credit in the Scholarly Hall of Fame."
                            : "Các bản hiệu đính được phê duyệt sẽ được ghi danh vĩnh viễn trên Bảng Vinh danh."}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* TAB LỊCH SỬ PHIÊN BẢN (REVISION HISTORY & VISUAL DIFF) */}
            {termSubTab === "history" && (
              <div className="pt-2">
                <TermHistoryView
                  termId={activeTerm.id}
                  termName={activeTerm.term}
                  initialCitation={activeTerm.apa_reference || activeTerm.seminal_citation}
                  languageMode={languageMode}
                />
              </div>
            )}

            {/* TAB THẢO LUẬN HỌC THUẬT (TALK PAGE / DISCUSSION THREADS) */}
            {termSubTab === "talk" && (
              <div className="pt-2">
                <TermDiscussionView
                  termId={activeTerm.id}
                  termName={activeTerm.term}
                  currentUser={currentUser}
                  languageMode={languageMode}
                />
              </div>
            )}
          </article>
        )}

            {/* TH2: HIỂN THỊ MỤC TỪ VIẾT TẮT (ACADEMIC ACRONYM) */}
            {activeAcronym && (
              <article className="space-y-6">
                <header className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded bg-amber-500 text-white font-extrabold text-lg tracking-wider font-mono">
                        {activeAcronym.key}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                        {t.acronym_badge}
                      </span>
                      {activeAcronym.expert_status === "verified" ? (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-semibold flex items-center gap-1">
                          <ShieldCheck size={12} /> {languageMode === "en" ? "Verified" : "Đã Thẩm Định"}
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium flex items-center gap-1">
                          <Clock size={12} /> {languageMode === "en" ? "Editorial Dossier" : "Hồ sơ Rà soát"}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Nút Bookmark cho Acronym */}
                      <button
                        onClick={() => handleToggleBookmark(selectedId)}
                        className={`p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium border rounded-md transition flex items-center gap-1 ${
                          bookmarks.includes(selectedId)
                            ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 font-semibold"
                            : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                        title={bookmarks.includes(selectedId) ? t.save_tooltip_remove : t.save_tooltip_add}
                      >
                        <Bookmark
                          size={14}
                          className={bookmarks.includes(selectedId) ? "fill-amber-400 text-amber-500" : "text-slate-400"}
                        />
                        <span className="hidden sm:inline">
                          {bookmarks.includes(selectedId) ? t.saved_button : t.save_button}
                        </span>
                      </button>

                      <button
                        onClick={handleShareLink}
                        className="no-print px-2.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-center gap-1 text-slate-700 dark:text-slate-300"
                        title={t.share_button}
                      >
                        {copiedSection === "share_url" ? (
                          <>
                            <Check size={14} className="text-green-600" />
                            <span className="hidden sm:inline">{t.share_copied}</span>
                          </>
                        ) : (
                          <>
                            <LinkIcon size={14} />
                            <span className="hidden sm:inline">{t.share_button}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-serif">
                    {activeAcronym.full_name}
                  </h2>

                  {/* Bản dịch tiếng Việt (VI) hoặc tiếng Trung (ZH) */}
                  {dictLang === "vi" && activeAcronym.vietnamese && (
                    <p className="text-lg font-bold text-blue-800 dark:text-blue-400">
                      {activeAcronym.vietnamese}
                    </p>
                  )}
                  {dictLang === "zh" && activeAcronym.zh && (
                    <p className="text-lg font-bold text-blue-800 dark:text-blue-400">
                      {activeAcronym.zh}
                    </p>
                  )}
                </header>

                {/* Mục đích & Bản chất */}
                <section className="p-4 rounded-xl border-l-4 border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} /> {t.sec_acronym_purpose}
                    </span>
                    <button
                      onClick={() => handleCopy(getAcronymPurpose(activeAcronym, dictLang), "acronym_def")}
                      className="no-print text-slate-400 hover:text-blue-600 transition"
                      title={t.copy_tooltip}
                    >
                      {copiedSection === "acronym_def" ? (
                        <Check size={13} className="text-green-600" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                  </div>
                  <FormattedAcademicText
                    content={getAcronymPurpose(activeAcronym, dictLang)}
                    className="text-slate-800 dark:text-slate-200 font-serif text-base sm:text-lg"
                    variant="definition"
                  />
                </section>

                {/* Ngưỡng tham chiếu */}
                {getAcronymBenchmark(activeAcronym, dictLang) && (
                  <section className="p-4 rounded-xl border-l-4 border-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 space-y-2">
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={14} /> {t.sec_acronym_benchmark}
                    </div>
                    <FormattedAcademicText
                      content={getAcronymBenchmark(activeAcronym, dictLang)}
                      className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-mono"
                      variant="benchmarks"
                    />
                  </section>
                )}

                {/* Ý KIẾN THẨM ĐỊNH CỦA HỘI ĐỒNG CHUYÊN GIA CHO TỪ VIẾT TẮT */}
                {activeAcronym.expert_notes && (
                  <section className="p-4 rounded-xl border-l-4 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-950 dark:text-indigo-300 uppercase tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={15} className="text-indigo-600 dark:text-indigo-400" />
                        {languageMode === "en" ? "Editorial Board & Expert Review Guidance" : "Ghi Chú Hiệu Đính Của Chuyên Gia Thẩm Định"}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300">
                        ThS. Trần Thanh Tùng (NTTU)
                      </span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                      {activeAcronym.expert_notes}
                    </p>
                  </section>
                )}
              </article>
            )}

            {/* TRẠNG THÁI CHỜ KHI CHƯA CHỌN MỤC TỪ NÀO (/tra-cuu-tu-dien sạch) */}
            {!activeTerm && !activeAcronym && (
              <div className="max-w-2xl mx-auto py-8 sm:py-12 space-y-6">
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                    <BookOpen size={14} />
                    <span>
                      {languageMode === "en"
                        ? `${displayTermsCount.toLocaleString("en-US")} Terms · ${displayAcronymsCount} Acronyms`
                        : `${displayTermsCount.toLocaleString("vi-VN")} Thuật ngữ · ${displayAcronymsCount} Từ viết tắt`}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {languageMode === "en"
                      ? "Select or search a methodology term"
                      : "Chọn hoặc tìm kiếm thuật ngữ phương pháp nghiên cứu"}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {languageMode === "en"
                      ? "Browse the index on the left, press Ctrl + K to open quick search, or jump directly to one of the foundational Q1 concepts below."
                      : "Chọn một mục từ ở danh sách bên trái, nhấn Ctrl + K để tìm kiếm nhanh, hoặc mở trực tiếp một khái niệm nền tảng chuẩn Q1 bên dưới."}
                  </p>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => setIsCommandPaletteOpen(true)}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-sm text-slate-600 dark:text-slate-300 shadow-xs transition cursor-pointer"
                  >
                    <Search size={16} className="text-blue-600 dark:text-blue-400" />
                    <span>
                      {languageMode === "en"
                        ? "Quick search terms, acronyms, cutoffs..."
                        : "Tìm nhanh thuật ngữ, từ viết tắt, ngưỡng kiểm định..."}
                    </span>
                    <kbd className="px-1.5 py-0.5 text-[11px] font-mono rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500">
                      Ctrl + K
                    </kbd>
                  </button>
                </div>

                <div className="pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 text-center mb-3">
                    {languageMode === "en"
                      ? "Popular Foundational Concepts"
                      : "Khái niệm nền tảng tra cứu nhiều nhất"}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      { id: "construct-validity", label: "Construct Validity" },
                      { id: "endogeneity", label: "Endogeneity (IV / 2SLS)" },
                      { id: "heterotrait-monotrait-ratio-of-correlations-htmt", label: "HTMT Ratio" },
                      { id: "difference-in-differences", label: "Difference-in-Differences" },
                      { id: "common-method-bias", label: "Common Method Bias" },
                      { id: "gioia-methodology", label: "Gioia Methodology" },
                      { id: "critical-realism", label: "Critical Realism" },
                      { id: "systematic-literature-review", label: "PRISMA 2020" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedId(item.id);
                          setMobileTab("detail");
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-700 dark:hover:text-blue-300 transition shadow-2xs cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* NÚT NỔI QUAY LẠI DANH SÁCH TRÊN DI ĐỘNG (MOBILE FLOATING BACK BUTTON) */}
      {mobileTab === "detail" && (
        <button
          onClick={() => setMobileTab("list")}
          className="no-print sm:hidden fixed bottom-5 right-5 z-40 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-4 py-2.5 rounded-full shadow-2xl border border-blue-500/50 flex items-center gap-2 text-xs font-semibold transition"
          title={languageMode === "en" ? "Back to list" : "Quay lại danh sách"}
        >
          <ChevronLeft size={16} />
          <span>{languageMode === "en" ? `List (${searchResults.length})` : `Danh mục (${searchResults.length})`}</span>
        </button>
      )}

      {/* MODAL XUẤT TRÍCH DẪN ĐA ĐỊNH DẠNG (APA / BibTeX / RIS) */}
      {activeTerm && (
        <CitationModal
          term={activeTerm}
          isOpen={isCitationModalOpen}
          onClose={() => setIsCitationModalOpen(false)}
          languageMode={languageMode}
        />
      )}

      {/* MODAL GÓP Ý & BÁO LỖI HỌC THUẬT */}
      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        currentTerm={activeTerm ? { id: activeTerm.id, term: activeTerm.term } : undefined}
        userEmail={currentUser?.email || undefined}
        languageMode={languageMode}
      />

      {/* MODAL ĐỀ XUẤT CHỈNH SỬA MỤC TỪ (WIKI REVISION - PHASE 1) */}
      {activeTerm && (
        <EditTermModal
          term={activeTerm}
          section={editSection}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          languageMode={languageMode}
          currentUser={currentUser}
          onLoginRequired={() => setIsLoginModalOpen(true)}
        />
      )}

      {/* MODAL ĐỀ XUẤT THUẬT NGỮ MỚI (WIKI NEW TERM - PHASE 1) */}
      <NewTermModal
        isOpen={isNewTermModalOpen}
        onClose={() => setIsNewTermModalOpen(false)}
        languageMode={languageMode}
        currentUser={currentUser}
        onLoginRequired={() => setIsLoginModalOpen(true)}
      />

      {/* MODAL ĐĂNG NHẬP / XÁC THỰC DANH TÍNH HỌC THUẬT */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
          if (user?.uid) {
            fetchUserBookmarks(user.uid).then((bks) => setBookmarks(bks));
          }
        }}
        languageMode={languageMode}
      />

      {/* COMMAND PALETTE TOÀN CẦU (CTRL + K / CMD + K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        terms={terms}
        acronyms={acronyms}
        languageMode={languageMode}
        onSelectTerm={(id) => {
          setSelectedId(id);
          setMobileTab("detail");
        }}
        onToggleLanguage={() => handleToggleLanguage(languageMode === "vi" ? "en" : "vi")}
        onToggleZenMode={() => setIsZenMode((prev) => !prev)}
        onOpenNewTermModal={() => setIsNewTermModalOpen(true)}
        onFilterSaved={() => setFilterType("saved")}
        recentSearches={recentSearches}
        onClearRecentSearches={handleClearRecentSearches}
      />

      {/* MODAL TRA CỨU & THẨM ĐỊNH TẠP CHÍ KHOA HỌC (SCOPUS / WOS / HĐGSNN / ZALO BOT) */}
      <JournalVerificationModal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
        languageMode={languageMode}
      />
    </div>
  );
}
