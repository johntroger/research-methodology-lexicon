/**
 * VNEconomics-inspired Scientific Practice Arena Engine:
 * - FSRS-6 spaced repetition scheduler (ts-fsrs 5.4.2 MIT default parameters)
 * - Confidence calibration (Guess 30% / Fair 65% / Sure 95%), Brier score & Wilson 95% CI
 * - Interleaved topic selection & deterministic option shuffling
 * - Spaced Mistake Vault (requires 2 correct retries spaced >= 3 days apart)
 * - Typed-recall fuzzy term matcher + term masking
 * - LocalStorage persistence + cross-device JSON backup/restore
 */
import type { SupportedLanguage } from "@/lib/i18n";
import type { AcademyParadigm, TriText } from "./academy-types-roadmap.ts";
import {
  METHODOLOGY_FLASHCARDS,
  PRACTICE_MCQ_BANK,
  REVIEWER2_FLAW_CASES,
  type PracticeMcqItem,
  type QuizDifficulty,
} from "./academy-practice-data.ts";
import {
  RESEARCH_PROBLEM_TEMPLATES,
  buildResearchProblem,
  randomSeed,
  rngFromSeed,
  type BuiltResearchProblem,
} from "./practice-problems-data.ts";

const DAY_MS = 86_400_000;
export const MAX_INTERVAL_DAYS = 365;
export const MISTAKE_GAP_DAYS = 3;

const KEY_SRS = "rv_practice_srs_v1";
const KEY_MISTAKES = "rv_practice_mistakes_v1";
const KEY_ATTEMPTS = "rv_practice_attempts_v1";
const KEY_HISTORY = "rv_practice_history_v1";
const KEY_EXAMS = "rv_practice_exams_v1";
const KEY_QUESTS = "rv_practice_quests_v1";
const KEY_EXAM_RUN = "rv_practice_exam_run_v1";

/* ─────────────── Generic Helpers ─────────────── */

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ((JSON.parse(raw) as T) ?? fallback) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function todayDayKey(ts: number = Date.now()): string {
  try {
    return new Date(ts).toLocaleDateString("en-CA");
  } catch {
    return new Date(ts).toISOString().slice(0, 10);
  }
}

export function shuffled<T>(list: readonly T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ─────────────── FSRS-6 Spaced Repetition ─────────────── */

const FSRS_W = [
  0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666,
  0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658,
  0.1542,
];
const DECAY = -FSRS_W[20];
const FACTOR = Math.exp(Math.log(0.9) / DECAY) - 1;

/** 1 Forgot, 2 Hard, 3 Good, 4 Easy */
export type FsrsGrade = 1 | 2 | 3 | 4;

export interface FsrsState {
  stability: number;
  difficulty: number;
}

export interface FsrsCardRecord {
  cardId: string;
  repetition: number;
  intervalDays: number;
  stability: number;
  difficulty: number;
  lapses: number;
  firstReviewedAt: string;
  lastReviewedAt: string;
  nextReviewDate: string;
}

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

export function retrievability(days: number, stability: number): number {
  return Math.pow(1 + (FACTOR * Math.max(0, days)) / Math.max(0.001, stability), DECAY);
}

export function intervalFor(stability: number, target = 0.9): number {
  const days = (stability / FACTOR) * (Math.pow(target, 1 / DECAY) - 1);
  return clamp(Math.round(days), 1, MAX_INTERVAL_DAYS);
}

const initDifficulty = (g: number) =>
  FSRS_W[4] - Math.exp((g - 1) * FSRS_W[5]) + 1;

export function fsrsNext(
  prev: FsrsState | null,
  grade: FsrsGrade,
  elapsedDays: number,
): FsrsState {
  if (!prev) {
    return {
      stability: Math.max(FSRS_W[grade - 1], 0.1),
      difficulty: clamp(initDifficulty(grade), 1, 10),
    };
  }
  const { stability: s, difficulty: d } = prev;
  const moved = d + (-FSRS_W[6] * (grade - 3) * (10 - d)) / 9;
  const difficulty = clamp(
    FSRS_W[7] * initDifficulty(4) + (1 - FSRS_W[7]) * moved,
    1,
    10,
  );
  let stability: number;
  if (elapsedDays < 1) {
    const inc =
      Math.pow(s, -FSRS_W[19]) * Math.exp(FSRS_W[17] * (grade - 3 + FSRS_W[18]));
    stability = s * (grade >= 2 ? Math.max(inc, 1) : inc);
  } else {
    const r = retrievability(elapsedDays, s);
    if (grade === 1) {
      const forget =
        FSRS_W[11] *
        Math.pow(d, -FSRS_W[12]) *
        (Math.pow(s + 1, FSRS_W[13]) - 1) *
        Math.exp((1 - r) * FSRS_W[14]);
      stability = Math.min(forget, s);
    } else {
      const bonus = (grade === 2 ? FSRS_W[15] : 1) * (grade === 4 ? FSRS_W[16] : 1);
      stability =
        s *
        (1 +
          Math.exp(FSRS_W[8]) *
            (11 - d) *
            Math.pow(s, -FSRS_W[9]) *
            (Math.exp((1 - r) * FSRS_W[10]) - 1) *
            bonus);
    }
  }
  return { stability: clamp(stability, 0.001, 36500), difficulty };
}

export function daysBetween(fromIso: string, now: number = Date.now()): number {
  return Math.max(0, (now - (Date.parse(fromIso) || now)) / DAY_MS);
}

export function getSrsMap(): Record<string, FsrsCardRecord> {
  return readJson<Record<string, FsrsCardRecord>>(KEY_SRS, {});
}

export function isSrsDue(rec?: FsrsCardRecord, now: number = Date.now()): boolean {
  if (!rec) return false;
  return (Date.parse(rec.nextReviewDate) || 0) <= now;
}

export function recallNow(rec?: FsrsCardRecord, now: number = Date.now()): number {
  if (!rec) return 0;
  return retrievability(daysBetween(rec.lastReviewedAt, now), rec.stability);
}

export function nextCardIntervalDays(
  rec: FsrsCardRecord | undefined,
  grade: FsrsGrade,
  target = 0.9,
): number {
  const prev = rec ? { stability: rec.stability, difficulty: rec.difficulty } : null;
  const elapsed = rec ? daysBetween(rec.lastReviewedAt) : 0;
  const next = fsrsNext(prev, grade, elapsed);
  return intervalFor(next.stability, target);
}

export function submitFsrsCardReview(
  cardId: string,
  grade: FsrsGrade,
  target = 0.9,
): FsrsCardRecord {
  const map = getSrsMap();
  const prev = map[cardId];
  const now = Date.now();
  const nowIso = new Date(now).toISOString();
  const elapsed = prev ? daysBetween(prev.lastReviewedAt, now) : 0;
  const nextState = fsrsNext(
    prev ? { stability: prev.stability, difficulty: prev.difficulty } : null,
    grade,
    elapsed,
  );
  const intervalDays = grade === 1 ? 0 : intervalFor(nextState.stability, target);
  const nextReviewDate = new Date(
    now + (grade === 1 ? 10 * 60_000 : intervalDays * DAY_MS),
  ).toISOString();

  const updated: FsrsCardRecord = {
    cardId,
    repetition: grade === 1 ? 0 : (prev?.repetition ?? 0) + 1,
    intervalDays,
    stability: nextState.stability,
    difficulty: nextState.difficulty,
    lapses: (prev?.lapses ?? 0) + (grade === 1 ? 1 : 0),
    firstReviewedAt: prev?.firstReviewedAt || nowIso,
    lastReviewedAt: nowIso,
    nextReviewDate,
  };
  map[cardId] = updated;
  writeJson(KEY_SRS, map);
  bumpDailyQuest("srs_review", 1);
  return updated;
}

/* ─────────────── Confidence Calibration & Wilson 95% CI ─────────────── */

export type ConfidenceLevel = "guess" | "fair" | "sure";
export const CONFIDENCE_LEVELS: ConfidenceLevel[] = ["guess", "fair", "sure"];
export const CONFIDENCE_P: Record<ConfidenceLevel, number> = {
  guess: 0.3,
  fair: 0.65,
  sure: 0.95,
};

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, TriText> = {
  guess: { vi: "Đoán (30%)", en: "Guessing (30%)", zh: "靠猜 (30%)" },
  fair: { vi: "Hơi chắc (65%)", en: "Fairly sure (65%)", zh: "比较确定 (65%)" },
  sure: { vi: "Rất chắc (95%)", en: "Very sure (95%)", zh: "非常确定 (95%)" },
};

export interface PracticeAttempt {
  qId: string;
  paradigm: AcademyParadigm;
  kind: "mcq" | "numeric" | "flaw";
  ok: boolean;
  confidence?: ConfidenceLevel;
  seconds?: number;
  at: number;
}

export function computeCalibration(attempts: PracticeAttempt[]): {
  rows: { level: ConfidenceLevel; n: number; claimed: number; actual: number }[];
  n: number;
  brier: number;
  gap: number;
} {
  const used = attempts.filter((a) => a.confidence);
  const rows = CONFIDENCE_LEVELS.map((level) => {
    const list = used.filter((a) => a.confidence === level);
    return {
      level,
      n: list.length,
      claimed: CONFIDENCE_P[level],
      actual: list.length ? list.filter((a) => a.ok).length / list.length : 0,
    };
  });
  const n = used.length;
  const avg = (fn: (a: PracticeAttempt) => number) =>
    n ? used.reduce((s, a) => s + fn(a), 0) / n : 0;
  const p = (a: PracticeAttempt) => CONFIDENCE_P[a.confidence as ConfidenceLevel];
  return {
    rows,
    n,
    brier: avg((a) => (p(a) - Number(a.ok)) ** 2),
    gap: avg((a) => p(a) - Number(a.ok)),
  };
}

export function wilsonInterval(
  correct: number,
  total: number,
): { lo: number; hi: number } {
  if (total <= 0) return { lo: 0, hi: 1 };
  const z = 1.96;
  const p = correct / total;
  const den = 1 + (z * z) / total;
  const mid = (p + (z * z) / (2 * total)) / den;
  const half =
    (z * Math.sqrt((p * (1 - p)) / total + (z * z) / (4 * total * total))) / den;
  return { lo: Math.max(0, mid - half), hi: Math.min(1, mid + half) };
}

/* ─────────────── Numeric Input Parser & Tolerance ─────────────── */

export function parseNumberInput(raw: string, decimalComma: boolean): number[] {
  const s = raw.replace(/[\s\u00a0%$₫]/g, "").replace(/[−–]/g, "-");
  if (!/^-?[\d.,]*\d[\d.,]*$/.test(s)) return [];
  const dots = s.split(".").length - 1;
  const commas = s.split(",").length - 1;
  const as = (dec: "." | "," | "") => {
    const body =
      dec === ","
        ? s.replace(/\./g, "").replace(",", ".")
        : dec === "."
          ? s.replace(/,/g, "")
          : s.replace(/[.,]/g, "");
    return Number(body);
  };
  let list: number[];
  if (dots && commas) {
    list = [as(s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",")];
  } else if (dots + commas === 0 || dots > 1 || commas > 1) {
    list = [as("")];
  } else {
    const mark = dots ? "." : ",";
    const [head, tail] = s.replace("-", "").split(mark);
    if (tail.length === 3 && head !== "" && !/^0/.test(head)) {
      list =
        mark === (decimalComma ? "," : ".")
          ? [as(mark), as("")]
          : [as(""), as(mark)];
    } else {
      list = [as(mark)];
    }
  }
  return list.filter(Number.isFinite);
}

export function numericCorrect(
  values: number[],
  answer: number,
  decimals: number,
): boolean {
  const tol = Math.max(Math.abs(answer) * 0.01, 0.5 * 10 ** -decimals) + 1e-9;
  return values.some((v) => Math.abs(v - answer) <= tol);
}

/* ─────────────── Typed-Recall Term Matching & Masking ─────────────── */

const plainNormalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export function termForms(term: string): string[] {
  const inside = [...term.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
  const outside = term.replace(/\([^)]*\)/g, " ");
  return [
    ...new Set(
      [term, outside, ...inside, ...outside.split("/")]
        .map(plainNormalize)
        .filter(Boolean),
    ),
  ];
}

function editDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
    }
    row = next;
  }
  return row[b.length];
}

export function termMatches(input: string, term: string): boolean {
  const typed = plainNormalize(input);
  if (!typed) return false;
  return termForms(term).some(
    (f) => f === typed || (f.length >= 6 && editDistance(f, typed) <= 1),
  );
}

export function maskTerm(text: string, term: string): string {
  const raw = [
    term,
    term.replace(/\([^)]*\)/g, " ").trim(),
    ...[...term.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]),
  ].filter((x) => x.length >= 2);
  return raw
    .sort((a, b) => b.length - a.length)
    .reduce((s, r) => {
      const esc = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = /[\u4e00-\u9fff]/.test(r)
        ? esc
        : `(?<![\\p{L}\\p{N}])${esc}(?![\\p{L}\\p{N}])`;
      return s.replace(new RegExp(re, "giu"), "____");
    }, text);
}

/* ─────────────── Unified Arena Question & Interleaving ─────────────── */

export interface ArenaQuestion {
  id: string;
  kind: "mcq" | "numeric";
  paradigm: AcademyParadigm;
  difficulty: QuizDifficulty;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  dictionarySlug: string;
  labHref: string;
  problem?: BuiltResearchProblem;
}

const pickTri = (lang: SupportedLanguage, t: TriText): string =>
  lang === "zh" ? t.zh : lang === "en" ? t.en : t.vi;

export function toArenaMcq(
  item: PracticeMcqItem,
  lang: SupportedLanguage,
  rand?: () => number,
): ArenaQuestion {
  const baseOptions = item.options.map((o) => pickTri(lang, o));
  if (!rand) {
    return {
      id: item.id,
      kind: "mcq",
      paradigm: item.paradigm,
      difficulty: item.difficulty,
      prompt: pickTri(lang, item.question),
      options: baseOptions,
      correctIndex: item.correctIndex,
      explanation: pickTri(lang, item.explanation),
      dictionarySlug: item.dictionarySlug,
      labHref: item.relatedLabHref,
    };
  }
  const order = shuffled([0, 1, 2, 3], rand);
  const newCorrect = order.indexOf(item.correctIndex);
  return {
    id: item.id,
    kind: "mcq",
    paradigm: item.paradigm,
    difficulty: item.difficulty,
    prompt: pickTri(lang, item.question),
    options: order.map((idx) => baseOptions[idx]),
    correctIndex: newCorrect,
    explanation: pickTri(lang, item.explanation),
    dictionarySlug: item.dictionarySlug,
    labHref: item.relatedLabHref,
  };
}

export function toArenaProblem(
  templateId: string,
  seed: number,
  lang: SupportedLanguage,
): ArenaQuestion | null {
  const built = buildResearchProblem(templateId, seed, lang);
  if (!built) return null;
  return {
    id: `prob:${built.templateId}`,
    kind: "numeric",
    paradigm: built.paradigm,
    difficulty: built.difficulty,
    prompt: built.prompt,
    options: [],
    correctIndex: -1,
    explanation: built.trap,
    dictionarySlug: built.dictionarySlug,
    labHref: built.labHref,
    problem: built,
  };
}

export function pickInterleaved<T extends { id: string; paradigm: AcademyParadigm }>(
  pool: readonly T[],
  lastSeen: Map<string, number>,
  n: number,
  rand: () => number,
): T[] {
  const buckets = new Map<AcademyParadigm, T[]>();
  const orderedPool = shuffled(pool, rand).sort(
    (a, b) => (lastSeen.get(a.id) ?? 0) - (lastSeen.get(b.id) ?? 0),
  );
  for (const q of orderedPool) {
    buckets.set(q.paradigm, [...(buckets.get(q.paradigm) ?? []), q]);
  }
  let order = shuffled([...buckets.keys()], rand);
  const out: T[] = [];
  while (out.length < n && order.length) {
    for (const k of order) {
      const q = buckets.get(k)?.shift();
      if (q && out.length < n) out.push(q);
    }
    order = order.filter((k) => (buckets.get(k)?.length ?? 0) > 0);
  }
  return out;
}

/* ─────────────── Spaced Mistake Vault (2 retries, 3 days apart) ─────────────── */

export interface MistakeEntry {
  id: string;
  paradigm: AcademyParadigm;
  kind: "mcq" | "numeric";
  promptSnapshot: string;
  mistakeCount: number;
  stage: number;
  dueAt: number;
  resolved: boolean;
  lastMissedAt: string;
}

export function mistakeNext(
  stage: number,
  ok: boolean,
  now: number = Date.now(),
): { stage: number; dueAt: number; resolved: boolean } {
  if (!ok) return { stage: 0, dueAt: now, resolved: false };
  if (stage >= 1) return { stage: 2, dueAt: now, resolved: true };
  return { stage: 1, dueAt: now + MISTAKE_GAP_DAYS * DAY_MS, resolved: false };
}

export function getMistakeVault(): MistakeEntry[] {
  return readJson<MistakeEntry[]>(KEY_MISTAKES, []);
}

export function openMistakes(): MistakeEntry[] {
  return getMistakeVault().filter((m) => !m.resolved);
}

export function dueMistakes(now: number = Date.now()): MistakeEntry[] {
  return openMistakes().filter((m) => m.dueAt <= now);
}

export function getAttempts(): PracticeAttempt[] {
  return readJson<PracticeAttempt[]>(KEY_ATTEMPTS, []);
}

export function settleArenaAnswer(
  q: ArenaQuestion,
  ok: boolean,
  meta?: { confidence?: ConfidenceLevel; seconds?: number },
): MistakeEntry | null {
  const now = Date.now();
  const attempts = getAttempts();
  attempts.push({
    qId: q.id,
    paradigm: q.paradigm,
    kind: q.kind,
    ok,
    confidence: meta?.confidence,
    seconds: meta?.seconds,
    at: now,
  });
  writeJson(KEY_ATTEMPTS, attempts.slice(-1500));

  const vault = getMistakeVault();
  const idx = vault.findIndex((m) => m.id === q.id);
  let moved: MistakeEntry | null = null;

  if (!ok) {
    if (idx >= 0) {
      const next = mistakeNext(vault[idx].stage, false, now);
      vault[idx] = {
        ...vault[idx],
        mistakeCount: vault[idx].mistakeCount + 1,
        stage: next.stage,
        dueAt: next.dueAt,
        resolved: false,
        lastMissedAt: new Date(now).toISOString(),
      };
      moved = vault[idx];
    } else {
      const entry: MistakeEntry = {
        id: q.id,
        paradigm: q.paradigm,
        kind: q.kind,
        promptSnapshot: q.problem ? q.problem.title : q.prompt,
        mistakeCount: 1,
        stage: 0,
        dueAt: now,
        resolved: false,
        lastMissedAt: new Date(now).toISOString(),
      };
      vault.unshift(entry);
      moved = entry;
    }
    writeJson(KEY_MISTAKES, vault);
  } else if (idx >= 0 && !vault[idx].resolved && vault[idx].dueAt <= now) {
    const next = mistakeNext(vault[idx].stage, true, now);
    vault[idx] = {
      ...vault[idx],
      stage: next.stage,
      dueAt: next.dueAt,
      resolved: next.resolved,
    };
    moved = vault[idx];
    writeJson(KEY_MISTAKES, vault);
    bumpDailyQuest("revenge_mistake", 1);
  }

  return moved;
}

export function resolveMistakeToQuestion(
  entry: MistakeEntry,
  lang: SupportedLanguage,
  seed: number,
): ArenaQuestion | null {
  const rand = rngFromSeed(seed);
  if (entry.id.startsWith("prob:")) {
    return toArenaProblem(entry.id.slice(5), seed, lang);
  }
  const mcq = PRACTICE_MCQ_BANK.find((m) => m.id === entry.id);
  return mcq ? toArenaMcq(mcq, lang, rand) : null;
}

/* ─────────────── Session, Exam & Daily Quests Logs ─────────────── */

export interface PracticeSessionLog {
  id: string;
  paradigm: "all" | AcademyParadigm;
  score: number;
  total: number;
  expEarned: number;
  completedAt: string;
}

export interface MockExamLog {
  at: number;
  paradigm: "all" | AcademyParadigm;
  score: number;
  total: number;
  seconds: number;
}

export interface DailyQuestRecord {
  date: string;
  todaySessions: number;
  srsReviews: number;
  mistakesRetried: number;
  claimedIds: string[];
}

export function getPracticeHistory(): PracticeSessionLog[] {
  return readJson<PracticeSessionLog[]>(KEY_HISTORY, []);
}

export function savePracticeSession(
  paradigm: "all" | AcademyParadigm,
  score: number,
  total: number,
): PracticeSessionLog {
  const expEarned = score * 5 + (score >= Math.ceil(total * 0.7) ? 10 : 0);
  const log: PracticeSessionLog = {
    id: `sess_${Date.now()}`,
    paradigm,
    score,
    total,
    expEarned,
    completedAt: new Date().toISOString(),
  };
  const list = [log, ...getPracticeHistory()].slice(0, 60);
  writeJson(KEY_HISTORY, list);
  bumpDailyQuest("arena_sprint", 1);
  return log;
}

export function getExamLogs(): MockExamLog[] {
  return readJson<MockExamLog[]>(KEY_EXAMS, []);
}

export function saveExamLog(entry: MockExamLog): MockExamLog[] {
  const next = [...getExamLogs(), entry].slice(-30);
  writeJson(KEY_EXAMS, next);
  return next;
}

export function getDailyQuestRecord(): DailyQuestRecord {
  const today = todayDayKey();
  const saved = readJson<DailyQuestRecord | null>(KEY_QUESTS, null);
  if (saved && saved.date === today) return saved;
  const fresh: DailyQuestRecord = {
    date: today,
    todaySessions: 0,
    srsReviews: 0,
    mistakesRetried: 0,
    claimedIds: [],
  };
  writeJson(KEY_QUESTS, fresh);
  return fresh;
}

export function bumpDailyQuest(
  kind: "arena_sprint" | "srs_review" | "revenge_mistake",
  delta = 1,
): DailyQuestRecord {
  const cur = getDailyQuestRecord();
  if (kind === "arena_sprint") cur.todaySessions += delta;
  if (kind === "srs_review") cur.srsReviews += delta;
  if (kind === "revenge_mistake") cur.mistakesRetried += delta;
  writeJson(KEY_QUESTS, cur);
  return cur;
}

export function claimDailyQuest(questId: string): DailyQuestRecord {
  const cur = getDailyQuestRecord();
  if (!cur.claimedIds.includes(questId)) {
    cur.claimedIds = [...cur.claimedIds, questId];
    writeJson(KEY_QUESTS, cur);
  }
  return cur;
}

/* ─────────────── Adaptive Builders (Today's 10-Q & Mock Exam) ─────────────── */

export function weakParadigms(attempts: PracticeAttempt[]): AcademyParadigm[] {
  const map = new Map<AcademyParadigm, { ok: number; total: number }>();
  for (const a of attempts) {
    const prev = map.get(a.paradigm) ?? { ok: 0, total: 0 };
    map.set(a.paradigm, {
      ok: prev.ok + (a.ok ? 1 : 0),
      total: prev.total + 1,
    });
  }
  return [...map.entries()]
    .filter(([, v]) => v.total >= 2 && v.ok / v.total < 0.75)
    .sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total)
    .map(([k]) => k);
}

export function buildTodaySession(
  lang: SupportedLanguage,
  seed: number = randomSeed(),
): ArenaQuestion[] {
  const rand = rngFromSeed(seed);
  const attempts = getAttempts();
  const lastSeen = new Map<string, number>();
  for (const a of attempts) lastSeen.set(a.qId, Math.max(lastSeen.get(a.qId) ?? 0, a.at));

  const out: ArenaQuestion[] = [];
  const usedIds = new Set<string>();

  // 1. Up to 3 due mistakes
  const due = dueMistakes().slice(0, 3);
  for (let i = 0; i < due.length; i++) {
    const q = resolveMistakeToQuestion(due[i], lang, seed + i + 1);
    if (q && !usedIds.has(q.id)) {
      out.push(q);
      usedIds.add(q.id);
    }
  }

  // 2. 2 fresh calculation problems with new numbers
  const probTemplates = shuffled(RESEARCH_PROBLEM_TEMPLATES, rand).slice(0, 2);
  for (let i = 0; i < probTemplates.length; i++) {
    const q = toArenaProblem(probTemplates[i].id, seed + 100 + i, lang);
    if (q && !usedIds.has(q.id)) {
      out.push(q);
      usedIds.add(q.id);
    }
  }

  // 3. Fill up to 10 with interleaved unseen/oldest MCQs
  const remaining = Math.max(0, 10 - out.length);
  const mcqs = PRACTICE_MCQ_BANK.filter((m) => !usedIds.has(m.id));
  const picked = pickInterleaved(mcqs, lastSeen, remaining, rand);
  for (const m of picked) {
    out.push(toArenaMcq(m, lang, rand));
  }

  return out;
}

export function buildMockExamQuestions(
  paradigm: "all" | AcademyParadigm,
  count: 10 | 15 | 20,
  lang: SupportedLanguage,
  seed: number = randomSeed(),
): ArenaQuestion[] {
  const rand = rngFromSeed(seed);
  const attempts = getAttempts();
  const lastSeen = new Map<string, number>();
  for (const a of attempts) lastSeen.set(a.qId, Math.max(lastSeen.get(a.qId) ?? 0, a.at));

  const poolMcq = PRACTICE_MCQ_BANK.filter(
    (m) => paradigm === "all" || m.paradigm === paradigm,
  );
  const poolProb = RESEARCH_PROBLEM_TEMPLATES.filter(
    (t) => paradigm === "all" || t.paradigm === paradigm,
  );

  const probCount = Math.min(poolProb.length, count >= 15 ? 4 : 2);
  const pickedProbs = shuffled(poolProb, rand)
    .slice(0, probCount)
    .map((t, i) => toArenaProblem(t.id, seed + 300 + i, lang))
    .filter((q): q is ArenaQuestion => Boolean(q));

  const mcqNeed = Math.max(0, count - pickedProbs.length);
  const pickedMcqs = pickInterleaved(poolMcq, lastSeen, mcqNeed, rand).map((m) =>
    toArenaMcq(m, lang, rand),
  );

  return shuffled([...pickedMcqs, ...pickedProbs], rand);
}

/* ─────────────── Persisted In-Progress Exam Run ─────────────── */

export interface PersistedExamRun {
  questions: ArenaQuestion[];
  paradigm: "all" | AcademyParadigm;
  lang: SupportedLanguage;
  startedAt: number;
  endsAt: number;
  answers: Record<number, { picked: number[]; text: string }>;
  flags: number[];
  at: number;
}

export function loadPersistedExamRun(): PersistedExamRun | null {
  const r = readJson<PersistedExamRun | null>(KEY_EXAM_RUN, null);
  return r && Array.isArray(r.questions) && r.questions.length > 0 ? r : null;
}

export function savePersistedExamRun(run: PersistedExamRun | null): void {
  if (!isBrowser()) return;
  try {
    if (run) window.localStorage.setItem(KEY_EXAM_RUN, JSON.stringify(run));
    else window.localStorage.removeItem(KEY_EXAM_RUN);
  } catch {
    // ignore
  }
}

/* ─────────────── JSON Backup / Restore ─────────────── */

export function exportPracticeBackup(): string {
  return JSON.stringify(
    {
      schema: "rv-practice-arena-v1",
      exportedAt: new Date().toISOString(),
      srs: getSrsMap(),
      mistakes: getMistakeVault(),
      attempts: getAttempts(),
      history: getPracticeHistory(),
      exams: getExamLogs(),
    },
    null,
    2,
  );
}

export function importPracticeBackup(raw: string): boolean {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.schema !== "rv-practice-arena-v1") return false;
    if (parsed.srs && typeof parsed.srs === "object") writeJson(KEY_SRS, parsed.srs);
    if (Array.isArray(parsed.mistakes)) writeJson(KEY_MISTAKES, parsed.mistakes);
    if (Array.isArray(parsed.attempts)) writeJson(KEY_ATTEMPTS, parsed.attempts);
    if (Array.isArray(parsed.history)) writeJson(KEY_HISTORY, parsed.history);
    if (Array.isArray(parsed.exams)) writeJson(KEY_EXAMS, parsed.exams);
    return true;
  } catch {
    return false;
  }
}

/* ─────────────── Static Cognitive Science Evidence & FAQ ─────────────── */

export const PRACTICE_EVIDENCE: {
  title: TriText;
  body: TriText;
  source: string;
  url: string;
}[] = [
  {
    title: {
      vi: "Tự truy hồi tốt hơn đọc lại giáo trình",
      en: "Active retrieval beats rereading textbooks",
      zh: "主动提取记忆显著优于反复重读教材",
    },
    body: {
      vi: "Tổng quan 50 thí nghiệm trong lớp học (5.374 người học): 57% kết quả ghi nhận hiệu quả từ vừa đến lớn khi học bằng phương pháp tự nhớ lại (Retrieval Practice).",
      en: "A synthesis of 50 classroom experiments (5,374 learners) found medium-to-large learning gains in 57% of retrieval-practice effects.",
      zh: "涵盖 50 项课堂实验（5,374 名学习者）的综述显示，57% 的实验结果表明主动提取练习带来中等到显著的记忆收益。",
    },
    source: "Agarwal, Nunes & Blunt (2021), Educational Psychology Review",
    url: "https://doi.org/10.1007/s10648-021-09595-9",
  },
  {
    title: {
      vi: "Làm đúng lại vào nhiều ngày cách nhau",
      en: "Successive relearning across spaced days",
      zh: "跨天间隔重做直至真正掌握",
    },
    body: {
      vi: "Nghiên cứu trên 533 sinh viên cho thấy việc làm đúng lại các câu từng sai qua nhiều buổi cách nhau vài ngày tăng trí nhớ dài hạn vượt trội. Kho câu sai của học viện yêu cầu đúng 2 lần cách nhau tối thiểu 3 ngày.",
      en: "Across 533 students, relearning missed items across spaced sessions substantially boosted long-term retention. Our Mistake Vault enforces 2 correct retries at least 3 days apart.",
      zh: "针对 533 名学生的研究表明，跨天间隔重做错题可显著延长长期记忆。本错题库严格要求间隔至少 3 天答对两次方可移除。",
    },
    source: "Rawson & Dunlosky (2011), Journal of Experimental Psychology: General",
    url: "https://doi.org/10.1037/a0023956",
  },
  {
    title: {
      vi: "Xen kẽ chủ đề cho bài tập & lọc khối cho thuật ngữ",
      en: "Interleaving for problems, blocking for terms",
      zh: "综合题目交错练习，术语卡片按流派聚焦",
    },
    body: {
      vi: "Phân tích gộp 59 nghiên cứu: luyện xen kẽ mang lại lợi ích rõ rệt (g = 0.42; bài toán g = 0.34), nhưng học thuật ngữ theo nhóm lại tốt hơn (g = −0.39). Vì vậy Phiên hôm nay xen kẽ 6 trường phái, còn Thẻ FSRS cho phép lọc theo trường phái.",
      en: "A 59-study meta-analysis found positive interleaving gains (g = 0.42; math g = 0.34), while blocked study worked better for terms (g = -0.39). Hence Today's Session interleaves paradigms while FSRS Flashcards allow paradigm filtering.",
      zh: "涵盖 59 项研究的元分析显示，交错练习总体收益显著（g = 0.42；计算题 g = 0.34），而术语学习则更适合分块聚焦（g = -0.39）。因此本平台对题目交错编排，而 FSRS 闪卡支持按流派筛选。",
    },
    source: "Brunmair & Richter (2019), Psychological Bulletin",
    url: "https://pubmed.ncbi.nlm.nih.gov/31556629/",
  },
];

export const PRACTICE_ARENA_FAQ: { q: TriText; a: TriText }[] = [
  {
    q: {
      vi: "Nên bắt đầu luyện phương pháp nghiên cứu từ mục nào?",
      en: "Where should I start practicing research methodology?",
      zh: "应该从哪个模块开始练习科研方法？",
    },
    a: {
      vi: "Hãy bắt đầu bằng Phiên hôm nay (10 câu, khoảng 10 phút): hệ thống tự động trộn câu sai đến hạn, 2 bài tính toán sinh số mới (AVE, CR, VIF, DID, Cohen's d...) và các câu trắc nghiệm chưa gặp theo 6 trường phái.",
      en: "Start with Today's Session (10 questions, ~10 minutes): it automatically mixes due mistakes, 2 freshly seeded calculation problems (AVE, CR, VIF, DID, Cohen's d), and interleaved unseen MCQs.",
      zh: "建议从“今日十题”（约 10 分钟）开始：系统会自动混合到期错题、2 道每次换新数字的计算题（AVE、CR、VIF、DID、Cohen's d 等）以及交错编排的新选择题。",
    },
  },
  {
    q: {
      vi: "Vì sao phải chọn mức độ tự tin (Đoán / Hơi chắc / Rất chắc) trước khi xem đáp án?",
      en: "Why rate confidence (Guess / Fairly sure / Very sure) before seeing the answer?",
      zh: "为什么查看解析前要标注自信度（靠猜 / 比较确定 / 非常确定）？",
    },
    a: {
      vi: "Để phát hiện 'điểm mù tự tin quá mức' — những lỗi phương pháp bạn tưởng mình đã chắc chắn nhưng thực tế lại sai. Sau 20 câu, tab Phân tích sẽ tính chỉ số Brier Score và mức lệch tự tin thực tế.",
      en: "To expose overconfidence blind spots—methodological flaws you felt certain about yet missed. After 20 rated items, Analytics computes your Brier score and calibration gap.",
      zh: "为了暴露“过度自信盲区”——那些你自以为完全掌握却实际答错的方法论陷阱。标注满 20 题后，“分析”页将计算你的 Brier 评分与自信偏差。",
    },
  },
  {
    q: {
      vi: "Thuật toán FSRS-6 trên Thẻ ghi nhớ hoạt động như thế nào?",
      en: "How does the FSRS-6 algorithm schedule Flashcards?",
      zh: "记忆闪卡中的 FSRS-6 算法是如何安排复习的？",
    },
    a: {
      vi: "FSRS-6 ước lượng độ bền trí nhớ (Stability) và độ khó (Difficulty) cho từng khái niệm, rồi tự tính ngày ôn tiếp theo ngay trước khi xác suất nhớ giảm xuống dưới 90%. Bạn có thể ôn theo kiểu Lật thẻ hoặc Gõ thuật ngữ từ định nghĩa đã che đáp án.",
      en: "FSRS-6 estimates memory stability and difficulty per concept, scheduling your next review right before recall probability drops below 90%. You can practice via Flip mode or Masked Typed-Recall mode.",
      zh: "FSRS-6 会为每张概念卡估算记忆稳定性（Stability）与难度（Difficulty），并在回忆概率降至 90% 前自动安排复习。支持“翻卡回忆”和“遮词输入术语”双模式。",
    },
  },
  {
    q: {
      vi: "Tiến độ luyện tập và kho câu sai được lưu ở đâu?",
      en: "Where are my practice logs and mistake vault stored?",
      zh: "我的练习记录、错题本和闪卡进度保存在哪里？",
    },
    a: {
      vi: "Toàn bộ lưu cục bộ ngay trên trình duyệt (không cần đăng nhập, bảo mật tuyệt đối). Khi muốn chuyển sang máy tính khác, vào tab Phân tích để tải tệp sao lưu JSON và nạp lại bất cứ lúc nào.",
      en: "Everything is stored privately in your browser's localStorage with zero login friction. Use the JSON Backup & Restore panel in Analytics to transfer progress across devices anytime.",
      zh: "所有记录均安全保存在当前浏览器本地，无需注册登录即可完整使用。如需跨设备同步，可在“分析”标签页随时导出或导入 JSON 备份文件。",
    },
  },
];

export const ARENA_COUNTS = {
  mcqs: PRACTICE_MCQ_BANK.length,
  problems: RESEARCH_PROBLEM_TEMPLATES.length,
  flaws: REVIEWER2_FLAW_CASES.length,
  cards: METHODOLOGY_FLASHCARDS.length,
};
