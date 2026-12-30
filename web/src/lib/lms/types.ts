export type LmsCoverTheme =
  | "ocean-indigo"
  | "emerald-forest"
  | "sunset-amber"
  | "royal-violet"
  | "rose-coral"
  | "slate-midnight";

export type LmsEnrollmentMode = "OPEN_CATALOG" | "OPEN_CODE";
export type LmsClassStatus = "PUBLISHED" | "DRAFT" | "ARCHIVED";
export type LmsItemType =
  | "DOCUMENT"
  | "VIDEO"
  | "ARTICLE"
  | "PRACTICE_QUIZ"
  | "FLASHCARDS"
  | "ASSIGNMENT";
export type LmsProgressStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
export type LmsFlashcardRating = "AGAIN" | "HARD" | "MASTERED";

export type LmsAcademicLevel = "undergrad" | "masters" | "phd" | "q1-scholar";

export type LmsResearchCategoryId =
  | "FOUNDATIONS_DESIGN"
  | "STATISTICS_DATA"
  | "SURVEY_SEM"
  | "CAUSAL_EXPERIMENTS"
  | "QUALITATIVE_SLR"
  | "Q1_PUBLISHING";

export interface LmsLearnerProfile {
  id: string;
  fullName: string;
  studentCode: string;
  institution: string;
  email?: string;
}

export interface LmsRelatedLabBridge {
  href: string;
  label: { vi: string; en: string; zh: string };
}

export interface LmsPracticeQuestion {
  id: string;
  type: "SINGLE_CHOICE" | "MULTI_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";
  chapterCategory?: string;
  difficulty?: string;
  content: string;
  imageUrl?: string;
  options?: { id: string; text: string }[];
  correctOptionIds?: string[];
  trueFalseItems?: { id: string; statement: string; isTrue: boolean }[];
  sampleAnswer?: string;
  explanation?: string;
}

export interface LmsFlashcard {
  id: string;
  front: string;
  back: string;
  hint?: string;
  chapterCategory?: string;
}

export interface LmsRubricCriterion {
  criterion: string;
  weightPercent: number;
  maxPoints: number;
  description: string;
}

export interface LmsCapstoneScenario {
  title: string;
  description: string;
  deliverables: string[];
}

export interface LmsResourcePortal {
  name: string;
  url: string;
  category: string;
}

export interface LmsItemConfig {
  questions?: LmsPracticeQuestion[];
  passPercent?: number;
  /** Time limit in minutes for dedicated full-screen timed Quiz exam mode (0 = untimed) */
  timeLimitMinutes?: number;
  shuffleQuestions?: boolean;
  flashcards?: LmsFlashcard[];
  dueDate?: string;
  prerequisiteItemId?: string;
  maxPoints?: number;
  submissionHint?: string;
  aiPolicyLevel?: "AI-0" | "AI-1" | "AI-2";
  rubric?: LmsRubricCriterion[];
}

export interface LmsSyllabus {
  instructorName?: string;
  instructorTitle?: string;
  officeHours?: string;
  contactEmail?: string;
  learningOutcomes?: string[];
  gradingWeights?: {
    quizPercent: number;
    assignmentPercent: number;
    completionPercent: number;
  };
  certificateEnabled?: boolean;
  certificateMinCompletion?: number;
  certificateMinScore10?: number;
  weeklySchedule?: { week: string; topic: string; activity: string }[];
  capstoneScenario?: LmsCapstoneScenario | null;
  resourcePortals?: LmsResourcePortal[];
}

export interface LmsClass {
  id: string;
  /** Optional legacy Academy course id alias (e.g. "course-survey-pls-sem") */
  legacyCourseId?: string;
  ownerId: string;
  courseId: string;
  title: string;
  description: string;
  semester: string;
  joinCode: string;
  coverTheme: LmsCoverTheme;
  enrollmentMode: LmsEnrollmentMode;
  status: LmsClassStatus;
  allowQa: boolean;
  categoryId?: LmsResearchCategoryId;
  academicLevel?: LmsAcademicLevel;
  credits?: number;
  estimatedHours?: number;
  dictionarySlugs?: string[];
  relatedLabs?: LmsRelatedLabBridge[];
  syllabus?: LmsSyllabus | null;
  createdAt: string;
  updatedAt: string;
}

export interface LmsCatalogCourse extends LmsClass {
  modulesCount: number;
  itemsCount: number;
  quizzesCount: number;
  flashcardsCount: number;
  assignmentsCount: number;
}

export interface LmsModule {
  id: string;
  classId: string;
  title: string;
  description: string;
  sortOrder: number;
  isPublished: boolean;
  dictionarySlugs?: string[];
  practiceLabHref?: string;
  practiceLabLabel?: { vi: string; en: string; zh: string };
  createdAt: string;
  updatedAt: string;
}

export interface LmsItem {
  id: string;
  classId: string;
  moduleId: string;
  itemType: LmsItemType;
  title: string;
  summary: string;
  contentText: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  fileMime: string;
  externalUrl: string;
  config: LmsItemConfig;
  estimatedMinutes: number;
  sortOrder: number;
  isPublished: boolean;
  dictionarySlugs?: string[];
  practiceLabHref?: string;
  practiceLabLabel?: { vi: string; en: string; zh: string };
  createdAt: string;
  updatedAt: string;
}

export interface LmsProgressPayload {
  wrongQuestionIds?: string[];
  lastAnswers?: Record<string, string[] | Record<string, boolean> | string>;
  flashcardRatings?: Record<string, LmsFlashcardRating>;
  notes?: string;
  submissionUrl?: string;
  submissionNote?: string;
  selfRubricScore?: number;
  submittedAt?: string;
  teacherFeedback?: string;
}

export interface LmsProgressRecord {
  id: string;
  classId: string;
  itemId: string;
  studentId: string;
  status: LmsProgressStatus;
  score: number | null;
  maxScore: number | null;
  attemptsCount: number;
  bestScore: number | null;
  payload: LmsProgressPayload;
  completedAt: string;
  updatedAt: string;
}

export interface LmsAnnouncement {
  id: string;
  classId: string;
  authorName: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}

export interface LmsQaPost {
  id: string;
  classId: string;
  itemId: string;
  authorName: string;
  studentCode: string;
  content: string;
  createdAt: string;
}

export interface LmsCourseBundle {
  lmsClass: LmsClass;
  modules: LmsModule[];
  items: LmsItem[];
  announcements: LmsAnnouncement[];
}

export interface LmsBadge {
  id: string;
  title: { vi: string; en: string; zh: string };
  description: { vi: string; en: string; zh: string };
  color: string;
  earned: boolean;
}

export interface LmsClassProgressStats {
  completedCount: number;
  totalCount: number;
  completionPercent: number;
  avgQuizPercent: number | null;
  masteredFlashcards: number;
  wrongQuestionsCount: number;
}

export const LMS_COVER_THEMES: Record<
  LmsCoverTheme,
  {
    label: { vi: string; en: string; zh: string };
    gradient: string;
    accent: string;
  }
> = {
  "ocean-indigo": {
    label: { vi: "Xanh Đại dương", en: "Ocean Indigo", zh: "海洋靛蓝" },
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    accent:
      "text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800",
  },
  "emerald-forest": {
    label: { vi: "Xanh Ngọc bích", en: "Emerald Forest", zh: "翡翠森林" },
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    accent:
      "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800",
  },
  "sunset-amber": {
    label: { vi: "Cam Hoàng hôn", en: "Sunset Amber", zh: "日落琥珀" },
    gradient: "from-amber-500 via-orange-500 to-rose-600",
    accent:
      "text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800",
  },
  "royal-violet": {
    label: { vi: "Tím Hoàng gia", en: "Royal Violet", zh: "皇家紫罗兰" },
    gradient: "from-violet-600 via-purple-600 to-fuchsia-700",
    accent:
      "text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-800",
  },
  "rose-coral": {
    label: { vi: "Hồng San hô", en: "Rose Coral", zh: "珊瑚玫红" },
    gradient: "from-rose-500 via-pink-600 to-red-600",
    accent:
      "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800",
  },
  "slate-midnight": {
    label: { vi: "Xám Đêm tối", en: "Midnight Slate", zh: "午夜岩灰" },
    gradient: "from-slate-700 via-slate-800 to-indigo-950",
    accent:
      "text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700",
  },
};
