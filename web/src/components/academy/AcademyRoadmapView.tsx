"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  GraduationCap,
  BookOpen,
  FlaskConical,
  Clock,
  RotateCcw,
  Target,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  LEARNING_PATHS,
  LEVEL_LABELS,
  COMPETENCY_DIAGNOSTIC_QUESTIONS,
  ACADEMY_COURSES,
  ACADEMY_BOOKS,
  getBookDisplayTitle,
  getBookDisplayAuthors,
  pickAcademyTri,
  type AcademyLevel,
} from "@/lib/academy";
import { LEGACY_COURSE_ID_TO_JOIN_CODE } from "@/lib/lms";

export default function AcademyRoadmapView() {
  const { lang, tx, localizePath } = useLanguage();
  const [selectedLevel, setSelectedLevel] = useState<AcademyLevel>("masters");
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [showDiagnostic, setShowDiagnostic] = useState<boolean>(true);

  const recommendedLevel = useMemo<AcademyLevel | null>(() => {
    const answeredKeys = Object.keys(diagAnswers);
    if (answeredKeys.length < COMPETENCY_DIAGNOSTIC_QUESTIONS.length) {
      return null;
    }
    const totals: Record<AcademyLevel, number> = {
      undergrad: 0,
      masters: 0,
      phd: 0,
      "q1-scholar": 0,
    };
    for (const q of COMPETENCY_DIAGNOSTIC_QUESTIONS) {
      const optIdx = diagAnswers[q.id];
      const opt = q.options[optIdx];
      if (opt) {
        totals.undergrad += opt.scoreByTrack.undergrad;
        totals.masters += opt.scoreByTrack.masters;
        totals.phd += opt.scoreByTrack.phd;
        totals["q1-scholar"] += opt.scoreByTrack["q1-scholar"];
      }
    }
    const ordered: AcademyLevel[] = ["undergrad", "masters", "phd", "q1-scholar"];
    return ordered.reduce((best, cur) =>
      totals[cur] > totals[best] ? cur : best,
    );
  }, [diagAnswers]);

  const activeTrack = useMemo(
    () =>
      LEARNING_PATHS.find((p) => p.id === selectedLevel) || LEARNING_PATHS[0],
    [selectedLevel],
  );

  const matchedCourses = useMemo(
    () =>
      ACADEMY_COURSES.filter((c) =>
        activeTrack.recommendedCourseIds.includes(c.id),
      ),
    [activeTrack],
  );

  const matchedBooks = useMemo(
    () =>
      ACADEMY_BOOKS.filter((b) =>
        activeTrack.recommendedBookIds.includes(b.id),
      ),
    [activeTrack],
  );

  return (
    <div className="space-y-6">
      {/* 1. Interactive Competency Diagnostic */}
      <section className="rounded-2xl border border-emerald-200/90 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {tx({
                  vi: "Chẩn đoán Nhanh 30 Giây: Chọn Đúng Lộ trình Nghiên cứu Của Bạn",
                  en: "30-Second Competency Diagnostic: Find Your Ideal Research Track",
                  zh: "30 秒科研能力诊断：精准匹配最适合您的进阶学习路线",
                })}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {tx({
                  vi: "Trả lời 3 câu hỏi ngắn để hệ thống gợi ý lộ trình học tập, khóa học và phòng Lab ưu tiên.",
                  en: "Answer 3 quick questions to unlock a personalized curriculum of courses, books, and interactive labs.",
                  zh: "回答 3 个简短问题，自动推荐最契合您当前阶段的课程、书单与实训实验室。",
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowDiagnostic((v) => !v)}
            className="px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/40 transition cursor-pointer"
          >
            {showDiagnostic
              ? tx({ vi: "Thu gọn chẩn đoán", en: "Collapse diagnostic", zh: "收起测评" })
              : tx({ vi: "Mở bài chẩn đoán", en: "Open diagnostic", zh: "展开能力测评" })}
          </button>
        </div>

        {showDiagnostic && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {COMPETENCY_DIAGNOSTIC_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-950/80 p-4 space-y-2.5"
                >
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                    {pickAcademyTri(lang, q.question)}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, idx) => {
                      const picked = diagAnswers[q.id] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setDiagAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition cursor-pointer ${
                            picked
                              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold shadow-2xs"
                              : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-800"
                          }`}
                        >
                          {pickAcademyTri(lang, opt.label)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {recommendedLevel && (
              <div className="rounded-xl border border-emerald-400/80 dark:border-emerald-700 bg-emerald-600 text-white p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-100 block">
                    {tx({
                      vi: "Kết quả Khuyến nghị Học thuật",
                      en: "Recommended Learning Track",
                      zh: "个性化学习路线推荐结果",
                    })}
                  </span>
                  <p className="text-sm sm:text-base font-bold">
                    {pickAcademyTri(lang, LEVEL_LABELS[recommendedLevel])}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLevel(recommendedLevel)}
                    className="px-3.5 py-2 rounded-lg bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50 transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                  >
                    <span>
                      {tx({
                        vi: "Áp dụng Lộ trình Này",
                        en: "Load This Track Below",
                        zh: "查看该推荐路线",
                      })}
                    </span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiagAnswers({})}
                    className="p-2 rounded-lg bg-emerald-700/80 hover:bg-emerald-800 text-emerald-100 transition cursor-pointer"
                    title={tx({ vi: "Làm lại", en: "Reset", zh: "重置测评" })}
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 2. Level Track Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {(["undergrad", "masters", "phd", "q1-scholar"] as AcademyLevel[]).map(
          (lvl) => {
            const isSelected = selectedLevel === lvl;
            const trackObj = LEARNING_PATHS.find((p) => p.id === lvl)!;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`text-left rounded-2xl p-4 border transition cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
                    : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300 dark:hover:border-emerald-800"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <GraduationCap size={12} />
                    <span>{lvl.toUpperCase()}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <Clock size={11} />
                    <span>
                      {trackObj.durationWeeks}{" "}
                      {trackObj.durationWeeks !== "Continuous"
                        ? tx({ vi: "tuần", en: "wks", zh: "周" })
                        : ""}
                    </span>
                  </span>
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                  {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
                </h3>
              </button>
            );
          },
        )}
      </div>

      {/* 3. Active Track Blueprint */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold">
              <Compass size={14} />
              <span>
                {tx({
                  vi: "Bản đồ Năng lực & Đầu ra Chuẩn mực",
                  en: "Track Profile & Target Deliverable",
                  zh: "路线定位与预期学术产出",
                })}
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {pickAcademyTri(lang, LEVEL_LABELS[activeTrack.id])}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">
                {tx({ vi: "Đối tượng: ", en: "Audience: ", zh: "适用人群：" })}
              </strong>
              {pickAcademyTri(lang, activeTrack.targetAudience)}
            </p>
            <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/70 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
              <strong className="font-bold">
                {tx({
                  vi: "Chuẩn đầu ra đạt được: ",
                  en: "Milestone Outcome: ",
                  zh: "核心达成目标：",
                })}
              </strong>
              {pickAcademyTri(lang, activeTrack.finalOutcome)}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
              <Target size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>
                {tx({
                  vi: "3 Năng lực Phương pháp Cốt lõi",
                  en: "3 Core Methodological Competencies",
                  zh: "三大核心方法论能力要求",
                })}
              </span>
            </div>
            <ul className="space-y-2">
              {activeTrack.coreSkills.map((sk, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <CheckCircle2
                    size={15}
                    className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                  />
                  <span>{pickAcademyTri(lang, sk)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Sequential Stage Cards */}
        <div className="space-y-4">
          <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white">
            {tx({
              vi: "Quy trình Thực thi Từng Chặng (Kết nối Học liệu & Phòng Lab)",
              en: "Step-by-Step Execution Milestones (Bridging Study & Interactive Labs)",
              zh: "分阶段实战推进里程碑（打通理论学习与交互实验室）",
            })}
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {activeTrack.steps.map((st) => (
              <div
                key={st.stepNumber}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-mono text-xs font-bold">
                      {tx({
                        vi: `CHẶNG 0${st.stepNumber}`,
                        en: `STAGE 0${st.stepNumber}`,
                        zh: `第 0${st.stepNumber} 阶段`,
                      })}
                    </span>
                  </div>
                  <h5 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                    {pickAcademyTri(lang, st.title)}
                  </h5>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickAcademyTri(lang, st.objective)}
                  </p>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {tx({ vi: "Sản phẩm: ", en: "Deliverable: ", zh: "阶段产出：" })}
                    </span>
                    {pickAcademyTri(lang, st.deliverable)}
                  </div>

                  {/* Linked Dictionary Concepts */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {st.dictionarySlugs.map((slug) => (
                      <GlossaryLink key={slug} slug={slug} label={slug} />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                  <Link
                    href={localizePath(st.academyActionHref)}
                    className="w-full px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-between transition"
                  >
                    <span>{pickAcademyTri(lang, st.academyActionLabel)}</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    href={localizePath(st.labHref)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center justify-between transition"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <FlaskConical size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="truncate">{pickAcademyTri(lang, st.labLabel)}</span>
                    </span>
                    <ArrowRight size={13} className="shrink-0" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Courses & Books for this Track */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <GraduationCap size={14} />
                {tx({
                  vi: "Khóa học Trọng tâm Cho Cấp độ Này",
                  en: "Recommended Academy Courses",
                  zh: "本阶段配套核心课程",
                })}
              </span>
              <Link
                href={localizePath("/hoc-vien/khoa-hoc")}
                className="text-xs font-semibold text-emerald-600 hover:underline"
              >
                {tx({ vi: "Xem tất cả ->", en: "View all ->", zh: "全部课程 ->" })}
              </Link>
            </div>
            <div className="space-y-2">
              {matchedCourses.map((c) => {
                const joinCode = LEGACY_COURSE_ID_TO_JOIN_CODE[c.id] || "RESM01";
                return (
                  <Link
                    key={c.id}
                    href={localizePath(`/hoc-vien/khoa-hoc/${joinCode}`)}
                    className="block p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 border border-slate-200/80 dark:border-slate-800 transition"
                  >
                    <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      #{joinCode} · {c.code}
                    </span>
                    <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                      {pickAcademyTri(lang, c.title)}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <BookOpen size={14} />
                {tx({
                  vi: "Sách Giáo trình & Kinh điển Khuyên Đọc",
                  en: "Essential Textbooks for This Track",
                  zh: "本阶段必读方法论专著",
                })}
              </span>
              <Link
                href={localizePath("/hoc-vien/sach")}
                className="text-xs font-semibold text-emerald-600 hover:underline"
              >
                {tx({ vi: "Mở Tủ sách ->", en: "Book library ->", zh: "进入书库 ->" })}
              </Link>
            </div>
            <div className="space-y-2">
              {matchedBooks.map((b) => (
                <Link
                  key={b.id}
                  href={localizePath(`/hoc-vien/sach/${b.id}`)}
                  className="block p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 border border-slate-200/80 dark:border-slate-800 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {getBookDisplayTitle(b, lang)}
                    </span>
                    {b.isOpenAccess && (
                      <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        OPEN
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {getBookDisplayAuthors(b, lang)} ({b.year}, {b.edition})
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
