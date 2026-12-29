"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  GraduationCap,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  ExternalLink,
  ArrowRight,
  Sparkles,
  BookOpen,
  Globe,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  ACADEMY_COURSES,
  EXTERNAL_OPEN_COURSES,
  LEVEL_LABELS,
  PARADIGM_LABELS,
  pickAcademyTri,
  type AcademyParadigm,
} from "@/lib/academy";

interface AcademyCoursesViewProps {
  completedLessons: string[];
  onToggleLessonComplete: (lessonId: string) => void;
}

export default function AcademyCoursesView({
  completedLessons,
  onToggleLessonComplete,
}: AcademyCoursesViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const searchParams = useSearchParams();

  const [paradigmFilter, setParadigmFilter] = useState<AcademyParadigm | "all">("all");
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    ACADEMY_COURSES[0].id,
  );
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(0);

  useEffect(() => {
    const qCourse = searchParams?.get("course");
    if (qCourse && ACADEMY_COURSES.some((c) => c.id === qCourse)) {
      setSelectedCourseId(qCourse);
      setSelectedModuleIdx(0);
    }
  }, [searchParams]);

  const filteredCourses = useMemo(
    () =>
      ACADEMY_COURSES.filter(
        (c) => paradigmFilter === "all" || c.paradigm === paradigmFilter,
      ),
    [paradigmFilter],
  );

  const activeCourse = useMemo(
    () =>
      ACADEMY_COURSES.find((c) => c.id === selectedCourseId) ||
      filteredCourses[0] ||
      ACADEMY_COURSES[0],
    [selectedCourseId, filteredCourses],
  );

  const activeLesson =
    activeCourse.modules[selectedModuleIdx] || activeCourse.modules[0];
  const isLessonDone = completedLessons.includes(activeLesson.id);

  const filteredExternal = useMemo(
    () =>
      EXTERNAL_OPEN_COURSES.filter(
        (c) => paradigmFilter === "all" || c.paradigm === paradigmFilter,
      ),
    [paradigmFilter],
  );

  return (
    <div className="space-y-8">
      {/* Paradigm Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setParadigmFilter("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
            paradigmFilter === "all"
              ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400"
          }`}
        >
          {tx({
            vi: `Tất cả Khóa học (${ACADEMY_COURSES.length})`,
            en: `All Courses (${ACADEMY_COURSES.length})`,
            zh: `全部核心课程 (${ACADEMY_COURSES.length})`,
          })}
        </button>
        {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setParadigmFilter(p)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              paradigmFilter === p
                ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400"
            }`}
          >
            {pickAcademyTri(lang, PARADIGM_LABELS[p])}
          </button>
        ))}
      </div>

      {/* Main Split Interactive Classroom */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Course Selector List */}
        <div className="xl:col-span-4 space-y-3">
          {filteredCourses.map((course) => {
            const doneCount = course.modules.filter((m) =>
              completedLessons.includes(m.id),
            ).length;
            const pct = Math.round((doneCount / course.modules.length) * 100);
            const isSelected = course.id === activeCourse.id;

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => {
                  setSelectedCourseId(course.id);
                  setSelectedModuleIdx(0);
                }}
                className={`w-full text-left rounded-2xl p-4 border transition cursor-pointer space-y-2.5 ${
                  isSelected
                    ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
                    : "border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 hover:border-emerald-300 dark:hover:border-emerald-800"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-mono text-[11px] font-bold">
                    {course.code}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Clock size={11} />
                    <span>
                      {course.estimatedHours}h · {course.modules.length}{" "}
                      {tx({ vi: "bài", en: "lessons", zh: "讲" })}
                    </span>
                  </span>
                </div>

                <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                  {pickAcademyTri(lang, course.title)}
                </h3>

                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{pickAcademyTri(lang, LEVEL_LABELS[course.level])}</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {doneCount}/{course.modules.length} ({pct}%)
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Lecture Studio */}
        <div className="xl:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6 shadow-xs">
          {/* Course Header */}
          <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-mono text-xs font-bold">
                {activeCourse.code}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                {pickAcademyTri(lang, PARADIGM_LABELS[activeCourse.paradigm])}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                {pickAcademyTri(lang, LEVEL_LABELS[activeCourse.level])}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {pickAcademyTri(lang, activeCourse.title)}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {pickAcademyTri(lang, activeCourse.subtitle)}
            </p>
          </div>

          {/* Module Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeCourse.modules.map((mod, idx) => {
              const modDone = completedLessons.includes(mod.id);
              const isCurr = idx === selectedModuleIdx;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleIdx(idx)}
                  className={`text-left p-3 rounded-xl border transition cursor-pointer flex items-start gap-2.5 ${
                    isCurr
                      ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
                >
                  {modDone ? (
                    <CheckCircle2
                      size={16}
                      className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                  ) : (
                    <Circle
                      size={16}
                      className="text-slate-400 dark:text-slate-600 shrink-0 mt-0.5"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {tx({
                        vi: `Học phần 0${mod.lessonNumber} · ${mod.durationMin} phút`,
                        en: `Module 0${mod.lessonNumber} · ${mod.durationMin} min`,
                        zh: `第 0${mod.lessonNumber} 讲 · ${mod.durationMin} 分钟`,
                      })}
                    </div>
                    <div className="text-xs font-bold leading-snug line-clamp-2 mt-0.5">
                      {pickAcademyTri(lang, mod.title)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Lesson Content */}
          <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {tx({
                    vi: `Bài giảng 0${activeLesson.lessonNumber} / 0${activeCourse.modules.length}`,
                    en: `Lesson 0${activeLesson.lessonNumber} of 0${activeCourse.modules.length}`,
                    zh: `第 0${activeLesson.lessonNumber} / 0${activeCourse.modules.length} 讲核心讲义`,
                  })}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {pickAcademyTri(lang, activeLesson.title)}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onToggleLessonComplete(activeLesson.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs ${
                  isLessonDone
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-emerald-500"
                }`}
              >
                <CheckCircle2 size={14} />
                <span>
                  {isLessonDone
                    ? tx({
                        vi: "Đã Hoàn thành Bài học",
                        en: "Lesson Completed",
                        zh: "已完成本讲",
                      })
                    : tx({
                        vi: "Đánh dấu Đã học xong",
                        en: "Mark Lesson Complete",
                        zh: "标记为已学完",
                      })}
                </span>
              </button>
            </div>

            {/* Core Lecture Synthesis */}
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-serif">
              {pickAcademyTri(lang, activeLesson.lectureSummary)}
            </p>

            {/* Golden Rule Box */}
            <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-slate-900 text-emerald-300 border border-slate-800 font-mono text-xs sm:text-[13px] overflow-x-auto">
              <span className="text-slate-400 uppercase text-[10px] block mb-1">
                {tx({
                  vi: "Quy tắc Chuẩn mực / Công thức Cốt lõi:",
                  en: "Methodological Golden Rule:",
                  zh: "方法学核心铁律 / 判定准则：",
                })}
              </span>
              <code>{activeLesson.goldenRule}</code>
            </div>

            {/* Key Takeaways */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Sparkles size={13} className="text-amber-500" />
                <span>
                  {tx({
                    vi: "Điểm Nhớ Thực chiến Khi Viết Luận án & Bài báo Q1",
                    en: "Actionable Takeaways for Theses & Q1 Manuscripts",
                    zh: "学位论文与顶刊写作实战要点",
                  })}
                </span>
              </h4>
              <ul className="space-y-2">
                {activeLesson.keyTakeaways.map((tk, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{pickAcademyTri(lang, tk)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Dictionary Readings + Interactive Lab Handoff */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <BookOpen size={12} />
                  {tx({
                    vi: "Thuật ngữ Từ điển cần đọc sâu:",
                    en: "Required Lexicon Concepts:",
                    zh: "本讲必读关联词典术语：",
                  })}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeLesson.dictionarySlugs.map((slug) => (
                    <GlossaryLink key={slug} slug={slug} label={slug} />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={localizePath(activeLesson.practiceLabHref)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition"
                >
                  <FlaskConical size={14} />
                  <span>{pickAcademyTri(lang, activeLesson.practiceLabLabel)}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Curated International Open Academic Courses (MIT OCW, Stanford, Harvard, Cochrane...) */}
      <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-emerald-700 dark:text-emerald-400">
              <Globe size={14} />
              <span>
                {tx({
                  vi: "Học liệu Mở Quốc tế Tuyển chọn",
                  en: "Vetted International Open Academic Courses",
                  zh: "精选国际名校开放式方法论课程（MOOC / OCW）",
                })}
              </span>
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {tx({
                vi: "8 Khóa học Mở Miễn phí từ MIT, Stanford, Harvard, Cochrane & OSF",
                en: "8 Free-to-Audit Open Courses from MIT, Stanford, Harvard, Cochrane & OSF",
                zh: "来自 MIT、斯坦福、哈佛、Cochrane 与开放科学中心的 8 门权威免费公开课",
              })}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {filteredExternal.map((ext) => (
            <a
              key={ext.id}
              href={ext.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 hover:border-emerald-400 dark:hover:border-emerald-700 hover:shadow-md transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 truncate">
                    {ext.institution}
                  </span>
                  <ExternalLink
                    size={13}
                    className="text-slate-400 group-hover:text-emerald-600 shrink-0"
                  />
                </div>
                <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition leading-snug">
                  {pickAcademyTri(lang, ext.title)}
                </h4>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {ext.instructors}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pickAcademyTri(lang, ext.highlight)}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold truncate">
                  {pickAcademyTri(lang, ext.accessNote)}
                </span>
                <GraduationCap size={14} className="text-emerald-600 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
