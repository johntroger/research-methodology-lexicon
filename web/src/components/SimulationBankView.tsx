"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Star,
  Info,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { pickTri } from "@/lib/research-simulation-data";
import {
  SIMULATION_BANK_TOPICS,
  BANK_CATEGORIES,
  BANK_DIFFICULTIES,
  type SimulationBankTopic,
  type BankCategory,
  type TopicDifficulty,
} from "@/lib/research-simulation-bank";
import { THEORY_LIBRARY, type ResearchTrack } from "@/lib/research-simulation-engine";

const PAGE_SIZE = 9;

interface SimulationBankViewProps {
  activeTopicId: string | null;
  onSelectTopic: (topic: SimulationBankTopic) => void;
  onStartCustom: () => void;
}

export default function SimulationBankView({
  activeTopicId,
  onSelectTopic,
  onStartCustom,
}: SimulationBankViewProps) {
  const { lang, tx } = useLanguage();

  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<BankCategory | "all">("all");
  const [selectedTrack, setSelectedTrack] = useState<ResearchTrack | "all">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<TopicDifficulty | "all">("all");
  const [selectedTheory, setSelectedTheory] = useState<string | "all">("all");
  const [sortBy, setSortBy] = useState<"featured" | "beginner" | "sample">("featured");
  const [page, setPage] = useState<number>(1);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedTrack("all");
    setSelectedDifficulty("all");
    setSelectedTheory("all");
    setSortBy("featured");
    setPage(1);
  };

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SIMULATION_BANK_TOPICS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (selectedTrack !== "all" && item.recommendedTrack !== selectedTrack) return false;
      if (selectedDifficulty !== "all" && item.difficulty !== selectedDifficulty) return false;
      if (selectedTheory !== "all" && !item.theories.includes(selectedTheory)) return false;
      if (q) {
        const haystack = [
          pickTri(lang, item.title),
          pickTri(lang, item.summary),
          pickTri(lang, item.factorX),
          pickTri(lang, item.outcomeY),
          pickTri(lang, item.population),
          item.theories.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const diffOrder: Record<TopicDifficulty, number> = { beginner: 1, intermediate: 2, advanced: 3 };
    return [...list].sort((a, b) => {
      if (sortBy === "featured") {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      if (sortBy === "beginner") {
        return diffOrder[a.difficulty] - diffOrder[b.difficulty];
      }
      return b.defaultQuanN - a.defaultQuanN;
    });
  }, [query, selectedCategory, selectedTrack, selectedDifficulty, selectedTheory, sortBy, lang]);

  const totalPages = Math.max(1, Math.ceil(filteredTopics.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedTopics = filteredTopics.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of SIMULATION_BANK_TOPICS) {
      counts[t.category] = (counts[t.category] || 0) + 1;
    }
    return counts;
  }, []);

  const hasActiveFilter =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedTrack !== "all" ||
    selectedDifficulty !== "all" ||
    selectedTheory !== "all";

  return (
    <div className="flex-1 min-h-0 w-full grid grid-cols-1 lg:grid-cols-12">
      {/* LEFT E-COMMERCE FILTER SIDEBAR */}
      <aside className="lg:col-span-3 xl:col-span-3 min-h-0 lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D19] p-4 sm:p-5 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <SlidersHorizontal size={14} className="text-rose-500" />
            <span>{tx({ vi: "Bộ lọc Ngân hàng", en: "Marketplace Filters", zh: "课题库筛选" })}</span>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
            >
              <RotateCcw size={11} />
              {tx({ vi: "Xóa lọc", en: "Reset", zh: "重置" })}
            </button>
          )}
        </div>

        {/* Search box */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={tx({
              vi: "Tìm chủ đề, biến số, lý thuyết...",
              en: "Search topic, variable, theory...",
              zh: "搜索课题、变量或理论……",
            })}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        {/* Custom Topic CTA */}
        <button
          type="button"
          onClick={onStartCustom}
          className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:opacity-95 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs transition"
        >
          <PenLine size={14} />
          {tx({
            vi: "Tự nhập Đề tài của Riêng Bạn →",
            en: "Enter Your Own Custom Topic →",
            zh: "输入你自己的定制课题 →",
          })}
        </button>

        {/* Category Filter */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400">
            {tx({ vi: "Lĩnh vực nghiên cứu", en: "Research Domain", zh: "研究领域" })}
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setPage(1);
            }}
            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              selectedCategory === "all"
                ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
            }`}
          >
            <span>{tx({ vi: "Tất cả lĩnh vực", en: "All Domains", zh: "全部领域" })}</span>
            <span className="font-mono text-[10px] opacity-70">{SIMULATION_BANK_TOPICS.length}</span>
          </button>
          {BANK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setPage(1);
              }}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                selectedCategory === cat.id
                  ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
              }`}
            >
              <span>{pickTri(lang, cat.label)}</span>
              <span className="font-mono text-[10px] opacity-70">{categoryCounts[cat.id] || 0}</span>
            </button>
          ))}
        </div>

        {/* Track Filter */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400">
            {tx({ vi: "Hướng phương pháp", en: "Methodology Track", zh: "推荐研究路径" })}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: "all", label: tx({ vi: "Tất cả", en: "All", zh: "全部" }) },
                { id: "qualitative", label: tx({ vi: "Định tính", en: "Qualitative", zh: "定性" }) },
                { id: "quantitative", label: tx({ vi: "Định lượng", en: "Quantitative", zh: "定量" }) },
                { id: "mixed", label: tx({ vi: "Mixed Methods", en: "Mixed", zh: "混合方法" }) },
              ] as const
            ).map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  setSelectedTrack(tr.id);
                  setPage(1);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                  selectedTrack === tr.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Filter */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400">
            {tx({ vi: "Mức độ phù hợp", en: "Difficulty Level", zh: "适用难度" })}
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setSelectedDifficulty("all");
                setPage(1);
              }}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedDifficulty === "all"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tx({ vi: "Mọi cấp độ", en: "All Levels", zh: "全部难度" })}
            </button>
            {BANK_DIFFICULTIES.map((df) => (
              <button
                key={df.id}
                type="button"
                onClick={() => {
                  setSelectedDifficulty(df.id);
                  setPage(1);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  selectedDifficulty === df.id
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {pickTri(lang, df.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Theory Tag Filter */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400">
            {tx({ vi: "Lý thuyết nền", en: "Foundational Theory", zh: "基础理论标签" })}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedTheory("all");
                setPage(1);
              }}
              className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold border cursor-pointer ${
                selectedTheory === "all"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900"
                  : "border-slate-200 dark:border-slate-800 text-slate-500"
              }`}
            >
              ALL
            </button>
            {THEORY_LIBRARY.map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => {
                  setSelectedTheory(th.id);
                  setPage(1);
                }}
                className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold border cursor-pointer ${
                  selectedTheory === th.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {th.id}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* RIGHT E-COMMERCE 3x3 TOPIC GRID (MAX 9 PER PAGE) */}
      <section className="lg:col-span-9 xl:col-span-9 min-h-0 lg:overflow-y-auto px-4 sm:px-6 py-5 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Illustrative Example Notice Banner */}
          <div className="p-3.5 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
            <Info size={15} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>
                {tx({
                  vi: "Lưu ý học thuật:",
                  en: "Academic Notice:",
                  zh: "学术说明：",
                })}
              </strong>{" "}
              {tx({
                vi: "Tất cả các chủ đề và số liệu kiểm định trong Ngân hàng hiện tại chỉ là ví dụ minh họa mô phỏng nhằm giúp người mới làm quen quy trình nghiên cứu khoa học (không phải số liệu thực nghiệm chính thức). Các bộ tình huống mô phỏng dựa trên bài báo quốc tế Q1 thực tế sẽ tiếp tục được cập nhật trong thời gian tới.",
                en: "All topics and statistical outputs currently listed in this Bank are illustrative simulation examples designed to help beginners practice research methodology (not official empirical findings). Curated cases grounded in real Q1 journal articles will be added in upcoming updates.",
                zh: "当前课题库中的所有主题与统计结果均为用于科研方法教学演练的模拟示例（非正式实证发表数据）。基于真实 Q1 国际期刊论文的案例库将在后续版本中持续更新。",
              })}
            </div>
          </div>

          {/* Top Sort & Result Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles size={18} className="text-rose-500" />
                {tx({
                  vi: "Ngân hàng Chủ đề Mô phỏng Nghiên cứu",
                  en: "Research Simulation Topic Bank",
                  zh: "科研模拟课题银行",
                })}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {tx({
                  vi: `Hiển thị ${paginatedTopics.length} / ${filteredTopics.length} chủ đề (tối đa 9 chủ đề/trang) — bấm chọn 1 chủ đề để nạp ngay vào cả 8 bước mô phỏng!`,
                  en: `Showing ${paginatedTopics.length} of ${filteredTopics.length} topics (max 9 per page) — click any card to launch all 8 simulation steps!`,
                  zh: `当前显示 ${paginatedTopics.length} / ${filteredTopics.length} 个课题（每页最多 9 个）——点击任意卡片即刻载入全部 8 步模拟！`,
                })}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-semibold hidden sm:inline">
                {tx({ vi: "Sắp xếp:", en: "Sort:", zh: "排序：" })}
              </span>
              {(
                [
                  { id: "featured", label: tx({ vi: "Nổi bật", en: "Featured", zh: "精选推荐" }) },
                  { id: "beginner", label: tx({ vi: "Dễ → Khó", en: "Beginner First", zh: "由浅入深" }) },
                  { id: "sample", label: tx({ vi: "Cỡ mẫu lớn", en: "Largest N", zh: "大样本优先" }) },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortBy(s.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                    sortBy === s.id
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3x3 Marketplace Cards Grid */}
          {paginatedTopics.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                {tx({
                  vi: "Không tìm thấy chủ đề phù hợp với bộ lọc hiện tại.",
                  en: "No topics match your current filters.",
                  zh: "当前筛选条件下暂无匹配课题。",
                })}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                {tx({ vi: "Xóa bộ lọc", en: "Clear Filters", zh: "清除筛选" })}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {paginatedTopics.map((topic) => {
                const isSelected = activeTopicId === topic.id;
                const catLabel = pickTri(
                  lang,
                  BANK_CATEGORIES.find((c) => c.id === topic.category)!.label,
                );
                const diffLabel = pickTri(
                  lang,
                  BANK_DIFFICULTIES.find((d) => d.id === topic.difficulty)!.label,
                );
                const trackColor =
                  topic.recommendedTrack === "qualitative"
                    ? "bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300"
                    : topic.recommendedTrack === "quantitative"
                      ? "bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300"
                      : "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300";

                return (
                  <div
                    key={topic.id}
                    onClick={() => onSelectTopic(topic)}
                    className={`group rounded-2xl border p-4 flex flex-col justify-between transition-all cursor-pointer bg-white dark:bg-slate-900 hover:-translate-y-0.5 hover:shadow-lg ${
                      isSelected
                        ? "border-rose-500 ring-2 ring-rose-500/30 shadow-md"
                        : "border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                    }`}
                  >
                    <div>
                      {/* Card Top Badges */}
                      <div className="flex items-center justify-between gap-1.5 mb-2.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate">
                          {catLabel}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          {topic.featured && (
                            <Star size={12} className="text-amber-500 fill-amber-500" />
                          )}
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${trackColor}`}>
                            {topic.recommendedTrack}
                          </span>
                        </div>
                      </div>

                      {/* Title & Summary */}
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug group-hover:text-rose-600 dark:group-hover:text-rose-400 transition">
                        {pickTri(lang, topic.title)}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                        {pickTri(lang, topic.summary)}
                      </p>

                      {/* X -> Y Visual Strip */}
                      <div className="mt-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 truncate">
                        {pickTri(lang, topic.factorX)}{" "}
                        <span className="text-indigo-500 font-mono">→</span>{" "}
                        {pickTri(lang, topic.outcomeY)}
                      </div>

                      {/* Theory Tags & Difficulty */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1">
                        {topic.theories.map((th) => (
                          <span
                            key={th}
                            className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                          >
                            {th}
                          </span>
                        ))}
                        <span className="text-[10px] text-slate-400 ml-auto">{diffLabel}</span>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 text-[10px] font-mono text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={11} />
                          {pickTri(lang, topic.durationHint)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users size={11} />
                          {topic.recommendedTrack === "qualitative"
                            ? `n=${topic.defaultQualN}`
                            : `N=${topic.defaultQuanN}`}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 group-hover:translate-x-0.5 transition">
                        {tx({ vi: "Mô phỏng", en: "Simulate", zh: "开始模拟" })}
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Pagination Bar (Max 9 per page) */}
        {totalPages > 1 && (
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="text-xs font-mono text-slate-500">
              {tx({ vi: "Trang", en: "Page", zh: "第" })} {safePage} / {totalPages}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={14} />
                {tx({ vi: "Trước", en: "Prev", zh: "上一页" })}
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-8 h-8 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    num === safePage
                      ? "bg-rose-600 text-white border-rose-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                {tx({ vi: "Sau", en: "Next", zh: "下一页" })}
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
