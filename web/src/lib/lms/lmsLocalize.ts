import type {
  LmsAnnouncement,
  LmsClass,
  LmsCourseBundle,
  LmsItem,
  LmsModule,
  LmsQaPost,
  LmsSyllabus,
} from "./types.ts";

/**
 * Hash-keyed course content dictionary: cyrb53(originalVietnameseText) -> translatedString.
 */
export type LmsTranslations = Readonly<Record<string, string>>;

/** cyrb53 deterministic hash matching VNEconomics LMS v2.2 */
export function lmsTextKey(text: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

type Tr = <T extends string | undefined>(text: T) => T;

function makeTr(dict: LmsTranslations): Tr {
  return (text) =>
    text ? ((dict[lmsTextKey(text)] ?? text) as typeof text) : text;
}

const DIFFICULTY_EN_MAP: Record<string, string> = {
  "Nhận biết": "Remember",
  "Thông hiểu": "Understand",
  "Vận dụng": "Apply",
  "Vận dụng cao": "Analyze & Evaluate",
  "Phân tích": "Analyze",
  "Đánh giá": "Evaluate",
  "Giữa kỳ": "Midterm Exam",
  "Cuối kỳ": "Final Exam",
  "Tổng hợp": "Comprehensive Review",
  "Ôn tập": "Review",
};

const DIFFICULTY_ZH_MAP: Record<string, string> = {
  "Nhận biết": "记忆识别",
  "Thông hiểu": "概念理解",
  "Vận dụng": "实证应用",
  "Vận dụng cao": "高阶综合",
  "Phân tích": "深度分析",
  "Đánh giá": "批判评估",
  "Giữa kỳ": "期中综合",
  "Cuối kỳ": "期末综合",
  "Tổng hợp": "全章综合复习",
  "Ôn tập": "专项复习",
};

function localizeMetaTag(
  raw: string | undefined,
  tr: Tr,
  targetLang?: "vi" | "en" | "zh",
): string | undefined {
  if (!raw) return raw;
  const fromDict = tr(raw);
  if (fromDict !== raw) return fromDict;
  if (!targetLang || targetLang === "vi") return raw;

  if (targetLang === "en") {
    if (DIFFICULTY_EN_MAP[raw]) return DIFFICULTY_EN_MAP[raw];
    const chMatch = raw.match(/^Chương\s+(.+)$/i);
    if (chMatch) return `Chapter ${chMatch[1]}`;
    const cdMatch = raw.match(/^Chủ đề\s+(.+)$/i);
    if (cdMatch) return `Topic ${cdMatch[1]}`;
  }

  if (targetLang === "zh") {
    if (DIFFICULTY_ZH_MAP[raw]) return DIFFICULTY_ZH_MAP[raw];
    const chMatch = raw.match(/^Chương\s+(.+)$/i);
    if (chMatch) return `第 ${chMatch[1]} 章`;
    const cdMatch = raw.match(/^Chủ đề\s+(.+)$/i);
    if (cdMatch) return `主题 ${cdMatch[1]}`;
  }

  return raw;
}

export function localizeLmsText(
  text: string,
  dict: LmsTranslations | null,
): string {
  return dict ? makeTr(dict)(text) : text;
}

function localizeSyllabus(s: LmsSyllabus, tr: Tr): LmsSyllabus {
  return {
    ...s,
    instructorName: tr(s.instructorName),
    instructorTitle: tr(s.instructorTitle),
    officeHours: tr(s.officeHours),
    learningOutcomes: s.learningOutcomes?.map(tr),
    weeklySchedule: s.weeklySchedule?.map((w) => ({
      week: tr(w.week),
      topic: tr(w.topic),
      activity: tr(w.activity),
    })),
    capstoneScenario: s.capstoneScenario && {
      title: tr(s.capstoneScenario.title),
      description: tr(s.capstoneScenario.description),
      deliverables: s.capstoneScenario.deliverables.map(tr),
    },
    resourcePortals: s.resourcePortals?.map((p) => ({
      ...p,
      name: tr(p.name),
      category: tr(p.category),
    })),
  };
}

type LmsClassText = Pick<LmsClass, "title" | "description" | "semester"> & {
  syllabus?: LmsSyllabus | null;
};

export function localizeLmsClass<T extends LmsClassText>(
  cls: T,
  dict: LmsTranslations | null,
): T {
  if (!dict) return cls;
  const tr = makeTr(dict);
  const out: T = {
    ...cls,
    title: tr(cls.title),
    description: tr(cls.description),
    semester: tr(cls.semester),
  };
  if (cls.syllabus) out.syllabus = localizeSyllabus(cls.syllabus, tr);
  return out;
}

function localizeItem(
  item: LmsItem,
  tr: Tr,
  targetLang?: "vi" | "en" | "zh",
): LmsItem {
  const { config } = item;
  return {
    ...item,
    title: tr(item.title),
    summary: tr(item.summary),
    contentText: tr(item.contentText),
    config: {
      ...config,
      submissionHint: tr(config.submissionHint),
      questions: config.questions?.map((q) => ({
        ...q,
        difficulty: localizeMetaTag(q.difficulty, tr, targetLang),
        chapterCategory: localizeMetaTag(q.chapterCategory, tr, targetLang),
        content: tr(q.content),
        explanation: tr(q.explanation),
        sampleAnswer: tr(q.sampleAnswer),
        options: q.options?.map((o) => ({ ...o, text: tr(o.text) })),
        trueFalseItems: q.trueFalseItems?.map((t) => ({
          ...t,
          statement: tr(t.statement),
        })),
      })),
      flashcards: config.flashcards?.map((f) => ({
        ...f,
        chapterCategory: localizeMetaTag(f.chapterCategory, tr, targetLang),
        front: tr(f.front),
        back: tr(f.back),
        hint: tr(f.hint),
      })),
      rubric: config.rubric?.map((r) => ({
        ...r,
        criterion: tr(r.criterion),
        description: tr(r.description),
      })),
    },
  };
}

export interface LmsLocalizableBundle extends LmsCourseBundle {
  qaPosts?: LmsQaPost[];
}

export function localizeLmsContent<T extends LmsLocalizableBundle>(
  view: T,
  dict: LmsTranslations | null,
  targetLang?: "vi" | "en" | "zh",
): T {
  if (!dict) return view;
  const tr = makeTr(dict);
  return {
    ...view,
    lmsClass: localizeLmsClass(view.lmsClass, dict),
    modules: view.modules.map((m: LmsModule) => ({
      ...m,
      title: tr(m.title),
      description: tr(m.description),
    })),
    items: view.items.map((it: LmsItem) => localizeItem(it, tr, targetLang)),
    announcements: view.announcements.map((a: LmsAnnouncement) => ({
      ...a,
      authorName: tr(a.authorName),
      title: tr(a.title),
      content: tr(a.content),
    })),
    qaPosts: view.qaPosts?.map((q: LmsQaPost) => ({
      ...q,
      authorName: tr(q.authorName),
      content: tr(q.content),
    })),
  };
}
