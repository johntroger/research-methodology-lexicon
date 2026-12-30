"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Eye, Volume2 } from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  METHODOLOGY_FLASHCARDS,
  PARADIGM_LABELS,
  getSrsMap,
  isSrsDue,
  maskTerm,
  nextCardIntervalDays,
  pickAcademyTri,
  recallNow,
  shuffled,
  submitFsrsCardReview,
  termMatches,
  type AcademyParadigm,
  type FsrsGrade,
} from "@/lib/academy";

type CardStudyMode = "read" | "type";

function speakTerm(term: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(term.replace(/\s*\([^)]*\)/g, ""));
  u.lang = "en-US";
  u.rate = 0.92;
  window.speechSynthesis.speak(u);
}

function buildQueue(paradigm: "all" | AcademyParadigm): string[] {
  const map = getSrsMap();
  const pool = METHODOLOGY_FLASHCARDS.filter(
    (c) => paradigm === "all" || c.paradigm === paradigm,
  );
  const due = pool
    .filter((c) => isSrsDue(map[c.id]))
    .sort((a, b) => recallNow(map[a.id]) - recallNow(map[b.id]));
  const fresh = shuffled(
    pool.filter((c) => !map[c.id]),
    Math.random,
  );
  return [...due, ...fresh].map((c) => c.id);
}

interface ArenaFsrsCardsPanelProps {
  masteredCardIds: string[];
  onToggleMasteredCard: (id: string) => void;
  onUpdated: () => void;
}

export default function ArenaFsrsCardsPanel({
  masteredCardIds,
  onToggleMasteredCard,
  onUpdated,
}: ArenaFsrsCardsPanelProps) {
  const { lang, tx } = useLanguage();
  const [paradigm, setParadigm] = useState<"all" | AcademyParadigm>("all");
  const [studyMode, setStudyMode] = useState<CardStudyMode>("read");
  const [queue, setQueue] = useState<string[]>(() => buildQueue("all"));
  const [doneCount, setDoneCount] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [typed, setTyped] = useState("");
  const goodBtnRef = useRef<HTMLButtonElement>(null);

  const srsMap = getSrsMap();
  const card = useMemo(
    () => METHODOLOGY_FLASHCARDS.find((c) => c.id === queue[0]),
    [queue],
  );
  const rec = card ? srsMap[card.id] : undefined;

  const frontTitle = card ? pickAcademyTri(lang, card.frontTerm) : "";
  const frontEn = card ? card.frontTerm.en : "";
  const backDef = card ? pickAcademyTri(lang, card.backDefinition) : "";
  const typedCorrect =
    Boolean(card) &&
    (termMatches(typed, frontTitle) || termMatches(typed, frontEn));

  const gradeCard = (g: FsrsGrade) => {
    if (!card || !flipped) return;
    const updatedRec = submitFsrsCardReview(card.id, g);
    if (updatedRec.stability >= 7 && !masteredCardIds.includes(card.id)) {
      onToggleMasteredCard(card.id);
    }
    const rest = queue.slice(1);
    setQueue(g === 1 ? [...rest.slice(0, 3), card.id, ...rest.slice(3)] : rest);
    if (g !== 1) setDoneCount((d) => d + 1);
    setFlipped(false);
    setTyped("");
    onUpdated();
  };

  useEffect(() => {
    if (flipped) goodBtnRef.current?.focus();
  }, [flipped]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target instanceof HTMLElement ? e.target.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!flipped && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
        gradeCard(Number(e.key) as FsrsGrade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const learnedCards = METHODOLOGY_FLASHCARDS.filter((c) => Boolean(srsMap[c.id]));
  const dueTotal = METHODOLOGY_FLASHCARDS.filter((c) => isSrsDue(srsMap[c.id])).length;
  const avgRecall = learnedCards.length
    ? Math.round(
        (learnedCards.reduce((s, c) => s + recallNow(srsMap[c.id]), 0) /
          learnedCards.length) *
          100,
      )
    : null;

  const fmtDays = (n: number) =>
    n >= 30
      ? tx({
          vi: `${Math.round(n / 30)} tháng`,
          en: `${Math.round(n / 30)} mo`,
          zh: `${Math.round(n / 30)} 个月`,
        })
      : tx({ vi: `${n} ngày`, en: `${n}d`, zh: `${n} 天` });

  const gradeButtons: { g: FsrsGrade; label: string; cls: string }[] = [
    {
      g: 1,
      label: tx({ vi: "Quên", en: "Forgot", zh: "忘了" }),
      cls: "border-rose-500 text-rose-700 dark:text-rose-300",
    },
    {
      g: 2,
      label: tx({ vi: "Khó", en: "Hard", zh: "困难" }),
      cls: "border-amber-500 text-amber-700 dark:text-amber-300",
    },
    {
      g: 3,
      label: tx({ vi: "Nhớ tốt", en: "Good", zh: "记得" }),
      cls: "border-emerald-600 text-emerald-700 dark:text-emerald-300",
    },
    {
      g: 4,
      label: tx({ vi: "Rất dễ", en: "Easy", zh: "简单" }),
      cls: "border-[#146EBE] text-[#146EBE] dark:text-sky-300",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-5 items-start">
      {/* Main FSRS-6 Card Player */}
      <div>
        {card ? (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#146EBE] transition-all"
                  style={{
                    width: `${
                      (doneCount / Math.max(1, doneCount + queue.length)) * 100
                    }%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                {tx({
                  vi: `còn ${queue.length} thẻ`,
                  en: `${queue.length} left`,
                  zh: `剩余 ${queue.length} 张`,
                })}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold">
                {pickAcademyTri(lang, PARADIGM_LABELS[card.paradigm])} ·{" "}
                {rec
                  ? tx({
                      vi: `ước tính còn nhớ ${Math.round(recallNow(rec) * 100)}%`,
                      en: `est. recall ${Math.round(recallNow(rec) * 100)}%`,
                      zh: `估计记忆概率 ${Math.round(recallNow(rec) * 100)}%`,
                    })
                  : tx({ vi: "thẻ mới (FSRS-6)", en: "new card (FSRS-6)", zh: "新卡 (FSRS-6)" })}
              </span>
              <GlossaryLink slug={card.dictionarySlug} compact />
            </div>

            {studyMode === "read" || flipped ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {frontTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => speakTerm(frontEn)}
                  aria-label={tx({ vi: "Nghe phát âm tiếng Anh", en: "Pronounce", zh: "听英文发音" })}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <p className="font-serif text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                  {maskTerm(maskTerm(backDef, frontTitle), frontEn)}
                </p>
              </div>
            )}

            {!flipped && studyMode === "type" && (
              <form
                className="flex flex-wrap gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  setFlipped(true);
                }}
              >
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  autoComplete="off"
                  placeholder={tx({
                    vi: "Gõ tên thuật ngữ (tiếng Việt hoặc tiếng Anh)...",
                    en: "Type the methodology term...",
                    zh: "输入术语名称（中文或英文）...",
                  })}
                  className="flex-1 min-w-[12rem] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#146EBE]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {typed
                    ? tx({ vi: "Kiểm tra", en: "Check", zh: "检查" })
                    : tx({ vi: "Xem đáp án", en: "Show answer", zh: "显示答案" })}
                </button>
              </form>
            )}

            {!flipped && studyMode === "read" && (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {tx({
                    vi: "Hãy tự nhẩm định nghĩa, ngưỡng chuẩn Q1 và bẫy sai lầm trong đầu trước khi lật thẻ.",
                    en: "Recall the definition, Q1 cutoff rule, and common pitfall before flipping.",
                    zh: "翻转前请先在脑中回忆定义、Q1 判定阈值与常见误区。",
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{tx({ vi: "Lật thẻ (Space)", en: "Flip card (Space)", zh: "翻面 (Space)" })}</span>
                </button>
              </div>
            )}

            {flipped && (
              <div className="space-y-4">
                {studyMode === "type" && typed && (
                  <p
                    role="status"
                    className={`text-xs sm:text-sm font-bold ${
                      typedCorrect
                        ? "text-emerald-700 dark:text-emerald-300"
                        : "text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {typedCorrect
                      ? tx({
                          vi: `Chính xác: "${typed}"`,
                          en: `Correct: "${typed}"`,
                          zh: `正确：“${typed}”`,
                        })
                      : tx({
                          vi: `Chưa khớp, bạn gõ: "${typed}"`,
                          en: `Not quite, you typed: "${typed}"`,
                          zh: `未匹配，你输入的是：“${typed}”`,
                        })}
                  </p>
                )}

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <p>{backDef}</p>
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-100">
                    <strong>
                      {tx({
                        vi: "Ngưỡng chuẩn / Quy tắc vàng: ",
                        en: "Benchmark / Golden Rule: ",
                        zh: "统计阈值 / 黄金准则：",
                      })}
                    </strong>
                    {pickAcademyTri(lang, card.benchmarkOrRule)}
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100">
                    <strong>
                      {tx({
                        vi: "Bẫy sai lầm cần tránh: ",
                        en: "Pitfall to Avoid: ",
                        zh: "常见误区警示：",
                      })}
                    </strong>
                    {pickAcademyTri(lang, card.pitfallAlert)}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {tx({
                      vi: "Bạn nhớ thẻ này tới đâu? (FSRS-6 tự xếp ngày ôn tiếp · Phím 1–4)",
                      en: "How well did you recall it? (FSRS-6 schedules next review · Keys 1–4)",
                      zh: "记忆程度如何？（FSRS-6 自动排期 · 快捷键 1–4）",
                    })}
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {gradeButtons.map(({ g, label, cls }) => (
                      <button
                        key={g}
                        ref={g === 3 ? goodBtnRef : undefined}
                        type="button"
                        onClick={() => gradeCard(g)}
                        className={`rounded-xl border-2 ${cls} bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800 px-1.5 py-2 text-xs font-bold cursor-pointer transition`}
                      >
                        <span className="block">{label}</span>
                        <span className="block text-[10px] font-normal text-slate-500 mt-0.5">
                          {g === 1
                            ? tx({ vi: "10 phút", en: "10m", zh: "10 分钟" })
                            : fmtDays(nextCardIntervalDays(rec, g))}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "Đã hoàn tất toàn bộ thẻ đến hạn hôm nay!",
                en: "All due FSRS cards completed for today!",
                zh: "今日到期的 FSRS 卡片已全部复习完成！",
              })}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {tx({
                vi: `Bạn vừa ôn xong ${doneCount} thẻ. FSRS-6 sẽ tự nhắc bạn ôn lại đúng lúc xác suất nhớ sắp giảm xuống 90%.`,
                en: `You reviewed ${doneCount} card(s). FSRS-6 will automatically surface each concept right before recall drops below 90%.`,
                zh: `刚刚完成 ${doneCount} 张卡片复习。FSRS-6 将在记忆概率接近 90% 时自动提醒复盘。`,
              })}
            </p>
            <button
              type="button"
              onClick={() => {
                const allIds = METHODOLOGY_FLASHCARDS.filter(
                  (c) => paradigm === "all" || c.paradigm === paradigm,
                ).map((c) => c.id);
                setQueue(shuffled(allIds, Math.random));
                setFlipped(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold cursor-pointer"
            >
              {tx({
                vi: "Ôn lại toàn bộ bộ thẻ ngay",
                en: "Practice full deck again",
                zh: "再复习整套卡片",
              })}
            </button>
          </section>
        )}
      </div>

      {/* Right Telemetry & FSRS Mode Controls */}
      <aside className="space-y-4">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-2 gap-4">
          <div>
            <span className="text-[11px] text-slate-500 block">
              {tx({ vi: "Đến hạn ôn", en: "Due now", zh: "已到期" })}
            </span>
            <span className="text-2xl font-bold tabular-nums text-[#146EBE] dark:text-sky-300">
              {dueTotal}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-500 block">
              {tx({ vi: "Đã đưa vào FSRS", en: "In FSRS", zh: "已学卡片" })}
            </span>
            <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {learnedCards.length}/{METHODOLOGY_FLASHCARDS.length}
            </span>
          </div>
          <div className="col-span-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {tx({
                vi: "Khả năng nhớ trung bình:",
                en: "Average recall probability:",
                zh: "平均记忆保持概率：",
              })}
            </span>
            <strong className="font-mono text-emerald-700 dark:text-emerald-300">
              {avgRecall === null ? "—" : `${avgRecall}%`}
            </strong>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {tx({ vi: "Chế độ ôn thẻ", en: "Study mode", zh: "复习模式" })}
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {(
                [
                  {
                    id: "read" as const,
                    label: tx({
                      vi: "Nhìn thuật ngữ → Nhớ định nghĩa & ngưỡng",
                      en: "See term → Recall meaning & cutoff",
                      zh: "看术语 → 回忆定义与阈值",
                    }),
                  },
                  {
                    id: "type" as const,
                    label: tx({
                      vi: "Đọc định nghĩa (che từ) → Tự gõ thuật ngữ",
                      en: "Masked definition → Type the term",
                      zh: "看遮词释义 → 手动输入术语",
                    }),
                  },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setStudyMode(m.id);
                    setFlipped(false);
                    setTyped("");
                  }}
                  className={`text-left px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    studyMode === m.id
                      ? "bg-[#146EBE] text-white border-[#146EBE]"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {tx({ vi: "Lọc theo Trường phái", en: "Filter by Paradigm", zh: "按方法流派筛选" })}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setParadigm("all");
                  setQueue(buildQueue("all"));
                  setFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  paradigm === "all"
                    ? "bg-[#146EBE] text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {tx({ vi: "Tất cả (16)", en: "All (16)", zh: "全部 (16)" })}
              </button>
              {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setParadigm(p);
                    setQueue(buildQueue(p));
                    setFlipped(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    paradigm === p
                      ? "bg-[#146EBE] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {pickAcademyTri(lang, PARADIGM_LABELS[p])}
                </button>
              ))}
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}
