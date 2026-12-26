"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { AI_GUIDES } from "@/lib/ai-research-data";

interface AiGuidesViewProps {
  languageMode: "vi" | "en";
}

export default function AiGuidesView({ languageMode }: AiGuidesViewProps) {
  const isEn = languageMode === "en";
  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    AI_GUIDES[0].id
  );

  const activeGuide =
    AI_GUIDES.find((g) => g.id === selectedGuideId) ?? AI_GUIDES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar: Guide List */}
      <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-36">
        <div className="px-1 pb-1">
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            {isEn ? "Research Playbooks" : "Chuyên đề & Cẩm nang"}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isEn
              ? "Deep-dive scholarly guides on responsible AI workflows."
              : "Các hướng dẫn chuyên sâu, ngắn gọn và có trích dẫn gốc."}
          </p>
        </div>

        {AI_GUIDES.map((guide) => {
          const isActive = guide.id === activeGuide.id;
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => setSelectedGuideId(guide.id)}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                isActive
                  ? "bg-white dark:bg-slate-900 border-cyan-500 shadow-sm ring-1 ring-cyan-500/30"
                  : "bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-cyan-400/70"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                  {isEn ? guide.tagEn : guide.tagVi}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                  <Clock size={11} />
                  {guide.readTimeMin} {isEn ? "min" : "phút"}
                </span>
              </div>
              <div className="font-serif font-bold text-sm text-slate-900 dark:text-white leading-snug">
                {isEn ? guide.titleEn : guide.titleVi}
              </div>
            </button>
          );
        })}
      </aside>

      {/* Right Column: Active Guide Reader */}
      <article className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-cyan-50/70 via-white to-slate-50 dark:from-cyan-950/25 dark:via-slate-900 dark:to-slate-950 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
              {isEn ? activeGuide.tagEn : activeGuide.tagVi}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock size={13} />
              {activeGuide.readTimeMin}{" "}
              {isEn ? "min read" : "phút đọc"}
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
            {isEn ? activeGuide.titleEn : activeGuide.titleVi}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn ? activeGuide.summaryEn : activeGuide.summaryVi}
          </p>

          {/* Key Takeaways */}
          <div className="mt-4 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/50 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 size={14} />
              <span>
                {isEn ? "Key Takeaways" : "Điểm cốt lõi cần nhớ"}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
              {(isEn
                ? activeGuide.keyTakeawaysEn
                : activeGuide.keyTakeawaysVi
              ).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Body Sections */}
        <div className="p-6 sm:p-8 space-y-7">
          {activeGuide.sections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h4 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                {isEn ? sec.headingEn : sec.headingVi}
              </h4>
              {(isEn ? sec.bodyEn : sec.bodyVi).map((para, i) => (
                <p
                  key={i}
                  className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {para}
                </p>
              ))}
              {(sec.calloutVi || sec.calloutEn) && (
                <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/50 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                  <AlertCircle
                    size={16}
                    className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  />
                  <span>{isEn ? sec.calloutEn : sec.calloutVi}</span>
                </div>
              )}
            </section>
          ))}

          {/* References */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <h5 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <BookOpen size={13} />
              <span>
                {isEn ? "References (APA 7th)" : "Tài liệu tham khảo (APA 7th)"}
              </span>
            </h5>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-serif">
              {activeGuide.references.map((ref, idx) => (
                <li key={idx} className="pl-4 -indent-4 leading-relaxed">
                  {ref}
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem Links */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            {activeGuide.relatedTerms.map((term) => (
              <Link
                key={term.id}
                href={`/tra-cuu-tu-dien?term=${term.id}&lang=${languageMode}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition"
              >
                <span>{term.label}</span>
                <ArrowRight size={12} />
              </Link>
            ))}
            {activeGuide.relatedLabHref && (
              <Link
                href={activeGuide.relatedLabHref.href}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 transition"
              >
                <span>
                  {isEn
                    ? activeGuide.relatedLabHref.labelEn
                    : activeGuide.relatedLabHref.labelVi}
                </span>
                <ArrowRight size={12} />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
