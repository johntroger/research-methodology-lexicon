"use client";

import React from "react";
import { BookMarked, CheckCircle2, Unlock } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  PARADIGM_LABELS,
  getBookDisplayAuthors,
  getBookDisplayPublisher,
  getBookDisplayTitle,
  pickAcademyTri,
  type AcademyBook,
  type AcademyParadigm,
} from "@/lib/academy";

const COVER_PALETTES: Record<
  AcademyParadigm,
  {
    bg: string;
    spine: string;
    border: string;
    badge: string;
    rule: string;
  }
> = {
  foundations: {
    bg: "from-emerald-900 via-emerald-800 to-teal-950",
    spine: "bg-emerald-950/80",
    border: "border-emerald-400/30",
    badge: "bg-emerald-400/20 text-emerald-100 border-emerald-300/30",
    rule: "from-amber-300/80 via-emerald-200/70 to-transparent",
  },
  quantitative: {
    bg: "from-blue-900 via-indigo-900 to-slate-950",
    spine: "bg-indigo-950/85",
    border: "border-sky-400/30",
    badge: "bg-sky-400/20 text-sky-100 border-sky-300/30",
    rule: "from-sky-300/80 via-indigo-200/70 to-transparent",
  },
  causal: {
    bg: "from-violet-900 via-purple-900 to-indigo-950",
    spine: "bg-purple-950/85",
    border: "border-violet-400/30",
    badge: "bg-violet-400/20 text-violet-100 border-violet-300/30",
    rule: "from-amber-300/80 via-violet-200/70 to-transparent",
  },
  qualitative: {
    bg: "from-amber-900 via-orange-900 to-stone-950",
    spine: "bg-stone-950/80",
    border: "border-amber-400/30",
    badge: "bg-amber-400/20 text-amber-100 border-amber-300/30",
    rule: "from-amber-300/90 via-orange-200/70 to-transparent",
  },
  synthesis: {
    bg: "from-teal-900 via-cyan-900 to-slate-950",
    spine: "bg-cyan-950/85",
    border: "border-teal-400/30",
    badge: "bg-teal-400/20 text-teal-100 border-teal-300/30",
    rule: "from-teal-300/80 via-cyan-200/70 to-transparent",
  },
  publishing: {
    bg: "from-rose-900 via-slate-900 to-slate-950",
    spine: "bg-rose-950/85",
    border: "border-rose-400/30",
    badge: "bg-rose-400/20 text-rose-100 border-rose-300/30",
    rule: "from-amber-300/85 via-rose-200/70 to-transparent",
  },
};

interface AcademicBookCoverProps {
  book: AcademyBook;
  savedInShelf?: boolean;
  size?: "sm" | "lg";
  showTopBadges?: boolean;
  className?: string;
}

export default function AcademicBookCover({
  book,
  savedInShelf = false,
  size = "sm",
  showTopBadges = true,
  className = "",
}: AcademicBookCoverProps) {
  const { lang, tx } = useLanguage();
  const palette = COVER_PALETTES[book.paradigm] || COVER_PALETTES.foundations;
  const title = getBookDisplayTitle(book, lang);
  const authors = getBookDisplayAuthors(book, lang);
  const publisher = getBookDisplayPublisher(book, lang);
  const isLg = size === "lg";

  return (
    <div
      className={`relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-br ${palette.bg} text-white shadow-md select-none flex ${className}`}
    >
      {/* Hardcover Spine Crease */}
      <div
        className={`w-3 sm:w-3.5 h-full ${palette.spine} border-r border-white/15 shrink-0 flex flex-col justify-between py-3 items-center`}
        aria-hidden="true"
      >
        <span className="w-1 h-4 rounded-full bg-amber-300/40" />
        <span className="w-1 h-4 rounded-full bg-amber-300/40" />
      </div>

      {/* Inner Monograph Frame */}
      <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between relative">
        <div
          className={`absolute inset-2 rounded-lg border ${palette.border} pointer-events-none`}
          aria-hidden="true"
        />

        {/* Top Row Badges */}
        {showTopBadges ? (
          <div className="relative z-10 flex items-start justify-between gap-1.5">
            {book.isOpenAccess ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-400 text-slate-950 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
                <Unlock className="w-2.5 h-2.5" />
                <span>{tx({ vi: "SÁCH MỞ 0Đ", en: "OPEN ACCESS", zh: "免费全文" })}</span>
              </span>
            ) : (
              <span
                className={`px-2 py-0.5 rounded border text-[9px] sm:text-[10px] font-mono font-bold ${palette.badge}`}
              >
                {book.year} · {book.edition.replace(/\s*\(.*\)/, "")}
              </span>
            )}

            {savedInShelf && (
              <span
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-extrabold shadow-2xs"
                title={tx({
                  vi: "Đã lưu trong Tủ sách",
                  en: "Saved in My Bookshelf",
                  zh: "已存入个人书架",
                })}
              >
                <CheckCircle2 className="w-2.5 h-2.5" />
              </span>
            )}
          </div>
        ) : (
          <div className="relative z-10 h-5" aria-hidden="true" />
        )}

        {/* Center Monograph Title & Decorative Crest */}
        <div className="relative z-10 my-auto py-2 space-y-2">
          <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-amber-200/90 font-semibold line-clamp-1">
            {pickAcademyTri(lang, PARADIGM_LABELS[book.paradigm])}
          </div>
          <div
            className={`h-[1.5px] w-14 bg-gradient-to-r ${palette.rule}`}
            aria-hidden="true"
          />
          <h3
            className={`font-serif font-extrabold leading-snug text-white ${
              isLg
                ? "text-base sm:text-xl line-clamp-4"
                : "text-xs sm:text-sm line-clamp-4"
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-white/80 font-medium ${
              isLg ? "text-xs line-clamp-2" : "text-[10px] line-clamp-2"
            }`}
          >
            {authors}
          </p>
        </div>

        {/* Bottom Publisher Colophon */}
        <div className="relative z-10 pt-2 border-t border-white/15 flex items-center justify-between gap-1.5 text-[9px] sm:text-[10px] text-white/75">
          <span className="inline-flex items-center gap-1 truncate font-medium">
            <BookMarked className="w-3 h-3 text-amber-300/80 shrink-0" />
            <span className="truncate">{publisher}</span>
          </span>
          <span className="font-mono font-bold text-amber-200/90 shrink-0">
            {book.year}
          </span>
        </div>
      </div>
    </div>
  );
}
