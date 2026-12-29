"use client";

import React, { useState } from "react";
import {
  Microscope,
  CheckCircle2,
  AlertOctagon,
  Quote,
  FileCode2,
  Sparkles,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  Q1_PAPER_ANATOMY_TRACKS,
  pickAcademyTri,
  type Q1AnatomyGenreId,
} from "@/lib/academy";

export default function AcademyAnatomyView() {
  const { lang, tx } = useLanguage();
  const [genreId, setGenreId] = useState<Q1AnatomyGenreId>("quant-sem");
  const [selectedSectionIdx, setSelectedSectionIdx] = useState<number>(0);

  const activeTrack =
    Q1_PAPER_ANATOMY_TRACKS.find((t) => t.id === genreId) ||
    Q1_PAPER_ANATOMY_TRACKS[0];

  const activeBlock =
    activeTrack.blocks[selectedSectionIdx] || activeTrack.blocks[0];

  return (
    <div className="space-y-6">
      {/* 4 Q1 Paper Genre Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {Q1_PAPER_ANATOMY_TRACKS.map((track) => {
          const isSelected = track.id === genreId;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => {
                setGenreId(track.id);
                setSelectedSectionIdx(0);
              }}
              className={`text-left rounded-2xl p-4 border transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
                  : "border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 hover:border-emerald-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <Microscope size={12} />
                  <span>{track.totalWordRange}</span>
                </span>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                {pickAcademyTri(lang, track.label)}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-mono">
                {track.targetOutlets}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive 6-Section IMRaD X-Ray Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left IMRaD Spine */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 shadow-2xs">
          <div className="px-3 py-2 text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
            {tx({
              vi: "Trục Xương sống 6 Phần IMRaD",
              en: "6-Part IMRaD Structural Spine",
              zh: "IMRaD 六大篇章解剖导航",
            })}
          </div>
          {activeTrack.blocks.map((blk, idx) => {
            const active = idx === selectedSectionIdx;
            return (
              <button
                key={blk.sectionCode}
                type="button"
                onClick={() => setSelectedSectionIdx(idx)}
                className={`w-full text-left px-3.5 py-3 rounded-xl transition cursor-pointer space-y-1 ${
                  active
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                  <span>{blk.sectionCode}</span>
                  <span className={active ? "text-emerald-100" : "text-slate-400"}>
                    {blk.wordBudget}
                  </span>
                </div>
                <div className="text-xs font-bold leading-snug">
                  {pickAcademyTri(lang, blk.sectionTitle)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Surgical X-Ray Dissection Panel */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {activeBlock.sectionCode} · {activeBlock.wordBudget}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {pickAcademyTri(lang, activeBlock.sectionTitle)}
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeBlock.dictionarySlugs.map((slug) => (
                <GlossaryLink key={slug} slug={slug} label={slug} />
              ))}
            </div>
          </div>

          {/* Core Architectural Mission */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <FileCode2 size={13} className="text-emerald-600" />
              <span>
                {tx({
                  vi: "Nhiệm vụ Học thuật Trọng tâm Của Phần Này",
                  en: "Core Architectural Mission",
                  zh: "本节核心论证使命",
                })}
              </span>
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {pickAcademyTri(lang, activeBlock.coreMission)}
            </p>
          </div>

          {/* Sample Q1 Academic English Excerpt + X-Ray Commentary */}
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-slate-950 text-slate-100 p-5 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Quote size={13} />
                {tx({
                  vi: "ĐOẠN VĂN MẪU TIẾNG ANH HỌC THUẬT CHUẨN TẠP CHÍ Q1",
                  en: "MODEL Q1 ACADEMIC PROSE SPECIMEN",
                  zh: "Q1 顶刊英文学术表达标准范句",
                })}
              </span>
              <span>{activeTrack.targetOutlets.split("·")[0].trim()}</span>
            </div>
            <p className="font-serif italic text-sm sm:text-[15px] text-emerald-100 leading-relaxed">
              {activeBlock.sampleProseEn}
            </p>
            <div className="pt-2.5 border-t border-slate-800 text-xs text-slate-300 flex items-start gap-2">
              <Sparkles size={14} className="text-amber-400 shrink-0 mt-0.5" />
              <span>{pickAcademyTri(lang, activeBlock.sampleNote)}</span>
            </div>
          </div>

          {/* Reviewer X-Ray Checkpoints & Desk-Reject Red Flag */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                <span>
                  {tx({
                    vi: "Điểm Ăn Điểm Dưới Kính Hiển Vi Phản Biện",
                    en: "Reviewer X-Ray Green Flags",
                    zh: "审稿人显微镜下的高分亮点",
                  })}
                </span>
              </div>
              <ul className="space-y-2 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
                {activeBlock.reviewerXrayNotes.map((note, idx) => (
                  <li key={idx}>• {pickAcademyTri(lang, note)}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 p-4 space-y-2">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                <AlertOctagon size={14} />
                <span>
                  {tx({
                    vi: "Tử huyệt Gây Desk-Reject Tức Thì",
                    en: "Instant Desk-Reject Red Flag",
                    zh: "直接触发主编初审拒稿的致命红线",
                  })}
                </span>
              </div>
              <p className="text-xs text-rose-950 dark:text-rose-100 leading-relaxed">
                {pickAcademyTri(lang, activeBlock.deskRejectRedFlag)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
