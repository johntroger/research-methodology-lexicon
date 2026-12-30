import { removeVietnameseTones } from "../vietnamese-normalizer.ts";
import { extractCourseCredits } from "./lmsHelpers.ts";
import type {
  LmsAcademicLevel,
  LmsCatalogCourse,
  LmsResearchCategoryId,
} from "./types.ts";

export type LmsCatalogEnrollFilter = "ALL" | "ENROLLED" | "NOT_ENROLLED";
export type LmsCatalogSortOption =
  | "RECOMMENDED"
  | "NAME"
  | "COURSE_CODE"
  | "ITEMS"
  | "CREDITS";

export interface LmsResearchCategoryMeta {
  id: LmsResearchCategoryId;
  label: { vi: string; en: string; zh: string };
  shortLabel: { vi: string; en: string; zh: string };
  dotClass: string;
  badgeClass: string;
}

export const LMS_RESEARCH_CATEGORIES: LmsResearchCategoryMeta[] = [
  {
    id: "FOUNDATIONS_DESIGN",
    label: {
      vi: "Triết lý, Thiết kế NCKH & Tư duy Phản biện",
      en: "Philosophy, Research Design & Critical Thinking",
      zh: "科学哲学、研究设计与批判性思维",
    },
    shortLabel: {
      vi: "Thiết kế NCKH & Tư duy",
      en: "Design & Critical Thinking",
      zh: "研究设计与批判思维",
    },
    dotClass: "bg-amber-500",
    badgeClass:
      "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  {
    id: "STATISTICS_DATA",
    label: {
      vi: "Xác suất, Thống kê & Phân tích Dữ liệu",
      en: "Probability, Statistics & Data Analytics",
      zh: "概率论、统计学与商业数据分析",
    },
    shortLabel: {
      vi: "Thống kê & Dữ liệu",
      en: "Statistics & Analytics",
      zh: "统计与数据分析",
    },
    dotClass: "bg-blue-500",
    badgeClass:
      "bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  {
    id: "SURVEY_SEM",
    label: {
      vi: "Thiết kế Khảo sát, Thang đo & CB-SEM / PLS-SEM",
      en: "Survey Design, Psychometrics & CB-SEM / PLS-SEM",
      zh: "问卷调查、心理测量与结构方程 (SEM)",
    },
    shortLabel: {
      vi: "Khảo sát & SEM",
      en: "Survey & SEM",
      zh: "问卷量表与 SEM",
    },
    dotClass: "bg-emerald-500",
    badgeClass:
      "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  {
    id: "CAUSAL_EXPERIMENTS",
    label: {
      vi: "Kinh tế lượng Nhân quả & Thực nghiệm KHXH",
      en: "Causal Econometrics & Social Experiments",
      zh: "因果计量经济学与社会科学实验",
    },
    shortLabel: {
      vi: "Nhân quả & Thực nghiệm",
      en: "Causal & Experiments",
      zh: "因果识别与实验",
    },
    dotClass: "bg-violet-500",
    badgeClass:
      "bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 border-violet-200 dark:border-violet-800",
  },
  {
    id: "QUALITATIVE_SLR",
    label: {
      vi: "Định tính Gioia, Tổng quan PRISMA & Meta-Analysis",
      en: "Qualitative Gioia, PRISMA SLR & Meta-Analysis",
      zh: "质性 Gioia、系统综述 PRISMA 与元分析",
    },
    shortLabel: {
      vi: "Định tính & SLR",
      en: "Qualitative & SLR",
      zh: "质性与系统综述",
    },
    dotClass: "bg-teal-500",
    badgeClass:
      "bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800",
  },
  {
    id: "Q1_PUBLISHING",
    label: {
      vi: "Viết Học thuật IMRaD & Công bố Scopus Q1",
      en: "IMRaD Academic Writing & Scopus Q1 Publishing",
      zh: "IMRaD 学术写作与 Scopus Q1 发表策略",
    },
    shortLabel: {
      vi: "Viết Bài & Xuất bản Q1",
      en: "Q1 Writing & R&R",
      zh: "顶刊写作与返修",
    },
    dotClass: "bg-rose-500",
    badgeClass:
      "bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800",
  },
];

export const LMS_ACADEMIC_LEVEL_META: Record<
  LmsAcademicLevel,
  {
    label: { vi: string; en: string; zh: string };
    shortLabel: { vi: string; en: string; zh: string };
    badgeClass: string;
  }
> = {
  undergrad: {
    label: {
      vi: "Đại học & Khóa luận Cử nhân",
      en: "Undergraduate & Honors Thesis",
      zh: "本科科研与毕业论文",
    },
    shortLabel: {
      vi: "Đại học",
      en: "Undergraduate",
      zh: "本科阶段",
    },
    badgeClass:
      "bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800",
  },
  masters: {
    label: {
      vi: "Cao học & Luận văn Thạc sĩ",
      en: "Master's Thesis",
      zh: "硕士学位论文",
    },
    shortLabel: {
      vi: "Thạc sĩ",
      en: "Master's",
      zh: "硕士阶段",
    },
    badgeClass:
      "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  },
  phd: {
    label: {
      vi: "Nghiên cứu sinh Tiến sĩ (PhD)",
      en: "Doctoral Dissertation (PhD)",
      zh: "博士学位论文 (PhD)",
    },
    shortLabel: {
      vi: "Tiến sĩ (PhD)",
      en: "PhD / Doctoral",
      zh: "博士阶段",
    },
    badgeClass:
      "bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  },
  "q1-scholar": {
    label: {
      vi: "Công bố Quốc tế Scopus Q1 / SSCI",
      en: "Scopus Q1 / SSCI Publication",
      zh: "Scopus Q1 / SSCI 顶刊发表",
    },
    shortLabel: {
      vi: "Công bố Q1",
      en: "Scopus Q1",
      zh: "Scopus Q1",
    },
    badgeClass:
      "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
};

export function getResearchCategoryMeta(
  id?: LmsResearchCategoryId,
): LmsResearchCategoryMeta {
  return (
    LMS_RESEARCH_CATEGORIES.find((c) => c.id === id) ||
    LMS_RESEARCH_CATEGORIES[0]
  );
}

export function normalizeSearchText(raw: string): string {
  return removeVietnameseTones((raw || "").toLowerCase()).trim();
}

export interface LmsCatalogFilterState {
  search: string;
  categories: LmsResearchCategoryId[];
  level: LmsAcademicLevel | "ALL";
  enrollFilter: LmsCatalogEnrollFilter;
  credits: number | null;
  sort: LmsCatalogSortOption;
}

export function matchesCatalogSearch(
  course: LmsCatalogCourse,
  rawQuery: string,
): boolean {
  const q = normalizeSearchText(rawQuery);
  if (!q) return true;
  const hay = normalizeSearchText(
    [
      course.title,
      course.joinCode,
      course.courseId,
      course.description,
      course.semester,
      course.syllabus?.instructorName || "",
      ...(course.dictionarySlugs || []),
    ].join(" "),
  );
  return q
    .split(/\s+/)
    .filter(Boolean)
    .every((tok) => hay.includes(tok));
}

export function filterAndSortLmsCatalog(
  courses: LmsCatalogCourse[],
  state: LmsCatalogFilterState,
  enrolledClassIds: Set<string>,
): LmsCatalogCourse[] {
  const filtered = courses.filter((c) => {
    if (!matchesCatalogSearch(c, state.search)) return false;
    if (
      state.categories.length > 0 &&
      (!c.categoryId || !state.categories.includes(c.categoryId))
    ) {
      return false;
    }
    if (state.level !== "ALL" && c.academicLevel !== state.level) {
      return false;
    }
    const isEnr = enrolledClassIds.has(c.id);
    if (state.enrollFilter === "ENROLLED" && !isEnr) return false;
    if (state.enrollFilter === "NOT_ENROLLED" && isEnr) return false;
    if (state.credits !== null) {
      const cr = extractCourseCredits(c);
      if (cr !== state.credits) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (state.sort === "NAME") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (state.sort === "COURSE_CODE") {
    sorted.sort((a, b) => a.joinCode.localeCompare(b.joinCode));
  } else if (state.sort === "ITEMS") {
    sorted.sort((a, b) => b.itemsCount - a.itemsCount);
  } else if (state.sort === "CREDITS") {
    sorted.sort(
      (a, b) =>
        (extractCourseCredits(b) ?? 0) - (extractCourseCredits(a) ?? 0) ||
        b.itemsCount - a.itemsCount,
    );
  }
  return sorted;
}

export interface LmsCatalogFacets {
  categories: Record<LmsResearchCategoryId, number>;
  levels: Record<LmsAcademicLevel, number>;
  enroll: { ENROLLED: number; NOT_ENROLLED: number };
  credits: Array<{ credits: number; count: number }>;
}

export function computeLmsCatalogFacets(
  courses: LmsCatalogCourse[],
  state: LmsCatalogFilterState,
  enrolledClassIds: Set<string>,
): LmsCatalogFacets {
  const catCounts: Record<LmsResearchCategoryId, number> = {
    FOUNDATIONS_DESIGN: 0,
    STATISTICS_DATA: 0,
    SURVEY_SEM: 0,
    CAUSAL_EXPERIMENTS: 0,
    QUALITATIVE_SLR: 0,
    Q1_PUBLISHING: 0,
  };
  for (const cat of LMS_RESEARCH_CATEGORIES) {
    catCounts[cat.id] = filterAndSortLmsCatalog(
      courses,
      { ...state, categories: [cat.id] },
      enrolledClassIds,
    ).length;
  }

  const levelCounts: Record<LmsAcademicLevel, number> = {
    undergrad: 0,
    masters: 0,
    phd: 0,
    "q1-scholar": 0,
  };
  for (const lvl of ["undergrad", "masters", "phd", "q1-scholar"] as const) {
    levelCounts[lvl] = filterAndSortLmsCatalog(
      courses,
      { ...state, level: lvl },
      enrolledClassIds,
    ).length;
  }

  const enrolledCount = filterAndSortLmsCatalog(
    courses,
    { ...state, enrollFilter: "ENROLLED" },
    enrolledClassIds,
  ).length;
  const notEnrolledCount = filterAndSortLmsCatalog(
    courses,
    { ...state, enrollFilter: "NOT_ENROLLED" },
    enrolledClassIds,
  ).length;

  const creditSet = new Set<number>();
  for (const c of courses) {
    const cr = extractCourseCredits(c);
    if (cr !== null) creditSet.add(cr);
  }
  const creditFacets = [...creditSet]
    .sort((a, b) => a - b)
    .map((cr) => ({
      credits: cr,
      count: filterAndSortLmsCatalog(
        courses,
        { ...state, credits: cr },
        enrolledClassIds,
      ).length,
    }));

  return {
    categories: catCounts,
    levels: levelCounts,
    enroll: { ENROLLED: enrolledCount, NOT_ENROLLED: notEnrolledCount },
    credits: creditFacets,
  };
}
