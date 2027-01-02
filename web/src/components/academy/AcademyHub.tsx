"use client";

import type { AiResearchArticle } from "@/lib/academy";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Compass,
  BookOpen,
  Award,
  FileText,
  Microscope,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import AcademyRoadmapView from "@/components/academy/AcademyRoadmapView";
import AcademyCoursesView from "@/components/academy/AcademyCoursesView";
import AcademyBooksView from "@/components/academy/AcademyBooksView";
import AcademyPracticeView from "@/components/academy/AcademyPracticeView";
import AcademyArticlesView from "@/components/academy/AcademyArticlesView";
import AcademyAnatomyView from "@/components/academy/AcademyAnatomyView";
import AcademyTemplatesView from "@/components/academy/AcademyTemplatesView";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  ACADEMY_DICTIONARY_LINKS,
  type AcademySectionId,
} from "@/lib/dictionary-links";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import {
  ACADEMY_SECTIONS,
  ACADEMY_BOOKS,
  AI_RESEARCH_ARTICLES,
  PRACTICE_MCQ_BANK,
  REVIEWER2_FLAW_CASES,
  METHODOLOGY_FLASHCARDS,
  PRE_SUBMISSION_RUBRIC,
  pickAcademyTri,
} from "@/lib/academy";
import { getLmsCatalogCourses, loadAllLmsProgress } from "@/lib/lms";

const STORAGE_KEY = "rv_academy_progress_v1";

interface AcademyPersistedProgress {
  completedLessons: string[];
  solvedMcqIds: string[];
  solvedFlawIds: string[];
  masteredCardIds: string[];
  readArticleIds: string[];
  checkedRubricIds: string[];
}

const DEFAULT_PROGRESS: AcademyPersistedProgress = {
  completedLessons: [],
  solvedMcqIds: [],
  solvedFlawIds: [],
  masteredCardIds: [],
  readArticleIds: [],
  checkedRubricIds: [],
};

const SECTION_ICONS: Record<
  AcademySectionId,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  roadmap: Compass,
  courses: GraduationCap,
  books: BookOpen,
  practice: Award,
  articles: FileText,
  anatomy: Microscope,
  templates: ClipboardCheck,
};

const TOTAL_LMS_ITEMS = getLmsCatalogCourses("vi").reduce(
  (acc, c) => acc + c.itemsCount,
  0,
);

interface AcademyHubProps {
  initialSection?: AcademySectionId;
  showOverviewGrid?: boolean;
  initialCourseCode?: string;
  initialBookSlug?: string;
  initialArticle?: AiResearchArticle;
}

export default function AcademyHub({
  initialSection = "roadmap",
  showOverviewGrid = false,
  initialCourseCode,
  initialBookSlug,
  initialArticle,
}: AcademyHubProps) {
  const { lang, setLanguage, tx, localizePath } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [progress, setProgress] =
    useState<AcademyPersistedProgress>(DEFAULT_PROGRESS);
  const [lmsCompletedCount, setLmsCompletedCount] = useState<number>(0);

  const refreshLmsTelemetry = useCallback(() => {
    const all = loadAllLmsProgress();
    let count = 0;
    for (const classMap of Object.values(all)) {
      for (const rec of Object.values(classMap)) {
        if (rec.status === "COMPLETED") count++;
      }
    }
    setLmsCompletedCount(count);
  }, []);

  useEffect(() => {
    setIsDarkMode(initDocumentTheme());
    refreshLmsTelemetry();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setProgress({ ...DEFAULT_PROGRESS, ...parsed });
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }, [refreshLmsTelemetry]);

  const persistProgress = useCallback(
    (updater: (prev: AcademyPersistedProgress) => AcademyPersistedProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore quota issues
        }
        return next;
      });
    },
    [],
  );

  const toggleIdInList = useCallback(
    (field: keyof AcademyPersistedProgress, id: string) => {
      persistProgress((prev) => {
        const arr = prev[field];
        const exists = arr.includes(id);
        return {
          ...prev,
          [field]: exists ? arr.filter((x) => x !== id) : [...arr, id],
        };
      });
    },
    [persistProgress],
  );

  const addUniqueId = useCallback(
    (field: keyof AcademyPersistedProgress, id: string) => {
      persistProgress((prev) => {
        const arr = prev[field];
        if (arr.includes(id)) return prev;
        return { ...prev, [field]: [...arr, id] };
      });
    },
    [persistProgress],
  );

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setLanguage(mode);
  };

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    applyDocumentTheme(next, next ? "dark" : "light");
  };

  const activeMeta =
    ACADEMY_SECTIONS.find((s) => s.id === initialSection) ||
    ACADEMY_SECTIONS[0];

  const rubricScore = PRE_SUBMISSION_RUBRIC.reduce(
    (acc, item) =>
      progress.checkedRubricIds.includes(item.id) ? acc + item.weight : acc,
    0,
  );

  return (
    <div
      className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}
    >
      <div className="min-h-screen flex flex-col bg-[#f4f8fb] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <SiteHeader
          languageMode={lang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Hero & Live Progress Telemetry */}
        <section className="border-b border-slate-200 dark:border-slate-800/80 bg-[radial-gradient(ellipse_85%_75%_at_50%_-25%,rgba(16,185,129,0.16),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_85%_85%_at_50%_-25%,rgba(6,95,70,0.38),rgba(7,11,20,0))] px-4 sm:px-6 lg:px-8 pt-6 pb-5">
          <div className="w-full space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                  <GraduationCap size={14} />
                  <span>
                    {tx({
                      vi: "VNEconomics Research Academy · Học viện Phương pháp Nghiên cứu Khoa học Mở",
                      en: "VNEconomics Research Academy · Open Scientific Methodology Curriculum",
                      zh: "VNEconomics 科学研究院 · 开放式国际标准研究方法学院",
                    })}
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {showOverviewGrid
                    ? tx({
                        vi: "Học viện Phương pháp Nghiên cứu Khoa học Chuẩn Quốc tế",
                        en: "Scientific Research Methodology Academy",
                        zh: "科学研究方法与顶刊写作开放学院",
                      })
                    : pickAcademyTri(lang, activeMeta.title)}
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {showOverviewGrid
                    ? tx({
                        vi: "Không gian đào tạo bài bản kết nối 7 trụ cột: Lộ trình 4 cấp độ, 12 Khóa học mở LMS v2.2 (249 hoạt động), Thư viện 24 Sách kinh điển & Tủ sách Cá nhân, Ngân hàng Luyện tập Câu hỏi & Reviewer 2, Chuyên san Bài viết Học thuật, Giải phẫu X-Ray Bài báo Q1 và Bộ Mẫu biểu Bảo vệ Hội đồng.",
                        en: "Integrated scholarly training across 7 pillars: 4-tier Learning Paths, 12 Open LMS Courses (249 activities), 24 Seminal Books & Personal Bookshelf, Diagnostic MCQ & Flaw-Spotting Practice, Full-Text Method Essays, Q1 Paper X-Ray Anatomy, and Viva Defense Templates.",
                        zh: "一站式打通七大科研训练支柱：四阶学习路线、12 门 LMS 开放课程（249 项活动）、24 部经典专著与个人书架、选择题与审稿挑错题库、方法论深度专栏、Q1 论文逐段解剖及开题答辩模板。",
                      })
                    : pickAcademyTri(lang, activeMeta.subtitle)}
                </p>
              </div>

              {/* Live Learner Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0">
                <div className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">
                    {tx({ vi: "Hoạt động LMS", en: "LMS Items", zh: "LMS 进度" })}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                    {lmsCompletedCount}/{TOTAL_LMS_ITEMS}
                  </span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">
                    {tx({ vi: "Câu hỏi & Lỗi", en: "Quiz & Flaws", zh: "已攻克题目" })}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-amber-600 dark:text-amber-400">
                    {progress.solvedMcqIds.length +
                      progress.solvedFlawIds.length}
                    /{PRACTICE_MCQ_BANK.length + REVIEWER2_FLAW_CASES.length}
                  </span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">
                    {tx({ vi: "Flashcards", en: "Flashcards", zh: "已掌握闪卡" })}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-teal-600 dark:text-teal-400">
                    {progress.masteredCardIds.length}/
                    {METHODOLOGY_FLASHCARDS.length}
                  </span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">
                    {tx({ vi: "Rubric Nộp bài", en: "Readiness", zh: "自查完备度" })}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    {rubricScore}/100
                  </span>
                </div>
              </div>
            </div>

            {/* 7-Pillar Sub-Navigation Bar */}
            <nav
              aria-label={tx({
                vi: "Điều hướng các phân hệ Học viện",
                en: "Academy modules navigation",
                zh: "科学研究院子模块导航",
              })}
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              <Link
                href={localizePath("/hoc-vien")}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 border ${
                  showOverviewGrid
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400"
                }`}
              >
                <Sparkles size={13} />
                <span>
                  {tx({ vi: "Tổng quan", en: "Overview", zh: "学院总览" })}
                </span>
              </Link>

              {ACADEMY_SECTIONS.map((sec) => {
                const Icon = SECTION_ICONS[sec.id];
                const isActive = !showOverviewGrid && sec.id === initialSection;
                return (
                  <Link
                    key={sec.id}
                    href={localizePath(sec.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 border ${
                      isActive
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                        : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400"
                    }`}
                  >
                    <Icon size={13} />
                    <span>{pickAcademyTri(lang, sec.shortLabel)}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>

        {/* Main Content Workspace */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="w-full space-y-6">
            {/* Optional 7-Card Overview Cockpit on /hoc-vien root */}
            {showOverviewGrid && (
              <section className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  {ACADEMY_SECTIONS.map((sec) => {
                    const Icon = SECTION_ICONS[sec.id];
                    return (
                      <Link
                        key={sec.id}
                        href={localizePath(sec.href)}
                        className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-emerald-500 dark:hover:border-emerald-700 hover:shadow-md transition"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition">
                              <Icon size={18} />
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">
                              {pickAcademyTri(lang, sec.metricBadge)}
                            </span>
                          </div>
                          <h2 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition leading-snug">
                            {pickAcademyTri(lang, sec.shortLabel)}
                          </h2>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {pickAcademyTri(lang, sec.subtitle)}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          <span>
                            {tx({
                              vi: "Vào phân hệ",
                              en: "Enter module",
                              zh: "进入模块",
                            })}
                          </span>
                          <ArrowRight
                            size={14}
                            className="group-hover:translate-x-0.5 transition-transform"
                          />
                        </div>
                      </Link>
                    );
                  })}

                  {/* Summary Ecosystem Bridge Card (8th slot in 4x2 grid) */}
                  <div className="rounded-2xl border border-emerald-300/80 dark:border-emerald-800/80 bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-100 font-bold">
                        {tx({
                          vi: "Học Đi Đôi Với Hành",
                          en: "Learn -> Practice -> Publish",
                          zh: "理论学习 · 实验实训 · 顶刊发表",
                        })}
                      </span>
                      <h3 className="font-serif font-bold text-base leading-snug">
                        {tx({
                          vi: "Liên thông 100% với Từ điển 1.740+ mục từ & 7 Phòng Lab",
                          en: "100% Connected to 1,740+ Lexicon Terms & Interactive Labs",
                          zh: "与全站 1,740+ 方法术语词典及各大实验室深度打通",
                        })}
                      </h3>
                      <ul className="space-y-1 text-xs text-emerald-50">
                        <li className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} />
                          <span>
                            {ACADEMY_BOOKS.length}{" "}
                            {tx({
                              vi: "Sách giáo trình & Open-Access",
                              en: "Textbooks & Open-Access Monographs",
                              zh: "部权威教材与开放获取专著",
                            })}
                          </span>
                        </li>
                        <li className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} />
                          <span>
                            {AI_RESEARCH_ARTICLES.length}{" "}
                            {tx({
                              vi: "Chuyên khảo AI trong Nghiên cứu Khoa học",
                              en: "AI in Scientific Research Monographs",
                              zh: "篇 AI 科学研究方法深度专著",
                            })}
                          </span>
                        </li>
                      </ul>
                    </div>
                    <Link
                      href={localizePath("/hoc-vien/khoa-hoc/RESM01")}
                      className="px-3.5 py-2 rounded-xl bg-white text-emerald-800 text-xs font-bold inline-flex items-center justify-between hover:bg-emerald-50 transition"
                    >
                      <span>
                        {tx({
                          vi: "Bắt đầu Khóa #RESM01 Ngay",
                          en: "Start #RESM01 Course Now",
                          zh: "立即开启 #RESM01 核心课",
                        })}
                      </span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </section>
            )}

            {/* Linked Dictionary Concept Strip */}
            <DictionaryConceptStrip
              items={ACADEMY_DICTIONARY_LINKS[initialSection]}
              languageMode={lang}
              accent="emerald"
            />

            {/* Active Station View */}
            {initialSection === "roadmap" && <AcademyRoadmapView />}

            {initialSection === "courses" && (
              <Suspense fallback={null}>
                <AcademyCoursesView
                  initialCourseCode={initialCourseCode}
                  onLmsProgressChanged={refreshLmsTelemetry}
                />
              </Suspense>
            )}

            {initialSection === "books" && (
              <AcademyBooksView initialBookSlug={initialBookSlug} />
            )}

            {initialSection === "practice" && (
              <AcademyPracticeView
                solvedMcqIds={progress.solvedMcqIds}
                solvedFlawIds={progress.solvedFlawIds}
                masteredCardIds={progress.masteredCardIds}
                onRecordMcqCorrect={(id) => addUniqueId("solvedMcqIds", id)}
                onRecordFlawCorrect={(id) => addUniqueId("solvedFlawIds", id)}
                onToggleMasteredCard={(id) =>
                  toggleIdInList("masteredCardIds", id)
                }
              />
            )}

            {initialSection === "articles" && (
              <AcademyArticlesView
                initialArticle={initialArticle}
                readArticleIds={progress.readArticleIds}
                onToggleReadArticle={(id) =>
                  toggleIdInList("readArticleIds", id)
                }
              />
            )}

            {initialSection === "anatomy" && <AcademyAnatomyView />}

            {initialSection === "templates" && (
              <AcademyTemplatesView
                checkedRubricIds={progress.checkedRubricIds}
                onToggleRubricItem={(id) =>
                  toggleIdInList("checkedRubricIds", id)
                }
                onResetRubric={() =>
                  persistProgress((prev) => ({ ...prev, checkedRubricIds: [] }))
                }
              />
            )}
          </div>
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 py-6 bg-white/70 dark:bg-slate-950/70">
          <div className="w-full">
            <CcByLicenseNotice languageMode={lang} />
          </div>
        </footer>
      </div>
    </div>
  );
}
