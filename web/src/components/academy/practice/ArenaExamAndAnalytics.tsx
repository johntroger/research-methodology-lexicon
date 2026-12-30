"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Download,
  Flag,
  Play,
  Send,
  Timer,
  Upload,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  CONFIDENCE_LABELS,
  METHODOLOGY_FLASHCARDS,
  PARADIGM_LABELS,
  buildMockExamQuestions,
  computeCalibration,
  exportPracticeBackup,
  getAttempts,
  getExamLogs,
  getPracticeHistory,
  getSrsMap,
  importPracticeBackup,
  loadPersistedExamRun,
  pickAcademyTri,
  randomSeed,
  saveExamLog,
  savePersistedExamRun,
  savePracticeSession,
  settleArenaAnswer,
  todayDayKey,
  wilsonInterval,
  type AcademyParadigm,
  type PersistedExamRun,
} from "@/lib/academy";
import {
  ArenaNumberInput,
  ArenaOptionsList,
  ArenaQuestionHead,
  ArenaSolutionBox,
  isArenaAnswerCorrect,
} from "./ArenaSessionRunner";

const DAY_MS = 86_400_000;
const EMPTY_ANS = { picked: [] as number[], text: "" };
const isAnswered = (a?: { picked: number[]; text: string }) =>
  Boolean(a && (a.picked.length > 0 || a.text.trim() !== ""));
const formatClock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/* ========================================================================= */
/* 1. TIMED MOCK EXAM SIMULATOR (Persisted across reload, score out of 10)   */
/* ========================================================================= */

interface ArenaExamPanelProps {
  onUpdated: () => void;
  onRecordMcqCorrect: (id: string) => void;
}

export const ArenaExamPanel: React.FC<ArenaExamPanelProps> = ({
  onUpdated,
  onRecordMcqCorrect,
}) => {
  const { lang, tx } = useLanguage();
  const [run, setRunState] = useState<PersistedExamRun | null>(() =>
    loadPersistedExamRun(),
  );
  const [report, setReport] = useState<{
    run: PersistedExamRun;
    marks: boolean[];
    exp: number;
  } | null>(null);
  const [count, setCount] = useState<10 | 15 | 20>(15);
  const [paradigm, setParadigm] = useState<"all" | AcademyParadigm>("all");
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const submittedRef = useRef(false);

  const setRun = (next: PersistedExamRun | null) => {
    savePersistedExamRun(next);
    setRunState(next);
  };

  const startExam = () => {
    const questions = buildMockExamQuestions(paradigm, count, lang, randomSeed());
    const mins = Math.ceil(
      questions.reduce((s, q) => s + (q.problem ? 2.5 : 1), 0),
    );
    const t = Date.now();
    submittedRef.current = false;
    setReport(null);
    setConfirming(false);
    setNow(t);
    setRun({
      questions,
      paradigm,
      lang,
      startedAt: t,
      endsAt: t + mins * 60_000,
      answers: {},
      flags: [],
      at: 0,
    });
  };

  const submitExam = (r: PersistedExamRun) => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const marks = r.questions.map((q, i) => {
      const a = r.answers[i] ?? EMPTY_ANS;
      return isArenaAnswerCorrect(q, a.picked, a.text, r.lang);
    });
    const score = marks.filter(Boolean).length;
    r.questions.forEach((q, i) => {
      settleArenaAnswer(q, marks[i]);
      if (marks[i] && q.kind === "mcq") onRecordMcqCorrect(q.id);
    });
    const log = savePracticeSession(r.paradigm, score, r.questions.length);
    saveExamLog({
      at: Date.now(),
      paradigm: r.paradigm,
      score,
      total: r.questions.length,
      seconds: Math.round((Math.min(Date.now(), r.endsAt) - r.startedAt) / 1000),
    });
    setRun(null);
    setReport({ run: r, marks, exp: log.expEarned });
    onUpdated();
  };

  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [run]);

  useEffect(() => {
    if (run && now >= run.endsAt) submitExam(run);
  });

  if (run) {
    const i = run.at;
    const q = run.questions[i];
    const a = run.answers[i] ?? EMPTY_ANS;
    const put = (next: { picked: number[]; text: string }) =>
      setRun({ ...run, answers: { ...run.answers, [i]: next } });
    const go = (at: number) => {
      setConfirming(false);
      setRun({ ...run, at });
    };
    const blank = run.questions.filter((_, k) => !isAnswered(run.answers[k])).length;
    const flagged = run.flags.includes(i);
    const lowTime = run.endsAt - now < 60_000;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_17rem] gap-5 items-start">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-bold tabular-nums text-slate-700 dark:text-slate-300">
              {tx({
                vi: `Câu ${i + 1}/${run.questions.length}`,
                en: `Question ${i + 1} of ${run.questions.length}`,
                zh: `第 ${i + 1}/${run.questions.length} 题`,
              })}
            </p>
            <button
              type="button"
              aria-pressed={flagged}
              onClick={() =>
                setRun({
                  ...run,
                  flags: flagged
                    ? run.flags.filter((x) => x !== i)
                    : [...run.flags, i],
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                flagged
                  ? "bg-amber-400 text-[#0B1F3F]"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>
                {flagged
                  ? tx({ vi: "Đã đánh dấu", en: "Flagged", zh: "已标记" })
                  : tx({ vi: "Xem lại sau", en: "Flag", zh: "标记待查" })}
              </span>
            </button>
          </div>

          <div className="space-y-4" key={i}>
            <ArenaQuestionHead q={q} />
            {q.problem ? (
              <ArenaNumberInput
                q={q}
                text={a.text}
                onText={(text) => put({ ...a, text })}
                onEnter={() => i + 1 < run.questions.length && go(i + 1)}
              />
            ) : (
              <ArenaOptionsList
                q={q}
                picked={a.picked}
                onPick={(k) => put({ ...a, picked: [k] })}
              />
            )}
          </div>

          <div className="flex justify-between gap-2 pt-2">
            <button
              type="button"
              disabled={i === 0}
              onClick={() => go(i - 1)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              {tx({ vi: "Câu trước", en: "Previous", zh: "上一题" })}
            </button>
            {i + 1 < run.questions.length && (
              <button
                type="button"
                onClick={() => go(i + 1)}
                className="px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold cursor-pointer"
              >
                {tx({ vi: "Câu tiếp", en: "Next", zh: "下一题" })}
              </button>
            )}
          </div>
        </section>

        <aside className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 lg:sticky lg:top-20 order-first lg:order-none">
          <p
            role="timer"
            className={`text-2xl font-mono font-extrabold tabular-nums inline-flex items-center gap-2 ${
              lowTime
                ? "text-rose-600 dark:text-rose-400"
                : "text-slate-900 dark:text-white"
            }`}
          >
            <Timer className="w-5 h-5" />
            <span>{formatClock(run.endsAt - now)}</span>
          </p>

          <div className="grid grid-cols-10 lg:grid-cols-5 gap-1.5">
            {run.questions.map((_, k) => {
              const has = isAnswered(run.answers[k]);
              const fl = run.flags.includes(k);
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => go(k)}
                  className={`relative h-8 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
                    has
                      ? "bg-[#146EBE] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  } ${
                    k === i
                      ? "ring-2 ring-offset-2 ring-[#146EBE] dark:ring-offset-slate-900"
                      : ""
                  }`}
                >
                  {k + 1}
                  {fl && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white dark:border-slate-900" />
                  )}
                </button>
              );
            })}
          </div>

          {confirming ? (
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {blank > 0
                  ? tx({
                      vi: `Còn ${blank} câu chưa làm. Nộp bài luôn?`,
                      en: `${blank} unanswered. Submit anyway?`,
                      zh: `还有 ${blank} 题未答，确定交卷？`,
                    })
                  : tx({
                      vi: "Xác nhận nộp bài và xem phiếu điểm?",
                      en: "Submit and view your score report?",
                      zh: "确认交卷并查看成绩单？",
                    })}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => submitExam(run)}
                  className="px-3.5 py-2 rounded-xl bg-[#146EBE] text-white text-xs font-bold cursor-pointer"
                >
                  {tx({ vi: "Nộp ngay", en: "Submit", zh: "交卷" })}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                >
                  {tx({ vi: "Làm tiếp", en: "Continue", zh: "继续" })}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{tx({ vi: "Nộp bài", en: "Submit exam", zh: "交卷" })}</span>
            </button>
          )}
        </aside>
      </div>
    );
  }

  if (report) {
    const { run: r, marks, exp } = report;
    const score = marks.filter(Boolean).length;
    const outOf10 = ((score / Math.max(1, marks.length)) * 10).toFixed(1);
    const byParadigm = (Object.keys(PARADIGM_LABELS) as AcademyParadigm[])
      .map((pKey) => {
        const idxs = r.questions
          .map((q, k) => (q.paradigm === pKey ? k : -1))
          .filter((k) => k >= 0);
        return {
          pKey,
          n: idxs.length,
          ok: idxs.filter((k) => marks[k]).length,
        };
      })
      .filter((x) => x.n > 0);

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
          <div>
            <p className="font-serif text-5xl font-bold tabular-nums text-[#146EBE] dark:text-sky-300">
              {outOf10}
              <span className="text-xl text-slate-400">/10</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              {tx({
                vi: `Đúng ${score}/${marks.length} câu (+${exp} EXP)`,
                en: `${score} of ${marks.length} correct (+${exp} EXP)`,
                zh: `答对 ${score}/${marks.length} 题 (+${exp} EXP)`,
              })}
            </p>
          </div>
          <ul className="space-y-2.5">
            {byParadigm.map((row) => (
              <li
                key={row.pKey}
                className="grid grid-cols-[10rem_1fr_3rem] items-center gap-3 text-xs sm:text-sm"
              >
                <span className="truncate font-semibold text-slate-700 dark:text-slate-200">
                  {pickAcademyTri(lang, PARADIGM_LABELS[row.pKey])}
                </span>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#146EBE]"
                    style={{ width: `${(row.ok / row.n) * 100}%` }}
                  />
                </div>
                <span className="text-right font-mono font-bold tabular-nums">
                  {row.ok}/{row.n}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={startExam}
            className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{tx({ vi: "Thi đề mới", en: "New paper", zh: "开始新试卷" })}</span>
          </button>
          <button
            type="button"
            onClick={() => setReport(null)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
          >
            {tx({ vi: "Đổi cấu hình đề", en: "Change setup", zh: "更改试卷设置" })}
          </button>
        </div>

        <section className="space-y-3">
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            {tx({ vi: "Xem lại chi tiết từng câu", en: "Review each question", zh: "逐题解析回顾" })}
          </h3>
          {r.questions.map((q, k) => {
            const a = r.answers[k] ?? EMPTY_ANS;
            return (
              <details
                key={k}
                open={!marks[k]}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5"
              >
                <summary className="cursor-pointer flex items-start gap-2.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white list-none">
                  {marks[k] ? (
                    <Check className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                  ) : (
                    <X className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                  )}
                  <span>
                    {k + 1}. {q.prompt}
                  </span>
                </summary>
                <div className="mt-4 space-y-4">
                  {q.problem ? (
                    <p className="text-xs sm:text-sm">
                      {tx({ vi: "Bạn nhập:", en: "Your input:", zh: "你的输入：" })}{" "}
                      <strong className="font-mono">{a.text || "—"}</strong>{" "}
                      {a.text ? q.problem.unit : ""}
                    </p>
                  ) : (
                    <ArenaOptionsList
                      q={q}
                      picked={a.picked}
                      onPick={() => {}}
                      reveal
                    />
                  )}
                  <ArenaSolutionBox q={q} />
                </div>
              </details>
            );
          })}
        </section>
      </div>
    );
  }

  const logs = getExamLogs();
  const bestOutOf10 = logs.length
    ? (Math.max(...logs.map((l) => l.score / l.total)) * 10).toFixed(1)
    : null;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 max-w-3xl">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          {tx({
            vi: "Cấu hình Phòng Thi thử Chuẩn Học thuật",
            en: "Configure Timed Research Methodology Mock Exam",
            zh: "配置限时研究方法模拟考试",
          })}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {tx({
            vi: "Đề trộn câu trắc nghiệm Q1 và bài tính toán sinh số mới. Bài đang làm được tự động lưu trên máy nên tải lại trang vẫn tiếp tục được.",
            en: "Mixes Q1 diagnostic MCQs with freshly seeded calculation problems. Your exam auto-saves locally across page reloads.",
            zh: "混合 Q1 选择题与新数字计算题。作答进度自动本地保存，刷新页面亦可续考。",
          })}
        </p>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {tx({ vi: "Số lượng câu hỏi", en: "Question count", zh: "题目数量" })}
        </span>
        <div className="flex flex-wrap gap-2">
          {([10, 15, 20] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCount(n)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                count === n
                  ? "bg-[#146EBE] text-white border-[#146EBE]"
                  : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {n} {tx({ vi: "câu", en: "questions", zh: "题" })}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {tx({ vi: "Phạm vi Trường phái", en: "Paradigm scope", zh: "考查范围" })}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setParadigm("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              paradigm === "all"
                ? "bg-[#146EBE] text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {tx({ vi: "Tất cả 6 trường phái", en: "All 6 paradigms", zh: "全部 6 大流派" })}
          </button>
          {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setParadigm(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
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

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={startExam}
          className="px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4" />
          <span>{tx({ vi: "Bắt đầu Thi thử", en: "Start Mock Exam", zh: "开始模拟考试" })}</span>
        </button>

        {bestOutOf10 && (
          <span className="text-xs font-mono text-slate-500">
            {tx({ vi: "Điểm cao nhất:", en: "Best mark:", zh: "历史最高：" })}{" "}
            <strong className="text-[#146EBE] dark:text-sky-300">
              {bestOutOf10}/10
            </strong>{" "}
            ({logs.length} {tx({ vi: "lần thi", en: "runs", zh: "次" })})
          </span>
        )}
      </div>
    </section>
  );
};

/* ========================================================================= */
/* 2. ANALYTICS, WILSON 95% CI, CONFIDENCE CALIBRATION & JSON BACKUP         */
/* ========================================================================= */

const pctStr = (v: number) => `${Math.round(v * 100)}%`;

interface ArenaAnalyticsPanelProps {
  version: number;
  onStartToday: () => void;
  onUpdated: () => void;
  onNotify: (ok: boolean, msg: string) => void;
}

export const ArenaAnalyticsPanel: React.FC<ArenaAnalyticsPanelProps> = ({
  version,
  onStartToday,
  onUpdated,
  onNotify,
}) => {
  const { lang, tx } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pendingJson, setPendingJson] = useState<string | null>(null);

  const data = useMemo(() => {
    const attempts = getAttempts();
    const srsMap = getSrsMap();
    const cards = Object.values(srsMap);
    const today = todayDayKey();
    const days = Array.from({ length: 14 }, (_, i) =>
      todayDayKey(Date.now() + i * DAY_MS),
    );
    return {
      attempts,
      byParadigm: (Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map(
        (pKey) => {
          const list = attempts.filter((a) => a.paradigm === pKey);
          const ok = list.filter((a) => a.ok).length;
          return { pKey, n: list.length, ok, ...wilsonInterval(ok, list.length) };
        },
      ),
      cal: computeCalibration(attempts),
      forecast: days.map((day) => ({
        day,
        n: cards.filter((c) => {
          const k = todayDayKey(Date.parse(c.nextReviewDate) || 0);
          return k === day || (day === today && k < today);
        }).length,
      })),
      cardsCount: cards.length,
      exams: getExamLogs().slice(-10),
      history: getPracticeHistory().slice(0, 8),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  const okTotal = data.attempts.filter((a) => a.ok).length;
  const last7d = data.attempts.filter((a) => a.at > Date.now() - 7 * DAY_MS).length;
  const sureRow = data.cal.rows[2];
  const gapPts = Math.round(data.cal.gap * 100);

  const handleDownloadBackup = () => {
    const blob = new Blob([exportPracticeBackup()], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rv-practice-backup-${todayDayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {data.attempts.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            {tx({
              vi: "Chưa có dữ liệu phân tích",
              en: "No practice telemetry yet",
              zh: "暂无分析数据",
            })}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {tx({
              vi: "Hoàn thành một phiên luyện tập (Phiên hôm nay, Trắc nghiệm hoặc Thi thử) để xem biểu đồ Wilson 95% CI và độ khớp tự tin Brier Score.",
              en: "Complete one session (Today's 10-Q, Quiz, or Mock Exam) to unlock Wilson 95% CI bars and Confidence Calibration.",
              zh: "完成任意一组练习或模拟考试，即可生成各流派 Wilson 95% 置信区间与 Brier 自信校准分析。",
            })}
          </p>
          <button
            type="button"
            onClick={onStartToday}
            className="px-4 py-2.5 rounded-xl bg-[#146EBE] text-white text-xs font-bold cursor-pointer"
          >
            {tx({ vi: "Làm Phiên hôm nay", en: "Start Today's Session", zh: "开始今日练习" })}
          </button>
        </section>
      ) : (
        <>
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-[11px] text-slate-500 block">
                {tx({ vi: "Tổng câu đã làm", en: "Total answers", zh: "累计作答" })}
              </span>
              <span className="text-2xl font-bold tabular-nums">
                {data.attempts.length}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">
                {tx({ vi: "Tỷ lệ đúng chung", en: "Overall accuracy", zh: "总正确率" })}
              </span>
              <span className="text-2xl font-bold tabular-nums text-emerald-600">
                {pctStr(okTotal / data.attempts.length)}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">
                {tx({ vi: "7 ngày gần đây", en: "Last 7 days", zh: "近 7 天作答" })}
              </span>
              <span className="text-2xl font-bold tabular-nums">{last7d}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block">
                {tx({ vi: "Thẻ đang theo FSRS", en: "FSRS cards", zh: "FSRS 卡片" })}
              </span>
              <span className="text-2xl font-bold tabular-nums">
                {data.cardsCount}/{METHODOLOGY_FLASHCARDS.length}
              </span>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {/* Wilson 95% CI by Paradigm */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Tỷ lệ đúng theo 6 Trường phái (kèm Wilson 95% CI)",
                  en: "Accuracy by Paradigm (with Wilson 95% CI)",
                  zh: "六大方法流派正确率（含 Wilson 95% 置信区间）",
                })}
              </h3>
              <ul className="space-y-3">
                {data.byParadigm.map((row) => (
                  <li key={row.pKey} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {pickAcademyTri(lang, PARADIGM_LABELS[row.pKey])}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {row.n > 0
                          ? `${pctStr(row.ok / row.n)} (${row.ok}/${row.n})`
                          : tx({ vi: "chưa làm", en: "none", zh: "未作答" })}
                      </span>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-slate-800">
                      {row.n > 0 && (
                        <>
                          <div
                            className="absolute inset-y-0 left-0 rounded-full bg-[#146EBE]"
                            style={{ width: pctStr(row.ok / row.n) }}
                          />
                          <div
                            className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-slate-900 dark:bg-white"
                            style={{
                              left: pctStr(row.lo),
                              width: `${(row.hi - row.lo) * 100}%`,
                            }}
                          />
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-500">
                {tx({
                  vi: "Vạch mảnh màu đậm là khoảng tin cậy Wilson 95%. Vạch càng dài chứng tỏ cỡ mẫu câu hỏi còn nhỏ.",
                  en: "The thin dark whisker shows the Wilson 95% confidence interval; wider bars mean more samples are needed.",
                  zh: "细线代表 Wilson 95% 置信区间，区间越宽说明样本题量尚少。",
                })}
              </p>
            </section>

            {/* Confidence Calibration & Brier Score */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Hiệu chỉnh Tự tin (Confidence Calibration & Brier Score)",
                  en: "Confidence Calibration & Brier Score",
                  zh: "自信度校准分析与 Brier 评分",
                })}
              </h3>
              <ul className="space-y-3.5">
                {data.cal.rows.map((r) => (
                  <li key={r.level} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">
                        {pickAcademyTri(lang, CONFIDENCE_LABELS[r.level])}
                      </span>
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {r.n > 0 ? `${pctStr(r.actual)} (${r.n})` : "—"}
                      </span>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-slate-800">
                      {r.n > 0 && (
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-[#146EBE]"
                          style={{ width: pctStr(r.actual) }}
                        />
                      )}
                      <div
                        className="absolute -inset-y-1 w-0.5 bg-slate-900 dark:bg-white"
                        style={{ left: pctStr(r.claimed) }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {data.cal.n < 15
                  ? tx({
                      vi: `Mới có ${data.cal.n} câu khai mức tự tin; từ 15 câu trở lên hệ thống sẽ chẩn đoán độ lệch tự tin.`,
                      en: `${data.cal.n} confidence-rated answers so far; reach 15+ for a calibration diagnosis.`,
                      zh: `目前已标注 ${data.cal.n} 题自信度，达到 15 题以上即可生成偏差诊断。`,
                    })
                  : sureRow.n >= 5 && sureRow.actual < 0.8
                    ? tx({
                        vi: `Khi chọn "Rất chắc", bạn chỉ đúng ${pctStr(sureRow.actual)} — hãy rà kỹ lại các câu bị tự tin quá mức.`,
                        en: `When "Very sure", accuracy is ${pctStr(sureRow.actual)} — prioritize reviewing overconfident misses.`,
                        zh: `选择“非常确定”时实际正确率为 ${pctStr(sureRow.actual)}，请重点复盘过度自信的错题。`,
                      })
                    : gapPts > 7
                      ? tx({
                          vi: `Bạn đang tự tin cao hơn thực tế khoảng ${gapPts} điểm %.`,
                          en: `Overconfident by ~${gapPts} percentage points.`,
                          zh: `当前存在约 ${gapPts} 个百分点的过度自信倾向。`,
                        })
                      : gapPts < -7
                        ? tx({
                            vi: `Bạn đang đánh giá thấp năng lực mình khoảng ${-gapPts} điểm % — bạn nắm vững hơn bạn nghĩ!`,
                            en: `Underconfident by ~${-gapPts} percentage points — you know more than you think!`,
                            zh: `你低估了自己约 ${-gapPts} 个百分点，实际掌握程度比想象更扎实！`,
                          })
                        : tx({
                            vi: "Mức tự tin của bạn khớp rất tốt với kết quả thực tế!",
                            en: "Your confidence is well-calibrated with actual accuracy!",
                            zh: "你的自信度与真实正确率高度吻合！",
                          })}
              </p>
              {data.cal.n > 0 && (
                <p className="text-[11px] font-mono text-slate-500">
                  Brier Score = {data.cal.brier.toFixed(2)} (
                  {tx({ vi: "0.00 là hoàn hảo", en: "0.00 is perfect", zh: "0.00 为完美" })})
                </p>
              )}
            </section>
          </div>
        </>
      )}

      {/* 14-Day FSRS Forecast & Backup */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {data.cardsCount > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "Dự báo Thẻ FSRS đến hạn trong 14 ngày",
                en: "14-Day FSRS Review Forecast",
                zh: "未来 14 天 FSRS 到期卡片预测",
              })}
            </h3>
            <div className="flex items-end gap-1 h-28 border-b border-slate-200 dark:border-slate-700 pt-2">
              {data.forecast.map((f) => {
                const maxVal = Math.max(1, ...data.forecast.map((x) => x.n));
                return (
                  <div
                    key={f.day}
                    title={`${f.day}: ${f.n}`}
                    className="flex-1 h-full flex flex-col justify-end items-center"
                  >
                    {f.n > 0 && (
                      <span className="text-[10px] font-mono text-slate-500">
                        {f.n}
                      </span>
                    )}
                    <div
                      className="w-full max-w-[20px] rounded-t bg-[#146EBE]"
                      style={{ height: `${(f.n / maxVal) * 76}%` }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>{tx({ vi: "Hôm nay", en: "Today", zh: "今天" })}</span>
              <span>{data.forecast[13]?.day}</span>
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white">
            {tx({
              vi: "Sao lưu & Chuyển máy (JSON Backup)",
              en: "Back Up & Transfer Progress (JSON)",
              zh: "进度备份与跨设备迁移 (JSON)",
            })}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {tx({
              vi: "Toàn bộ nhật ký FSRS-6, Kho câu sai và điểm thi thử nằm riêng tư trên trình duyệt này. Tải tệp JSON để mang sang máy khác bất cứ lúc nào.",
              en: "All FSRS schedules, Mistake Vault entries, and mock exam logs stay privately in your browser. Export JSON anytime.",
              zh: "所有 FSRS 排期、错题库与模考记录均保存在本地浏览器，可随时导出或导入 JSON 文件。",
            })}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#146EBE] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Tải tệp sao lưu", en: "Download backup", zh: "下载备份" })}</span>
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#146EBE] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{tx({ vi: "Nạp tệp JSON", en: "Import JSON", zh: "导入文件" })}</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                void f?.text().then(setPendingJson);
              }}
            />
          </div>
          {pendingJson !== null && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold">
                {tx({
                  vi: "Thay thế toàn bộ tiến độ hiện tại bằng tệp này?",
                  en: "Replace current browser progress with this file?",
                  zh: "确认用此备份文件替换当前进度？",
                })}
              </span>
              <button
                type="button"
                onClick={() => {
                  const ok = importPracticeBackup(pendingJson);
                  setPendingJson(null);
                  onNotify(
                    ok,
                    ok
                      ? tx({
                          vi: "Đã khôi phục tiến độ luyện tập từ tệp JSON ✓",
                          en: "Restored practice progress from JSON ✓",
                          zh: "已从 JSON 文件恢复练习进度 ✓",
                        })
                      : tx({
                          vi: "Tệp JSON không hợp lệ, chưa thay đổi dữ liệu.",
                          en: "Invalid backup file; nothing was changed.",
                          zh: "备份文件格式无效，未作修改。",
                        }),
                  );
                  onUpdated();
                }}
                className="px-3 py-1.5 rounded-lg bg-[#146EBE] text-white font-bold cursor-pointer"
              >
                {tx({ vi: "Xác nhận", en: "Replace", zh: "确认替换" })}
              </button>
              <button
                type="button"
                onClick={() => setPendingJson(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 font-bold cursor-pointer"
              >
                {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
