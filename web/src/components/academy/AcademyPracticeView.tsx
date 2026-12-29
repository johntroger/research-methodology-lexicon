"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  FlaskConical,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Layers,
  Award,
  Eye,
  Shuffle,
  ShieldAlert,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  PRACTICE_MCQ_BANK,
  REVIEWER2_FLAW_CASES,
  METHODOLOGY_FLASHCARDS,
  DIFFICULTY_LABELS,
  PARADIGM_LABELS,
  pickAcademyTri,
  type AcademyParadigm,
  type QuizDifficulty,
} from "@/lib/academy";

type PracticeMode = "mcq" | "flaw-spotter" | "flashcards";

interface AcademyPracticeViewProps {
  solvedMcqIds: string[];
  solvedFlawIds: string[];
  masteredCardIds: string[];
  onRecordMcqCorrect: (id: string) => void;
  onRecordFlawCorrect: (id: string) => void;
  onToggleMasteredCard: (id: string) => void;
}

export default function AcademyPracticeView({
  solvedMcqIds,
  solvedFlawIds,
  masteredCardIds,
  onRecordMcqCorrect,
  onRecordFlawCorrect,
  onToggleMasteredCard,
}: AcademyPracticeViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [mode, setMode] = useState<PracticeMode>("mcq");

  // Mode 1: MCQ state
  const [paradigmFilter, setParadigmFilter] = useState<AcademyParadigm | "all">("all");
  const [diffFilter, setDiffFilter] = useState<QuizDifficulty | "all">("all");
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [streak, setStreak] = useState<number>(0);

  // Mode 2: Reviewer-2 Flaw Spotter state
  const [flawAnswers, setFlawAnswers] = useState<Record<string, number>>({});

  // Mode 3: Flashcards state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const filteredMcqs = useMemo(
    () =>
      PRACTICE_MCQ_BANK.filter(
        (q) =>
          (paradigmFilter === "all" || q.paradigm === paradigmFilter) &&
          (diffFilter === "all" || q.difficulty === diffFilter),
      ),
    [paradigmFilter, diffFilter],
  );

  const sessionStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredMcqs) {
      if (q.id in mcqAnswers) {
        answered++;
        if (mcqAnswers[q.id] === q.correctIndex) correct++;
      }
    }
    return { answered, correct };
  }, [filteredMcqs, mcqAnswers]);

  const handlePickMcq = (qId: string, optIdx: number, correctIdx: number) => {
    if (qId in mcqAnswers) return;
    setMcqAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    if (optIdx === correctIdx) {
      setStreak((s) => s + 1);
      onRecordMcqCorrect(qId);
    } else {
      setStreak(0);
    }
  };

  const handlePickFlaw = (caseId: string, optIdx: number, correctIdx: number) => {
    if (caseId in flawAnswers) return;
    setFlawAnswers((prev) => ({ ...prev, [caseId]: optIdx }));
    if (optIdx === correctIdx) {
      onRecordFlawCorrect(caseId);
    }
  };

  const currentCard =
    METHODOLOGY_FLASHCARDS[cardIndex % METHODOLOGY_FLASHCARDS.length];
  const isCurrentMastered = masteredCardIds.includes(currentCard.id);

  return (
    <div className="space-y-6">
      {/* 3-Mode Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setMode("mcq")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            mode === "mcq"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Award size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "1. Ngân hàng Trắc nghiệm Chẩn đoán",
                en: "1. Diagnostic MCQ Bank",
                zh: "1. 科研方法诊断选择题库",
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {tx({
                vi: `Đã giải đúng ${solvedMcqIds.length}/${PRACTICE_MCQ_BANK.length} câu chuẩn Q1`,
                en: `${solvedMcqIds.length}/${PRACTICE_MCQ_BANK.length} Q1 questions mastered`,
                zh: `已攻克 ${solvedMcqIds.length}/${PRACTICE_MCQ_BANK.length} 道 Q1 标准题`,
              })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode("flaw-spotter")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            mode === "flaw-spotter"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
            <ShieldAlert size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "2. Bắt lỗi Phương pháp (Reviewer 2)",
                en: "2. Spot-the-Flaw (Reviewer 2)",
                zh: "2. 审稿人挑错实训（Reviewer 2）",
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {tx({
                vi: `Đã bắt trúng ${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length} hồ sơ lỗi chí mạng`,
                en: `${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length} fatal manuscript flaws caught`,
                zh: `已诊断 ${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length} 个致命方法硬伤`,
              })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode("flashcards")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            mode === "flashcards"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Layers size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "3. Thẻ lật Flashcards Ngưỡng Chuẩn",
                en: "3. Benchmark & Pitfall Flashcards",
                zh: "3. 统计阈值与常见陷阱闪卡",
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {tx({
                vi: `Đã thuộc lòng ${masteredCardIds.length}/${METHODOLOGY_FLASHCARDS.length} thẻ cốt lõi`,
                en: `${masteredCardIds.length}/${METHODOLOGY_FLASHCARDS.length} core benchmark cards mastered`,
                zh: `已熟练掌握 ${masteredCardIds.length}/${METHODOLOGY_FLASHCARDS.length} 张核心闪卡`,
              })}
            </p>
          </div>
        </button>
      </div>

      {/* ================================================================= */}
      {/* MODE 1: DIAGNOSTIC MCQ BANK                                       */}
      {/* ================================================================= */}
      {mode === "mcq" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={paradigmFilter}
                onChange={(e) =>
                  setParadigmFilter(e.target.value as AcademyParadigm | "all")
                }
                aria-label={tx({
                  vi: "Lọc chủ đề câu hỏi",
                  en: "Filter question paradigm",
                  zh: "按主题流派筛选",
                })}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
              >
                <option value="all">
                  {tx({
                    vi: "Mọi Chủ đề (20 câu)",
                    en: "All Paradigms (20 Qs)",
                    zh: "全部方法流派 (20 题)",
                  })}
                </option>
                {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
                  <option key={p} value={p}>
                    {pickAcademyTri(lang, PARADIGM_LABELS[p])}
                  </option>
                ))}
              </select>

              <select
                value={diffFilter}
                onChange={(e) =>
                  setDiffFilter(e.target.value as QuizDifficulty | "all")
                }
                aria-label={tx({
                  vi: "Lọc độ khó",
                  en: "Filter difficulty",
                  zh: "按难度级别筛选",
                })}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
              >
                <option value="all">
                  {tx({
                    vi: "Mọi Độ khó",
                    en: "All Difficulties",
                    zh: "全部难度级别",
                  })}
                </option>
                {(Object.keys(DIFFICULTY_LABELS) as QuizDifficulty[]).map(
                  (d) => (
                    <option key={d} value={d}>
                      {pickAcademyTri(lang, DIFFICULTY_LABELS[d])}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold">
                {tx({ vi: "Điểm phiên:", en: "Score:", zh: "本轮得分：" })}{" "}
                {sessionStats.correct}/{sessionStats.answered}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold">
                Streak: {streak}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMcqAnswers({});
                  setStreak(0);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>{tx({ vi: "Làm lại", en: "Reset", zh: "重做" })}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredMcqs.map((q, qIdx) => {
              const chosen = mcqAnswers[q.id];
              const hasAnswered = chosen !== undefined;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono text-xs font-bold">
                        Q{qIdx + 1}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                        {pickAcademyTri(lang, PARADIGM_LABELS[q.paradigm])}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[11px] font-semibold">
                        {pickAcademyTri(lang, DIFFICULTY_LABELS[q.difficulty])}
                      </span>
                    </div>
                    <GlossaryLink slug={q.dictionarySlug} />
                  </div>

                  <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed">
                    {pickAcademyTri(lang, q.question)}
                  </h3>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isCorrectOpt = oIdx === q.correctIndex;
                      const isPickedOpt = chosen === oIdx;

                      let btnStyle =
                        "border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-700 bg-slate-50/60 dark:bg-slate-950/50 text-slate-800 dark:text-slate-200";
                      if (hasAnswered) {
                        if (isCorrectOpt) {
                          btnStyle =
                            "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold";
                        } else if (isPickedOpt) {
                          btnStyle =
                            "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100";
                        } else {
                          btnStyle =
                            "border-slate-200/60 dark:border-slate-800/60 opacity-60 text-slate-500";
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() =>
                            handlePickMcq(q.id, oIdx, q.correctIndex)
                          }
                          className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start justify-between gap-3 ${
                            hasAnswered ? "cursor-default" : "cursor-pointer"
                          } ${btnStyle}`}
                        >
                          <span className="flex items-start gap-2.5">
                            <span className="font-mono font-bold shrink-0">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{pickAcademyTri(lang, opt)}</span>
                          </span>
                          {hasAnswered && isCorrectOpt && (
                            <CheckCircle2
                              size={17}
                              className="text-emerald-600 shrink-0 mt-0.5"
                            />
                          )}
                          {hasAnswered && isPickedOpt && !isCorrectOpt && (
                            <XCircle
                              size={17}
                              className="text-rose-600 shrink-0 mt-0.5"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-3">
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        <strong className="text-emerald-800 dark:text-emerald-300 mr-1">
                          {tx({
                            vi: "Giải thích Phương pháp luận:",
                            en: "Methodological Rationale:",
                            zh: "方法论深度解析：",
                          })}
                        </strong>
                        {pickAcademyTri(lang, q.explanation)}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-200/70 dark:border-emerald-900/60">
                        <GlossaryLink
                          slug={q.dictionarySlug}
                          label={q.dictionarySlug}
                        />
                        <Link
                          href={localizePath(q.relatedLabHref)}
                          className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
                        >
                          <FlaskConical size={13} />
                          <span>
                            {tx({
                              vi: "Mở Phòng Lab Thực hành Liên quan ->",
                              en: "Open Related Interactive Lab ->",
                              zh: "前往关联交互实验室实操 ->",
                            })}
                          </span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 2: REVIEWER-2 SPOT-THE-FLAW VIGNETTES                        */}
      {/* ================================================================= */}
      {mode === "flaw-spotter" && (
        <div className="space-y-5">
          {REVIEWER2_FLAW_CASES.map((c) => {
            const chosen = flawAnswers[c.id];
            const answered = chosen !== undefined;

            return (
              <div
                key={c.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {pickAcademyTri(lang, c.title)}
                  </h3>
                  <GlossaryLink slug={c.dictionarySlug} />
                </div>

                {/* Manuscript Excerpt Box */}
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border-l-4 border-amber-500 font-serif italic text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {pickAcademyTri(lang, c.manuscriptExcerpt)}
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {tx({
                    vi: "Trong vai Phản biện Tạp chí Q1 (Reviewer 2), chẩn đoán của bạn là gì?",
                    en: "Acting as a Q1 Peer Reviewer, what is your methodological verdict?",
                    zh: "作为 Q1 期刊审稿人（Reviewer 2），您对该段落的方法学诊断是什么？",
                  })}
                </p>

                <div className="space-y-2">
                  {c.options.map((opt, idx) => {
                    const isRight = idx === c.correctIndex;
                    const isPicked = chosen === idx;
                    let cls =
                      "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-amber-400";
                    if (answered) {
                      if (isRight) {
                        cls =
                          "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold";
                      } else if (isPicked) {
                        cls =
                          "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100";
                      } else {
                        cls = "border-slate-200/60 dark:border-slate-800/60 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          handlePickFlaw(c.id, idx, c.correctIndex)
                        }
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start justify-between gap-3 ${
                          answered ? "cursor-default" : "cursor-pointer"
                        } ${cls}`}
                      >
                        <span>{pickAcademyTri(lang, opt)}</span>
                        {answered && isRight && (
                          <CheckCircle2
                            size={17}
                            className="text-emerald-600 shrink-0 mt-0.5"
                          />
                        )}
                        {answered && isPicked && !isRight && (
                          <XCircle
                            size={17}
                            className="text-rose-600 shrink-0 mt-0.5"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 text-xs leading-relaxed text-rose-950 dark:text-rose-100">
                      <div className="font-bold flex items-center gap-1.5 mb-1 text-rose-700 dark:text-rose-300">
                        <AlertTriangle size={14} />
                        <span>
                          {tx({
                            vi: "Nhận xét Thực tế Từ Phản biện:",
                            en: "Official Reviewer-2 Critique:",
                            zh: "审稿人正式拒稿/返修评语：",
                          })}
                        </span>
                      </div>
                      {pickAcademyTri(lang, c.reviewerVerdict)}
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100 flex flex-col justify-between gap-2">
                      <div>
                        <div className="font-bold flex items-center gap-1.5 mb-1 text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 size={14} />
                          <span>
                            {tx({
                              vi: "Phác đồ Nâng cấp Chuẩn Q1:",
                              en: "How to Upgrade for Q1:",
                              zh: "符合 Q1 标准的修正方案：",
                            })}
                          </span>
                        </div>
                        {pickAcademyTri(lang, c.howToFix)}
                      </div>
                      <Link
                        href={localizePath(c.labHref)}
                        className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300 hover:underline pt-1"
                      >
                        <FlaskConical size={12} />
                        <span>
                          {tx({
                            vi: "Kiểm định trực tiếp tại Phòng Lab ->",
                            en: "Verify in Interactive Lab ->",
                            zh: "前往交互实验室实操验证 ->",
                          })}
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 3: BENCHMARK & PITFALL FLASHCARDS                            */}
      {/* ================================================================= */}
      {mode === "flashcards" && (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-bold">
              {tx({ vi: "Thẻ", en: "Card", zh: "闪卡" })} {cardIndex + 1} /{" "}
              {METHODOLOGY_FLASHCARDS.length}
            </span>
            <button
              type="button"
              onClick={() => {
                const next = Math.floor(
                  Math.random() * METHODOLOGY_FLASHCARDS.length,
                );
                setCardIndex(next);
                setIsFlipped(false);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <Shuffle size={13} />
              <span>
                {tx({
                  vi: "Rút Thẻ Ngẫu nhiên",
                  en: "Random Card",
                  zh: "随机抽卡",
                })}
              </span>
            </button>
          </div>

          <div
            onClick={() => setIsFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            className="min-h-[300px] rounded-3xl border-2 border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-lg flex flex-col justify-between cursor-pointer select-none transition hover:border-emerald-500"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                {pickAcademyTri(lang, PARADIGM_LABELS[currentCard.paradigm])}
              </span>
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <Eye size={12} />
                {isFlipped
                  ? tx({
                      vi: "Mặt sau (Định nghĩa & Ngưỡng chuẩn)",
                      en: "Back (Definition & Benchmark)",
                      zh: "背面（核心定义与统计阈值）",
                    })
                  : tx({
                      vi: "Nhấn vào thẻ để lật xem đáp án",
                      en: "Click card to flip & reveal",
                      zh: "点击卡片翻转查看解析",
                    })}
              </span>
            </div>

            {!isFlipped ? (
              <div className="py-10 text-center space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {pickAcademyTri(lang, currentCard.frontTerm)}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tx({
                    vi: "Hãy tự nhẩm lại: Định nghĩa cốt lõi, Ngưỡng số liệu chuẩn Q1 và Bẫy sai lầm phổ biến trước khi lật!",
                    en: "Recall its definition, Q1 cutoff benchmark, and common pitfall before flipping!",
                    zh: "翻转前请先回忆：该概念的核心定义、Q1 判定阈值以及最常见的误用陷阱！",
                  })}
                </p>
              </div>
            ) : (
              <div className="py-4 space-y-4">
                <h4 className="font-serif font-bold text-lg text-emerald-700 dark:text-emerald-400">
                  {pickAcademyTri(lang, currentCard.frontTerm)}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {pickAcademyTri(lang, currentCard.backDefinition)}
                </p>
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-100">
                  <strong>
                    {tx({
                      vi: "Ngưỡng chuẩn / Quy tắc vàng: ",
                      en: "Benchmark / Golden Rule: ",
                      zh: "统计阈值 / 黄金准则：",
                    })}
                  </strong>
                  {pickAcademyTri(lang, currentCard.benchmarkOrRule)}
                </div>
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100">
                  <strong>
                    {tx({
                      vi: "Bẫy sai lầm cần tránh: ",
                      en: "Pitfall to Avoid: ",
                      zh: "常见误区警示：",
                    })}
                  </strong>
                  {pickAcademyTri(lang, currentCard.pitfallAlert)}
                </div>
              </div>
            )}

            <div
              className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <GlossaryLink
                slug={currentCard.dictionarySlug}
                label={currentCard.dictionarySlug}
              />
              <button
                type="button"
                onClick={() => onToggleMasteredCard(currentCard.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  isCurrentMastered
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>
                  {isCurrentMastered
                    ? tx({ vi: "Đã thuộc lòng", en: "Mastered", zh: "已熟练掌握" })
                    : tx({
                        vi: "Đánh dấu Đã thuộc",
                        en: "Mark Mastered",
                        zh: "标记为已掌握",
                      })}
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIndex(
                  (i) =>
                    (i - 1 + METHODOLOGY_FLASHCARDS.length) %
                    METHODOLOGY_FLASHCARDS.length,
                );
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold inline-flex items-center gap-1.5 hover:border-emerald-400 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>{tx({ vi: "Thẻ trước", en: "Previous", zh: "上一张" })}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i + 1) % METHODOLOGY_FLASHCARDS.length);
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{tx({ vi: "Thẻ tiếp theo", en: "Next Card", zh: "下一张" })}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
