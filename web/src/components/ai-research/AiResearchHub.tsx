"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import WorkflowMapView from "@/components/ai-research/WorkflowMapView";
import AiToolsDirectoryView from "@/components/ai-research/AiToolsDirectoryView";
import PromptLibraryView from "@/components/ai-research/PromptLibraryView";
import DisclosureBuilderView from "@/components/ai-research/DisclosureBuilderView";
import AiGuidesView from "@/components/ai-research/AiGuidesView";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  AiHubTab,
  StageId,
  ResearchProjectContext,
  OFFICIAL_AI_POLICY_LINKS,
} from "@/lib/ai-research-data";

const VALID_TABS: AiHubTab[] = [
  "workflow",
  "tools",
  "prompts",
  "disclosure",
  "guides",
];

const TAB_CONFIG: {
  id: AiHubTab;
  labelVi: string;
  labelEn: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "workflow", labelVi: "Hoạch định AI", labelEn: "AI Planner", icon: GitBranch },
  { id: "tools", labelVi: "Gợi ý Công cụ", labelEn: "Tool Finder", icon: Wrench },
  { id: "prompts", labelVi: "Xưởng Prompt", labelEn: "Prompt Studio", icon: Terminal },
  { id: "disclosure", labelVi: "Tuân thủ & Khai báo", labelEn: "Compliance", icon: Scale },
  { id: "guides", labelVi: "Kiểm tra & Cẩm nang", labelEn: "Auditor & Guides", icon: BookOpen },
];

const DEFAULT_PROJECT_CONTEXT: ResearchProjectContext = {
  topic: "",
  discipline: "Business & Management",
  researchType: "quantitative",
  stageId: "ideation",
  privacyLevel: "public",
  outputGoal: "q1",
};

function AiResearchHubContent({
  initialTab = "workflow",
}: {
  initialTab?: AiHubTab;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<AiHubTab>(initialTab);
  const [toolStageFilter, setToolStageFilter] = useState<StageId | "all">("all");
  const [projectContext, setProjectContext] = useState<ResearchProjectContext>(
    DEFAULT_PROJECT_CONTEXT
  );
  const [focusedPromptId, setFocusedPromptId] = useState<string | null>(null);
  const [handoffToolIds, setHandoffToolIds] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }
  }, []);

  useEffect(() => {
    const tabParam = searchParams.get("tab") as AiHubTab | null;
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleToggleLanguage = (mode: "vi" | "en") => {
    setLanguageMode(mode);
    localStorage.setItem("rv_lang", mode);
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

  const switchTab = (tab: AiHubTab) => {
    setActiveTab(tab);
    if (tab !== "tools") {
      setToolStageFilter("all");
    }
    if (tab !== "prompts") {
      setFocusedPromptId(null);
    }
    router.replace(`/ai-nghien-cuu?tab=${tab}`, { scroll: false });
  };

  const handleJumpToToolsForStage = (stageId: StageId) => {
    setToolStageFilter(stageId);
    setActiveTab("tools");
    router.replace("/ai-nghien-cuu?tab=tools", { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleJumpToPrompt = (promptId: string) => {
    setFocusedPromptId(promptId);
    setActiveTab("prompts");
    router.replace("/ai-nghien-cuu?tab=prompts", { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHandoffToolsToDisclosure = (toolIds: string[]) => {
    setHandoffToolIds(toolIds);
    setActiveTab("disclosure");
    router.replace("/ai-nghien-cuu?tab=disclosure", { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(
      languageMode === "en"
        ? "Loaded recommended tools into AI Disclosure Builder"
        : "Đã nạp bộ công cụ gợi ý vào Trình tạo Khai báo AI"
    );
  };

  const isEn = languageMode === "en";

  return (
    <div
      className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}
    >
      <div className="min-h-screen flex flex-col bg-[#f4f8fb] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {/* Global Header */}
        <SiteHeader
          languageMode={languageMode}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Sub-Header */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm sticky top-16 z-40">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 to-teal-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-bold leading-none mb-0.5">
                  {isEn
                    ? "Interactive AI Research Workbench"
                    : "Không gian Tương tác · Gợi ý Trực tiếp"}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {isEn
                    ? "AI in Scientific Research · Planner, Studio & Auditor"
                    : "AI trong Nghiên cứu · Hoạch định, Xưởng Prompt & Kiểm tra"}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full">
              <div
                role="tablist"
                aria-label={isEn ? "AI Hub sections" : "Các phân khu AI Hub"}
                className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                {TAB_CONFIG.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchTab(tab.id)}
                      className={`px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                        active
                          ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <Icon size={13} className="shrink-0" />
                      <span>{isEn ? tab.labelEn : tab.labelVi}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                title={isEn ? "Print / Save PDF" : "In / Lưu PDF"}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <Printer size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === "workflow" && (
            <WorkflowMapView
              languageMode={languageMode}
              projectContext={projectContext}
              onChangeContext={setProjectContext}
              onJumpToToolsForStage={handleJumpToToolsForStage}
              onJumpToPrompt={handleJumpToPrompt}
              onToast={showToast}
            />
          )}
          {activeTab === "tools" && (
            <AiToolsDirectoryView
              languageMode={languageMode}
              initialStageFilter={toolStageFilter}
              onHandoffToDisclosure={handleHandoffToolsToDisclosure}
            />
          )}
          {activeTab === "prompts" && (
            <PromptLibraryView
              languageMode={languageMode}
              projectContext={projectContext}
              onChangeContext={setProjectContext}
              focusedPromptId={focusedPromptId}
              onClearFocus={() => setFocusedPromptId(null)}
              onToast={showToast}
            />
          )}
          {activeTab === "disclosure" && (
            <DisclosureBuilderView
              languageMode={languageMode}
              handoffToolIds={handoffToolIds}
              onClearHandoff={() => setHandoffToolIds(null)}
              onToast={showToast}
            />
          )}
          {activeTab === "guides" && (
            <AiGuidesView languageMode={languageMode} onToast={showToast} />
          )}
        </main>

        {/* Official References Footer */}
        <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 mt-12">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isEn
                  ? "Official International AI Publishing Guidelines:"
                  : "Nguồn chính sách AI xuất bản quốc tế chính thức:"}
              </div>
              <button
                type="button"
                onClick={() => switchTab("disclosure")}
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
              >
                {isEn
                  ? "Open Compliance & Disclosure →"
                  : "Mở Kiểm tra Tuân thủ & Khai báo →"}
              </button>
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
