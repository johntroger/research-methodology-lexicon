"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  HelpCircle,
  Layers,
  Lock,
  Megaphone,
  MessageSquare,
  PanelLeft,
  PanelRight,
  Pin,
  Send,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { renderAcademicInline } from "@/components/FormattedAcademicText";
import { useLanguage } from "@/lib/i18n";
import {
  FOUNDATION_JOIN_CODES,
  LMS_COVER_THEMES,
  addClassNoteOrQa,
  computeClassProgressStats,
  computeCourseBadges,
  computeWeightedCourseGrade,
  enrollInLmsCourse,
  fetchFoundationCourseDict,
  getEffectiveSyllabus,
  getLmsCourseBundleSync,
  isItemLockedByPrerequisite,
  loadClassNotesAndQa,
  loadClassProgressMap,
  loadLearnerProfile,
  parseDocumentPreviewUrl,
  parseVideoEmbedUrl,
  saveLearnerProfile,
  saveLmsItemProgress,
  type LmsCourseBundle,
  type LmsItem,
  type LmsItemType,
  type LmsLearnerProfile,
  type LmsProgressRecord,
  type LmsQaPost,
  type LmsTranslations,
} from "@/lib/lms";
import LmsRichContent from "./LmsRichContent";
import LmsFlashcardDeck from "./LmsFlashcardDeck";
import LmsPracticeQuizPlayer from "./LmsPracticeQuizPlayer";
import LmsCertificateModal from "./LmsCertificateModal";

type ClassSubTab =
  | "COURSE"
  | "SYLLABUS"
  | "GRADES"
  | "WRONG_BOOK"
  | "ANNOUNCEMENTS"
  | "NOTES";

const ITEM_STYLE: Record<
  LmsItemType,
  {
    Icon: React.ComponentType<{ className?: string }>;
    iconBg: string;
    label: { vi: string; en: string; zh: string };
  }
> = {
  ARTICLE: {
    Icon: BookOpen,
    iconBg: "bg-blue-600 text-white",
    label: { vi: "Bài giảng", en: "Lecture", zh: "讲义" },
  },
  DOCUMENT: {
    Icon: FileText,
    iconBg: "bg-sky-600 text-white",
    label: { vi: "Học liệu OER", en: "OER Document", zh: "开放资料" },
  },
  VIDEO: {
    Icon: Video,
    iconBg: "bg-rose-600 text-white",
    label: { vi: "Video", en: "Video", zh: "视频" },
  },
  FLASHCARDS: {
    Icon: Layers,
    iconBg: "bg-amber-500 text-white",
    label: { vi: "Flashcards", en: "Flashcards", zh: "闪卡" },
  },
  PRACTICE_QUIZ: {
    Icon: HelpCircle,
    iconBg: "bg-indigo-600 text-white",
    label: { vi: "Quiz tính giờ", en: "Timed Quiz", zh: "计时测验" },
  },
  ASSIGNMENT: {
    Icon: ClipboardCheck,
    iconBg: "bg-emerald-600 text-white",
    label: { vi: "Bài tập Rubric", en: "Rubric Assignment", zh: "实训作业" },
  },
};

interface LmsClassroomViewProps {
  joinCode: string;
  onBackToCatalog?: () => void;
  onProgressUpdated?: () => void;
}

export default function LmsClassroomView({
  joinCode,
  onBackToCatalog,
  onProgressUpdated,
}: LmsClassroomViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const cleanCode = joinCode.trim().toUpperCase();

  const [fullDict, setFullDict] = useState<LmsTranslations | null>(null);
  const [progressMap, setProgressMap] = useState<
    Record<string, LmsProgressRecord>
  >({});
  const [learner, setLearner] = useState<LmsLearnerProfile>(() =>
    loadLearnerProfile(),
  );
  const [notes, setNotes] = useState<LmsQaPost[]>([]);

  const [classSubTab, setClassSubTab] = useState<ClassSubTab>("COURSE");
  const [selectedItemId, setSelectedItemId] = useState<string>("");
  const [activeTopicId, setActiveTopicId] = useState<string>("");
  const [showLeftDrawer, setShowLeftDrawer] = useState(true);
  const [showRightDrawer, setShowRightDrawer] = useState(true);
  const [toast, setToast] = useState("");

  // Assignment form state
  const [assignUrl, setAssignUrl] = useState("");
  const [assignNote, setAssignNote] = useState("");
  const [assignSelfScore, setAssignSelfScore] = useState<string>("8.5");

  // Note input
  const [noteInput, setNoteInput] = useState("");

  // Modals
  const [certOpen, setCertOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profName, setProfName] = useState("");
  const [profCode, setProfCode] = useState("");
  const [profInst, setProfInst] = useState("");

  const showToastMsg = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((c) => (c === msg ? "" : c)), 2800);
  };

  // Load async full dictionary for foundation courses when lang === "en" | "zh"
  useEffect(() => {
    let active = true;
    if (lang === "vi" || !FOUNDATION_JOIN_CODES.has(cleanCode)) {
      setFullDict(null);
      return;
    }
    fetchFoundationCourseDict(cleanCode, lang).then((d) => {
      if (active) setFullDict(d);
    });
    return () => {
      active = false;
    };
  }, [cleanCode, lang]);

  const bundle: LmsCourseBundle | null = useMemo(
    () => getLmsCourseBundleSync(cleanCode, lang, fullDict),
    [cleanCode, lang, fullDict],
  );

  // Hydrate enrollment, progress, profile & notes from localStorage
  useEffect(() => {
    if (!bundle) return;
    enrollInLmsCourse(bundle.lmsClass.id, bundle.lmsClass.joinCode);
    setProgressMap(loadClassProgressMap(bundle.lmsClass.id));
    setNotes(loadClassNotesAndQa(bundle.lmsClass.id));
    const p = loadLearnerProfile();
    setLearner(p);
    setProfName(p.fullName);
    setProfCode(p.studentCode);
    setProfInst(p.institution);
    setActiveTopicId((prev) =>
      prev && bundle.modules.some((m) => m.id === prev)
        ? prev
        : bundle.modules[0]?.id || "",
    );
    setSelectedItemId("");
    setClassSubTab("COURSE");
  }, [bundle?.lmsClass.id]);

  // Sync assignment fields when opening an assignment
  useEffect(() => {
    if (!selectedItemId) return;
    const pr = progressMap[selectedItemId];
    setAssignUrl(pr?.payload?.submissionUrl || "");
    setAssignNote(pr?.payload?.submissionNote || "");
    setAssignSelfScore(
      pr?.score !== null && pr?.score !== undefined
        ? String(pr.score)
        : pr?.payload?.selfRubricScore !== undefined
          ? String(pr.payload.selfRubricScore)
          : "8.5",
    );
  }, [selectedItemId, progressMap]);

  if (!bundle) {
    return (
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
        <div className="text-base font-bold text-slate-900 dark:text-white">
          {tx({
            vi: `Không tìm thấy khóa học mã #${cleanCode}`,
            en: `Course #${cleanCode} not found`,
            zh: `未找到代码为 #${cleanCode} 的课程`,
          })}
        </div>
        <Link
          href={localizePath("/hoc-vien/khoa-hoc")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>
            {tx({
              vi: "Quay lại Danh mục Khóa học Mở",
              en: "Back to Open Course Catalog",
              zh: "返回公开课程目录",
            })}
          </span>
        </Link>
      </div>
    );
  }

  const { lmsClass, modules, items, announcements } = bundle;
  const publishedItems = items.filter((i) => i.isPublished);
  const selectedItem =
    publishedItems.find((i) => i.id === selectedItemId) || null;
  const selectedIdx = selectedItem
    ? publishedItems.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const effectiveSyllabus = getEffectiveSyllabus(lmsClass.syllabus);
  const classStats = computeClassProgressStats(publishedItems, progressMap);
  const weightedGrade = computeWeightedCourseGrade(
    publishedItems,
    progressMap,
    lmsClass.syllabus,
  );
  const badges = computeCourseBadges(publishedItems, progressMap);

  const gradedItems = publishedItems.filter(
    (i) => i.itemType === "PRACTICE_QUIZ" || i.itemType === "ASSIGNMENT",
  );

  // Build Wrong-Answer Notebook entries
  const wrongNotebookEntries = publishedItems.flatMap((it) => {
    if (it.itemType !== "PRACTICE_QUIZ") return [];
    const wrongIds = progressMap[it.id]?.payload?.wrongQuestionIds || [];
    if (wrongIds.length === 0) return [];
    const wrongSet = new Set(wrongIds);
    return (it.config?.questions || [])
      .filter((q) => wrongSet.has(q.id))
      .map((q) => {
        let answerHint = q.sampleAnswer || "";
        if (!answerHint && q.options && q.correctOptionIds?.length) {
          const cs = new Set(q.correctOptionIds);
          answerHint = q.options
            .filter((o) => cs.has(o.id))
            .map((o) => o.text)
            .join("; ");
        }
        return {
          itemId: it.id,
          itemTitle: it.title,
          questionContent: q.content,
          answerHint,
          explanation: q.explanation || "",
        };
      });
  });

  const upsertProgress = (rec: LmsProgressRecord) => {
    setProgressMap((prev) => ({ ...prev, [rec.itemId]: rec }));
    onProgressUpdated?.();
  };

  const handleToggleComplete = (item: LmsItem) => {
    const cur = progressMap[item.id]?.status === "COMPLETED";
    const nextStatus = cur ? "IN_PROGRESS" : "COMPLETED";
    const saved = saveLmsItemProgress({
      classId: lmsClass.id,
      joinCode: lmsClass.joinCode,
      itemId: item.id,
      status: nextStatus,
    });
    upsertProgress(saved);
    showToastMsg(
      nextStatus === "COMPLETED"
        ? tx({
            vi: "Đã đánh dấu hoàn thành ✓",
            en: "Marked as completed ✓",
            zh: "已标记为完成 ✓",
          })
        : tx({
            vi: "Đã chuyển về trạng thái đang học.",
            en: "Marked as in progress.",
            zh: "已取消完成标记。",
          }),
    );
  };

  const handleSelectItemSafe = (item: LmsItem) => {
    const lock = isItemLockedByPrerequisite(item, publishedItems, progressMap);
    if (lock.locked) {
      showToastMsg(
        tx({
          vi: `Cần hoàn thành "${lock.requiredTitle}" trước khi mở mục này.`,
          en: `Complete "${lock.requiredTitle}" first to unlock this activity.`,
          zh: `请先完成“${lock.requiredTitle}”以解锁此活动。`,
        }),
      );
      return;
    }
    setSelectedItemId(item.id);
    setActiveTopicId(item.moduleId);
    setClassSubTab("COURSE");
  };

  const handleCopyCourseUrl = async () => {
    const path = localizePath(`/hoc-vien/khoa-hoc/${lmsClass.joinCode}`);
    const full =
      typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    try {
      await navigator.clipboard.writeText(full);
      showToastMsg(
        tx({
          vi: `Đã chép liên kết khóa học: ${full}`,
          en: `Copied course URL: ${full}`,
          zh: `已复制课程专属链接：${full}`,
        }),
      );
    } catch {
      showToastMsg(full);
    }
  };

  const handleSubmitAssignment = (e: React.FormEvent, item: LmsItem) => {
    e.preventDefault();
    const maxPts = item.config?.maxPoints ?? 10;
    const parsedScore = Math.min(
      maxPts,
      Math.max(0, Number.parseFloat(assignSelfScore) || 0),
    );
    const saved = saveLmsItemProgress({
      classId: lmsClass.id,
      joinCode: lmsClass.joinCode,
      itemId: item.id,
      status: "COMPLETED",
      score: Math.round(parsedScore * 10) / 10,
      maxScore: maxPts,
      incrementAttempt: true,
      payload: {
        submissionUrl: assignUrl.trim(),
        submissionNote: assignNote.trim(),
        selfRubricScore: Math.round(parsedScore * 10) / 10,
        submittedAt: new Date().toISOString(),
      },
    });
    upsertProgress(saved);
    showToastMsg(
      tx({
        vi: "Đã lưu bài nộp & điểm tự thẩm định theo Rubric ✓",
        en: "Saved assignment link & rubric self-assessment ✓",
        zh: "已保存作业链接与量表自评成绩 ✓",
      }),
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveLearnerProfile({
      fullName: profName,
      studentCode: profCode,
      institution: profInst,
    });
    setLearner(updated);
    setProfileModalOpen(false);
    showToastMsg(
      tx({
        vi: "Đã cập nhật hồ sơ học viên trên chứng chỉ ✓",
        en: "Learner profile updated ✓",
        zh: "学员证书资料已更新 ✓",
      }),
    );
  };

  const coverTheme =
    LMS_COVER_THEMES[lmsClass.coverTheme] || LMS_COVER_THEMES["ocean-indigo"];

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xl border border-slate-700">
          {toast}
        </div>
      )}

      {/* Course Hero Banner + Moodle 4.5 Secondary Navigation Tabs */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className={`bg-gradient-to-r ${coverTheme.gradient} text-white p-4 sm:p-6`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5 min-w-0 flex-1">
              {/* Breadcrumb */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/85 font-semibold">
                {onBackToCatalog ? (
                  <button
                    type="button"
                    onClick={onBackToCatalog}
                    className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>
                      {tx({
                        vi: "Danh mục Khóa học Mở",
                        en: "Open Course Catalog",
                        zh: "公开课程目录",
                      })}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={localizePath("/hoc-vien/khoa-hoc")}
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>
                      {tx({
                        vi: "Danh mục Khóa học Mở",
                        en: "Open Course Catalog",
                        zh: "公开课程目录",
                      })}
                    </span>
                  </Link>
                )}
                <span>/</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItemId("");
                    setClassSubTab("COURSE");
                  }}
                  className="hover:underline font-mono font-bold cursor-pointer"
                >
                  #{lmsClass.joinCode}
                </button>
                {selectedItem && (
                  <>
                    <span>/</span>
                    <span className="text-white font-bold truncate max-w-[240px]">
                      {selectedItem.title}
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl font-serif font-extrabold tracking-tight leading-snug">
                {lmsClass.title}
              </h1>
              {lmsClass.semester && (
                <div className="text-xs text-white/85 font-semibold">
                  {lmsClass.semester}
                </div>
              )}
            </div>

            {/* Drawer Toggles & Direct URL Copy */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyCourseUrl}
                className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                title={tx({
                  vi: "Chép đường dẫn riêng của khóa học này",
                  en: "Copy direct URL for this course",
                  zh: "复制本课程专属链接",
                })}
              >
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {tx({ vi: "Chép link", en: "Copy link", zh: "复制链接" })}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowLeftDrawer((v) => !v)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  showLeftDrawer
                    ? "bg-white text-slate-900"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {tx({ vi: "Mục lục", en: "Index", zh: "目录" })}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowRightDrawer((v) => !v)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  showRightDrawer
                    ? "bg-white text-slate-900"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <PanelRight className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {tx({ vi: "Tiến độ & Lab", en: "Blocks", zh: "进度与模块" })}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Moodle 4.5 Secondary Tabs */}
        <div className="px-4 sm:px-6 flex items-center gap-1 overflow-x-auto border-t border-slate-200 dark:border-slate-800">
          {(
            [
              {
                id: "COURSE" as const,
                Icon: BookOpen,
                label: tx({ vi: "Khóa học", en: "Course", zh: "课程主页" }),
              },
              {
                id: "SYLLABUS" as const,
                Icon: FileText,
                label: tx({ vi: "Đề cương & CLO", en: "Syllabus", zh: "教学大纲" }),
              },
              {
                id: "GRADES" as const,
                Icon: Award,
                label: `${tx({ vi: "Điểm số", en: "Grades", zh: "成绩单" })} (${gradedItems.length})`,
              },
              {
                id: "WRONG_BOOK" as const,
                Icon: Sparkles,
                label: `${tx({ vi: "Sổ câu làm sai", en: "Wrong Notebook", zh: "错题本" })} (${wrongNotebookEntries.length})`,
              },
              {
                id: "ANNOUNCEMENTS" as const,
                Icon: Megaphone,
                label: `${tx({ vi: "Thông báo", en: "Announcements", zh: "公告" })} (${announcements.length})`,
              },
              {
                id: "NOTES" as const,
                Icon: MessageSquare,
                label: `${tx({ vi: "Sổ tay cá nhân", en: "Study Notes", zh: "学习笔记" })} (${notes.length})`,
              },
            ] as const
          ).map(({ id, Icon, label }) => {
            const active = classSubTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setClassSubTab(id)}
                className={`px-3.5 py-3 text-xs font-extrabold border-b-2 flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "border-emerald-600 text-emerald-700 dark:text-emerald-400"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Moodle 4.5 + ACCEES-LMS Body */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* LEFT DRAWER: COURSE INDEX */}
        {showLeftDrawer && (
          <aside className="w-full lg:w-[270px] xl:w-[290px] shrink-0 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col lg:sticky lg:top-20 lg:max-h-[calc(100vh-100px)]">
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {tx({
                  vi: "Mục lục khóa học",
                  en: "Course Index",
                  zh: "课程目录",
                })}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedItemId("");
                  setClassSubTab("COURSE");
                }}
                className={`text-[11px] font-bold px-2 py-0.5 rounded-md cursor-pointer ${
                  selectedItemId === "" && classSubTab === "COURSE"
                    ? "bg-emerald-600 text-white"
                    : "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                }`}
              >
                {tx({ vi: "Tổng quan", en: "All Topics", zh: "全部主题" })}
              </button>
            </div>

            <div className="flex-1 min-h-0 max-h-[52vh] lg:max-h-none overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {modules
                .filter((m) => m.isPublished)
                .map((mod) => {
                  const mItems = publishedItems.filter(
                    (i) => i.moduleId === mod.id,
                  );
                  const doneInMod = mItems.filter(
                    (i) => progressMap[i.id]?.status === "COMPLETED",
                  ).length;
                  return (
                    <div key={mod.id} className="p-2.5 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTopicId(mod.id);
                          setSelectedItemId("");
                          setClassSubTab("COURSE");
                        }}
                        className="w-full px-2 py-1 flex items-center justify-between gap-2 text-[11px] font-extrabold text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 text-left cursor-pointer"
                      >
                        <span className="truncate">{mod.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                          {doneInMod}/{mItems.length}
                        </span>
                      </button>
                      <div className="space-y-0.5">
                        {mItems.map((it) => {
                          const done =
                            progressMap[it.id]?.status === "COMPLETED";
                          const lock = isItemLockedByPrerequisite(
                            it,
                            publishedItems,
                            progressMap,
                          );
                          const active =
                            selectedItemId === it.id &&
                            classSubTab === "COURSE";
                          return (
                            <button
                              key={it.id}
                              type="button"
                              onClick={() => handleSelectItemSafe(it)}
                              className={`w-full text-left px-2.5 py-2 rounded-xl flex items-start gap-2 text-xs transition cursor-pointer ${
                                active
                                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 font-bold"
                                  : lock.locked
                                    ? "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                              }`}
                            >
                              {lock.locked ? (
                                <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                              ) : done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                              )}
                              <span className="line-clamp-2 leading-snug">
                                {it.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </aside>
        )}

        {/* CENTER WORKSPACE */}
        <section className="w-full flex-1 min-w-0 space-y-4">
          {/* TAB 1A: COURSE OVERVIEW (HERO SYLLABUS + TOPIC TILE GRID + ACTIVE TOPIC ACTIVITIES) */}
          {classSubTab === "COURSE" &&
            !selectedItem &&
            (() => {
              const publishedMods = modules.filter((m) => m.isPublished);
              const currentTopicId =
                activeTopicId && publishedMods.some((m) => m.id === activeTopicId)
                  ? activeTopicId
                  : publishedMods[0]?.id || "";
              const activeModIdx = publishedMods.findIndex(
                (m) => m.id === currentTopicId,
              );
              const activeMod =
                activeModIdx >= 0 ? publishedMods[activeModIdx] : null;
              const activeModItems = activeMod
                ? publishedItems.filter((i) => i.moduleId === activeMod.id)
                : [];

              return (
                <div className="space-y-5">
                  {/* ACCEES-LMS Hero Syllabus Banner Card */}
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-600 p-5 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 font-mono font-extrabold">
                          # {lmsClass.joinCode}
                        </span>
                        {lmsClass.courseId && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-mono font-bold">
                            {lmsClass.courseId}
                          </span>
                        )}
                        {effectiveSyllabus.instructorName && (
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                            👤 {effectiveSyllabus.instructorName}
                          </span>
                        )}
                        {effectiveSyllabus.certificateEnabled && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold">
                            ✓{" "}
                            {tx({
                              vi: "Đạt chuẩn:",
                              en: "Passing:",
                              zh: "结业标准：",
                            })}{" "}
                            ≥{effectiveSyllabus.certificateMinCompletion}% • ≥
                            {effectiveSyllabus.certificateMinScore10}/10
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setClassSubTab("SYLLABUS")}
                        className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        {tx({
                          vi: "Xem Đề cương & CLO →",
                          en: "Full Syllabus & CLOs →",
                          zh: "查看完整教学大纲 →",
                        })}
                      </button>
                    </div>

                    {lmsClass.description && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lmsClass.description}
                      </p>
                    )}

                    {/* 2-Column Progress & CLOs Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="flex items-center justify-between text-xs font-extrabold">
                          <span className="text-slate-700 dark:text-slate-200">
                            {tx({
                              vi: "Tiến độ hoàn thành khóa học",
                              en: "Course Completion Progress",
                              zh: "课程完成进度",
                            })}
                          </span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-mono">
                            {classStats.completionPercent}%
                          </span>
                        </div>
                        <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                            style={{ width: `${classStats.completionPercent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>
                            {tx({
                              vi: "Đã xong",
                              en: "Completed",
                              zh: "已完成",
                            })}{" "}
                            <strong className="text-slate-800 dark:text-slate-200">
                              {classStats.completedCount}/{classStats.totalCount}
                            </strong>{" "}
                            {tx({
                              vi: "hoạt động",
                              en: "activities",
                              zh: "项活动",
                            })}
                          </span>
                          <span className="font-extrabold text-indigo-700 dark:text-indigo-400 font-mono">
                            {weightedGrade.weightedScore10}/10 (
                            {weightedGrade.letterGrade})
                          </span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/70 space-y-1.5">
                        <div className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200">
                          {tx({
                            vi: "Chuẩn đầu ra khóa học (CLOs)",
                            en: "Course Learning Outcomes (CLOs)",
                            zh: "课程学习目标 (CLOs)",
                          })}
                        </div>
                        {effectiveSyllabus.learningOutcomes.length > 0 ? (
                          <ul className="space-y-1 text-[11px] text-emerald-950/90 dark:text-emerald-200/90">
                            {effectiveSyllabus.learningOutcomes
                              .slice(0, 2)
                              .map((clo, i) => (
                                <li
                                  key={i}
                                  className="line-clamp-1 flex items-center gap-1.5"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  <span className="truncate">{clo}</span>
                                </li>
                              ))}
                            {effectiveSyllabus.learningOutcomes.length > 2 && (
                              <li className="text-emerald-700 dark:text-emerald-400 font-bold">
                                +{effectiveSyllabus.learningOutcomes.length - 2}{" "}
                                {tx({
                                  vi: "chuẩn đầu ra khác...",
                                  en: "more outcomes...",
                                  zh: "项其他目标...",
                                })}
                              </li>
                            )}
                          </ul>
                        ) : null}
                      </div>
                    </div>

                    {/* ACCEES-LMS Semester Scenario Thread */}
                    {effectiveSyllabus.capstoneScenario && (
                      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/70 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                            {tx({
                              vi: "Dự án xuyên suốt khóa học",
                              en: "Capstone Research Thread",
                              zh: "贯穿全课的实战研究项目",
                            })}
                          </span>
                          <span className="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                            {effectiveSyllabus.capstoneScenario.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-amber-900/90 dark:text-amber-200/85 leading-relaxed">
                          {effectiveSyllabus.capstoneScenario.description}
                        </p>
                        {effectiveSyllabus.capstoneScenario.deliverables
                          .length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {effectiveSyllabus.capstoneScenario.deliverables.map(
                              (deliv, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 text-[10px] font-bold text-amber-900 dark:text-amber-200"
                                >
                                  ✓ {deliv}
                                </span>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Curated Open Data & OER Portals */}
                    {effectiveSyllabus.resourcePortals.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                          {tx({
                            vi: "Kho dữ liệu & Tài liệu chuẩn khóa học",
                            en: "Curated Data & Open Reference Portals",
                            zh: "课程权威数据与开放参考资源库",
                          })}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {effectiveSyllabus.resourcePortals.map(
                            (portal, i) => (
                              <a
                                key={i}
                                href={portal.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-[11px] font-bold text-slate-700 dark:text-slate-200 transition"
                              >
                                <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[9px] font-extrabold">
                                  {portal.category}
                                </span>
                                <span>{portal.name}</span>
                                <ExternalLink className="w-3 h-3 opacity-60" />
                              </a>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    {/* Lexicon-First Connected Dictionary Concepts */}
                    {lmsClass.dictionarySlugs &&
                      lmsClass.dictionarySlugs.length > 0 && (
                        <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                            {tx({
                              vi: "Khái niệm Từ điển Phương pháp luận Trọng tâm",
                              en: "Core Linked Methodology Lexicon Concepts",
                              zh: "本课关联核心方法学词典词条",
                            })}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {lmsClass.dictionarySlugs.map((slug) => (
                              <GlossaryLink key={slug} slug={slug} compact />
                            ))}
                          </div>
                        </div>
                      )}
                  </div>

                  {/* ACCEES-LMS Topic Tile Grid with Circular Progress Rings */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                          {tx({
                            vi: "CẤU TRÚC KHÓA HỌC & HỌC LIỆU",
                            en: "COURSE STRUCTURE & LEARNING MATERIALS",
                            zh: "课程结构与学习资料",
                          })}
                        </div>
                        <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
                          {tx({
                            vi: "Chọn chủ đề để xem chi tiết bài giảng, Flashcards, Quiz & Bài tập",
                            en: "Select a topic tile to explore lectures, Flashcards, Quizzes & Assignments",
                            zh: "选择主题卡片查看讲义、闪卡、计时测验与实训作业",
                          })}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-slate-500">
                        {publishedMods.length}{" "}
                        {tx({ vi: "chủ đề", en: "topics", zh: "个主题" })}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                      {publishedMods.map((mod, idx) => {
                        const mItems = publishedItems.filter(
                          (i) => i.moduleId === mod.id,
                        );
                        const doneCount = mItems.filter(
                          (i) => progressMap[i.id]?.status === "COMPLETED",
                        ).length;
                        const pct =
                          mItems.length > 0
                            ? Math.round((doneCount / mItems.length) * 100)
                            : 0;
                        const isSelected = mod.id === currentTopicId;
                        const isAllDone =
                          mItems.length > 0 && doneCount === mItems.length;

                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => setActiveTopicId(mod.id)}
                            className={`text-left p-4 rounded-2xl bg-white dark:bg-slate-900 border transition flex flex-col justify-between gap-3 border-t-4 cursor-pointer ${
                              isAllDone
                                ? "border-t-emerald-600"
                                : "border-t-blue-600"
                            } ${
                              isSelected
                                ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
                                : "border-slate-200 dark:border-slate-800 hover:border-emerald-400 hover:shadow-xs"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 w-full">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                                {idx === 0 && mod.id.endsWith("_m00")
                                  ? tx({
                                      vi: "GIỚI THIỆU",
                                      en: "ORIENTATION",
                                      zh: "课程导览",
                                    })
                                  : `${tx({ vi: "CHỦ ĐỀ", en: "TOPIC", zh: "主题" })} ${String(
                                      publishedMods[0]?.id.endsWith("_m00")
                                        ? idx
                                        : idx + 1,
                                    ).padStart(2, "0")}`}
                              </span>
                              <div className="relative w-10 h-10 shrink-0">
                                <svg
                                  viewBox="0 0 36 36"
                                  className="w-10 h-10 -rotate-90"
                                >
                                  <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="currentColor"
                                    className="text-slate-200 dark:text-slate-800"
                                    strokeWidth="3.5"
                                  />
                                  <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke={isAllDone ? "#16a34a" : "#059669"}
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                    strokeDasharray={`${pct}, 100`}
                                  />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-extrabold text-slate-800 dark:text-slate-200">
                                  {pct}%
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <div className="text-sm font-serif font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug">
                                {mod.title}
                              </div>
                              {mod.description && (
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                                  {mod.description}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100 dark:border-slate-800 w-full">
                              <span className="font-bold text-slate-500">
                                {doneCount} / {mItems.length}{" "}
                                {tx({ vi: "mục", en: "items", zh: "项" })}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full font-extrabold text-[10px] ${
                                  isAllDone
                                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                                    : doneCount > 0
                                      ? "bg-orange-100 dark:bg-orange-950 text-orange-800 dark:text-orange-300"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                                }`}
                              >
                                {isAllDone
                                  ? tx({
                                      vi: "Hoàn thành",
                                      en: "Completed",
                                      zh: "已完成",
                                    })
                                  : doneCount > 0
                                    ? tx({
                                        vi: "Đang học",
                                        en: "In Progress",
                                        zh: "学习中",
                                      })
                                    : tx({
                                        vi: "Sẵn sàng",
                                        en: "Ready",
                                        zh: "就绪",
                                      })}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Topic Activity Panel with 4px Left Accent Cards */}
                  {activeMod && (
                    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                      <div className="px-4 sm:px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                            {tx({
                              vi: "NỘI DUNG CHỦ ĐỀ ĐANG CHỌN",
                              en: "ACTIVE TOPIC ACTIVITIES",
                              zh: "当前主题学习活动",
                            })}
                          </div>
                          <h4 className="text-sm sm:text-base font-serif font-extrabold text-slate-900 dark:text-white">
                            {activeMod.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={activeModIdx <= 0}
                            onClick={() =>
                              setActiveTopicId(
                                publishedMods[activeModIdx - 1].id,
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                          >
                            ←{" "}
                            {tx({
                              vi: "Chủ đề trước",
                              en: "Prev topic",
                              zh: "上一主题",
                            })}
                          </button>
                          <button
                            type="button"
                            disabled={
                              activeModIdx < 0 ||
                              activeModIdx + 1 >= publishedMods.length
                            }
                            onClick={() =>
                              setActiveTopicId(
                                publishedMods[activeModIdx + 1].id,
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 disabled:opacity-40 cursor-pointer"
                          >
                            {tx({
                              vi: "Chủ đề tiếp",
                              en: "Next topic",
                              zh: "下一主题",
                            })}{" "}
                            →
                          </button>
                        </div>
                      </div>

                      <div className="p-3.5 sm:p-4 space-y-2.5">
                        {activeModItems.map((it) => {
                          const st =
                            ITEM_STYLE[it.itemType] || ITEM_STYLE.DOCUMENT;
                          const Icon = st.Icon;
                          const prog = progressMap[it.id];
                          const done = prog?.status === "COMPLETED";
                          const lock = isItemLockedByPrerequisite(
                            it,
                            publishedItems,
                            progressMap,
                          );

                          return (
                            <div
                              key={it.id}
                              className={`p-3.5 rounded-xl border border-l-4 transition flex flex-wrap items-center justify-between gap-3 ${
                                lock.locked
                                  ? "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 border-l-slate-400 opacity-75"
                                  : done
                                    ? "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 border-l-emerald-600 hover:shadow-xs"
                                    : "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 border-l-blue-600 hover:border-emerald-400 hover:shadow-xs"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => handleSelectItemSafe(it)}
                                className="flex items-start gap-3 text-left min-w-0 flex-1 cursor-pointer"
                              >
                                <div
                                  className={`w-10 h-10 rounded-xl ${st.iconBg} flex items-center justify-center shadow-xs shrink-0`}
                                >
                                  {lock.locked ? (
                                    <Lock className="w-5 h-5" />
                                  ) : (
                                    <Icon className="w-5 h-5" />
                                  )}
                                </div>
                                <div className="min-w-0 space-y-1">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                      {tx(st.label)}
                                    </span>
                                    <span className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400">
                                      {it.title}
                                    </span>
                                  </div>
                                  {it.summary && (
                                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                                      {it.summary}
                                    </p>
                                  )}
                                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                    <span>⏱ {it.estimatedMinutes}m</span>
                                    {it.itemType === "PRACTICE_QUIZ" &&
                                      it.config?.questions && (
                                        <span>
                                          • {it.config.questions.length}{" "}
                                          {tx({
                                            vi: "câu hỏi",
                                            en: "Qs",
                                            zh: "题",
                                          })}
                                        </span>
                                      )}
                                    {it.itemType === "FLASHCARDS" &&
                                      it.config?.flashcards && (
                                        <span>
                                          • {it.config.flashcards.length}{" "}
                                          {tx({
                                            vi: "thẻ",
                                            en: "cards",
                                            zh: "张闪卡",
                                          })}
                                        </span>
                                      )}
                                  </div>
                                </div>
                              </button>

                              <div className="shrink-0">
                                {lock.locked ? (
                                  <span className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[11px] font-bold inline-flex items-center gap-1">
                                    <Lock className="w-3 h-3" />
                                    {tx({
                                      vi: "Đang khóa",
                                      en: "Locked",
                                      zh: "已锁定",
                                    })}
                                  </span>
                                ) : it.itemType === "PRACTICE_QUIZ" ||
                                  it.itemType === "ASSIGNMENT" ? (
                                  <button
                                    type="button"
                                    onClick={() => handleSelectItemSafe(it)}
                                    className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold border transition cursor-pointer ${
                                      done
                                        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                                        : "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100"
                                    }`}
                                  >
                                    {done
                                      ? `✓ ${prog?.bestScore ?? prog?.score ?? ""}/${prog?.maxScore ?? it.config?.maxPoints ?? ""}`
                                      : it.itemType === "ASSIGNMENT"
                                        ? tx({
                                            vi: "Nộp / Tự chấm →",
                                            en: "Submit / Rubric →",
                                            zh: "提交 / 自评 →",
                                          })
                                        : tx({
                                            vi: "Làm Quiz →",
                                            en: "Start Quiz →",
                                            zh: "开始测验 →",
                                          })}
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleComplete(it)}
                                    className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold border transition inline-flex items-center gap-1 cursor-pointer ${
                                      done
                                        ? "bg-emerald-600 text-white border-emerald-600"
                                        : "bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800 hover:bg-orange-100"
                                    }`}
                                  >
                                    {done && (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    )}
                                    <span>
                                      {done
                                        ? tx({
                                            vi: "Hoàn thành",
                                            en: "Completed",
                                            zh: "已完成",
                                          })
                                        : tx({
                                            vi: "Đánh dấu xong",
                                            en: "Mark Done",
                                            zh: "标记完成",
                                          })}
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

          {/* TAB 1B: FOCUSED ACTIVITY VIEWER */}
          {classSubTab === "COURSE" && selectedItem && (
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => setSelectedItemId("")}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>
                        {tx({
                          vi: "Quay lại toàn bộ chủ đề khóa học",
                          en: "Back to all course topics",
                          zh: "返回全部课程主题",
                        })}
                      </span>
                    </button>
                    <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-snug">
                      {selectedItem.title}
                    </h2>
                    {selectedItem.summary && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {selectedItem.summary}
                      </p>
                    )}
                  </div>

                  {selectedItem.itemType !== "PRACTICE_QUIZ" &&
                    selectedItem.itemType !== "ASSIGNMENT" && (
                      <button
                        type="button"
                        onClick={() => handleToggleComplete(selectedItem)}
                        className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
                          progressMap[selectedItem.id]?.status === "COMPLETED"
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {progressMap[selectedItem.id]?.status === "COMPLETED"
                            ? tx({
                                vi: "Đã hoàn thành",
                                en: "Completed",
                                zh: "已完成",
                              })
                            : tx({
                                vi: "Đánh dấu hoàn thành",
                                en: "Mark Complete",
                                zh: "标记完成",
                              })}
                        </span>
                      </button>
                    )}
                </div>

                {/* DOCUMENT VIEWER */}
                {selectedItem.itemType === "DOCUMENT" &&
                  (() => {
                    const preview = parseDocumentPreviewUrl(
                      selectedItem.fileUrl,
                      selectedItem.externalUrl,
                      selectedItem.fileMime,
                    );
                    return (
                      <div className="space-y-4">
                        {preview.url && (
                          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800">
                            <div className="text-xs font-bold text-sky-900 dark:text-sky-200 truncate">
                              📎 {selectedItem.fileName || selectedItem.title}
                            </div>
                            <a
                              href={preview.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>
                                {tx({
                                  vi: "Mở học liệu mở (Tab mới)",
                                  en: "Open OER Resource",
                                  zh: "新窗口打开开放资料",
                                })}
                              </span>
                            </a>
                          </div>
                        )}
                        {selectedItem.contentText && (
                          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                            <LmsRichContent
                              text={selectedItem.contentText}
                              selfPath={`/hoc-vien/khoa-hoc/${lmsClass.joinCode}`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })()}

                {/* VIDEO VIEWER */}
                {selectedItem.itemType === "VIDEO" &&
                  (() => {
                    const v = parseVideoEmbedUrl(selectedItem.externalUrl);
                    return (
                      <div className="space-y-4">
                        {v.embedUrl ? (
                          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black shadow-sm">
                            <iframe
                              src={v.embedUrl}
                              title={selectedItem.title}
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : selectedItem.externalUrl ? (
                          <a
                            href={selectedItem.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>
                              {tx({
                                vi: "Mở video bài giảng",
                                en: "Open Video Lecture",
                                zh: "打开视频课程",
                              })}
                            </span>
                          </a>
                        ) : null}
                        {selectedItem.contentText && (
                          <LmsRichContent
                            text={selectedItem.contentText}
                            selfPath={`/hoc-vien/khoa-hoc/${lmsClass.joinCode}`}
                          />
                        )}
                      </div>
                    );
                  })()}

                {/* ARTICLE VIEWER */}
                {selectedItem.itemType === "ARTICLE" &&
                  (() => {
                    const v = parseVideoEmbedUrl(selectedItem.externalUrl);
                    return (
                      <div className="space-y-5">
                        {v.embedUrl && (
                          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black shadow-sm">
                            <iframe
                              src={v.embedUrl}
                              title={selectedItem.title}
                              className="w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        )}
                        {selectedItem.contentText && (
                          <LmsRichContent
                            text={selectedItem.contentText}
                            selfPath={`/hoc-vien/khoa-hoc/${lmsClass.joinCode}`}
                          />
                        )}
                      </div>
                    );
                  })()}

                {/* FLASHCARDS VIEWER */}
                {selectedItem.itemType === "FLASHCARDS" && (
                  <LmsFlashcardDeck
                    key={selectedItem.id}
                    cards={selectedItem.config?.flashcards || []}
                    initialRatings={
                      progressMap[selectedItem.id]?.payload?.flashcardRatings ||
                      {}
                    }
                    onRatingsChange={(ratings, masteredAll) => {
                      const saved = saveLmsItemProgress({
                        classId: lmsClass.id,
                        joinCode: lmsClass.joinCode,
                        itemId: selectedItem.id,
                        status: masteredAll ? "COMPLETED" : "IN_PROGRESS",
                        payload: { flashcardRatings: ratings },
                      });
                      upsertProgress(saved);
                    }}
                  />
                )}

                {/* PRACTICE QUIZ VIEWER */}
                {selectedItem.itemType === "PRACTICE_QUIZ" && (
                  <LmsPracticeQuizPlayer
                    key={selectedItem.id}
                    title={selectedItem.title}
                    courseTitle={lmsClass.title}
                    questions={selectedItem.config?.questions || []}
                    passPercent={selectedItem.config?.passPercent ?? 70}
                    timeLimitMinutes={
                      selectedItem.config?.timeLimitMinutes ??
                      selectedItem.estimatedMinutes ??
                      10
                    }
                    shuffleQuestions={Boolean(
                      selectedItem.config?.shuffleQuestions,
                    )}
                    initialWrongIds={
                      progressMap[selectedItem.id]?.payload?.wrongQuestionIds ||
                      []
                    }
                    bestScore={progressMap[selectedItem.id]?.bestScore}
                    attemptsCount={
                      progressMap[selectedItem.id]?.attemptsCount || 0
                    }
                    onFinishAttempt={({ score, maxScore, passed, payload }) => {
                      const saved = saveLmsItemProgress({
                        classId: lmsClass.id,
                        joinCode: lmsClass.joinCode,
                        itemId: selectedItem.id,
                        status: passed ? "COMPLETED" : "IN_PROGRESS",
                        score,
                        maxScore,
                        incrementAttempt: true,
                        payload,
                      });
                      upsertProgress(saved);
                    }}
                  />
                )}

                {/* ASSIGNMENT VIEWER (WITH STRUCTURED RUBRIC & SELF-EVALUATION / LINK SUBMISSION) */}
                {selectedItem.itemType === "ASSIGNMENT" &&
                  (() => {
                    const pr = progressMap[selectedItem.id];
                    const maxPts = selectedItem.config?.maxPoints ?? 10;
                    return (
                      <div className="space-y-5">
                        {selectedItem.contentText && (
                          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/70">
                            <LmsRichContent
                              text={selectedItem.contentText}
                              selfPath={`/hoc-vien/khoa-hoc/${lmsClass.joinCode}`}
                            />
                          </div>
                        )}

                        {/* Structured Grading Rubric Table */}
                        {selectedItem.config?.rubric &&
                          selectedItem.config.rubric.length > 0 && (
                            <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900 overflow-hidden bg-white dark:bg-slate-900">
                              <div className="px-4 py-2.5 bg-indigo-50/80 dark:bg-indigo-950/50 border-b border-indigo-200 dark:border-indigo-900 flex items-center justify-between">
                                <span className="text-xs font-extrabold text-indigo-950 dark:text-indigo-200">
                                  📋{" "}
                                  {tx({
                                    vi: "Bảng tiêu chí chấm điểm (Rubric)",
                                    en: "Structured Grading Rubric",
                                    zh: "作业结构化评分量表 (Rubric)",
                                  })}
                                </span>
                                <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                                  {tx({
                                    vi: "Tổng:",
                                    en: "Total:",
                                    zh: "总分：",
                                  })}{" "}
                                  {maxPts}{" "}
                                  {tx({ vi: "điểm", en: "pts", zh: "分" })}
                                </span>
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full text-xs text-left">
                                  <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase tracking-wider text-slate-500">
                                    <tr>
                                      <th className="px-3.5 py-2 font-extrabold">
                                        {tx({
                                          vi: "Tiêu chí",
                                          en: "Criterion",
                                          zh: "评分维度",
                                        })}
                                      </th>
                                      <th className="px-3 py-2 font-extrabold text-center">
                                        {tx({
                                          vi: "Trọng số",
                                          en: "Weight",
                                          zh: "权重",
                                        })}
                                      </th>
                                      <th className="px-3 py-2 font-extrabold text-center">
                                        {tx({
                                          vi: "Điểm",
                                          en: "Max",
                                          zh: "满分",
                                        })}
                                      </th>
                                      <th className="px-3.5 py-2 font-extrabold">
                                        {tx({
                                          vi: "Mô tả đạt chuẩn",
                                          en: "Quality Standard",
                                          zh: "达标质量要求",
                                        })}
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {selectedItem.config.rubric.map(
                                      (r, rIdx) => (
                                        <tr
                                          key={rIdx}
                                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                                        >
                                          <td className="px-3.5 py-2.5 font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                                            {r.criterion}
                                          </td>
                                          <td className="px-3 py-2.5 text-center font-bold text-indigo-700 dark:text-indigo-400">
                                            {r.weightPercent}%
                                          </td>
                                          <td className="px-3 py-2.5 text-center font-mono font-bold text-slate-800 dark:text-slate-200">
                                            {r.maxPoints}
                                          </td>
                                          <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                                            {r.description}
                                          </td>
                                        </tr>
                                      ),
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                        {/* Self-Paced Submission & Rubric Self-Grading Form */}
                        <form
                          onSubmit={(e) =>
                            handleSubmitAssignment(e, selectedItem)
                          }
                          className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                              {tx({
                                vi: "Lưu Bài làm & Tự Thẩm định theo Rubric",
                                en: "Save Deliverable Link & Rubric Self-Assessment",
                                zh: "保存实训成果链接与量表自评",
                              })}
                            </div>
                            {pr?.status === "COMPLETED" && (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold">
                                ✓ {pr.score ?? maxPts}/{maxPts}
                              </span>
                            )}
                          </div>
                          {selectedItem.config?.submissionHint && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {selectedItem.config.submissionHint}
                            </p>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="sm:col-span-2">
                              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                                {tx({
                                  vi: "Liên kết hồ sơ bài làm (Google Docs / OSF / GitHub — tùy chọn)",
                                  en: "Deliverable URL (Google Docs / OSF / GitHub — optional)",
                                  zh: "成果文档或代码链接（Google Docs / OSF / GitHub，选填）",
                                })}
                              </label>
                              <input
                                type="url"
                                value={assignUrl}
                                onChange={(e) => setAssignUrl(e.target.value)}
                                placeholder="https://docs.google.com/... or https://osf.io/..."
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                                {tx({
                                  vi: `Điểm tự chấm / ${maxPts}`,
                                  en: `Self-Rubric Score / ${maxPts}`,
                                  zh: `对照量表自评得分 / ${maxPts}`,
                                })}
                              </label>
                              <input
                                type="number"
                                step="0.5"
                                min="0"
                                max={maxPts}
                                value={assignSelfScore}
                                onChange={(e) =>
                                  setAssignSelfScore(e.target.value)
                                }
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-900 dark:text-white"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                              {tx({
                                vi: "Tóm tắt kết quả thực hành / Ghi chú phản tư",
                                en: "Executive Summary / Self-Reflection Notes",
                                zh: "实训核心结论摘要或反思记录",
                              })}
                            </label>
                            <textarea
                              rows={3}
                              value={assignNote}
                              onChange={(e) => setAssignNote(e.target.value)}
                              placeholder={tx({
                                vi: "Ghi tóm tắt đề tài, cỡ mẫu, kiểm định đã chạy hoặc các tiêu chí Rubric đã hoàn thành...",
                                en: "Summarize your research question, diagnostics executed, and rubric checks passed...",
                                zh: "简要记录您的研究问题、已完成的方法诊断步骤及各项量表达成情况...",
                              })}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                            />
                          </div>

                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {tx({
                                vi: "Lưu Bài nộp & Ghi nhận Điểm Rubric",
                                en: "Save Submission & Record Rubric Grade",
                                zh: "保存实训作业并计入成绩单",
                              })}
                            </span>
                          </button>
                        </form>
                      </div>
                    );
                  })()}

                {/* Lesson-level Lexicon Pills & Interactive Lab CTA */}
                {((selectedItem.dictionarySlugs &&
                  selectedItem.dictionarySlugs.length > 0) ||
                  selectedItem.practiceLabHref) && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    {selectedItem.dictionarySlugs &&
                      selectedItem.dictionarySlugs.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold text-slate-500 mr-1">
                            {tx({
                              vi: "Tra cứu Từ điển:",
                              en: "Lexicon:",
                              zh: "词典词条：",
                            })}
                          </span>
                          {selectedItem.dictionarySlugs.map((slug) => (
                            <GlossaryLink key={slug} slug={slug} compact />
                          ))}
                        </div>
                      )}

                    {selectedItem.practiceLabHref && (
                      <Link
                        href={localizePath(selectedItem.practiceLabHref)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition"
                      >
                        <FlaskConical className="w-3.5 h-3.5" />
                        <span>
                          {selectedItem.practiceLabLabel
                            ? tx(selectedItem.practiceLabLabel)
                            : tx({
                                vi: "Thực hành tại Phòng Lab →",
                                en: "Practice in Interactive Lab →",
                                zh: "前往交互实验室实训 →",
                              })}
                        </span>
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Moodle Bottom Prev / Jump-to Dropdown / Next Activity Navigation */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
                <button
                  type="button"
                  disabled={selectedIdx <= 0}
                  onClick={() =>
                    selectedIdx > 0 &&
                    handleSelectItemSafe(publishedItems[selectedIdx - 1])
                  }
                  className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>
                    {tx({
                      vi: "Hoạt động trước",
                      en: "Prev Activity",
                      zh: "上一项活动",
                    })}
                  </span>
                </button>

                <select
                  aria-label={tx({
                    vi: "Chuyển nhanh hoạt động",
                    en: "Jump to activity",
                    zh: "跳转至活动",
                  })}
                  value={selectedItem.id}
                  onChange={(e) => {
                    const target = publishedItems.find(
                      (i) => i.id === e.target.value,
                    );
                    if (target) handleSelectItemSafe(target);
                  }}
                  className="max-w-[260px] sm:max-w-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 truncate"
                >
                  {publishedItems.map((it, idx) => (
                    <option key={it.id} value={it.id}>
                      {idx + 1}. {it.title}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={
                    selectedIdx < 0 || selectedIdx + 1 >= publishedItems.length
                  }
                  onClick={() =>
                    selectedIdx + 1 < publishedItems.length &&
                    handleSelectItemSafe(publishedItems[selectedIdx + 1])
                  }
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {tx({
                      vi: "Hoạt động tiếp",
                      en: "Next Activity",
                      zh: "下一项活动",
                    })}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: INTERNATIONAL SYLLABUS & CLOs */}
          {classSubTab === "SYLLABUS" && (
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                    {tx({
                      vi: "Đề cương Khóa học Chuẩn Quốc tế (Course Syllabus)",
                      en: "Course Syllabus & Learning Outcomes",
                      zh: "国际标准课程教学大纲 (Course Syllabus)",
                    })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {lmsClass.description}
                  </p>
                </div>
                {weightedGrade.certificateEligible && (
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>
                      {tx({
                        vi: "Xem Chứng nhận (PDF)",
                        en: "View Certificate (PDF)",
                        zh: "查看结业证书 (PDF)",
                      })}
                    </span>
                  </button>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    {tx({
                      vi: "Đơn vị biên soạn",
                      en: "Editorial Faculty",
                      zh: "主讲与编委会",
                    })}
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {effectiveSyllabus.instructorName || "—"}
                  </div>
                  {effectiveSyllabus.instructorTitle && (
                    <div className="text-[11px] text-slate-500">
                      {effectiveSyllabus.instructorTitle}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    {tx({
                      vi: "Thời lượng học tập",
                      en: "Study Workload",
                      zh: "学分与学时分布",
                    })}
                  </div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {effectiveSyllabus.officeHours || lmsClass.semester || "—"}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    Email
                  </div>
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {effectiveSyllabus.contactEmail || "—"}
                  </div>
                </div>
              </div>

              {effectiveSyllabus.learningOutcomes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {tx({
                      vi: "Chuẩn đầu ra khóa học (CLOs)",
                      en: "Course Learning Outcomes (CLOs)",
                      zh: "课程学习目标 (CLOs)",
                    })}
                  </h4>
                  <div className="space-y-1.5">
                    {effectiveSyllabus.learningOutcomes.map((clo, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-200 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{clo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grading Weights Bar */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {tx({
                    vi: "Cơ cấu tính điểm tổng kết LMS",
                    en: "Weighted Grading Breakdown",
                    zh: "综合成绩权重构成",
                  })}
                </h4>
                <div className="h-3 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800">
                  <div
                    className="bg-indigo-600"
                    style={{
                      width: `${effectiveSyllabus.gradingWeights.quizPercent}%`,
                    }}
                  />
                  <div
                    className="bg-orange-500"
                    style={{
                      width: `${effectiveSyllabus.gradingWeights.assignmentPercent}%`,
                    }}
                  />
                  <div
                    className="bg-emerald-500"
                    style={{
                      width: `${effectiveSyllabus.gradingWeights.completionPercent}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-bold">
                  <span className="text-indigo-700 dark:text-indigo-400">
                    ● Quiz: {effectiveSyllabus.gradingWeights.quizPercent}%
                  </span>
                  <span className="text-orange-700 dark:text-orange-400">
                    ●{" "}
                    {tx({
                      vi: "Bài tập Rubric:",
                      en: "Assignments:",
                      zh: "实训作业：",
                    })}{" "}
                    {effectiveSyllabus.gradingWeights.assignmentPercent}%
                  </span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    ●{" "}
                    {tx({
                      vi: "Hoàn thành học liệu:",
                      en: "Completion:",
                      zh: "学习完成度：",
                    })}{" "}
                    {effectiveSyllabus.gradingWeights.completionPercent}%
                  </span>
                </div>
              </div>

              {/* Weekly Schedule Table */}
              {effectiveSyllabus.weeklySchedule.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {tx({
                      vi: "Kế hoạch học tập theo tuần / giai đoạn",
                      en: "Recommended Study Schedule",
                      zh: "推荐学习进度规划",
                    })}
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 font-extrabold text-slate-700 dark:text-slate-200">
                        <tr>
                          <th className="px-3.5 py-2.5">
                            {tx({ vi: "Tuần", en: "Week", zh: "周次/阶段" })}
                          </th>
                          <th className="px-3.5 py-2.5">
                            {tx({
                              vi: "Chủ đề trọng tâm",
                              en: "Topic",
                              zh: "核心主题",
                            })}
                          </th>
                          <th className="px-3.5 py-2.5">
                            {tx({
                              vi: "Hoạt động",
                              en: "Activities",
                              zh: "学习任务",
                            })}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {effectiveSyllabus.weeklySchedule.map((row, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                          >
                            <td className="px-3.5 py-2.5 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {row.week}
                            </td>
                            <td className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-white">
                              {row.topic}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300">
                              {row.activity}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: USER GRADES REPORT */}
          {classSubTab === "GRADES" && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
              <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-serif font-extrabold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Bảng điểm cá nhân (User Grade Report)",
                    en: "User Grade Report",
                    zh: "个人学习成绩单",
                  })}
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 text-xs font-extrabold font-mono">
                    {tx({
                      vi: "Tổng kết:",
                      en: "Weighted:",
                      zh: "综合总评：",
                    })}{" "}
                    {weightedGrade.weightedScore10}/10 (
                    {weightedGrade.letterGrade})
                  </span>
                  {weightedGrade.certificateEligible && (
                    <button
                      type="button"
                      onClick={() => setCertOpen(true)}
                      className="px-3 py-1 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>
                        {tx({
                          vi: "Chứng nhận PDF",
                          en: "Certificate PDF",
                          zh: "结业证书 PDF",
                        })}
                      </span>
                    </button>
                  )}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="px-4 py-2.5 font-bold">
                        {tx({
                          vi: "Hoạt động chấm điểm",
                          en: "Grade Item",
                          zh: "考核项目",
                        })}
                      </th>
                      <th className="px-4 py-2.5 font-bold">
                        {tx({ vi: "Loại", en: "Type", zh: "类型" })}
                      </th>
                      <th className="px-4 py-2.5 font-bold">
                        {tx({ vi: "Điểm số", en: "Score", zh: "最高得分" })}
                      </th>
                      <th className="px-4 py-2.5 font-bold">
                        {tx({ vi: "Tỷ lệ", en: "Percentage", zh: "百分比" })}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {gradedItems.map((it) => {
                      const pr = progressMap[it.id];
                      const sc = pr?.bestScore ?? pr?.score ?? null;
                      const max =
                        pr?.maxScore ??
                        it.config?.maxPoints ??
                        it.config?.questions?.length ??
                        10;
                      const pct =
                        sc !== null && max > 0
                          ? Math.round((sc / max) * 100)
                          : null;
                      return (
                        <tr
                          key={it.id}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleSelectItemSafe(it)}
                              className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline text-left cursor-pointer"
                            >
                              {it.title}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {tx(ITEM_STYLE[it.itemType].label)}
                          </td>
                          <td className="px-4 py-3 font-mono font-extrabold text-slate-900 dark:text-white">
                            {sc !== null ? `${sc} / ${max}` : "—"}
                          </td>
                          <td className="px-4 py-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {pct !== null ? `${pct}%` : "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: WRONG-ANSWER NOTEBOOK */}
          {classSubTab === "WRONG_BOOK" && (
            <div className="space-y-3">
              {wrongNotebookEntries.length === 0 ? (
                <div className="p-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                  <div className="text-base font-serif font-extrabold text-emerald-900 dark:text-emerald-200">
                    {tx({
                      vi: "Sổ câu làm sai đang trống 🎉",
                      en: "Your Wrong-Answer Notebook is empty 🎉",
                      zh: "您的错题本目前为空 🎉",
                    })}
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">
                    {tx({
                      vi: "Mỗi khi bạn trả lời sai câu nào trong Quiz tính giờ, hệ thống sẽ tự động lưu lại đây kèm đáp án và lời giải để bạn ôn tập trọng tâm.",
                      en: "Any question you miss in a Timed Quiz is automatically collected here with full rationale for targeted review.",
                      zh: "在计时测验中答错的题目会自动收录于此并附完整解析，便于针对性查漏补缺。",
                    })}
                  </p>
                </div>
              ) : (
                wrongNotebookEntries.map((entry, i) => (
                  <div
                    key={`${entry.itemId}_${i}`}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 shadow-xs space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-bold">
                        {entry.itemTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedItemId(entry.itemId);
                          setClassSubTab("COURSE");
                        }}
                        className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        {tx({
                          vi: "Làm lại Quiz →",
                          en: "Retry Quiz →",
                          zh: "重做测验 →",
                        })}
                      </button>
                    </div>
                    <div className="text-sm font-serif font-bold text-slate-900 dark:text-white">
                      {renderAcademicInline(entry.questionContent)}
                    </div>
                    {entry.answerHint && (
                      <div className="text-xs text-emerald-900 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-xl">
                        <strong>
                          {tx({
                            vi: "Đáp án đúng:",
                            en: "Correct Answer:",
                            zh: "参考答案：",
                          })}
                        </strong>{" "}
                        {renderAcademicInline(entry.answerHint)}
                      </div>
                    )}
                    {entry.explanation && (
                      <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {renderAcademicInline(entry.explanation)}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 5: ANNOUNCEMENTS */}
          {classSubTab === "ANNOUNCEMENTS" && (
            <div className="space-y-3">
              {announcements.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
                  {tx({
                    vi: "Chưa có thông báo nào.",
                    en: "No announcements yet.",
                    zh: "暂无课程公告。",
                  })}
                </div>
              ) : (
                announcements.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      {ann.isPinned && (
                        <Pin className="w-4 h-4 text-amber-500 shrink-0" />
                      )}
                      <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
                        {ann.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {ann.content}
                    </p>
                    <div className="text-[11px] text-slate-400">
                      {ann.authorName}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 6: PERSONAL STUDY NOTES */}
          {classSubTab === "NOTES" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={tx({
                    vi: "Lưu ghi chú nghiên cứu hoặc ý tưởng đề tài từ khóa học này (lưu trên trình duyệt)...",
                    en: "Save a personal research note or thesis idea for this course (stored locally)...",
                    zh: "记录本课学习心得或论文选题灵感（自动保存在本地浏览器）...",
                  })}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!noteInput.trim()) return;
                    const updated = addClassNoteOrQa(
                      lmsClass.id,
                      selectedItemId,
                      noteInput,
                    );
                    setNotes(updated);
                    setNoteInput("");
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "Lưu", en: "Save", zh: "保存" })}</span>
                </button>
              </div>

              {notes.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
                  {tx({
                    vi: "Chưa có ghi chú cá nhân nào cho khóa học này.",
                    en: "No personal study notes saved for this course yet.",
                    zh: "本课程暂无个人学习笔记。",
                  })}
                </div>
              ) : (
                notes.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <div className="text-[11px] font-mono text-slate-400">
                      {n.authorName} • {n.createdAt.slice(0, 16).replace("T", " ")}
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line">
                      {n.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </section>

        {/* RIGHT DRAWER: COMPLETION RING, CERTIFICATE, BADGES & LABS */}
        {showRightDrawer && (
          <aside className="w-full lg:w-[270px] xl:w-[290px] shrink-0 space-y-4 lg:sticky lg:top-20">
            {/* Block 1: Course Completion Ring & Certificate */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {tx({
                    vi: "Tiến độ & Chứng chỉ",
                    en: "Completion & Certificate",
                    zh: "完成度与结业证书",
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <User className="w-3 h-3" />
                  <span>{tx({ vi: "Hồ sơ", en: "Profile", zh: "资料" })}</span>
                </button>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="relative w-16 h-16 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="3.2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray={`${classStats.completionPercent}, 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-extrabold text-slate-900 dark:text-white">
                    {classStats.completionPercent}%
                  </div>
                </div>
                <div className="text-xs space-y-0.5 min-w-0">
                  <div className="font-bold text-slate-900 dark:text-white truncate">
                    {learner.fullName}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {classStats.completedCount}/{classStats.totalCount}{" "}
                    {tx({
                      vi: "hoạt động",
                      en: "activities",
                      zh: "项已完成",
                    })}
                  </div>
                  <div className="text-[11px] font-mono font-extrabold text-indigo-700 dark:text-indigo-400">
                    {tx({ vi: "Điểm:", en: "Score:", zh: "总评：" })}{" "}
                    {weightedGrade.weightedScore10}/10 (
                    {weightedGrade.letterGrade})
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCertOpen(true)}
                disabled={!weightedGrade.certificateEligible}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  weightedGrade.certificateEligible
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-xs cursor-pointer"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                }`}
              >
                <Award className="w-4 h-4" />
                <span>
                  {weightedGrade.certificateEligible
                    ? tx({
                        vi: "Xuất Chứng nhận Hoàn thành (PDF)",
                        en: "Open Completion Certificate (PDF)",
                        zh: "查看并导出结业证书 (PDF)",
                      })
                    : tx({
                        vi: `Cần ≥${effectiveSyllabus.certificateMinCompletion}% & ≥${effectiveSyllabus.certificateMinScore10}/10`,
                        en: `Requires ≥${effectiveSyllabus.certificateMinCompletion}% & ≥${effectiveSyllabus.certificateMinScore10}/10`,
                        zh: `需完成 ≥${effectiveSyllabus.certificateMinCompletion}% 且 ≥${effectiveSyllabus.certificateMinScore10}/10`,
                      })}
                </span>
              </button>
            </div>

            {/* Block 2: Course Badges */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {tx({
                  vi: "Huy hiệu học thuật",
                  en: "Course Badges",
                  zh: "学术成就徽章",
                })}
              </div>
              <div className="space-y-1.5">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-xs ${
                      b.earned
                        ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
                        : "bg-slate-50/70 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-55"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${b.color} text-white flex items-center justify-center shrink-0 text-xs font-black`}
                    >
                      {b.earned ? "★" : "☆"}
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 dark:text-white truncate">
                        {tx(b.title)}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {tx(b.description)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Block 3: Connected Interactive Labs */}
            {lmsClass.relatedLabs && lmsClass.relatedLabs.length > 0 && (
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {tx({
                      vi: "Phòng Lab Thực hành Liên kết",
                      en: "Connected Interactive Labs",
                      zh: "课程联动实训实验室",
                    })}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {lmsClass.relatedLabs.map((lab, idx) => (
                    <Link
                      key={idx}
                      href={localizePath(lab.href)}
                      className="w-full px-3 py-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/35 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800/80 text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-2 transition"
                    >
                      <span className="truncate">{tx(lab.label)}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Learner Profile Modal (for Certificate Personalization) */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4"
          >
            <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
              {tx({
                vi: "Cập nhật Hồ sơ Học viên (Hiển thị trên Chứng chỉ PDF)",
                en: "Learner Profile (Printed on Completion Certificate)",
                zh: "更新学员资料（用于生成 PDF 结业证书）",
              })}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({
                    vi: "Họ và tên đầy đủ",
                    en: "Full Name",
                    zh: "姓名",
                  })}
                </label>
                <input
                  type="text"
                  required
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({
                    vi: "Mã số SV / Học viên / ORCID",
                    en: "Student / Researcher ID",
                    zh: "学号 / 研究者编号",
                  })}
                </label>
                <input
                  type="text"
                  value={profCode}
                  onChange={(e) => setProfCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {tx({
                    vi: "Trường / Viện / Đơn vị công tác",
                    en: "University / Institution",
                    zh: "所属院校 / 科研机构",
                  })}
                </label>
                <input
                  type="text"
                  value={profInst}
                  onChange={(e) => setProfInst(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                {tx({ vi: "Đóng", en: "Cancel", zh: "取消" })}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                {tx({
                  vi: "Lưu Hồ sơ",
                  en: "Save Profile",
                  zh: "保存资料",
                })}
              </button>
            </div>
          </form>
        </div>
      )}

      {certOpen && (
        <LmsCertificateModal
          lmsClass={lmsClass}
          learner={learner}
          grade={weightedGrade}
          onClose={() => setCertOpen(false)}
          onEditProfile={() => {
            setCertOpen(false);
            setProfileModalOpen(true);
          }}
        />
      )}
    </div>
  );
}
