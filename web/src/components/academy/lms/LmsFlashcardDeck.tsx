"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { renderAcademicInline } from "@/components/FormattedAcademicText";
import { useLanguage } from "@/lib/i18n";
import type { LmsFlashcard, LmsFlashcardRating } from "@/lib/lms";

interface LmsFlashcardDeckProps {
  cards: LmsFlashcard[];
  initialRatings?: Record<string, LmsFlashcardRating>;
  onRatingsChange: (
    ratings: Record<string, LmsFlashcardRating>,
    masteredAll: boolean,
  ) => void;
}

export default function LmsFlashcardDeck({
  cards,
  initialRatings = {},
  onRatingsChange,
}: LmsFlashcardDeckProps) {
  const { tx } = useLanguage();
  const [ratings, setRatings] =
    useState<Record<string, LmsFlashcardRating>>(initialRatings);
  const [filterUnmastered, setFilterUnmastered] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const visibleCards = useMemo(() => {
    if (!filterUnmastered) return cards;
    return cards.filter((c) => ratings[c.id] !== "MASTERED");
  }, [cards, filterUnmastered, ratings]);

  const masteredCount = useMemo(
    () => cards.filter((c) => ratings[c.id] === "MASTERED").length,
    [cards, ratings],
  );

  const safeIndex =
    visibleCards.length > 0 ? Math.min(index, visibleCards.length - 1) : 0;
  const current = visibleCards[safeIndex];

  const handleRate = (rating: LmsFlashcardRating) => {
    if (!current) return;
    const next = { ...ratings, [current.id]: rating };
    setRatings(next);
    const allDone =
      cards.length > 0 && cards.every((c) => next[c.id] === "MASTERED");
    onRatingsChange(next, allDone);
    setFlipped(false);
    setShowHint(false);
    if (safeIndex + 1 < visibleCards.length) {
      setIndex(safeIndex + 1);
    } else {
      setIndex(0);
    }
  };

  if (cards.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
        {tx({
          vi: "Bộ Flashcard này chưa có thẻ nào.",
          en: "No flashcards in this deck yet.",
          zh: "该闪卡组暂无卡片。",
        })}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-bold text-slate-700 dark:text-slate-200">
          {tx({ vi: "Đã thuộc:", en: "Mastered:", zh: "已掌握：" })}{" "}
          <span className="text-emerald-700 dark:text-emerald-400 font-mono">
            {masteredCount}/{cards.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setFilterUnmastered((v) => !v);
            setIndex(0);
            setFlipped(false);
          }}
          className={`px-3 py-1.5 rounded-full font-bold border transition cursor-pointer ${
            filterUnmastered
              ? "bg-amber-500 text-white border-amber-500"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          {filterUnmastered
            ? tx({
                vi: "Đang lọc: Thẻ chưa thuộc",
                en: "Showing: Unmastered Only",
                zh: "仅看未掌握卡片",
              })
            : tx({
                vi: "Chỉ ôn thẻ chưa thuộc",
                en: "Filter Unmastered",
                zh: "筛选未掌握",
              })}
        </button>
      </div>

      <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
          style={{
            width: `${Math.round((masteredCount / cards.length) * 100)}%`,
          }}
        />
      </div>

      {!current ? (
        <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
          <div className="text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
            {tx({
              vi: "Bạn đã thuộc hết tất cả thẻ! 🎉",
              en: "You mastered every card! 🎉",
              zh: "您已掌握全部闪卡！🎉",
            })}
          </div>
          <button
            type="button"
            onClick={() => setFilterUnmastered(false)}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer hover:bg-emerald-700"
          >
            {tx({
              vi: "Xem lại toàn bộ bộ thẻ",
              en: "View All Cards",
              zh: "查看全部卡片",
            })}
          </button>
        </div>
      ) : (
        <>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className={`min-h-[260px] sm:min-h-[300px] p-6 sm:p-10 rounded-3xl border-2 cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-center shadow-md select-none ${
              flipped
                ? "bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/30 border-emerald-400 dark:border-emerald-700"
                : "bg-gradient-to-br from-amber-50/70 via-white to-indigo-50/70 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/30 border-indigo-200 dark:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              {current.chapterCategory && (
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  {current.chapterCategory}
                </span>
              )}
              <span className="text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                {flipped
                  ? tx({
                      vi: "Mặt sau — Đáp án & Chuẩn mực",
                      en: "Back — Answer & Benchmark",
                      zh: "背面 — 答案与准则",
                    })
                  : tx({
                      vi: "Mặt trước — Câu hỏi / Khái niệm",
                      en: "Front — Prompt / Concept",
                      zh: "正面 — 概念/问题",
                    })}
              </span>
            </div>

            <div className="text-base sm:text-xl font-serif font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line max-w-2xl">
              {renderAcademicInline(flipped ? current.back : current.front)}
            </div>

            {!flipped && current.hint && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowHint((h) => !h);
                }}
                className="mt-4 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
              >
                {showHint
                  ? current.hint
                  : tx({
                      vi: "💡 Hiện gợi ý",
                      en: "💡 Show hint",
                      zh: "💡 显示提示",
                    })}
              </button>
            )}

            <div className="mt-6 text-[11px] font-semibold text-slate-400 inline-flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5" />
              {tx({
                vi: "Bấm vào thẻ (hoặc phím Space) để lật",
                en: "Click card (or press Space) to flip",
                zh: "点击卡片（或按空格键）翻转",
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIndex(
                    (i) => (i - 1 + visibleCards.length) % visibleCards.length,
                  );
                  setFlipped(false);
                }}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold font-mono text-slate-600 dark:text-slate-300 px-2">
                {safeIndex + 1} / {visibleCards.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIndex((i) => (i + 1) % visibleCards.length);
                  setFlipped(false);
                }}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate("AGAIN")}
                className="px-4 py-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 hover:bg-rose-200 text-rose-800 dark:text-rose-300 text-xs font-extrabold cursor-pointer transition"
              >
                {tx({ vi: "Chưa thuộc", en: "Again", zh: "未记住" })}
              </button>
              <button
                type="button"
                onClick={() => handleRate("HARD")}
                className="px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-800 dark:text-amber-300 text-xs font-extrabold cursor-pointer transition"
              >
                {tx({ vi: "Mơ hồ", en: "Hard", zh: "模糊" })}
              </button>
              <button
                type="button"
                onClick={() => handleRate("MASTERED")}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer transition shadow-xs"
              >
                {tx({ vi: "✓ Đã thuộc", en: "✓ Mastered", zh: "✓ 已掌握" })}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
