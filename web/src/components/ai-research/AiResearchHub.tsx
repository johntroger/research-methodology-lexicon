"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import {
  Printer,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  GitBranch,
  Wrench,
  Terminal,
  Scale,
  BookOpen,
  Download,
  ShieldCheck,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import { AI_RESEARCH_DICTIONARY_LINKS } from "@/lib/dictionary-links";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { AI_HUB_TABS_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";
import {
  DEFAULT_AI_PASSPORT,
  buildAiTransparencyAppendixMarkdown,
  type AiResearchPassport,
} from "@/lib/ai-research-algorithms";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

const WorkflowMapView = dynamic(() => import("@/components/ai-research/WorkflowMapView"), { ssr: false });
const AiToolsDirectoryView = dynamic(() => import("@/components/ai-research/AiToolsDirectoryView"), { ssr: false });
const PromptLibraryView = dynamic(() => import("@/components/ai-research/PromptLibraryView"), { ssr: false });
const DisclosureBuilderView = dynamic(() => import("@/components/ai-research/DisclosureBuilderView"), { ssr: false });
const AiGuidesView = dynamic(() => import("@/components/ai-research/AiGuidesView"), { ssr: false });
const LiveCitationVerifierPanel = dynamic(() => import("@/components/ai-research/LiveCitationVerifierPanel"), { ssr: false });
const IrbPiiRedactorPanel = dynamic(() => import("@/components/ai-research/IrbPiiRedactorPanel"), { ssr: false });
const HumanAiCoderLabPanel = dynamic(() => import("@/components/ai-research/HumanAiCoderLabPanel"), { ssr: false });
const PromptQualityLinterPanel = dynamic(() => import("@/components/ai-research/PromptQualityLinterPanel"), { ssr: false });
const RebuttalWorkbenchPanel = dynamic(() => import("@/components/ai-research/RebuttalWorkbenchPanel"), { ssr: false });
const StatcheckAuditorPanel = dynamic(() => import("@/components/ai-research/StatcheckAuditorPanel"), { ssr: false });
const ClaimFaithfulnessPanel = dynamic(() => import("@/components/ai-research/ClaimFaithfulnessPanel"), { ssr: false });
const StylometryHeatmapPanel = dynamic(() => import("@/components/ai-research/StylometryHeatmapPanel"), { ssr: false });
const LlmBatchCostSimulatorPanel = dynamic(() => import("@/components/ai-research/LlmBatchCostSimulatorPanel"), { ssr: false });
const PromptStudioArchitectPanel = dynamic(() => import("@/components/ai-research/PromptStudioArchitectPanel"), { ssr: false });
const CreditAuthorshipAuditorPanel = dynamic(() => import("@/components/ai-research/CreditAuthorshipAuditorPanel"), { ssr: false });
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  AiHubTab,
  StageId,
  ResearchProjectContext,
  OFFICIAL_AI_POLICY_LINKS,
} from "@/lib/ai-research-data";

export const TAB_ROUTES: Record<AiHubTab, string> = {
  workflow: "/ai-nghien-cuu/hoach-dinh",
  tools: "/ai-nghien-cuu/cong-cu",
  prompts: "/ai-nghien-cuu/prompt",
  disclosure: "/ai-nghien-cuu/khai-bao",
  guides: "/ai-nghien-cuu/cam-nang",
};

const TAB_CONFIG: {
  id: AiHubTab;
  href: string;
  labelVi: string;
  labelEn: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "workflow", href: TAB_ROUTES.workflow, labelVi: "Hoạch định AI", labelEn: "AI Planner", icon: GitBranch },
  { id: "tools", href: TAB_ROUTES.tools, labelVi: "Gợi ý Công cụ", labelEn: "Tool Finder", icon: Wrench },
  { id: "prompts", href: TAB_ROUTES.prompts, labelVi: "Xưởng Prompt", labelEn: "Prompt Studio", icon: Terminal },
  { id: "disclosure", href: TAB_ROUTES.disclosure, labelVi: "Tuân thủ & Khai báo", labelEn: "Compliance", icon: Scale },
  { id: "guides", href: TAB_ROUTES.guides, labelVi: "Kiểm tra & Cẩm nang", labelEn: "Auditor & Guides", icon: BookOpen },
];

const DEFAULT_PROJECT_CONTEXT: ResearchProjectContext = {
  topic: "",
  discipline: "Business & Management",
  researchType: "quantitative",
  stageId: "ideation",
  privacyLevel: "public",
  outputGoal: "q1",
};

const STORAGE_CONTEXT_KEY = "rv_ai_project_context";
const STORAGE_STAGE_KEY = "rv_ai_tool_stage_filter";
const STORAGE_PROMPT_FOCUS_KEY = "rv_ai_focused_prompt";
const STORAGE_HANDOFF_TOOLS_KEY = "rv_ai_handoff_tools";
const STORAGE_PASSPORT_KEY = "rv_ai_research_passport_v1";

function AiResearchHubContent({
  initialTab = "workflow",
}: {
  initialTab?: AiHubTab;
}) {
  const router = useRouter();

  const { lang: siteLang, setLanguage: setSiteLanguage, tx, localizePath } = useLanguage();
  const [languageMode, setLanguageMode] = useState<"vi" | "en">(siteLang === "vi" ? "vi" : "en");

  useEffect(() => {
    setLanguageMode(siteLang === "vi" ? "vi" : "en");
  }, [siteLang]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab] = useState<AiHubTab>(initialTab);
  const [toolStageFilter, setToolStageFilter] = useState<StageId | "all">("all");
  const [projectContext, setProjectContext] = useState<ResearchProjectContext>(
    DEFAULT_PROJECT_CONTEXT
  );
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [handoffToolIds, setHandoffToolIds] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [passport, setPassport] = useState<AiResearchPassport>(DEFAULT_AI_PASSPORT);

  useEffect(() => {
    try {
      const rawP = localStorage.getItem(STORAGE_PASSPORT_KEY);
      if (rawP) {
        setPassport({ ...DEFAULT_AI_PASSPORT, ...JSON.parse(rawP) });
      }
    } catch {
      // ignore
    }
  }, []);

  const updatePassport = useCallback((patch: Partial<AiResearchPassport>) => {
    setPassport((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_PASSPORT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }

    // Hydrate cross-route context & one-shot handoff data from sessionStorage
    try {
      const savedCtx = sessionStorage.getItem(STORAGE_CONTEXT_KEY);
      if (savedCtx) {
        const parsed = JSON.parse(savedCtx);
        if (parsed && typeof parsed === "object") {
          setProjectContext({ ...DEFAULT_PROJECT_CONTEXT, ...parsed });
        }
      }
      if (initialTab === "tools") {
        const savedStage = sessionStorage.getItem(STORAGE_STAGE_KEY);
        if (savedStage) {
          setToolStageFilter(savedStage as StageId);
          sessionStorage.removeItem(STORAGE_STAGE_KEY);
        }
      }
      if (initialTab === "prompts") {
        const savedPrompt = sessionStorage.getItem(STORAGE_PROMPT_FOCUS_KEY);
        if (savedPrompt) {
          setFocusedPromptId(savedPrompt);
          sessionStorage.removeItem(STORAGE_PROMPT_FOCUS_KEY);
        }
      }
      if (initialTab === "disclosure") {
        const savedTools = sessionStorage.getItem(STORAGE_HANDOFF_TOOLS_KEY);
        if (savedTools) {
          const parsedTools = JSON.parse(savedTools);
          if (Array.isArray(parsedTools) && parsedTools.length > 0) {
            setHandoffToolIds(parsedTools);
          }
          sessionStorage.removeItem(STORAGE_HANDOFF_TOOLS_KEY);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, [initialTab]);

  const handleUpdateContext = useCallback((ctx: ResearchProjectContext) => {
    setProjectContext(ctx);
    try {
      sessionStorage.setItem(STORAGE_CONTEXT_KEY, JSON.stringify(ctx));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setSiteLanguage(mode);
    const effective: "vi" | "en" = mode === "vi" ? "vi" : "en";
    setLanguageMode(effective);
    localStorage.setItem("rv_lang", effective);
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
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const handleJumpToToolsForStage = (stageId: StageId) => {
    try {
      sessionStorage.setItem(STORAGE_STAGE_KEY, stageId);
    } catch {
      // Ignore
    }
    router.push(localizePath(TAB_ROUTES.tools));
  };

  const handleJumpToPrompt = (promptId: string) => {
    try {
      sessionStorage.setItem(STORAGE_PROMPT_FOCUS_KEY, promptId);
    } catch {
      // Ignore
    }
    router.push(localizePath(TAB_ROUTES.prompts));
  };

  const handleHandoffToolsToDisclosure = (toolIds: string[]) => {
    try {
      sessionStorage.setItem(STORAGE_HANDOFF_TOOLS_KEY, JSON.stringify(toolIds));
    } catch {
      // Ignore
    }
    router.push(localizePath(TAB_ROUTES.disclosure));
  };

  return (
    <div
      className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}
    >
      <div className="min-h-screen flex flex-col bg-[#f4f8fb] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {/* Global Header */}
        <SiteHeader
          languageMode={siteLang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Sub-Header with real URL links */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm sticky top-16 z-40">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 to-teal-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-bold leading-none mb-0.5">
                  {tx({
                    vi: "Không gian Tương tác · Gợi ý Trực tiếp",
                    en: "Interactive AI Research Workbench",
                    zh: "交互式 AI 科研工作台 · 实时建议",
                  })}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {tx({
                    vi: "AI trong Nghiên cứu · Hoạch định, Xưởng Prompt & Kiểm tra",
                    en: "AI in Scientific Research · Planner, Studio & Auditor",
                    zh: "AI 赋能科学研究 · 规划、Prompt 工坊与合规核查",
                  })}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full">
              <div
                aria-label={tx({ vi: "Các phân khu AI Hub", en: "AI Hub sections", zh: "AI 科研中心模块" })}
                className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                {TAB_CONFIG.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <Link
                      key={tab.id}
                      href={localizePath(tab.href)}
                      aria-current={active ? "page" : undefined}
                      className={`px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap ${
                        active
                          ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Icon size={13} className="shrink-0" />
                      <span>
                        {tx({
                          vi: tab.labelVi,
                          en: tab.labelEn,
                          zh: AI_HUB_TABS_ZH[tab.id].label,
                        })}
                      </span>
                    </Link>
                  );
                })}
              </div>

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

          {/* Persistent AI Research Passport Strip */}
          <div className="border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-900/60">
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 font-bold text-cyan-700 dark:text-cyan-400">
                  <ShieldCheck size={12} />
                  <span>AI Passport:</span>
                </span>
                <span>
                  Prompt: <strong>{passport.promptScore !== null ? `${passport.promptScore}/100` : "—"}</strong>
                </span>
                <span>
                  IRB PII: <strong>{passport.irbRedactedCount !== null ? `${passport.irbRedactedCount} masked` : "—"}</strong>
                </span>
                <span>
                  Cohen&apos;s κ: <strong>{passport.cohensKappa !== null ? passport.cohensKappa.toFixed(3) : "—"}</strong>
                </span>
                <span>
                  DOI Audit: <strong>{passport.citationsVerifiedSummary ? "✓" : "—"}</strong>
                </span>
                <span>
                  Disclosure: <strong>{passport.disclosureText ? "✓" : "—"}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const md = buildAiTransparencyAppendixMarkdown(
                    { ...passport, topic: projectContext.topic || passport.topic },
                    siteLang
                  );
                  downloadTextFile(md, makeReportFilename("ai-transparency-appendix", "q1", "md"));
                  showToast(
                    tx({
                      vi: "Đã xuất Hồ sơ Minh bạch AI trọn gói (.md)",
                      en: "Exported AI Transparency Appendix (.md)",
                      zh: "已导出 AI 透明度与可复现附录 (.md)",
                    })
                  );
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-cyan-600 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={11} />
                <span>
                  {tx({
                    vi: "Xuất AI Transparency Appendix (.md)",
                    en: "Export AI Appendix (.md)",
                    zh: "导出 AI 透明度附录 (.md)",
                  })}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 space-y-6">
          <DictionaryConceptStrip
            items={AI_RESEARCH_DICTIONARY_LINKS[activeTab]}
            languageMode={siteLang}
            accent="cyan"
          />
          {activeTab === "workflow" && (
            <>
              <WorkflowMapView
                languageMode={siteLang}
                projectContext={projectContext}
                onChangeContext={handleUpdateContext}
                onJumpToToolsForStage={handleJumpToToolsForStage}
                onJumpToPrompt={handleJumpToPrompt}
                onToast={showToast}
              />
              <HumanAiCoderLabPanel
                languageMode={siteLang}
                onKappaComputed={(k) => updatePassport({ cohensKappa: k })}
                onToast={showToast}
              />
            </>
          )}
          {activeTab === "tools" && (
            <>
              <AiToolsDirectoryView
                languageMode={siteLang}
                initialStageFilter={toolStageFilter}
                onHandoffToDisclosure={(ids) => {
                  updatePassport({ selectedTools: ids });
                  handleHandoffToolsToDisclosure(ids);
                }}
              />
              <LlmBatchCostSimulatorPanel languageMode={siteLang} onToast={showToast} />
            </>
          )}
          {activeTab === "prompts" && (
            <>
              <PromptStudioArchitectPanel
                languageMode={siteLang}
                projectTopic={projectContext.topic}
                onScoreLogged={(s) => updatePassport({ promptScore: s })}
                onToast={showToast}
              />
              <PromptQualityLinterPanel
                languageMode={siteLang}
                onScoreLogged={(s) => updatePassport({ promptScore: s })}
                onToast={showToast}
              />
              <PromptLibraryView
                languageMode={siteLang}
                projectContext={projectContext}
                onChangeContext={handleUpdateContext}
                focusedPromptId={focusedPromptId}
                onClearFocus={() => setFocusedPromptId(null)}
                onToast={showToast}
              />
            </>
          )}
          {activeTab === "disclosure" && (
            <>
              <CreditAuthorshipAuditorPanel
                languageMode={siteLang}
                onSaveStatement={(text) => updatePassport({ disclosureText: text })}
                onToast={showToast}
              />
              <IrbPiiRedactorPanel
                languageMode={siteLang}
                onRedactionComplete={(count) => updatePassport({ irbRedactedCount: count })}
                onToast={showToast}
              />
              <DisclosureBuilderView
                languageMode={siteLang}
                handoffToolIds={handoffToolIds}
                onClearHandoff={() => setHandoffToolIds(null)}
                onSaveDisclosure={(text) => updatePassport({ disclosureText: text })}
                onToast={showToast}
              />
            </>
          )}
          {activeTab === "guides" && (
            <>
              <StatcheckAuditorPanel languageMode={siteLang} />
              <ClaimFaithfulnessPanel languageMode={siteLang} onToast={showToast} />
              <StylometryHeatmapPanel languageMode={siteLang} />
              <LiveCitationVerifierPanel
                languageMode={siteLang}
                onAuditComplete={(summary) =>
                  updatePassport({ citationsVerifiedSummary: summary })
                }
                onToast={showToast}
              />
              <RebuttalWorkbenchPanel languageMode={siteLang} onToast={showToast} />
              <AiGuidesView languageMode={siteLang} onToast={showToast} />
            </>
          )}
        </main>

        {/* Official References Footer */}
        <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 mt-12">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {tx({
                  vi: "Nguồn chính sách AI xuất bản quốc tế chính thức:",
                  en: "Official International AI Publishing Guidelines:",
                  zh: "国际官方 AI 学术出版指南：",
                })}
              </div>
              <Link
                href={localizePath(TAB_ROUTES.disclosure)}
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
              >
                {tx({
                  vi: "Mở Kiểm tra Tuân thủ & Khai báo →",
                  en: "Open Compliance & Disclosure →",
                  zh: "打开合规核查与 AI 披露 →",
                })}
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_AI_POLICY_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition"
                >
                  <span>{link.label}</span>
                  <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>
        </footer>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-600 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
            <CheckCircle2 size={14} />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AiResearchHub({
  initialTab = "workflow",
}: {
  initialTab?: AiHubTab;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#f4f8fb] dark:bg-[#070B14] text-sm text-slate-500">
          Loading AI Research Hub...
        </div>
      }
    >
      <AiResearchHubContent initialTab={initialTab} />
    </Suspense>
  );
}
