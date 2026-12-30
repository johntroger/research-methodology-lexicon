"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calculator,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FlaskConical,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  Sun,
  Timer,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  DIFFICULTY_LABELS,
  METHODOLOGY_FLASHCARDS,
  MISTAKE_GAP_DAYS,
  PARADIGM_LABELS,
  PRACTICE_ARENA_FAQ,
  PRACTICE_EVIDENCE,
  PRACTICE_MCQ_BANK,
  RESEARCH_PROBLEM_TEMPLATES,
  REVIEWER2_FLAW_CASES,
  buildTodaySession,
  claimDailyQuest,
  dueMistakes,
  getAttempts,
  getDailyQuestRecord,
  getMistakeVault,
  getPracticeHistory,
  getSrsMap,
  isSrsDue,
  openMistakes,
  pickAcademyTri,
  pickInterleaved,
  randomSeed,
  resolveMistakeToQuestion,
  rngFromSeed,
  toArenaMcq,
  toArenaProblem,
  todayDayKey,
  weakParadigms,
  type AcademyParadigm,
  type ArenaQuestion,
  type QuizDifficulty,
} from "@/lib/academy";
import ArenaSessionRunner from "./practice/ArenaSessionRunner";
import ArenaFsrsCardsPanel from "./practice/ArenaFsrsCardsPanel";
import {
  ArenaAnalyticsPanel,
  ArenaExamPanel,
} from "./practice/ArenaExamAndAnalytics";

type ArenaTab =
  | "overview"
  | "today"
  | "quiz"
  | "problems"
  | "cards"
  | "mistakes"
  | "exam"
  | "analytics";

interface AcademyPracticeViewProps {
  solvedMcqIds: string[];
  solvedFlawIds: string[];
  masteredCardIds: string[];
  onRecordMcqCorrect: (id: string) => void;
  onRecordFlawCorrect: (id: string) => void;
  onToggleMasteredCard: (id: string) => void;
}

const DAY_MS = 86_400_000;

export default function AcademyPracticeView({
  solvedMcqIds,
  solvedFlawIds,
  masteredCardIds,
  onRecordMcqCorrect,
  onRecordFlawCorrect,
  onToggleMasteredCard,
}: AcademyPracticeViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [tab, setTab] = useState<ArenaTab>("overview");
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(
    null,
  );

  // Active session runner state (shared across Today, Quiz, Problems, Mistakes)
  const [activeRun, setActiveRun] = useState<{
    key: number;
    questions: ArenaQuestion[];
    paradigm: "all" | AcademyParadigm;
    blitz?: boolean;
    again: { label: string; run: () => void } | null;
  } | null>(null);

  // Quiz filters
  const [quizParadigm, setQuizParadigm] = useState<"all" | AcademyParadigm>(
    "all",
  );
  const [quizDifficulty, setQuizDifficulty] = useState<"all" | QuizDifficulty>(
    "all",
  );

  // Problems vs Reviewer-2 Flaw Spotter sub-mode
  const [probSubMode, setProbSubMode] = useState<"calc" | "flaw">("calc");
  const [flawAnswers, setFlawAnswers] = useState<Record<string, number>>({});

  const refresh = useCallback(() => setVersion((v) => v + 1), []);
  const notify = useCallback((ok: boolean, msg: string) => {
    setNotice({ ok, msg });
  }, []);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(t);
  }, [notice]);

  // Live Arena KPI stats (VNEconomics dark navy header)
  const stats = useMemo(() => {
    const attempts = getAttempts();
    const srsMap = getSrsMap();
    const dueCards = METHODOLOGY_FLASHCARDS.filter((c) =>
      isSrsDue(srsMap[c.id]),
    ).length;
    const dueM = dueMistakes();
    const openM = openMistakes();
    const allM = getMistakeVault();
    const history = getPracticeHistory();
    const didToday = history.some(
      (h) => todayDayKey(Date.parse(h.completedAt) || 0) === todayDayKey(),
    );
    const quests = getDailyQuestRecord();
    return {
      answers: attempts.length,
      rate: attempts.length
        ? Math.round(
            (attempts.filter((a) => a.ok).length / attempts.length) * 100,
          )
        : null,
      dueCards,
      dueMistakes: dueM.length,
      openMistakes: openM,
      clearedMistakes: allM.length - openM.length,
      didToday,
      weak: weakParadigms(attempts).slice(0, 2),
      quests,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  // Launchers
  const startTodaySession = () => {
    const qs = buildTodaySession(lang, randomSeed());
    setTab("today");
    setActiveRun({
      key: Date.now(),
      questions: qs,
      paradigm: "all",
      again: {
        label: tx({ vi: "Làm phiên 10 câu nữa", en: "Another 10-Q session", zh: "再来一组十题" }),
        run: startTodaySession,
      },
    });
  };

  const startQuizRun = (blitz = false) => {
    const rand = rngFromSeed(randomSeed());
    const pool = PRACTICE_MCQ_BANK.filter(
      (q) =>
        (quizParadigm === "all" || q.paradigm === quizParadigm) &&
        (quizDifficulty === "all" || q.difficulty === quizDifficulty),
    );
    if (pool.length === 0) {
      notify(
        false,
        tx({
          vi: "Không có câu hỏi nào khớp bộ lọc hiện tại.",
          en: "No questions match this filter.",
          zh: "当前筛选条件下暂无匹配题目。",
        }),
      );
      return;
    }
    const lastSeen = new Map<string, number>();
    for (const a of getAttempts()) {
      lastSeen.set(a.qId, Math.max(lastSeen.get(a.qId) ?? 0, a.at));
    }
    const picked = pickInterleaved(
      pool,
      lastSeen,
      blitz ? pool.length : Math.min(10, pool.length),
      rand,
    ).map((m) => toArenaMcq(m, lang, rand));

    setActiveRun({
      key: Date.now(),
      questions: picked,
      paradigm: quizParadigm,
      blitz,
      again: {
        label: blitz
          ? tx({ vi: "Chạy Blitz 60s nữa", en: "Another 60s Blitz", zh: "再来 60 秒速答" })
          : tx({ vi: "Làm lượt câu mới", en: "New set", zh: "再来一组" }),
        run: () => startQuizRun(blitz),
      },
    });
  };

  const startProblemRun = (templateId?: string) => {
    const seed = randomSeed();
    const list = templateId
      ? [toArenaProblem(templateId, seed, lang)].filter(
          (x): x is ArenaQuestion => Boolean(x),
        )
      : RESEARCH_PROBLEM_TEMPLATES.map((t, i) =>
          toArenaProblem(t.id, seed + i * 17, lang),
        ).filter((x): x is ArenaQuestion => Boolean(x));

    setActiveRun({
      key: Date.now(),
      questions: list,
      paradigm: "all",
      again: {
        label: tx({
          vi: "Sinh bộ số mới làm lại",
          en: "Generate fresh numbers",
          zh: "换新数字重做",
        }),
        run: () => startProblemRun(templateId),
      },
    });
  };

  const startMistakeRun = () => {
    const seed = randomSeed();
    const list = dueMistakes()
      .slice(0, 10)
      .map((m, i) => resolveMistakeToQuestion(m, lang, seed + i))
      .filter((x): x is ArenaQuestion => Boolean(x));
    if (list.length === 0) return;
    setActiveRun({
      key: Date.now(),
      questions: list,
      paradigm: "all",
      again:
        dueMistakes().length > 0
          ? {
              label: tx({ vi: "Làm tiếp câu sai còn lại", en: "Continue remaining mistakes", zh: "继续重做剩余错题" }),
              run: startMistakeRun,
            }
          : null,
    });
  };

  const handlePickFlaw = (
    caseId: string,
    optIdx: number,
    correctIdx: number,
  ) => {
    if (caseId in flawAnswers) return;
    setFlawAnswers((prev) => ({ ...prev, [caseId]: optIdx }));
    if (optIdx === correctIdx) {
      onRecordFlawCorrect(caseId);
    }
  };

  const tabs: {
    id: ArenaTab;
    label: string;
    badge?: number;
  }[] = [
    { id: "overview", label: tx({ vi: "Tổng quan", en: "Overview", zh: "概览" }) },
    { id: "today", label: tx({ vi: "Phiên hôm nay", en: "Today", zh: "今日十题" }) },
    { id: "quiz", label: tx({ vi: "Trắc nghiệm", en: "Quiz", zh: "诊断测验" }) },
    {
      id: "problems",
      label: tx({
        vi: "Tính toán & Bắt lỗi R2",
        en: "Problems & R2 Flaws",
        zh: "计算题与审稿挑错",
      }),
    },
    {
      id: "cards",
      label: tx({ vi: "Thẻ ghi nhớ FSRS", en: "FSRS Cards", zh: "FSRS 记忆卡" }),
      badge: stats.dueCards,
    },
    {
      id: "mistakes",
      label: tx({ vi: "Câu sai", en: "Mistakes", zh: "错题本" }),
      badge: stats.dueMistakes,
    },
    { id: "exam", label: tx({ vi: "Thi thử", en: "Mock Exam", zh: "模拟考试" }) },
    { id: "analytics", label: tx({ vi: "Phân tích", en: "Analytics", zh: "数据分析" }) },
  ];

  // Daily Quests widget
  const questItems = [
    {
      id: "q_session",
      title: tx({
        vi: "Hoàn thành 1 phiên luyện tập hôm nay",
        en: "Complete 1 practice session today",
        zh: "完成 1 组今日练习",
      }),
      cur: Math.min(1, stats.quests.todaySessions),
      target: 1,
      exp: 30,
    },
    {
      id: "q_srs",
      title: tx({
        vi: "Ôn 5 thẻ thuật ngữ theo lịch FSRS-6",
        en: "Review 5 FSRS-6 methodology cards",
        zh: "按 FSRS-6 复习 5 张术语卡片",
      }),
      cur: Math.min(5, stats.quests.srsReviews),
      target: 5,
      exp: 25,
    },
    {
      id: "q_mistake",
      title: tx({
        vi: "Chinh phục lại 1 câu sai đến hạn",
        en: "Retry 1 due mistake in the Vault",
        zh: "重做并答对 1 道到期错题",
      }),
      cur: Math.min(1, stats.quests.mistakesRetried),
      target: 1,
      exp: 35,
    },
  ];

  const renderQuests = () => (
    <ul className="space-y-2.5">
      {questItems.map((q) => {
        const done = q.cur >= q.target;
        const claimed = stats.quests.claimedIds.includes(q.id);
        return (
          <li
            key={q.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 text-xs"
          >
            <div className="space-y-0.5 min-w-0">
              <p className="font-bold text-slate-800 dark:text-slate-100 truncate">
                {q.title}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {q.cur}/{q.target} · +{q.exp} EXP
              </p>
            </div>
            {claimed ? (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold shrink-0">
                {tx({ vi: "Đã nhận ✓", en: "Claimed ✓", zh: "已领取 ✓" })}
              </span>
            ) : done ? (
              <button
                type="button"
                onClick={() => {
                  claimDailyQuest(q.id);
                  notify(
                    true,
                    tx({
                      vi: `Đã nhận +${q.exp} EXP nhiệm vụ hôm nay!`,
                      en: `Claimed +${q.exp} EXP daily quest bonus!`,
                      zh: `已领取 +${q.exp} EXP 每日任务奖励！`,
                    }),
                  );
                  refresh();
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0B1F3F] font-extrabold shrink-0 cursor-pointer"
              >
                {tx({ vi: "Nhận thưởng", en: "Claim", zh: "领取" })}
              </button>
            ) : (
              <span className="text-[11px] font-mono text-slate-400 shrink-0">
                {Math.round((q.cur / q.target) * 100)}%
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );

  // Smart Next Recommendation (VNEconomics Overview pattern)
  const nextRecommendation = !stats.didToday
    ? {
        tab: "today" as ArenaTab,
        title: tx({
          vi: "Bắt đầu bằng Mười câu cho hôm nay",
          en: "Start with Today's Ten Questions",
          zh: "从今日十题开始高效训练",
        }),
        body: tx({
          vi: "Hệ thống tự động trộn câu sai đến hạn, 2 bài tính toán sinh số mới (AVE, CR, VIF, DID, Cohen's d...) và các câu trắc nghiệm Q1 chưa gặp. Khoảng 10 phút.",
          en: "Auto-curated mix of due mistakes, 2 freshly seeded calculation problems, and interleaved unseen Q1 MCQs. Takes ~10 minutes.",
          zh: "系统自动组合到期错题、2 道新数字计算题及交错编排的 Q1 未做选择题，耗时约 10 分钟。",
        }),
        cta: tx({ vi: "Làm phiên hôm nay", en: "Start today's session", zh: "开始今日十题" }),
        onRun: startTodaySession,
      }
    : stats.dueCards > 0
      ? {
          tab: "cards" as ArenaTab,
          title: tx({
            vi: `${stats.dueCards} thẻ FSRS-6 đến hạn ôn`,
            en: `${stats.dueCards} FSRS-6 cards due for review`,
            zh: `${stats.dueCards} 张 FSRS-6 卡片已到期`,
          }),
          body: tx({
            vi: "Ôn đúng thời điểm xác suất nhớ sắp giảm xuống 90% giúp ghi nhớ dài hạn hiệu quả nhất.",
            en: "Reviewing right before recall drops below 90% maximizes long-term retention.",
            zh: "在记忆概率降至 90% 前复习，长期保持效果远胜临时抱佛脚。",
          }),
          cta: tx({ vi: "Ôn thẻ ngay", en: "Review cards", zh: "立即复习卡片" }),
          onRun: () => setTab("cards"),
        }
      : stats.dueMistakes > 0
        ? {
            tab: "mistakes" as ArenaTab,
            title: tx({
              vi: `${stats.dueMistakes} câu sai chờ làm lại`,
              en: `${stats.dueMistakes} due mistakes to clear`,
              zh: `${stats.dueMistakes} 道错题等待重做`,
            }),
            body: tx({
              vi: `Làm đúng 2 lần cách nhau tối thiểu ${MISTAKE_GAP_DAYS} ngày để gỡ vĩnh viễn khỏi Kho câu sai.`,
              en: `Answer correctly twice at least ${MISTAKE_GAP_DAYS} days apart to clear permanently.`,
              zh: `间隔至少 ${MISTAKE_GAP_DAYS} 天答对两次即可彻底清除。`,
            }),
            cta: tx({ vi: "Chinh phục lại câu sai", en: "Redo mistakes", zh: "重做错题" }),
            onRun: () => setTab("mistakes"),
          }
        : {
            tab: "exam" as ArenaTab,
            title: tx({
              vi: "Xong việc hôm nay — thử một đề Thi thử tính giờ",
              en: "Daily goals complete — try a Timed Mock Exam",
              zh: "今日任务已达标 — 挑战一场限时模拟考",
            }),
            body: tx({
              vi: "Đề 10–20 câu trộn trắc nghiệm và bài tính toán, không báo đúng sai khi đang làm, nộp bài nhận phiếu điểm thang 10.",
              en: "10–20 mixed MCQs and calculation problems, graded out of 10 with full solutions upon submission.",
              zh: "10–20 道混合选择题与计算题，作答期间不提示对错，交卷后生成十分制成绩单。",
            }),
            cta: tx({ vi: "Vào phòng Thi thử", en: "Take a Mock Exam", zh: "进入模拟考场" }),
            onRun: () => setTab("exam"),
          };

  const sevenModes: {
    id: ArenaTab;
    Icon: React.ComponentType<{ className?: string }>;
    title: string;
    desc: string;
  }[] = [
    {
      id: "today",
      Icon: Sun,
      title: tx({ vi: "Phiên luyện tập hôm nay", en: "Today's 10-Q Session", zh: "今日十题综合训练" }),
      desc: tx({
        vi: "10 câu tự chọn: câu sai đến hạn, bài tính toán sinh số mới và câu trắc nghiệm xen kẽ 6 trường phái.",
        en: "10 curated items mixing due mistakes, seeded calculation problems, and interleaved Q1 MCQs.",
        zh: "智能挑选 10 题：到期错题、新数字计算题与六大流派交错选择题。",
      }),
    },
    {
      id: "quiz",
      Icon: ClipboardList,
      title: tx({ vi: "Trắc nghiệm có khai mức tự tin", en: "Confidence-Rated Quiz & 60s Blitz", zh: "自信度评估测验与 60 秒速答" }),
      desc: tx({
        vi: `20 câu chuẩn Q1 (đã giải đúng ${solvedMcqIds.length}/20), khai mức tự tin Q/W/E kèm chế độ tốc độ 60 giây.`,
        en: `20 Q1 diagnostic MCQs (${solvedMcqIds.length}/20 mastered) with Q/W/E confidence rating & 60s Blitz sprint.`,
        zh: `20 道 Q1 诊断题（已攻克 ${solvedMcqIds.length}/20），支持 Q/W/E 自信标注及 60 秒极速挑战。`,
      }),
    },
    {
      id: "problems",
      Icon: Calculator,
      title: tx({ vi: "8 Dạng Bài tính & 8 Case Bắt lỗi R2", en: "8 Calculation Problems & 8 R2 Flaws", zh: "8 类统计计算题与 8 个审稿挑错" }),
      desc: tx({
        vi: `AVE, CR, VIF, DID, Cohen's d, Cochran, Tương tác 16× (số mới mỗi lần) + ${solvedFlawIds.length}/8 hồ sơ bắt lỗi Reviewer 2.`,
        en: `Seeded AVE, CR, VIF, DID, Cohen's d, Cochran & 16x interaction drills + ${solvedFlawIds.length}/8 Reviewer-2 flaw cases.`,
        zh: `每次换新数字的 AVE、CR、VIF、DID、Cohen's d 等计算题，外加 ${solvedFlawIds.length}/8 个审稿人挑错案例。`,
      }),
    },
    {
      id: "cards",
      Icon: Layers,
      title: tx({ vi: "Thẻ ghi nhớ xếp lịch FSRS-6", en: "FSRS-6 Spaced Flashcards", zh: "FSRS-6 智能排期记忆卡" }),
      desc: tx({
        vi: `16 khái niệm & ngưỡng chuẩn Q1 (${masteredCardIds.length}/16 đã thuộc), hỗ trợ Lật thẻ & Gõ thuật ngữ che đáp án.`,
        en: `16 core Q1 benchmarks (${masteredCardIds.length}/16 mastered) with Flip and Masked Typed-Recall modes.`,
        zh: `16 张核心 Q1 阈值卡（已掌握 ${masteredCardIds.length}/16），支持翻卡与遮词输入双模式。`,
      }),
    },
    {
      id: "mistakes",
      Icon: RotateCcw,
      title: tx({ vi: "Kho câu sai giãn cách 3 ngày", en: "3-Day Spaced Mistake Vault", zh: "3 天间隔错题巩固库" }),
      desc: tx({
        vi: "Mọi câu sai tự động lưu vào kho và yêu cầu làm đúng lại 2 lần cách nhau 3 ngày mới được gỡ.",
        en: "Wrong answers from every mode enter the vault and require 2 correct retries 3 days apart.",
        zh: "所有错题自动入库，需间隔至少 3 天答对两次方可彻底移除。",
      }),
    },
    {
      id: "exam",
      Icon: Timer,
      title: tx({ vi: "Thi thử tính giờ & Phiếu điểm 10", en: "Timed Mock Exam (Out of 10)", zh: "限时模拟考试与十分制成绩单" }),
      desc: tx({
        vi: "Đề 10/15/20 câu tự lưu trạng thái khi tải lại trang, có cờ đánh dấu câu xem lại và lời giải chi tiết.",
        en: "10/15/20-question timed papers persisted across reloads with review flags and full score breakdown.",
        zh: "10/15/20 题限时模考，支持刷新续考、待查标记与分流派成绩单。",
      }),
    },
    {
      id: "analytics",
      Icon: BarChart3,
      title: tx({ vi: "Phân tích Wilson 95% CI & Brier Score", en: "Wilson 95% CI & Brier Analytics", zh: "Wilson 置信区间与 Brier 校准分析" }),
      desc: tx({
        vi: "Đo tỷ lệ đúng theo 6 trường phái kèm khoảng tin cậy 95%, hiệu chỉnh tự tin, dự báo FSRS 14 ngày & sao lưu JSON.",
        en: "6-paradigm accuracy with Wilson 95% CIs, confidence calibration, 14-day FSRS forecast & JSON backup.",
        zh: "六大流派正确率及 95% 置信区间、自信度校准、14 天 FSRS 预测与 JSON 备份迁移。",
      }),
    },
  ];

  return (
    <div className="space-y-5">
      {/* 1. VNECONOMICS DARK NAVY ARENA HERO BANNER + 4 KPI FIGURES */}
      <header className="rounded-2xl bg-[#0B1F3F] text-white p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {tx({
                vi: "VNEconomics Practice Arena • Luyện tập Khoa học chuẩn FSRS-6",
                en: "VNEconomics Practice Arena • Evidence-Based FSRS-6 Training",
                zh: "VNEconomics 科研实训场 • 基于 FSRS-6 与认知科学",
              })}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
            {tx({
              vi: "Đấu trường Luyện tập Phương pháp Nghiên cứu Khoa học",
              en: "Scientific Research Methodology Practice Arena",
              zh: "科学研究方法综合演练场",
            })}
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed">
            {tx({
              vi: "Trắc nghiệm có hiệu chỉnh tự tin (Brier Score), 8 dạng bài tính thống kê sinh số mới, 8 hồ sơ bắt lỗi Reviewer 2, thẻ ghi nhớ FSRS-6, kho câu sai giãn cách 3 ngày và phòng thi thử tính giờ.",
              en: "Confidence-calibrated Q1 MCQs, 8 seeded calculation problem generators, 8 Reviewer-2 flaw cases, FSRS-6 flashcards, a 3-day spaced mistake vault, and timed mock exams.",
              zh: "集自信校准选择题、8 类随机新数字统计计算题、8 个审稿挑错案例、FSRS-6 智能闪卡、3 天间隔错题库与限时模拟考于一体。",
            })}
          </p>
        </div>

        <dl className="rounded-xl bg-white/10 p-4 grid grid-cols-2 gap-x-8 gap-y-3 lg:w-80">
          {[
            [tx({ vi: "Câu đã làm", en: "Answered", zh: "已作答" }), stats.answers],
            [
              tx({ vi: "Tỷ lệ đúng", en: "Accuracy", zh: "正确率" }),
              stats.rate === null ? "—" : `${stats.rate}%`,
            ],
            [
              tx({ vi: "Thẻ đến hạn", en: "Cards due", zh: "到期卡片" }),
              stats.dueCards,
            ],
            [
              tx({ vi: "Câu sai đến hạn", en: "Mistakes due", zh: "到期错题" }),
              stats.dueMistakes,
            ],
          ].map(([label, val]) => (
            <div key={String(label)} className="flex flex-col-reverse">
              <dt className="text-[11px] text-sky-100/85">{label}</dt>
              <dd className="text-2xl font-bold tabular-nums">{val}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 2. VNECONOMICS UNDERLINE SUB-NAV TABS WITH AMBER BADGES */}
      <nav
        aria-label={tx({ vi: "Các chế độ luyện tập", en: "Practice modes", zh: "练习模块" })}
        className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setActiveRun(null);
              }}
              className={`shrink-0 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 -mb-px inline-flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? "border-[#146EBE] text-[#146EBE] dark:text-sky-300"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-[#146EBE]"
              }`}
            >
              <span>{t.label}</span>
              {Boolean(t.badge) && (
                <span className="rounded-full bg-amber-400 text-[#0B1F3F] text-[10px] font-bold px-1.5 min-w-[18px] text-center tabular-nums">
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Toast Notification */}
      {notice && (
        <div
          className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-white flex items-center justify-between gap-3 ${
            notice.ok ? "bg-emerald-700" : "bg-amber-700"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {notice.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.msg}</span>
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ACTIVE SESSION RUNNER OVERRIDE (when running Today / Quiz / Problems / Mistakes) */}
      {activeRun ? (
        <ArenaSessionRunner
          key={activeRun.key}
          questions={activeRun.questions}
          paradigm={activeRun.paradigm}
          blitz={activeRun.blitz}
          again={activeRun.again}
          onExit={() => setActiveRun(null)}
          onRecordMcqCorrect={onRecordMcqCorrect}
          onOpenMistakes={() => setTab("mistakes")}
          onUpdated={refresh}
        />
      ) : (
        <>
          {/* TAB 1: OVERVIEW (Smart Next Action, Daily Quests, 7 Modes, Science Evidence, FAQ) */}
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 items-stretch">
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-center gap-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {nextRecommendation.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {nextRecommendation.body}
                  </p>
                  <button
                    type="button"
                    onClick={nextRecommendation.onRun}
                    className="self-start px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition"
                  >
                    <Play className="w-4 h-4" />
                    <span>{nextRecommendation.cta}</span>
                  </button>
                </section>

                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5">
                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                    {tx({ vi: "Nhiệm vụ hôm nay", en: "Today's Quests", zh: "今日任务" })}
                  </h3>
                  {renderQuests()}
                </section>
              </div>

              <section className="space-y-3.5">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({ vi: "Bảy cách luyện tập khoa học", en: "Seven Ways to Practice", zh: "七大科学训练模式" })}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {sevenModes.map((m) => (
                    <li
                      key={m.id}
                      className="sm:last:col-span-2 xl:last:col-span-3"
                    >
                      <button
                        type="button"
                        onClick={() => setTab(m.id)}
                        className="w-full h-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex gap-4 hover:border-[#146EBE] transition cursor-pointer group"
                      >
                        <m.Icon className="w-6 h-6 shrink-0 mt-0.5 text-[#146EBE] dark:text-sky-300" />
                        <span className="space-y-1">
                          <span className="block font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-[#146EBE] dark:group-hover:text-sky-300">
                            {m.title}
                          </span>
                          <span className="block text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {m.desc}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Evidence-based Cognitive Science Section (VNEconomics signature) */}
              <section className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Vì sao luyện tập theo cách này? (Cơ sở Khoa học Nhận thức)",
                    en: "Why Practice This Way? (Cognitive Science Evidence)",
                    zh: "为什么采用这种训练设计？（认知科学实证依据）",
                  })}
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-6">
                  {PRACTICE_EVIDENCE.map((ev) => (
                    <div
                      key={ev.url}
                      className="space-y-2 border-t-2 border-[#146EBE] pt-3"
                    >
                      <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {pickAcademyTri(lang, ev.title)}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickAcademyTri(lang, ev.body)}
                      </p>
                      <a
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#146EBE] dark:text-sky-300 hover:underline"
                      >
                        <span>{ev.source}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </section>

              {/* Collapsible FAQ */}
              <section className="space-y-3 max-w-3xl">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({ vi: "Câu hỏi thường gặp", en: "Frequently Asked Questions", zh: "常见问题" })}
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                  {PRACTICE_ARENA_FAQ.map((faq) => (
                    <details key={faq.q.en} className="group py-3">
                      <summary className="cursor-pointer text-sm font-semibold text-slate-900 dark:text-white flex items-center justify-between gap-3 list-none">
                        <span>{pickAcademyTri(lang, faq.q)}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90 text-slate-400" />
                      </summary>
                      <p className="pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickAcademyTri(lang, faq.a)}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: TODAY'S 10-Q ADAPTIVE SESSION */}
          {tab === "today" && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 items-start">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Mười câu chọn lọc cho hôm nay",
                    en: "Ten Adaptive Questions for Today",
                    zh: "今日智能十题训练",
                  })}
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {Math.min(3, stats.dueMistakes) > 0 && (
                    <li className="flex items-baseline gap-3">
                      <span className="text-2xl font-bold tabular-nums w-7 text-right text-[#146EBE]">
                        {Math.min(3, stats.dueMistakes)}
                      </span>
                      <span>
                        {tx({
                          vi: "câu sai đến hạn làm lại từ Kho câu sai",
                          en: "due mistakes from your Spaced Mistake Vault",
                          zh: "道错题库中的到期重做题",
                        })}
                      </span>
                    </li>
                  )}
                  <li className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold tabular-nums w-7 text-right text-[#146EBE]">
                      2
                    </span>
                    <span>
                      {tx({
                        vi: "bài tính toán nghiên cứu (AVE, CR, VIF, DID, Cohen's d...) với bộ số mới",
                        en: "calculation problems (AVE, CR, VIF, DID, Cohen's d) with fresh numbers",
                        zh: "道统计计算题（AVE、CR、VIF、DID、Cohen's d 等，全新随机数字）",
                      })}
                    </span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold tabular-nums w-7 text-right text-[#146EBE]">
                      {8 - Math.min(3, stats.dueMistakes)}
                    </span>
                    <span>
                      {stats.weak.length > 0
                        ? `${tx({ vi: "câu trắc nghiệm Q1, ưu tiên trường phái cần củng cố:", en: "Q1 MCQs favoring weaker paradigms:", zh: "道 Q1 选择题，侧重薄弱流派：" })} ${stats.weak
                            .map((w) => pickAcademyTri(lang, PARADIGM_LABELS[w]))
                            .join(", ")}`
                        : tx({
                            vi: "câu trắc nghiệm Q1 chưa gặp, xen kẽ đều 6 trường phái phương pháp",
                            en: "unseen Q1 MCQs interleaved across all 6 methodology paradigms",
                            zh: "道未做过的 Q1 选择题，均匀交错覆盖 6 大方法流派",
                          })}
                    </span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={startTodaySession}
                  className="px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: "Bắt đầu phiên 10 câu (khoảng 10 phút)",
                      en: "Start 10-Question Session (~10 min)",
                      zh: "开始今日十题（约 10 分钟）",
                    })}
                  </span>
                </button>

                <p className="hidden lg:block text-xs text-slate-500">
                  {tx({
                    vi: "Phím tắt máy tính: 1–4 chọn đáp án · Q, W, E chọn mức tự tin để nộp · Enter sang câu tiếp.",
                    en: "Keyboard shortcuts: 1–4 pick option · Q, W, E submit with confidence · Enter for next.",
                    zh: "快捷键：1–4 选择选项 · Q/W/E 标注自信并提交 · Enter 下一题。",
                  })}
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3.5">
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {tx({ vi: "Nhiệm vụ hôm nay", en: "Today's Quests", zh: "今日任务" })}
                </h3>
                {renderQuests()}
              </section>
            </div>
          )}

          {/* TAB 3: CONFIDENCE-RATED QUIZ & 60S BLITZ SPRINT */}
          {tab === "quiz" && (
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 max-w-3xl">
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Luyện Trắc nghiệm Chẩn đoán Chuẩn Q1 & Chế độ Tốc độ 60 giây",
                    en: "Q1 Diagnostic MCQ Practice & 60-Second Blitz Sprint",
                    zh: "Q1 诊断选择题库与 60 秒极速挑战",
                  })}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {tx({
                    vi: "Chọn trường phái và độ khó để luyện từng câu có khai mức tự tin, hoặc thử phản xạ nhanh 60 giây.",
                    en: "Filter by paradigm and difficulty for confidence-rated practice, or run a 60-second Blitz sprint.",
                    zh: "按流派与难度筛选进行自信校准练习，或开启 60 秒极速反应冲刺。",
                  })}
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {tx({ vi: "Trường phái phương pháp", en: "Methodological Paradigm", zh: "方法流派" })}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQuizParadigm("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      quizParadigm === "all"
                        ? "bg-[#146EBE] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tx({ vi: "Tất cả (20 câu)", en: "All (20 Qs)", zh: "全部 (20 题)" })}
                  </button>
                  {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map(
                    (p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setQuizParadigm(p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                          quizParadigm === p
                            ? "bg-[#146EBE] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {pickAcademyTri(lang, PARADIGM_LABELS[p])}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {tx({ vi: "Cấp độ khó", en: "Difficulty", zh: "难度等级" })}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQuizDifficulty("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      quizDifficulty === "all"
                        ? "bg-[#146EBE] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tx({ vi: "Mọi độ khó", en: "All levels", zh: "全部难度" })}
                  </button>
                  {(Object.keys(DIFFICULTY_LABELS) as QuizDifficulty[]).map(
                    (d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setQuizDifficulty(d)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                          quizDifficulty === d
                            ? "bg-[#146EBE] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {pickAcademyTri(lang, DIFFICULTY_LABELS[d])}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => startQuizRun(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: "Bắt đầu Luyện tập (Có tự tin)",
                      en: "Start Confidence-Rated Quiz",
                      zh: "开始自信度测验",
                    })}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => startQuizRun(true)}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1F3F] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: "Tốc độ 60 giây (Blitz Sprint)",
                      en: "60-Second Blitz Sprint",
                      zh: "60 秒极速冲刺",
                    })}
                  </span>
                </button>
              </div>
            </section>
          )}

          {/* TAB 4: 8 SEEDED CALCULATION PROBLEMS + 8 REVIEWER-2 FLAW CASES */}
          {tab === "problems" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProbSubMode("calc")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ${
                    probSubMode === "calc"
                      ? "bg-[#146EBE] text-white border-[#146EBE]"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: `Bài tập Tính toán Sinh số mới (${RESEARCH_PROBLEM_TEMPLATES.length} dạng)`,
                      en: `Seeded Calculation Problems (${RESEARCH_PROBLEM_TEMPLATES.length} types)`,
                      zh: `随机新数字统计计算题 (${RESEARCH_PROBLEM_TEMPLATES.length} 类)`,
                    })}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setProbSubMode("flaw")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ${
                    probSubMode === "flaw"
                      ? "bg-amber-600 text-white border-amber-600"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: `Bắt lỗi Bản thảo — Reviewer 2 (${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length})`,
                      en: `Spot-the-Flaw — Reviewer 2 (${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length})`,
                      zh: `审稿人挑错实训 (${solvedFlawIds.length}/${REVIEWER2_FLAW_CASES.length})`,
                    })}
                  </span>
                </button>
              </div>

              {probSubMode === "calc" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {tx({
                        vi: "Mỗi lần mở bài hệ thống tự sinh bộ số liệu mới để bạn luyện bấm máy tính thực tế (chấp nhận sai số ±1%).",
                        en: "Fresh randomized numbers are generated every run (±1% tolerance accepted) with optional formula hints and step-by-step solutions.",
                        zh: "每次作答都会生成全新随机数值（允许 ±1% 误差），附公式提示与分步推导。",
                      })}
                    </p>
                    <button
                      type="button"
                      onClick={() => startProblemRun()}
                      className="px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {tx({
                          vi: "Luyện cả 8 dạng liên tiếp",
                          en: "Run all 8 problem types",
                          zh: "连续练习全部 8 类",
                        })}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {RESEARCH_PROBLEM_TEMPLATES.map((tpl, idx) => (
                      <div
                        key={tpl.id}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-[#146EBE] transition"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-[#146EBE] dark:text-sky-300 font-mono text-[11px] font-bold">
                              #0{idx + 1} · {pickAcademyTri(lang, DIFFICULTY_LABELS[tpl.difficulty])}
                            </span>
                            <GlossaryLink slug={tpl.dictionarySlug} compact />
                          </div>
                          <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                            {pickAcademyTri(lang, tpl.title)}
                          </h4>
                          <p className="text-xs text-slate-500">
                            {pickAcademyTri(lang, PARADIGM_LABELS[tpl.paradigm])}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => startProblemRun(tpl.id)}
                          className="self-start px-3.5 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Calculator className="w-3.5 h-3.5" />
                          <span>
                            {tx({
                              vi: "Sinh đề mới & Tính ngay",
                              en: "Generate & Solve",
                              zh: "生成新题作答",
                            })}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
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
                                cls =
                                  "border-slate-200/60 dark:border-slate-800/60 opacity-60";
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
                                    vi: "Kiểm định trực tiếp tại Phòng Lab →",
                                    en: "Verify in Interactive Lab →",
                                    zh: "前往交互实验室实操验证 →",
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
            </div>
          )}

          {/* TAB 5: FSRS-6 FLASHCARDS */}
          {tab === "cards" && (
            <ArenaFsrsCardsPanel
              masteredCardIds={masteredCardIds}
              onToggleMasteredCard={onToggleMasteredCard}
              onUpdated={refresh}
            />
          )}

          {/* TAB 6: SPACED 3-DAY MISTAKE VAULT */}
          {tab === "mistakes" && (
            <div className="space-y-5">
              {stats.openMistakes.length === 0 ? (
                <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                    {tx({ vi: "Kho câu sai đang trống", en: "Mistake Vault is empty", zh: "错题库暂无记录" })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {stats.clearedMistakes > 0
                      ? tx({
                          vi: `Xuất sắc! Bạn đã chinh phục và gỡ hết ${stats.clearedMistakes} câu từng sai.`,
                          en: `Great work! You have cleared all ${stats.clearedMistakes} past mistakes.`,
                          zh: `太棒了！你已彻底攻克全部 ${stats.clearedMistakes} 道历史错题。`,
                        })
                      : tx({
                          vi: "Mọi câu trả lời sai trong Phiên hôm nay, Trắc nghiệm, Bài tính toán hoặc Thi thử sẽ tự động lưu tại đây và yêu cầu làm đúng 2 lần cách nhau 3 ngày.",
                          en: "Any wrong answer across Today, Quiz, Calculation Problems, or Mock Exams is captured here and requires 2 correct retries 3 days apart.",
                          zh: "各模块中答错的题目都会自动收录于此，需间隔至少 3 天答对两次方可移除。",
                        })}
                  </p>
                  <button
                    type="button"
                    onClick={startTodaySession}
                    className="px-4 py-2.5 rounded-xl bg-[#146EBE] text-white text-xs font-bold cursor-pointer"
                  >
                    {tx({ vi: "Làm Phiên hôm nay", en: "Start Today's Session", zh: "开始今日十题" })}
                  </button>
                </section>
              ) : (
                <>
                  <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center gap-x-10 gap-y-4">
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        {tx({ vi: "Đến hạn làm lại", en: "Due now", zh: "已到期" })}
                      </span>
                      <span className="text-2xl font-bold tabular-nums text-[#146EBE]">
                        {stats.dueMistakes}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        {tx({
                          vi: `Đang chờ đủ ${MISTAKE_GAP_DAYS} ngày`,
                          en: `Waiting ${MISTAKE_GAP_DAYS} days`,
                          zh: `等待满 ${MISTAKE_GAP_DAYS} 天`,
                        })}
                      </span>
                      <span className="text-2xl font-bold tabular-nums">
                        {stats.openMistakes.length - stats.dueMistakes}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        {tx({ vi: "Đã gỡ vĩnh viễn", en: "Cleared", zh: "已彻底清除" })}
                      </span>
                      <span className="text-2xl font-bold tabular-nums text-emerald-600">
                        {stats.clearedMistakes}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={stats.dueMistakes === 0}
                      onClick={startMistakeRun}
                      className="sm:ml-auto px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] disabled:opacity-40 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>
                        {tx({
                          vi: `Làm lại ${Math.min(10, stats.dueMistakes)} câu đến hạn`,
                          en: `Redo ${Math.min(10, stats.dueMistakes)} due`,
                          zh: `重做 ${Math.min(10, stats.dueMistakes)} 道到期题`,
                        })}
                      </span>
                    </button>
                  </section>

                  <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {stats.openMistakes.map((m) => {
                        const waitDays = Math.ceil(
                          (m.dueAt - Date.now()) / DAY_MS,
                        );
                        return (
                          <li key={m.id} className="px-5 py-3.5 space-y-1">
                            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                              {m.promptSnapshot}
                            </p>
                            <p className="text-[11px] text-slate-500 font-mono">
                              {pickAcademyTri(lang, PARADIGM_LABELS[m.paradigm])}{" "}
                              ·{" "}
                              {tx({
                                vi: `sai ${m.mistakeCount} lần`,
                                en: `missed ${m.mistakeCount}x`,
                                zh: `答错 ${m.mistakeCount} 次`,
                              })}{" "}
                              ·{" "}
                              {tx({
                                vi: `đúng lại ${m.stage}/2`,
                                en: `${m.stage}/2 retries`,
                                zh: `重做正确 ${m.stage}/2`,
                              })}{" "}
                              ·{" "}
                              {waitDays > 0
                                ? tx({
                                    vi: `nhắc lại sau ${waitDays} ngày`,
                                    en: `retry in ${waitDays}d`,
                                    zh: `${waitDays} 天后重做`,
                                  })
                                : tx({ vi: "đến hạn ngay", en: "due now", zh: "已到期" })}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                </>
              )}
            </div>
          )}

          {/* TAB 7: TIMED MOCK EXAM */}
          {tab === "exam" && (
            <ArenaExamPanel
              onUpdated={refresh}
              onRecordMcqCorrect={onRecordMcqCorrect}
            />
          )}

          {/* TAB 8: ANALYTICS & JSON BACKUP */}
          {tab === "analytics" && (
            <ArenaAnalyticsPanel
              version={version}
              onStartToday={startTodaySession}
              onUpdated={refresh}
              onNotify={notify}
            />
          )}
        </>
      )}
    </div>
  );
}
