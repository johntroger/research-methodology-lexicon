"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  ArrowRight,
  Compass,
  Columns2,
  LayoutGrid,
  RotateCcw,
  X,
  AlertTriangle,
  Wrench,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  METHOD_GROUPS,
  RESEARCH_METHODS,
  AI_SHIFT_LABELS,
  MethodGroupId,
  AiShiftLevel,
  MethodGoalTag,
  MethodDataTag,
  AiPreference,
  recommendMethods,
} from "@/lib/research-methods-data";

const QUICK_COMPARE_PAIRS: {
  label: string;
  a: string;
  b: string;
}[] = [
  { label: "PLS-SEM vs. fsQCA", a: "cb-sem-pls-sem", b: "fsqca-configurational" },
  { label: "DID vs. Synthetic Control", a: "difference-in-differences", b: "synthetic-control-matching" },
  { label: "Gioia vs. Thematic Analysis", a: "gioia-grounded-theory", b: "thematic-content-analysis" },
  { label: "SLR vs. Bibliometrics", a: "systematic-literature-review", b: "bibliometric-analysis" },
];

export default function ResearchMethodsHub() {
  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // View mode
  const [viewMode, setViewMode] = useState<"directory" | "compare">("directory");

  // Interactive Method Selector
  const [goal, setGoal] = useState<MethodGoalTag>("test-model");
  const [dataType, setDataType] = useState<MethodDataTag>("survey");
  const [aiPref, setAiPref] = useState<AiPreference>("balanced");

  // Directory Filters
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<MethodGroupId | "all">("all");
  const [shiftFilter, setShiftFilter] = useState<AiShiftLevel | "all">("all");

  // Comparator
  const [compareA, setCompareA] = useState<string>("cb-sem-pls-sem");
  const [compareB, setCompareB] = useState<string>("fsqca-configurational");

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }
  }, []);

  const handleToggleLanguage = (mode: "vi" | "en") => {
    setLanguageMode(mode);
    localStorage.setItem("rv_lang", mode);
  };

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    applyDocumentTheme(next);
  };

  const isEn = languageMode === "en";

  const recommendations = useMemo(
    () => recommendMethods(goal, dataType, aiPref),
    [goal, dataType, aiPref]
  );

  const filteredMethods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_METHODS.filter((m) => {
      if (groupFilter !== "all" && m.group !== groupFilter) return false;
      if (shiftFilter !== "all" && m.aiShiftLevel !== shiftFilter) return false;
      if (!q) return true;
      const hay = [
        m.nameVi,
        m.nameEn,
        m.shortName,
        m.summaryVi,
        m.summaryEn,
        m.aiBreakthroughVi,
        m.aiBreakthroughEn,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, groupFilter, shiftFilter]);

  const methodA =
    RESEARCH_METHODS.find((m) => m.slug === compareA) ?? RESEARCH_METHODS[0];
  const methodB =
    RESEARCH_METHODS.find((m) => m.slug === compareB) ?? RESEARCH_METHODS[1];

  const getShiftBadgeCls = (lvl: AiShiftLevel) => {
    if (lvl === "transform") {
      return "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800";
    }
    if (lvl === "augment") {
      return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800";
    }
    return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
  };

  const hasFilters =
    query.trim() !== "" || groupFilter !== "all" || shiftFilter !== "all";

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="min-h-screen flex flex-col bg-[#faf8f4] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <SiteHeader
          languageMode={languageMode}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Sub-Header */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm sticky top-16 z-40">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <Compass size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold leading-none mb-0.5">
                  {isEn
                    ? "Traditional vs. AI-Augmented Methods"
                    : "Truyền thống ↔ Khi Tích hợp AI"}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {isEn
                    ? "Research Methods Atlas (26 Methods · 6 Groups)"
                    : "Phương pháp Nghiên cứu Khoa học (26 Phương pháp · 6 Nhóm)"}
                </h1>
              </div>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode("directory")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                  viewMode === "directory"
                    ? "bg-white dark:bg-amber-600 text-amber-700 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <LayoutGrid size={13} />
                <span>{isEn ? "All 26 Methods" : "Danh mục 26 PP"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("compare")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                  viewMode === "compare"
                    ? "bg-white dark:bg-amber-600 text-amber-700 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <Columns2 size={13} />
                <span>{isEn ? "Compare 2 Methods" : "So sánh song song"}</span>
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* INTERACTIVE METHOD SELECTOR */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-amber-900/60 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400 mb-1">
                <Sparkles size={13} />
                <span>
                  {isEn
                    ? "Interactive Method Selector"
                    : "Bộ Gợi ý Chọn Phương pháp Thông minh"}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {isEn
                  ? "Find the right method — and see how AI transforms it"
                  : "Chọn đúng phương pháp — và xem AI làm thay đổi nó như thế nào"}
              </h2>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isEn ? "1. Research Objective" : "1. Mục tiêu nghiên cứu"}
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as MethodGoalTag)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-medium"
                  >
                    <option value="explore">
                      {isEn ? "Explore phenomenon / build theory" : "Khám phá hiện tượng / xây lý thuyết"}
                    </option>
                    <option value="test-model">
                      {isEn ? "Test model / hypotheses" : "Kiểm định mô hình / giả thuyết"}
                    </option>
                    <option value="causal">
                      {isEn ? "Identify causal effect" : "Chứng minh tác động nhân quả"}
                    </option>
                    <option value="synthesize">
                      {isEn ? "Synthesize existing literature" : "Tổng hợp tài liệu / tri thức"}
                    </option>
                    <option value="simulate">
                      {isEn ? "Simulate / design artifact" : "Mô phỏng / thiết kế tạo tác"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isEn ? "2. Available Data" : "2. Dữ liệu hiện có"}
                  </label>
                  <select
                    value={dataType}
                    onChange={(e) => setDataType(e.target.value as MethodDataTag)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-medium"
                  >
                    <option value="survey">
                      {isEn ? "Survey / questionnaire" : "Khảo sát / bảng hỏi"}
                    </option>
                    <option value="text-interview">
                      {isEn ? "Interviews / text corpus" : "Phỏng vấn / văn bản"}
                    </option>
                    <option value="panel-secondary">
                      {isEn ? "Panel / secondary archival" : "Dữ liệu bảng / thứ cấp"}
                    </option>
                    <option value="papers">
                      {isEn ? "Published papers (Scopus/WoS)" : "Bài báo khoa học (Scopus/WoS)"}
                    </option>
                    <option value="network-sim">
                      {isEn ? "Networks / simulation rules" : "Mạng lưới / quy tắc mô phỏng"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isEn ? "3. AI Integration Preference" : "3. Mức độ ứng dụng AI"}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
                    {(
                      [
                        { id: "low", vi: "Ít AI", en: "Light" },
                        { id: "balanced", vi: "Cân bằng", en: "Balanced" },
                        { id: "high", vi: "Đột phá", en: "AI-First" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAiPref(opt.id)}
                        className={`py-1.5 rounded-lg cursor-pointer transition ${
                          aiPref === opt.id
                            ? "bg-white dark:bg-amber-600 text-amber-700 dark:text-white shadow-2xs"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {isEn ? opt.en : opt.vi}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top 3 Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendations.map((m, idx) => (
                  <Link
                    key={m.slug}
                    href={`/phuong-phap-nghien-cuu/${m.slug}`}
                    className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500 transition flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                          #{idx + 1} · {m.matchScore}% Match
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getShiftBadgeCls(m.aiShiftLevel)}`}
                        >
                          {isEn
                            ? AI_SHIFT_LABELS[m.aiShiftLevel].en
                            : AI_SHIFT_LABELS[m.aiShiftLevel].vi}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition">
                        {isEn ? m.nameEn : m.nameVi}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
                      <span>{isEn ? "Open full profile" : "Xem trang chi tiết"}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {viewMode === "directory" ? (
            <div className="space-y-6">
              {/* Filter Bar */}
              <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={
                        isEn
                          ? "Search 26 methods (DID, Gioia, PLS-SEM, fsQCA, ABM...)"
                          : "Tìm trong 26 phương pháp (DID, Gioia, PLS-SEM, fsQCA, ABM...)"
                      }
                      className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <select
                    value={shiftFilter}
                    onChange={(e) =>
                      setShiftFilter(e.target.value as AiShiftLevel | "all")
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                  >
                    <option value="all">
                      {isEn ? "AI Shift: All levels" : "Mức biến đổi AI: Tất cả"}
                    </option>
                    <option value="accelerate">
                      {isEn ? "Accelerates Workflow" : "Tăng tốc quy trình"}
                    </option>
                    <option value="augment">
                      {isEn ? "Augments Capability" : "Mở rộng năng lực"}
                    </option>
                    <option value="transform">
                      {isEn ? "Transforms Paradigm" : "Tái định hình phương pháp"}
                    </option>
                  </select>

                  {hasFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setGroupFilter("all");
                        setShiftFilter("all");
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>{isEn ? "Reset" : "Đặt lại"}</span>
                    </button>
                  )}
                </div>

                {/* Group Pills */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setGroupFilter("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                      groupFilter === "all"
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {isEn ? "All (26)" : "Tất cả (26)"}
                  </button>
                  {METHOD_GROUPS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGroupFilter(g.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                        groupFilter === g.id
                          ? "bg-amber-600 text-white border-amber-600"
                          : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                      }`}
                    >
                      {g.number}. {isEn ? g.nameEn : g.nameVi}
                    </button>
                  ))}
                </div>
              </section>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMethods.map((m) => {
                  const gMeta = METHOD_GROUPS.find((g) => g.id === m.group);
                  return (
                    <article
                      key={m.slug}
                      className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 p-5 shadow-2xs transition flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">
                            {m.code} · {isEn ? gMeta?.nameEn : gMeta?.nameVi}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${getShiftBadgeCls(m.aiShiftLevel)}`}
                          >
                            {isEn
                              ? AI_SHIFT_LABELS[m.aiShiftLevel].en
                              : AI_SHIFT_LABELS[m.aiShiftLevel].vi}
                          </span>
                        </div>

                        <Link href={`/phuong-phap-nghien-cuu/${m.slug}`}>
                          <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition leading-snug">
                            {isEn ? m.nameEn : m.nameVi}
                          </h3>
                        </Link>
                        {!isEn && (
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {m.nameEn}
                          </div>
                        )}
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {isEn ? m.summaryEn : m.summaryVi}
                        </p>

                        <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 text-[11px] text-amber-950 dark:text-amber-100 leading-relaxed line-clamp-3">
                          <span className="font-bold text-amber-700 dark:text-amber-400">
                            {isEn ? "With AI: " : "Khi có AI: "}
                          </span>
                          {isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCompareA(m.slug);
                            setViewMode("compare");
                            window.scrollTo({ top: 320, behavior: "smooth" });
                          }}
                          className="text-[11px] font-semibold text-slate-500 hover:text-amber-700 dark:hover:text-amber-400 cursor-pointer"
                        >
                          {isEn ? "Compare" : "So sánh"}
                        </button>
                        <Link
                          href={`/phuong-phap-nghien-cuu/${m.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                        >
                          <span>{isEn ? "Open URL" : "Xem chi tiết"}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            /* SIDE-BY-SIDE COMPARATOR */
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    {isEn ? "Quick pairs:" : "Cặp so sánh phổ biến:"}
                  </span>
                  {QUICK_COMPARE_PAIRS.map((pair) => (
                    <button
                      key={pair.label}
                      type="button"
                      onClick={() => {
                        setCompareA(pair.a);
                        setCompareB(pair.b);
                      }}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 cursor-pointer"
                    >
                      {pair.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select
                    value={compareA}
                    onChange={(e) => setCompareA(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
                  >
                    {RESEARCH_METHODS.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.code}. {isEn ? m.nameEn : m.nameVi}
                      </option>
                    ))}
                  </select>
                  <select
                    value={compareB}
                    onChange={(e) => setCompareB(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
                  >
                    {RESEARCH_METHODS.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.code}. {isEn ? m.nameEn : m.nameVi}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[methodA, methodB].map((m) => (
                  <div
                    key={m.slug}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
                  >
                    <div>
                      <span
                        className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-2 ${getShiftBadgeCls(m.aiShiftLevel)}`}
                      >
                        {isEn
                          ? AI_SHIFT_LABELS[m.aiShiftLevel].en
                          : AI_SHIFT_LABELS[m.aiShiftLevel].vi}
                      </span>
                      <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white">
                        {isEn ? m.nameEn : m.nameVi}
                      </h3>
                    </div>

                    <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white block mb-0.5">
                        {isEn ? "Core purpose:" : "Bản chất:"}
                      </strong>
                      {isEn ? m.summaryEn : m.summaryVi}
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/40 text-xs leading-relaxed">
                      <strong className="text-amber-800 dark:text-amber-300 block mb-0.5">
                        {isEn ? "AI Breakthrough:" : "Thay đổi đột phá khi có AI:"}
                      </strong>
                      {isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi}
                    </div>

                    <div className="text-xs space-y-1">
                      <strong className="text-slate-800 dark:text-slate-200 flex items-center gap-1">
                        <Wrench size={12} />
                        {isEn ? "Tools:" : "Công cụ:"}
                      </strong>
                      <div className="flex flex-wrap gap-1">
                        {[...m.traditionalTools, ...m.aiTools].map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 text-xs space-y-1">
                      <strong className="text-rose-700 dark:text-rose-300 flex items-center gap-1">
                        <AlertTriangle size={12} />
                        {isEn ? "Q1 Pitfalls:" : "Bẫy phản biện Q1:"}
                      </strong>
                      {(isEn ? m.q1PitfallsEn : m.q1PitfallsVi).map((p, i) => (
                        <div key={i}>• {p}</div>
                      ))}
                    </div>

                    <Link
                      href={`/phuong-phap-nghien-cuu/${m.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <span>{isEn ? "Open dedicated URL" : "Mở trang URL riêng"}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
