import { buildResearchMethodsDemoSeed } from "./seeds/researchMethodsLmsSeed.ts";
import { buildBusinessStatsDemoSeed } from "./seeds/businessStatsLmsSeed.ts";
import { buildProbabilityStatisticsDemoSeed } from "./seeds/probabilityStatisticsLmsSeed.ts";
import { buildCriticalThinkingDemoSeed } from "./seeds/criticalThinkingLmsSeed.ts";
import { buildBigDataAnalyticsDemoSeed } from "./seeds/bigDataAnalyticsLmsSeed.ts";
import { buildAdvancedResearchLmsCourses } from "./advancedResearchCourses.ts";
import { LMS_CATALOG_META_EN, LMS_CATALOG_META_ZH } from "./catalogMetaI18n.ts";
import {
  localizeLmsClass,
  localizeLmsContent,
  type LmsTranslations,
} from "./lmsLocalize.ts";
import type {
  LmsAcademicLevel,
  LmsCatalogCourse,
  LmsCourseBundle,
  LmsRelatedLabBridge,
  LmsResearchCategoryId,
} from "./types.ts";

export type LmsLang = "vi" | "en" | "zh";

const FIXED_TIMESTAMP = "2026-01-01T00:00:00.000Z";

interface FoundationEnrichment {
  joinCode: string;
  categoryId: LmsResearchCategoryId;
  academicLevel: LmsAcademicLevel;
  credits: number;
  estimatedHours: number;
  dictionarySlugs: string[];
  relatedLabs: LmsRelatedLabBridge[];
  builder: (now?: string) => LmsCourseBundle;
}

const FOUNDATION_COURSES: FoundationEnrichment[] = [
  {
    joinCode: "RESM01",
    categoryId: "FOUNDATIONS_DESIGN",
    academicLevel: "undergrad",
    credits: 4,
    estimatedHours: 200,
    dictionarySlugs: [
      "research-proposal",
      "research-gap",
      "cronbachs-alpha",
      "exploratory-factor-analysis",
      "ordinary-least-squares-ols",
      "multicollinearity-vif",
      "heteroskedasticity",
    ],
    relatedLabs: [
      {
        href: "/mo-phong",
        label: {
          vi: "Lab Mô phỏng NCKH 8 Bước",
          en: "8-Step Research Simulation Lab",
          zh: "8 步科研全流程模拟实验室",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/tinh-co-mau",
        label: {
          vi: "Máy tính Cỡ mẫu G*Power",
          en: "G*Power Sample Size Calculator",
          zh: "G*Power 样本量计算器",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/kiem-toan-csv",
        label: {
          vi: "Lab Kiểm toán Dữ liệu CSV",
          en: "CSV Data Forensic Audit Lab",
          zh: "CSV 数据法医审计实验室",
        },
      },
    ],
    builder: buildResearchMethodsDemoSeed,
  },
  {
    joinCode: "STAT01",
    categoryId: "STATISTICS_DATA",
    academicLevel: "undergrad",
    credits: 2,
    estimatedHours: 100,
    dictionarySlugs: [
      "p-value",
      "confidence-interval",
      "central-limit-theorem-clt",
      "ordinary-least-squares-ols",
      "alternative-hypothesis",
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
        label: {
          vi: "Cây Quyết định 21 Kiểm định Thống kê",
          en: "21-Test Statistical Decision Tree",
          zh: "21 项统计检验决策树",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/tinh-co-mau",
        label: {
          vi: "Máy tính Lực Thống kê & Cỡ mẫu",
          en: "Statistical Power & Sample Size Lab",
          zh: "统计功效与样本量实验室",
        },
      },
      {
        href: "/data",
        label: {
          vi: "Kho 100+ Bộ Dữ liệu Mở",
          en: "100+ Open Research Datasets",
          zh: "100+ 开放科研数据库",
        },
      },
    ],
    builder: buildBusinessStatsDemoSeed,
  },
  {
    joinCode: "XSTK01",
    categoryId: "STATISTICS_DATA",
    academicLevel: "undergrad",
    credits: 2,
    estimatedHours: 100,
    dictionarySlugs: [
      "central-limit-theorem-clt",
      "bayesian-inference-paradigm",
      "p-value",
      "confidence-interval",
      "directional-hypothesis",
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
        label: {
          vi: "Cây Quyết định Chọn Kiểm định",
          en: "Statistical Test Selector Tree",
          zh: "统计检验方法选择树",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/tinh-co-mau",
        label: {
          vi: "Phòng Lab Lực Thống kê",
          en: "Power Analysis Calculator",
          zh: "统计功效分析计算器",
        },
      },
    ],
    builder: buildProbabilityStatisticsDemoSeed,
  },
  {
    joinCode: "CRIT01",
    categoryId: "FOUNDATIONS_DESIGN",
    academicLevel: "undergrad",
    credits: 2,
    estimatedHours: 100,
    dictionarySlugs: [
      "popper-s-falsifiability-criterion",
      "positivism",
      "internal-validity",
      "external-validity",
      "construct-validity",
    ],
    relatedLabs: [
      {
        href: "/hoc-vien/luyen-tap",
        label: {
          vi: "Phòng Bắt lỗi Bản thảo Reviewer 2",
          en: "Reviewer-2 Manuscript Flaw Spotter",
          zh: "审稿人方法论挑错实训室",
        },
      },
      {
        href: "/phuong-phap-nghien-cuu/so-do-dag",
        label: {
          vi: "Phòng Lab Tư duy Nhân quả DAG",
          en: "Causal Reasoning DAG Lab",
          zh: "因果推理 DAG 实验室",
        },
      },
    ],
    builder: buildCriticalThinkingDemoSeed,
  },
  {
    joinCode: "BIGD01",
    categoryId: "STATISTICS_DATA",
    academicLevel: "masters",
    credits: 3,
    estimatedHours: 150,
    dictionarySlugs: [
      "logistic-regression",
      "principal-component-analysis-pca",
      "k-fold-stratified-cross-validation",
      "ordinary-least-squares-ols",
      "multicollinearity-vif",
    ],
    relatedLabs: [
      {
        href: "/phuong-phap-nghien-cuu/kiem-toan-csv",
        label: {
          vi: "Lab Kiểm toán & Khám phá Dữ liệu CSV",
          en: "CSV Data Audit & Diagnostics Lab",
          zh: "CSV 数据诊断与法医审计实验室",
        },
      },
      {
        href: "/data",
        label: {
          vi: "Kho Dữ liệu Mở Kinh tế & Kinh doanh",
          en: "Open Economics & Business Datasets",
          zh: "经济与商业开放数据集",
        },
      },
    ],
    builder: buildBigDataAnalyticsDemoSeed,
  },
];

export const FOUNDATION_JOIN_CODES = new Set(
  FOUNDATION_COURSES.map((c) => c.joinCode),
);

export const LEGACY_COURSE_ID_TO_JOIN_CODE: Record<string, string> = {
  "course-foundations-design": "FNDN01",
  "course-survey-pls-sem": "Q1SEM1",
  "course-causal-econometrics": "CAUS01",
  "course-experimental-design": "EXPD01",
  "course-qualitative-gioia": "QUAL01",
  "course-slr-prisma": "SLRP01",
  "course-q1-publishing-rr": "PUBQ01",
};

export const LMS_COURSE_JOIN_CODES: string[] = [
  "RESM01",
  "FNDN01",
  "STAT01",
  "XSTK01",
  "CRIT01",
  "BIGD01",
  "Q1SEM1",
  "SLRP01",
  "CAUS01",
  "EXPD01",
  "QUAL01",
  "PUBQ01",
];

function buildEnrichedFoundationBundles(): LmsCourseBundle[] {
  return FOUNDATION_COURSES.map((fc) => {
    const raw = fc.builder(FIXED_TIMESTAMP);
    return {
      ...raw,
      lmsClass: {
        ...raw.lmsClass,
        categoryId: fc.categoryId,
        academicLevel: fc.academicLevel,
        credits: fc.credits,
        estimatedHours: fc.estimatedHours,
        dictionarySlugs: fc.dictionarySlugs,
        relatedLabs: fc.relatedLabs,
      },
    };
  });
}

const cachedFoundationRaw: LmsCourseBundle[] = buildEnrichedFoundationBundles();

function getMetaDict(lang: LmsLang): LmsTranslations | null {
  if (lang === "en") return LMS_CATALOG_META_EN;
  if (lang === "zh") return LMS_CATALOG_META_ZH;
  return null;
}

function toCatalogEntry(bundle: LmsCourseBundle): LmsCatalogCourse {
  const publishedModules = bundle.modules.filter((m) => m.isPublished);
  const publishedItems = bundle.items.filter((i) => i.isPublished);
  return {
    ...bundle.lmsClass,
    modulesCount: publishedModules.length,
    itemsCount: publishedItems.length,
    quizzesCount: publishedItems.filter((i) => i.itemType === "PRACTICE_QUIZ")
      .length,
    flashcardsCount: publishedItems.filter((i) => i.itemType === "FLASHCARDS")
      .length,
    assignmentsCount: publishedItems.filter((i) => i.itemType === "ASSIGNMENT")
      .length,
  };
}

/**
 * Returns all 12 VNEconomics LMS v2.2 Open Free Courses synchronously localized for `vi`, `en`, or `zh`.
 * Ordered pedagogically from Undergraduate Foundations -> Master's -> Doctoral -> Scopus Q1.
 */
export function getLmsCatalogCourses(lang: LmsLang = "vi"): LmsCatalogCourse[] {
  const metaDict = getMetaDict(lang);
  const foundationCatalog = cachedFoundationRaw.map((b) => {
    const entry = toCatalogEntry(b);
    return metaDict ? localizeLmsClass(entry, metaDict) : entry;
  });

  const advancedCatalog = buildAdvancedResearchLmsCourses(
    lang,
    FIXED_TIMESTAMP,
  ).map(toCatalogEntry);

  const byCode = new Map<string, LmsCatalogCourse>();
  for (const c of [...foundationCatalog, ...advancedCatalog]) {
    byCode.set(c.joinCode.toUpperCase(), c);
  }

  return LMS_COURSE_JOIN_CODES.map((code) => byCode.get(code)!).filter(Boolean);
}

export function resolveJoinCode(codeOrLegacyId: string): string | null {
  const trimmed = (codeOrLegacyId || "").trim();
  if (!trimmed) return null;
  if (LEGACY_COURSE_ID_TO_JOIN_CODE[trimmed]) {
    return LEGACY_COURSE_ID_TO_JOIN_CODE[trimmed];
  }
  const upper = trimmed.toUpperCase();
  if (LMS_COURSE_JOIN_CODES.includes(upper)) {
    return upper;
  }
  const byClassId = cachedFoundationRaw.find((b) => b.lmsClass.id === trimmed);
  if (byClassId) return byClassId.lmsClass.joinCode.toUpperCase();
  return null;
}

/**
 * Returns a course bundle synchronously.
 * - For all 7 advanced courses (`FNDN01`..`PUBQ01`), 100% of items are localized synchronously in VI/EN/ZH.
 * - For the 5 foundation courses (`RESM01`, `STAT01`, `XSTK01`, `CRIT01`, `BIGD01`), `vi` is 100% native,
 *   while `en`/`zh` class & syllabus metadata are localized synchronously and full item dictionary can be passed via `fullDict`.
 */
export function getLmsCourseBundleSync(
  codeOrLegacyId: string,
  lang: LmsLang = "vi",
  fullDict?: LmsTranslations | null,
): LmsCourseBundle | null {
  const code = resolveJoinCode(codeOrLegacyId);
  if (!code) return null;

  if (FOUNDATION_JOIN_CODES.has(code)) {
    const found = cachedFoundationRaw.find(
      (b) => b.lmsClass.joinCode.toUpperCase() === code,
    );
    if (!found) return null;
    if (lang === "vi") return found;
    const dict = fullDict || getMetaDict(lang);
    return localizeLmsContent(found, dict, lang);
  }

  const adv = buildAdvancedResearchLmsCourses(lang, FIXED_TIMESTAMP).find(
    (b) => b.lmsClass.joinCode.toUpperCase() === code,
  );
  return adv || null;
}

const clientI18nCache = new Map<string, LmsTranslations>();

/**
 * Loads full chapter/lecture/quiz translation JSON (`/data/lms-i18n/<CODE>.<lang>.json`)
 * on client for foundation courses when `lang` is `en` or `zh`.
 */
export async function fetchFoundationCourseDict(
  joinCode: string,
  lang: LmsLang,
): Promise<LmsTranslations | null> {
  const code = joinCode.trim().toUpperCase();
  if (lang === "vi" || !FOUNDATION_JOIN_CODES.has(code)) return null;

  const cacheKey = `${code}.${lang}`;
  if (clientI18nCache.has(cacheKey)) {
    return clientI18nCache.get(cacheKey)!;
  }

  try {
    const res = await fetch(`/data/lms-i18n/${code}.${lang}.json`);
    if (!res.ok) return getMetaDict(lang);
    const json = (await res.json()) as Record<string, string>;
    const merged: LmsTranslations = {
      ...(getMetaDict(lang) || {}),
      ...json,
    };
    clientI18nCache.set(cacheKey, merged);
    return merged;
  } catch {
    return getMetaDict(lang);
  }
}
