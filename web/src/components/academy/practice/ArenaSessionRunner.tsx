"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  Timer,
  X,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import {
  CONFIDENCE_LABELS,
  CONFIDENCE_LEVELS,
  DIFFICULTY_LABELS,
  PARADIGM_LABELS,
  numericCorrect,
  parseNumberInput,
  pickAcademyTri,
  savePracticeSession,
  settleArenaAnswer,
  type AcademyParadigm,
  type ArenaQuestion,
  type ConfidenceLevel,
  type MistakeEntry,
} from "@/lib/academy";

const BLITZ_SECONDS = 60;

export function formatLocalizedNumber(
  v: number,
  lang: SupportedLanguage,
  digits = 4,
): string {
  const loc = lang === "vi" ? "vi-VN" : lang === "zh" ? "zh-CN" : "en-US";
  return v.toLocaleString(loc, { maximumFractionDigits: digits });
}

export function isArenaAnswerCorrect(
  q: ArenaQuestion,
  picked: number[],
  text: string,
  lang: SupportedLanguage,
): boolean {
  if (q.problem) {
    const vals = parseNumberInput(text, lang === "vi");
    return numericCorrect(vals, q.problem.answer, q.problem.decimals);
  }
  return picked.length === 1 && picked[0] === q.correctIndex;
}

const isTypingElement = (e: KeyboardEvent) =>
  e.target instanceof HTMLElement &&
  ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName);

export const ArenaQuestionHead: React.FC<{ q: ArenaQuestion }> = ({ q }) => {
  const { lang } = useLanguage();
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {[
            pickAcademyTri(lang, PARADIGM_LABELS[q.paradigm]),
            pickAcademyTri(lang, DIFFICULTY_LABELS[q.difficulty]),
            q.problem?.title,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <GlossaryLink slug={q.dictionarySlug} compact />
      </div>
      <p
        id="arena-prompt"
        className="font-serif text-base sm:text-xl font-bold text-slate-900 dark:text-white leading-snug whitespace-pre-line"
      >
        {q.prompt}
      </p>
    </div>
  );
};

export const ArenaOptionsList: React.FC<{
  q: ArenaQuestion;
  picked: number[];
  onPick: (idx: number) => void;
  reveal?: boolean;
  disabled?: boolean;
}> = ({ q, picked, onPick, reveal, disabled }) => {
  return (
    <div role="radiogroup" aria-labelledby="arena-prompt" className="space-y-2">
      {q.options.map((opt, idx) => {
        const isOn = picked.includes(idx);
        const isGood = Boolean(reveal && idx === q.correctIndex);
        const isBad = Boolean(reveal && isOn && !isGood);
        return (
          <button
            key={idx}
            type="button"
            role="radio"
            aria-checked={isOn}
            disabled={disabled || reveal}
            onClick={() => onPick(idx)}
            className={`w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-3 text-xs sm:text-sm leading-snug transition ${
              isGood
                ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold"
                : isBad
                  ? "border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100"
                  : isOn
                    ? "border-[#146EBE] bg-sky-50 dark:bg-sky-950/40 text-slate-900 dark:text-white font-semibold"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/60 text-slate-800 dark:text-slate-200 enabled:hover:border-[#146EBE]"
            } ${disabled || reveal ? "cursor-default" : "cursor-pointer"}`}
          >
            <span
              className={`shrink-0 w-6 h-6 rounded-full grid place-items-center text-xs font-bold ${
                isGood
                  ? "bg-emerald-700 text-white"
                  : isBad
                    ? "bg-rose-700 text-white"
                    : isOn
                      ? "bg-[#146EBE] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {isGood ? (
                <Check className="w-3.5 h-3.5" />
              ) : isBad ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                idx + 1
              )}
            </span>
            <span className="pt-0.5">{opt}</span>
          </button>
        );
      })}
    </div>
  );
};

export const ArenaNumberInput: React.FC<{
  q: ArenaQuestion;
  text: string;
  onText: (v: string) => void;
  onEnter?: () => void;
  disabled?: boolean;
}> = ({ q, text, onText, onEnter, disabled }) => {
  const { lang, tx } = useLanguage();
  const vals = parseNumberInput(text, lang === "vi");
  const d = q.problem?.decimals ?? 0;

  return (
    <div className="space-y-1.5">
      <label className="flex flex-wrap items-center gap-2.5 text-sm font-bold text-slate-800 dark:text-slate-200">
        <span>{tx({ vi: "Đáp án của bạn:", en: "Your answer:", zh: "你的答案：" })}</span>
        <input
          inputMode="decimal"
          autoComplete="off"
          value={text}
          disabled={disabled}
          onChange={(e) => onText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && onEnter) {
              e.preventDefault();
              e.stopPropagation();
              onEnter();
            }
          }}
          className="w-44 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-base font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#146EBE]"
        />
        {q.problem?.unit && (
          <span className="text-xs font-semibold text-slate-500">
            {q.problem.unit}
          </span>
        )}
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
        {text && vals.length === 0
          ? tx({
              vi: "Chưa đọc được số này (hãy nhập số thập phân bằng dấu chấm hoặc phẩy).",
              en: "Not a readable number yet.",
              zh: "无法识别该数字。",
            })
          : vals.length > 0
            ? `${tx({ vi: "Hệ thống hiểu là:", en: "Parsed as:", zh: "识别为：" })} ${vals
                .map((v) => formatLocalizedNumber(v, lang))
                .join(tx({ vi: " hoặc ", en: " or ", zh: " 或 " }))}`
            : d > 0
              ? tx({
                  vi: `Làm tròn ${d} chữ số thập phân; chấp nhận sai số ±1%.`,
                  en: `Round to ${d} decimal places; ±1% tolerance accepted.`,
                  zh: `保留 ${d} 位小数；允许 ±1% 误差。`,
                })
              : tx({
                  vi: "Nhập số nguyên; chấp nhận sai số ±1%.",
                  en: "Enter a whole number; ±1% tolerance accepted.",
                  zh: "输入整数；允许 ±1% 误差。",
                })}
      </p>
    </div>
  );
};

export const ArenaSolutionBox: React.FC<{ q: ArenaQuestion }> = ({ q }) => {
  const { lang, tx, localizePath } = useLanguage();
  return (
    <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
      {q.problem ? (
        <>
          <p className="font-bold text-slate-900 dark:text-white">
            {tx({ vi: "Đáp án chuẩn:", en: "Correct answer:", zh: "标准答案：" })}{" "}
            <span className="font-mono text-[#146EBE] dark:text-sky-300">
              {formatLocalizedNumber(q.problem.answer, lang)}{" "}
              {q.problem.unit}
            </span>
          </p>
          <ol className="list-decimal pl-5 space-y-1 font-mono text-xs bg-slate-50 dark:bg-slate-950/70 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
            <li>{q.problem.hint}</li>
            {q.problem.steps.map((st, idx) => (
              <li key={idx}>{st}</li>
            ))}
          </ol>
          <p>
            <strong className="text-rose-700 dark:text-rose-300">
              {tx({ vi: "Bẫy thường gặp:", en: "Common trap:", zh: "常见误区：" })}
            </strong>{" "}
            {q.problem.trap}
          </p>
        </>
      ) : (
        <p>{q.explanation}</p>
      )}
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <GlossaryLink slug={q.dictionarySlug} label={q.dictionarySlug} />
        <Link
          href={localizePath(q.labHref)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#146EBE] dark:text-sky-300 hover:underline"
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>
            {tx({
              vi: "Thực hành trên Phòng Lab Liên quan →",
              en: "Practice in Related Interactive Lab →",
              zh: "前往关联交互实验室实操 →",
            })}
          </span>
        </Link>
      </div>
    </div>
  );
};

interface AnswerOutcome {
  ok: boolean;
  hinted: boolean;
  confidence?: ConfidenceLevel;
  seconds: number;
}

const ArenaQuestionPlayer: React.FC<{
  q: ArenaQuestion;
  blitz?: boolean;
  nextLabel: string;
  onAnswer: (res: AnswerOutcome) => void;
  onNext: () => void;
}> = ({ q, blitz, nextLabel, onAnswer, onNext }) => {
  const { lang, tx } = useLanguage();
  const [picked, setPicked] = useState<number[]>([]);
  const [text, setText] = useState("");
  const [hinted, setHinted] = useState(false);
  const [result, setResult] = useState<AnswerOutcome | null>(null);
  const startedRef = useRef(Date.now());
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const fairBtnRef = useRef<HTMLButtonElement>(null);

  const ready = q.problem
    ? parseNumberInput(text, lang === "vi").length > 0
    : picked.length > 0;

  const submit = (choice: number[], confidence?: ConfidenceLevel) => {
    if (result) return;
    const outcome: AnswerOutcome = {
      ok: isArenaAnswerCorrect(q, choice, text, lang),
      hinted,
      confidence,
      seconds: (Date.now() - startedRef.current) / 1000,
    };
    setResult(outcome);
    onAnswer(outcome);
  };

  const handlePick = (idx: number) => {
    if (result) return;
    const next = [idx];
    setPicked(next);
    if (blitz) submit(next);
  };

  useEffect(() => {
    if (result && !blitz) nextBtnRef.current?.focus();
  }, [result, blitz]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTypingElement(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (result) {
        if (e.key === "Enter" && !blitz) {
          e.preventDefault();
          onNext();
        }
        return;
      }
      const n = Number(e.key);
      if (!q.problem && n >= 1 && n <= q.options.length) {
        handlePick(n - 1);
      }
      const cIdx = ["q", "w", "e"].indexOf(e.key.toLowerCase());
      if (cIdx >= 0 && ready && !blitz) {
        submit(picked, CONFIDENCE_LEVELS[cIdx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="space-y-4">
      <ArenaQuestionHead q={q} />

      {q.problem ? (
        <ArenaNumberInput
          q={q}
          text={text}
          onText={setText}
          disabled={Boolean(result)}
          onEnter={() => ready && fairBtnRef.current?.focus()}
        />
      ) : (
        <ArenaOptionsList
          q={q}
          picked={picked}
          onPick={handlePick}
          reveal={Boolean(result)}
        />
      )}

      {!result && q.problem && (
        hinted ? (
          <p className="text-xs sm:text-sm rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-3.5 py-2.5 text-amber-950 dark:text-amber-100">
            {q.problem.hint}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setHinted(true)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#146EBE] dark:text-sky-300 hover:underline cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" />
            <span>
              {tx({
                vi: "Xem gợi ý công thức (đúng sẽ không tính điểm câu này)",
                en: "Show formula hint (correct answer then earns no score)",
                zh: "查看公式提示（提示后答对不计入得分）",
              })}
            </span>
          </button>
        )
      )}

      {!result && !blitz && (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {tx({
              vi: "Bạn chắc chắn tới đâu? Bấm mức tự tin để chốt đáp án:",
              en: "How confident are you? Pick a level to submit:",
              zh: "你有多确定？点击自信度即提交答案：",
            })}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {CONFIDENCE_LEVELS.map((lvl, idx) => (
              <button
                key={lvl}
                ref={lvl === "fair" ? fairBtnRef : undefined}
                type="button"
                disabled={!ready}
                onClick={() => submit(picked, lvl)}
                className="px-2.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#146EBE] hover:bg-sky-50/70 dark:hover:bg-sky-950/40 disabled:opacity-45 disabled:cursor-not-allowed text-xs font-bold text-slate-800 dark:text-slate-100 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <span>{pickAcademyTri(lang, CONFIDENCE_LABELS[lvl])}</span>
                <kbd className="hidden lg:inline px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500">
                  {"QWE"[idx]}
                </kbd>
              </button>
            ))}
          </div>
        </div>
      )}

      {result && !blitz && (
        <div
          className={`rounded-xl border-l-4 pl-4 py-2 space-y-3 bg-slate-50/70 dark:bg-slate-950/60 pr-4 ${
            result.ok ? "border-emerald-600" : "border-rose-600"
          }`}
        >
          <p
            role="status"
            className={`text-sm font-extrabold inline-flex items-center gap-1.5 ${
              result.ok
                ? "text-emerald-700 dark:text-emerald-300"
                : "text-rose-700 dark:text-rose-300"
            }`}
          >
            {result.ok ? (
              <Check className="w-4 h-4" />
            ) : (
              <X className="w-4 h-4" />
            )}
            <span>
              {result.ok
                ? result.hinted
                  ? tx({
                      vi: "Đúng (có dùng gợi ý công thức)",
                      en: "Correct (with formula hint)",
                      zh: "正确（已使用公式提示）",
                    })
                  : tx({ vi: "Chính xác!", en: "Correct!", zh: "回答正确！" })
                : tx({
                    vi: "Chưa đúng — câu này đã được lưu vào Kho câu sai (nhắc lại sau 3 ngày).",
                    en: "Incorrect — added to your Spaced Mistake Vault.",
                    zh: "回答错误 — 已自动收录至间隔错题库。",
                  })}
            </span>
          </p>

          <ArenaSolutionBox q={q} />

          <button
            ref={nextBtnRef}
            type="button"
            onClick={onNext}
            className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

interface SessionRow {
  q: ArenaQuestion;
  r: AnswerOutcome;
  moved: MistakeEntry | null;
}

export interface ArenaSessionRunnerProps {
  questions: ArenaQuestion[];
  paradigm: "all" | AcademyParadigm;
  blitz?: boolean;
  again: { label: string; run: () => void } | null;
  onExit: () => void;
  onRecordMcqCorrect: (id: string) => void;
  onOpenMistakes: () => void;
  onUpdated: () => void;
}

export default function ArenaSessionRunner({
  questions,
  paradigm,
  blitz,
  again,
  onExit,
  onRecordMcqCorrect,
  onOpenMistakes,
  onUpdated,
}: ArenaSessionRunnerProps) {
  const { tx } = useLanguage();
  const [index, setIndex] = useState(0);
  const [rows, setRows] = useState<SessionRow[]>([]);
  const [left, setLeft] = useState(BLITZ_SECONDS);
  const [earnedExp, setEarnedExp] = useState<number | null>(null);
  const closedRef = useRef(false);
  const rowsRef = useRef<SessionRow[]>(rows);
  rowsRef.current = rows;

  const q = questions[index];
  const done = earnedExp !== null;

  const finish = (list: SessionRow[]) => {
    if (closedRef.current) return;
    closedRef.current = true;
    const score = list.filter((x) => x.r.ok && !x.r.hinted).length;
    const log = list.length > 0 ? savePracticeSession(paradigm, score, list.length) : null;
    setEarnedExp(log?.expEarned ?? 0);
    onUpdated();
  };

  const handleAnswer = (r: AnswerOutcome) => {
    const moved =
      r.ok && r.hinted
        ? null
        : settleArenaAnswer(q, r.ok, {
            confidence: r.confidence,
            seconds: r.seconds,
          });
    if (r.ok && !r.hinted && q.kind === "mcq") {
      onRecordMcqCorrect(q.id);
    }
    const next = [...rows, { q, r, moved }];
    setRows(next);
    if (blitz) {
      window.setTimeout(() => {
        if (index + 1 < questions.length) setIndex((i) => i + 1);
        else finish(next);
      }, r.ok ? 450 : 1200);
    }
  };

  useEffect(() => {
    if (!blitz) return;
    const endAt = Date.now() + BLITZ_SECONDS * 1000;
    const timer = window.setInterval(() => {
      const rem = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setLeft(rem);
      if (rem === 0) {
        window.clearInterval(timer);
        finish(rowsRef.current);
      }
    }, 250);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blitz]);

  if (done) {
    const okCount = rows.filter((x) => x.r.ok && !x.r.hinted).length;
    const overconfident = rows.filter(
      (x) => !x.r.ok && x.r.confidence === "sure",
    ).length;
    const cleared = rows.filter((x) => x.moved?.resolved).length;

    return (
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 max-w-3xl mx-auto">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            {rows.length > 0
              ? tx({
                  vi: `Đúng ${okCount}/${rows.length} câu (+${earnedExp} EXP)`,
                  en: `${okCount} of ${rows.length} correct (+${earnedExp} EXP)`,
                  zh: `答对 ${okCount}/${rows.length} 题 (+${earnedExp} EXP)`,
                })
              : tx({
                  vi: "Hết giờ 60 giây, chưa ghi nhận câu trả lời nào",
                  en: "Time is up with no recorded answers",
                  zh: "60 秒时间到，尚未记录作答",
                })}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {[
              overconfident > 0
                ? tx({
                    vi: `Cảnh báo: ${overconfident} câu bạn chọn "Rất chắc" nhưng sai — hãy ưu tiên đọc kỹ lại giải thích.`,
                    en: `Alert: ${overconfident} item(s) rated "Very sure" were wrong — review those first.`,
                    zh: `提醒：有 ${overconfident} 题标注“非常确定”却答错，请优先复盘。`,
                  })
                : "",
              cleared > 0
                ? tx({
                    vi: `Đã gỡ thành công ${cleared} câu khỏi Kho câu sai!`,
                    en: `Cleared ${cleared} item(s) from your Spaced Mistake Vault!`,
                    zh: `已成功从错题库清除 ${cleared} 道题！`,
                  })
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
          </p>
        </div>

        <ol className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map((row, i) => (
            <li key={i} className="flex items-start gap-3 py-2.5 text-xs sm:text-sm">
              {row.r.ok ? (
                <Check className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
              ) : (
                <X className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              )}
              <span className="text-slate-800 dark:text-slate-200 line-clamp-2">
                {row.q.problem ? row.q.problem.title : row.q.prompt}
              </span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-2">
          {again && (
            <button
              type="button"
              onClick={again.run}
              className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{again.label}</span>
            </button>
          )}
          {rows.some((x) => !x.r.ok) && (
            <button
              type="button"
              onClick={() => {
                onExit();
                onOpenMistakes();
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:border-[#146EBE] cursor-pointer"
            >
              {tx({ vi: "Xem Kho câu sai", en: "View Mistake Vault", zh: "查看错题库" })}
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {tx({ vi: "Xong", en: "Done", zh: "完成" })}
          </button>
        </div>
      </section>
    );
  }

  if (!q) return null;
  const isLast = index + 1 >= questions.length;
  const pct = blitz
    ? (left / BLITZ_SECONDS) * 100
    : (rows.length / Math.max(1, questions.length)) * 100;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 max-w-3xl mx-auto shadow-xs">
      <div className="flex items-center gap-3">
        {blitz && <Timer className="w-5 h-5 text-[#146EBE] shrink-0" />}
        <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              blitz && left <= 10 ? "bg-rose-600" : "bg-[#146EBE]"
            }`}
            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
          />
        </div>
        <span className="text-xs sm:text-sm font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300">
          {blitz ? `${left}s` : `${index + 1}/${questions.length}`}
        </span>
        <button
          type="button"
          onClick={onExit}
          aria-label={tx({ vi: "Thoát phiên", en: "Leave session", zh: "退出练习" })}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <ArenaQuestionPlayer
        key={index}
        q={q}
        blitz={blitz}
        nextLabel={
          isLast
            ? tx({ vi: "Xem tổng kết phiên", en: "See session summary", zh: "查看本轮总结" })
            : tx({ vi: "Câu tiếp theo", en: "Next question", zh: "下一题" })
        }
        onAnswer={handleAnswer}
        onNext={() => (isLast ? finish(rows) : setIndex((i) => i + 1))}
      />
    </section>
  );
}
