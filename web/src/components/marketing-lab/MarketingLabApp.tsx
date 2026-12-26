"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Printer, ExternalLink, CheckCircle2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import PccLabView from "@/components/marketing-lab/PccLabView";
import BooleanLabView from "@/components/marketing-lab/BooleanLabView";
import DatabaseLabView from "@/components/marketing-lab/DatabaseLabView";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import { LabTab, HandoffPayload } from "@/lib/marketing-lab-data";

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

function MarketingLabContent({ initialLab = "pcc" }: { initialLab?: LabTab }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeLab, setActiveLab] = useState<LabTab>(initialLab);
  const [handoffPayload, setHandoffPayload] = useState<HandoffPayload | null>(null);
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
    const labParam = searchParams.get("lab");
    if (labParam === "boolean" || labParam === "pcc" || labParam === "database") {
      setActiveLab(labParam);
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

  const switchLab = (lab: LabTab) => {
    setActiveLab(lab);
    router.replace(`/marketing-lab?lab=${lab}`, { scroll: false });
  };

  const handleHandoffToBoolean = useCallback(
    (payload: HandoffPayload) => {
      setHandoffPayload(payload);
      setActiveLab("boolean");
      router.replace("/marketing-lab?lab=boolean", { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router]
  );

  const handleClearHandoff = useCallback(() => {
    setHandoffPayload(null);
  }, []);

  const isEn = languageMode === "en";

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="min-h-screen flex flex-col bg-[#f4f6fb] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {/* Global Ecosystem Header */}
        <SiteHeader
          languageMode={languageMode}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Dual-Lab Sub-Header */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/80 backdrop-blur-sm sticky top-16 z-40">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl font-mono font-bold text-base flex items-center justify-center text-white shadow-sm shrink-0 ${
                  activeLab === "pcc"
                    ? "bg-gradient-to-br from-blue-600 to-purple-600"
                    : activeLab === "boolean"
                      ? "bg-gradient-to-br from-teal-600 to-blue-600"
                      : "bg-gradient-to-br from-[#087f79] to-[#173b50]"
                }`}
              >
                {activeLab === "pcc" ? "p•" : activeLab === "boolean" ? "&" : "db"}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold leading-none mb-0.5">
                  {isEn ? "Marketing Research Practice Space" : "Không gian Thực hành Nghiên cứu Marketing"}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {activeLab === "pcc"
                    ? isEn
                      ? "PCC Lab · Research Question & Keyword Builder"
                      : "PCC Lab · Thực hành câu hỏi nghiên cứu Marketing"
                    : activeLab === "boolean"
                      ? isEn
                        ? "Boolean Lab · Operators, Precision & Search Log"
                        : "Boolean Lab · Hiểu toán tử, tìm đúng phạm vi"
                      : isEn
                        ? "Database Lab · Bibliometric Sources & Metadata"
                        : "Database Lab · Hiểu nguồn dữ liệu & xuất metadata"}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="tablist"
                aria-label={isEn ? "Switch practice lab" : "Chuyển đổi phòng thực hành"}
                className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLab === "pcc"}
                  onClick={() => switchLab("pcc")}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    activeLab === "pcc"
                      ? "bg-white dark:bg-purple-600 text-purple-700 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  PCC Lab
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLab === "boolean"}
                  onClick={() => switchLab("boolean")}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    activeLab === "boolean"
                      ? "bg-white dark:bg-teal-600 text-teal-700 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Boolean Lab
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeLab === "database"}
                  onClick={() => switchLab("database")}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    activeLab === "database"
                      ? "bg-white dark:bg-[#087f79] text-[#087f79] dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Database Lab
                </button>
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
        <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeLab === "pcc" ? (
            <PccLabView
              languageMode={languageMode}
              onToast={showToast}
              onHandoffToBoolean={handleHandoffToBoolean}
            />
          ) : activeLab === "boolean" ? (
            <BooleanLabView
              languageMode={languageMode}
              onToast={showToast}
              handoffPayload={handoffPayload}
              onClearHandoff={handleClearHandoff}
            />
          ) : (
            <DatabaseLabView
              languageMode={languageMode}
              onToast={showToast}
            />
          )}
        </main>

        {/* Methodology Footer */}
        <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 mt-12">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isEn
                  ? "Official Methodological References:"
                  : "Nguồn hướng dẫn phương pháp chính thức:"}
              </div>
              <button
                type="button"
                onClick={() => switchLab(activeLab === "pcc" ? "boolean" : "pcc")}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {activeLab === "pcc"
                  ? isEn
                    ? "Switch to Boolean Lab →"
                    : "Chuyển sang Boolean Lab →"
                  : isEn
                    ? "← Back to PCC Lab"
                    : "← Quay về PCC Lab"}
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
