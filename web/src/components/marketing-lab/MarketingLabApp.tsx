"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Printer,
  ExternalLink,
  CheckCircle2,
  FolderKanban,
  Plus,
  Download,
  Trash2,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import { MARKETING_LAB_DICTIONARY_LINKS } from "@/lib/dictionary-links";
import {
  useLanguage,
  tx as txLang,
  withLocalePrefix,
  type SupportedLanguage,
} from "@/lib/i18n";

const PccLabView = dynamic(() => import("@/components/marketing-lab/PccLabView"), { ssr: false });
const BooleanLabView = dynamic(() => import("@/components/marketing-lab/BooleanLabView"), { ssr: false });
const DatabaseLabView = dynamic(() => import("@/components/marketing-lab/DatabaseLabView"), { ssr: false });
const ActiveScreeningLabView = dynamic(() => import("@/components/marketing-lab/ActiveScreeningLabView"), { ssr: false });
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import { LabTab, HandoffPayload } from "@/lib/marketing-lab-data";
import {
  SavedLabProject,
  ScreeningDoc,
  buildPrismaProtocolMarkdown,
} from "@/lib/marketing-lab-algorithms";

const STORAGE_PROJECTS_KEY = "rv_mkt_lab_projects_v1";
const STORAGE_HANDOFF_KEY = "rv_mkt_lab_handoff_v1";
const STORAGE_SCREENING_KEY = "rv_mkt_lab_screening_docs_v1";

const LAB_ROUTE_MAP: Record<LabTab, string> = {
  pcc: "/marketing-lab/pcc",
  boolean: "/marketing-lab/boolean",
  database: "/marketing-lab/data-prisma",
  screening: "/marketing-lab/screening",
};

const METHODOLOGY_LINKS = [
  {
    label: "JBI Scoping Reviews Manual",
    href: "https://jbi-global-wiki.refined.site/space/MANUAL",
  },
  {
    label: "Donthu et al. (2021) Bibliometrics",
    href: "https://doi.org/10.1016/j.jbusres.2021.04.070",
  },
  {
    label: "Paul et al. (2021) SPAR-4-SLR",
    href: "https://doi.org/10.1111/ijcs.12695",
  },
  {
    label: "PRISMA-S Search Reporting",
    href: "https://doi.org/10.1186/s13643-020-01542-z",
  },
  {
    label: "Scopus Search Tips",
    href: "https://www.elsevier.com/solutions/scopus/how-scopus-works/content",
  },
  {
    label: "Web of Science Help",
    href: "https://webofscience.help.clarivate.com/",
  },
];

function createDefaultProject(
  index = 1,
  lang: SupportedLanguage = "vi"
): SavedLabProject {
  return {
    id: `proj-${Date.now()}-${index}`,
    name: txLang(lang, {
      vi: `Dự án Marketing #${index}`,
      en: `Marketing Project #${index}`,
      zh: `营销研究项目 #${index}`,
    }),
    updatedAt: new Date().toISOString(),
    pccTopicText: "",
    booleanQuery: "",
    lastLiveHits: null,
    prismaIdentified: 0,
    prismaDuplicates: 0,
    screeningIncluded: 0,
    screeningExcluded: 0,
  };
}

function MarketingLabContent({ initialLab = "pcc" }: { initialLab?: LabTab }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const { lang: siteLang, setLanguage: setSiteLanguage, tx } = useLanguage();
  const t = useCallback(
    (vi: string, en: string, zh: string) => tx({ vi, en, zh }),
    [tx]
  );
  const legacyLang: "vi" | "en" = siteLang === "vi" ? "vi" : "en";

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeLab, setActiveLab] = useState<LabTab>(initialLab);
  const [handoffPayload, setHandoffPayload] = useState<HandoffPayload | null>(null);
  const [screeningDocs, setScreeningDocs] = useState<ScreeningDoc[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Persistent Project Workspace (up to 5 projects in localStorage)
  const [projects, setProjects] = useState<SavedLabProject[]>([
    createDefaultProject(1, siteLang),
  ]);
  const [activeProjectId, setActiveProjectId] = useState<string>("");

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);

    try {
      const raw = localStorage.getItem(STORAGE_PROJECTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
          setActiveProjectId(parsed[0].id);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    const def = createDefaultProject(1, siteLang);
    setProjects([def]);
    setActiveProjectId(def.id);
  }, [siteLang]);

  useEffect(() => {
    setActiveLab(initialLab);
  }, [initialLab]);

  useEffect(() => {
    try {
      const rawHandoff = sessionStorage.getItem(STORAGE_HANDOFF_KEY);
      if (rawHandoff) {
        setHandoffPayload(JSON.parse(rawHandoff));
        sessionStorage.removeItem(STORAGE_HANDOFF_KEY);
      }
      const rawDocs = sessionStorage.getItem(STORAGE_SCREENING_KEY);
      if (rawDocs) {
        setScreeningDocs(JSON.parse(rawDocs));
        sessionStorage.removeItem(STORAGE_SCREENING_KEY);
      }
    } catch {
      // ignore sessionStorage errors
    }
  }, [initialLab]);

  useEffect(() => {
    const labParam = searchParams.get("lab");
    if (
      labParam === "boolean" ||
      labParam === "pcc" ||
      labParam === "database" ||
      labParam === "screening"
    ) {
      setActiveLab(labParam);
    }
  }, [searchParams]);

  const persistProjects = useCallback((next: SavedLabProject[]) => {
    setProjects(next);
    try {
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0];

  const updateActiveProject = useCallback(
    (patch: Partial<SavedLabProject>) => {
      setProjects((prev) => {
        const next = prev.map((p) =>
          p.id === (activeProjectId || prev[0]?.id)
            ? { ...p, ...patch, updatedAt: new Date().toISOString() }
            : p
        );
        try {
          localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [activeProjectId]
  );

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setSiteLanguage(mode);
  };

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    applyDocumentTheme(next);
  };

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const switchLab = (lab: LabTab) => {
    setActiveLab(lab);
    router.push(withLocalePrefix(LAB_ROUTE_MAP[lab], siteLang), {
      scroll: false,
    });
  };

  const handleHandoffToBoolean = useCallback(
    (payload: HandoffPayload) => {
      setHandoffPayload(payload);
      try {
        sessionStorage.setItem(STORAGE_HANDOFF_KEY, JSON.stringify(payload));
      } catch {
        // ignore
      }
      setActiveLab("boolean");
      router.push(withLocalePrefix(LAB_ROUTE_MAP.boolean, siteLang), {
        scroll: true,
      });
    },
    [router, siteLang]
  );

  const handleSendToScreening = useCallback(
    (docs: ScreeningDoc[]) => {
      setScreeningDocs(docs);
      try {
        sessionStorage.setItem(STORAGE_SCREENING_KEY, JSON.stringify(docs));
      } catch {
        // ignore
      }
      setActiveLab("screening");
      router.push(withLocalePrefix(LAB_ROUTE_MAP.screening, siteLang), {
        scroll: true,
      });
      showToast(
        t(
          `Đã nạp ${docs.length} bài vào Xưởng Sàng lọc TF-IDF`,
          `Loaded ${docs.length} papers into Active Screening (TF-IDF)`,
          `已将 ${docs.length} 篇文献导入主动学习筛选（TF-IDF）`
        )
      );
    },
    [router, siteLang, t, showToast]
  );

  const handleCreateProject = () => {
    if (projects.length >= 5) {
      showToast(
        t(
          "Tối đa 5 dự án lưu cục bộ",
          "Maximum 5 saved projects reached",
          "最多可保存 5 个本地项目"
        )
      );
      return;
    }
    const created = createDefaultProject(projects.length + 1, siteLang);
    const next = [...projects, created];
    persistProjects(next);
    setActiveProjectId(created.id);
    showToast(
      t("Đã tạo dự án mới", "Created new project slot", "已创建新项目")
    );
  };

  const handleDeleteProject = () => {
    if (projects.length <= 1) return;
    const next = projects.filter((p) => p.id !== activeProject.id);
    persistProjects(next);
    setActiveProjectId(next[0].id);
    showToast(t("Đã xóa dự án", "Deleted project", "已删除项目"));
  };

  const handleExportProtocolPack = () => {
    const md = buildPrismaProtocolMarkdown(activeProject, legacyLang);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PRISMA-S-Protocol-${activeProject.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(
      t(
        "Đã xuất Hồ sơ PRISMA-S trọn gói (.md)",
        "Exported PRISMA-S Protocol Pack (.md)",
        "已导出 PRISMA-S 检索方案包（.md）"
      )
    );
  };

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="min-h-screen flex flex-col bg-[#f4f6fb] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {/* Global Ecosystem Header */}
        <SiteHeader
          languageMode={siteLang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* 4-Step Pipeline Sub-Header */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm sticky top-16 z-40">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl font-mono font-bold text-base flex items-center justify-center text-white shadow-sm shrink-0 ${
                  activeLab === "pcc"
                    ? "bg-gradient-to-br from-blue-600 to-purple-600"
                    : activeLab === "boolean"
                      ? "bg-gradient-to-br from-teal-600 to-blue-600"
                      : activeLab === "database"
                        ? "bg-gradient-to-br from-[#087f79] to-[#173b50]"
                        : "bg-gradient-to-br from-cyan-600 to-indigo-600"
                }`}
              >
                {activeLab === "pcc"
                  ? "01"
                  : activeLab === "boolean"
                    ? "02"
                    : activeLab === "database"
                      ? "03"
                      : "04"}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold leading-none mb-0.5">
                  {tx({
                    vi: "Xưởng Nghiên cứu Marketing Tương tác Cao",
                    en: "Algorithm-Powered Marketing Research Workbench",
                    zh: "交互式营销研究算法工作台",
                  })}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {activeLab === "pcc"
                    ? tx({
                        vi: "01. PCC Lab · Tách PCC tự động & Câu hỏi nghiên cứu",
                        en: "01. PCC Lab · Auto-Extractor & Keyword Builder",
                        zh: "01. PCC Lab · 自动提取与研究问题构建",
                      })
                    : activeLab === "boolean"
                      ? tx({
                          vi: "02. Boolean Lab · Kiểm lỗi AST & Chạy thử 250M+ bài thật",
                          en: "02. Boolean Lab · AST Linter & Live OpenAlex Search",
                          zh: "02. Boolean Lab · AST 语法检查与 OpenAlex 实时检索",
                        })
                      : activeLab === "database"
                        ? tx({
                            vi: "03. Database Lab · Khử trùng Scopus/WoS & PRISMA 2020",
                            en: "03. Database Lab · Deduplication, Thesaurus & PRISMA",
                            zh: "03. Database Lab · Scopus/WoS 去重与 PRISMA 2020",
                          })
                        : tx({
                            vi: "04. Screening Lab · Sàng lọc Học máy (TF-IDF + Cosine)",
                            en: "04. Screening Lab · Active Learning (TF-IDF + Cosine)",
                            zh: "04. Screening Lab · 主动学习筛选（TF-IDF + Cosine）",
                          })}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full">
              <nav
                aria-label={tx({ vi: "Chuyển đổi phòng thực hành", en: "Switch practice lab", zh: "切换实训实验室" })}
                className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                {(
                  [
                    { id: "pcc", label: tx({ vi: "01. PCC Lab", en: "01. PCC Lab", zh: "01. PCC 实训" }), active: "bg-white dark:bg-purple-600 text-purple-700 dark:text-white shadow-xs" },
                    { id: "boolean", label: tx({ vi: "02. Boolean & Live", en: "02. Boolean & Live", zh: "02. Boolean 检索" }), active: "bg-white dark:bg-teal-600 text-teal-700 dark:text-white shadow-xs" },
                    { id: "database", label: tx({ vi: "03. Data & PRISMA", en: "03. Data & PRISMA", zh: "03. 数据库与 PRISMA" }), active: "bg-white dark:bg-[#087f79] text-[#087f79] dark:text-white shadow-xs" },
                    { id: "screening", label: tx({ vi: "04. Screening AI", en: "04. Screening AI", zh: "04. AI 筛选" }), active: "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-xs" },
                  ] as const
                ).map((item) => (
                  <Link
                    key={item.id}
                    href={withLocalePrefix(LAB_ROUTE_MAP[item.id], siteLang)}
                    aria-current={activeLab === item.id ? "page" : undefined}
                    onClick={() => setActiveLab(item.id)}
                    className={`px-2.5 py-1.5 rounded-lg transition whitespace-nowrap ${
                      activeLab === item.id
                        ? item.active
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => window.print()}
                title={tx({ vi: "In / Lưu PDF", en: "Print / Save PDF", zh: "打印 / 保存 PDF" })}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <Printer size={15} />
              </button>
            </div>
          </div>

          {/* Persistent Project Workspace Bar */}
          <div className="border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-900/60">
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300">
                  <FolderKanban size={13} className="text-purple-600" />
                  <span>{tx({ vi: "Dự án tự lưu:", en: "Saved Project:", zh: "已保存项目：" })}</span>
                </span>
                <select
                  value={activeProject.id}
                  onChange={(e) => setActiveProjectId(e.target.value)}
                  className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleCreateProject}
                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-400 inline-flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Plus size={12} />
                  <span>{tx({ vi: "Mới", en: "New", zh: "新建" })}</span>
                </button>
                {projects.length > 1 && (
                  <button
                    type="button"
                    onClick={handleDeleteProject}
                    title={tx({ vi: "Xóa dự án", en: "Delete project", zh: "删除项目" })}
                    className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                <span>
                  OpenAlex:{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {activeProject.lastLiveHits !== null
                      ? activeProject.lastLiveHits.toLocaleString()
                      : "—"}
                  </strong>
                </span>
                <span>
                  PRISMA:{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {activeProject.prismaIdentified} / −{activeProject.prismaDuplicates} dup
                  </strong>
                </span>
                <span>
                  Screening:{" "}
                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {activeProject.screeningIncluded} ✓
                  </strong>{" "}
                  /{" "}
                  <strong className="text-rose-600 dark:text-rose-400">
                    {activeProject.screeningExcluded} ✗
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={handleExportProtocolPack}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-purple-600 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} />
                  <span>{t("Xuất PRISMA-S (.md)", "PRISMA-S Pack (.md)", "导出 PRISMA-S（.md）")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 space-y-5">
          <DictionaryConceptStrip
            items={MARKETING_LAB_DICTIONARY_LINKS[activeLab]}
            languageMode={siteLang}
            accent="purple"
          />
          {activeLab === "pcc" ? (
            <PccLabView
              languageMode={siteLang}
              onToast={showToast}
              onHandoffToBoolean={handleHandoffToBoolean}
              savedTopicText={activeProject.pccTopicText}
              onSaveTopicText={(txt) => updateActiveProject({ pccTopicText: txt })}
            />
          ) : activeLab === "boolean" ? (
            <BooleanLabView
              languageMode={legacyLang}
              onToast={showToast}
              handoffPayload={handoffPayload}
              onClearHandoff={() => setHandoffPayload(null)}
              savedBooleanQuery={activeProject.booleanQuery}
              onSaveBooleanQuery={(q) => updateActiveProject({ booleanQuery: q })}
              onLiveHitsRecorded={(hits) =>
                updateActiveProject({ lastLiveHits: hits })
              }
              onSendToScreening={handleSendToScreening}
            />
          ) : activeLab === "database" ? (
            <DatabaseLabView
              languageMode={legacyLang}
              onToast={showToast}
              onPrismaUpdated={({ identified, duplicates }) =>
                updateActiveProject({
                  prismaIdentified: identified,
                  prismaDuplicates: duplicates,
                })
              }
              onSendToScreening={handleSendToScreening}
            />
          ) : (
            <ActiveScreeningLabView
              languageMode={siteLang}
              incomingDocs={screeningDocs}
              onStatsUpdated={({ included, excluded }) =>
                updateActiveProject({
                  screeningIncluded: included,
                  screeningExcluded: excluded,
                })
              }
              onToast={showToast}
            />
          )}
        </main>

        {/* Methodology Footer */}
        <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 mt-12">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t(
                  "Nguồn hướng dẫn phương pháp chính thức:",
                  "Official Methodological References:",
                  "官方方法学参考指南："
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  switchLab(
                    activeLab === "pcc"
                      ? "boolean"
                      : activeLab === "boolean"
                        ? "database"
                        : activeLab === "database"
                          ? "screening"
                          : "pcc"
                  )
                }
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {activeLab === "screening"
                  ? t(
                      "← Quay về 01. PCC Lab",
                      "← Back to 01. PCC Lab",
                      "← 返回 01. PCC 实训"
                    )
                  : t(
                      "Sang bước tiếp theo →",
                      "Next pipeline step →",
                      "进入下一步骤 →"
                    )}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {METHODOLOGY_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  <span>{link.label}</span>
                  <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>
        </footer>

        {/* Toast Notification Pill */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold shadow-xl flex items-center gap-2 border border-slate-700 dark:border-slate-300"
          >
            <CheckCircle2 size={14} className="text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MarketingLabApp({
  initialLab = "pcc",
}: {
  initialLab?: LabTab;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#f4f6fb] dark:bg-[#070B14] text-slate-500 text-sm">
          Loading Marketing Lab...
        </div>
      }
    >
      <MarketingLabContent initialLab={initialLab} />
    </Suspense>
  );
}
