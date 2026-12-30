import type {
  LmsBadge,
  LmsClass,
  LmsClassProgressStats,
  LmsItem,
  LmsProgressRecord,
  LmsSyllabus,
} from "./types.ts";

export type VideoEmbedResult =
  | { provider: "YOUTUBE" | "VIMEO" | "GOOGLE_DRIVE"; embedUrl: string }
  | { provider: "UNKNOWN"; embedUrl: "" };

export function parseVideoEmbedUrl(rawUrl: string): VideoEmbedResult {
  const url = (rawUrl || "").trim();
  if (!url) {
    return { provider: "UNKNOWN", embedUrl: "" };
  }

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/i,
  );
  if (ytMatch && ytMatch[1]) {
    return {
      provider: "YOUTUBE",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d{5,15})/i);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      provider: "VIMEO",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (driveMatch && driveMatch[1]) {
    return {
      provider: "GOOGLE_DRIVE",
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { provider: "UNKNOWN", embedUrl: "" };
}

export type DocumentPreviewStrategy =
  | "PDF_EMBED"
  | "IMAGE"
  | "GOOGLE_DRIVE_EMBED"
  | "OFFICE_DOWNLOAD"
  | "EXTERNAL_LINK";

export function parseDocumentPreviewUrl(
  fileUrl: string,
  externalUrl: string,
  mime = "",
): { strategy: DocumentPreviewStrategy; url: string } {
  const target = (fileUrl || externalUrl || "").trim();
  if (!target) {
    return { strategy: "EXTERNAL_LINK", url: "" };
  }

  const driveMatch = target.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (driveMatch && driveMatch[1]) {
    return {
      strategy: "GOOGLE_DRIVE_EMBED",
      url: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  const lowerUrl = target.split("?")[0].toLowerCase();
  const lowerMime = (mime || "").toLowerCase();

  if (lowerMime.includes("pdf") || lowerUrl.endsWith(".pdf")) {
    return { strategy: "PDF_EMBED", url: target };
  }

  if (
    lowerMime.startsWith("image/") ||
    /\.(png|jpe?g|webp|gif|svg)$/i.test(lowerUrl)
  ) {
    return { strategy: "IMAGE", url: target };
  }

  if (/\.(docx?|pptx?|xlsx?|csv|zip)$/i.test(lowerUrl)) {
    return { strategy: "OFFICE_DOWNLOAD", url: target };
  }

  return { strategy: "EXTERNAL_LINK", url: target };
}

export function computeClassProgressStats(
  items: LmsItem[],
  progressMap: Record<string, LmsProgressRecord>,
): LmsClassProgressStats {
  const published = items.filter((it) => it.isPublished);
  const totalCount = published.length;
  let completedCount = 0;
  let quizPctSum = 0;
  let quizCount = 0;
  let masteredFlashcards = 0;
  const wrongIds = new Set<string>();

  for (const item of published) {
    const prog = progressMap[item.id];
    if (!prog) continue;
    if (prog.status === "COMPLETED") {
      completedCount++;
    }
    if (
      item.itemType === "PRACTICE_QUIZ" &&
      prog.bestScore !== null &&
      prog.maxScore !== null &&
      prog.maxScore > 0
    ) {
      quizPctSum += (prog.bestScore / prog.maxScore) * 100;
      quizCount++;
    }
    if (prog.payload?.wrongQuestionIds?.length) {
      for (const qid of prog.payload.wrongQuestionIds) {
        wrongIds.add(`${item.id}:${qid}`);
      }
    }
    if (item.itemType === "FLASHCARDS" && prog.payload?.flashcardRatings) {
      for (const rating of Object.values(prog.payload.flashcardRatings)) {
        if (rating === "MASTERED") masteredFlashcards++;
      }
    }
  }

  return {
    completedCount,
    totalCount,
    completionPercent:
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    avgQuizPercent:
      quizCount > 0 ? Math.round((quizPctSum / quizCount) * 10) / 10 : null,
    masteredFlashcards,
    wrongQuestionsCount: wrongIds.size,
  };
}

export function isItemLockedByPrerequisite(
  item: LmsItem,
  allItems: LmsItem[],
  progressMap: Record<string, LmsProgressRecord>,
): { locked: boolean; requiredTitle: string } {
  const prereqId = (item.config?.prerequisiteItemId || "").trim();
  if (!prereqId || prereqId === item.id) {
    return { locked: false, requiredTitle: "" };
  }
  const prereqItem = allItems.find((i) => i.id === prereqId);
  if (!prereqItem) {
    return { locked: false, requiredTitle: "" };
  }
  const done = progressMap[prereqId]?.status === "COMPLETED";
  return { locked: !done, requiredTitle: prereqItem.title };
}

export function computeCourseBadges(
  items: LmsItem[],
  progressMap: Record<string, LmsProgressRecord>,
): LmsBadge[] {
  const stats = computeClassProgressStats(items, progressMap);
  const hasQuizAce = items.some((it) => {
    if (it.itemType !== "PRACTICE_QUIZ") return false;
    const p = progressMap[it.id];
    return Boolean(
      p && p.bestScore !== null && p.maxScore && p.bestScore / p.maxScore >= 0.8,
    );
  });
  const hasFlashcardMaster = items.some((it) => {
    if (it.itemType !== "FLASHCARDS") return false;
    const cards = it.config?.flashcards || [];
    if (cards.length === 0) return false;
    const ratings = progressMap[it.id]?.payload?.flashcardRatings || {};
    return cards.every((c) => ratings[c.id] === "MASTERED");
  });

  return [
    {
      id: "starter",
      title: { vi: "Khởi hành", en: "First Step", zh: "迈出第一步" },
      description: {
        vi: "Hoàn thành hoạt động học thuật đầu tiên",
        en: "Completed your first learning activity",
        zh: "完成首个学术学习活动",
      },
      color: "from-sky-500 to-blue-600",
      earned: stats.completedCount >= 1,
    },
    {
      id: "quiz_ace",
      title: { vi: "Cao thủ Quiz", en: "Quiz Ace", zh: "测验达人" },
      description: {
        vi: "Đạt từ 80% trở lên trong bài Quiz tính giờ",
        en: "Scored 80%+ on a timed practice quiz",
        zh: "在计时测验中获得 80% 及以上",
      },
      color: "from-indigo-500 to-violet-600",
      earned: hasQuizAce,
    },
    {
      id: "flashcard_master",
      title: { vi: "Siêu trí nhớ", en: "Card Master", zh: "闪卡大师" },
      description: {
        vi: "Thuộc 100% một bộ Flashcards thuật ngữ",
        en: "Mastered an entire methodology flashcard deck",
        zh: "完整掌握一整套方法学术语闪卡",
      },
      color: "from-amber-500 to-orange-500",
      earned: hasFlashcardMaster,
    },
    {
      id: "halfway",
      title: { vi: "Nửa chặng đường", en: "Halfway Hero", zh: "半程冲刺" },
      description: {
        vi: "Hoàn thành ít nhất 50% khóa học",
        en: "Reached 50%+ course completion",
        zh: "课程完成度达到 50% 以上",
      },
      color: "from-teal-500 to-emerald-600",
      earned: stats.totalCount > 0 && stats.completionPercent >= 50,
    },
    {
      id: "completer",
      title: { vi: "Chinh phục 100%", en: "Course Finisher", zh: "全勤通关" },
      description: {
        vi: "Hoàn thành toàn bộ học liệu khóa học",
        en: "Completed 100% of course activities",
        zh: "完成课程全部学习项目",
      },
      color: "from-rose-500 to-pink-600",
      earned: stats.totalCount > 0 && stats.completionPercent === 100,
    },
  ];
}

export function getEffectiveSyllabus(
  syllabus?: LmsSyllabus | null,
): Required<LmsSyllabus> {
  const weights = syllabus?.gradingWeights;
  return {
    instructorName: syllabus?.instructorName || "",
    instructorTitle: syllabus?.instructorTitle || "",
    officeHours: syllabus?.officeHours || "",
    contactEmail: syllabus?.contactEmail || "",
    learningOutcomes: syllabus?.learningOutcomes || [],
    gradingWeights: {
      quizPercent: weights?.quizPercent ?? 50,
      assignmentPercent: weights?.assignmentPercent ?? 30,
      completionPercent: weights?.completionPercent ?? 20,
    },
    certificateEnabled: syllabus?.certificateEnabled !== false,
    certificateMinCompletion: syllabus?.certificateMinCompletion ?? 80,
    certificateMinScore10: syllabus?.certificateMinScore10 ?? 4.0,
    weeklySchedule: syllabus?.weeklySchedule || [],
    capstoneScenario: syllabus?.capstoneScenario || null,
    resourcePortals: syllabus?.resourcePortals || [],
  };
}

export interface WeightedCourseGrade {
  completionPercent: number;
  avgQuizPercent: number | null;
  avgAssignmentPercent: number | null;
  weightedScore10: number;
  letterGrade: "A" | "B+" | "B" | "C+" | "C" | "D" | "F";
  certificateEligible: boolean;
}

export function score10ToLetterGrade(
  score10: number,
): WeightedCourseGrade["letterGrade"] {
  if (score10 >= 8.5) return "A";
  if (score10 >= 8.0) return "B+";
  if (score10 >= 7.0) return "B";
  if (score10 >= 6.5) return "C+";
  if (score10 >= 5.5) return "C";
  if (score10 >= 4.0) return "D";
  return "F";
}

export function computeWeightedCourseGrade(
  items: LmsItem[],
  progressMap: Record<string, LmsProgressRecord>,
  syllabus?: LmsSyllabus | null,
): WeightedCourseGrade {
  const eff = getEffectiveSyllabus(syllabus);
  const stats = computeClassProgressStats(items, progressMap);

  const published = items.filter((i) => i.isPublished);
  const assignItems = published.filter((i) => i.itemType === "ASSIGNMENT");
  let assignSum = 0;
  let assignGradedCount = 0;
  for (const a of assignItems) {
    const p = progressMap[a.id];
    const effectiveScore = p?.score ?? p?.payload?.selfRubricScore ?? null;
    if (
      p &&
      effectiveScore !== null &&
      (p.maxScore || a.config?.maxPoints || 10) > 0
    ) {
      const max = p.maxScore || a.config?.maxPoints || 10;
      assignSum += (effectiveScore / max) * 100;
      assignGradedCount++;
    }
  }
  const avgAssignmentPercent =
    assignGradedCount > 0
      ? Math.round((assignSum / assignGradedCount) * 10) / 10
      : null;

  const quizItems = published.filter((i) => i.itemType === "PRACTICE_QUIZ");

  const wQuiz = quizItems.length > 0 ? eff.gradingWeights.quizPercent : 0;
  const wAssign =
    assignItems.length > 0 ? eff.gradingWeights.assignmentPercent : 0;
  const wComp = eff.gradingWeights.completionPercent;
  const weightSum = wQuiz + wAssign + wComp;

  let pctTotal = 0;
  if (weightSum > 0) {
    pctTotal =
      ((stats.avgQuizPercent ?? 0) * wQuiz +
        (avgAssignmentPercent ?? 0) * wAssign +
        stats.completionPercent * wComp) /
      weightSum;
  } else {
    pctTotal = stats.completionPercent;
  }

  const weightedScore10 = Math.round((pctTotal / 10) * 10) / 10;
  const letterGrade = score10ToLetterGrade(weightedScore10);
  const certificateEligible =
    eff.certificateEnabled &&
    stats.totalCount > 0 &&
    stats.completionPercent >= eff.certificateMinCompletion &&
    weightedScore10 >= eff.certificateMinScore10;

  return {
    completionPercent: stats.completionPercent,
    avgQuizPercent: stats.avgQuizPercent,
    avgAssignmentPercent,
    weightedScore10,
    letterGrade,
    certificateEligible,
  };
}

export function buildLmsCertificateCode(
  joinCode: string,
  studentCode: string,
  studentId: string,
): string {
  const seed = `${joinCode}|${studentCode || studentId}`.toUpperCase();
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const tag = (hash >>> 0)
    .toString(36)
    .toUpperCase()
    .padStart(6, "0")
    .slice(0, 6);
  const cleanJoin = (joinCode || "LMS")
    .replace(/[^A-Z0-9]/gi, "")
    .toUpperCase()
    .slice(0, 6);
  return `VNE-${cleanJoin}-${tag}`;
}

export function extractCourseCredits(cls: Pick<LmsClass, "credits" | "semester">): number | null {
  if (typeof cls.credits === "number" && cls.credits > 0) return cls.credits;
  const m = (cls.semester || "").match(/(\d+)\s*(?:Tín chỉ|Credits?|学分)/i);
  if (m && m[1]) {
    const n = Number(m[1]);
    return Number.isFinite(n) && n > 0 ? n : null;
  }
  return null;
}
