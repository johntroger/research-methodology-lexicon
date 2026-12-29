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
  Upload,
  Trash2,
  Compass,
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
import {
  RESEARCH_DOMAINS,
  ResearchDomainId,
} from "@/lib/research-lab-domains";

const PccLabView = dynamic(() => import("@/components/marketing-lab/PccLabView"), { ssr: false });
const BooleanLabView = dynamic(() => import("@/components/marketing-lab/BooleanLabView"), { ssr: false });
const DatabaseLabView = dynamic(() => import("@/components/marketing-lab/DatabaseLabView"), { ssr: false });
const ActiveScreeningLabView = dynamic(() => import("@/components/marketing-lab/ActiveScreeningLabView"), { ssr: false });
const SynthesisLabView = dynamic(() => import("@/components/marketing-lab/SynthesisLabView"), { ssr: false });
const ProtocolAppraisalLabView = dynamic(() => import("@/components/marketing-lab/ProtocolAppraisalLabView"), { ssr: false });
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import { LabTab, HandoffPayload } from "@/lib/marketing-lab-data";
import {
  SavedLabProject,
  ScreeningDoc,
  buildPrismaProtocolMarkdown,
} from "@/lib/marketing-lab-algorithms";

const LEGACY_STORAGE_PROJECTS_KEY = "rv_mkt_lab_projects_v1";
const STORAGE_PROJECTS_KEY = "rv_research_lab_projects_v2";
const STORAGE_HANDOFF_KEY = "rv_research_lab_handoff_v2";
const STORAGE_SCREENING_KEY = "rv_research_lab_screening_docs_v2";
const STORAGE_SYNTHESIS_KEY = "rv_research_lab_synthesis_docs_v2";

const LAB_ROUTE_MAP: Record<LabTab, string> = {
  pcc: "/research-lab/frameworks",
  boolean: "/research-lab/boolean",
  database: "/research-lab/data-prisma",
  screening: "/research-lab/screening",
  synthesis: "/research-lab/synthesis",
  protocol: "/research-lab/protocol",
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
      vi: `Dự án Nghiên cứu #${index}`,
      en: `Research Project #${index}`,
      zh: `科研综述项目 #${index}`,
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
  const [activeDomain, setActiveDomain] = useState<ResearchDomainId>("marketing");
  const [handoffPayload, setHandoffPayload] = useState<HandoffPayload | null>(null);
  const [screeningDocs, setScreeningDocs] = useState<ScreeningDoc[] | null>(null);
  const [synthesisDocs, setSynthesisDocs] = useState<ScreeningDoc[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Persistent Project Workspace (up to 5 projects in localStorage, auto-migrates v1 -> v2)
  const [projects, setProjects] = useState<SavedLabProject[]>([
    createDefaultProject(1, siteLang),
  ]);
  const [activeProjectId, setActiveProjectId] = useState<string>("");

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);

    try {
      const rawV2 = localStorage.getItem(STORAGE_PROJECTS_KEY);
      const rawLegacy = !rawV2 ? localStorage.getItem(LEGACY_STORAGE_PROJECTS_KEY) : null;
      const raw = rawV2 || rawLegacy;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
          setActiveProjectId(parsed[0].id);
          if (rawLegacy) {
            localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(parsed));
          }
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
      const rawSynth = sessionStorage.getItem(STORAGE_SYNTHESIS_KEY);
      if (rawSynth) {
        setSynthesisDocs(JSON.parse(rawSynth));
        sessionStorage.removeItem(STORAGE_SYNTHESIS_KEY);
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
      labParam === "screening" ||
      labParam === "synthesis" ||
      labParam === "protocol"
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

  const handleSendToSynthesis = useCallback(
    (docs: ScreeningDoc[]) => {
      setSynthesisDocs(docs);
      try {
        sessionStorage.setItem(STORAGE_SYNTHESIS_KEY, JSON.stringify(docs));
      } catch {
        // ignore
      }
      setActiveLab("synthesis");
      router.push(withLocalePrefix(LAB_ROUTE_MAP.synthesis, siteLang), {
        scroll: true,
      });
      showToast(
        t(
          `Đã nạp ${docs.length} bài chọn sang 05. Synthesis Lab`,
          `Loaded ${docs.length} included papers into 05. Synthesis Lab`,
          `已将 ${docs.length} 篇纳入文献送入 05. 计量与合成实验室`
        )
      );
    },
    [router, siteLang, t, showToast]
  );

  const handleExportProjectJson = () => {
    const blob = new Blob([JSON.stringify(activeProject, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `research-lab-project-${activeProject.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("Đã sao lưu dự án (.json)", "Exported project backup (.json)", "已导出项目备份（.json）"));
  };

  const handleImportProjectJson = async (files: FileList | null) => {
    if (!files || !files[0]) return;
    try {
      const parsed = JSON.parse(await files[0].text());
      if (parsed && typeof parsed === "object" && parsed.id && parsed.name) {
        const imported: SavedLabProject = {
          ...createDefaultProject(projects.length + 1, siteLang),
          ...parsed,
          id: `proj-${Date.now()}`,
        };
        const next = [...projects.slice(0, 4), imported];
        persistProjects(next);
        setActiveProjectId(imported.id);
        showToast(t("Đã nạp dự án từ file .json!", "Imported project from .json!", "已从 .json 导入项目！"));
      }
    } catch {
      showToast(t("File dự án .json không hợp lệ", "Invalid project .json file", "无效的项目 .json 文件"));
    }
  };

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
                        : activeLab === "screening"
                          ? "bg-gradient-to-br from-cyan-600 to-indigo-600"
                          : activeLab === "synthesis"
                            ? "bg-gradient-to-br from-indigo-600 to-purple-600"
                            : "bg-gradient-to-br from-emerald-600 to-teal-600"
                }`}
              >
                {activeLab === "pcc"
                  ? "01"
                  : activeLab === "boolean"
                    ? "02"
                    : activeLab === "database"
                      ? "03"
                      : activeLab === "screening"
                        ? "04"
                        : activeLab === "synthesis"
                          ? "05"
                          : "06"}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold leading-none mb-0.5">
                  {tx({
                    vi: "Research Lab Đa ngành (6 Bước Chuẩn Q1)",
                    en: "Multidisciplinary Research Lab (6-Step Q1 Workbench)",
                    zh: "多学科科研实训工作台（6 步 Q1 全流程）",
                  })}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {activeLab === "pcc"
                    ? tx({
                        vi: "01. Frameworks Lab · PCC, PICO, CIMO, SPIDER, TCCM & FINER",
                        en: "01. Frameworks Lab · PCC, PICO, CIMO, SPIDER, TCCM & FINER",
                        zh: "01. 研究框架 · PCC/PICO/CIMO/SPIDER/TCCM 与 FINER",
                      })
                    : activeLab === "boolean"
                      ? tx({
                          vi: "02. Boolean Lab · Dịch 6 CSDL, Seed Recall & Snowballing",
                          en: "02. Boolean Lab · 6-DB Translator, Seed Recall & Snowballing",
                          zh: "02. Boolean 检索 · 6 库转换、种子验证与引文追踪",
                        })
                      : activeLab === "database"
                        ? tx({
                            vi: "03. Data & PRISMA · Khử trùng, Retraction & PRISMA 2020 SVG",
                            en: "03. Data & PRISMA · Dedup, Retraction & PRISMA 2020 SVG",
                            zh: "03. 数据与 PRISMA · 去重、撤稿核查与 PRISMA 2020 SVG",
                          })
                        : activeLab === "screening"
                          ? tx({
                              vi: "04. Screening Lab · TF-IDF, Lý do PRISMA & Dual Cohen's κ",
                              en: "04. Screening Lab · TF-IDF, Exclusion Reasons & Dual κ",
                              zh: "04. 主动学习筛选 · TF-IDF、排除理由与双评审 Kappa",
                            })
                          : activeLab === "synthesis"
                            ? tx({
                                vi: "05. Synthesis Lab · Instant Bibliometrics & Ma trận TCCM/ADO",
                                en: "05. Synthesis Lab · Instant Bibliometrics & TCCM/ADO Matrix",
                                zh: "05. 证据合成 · 即时文献计量看板与 TCCM/ADO 矩阵",
                              })
                            : tx({
                                vi: "06. Protocol & MMAT · Đánh giá Chất lượng & Gói OSF",
                                en: "06. Protocol & MMAT · Quality Appraisal & OSF Export Pack",
                                zh: "06. 质量与方案 · MMAT 评估、PRISMA 清单与 OSF 导出",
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
                    { id: "pcc", label: tx({ vi: "01. Frameworks", en: "01. Frameworks", zh: "01. 框架" }), active: "bg-white dark:bg-purple-600 text-purple-700 dark:text-white shadow-xs" },
                    { id: "boolean", label: tx({ vi: "02. Boolean", en: "02. Boolean", zh: "02. 检索" }), active: "bg-white dark:bg-teal-600 text-teal-700 dark:text-white shadow-xs" },
                    { id: "database", label: tx({ vi: "03. Data & PRISMA", en: "03. PRISMA", zh: "03. PRISMA" }), active: "bg-white dark:bg-[#087f79] text-[#087f79] dark:text-white shadow-xs" },
                    { id: "screening", label: tx({ vi: "04. Screening", en: "04. Screening", zh: "04. 筛选" }), active: "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-xs" },
                    { id: "synthesis", label: tx({ vi: "05. Synthesis", en: "05. Synthesis", zh: "05. 合成" }), active: "bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-xs" },
                    { id: "protocol", label: tx({ vi: "06. Protocol", en: "06. Protocol", zh: "06. 方案" }), active: "bg-white dark:bg-emerald-600 text-emerald-700 dark:text-white shadow-xs" },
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

          {/* Persistent Project Workspace & 7-Domain Switcher Bar */}
          <div className="border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-900/60">
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-bold text-indigo-700 dark:text-indigo-400">
                  <Compass size={13} />
                  <span>{tx({ vi: "Ngành:", en: "Domain:", zh: "学科：" })}</span>
                </span>
                <select
                  value={activeDomain}
                  onChange={(e) => setActiveDomain(e.target.value as ResearchDomainId)}
                  className="px-2 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-950 text-xs font-semibold text-indigo-900 dark:text-indigo-200"
                >
                  {RESEARCH_DOMAINS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {tx({ vi: d.shortVi, en: d.shortEn, zh: d.shortZh })}
                    </option>
                  ))}
                </select>

                <span className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300 ml-1">
                  <FolderKanban size={13} className="text-purple-600" />
                  <span>{tx({ vi: "Dự án:", en: "Project:", zh: "项目：" })}</span>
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
                <button
                  type="button"
                  onClick={handleExportProjectJson}
                  title={tx({ vi: "Sao lưu .json", en: "Export .json backup", zh: "导出 .json 备份" })}
                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 inline-flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Download size={11} />
                  <span>JSON</span>
                </button>
                <label
                  title={tx({ vi: "Nạp dự án .json", en: "Import .json project", zh: "导入 .json 项目" })}
                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 inline-flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Upload size={11} />
                  <span>{tx({ vi: "Nạp", en: "Load", zh: "导入" })}</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={(e) => handleImportProjectJson(e.target.files)}
                  />
                </label>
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
              domainId={activeDomain}
              onToast={showToast}
              onHandoffToBoolean={handleHandoffToBoolean}
              savedTopicText={activeProject.pccTopicText}
              onSaveTopicText={(txt) => updateActiveProject({ pccTopicText: txt })}
            />
          ) : activeLab === "boolean" ? (
            <BooleanLabView
              languageMode={legacyLang}
              domainId={activeDomain}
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
          ) : activeLab === "screening" ? (
            <ActiveScreeningLabView
              languageMode={siteLang}
              incomingDocs={screeningDocs}
              onStatsUpdated={({ included, excluded }) =>
                updateActiveProject({
                  screeningIncluded: included,
                  screeningExcluded: excluded,
                })
              }
              onSendToSynthesis={handleSendToSynthesis}
              onToast={showToast}
            />
          ) : activeLab === "synthesis" ? (
            <SynthesisLabView
              languageMode={siteLang}
              incomingDocs={synthesisDocs}
              onToast={showToast}
            />
          ) : (
            <ProtocolAppraisalLabView
              languageMode={siteLang}
              activeProject={activeProject}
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
                          : activeLab === "screening"
                            ? "synthesis"
                            : activeLab === "synthesis"
                              ? "protocol"
                              : "pcc"
                  )
                }
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {activeLab === "protocol"
                  ? t(
                      "← Quay về 01. Frameworks Lab",
                      "← Back to 01. Frameworks Lab",
                      "← 返回 01. 研究框架"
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
