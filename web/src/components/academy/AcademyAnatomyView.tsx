"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertOctagon,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileCode2,
  FlaskConical,
  LayoutList,
  Microscope,
  Quote,
  Sparkles,
  Table2,
  XCircle,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  EDITOR_15MIN_TRIAGE_STEPS,
  EXTENDED_Q1_ANATOMY_TRACKS,
  pickAcademyTri,
  type ExtendedQ1GenreId,
} from "@/lib/academy";

const AUDIT_STORAGE_KEY = "rv_q1_anatomy_audit_v1";

type StudioSubTab = "xray" | "exhibits" | "triage";

export default function AcademyAnatomyView() {
  const { lang, tx, localizePath } = useLanguage();
  const [genreId, setGenreId] = useState<ExtendedQ1GenreId>("quant-sem");
  const [selectedSectionIdx, setSelectedSectionIdx] = useState<number>(0);
  const [subTab, setSubTab] = useState<StudioSubTab>("xray");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedKeys, setCheckedKeys] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckedKeys(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleCheck = (key: string) => {
    setCheckedKeys((prev) => {
      const next = prev.includes(key)
        ? prev.filter((k) => k !== key)
        : [...prev, key];
      try {
        localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const activeTrack = useMemo(
    () =>
      EXTENDED_Q1_ANATOMY_TRACKS.find((t) => t.id === genreId) ||
      EXTENDED_Q1_ANATOMY_TRACKS[0],
    [genreId],
  );

  const activeBlock =
    activeTrack.blocks[selectedSectionIdx] || activeTrack.blocks[0];

  const activeProseDiff = useMemo(
    () =>
      activeTrack.proseDiffs.find((d) => d.sectionIndex === selectedSectionIdx) ||
      activeTrack.proseDiffs[0],
    [activeTrack, selectedSectionIdx],
  );

  // Per-genre audit completion %
  const genreAuditStats = useMemo(() => {
    let total = 0;
    let done = 0;
    activeTrack.blocks.forEach((blk, bIdx) => {
      blk.reviewerXrayNotes.forEach((_, nIdx) => {
        total++;
        if (checkedKeys.includes(`${activeTrack.id}:${bIdx}:${nIdx}`)) done++;
      });
    });
    return {
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0,
    };
  }, [activeTrack, checkedKeys]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadBlueprint = () => {
    const lines: string[] = [
      `# Q1 Manuscript Blueprint: ${pickAcademyTri(lang, activeTrack.label)}`,
      `- Target Outlets: ${activeTrack.targetOutlets}`,
      `- Recommended Length: ${activeTrack.totalWordRange}`,
      "",
      `## Mandatory Exhibits (Tables & Figures)`,
      ...activeTrack.requiredExhibits.map(
        (ex) =>
          `- **${ex.code}: ${pickAcademyTri(lang, ex.title)}** — ${pickAcademyTri(lang, ex.purpose)}`,
      ),
      "",
      `## 6-Part IMRaD Structural Outline`,
      ...activeTrack.blocks.flatMap((blk) => [
        `### ${blk.sectionCode} — ${pickAcademyTri(lang, blk.sectionTitle)} (${blk.wordBudget})`,
        `- **Mission:** ${pickAcademyTri(lang, blk.coreMission)}`,
        `- **Model Prose Starter:** ${blk.sampleProseEn}`,
        `- **Desk-Reject Red Flag:** ${pickAcademyTri(lang, blk.deskRejectRedFlag)}`,
        `- **Reviewer Checkpoints:**`,
        ...blk.reviewerXrayNotes.map((n) => `  - [ ] ${pickAcademyTri(lang, n)}`),
        "",
      ]),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `q1-blueprint-${activeTrack.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* 1. STUDIO HERO BANNER + READINESS TELEMETRY + 1-CLICK BLUEPRINT EXPORT */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0B1F3F] via-[#146EBE] to-[#0F766E] text-white p-6 sm:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
            <Microscope className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {tx({
                vi: "Q1 Manuscript X-Ray Studio • 6 Khuôn mẫu Bài báo Quốc tế • 36 Trạm Giải phẫu",
                en: "Q1 Manuscript X-Ray Studio • 6 Empirical & Review Genres • 36 IMRaD Stations",
                zh: "Q1 顶刊论文 X-Ray 解剖工作室 • 6 大顶刊范式 • 36 个逐段诊断模块",
              })}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
            {pickAcademyTri(lang, activeTrack.label)}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 font-mono">
            {activeTrack.targetOutlets} · {activeTrack.totalWordRange}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs">
            <span className="text-sky-100 block text-[10px] uppercase font-mono">
              {tx({
                vi: "Tự kiểm toán Khuôn mẫu này",
                en: "Genre X-Ray Audit",
                zh: "当前范式自查进度",
              })}
            </span>
            <span className="text-lg font-extrabold tabular-nums">
              {genreAuditStats.pct}%{" "}
              <span className="text-xs font-normal text-sky-100">
                ({genreAuditStats.done}/{genreAuditStats.total})
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleDownloadBlueprint}
            className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1F3F] font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer transition"
          >
            <Download className="w-4 h-4" />
            <span>
              {tx({
                vi: "Tải Khung Bản thảo (.md)",
                en: "Export Blueprint (.md)",
                zh: "导出论文骨架 (.md)",
              })}
            </span>
          </button>
        </div>
      </section>

      {/* 2. 6 Q1 PAPER GENRE SELECTOR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
        {EXTENDED_Q1_ANATOMY_TRACKS.map((track) => {
          const isSelected = track.id === genreId;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => {
                setGenreId(track.id);
                setSelectedSectionIdx(0);
              }}
              className={`text-left rounded-xl p-3.5 border transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? "bg-[#146EBE] text-white border-[#146EBE] shadow-sm"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#146EBE]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold opacity-85">
                <span>#{track.code}</span>
                <span>{track.totalWordRange.split(" ")[0]}</span>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm leading-snug">
                {pickAcademyTri(lang, track.shortLabel)}
              </h3>
            </button>
          );
        })}
      </div>

      {/* 3. VISUAL IMRaD WORD-BUDGET PROPORTIONAL BAR */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-800 dark:text-slate-100">
            {tx({
              vi: "Phân bổ Ngân sách Số từ Chuẩn Q1 (Bấm từng phần để soi X-Ray)",
              en: "Q1 Proportional Word-Budget Map (Click any segment to inspect)",
              zh: "Q1 顶刊 IMRaD 篇幅预算比例条（点击任意区块直达解剖）",
            })}
          </span>
          <span className="font-mono text-slate-500">
            {activeTrack.totalWordRange}
          </span>
        </div>
        <div className="flex w-full h-7 rounded-xl overflow-hidden gap-0.5">
          {activeTrack.wordShares.map((sl, idx) => {
            const on = idx === selectedSectionIdx && subTab === "xray";
            return (
              <button
                key={sl.code}
                type="button"
                onClick={() => {
                  setSubTab("xray");
                  setSelectedSectionIdx(idx);
                }}
                style={{ width: `${sl.pct}%` }}
                title={`${pickAcademyTri(lang, sl.label)} (${sl.pct}%)`}
                className={`${sl.colorClass} text-white text-[10px] sm:text-xs font-bold flex items-center justify-center truncate px-1 transition cursor-pointer ${
                  on ? "ring-2 ring-offset-2 ring-amber-400 brightness-110" : "opacity-85 hover:opacity-100"
                }`}
              >
                <span className="truncate">
                  {pickAcademyTri(lang, sl.label)} {sl.pct}%
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. 3 STUDIO MODE TABS (X-Ray Dissection | Mandatory Exhibits | 15-Min Editor Triage) */}
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "xray" as const,
              Icon: Microscope,
              label: tx({
                vi: "1. Giải phẫu X-Ray 6 Phần IMRaD & So sánh Văn mẫu",
                en: "1. 6-Part IMRaD X-Ray & Bad-vs-Good Prose Diff",
                zh: "1. IMRaD 六节逐段解剖与范句对比",
              }),
            },
            {
              id: "exhibits" as const,
              Icon: Table2,
              label: tx({
                vi: `2. Bảng & Biểu đồ Bắt buộc (${activeTrack.requiredExhibits.length} Exhibits)`,
                en: `2. Mandatory Tables & Figures (${activeTrack.requiredExhibits.length} Exhibits)`,
                zh: `2. 顶刊必备核心图表蓝图 (${activeTrack.requiredExhibits.length} 项)`,
              }),
            },
            {
              id: "triage" as const,
              Icon: Clock,
              label: tx({
                vi: "3. Bản đồ Quét Mắt 15 Phút của Tổng biên tập (Desk-Reject Triage)",
                en: "3. Editor-in-Chief 15-Minute Desk-Triage Map",
                zh: "3. 顶刊主编 15 分钟初审扫描路线图",
              }),
            },
          ] as const
        ).map(({ id, Icon, label }) => {
          const on = subTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`shrink-0 px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 -mb-px inline-flex items-center gap-1.5 transition cursor-pointer ${
                on
                  ? "border-[#146EBE] text-[#146EBE] dark:text-sky-300"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-[#146EBE]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================= */}
      {/* MODE 1: INTERACTIVE 6-PART IMRaD X-RAY + PROSE DIFF               */}
      {/* ================================================================= */}
      {subTab === "xray" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left IMRaD Spine (3 cols) */}
          <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 shadow-2xs lg:sticky lg:top-20">
            <div className="px-3 py-2 text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <LayoutList className="w-3.5 h-3.5 text-[#146EBE]" />
              <span>
                {tx({
                  vi: "6 Phần IMRaD",
                  en: "6-Part IMRaD Spine",
                  zh: "IMRaD 六大篇章",
                })}
              </span>
            </div>
            {activeTrack.blocks.map((blk, idx) => {
              const active = idx === selectedSectionIdx;
              const secDone = blk.reviewerXrayNotes.filter((_, nIdx) =>
                checkedKeys.includes(`${activeTrack.id}:${idx}:${nIdx}`),
              ).length;
              return (
                <button
                  key={blk.sectionCode}
                  type="button"
                  onClick={() => setSelectedSectionIdx(idx)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl transition cursor-pointer space-y-1 ${
                    active
                      ? "bg-[#146EBE] text-white shadow-xs"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                    <span>{blk.sectionCode}</span>
                    <span className={active ? "text-sky-100" : "text-slate-400"}>
                      {secDone}/{blk.reviewerXrayNotes.length} ✓
                    </span>
                  </div>
                  <div className="text-xs font-bold leading-snug">
                    {pickAcademyTri(lang, blk.sectionTitle)}
                  </div>
                  <div
                    className={`text-[10px] font-mono ${
                      active ? "text-sky-100" : "text-slate-400"
                    }`}
                  >
                    {blk.wordBudget}
                  </div>
                </button>
              );
            })}

            <div className="pt-2 px-1">
              <Link
                href={localizePath(activeTrack.relatedLabHref)}
                className="w-full px-3 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-between gap-2 hover:bg-emerald-100 transition"
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {pickAcademyTri(lang, activeTrack.relatedLabLabel)}
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </aside>

          {/* Right Surgical X-Ray Dissection Panel (9 cols) */}
          <div className="lg:col-span-9 space-y-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs font-mono font-bold text-[#146EBE] dark:text-sky-300">
                    {activeBlock.sectionCode} · {activeBlock.wordBudget}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {pickAcademyTri(lang, activeBlock.sectionTitle)}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeBlock.dictionarySlugs.map((slug) => (
                    <GlossaryLink key={slug} slug={slug} label={slug} />
                  ))}
                </div>
              </div>

              {/* Core Architectural Mission */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5 text-[#146EBE]" />
                  <span>
                    {tx({
                      vi: "Nhiệm vụ Học thuật Trọng tâm Của Phần Này",
                      en: "Core Architectural Mission",
                      zh: "本节核心论证使命",
                    })}
                  </span>
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {pickAcademyTri(lang, activeBlock.coreMission)}
                </p>
              </div>

              {/* Sample Q1 Academic English Excerpt + 1-Click Copy */}
              <div className="rounded-2xl border border-slate-800 bg-[#0B1F3F] text-slate-100 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-sky-300">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Quote className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      {tx({
                        vi: "ĐOẠN VĂN MẪU TIẾNG ANH HỌC THUẬT CHUẨN Q1",
                        en: "MODEL Q1 ACADEMIC PROSE SPECIMEN",
                        zh: "Q1 顶刊英文学术表达标准范句",
                      })}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `prose-${activeTrack.id}-${selectedSectionIdx}`,
                        activeBlock.sampleProseEn,
                      )
                    }
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center gap-1 cursor-pointer transition"
                  >
                    {copiedKey ===
                    `prose-${activeTrack.id}-${selectedSectionIdx}` ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>
                      {copiedKey ===
                      `prose-${activeTrack.id}-${selectedSectionIdx}`
                        ? tx({ vi: "Đã chép!", en: "Copied!", zh: "已复制！" })
                        : tx({ vi: "Chép mẫu", en: "Copy", zh: "复制" })}
                    </span>
                  </button>
                </div>
                <p className="font-serif italic text-sm sm:text-[15px] text-sky-50 leading-relaxed">
                  {activeBlock.sampleProseEn}
                </p>
                <div className="pt-2.5 border-t border-white/15 text-xs text-sky-100/90 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{pickAcademyTri(lang, activeBlock.sampleNote)}</span>
                </div>
              </div>

              {/* Interactive Reviewer X-Ray Checkpoints + Instant Desk-Reject Red Flag */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 p-4 space-y-2.5">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {tx({
                        vi: "Tự kiểm Điểm Ăn Điểm Phản biện (Bấm để đánh dấu)",
                        en: "Interactive Reviewer Green-Flag Audit (Click to check)",
                        zh: "审稿人高分亮点自查（点击勾选）",
                      })}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {activeBlock.reviewerXrayNotes.map((note, idx) => {
                      const key = `${activeTrack.id}:${selectedSectionIdx}:${idx}`;
                      const checked = checkedKeys.includes(key);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => toggleCheck(key)}
                            className={`w-full text-left flex items-start gap-2 text-xs leading-relaxed p-2 rounded-lg transition cursor-pointer ${
                              checked
                                ? "bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-100 line-through opacity-80"
                                : "hover:bg-emerald-100/50 dark:hover:bg-emerald-900/20 text-emerald-950 dark:text-emerald-100"
                            }`}
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                checked
                                  ? "text-emerald-600"
                                  : "text-emerald-400/70"
                              }`}
                            />
                            <span>{pickAcademyTri(lang, note)}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="rounded-xl bg-rose-50/75 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 p-4 space-y-2">
                  <div className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                    <AlertOctagon className="w-4 h-4" />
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

            {/* BAD vs. Q1 ACCEPTED PROSE DIFF COMPARATOR */}
            {activeProseDiff && (
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {tx({
                      vi: "So sánh Trực diện: Bản nháp Dễ bị Từ chối ↔ Bản Nâng cấp Chuẩn Q1",
                      en: "Side-by-Side Prose Upgrade: Desk-Reject Draft vs. Q1 Accepted Framing",
                      zh: "直击对比：易遭拒稿初稿 ↔ Q1 录用级重写范例",
                    })}
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `diff-${activeTrack.id}`,
                        activeProseDiff.goodQ1En,
                      )
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#146EBE] cursor-pointer"
                  >
                    {copiedKey === `diff-${activeTrack.id}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {tx({
                        vi: "Chép bản Q1",
                        en: "Copy Q1 version",
                        zh: "复制 Q1 范句",
                      })}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>
                        {tx({
                          vi: "Bản nháp yếu (Desk-Reject Draft)",
                          en: "Weak Draft (Desk-Reject Risk)",
                          zh: "薄弱初稿（高拒稿风险）",
                        })}
                      </span>
                    </div>
                    <p className="font-serif italic text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                      &ldquo;{activeProseDiff.badDraftEn}&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25 p-4 space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {tx({
                          vi: "Bản nâng cấp chuẩn Q1 (Q1 Accepted)",
                          en: "Q1 Accepted Upgrade",
                          zh: "Q1 顶刊级重写版本",
                        })}
                      </span>
                    </div>
                    <p className="font-serif italic text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      &ldquo;{activeProseDiff.goodQ1En}&rdquo;
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800">
                  <strong className="text-[#146EBE] dark:text-sky-300 mr-1">
                    {tx({
                      vi: "Chẩn đoán vì sao bản Q1 thắng:",
                      en: "Why the Q1 upgrade wins:",
                      zh: "为什么 Q1 重写版胜出：",
                    })}
                  </strong>
                  {pickAcademyTri(lang, activeProseDiff.diagnosis)}
                </p>
              </section>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 2: MANDATORY EXHIBITS BLUEPRINT (TABLES & FIGURES)           */}
      {/* ================================================================= */}
      {subTab === "exhibits" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activeTrack.requiredExhibits.map((ex) => (
            <div
              key={ex.code}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 shadow-2xs"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#146EBE]/10 text-[#146EBE] dark:bg-sky-500/15 dark:text-sky-300 font-mono text-xs font-bold">
                {ex.code}
              </span>
              <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                {pickAcademyTri(lang, ex.title)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pickAcademyTri(lang, ex.purpose)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 3: EDITOR-IN-CHIEF 15-MINUTE DESK-TRIAGE MAP                 */}
      {/* ================================================================= */}
      {subTab === "triage" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "Bản đồ 15 Phút Sàng lọc Sơ loại của Tổng biên tập Tạp chí Q1",
                en: "Inside the Editor-in-Chief's 15-Minute Desk-Triage Scan",
                zh: "透视 Q1 顶刊主编 15 分钟初审（Desk Triage）决策路径",
              })}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              {tx({
                vi: "60%–75% bản thảo nộp vào tạp chí Scopus Q1 / SSCI bị loại ngay vòng sơ loại trong chưa đầy 15 phút. Dưới đây là đúng 5 điểm dừng mắt của Tổng biên tập trước khi bấm 'Send to Reviewers'.",
                en: "60%–75% of Q1/SSCI submissions are desk-rejected in under 15 minutes. Below are the exact 5 checkpoints editors scan before sending a manuscript out for peer review.",
                zh: "约 60%–75% 的 Scopus Q1/SSCI 投稿在 15 分钟内即遭初审拒稿。以下为主编决定送外审前依次核查的 5 个核心关口。",
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {EDITOR_15MIN_TRIAGE_STEPS.map((step, idx) => (
              <div
                key={step.minuteWindow}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#0B1F3F] text-amber-300 font-mono text-[11px] font-bold">
                      {step.minuteWindow}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      0{idx + 1}/05
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {pickAcademyTri(lang, step.focusArea)}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    &ldquo;{pickAcademyTri(lang, step.editorQuestion)}&rdquo;
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed font-medium">
                  ✓ {pickAcademyTri(lang, step.survivalRule)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
