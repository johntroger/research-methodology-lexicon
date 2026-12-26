"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookMarked,
  BookOpen,
  Database,
  Compass,
  FlaskConical,
  Sparkles,
  ChevronDown,
  GitBranch,
  Wrench,
  Terminal,
  Scale,
} from "lucide-react";

interface SiteNavTabsProps {
  languageMode?: "vi" | "en";
  className?: string;
}

export const AI_RESEARCH_SUBITEMS = [
  {
    id: "workflow",
    href: "/ai-nghien-cuu/hoach-dinh",
    labelVi: "Hoạch định AI",
    labelEn: "AI Planner",
    descVi: "Lộ trình 6 giai đoạn & tư vấn theo đề tài",
    descEn: "6-stage roadmap & tailored topic advice",
    icon: GitBranch,
  },
  {
    id: "tools",
    href: "/ai-nghien-cuu/cong-cu",
    labelVi: "Gợi ý Công cụ",
    labelEn: "Tool Finder",
    descVi: "Chọn combo AI & danh mục 16 công cụ",
    descEn: "Matched 3-tool stack & 16 audited tools",
    icon: Wrench,
  },
  {
    id: "prompts",
    href: "/ai-nghien-cuu/prompt",
    labelVi: "Xưởng Prompt",
    labelEn: "Prompt Studio",
    descVi: "Tự động điền & chạy thử 10 prompt Q1",
    descEn: "Auto-fill & test 10 Q1 prompt templates",
    icon: Terminal,
  },
  {
    id: "disclosure",
    href: "/ai-nghien-cuu/khai-bao",
    labelVi: "Tuân thủ & Khai báo",
    labelEn: "Compliance & Disclosure",
    descVi: "Kiểm tra rủi ro & tạo AI Disclosure APA",
    descEn: "Risk check & bilingual AI Disclosure builder",
    icon: Scale,
  },
  {
    id: "guides",
    href: "/ai-nghien-cuu/cam-nang",
    labelVi: "Kiểm tra & Cẩm nang",
    labelEn: "Auditor & Guides",
    descVi: "Soi sáo ngữ AI, DOI & 4 cẩm nang sâu",
    descEn: "AI cliché/DOI auditor & 4 playbooks",
    icon: BookOpen,
  },
];

const NAV_ITEMS = [
  {
    id: "home",
    href: "/",
    labelVi: "Trang chủ",
    labelEn: "Home",
    icon: Home,
    match: (p: string) =>
      p === "/" || p === "/home" || p === "/gioi-thieu" || p === "/about",
    activeColor:
      "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "dictionary",
    href: "/tra-cuu-tu-dien",
    labelVi: "Tra cứu Từ điển",
    labelEn: "Dictionary",
    icon: BookMarked,
    match: (p: string) => p.startsWith("/tra-cuu-tu-dien"),
    activeColor:
      "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "journals",
    href: "/tap-chi",
    labelVi: "Tạp chí",
    labelEn: "Journals",
    icon: BookOpen,
    match: (p: string) =>
      p.startsWith("/tap-chi") ||
      p.startsWith("/journals") ||
      p.startsWith("/tra-cuu-tap-chi"),
    activeColor:
      "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    id: "data",
    href: "/data",
    labelVi: "Dữ liệu mở",
    labelEn: "Open Data",
    icon: Database,
    match: (p: string) => p.startsWith("/data"),
    activeColor:
      "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "marketing-lab",
    href: "/marketing-lab",
    labelVi: "Thực hành Marketing",
    labelEn: "Marketing Lab",
    icon: FlaskConical,
    match: (p: string) =>
      p.startsWith("/marketing-lab") || p.startsWith("/database-lab"),
    activeColor:
      "bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "ai-research",
    href: "/ai-nghien-cuu/hoach-dinh",
    labelVi: "AI Nghiên cứu",
    labelEn: "AI Research",
    icon: Sparkles,
    match: (p: string) =>
      p.startsWith("/ai-nghien-cuu") || p.startsWith("/ai-research"),
    activeColor:
      "bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    id: "research-methods",
    href: "/phuong-phap-nghien-cuu",
    labelVi: "Phương pháp NC",
    labelEn: "Methods",
    icon: Compass,
    match: (p: string) =>
      p.startsWith("/phuong-phap-nghien-cuu") ||
      p.startsWith("/research-methods"),
    activeColor:
      "bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
];

export default function SiteNavTabs({
  languageMode = "vi",
  className = "",
}: SiteNavTabsProps) {
  const pathname = usePathname() || "/";
  const isEn = languageMode === "en";
  const [aiMenuOpen, setAiMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setAiMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setAiMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAiMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAiMenuOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setAiMenuOpen(false);
    }, 150);
  };

  return (
    <nav
      aria-label={isEn ? "Primary navigation" : "Điều hướng chính"}
      className={`hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shrink-0 ${className}`}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.match(pathname);

        if (item.id === "ai-research") {
          return (
            <div
              key={item.id}
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`rounded-lg text-xs font-semibold transition-all duration-150 flex items-center whitespace-nowrap ${
                  isActive
                    ? item.activeColor
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60"
                }`}
              >
                <Link
                  href="/ai-nghien-cuu"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setAiMenuOpen(false)}
                  className="pl-2 xl:pl-2.5 pr-1 py-1.5 flex items-center gap-1.5"
                >
                  <Icon
                    size={14}
                    className={`shrink-0 ${
                      isActive
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <span>{isEn ? item.labelEn : item.labelVi}</span>
                </Link>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={aiMenuOpen}
                  aria-label={isEn ? "Toggle AI Research submenu" : "Mở menu con AI Nghiên cứu"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAiMenuOpen((prev) => !prev);
                  }}
                  className="pr-1.5 pl-0.5 py-1.5 flex items-center cursor-pointer"
                >
                  <ChevronDown
                    size={13}
                    className={`shrink-0 transition-transform duration-150 ${
                      aiMenuOpen ? "rotate-180" : ""
                    } ${
                      isActive
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                </button>
              </div>

              {aiMenuOpen && (
                <div className="absolute left-0 top-full pt-2 z-50">
                  <div
                    role="menu"
                    aria-label={isEn ? "AI in Research sections" : "Các mục AI trong Nghiên cứu"}
                    className="w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40 p-2 space-y-1"
                  >
                    <Link
                      href="/ai-nghien-cuu"
                      role="menuitem"
                      onClick={() => setAiMenuOpen(false)}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 transition"
                    >
                      <span>
                        {isEn ? "AI in Scientific Research" : "AI trong Nghiên cứu Khoa học"}
                      </span>
                      <span>→</span>
                    </Link>
                    {AI_RESEARCH_SUBITEMS.map((sub) => {
                      const SubIcon = sub.icon;
                      const subActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.id}
                          href={sub.href}
                          role="menuitem"
                          onClick={() => setAiMenuOpen(false)}
                          className={`flex items-start gap-2.5 px-2.5 py-2 rounded-xl transition ${
                            subActive
                              ? "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 ring-1 ring-cyan-200 dark:ring-cyan-800"
                              : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80"
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              subActive
                                ? "bg-cyan-600 text-white"
                                : "bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400"
                            }`}
                          >
                            <SubIcon size={14} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-tight">
                              {isEn ? sub.labelEn : sub.labelVi}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                              {isEn ? sub.descEn : sub.descVi}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`px-2 xl:px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap ${
              isActive
                ? item.activeColor
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60"
            }`}
          >
            <Icon
              size={14}
              className={`shrink-0 ${
                isActive
                  ? item.iconColor
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
            <span>{isEn ? item.labelEn : item.labelVi}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileSiteNavBar({
  languageMode = "vi",
}: {
  languageMode?: "vi" | "en";
}) {
  const pathname = usePathname() || "/";
  const isEn = languageMode === "en";
  const [mobileAiOpen, setMobileAiOpen] = useState(false);

  useEffect(() => {
    setMobileAiOpen(false);
  }, [pathname]);

  return (
    <div className="no-print lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur">
      <nav
        aria-label={isEn ? "Mobile navigation" : "Điều hướng di động"}
        className="px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);

          if (item.id === "ai-research") {
            return (
              <div
                key={item.id}
                className={`rounded-lg text-xs font-semibold transition flex items-center whitespace-nowrap shrink-0 ${
                  isActive || mobileAiOpen
                    ? "bg-cyan-50 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
                }`}
              >
                <Link
                  href="/ai-nghien-cuu"
                  onClick={() => setMobileAiOpen(false)}
                  className="pl-2.5 pr-1 py-1 flex items-center gap-1"
                >
                  <Icon
                    size={13}
                    className={`shrink-0 ${
                      isActive || mobileAiOpen
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <span>{isEn ? item.labelEn : item.labelVi}</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={mobileAiOpen}
                  aria-label={isEn ? "Toggle AI Research submenu" : "Mở menu con AI Nghiên cứu"}
                  onClick={() => setMobileAiOpen((prev) => !prev)}
                  className="pr-2 pl-0.5 py-1 flex items-center cursor-pointer"
                >
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${
                      mobileAiOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
              }`}
            >
              <Icon
                size={13}
                className={`shrink-0 ${
                  isActive
                    ? item.iconColor
                    : "text-slate-400 dark:text-slate-500"
                }`}
              />
              <span>{isEn ? item.labelEn : item.labelVi}</span>
            </Link>
          );
        })}
      </nav>

      {mobileAiOpen && (
        <div className="px-3 pb-2.5 pt-1 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50/70 dark:bg-slate-950/60">
          {AI_RESEARCH_SUBITEMS.map((sub) => {
            const SubIcon = sub.icon;
            const subActive = pathname === sub.href;
            return (
              <Link
                key={sub.id}
                href={sub.href}
                onClick={() => setMobileAiOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  subActive
                    ? "bg-cyan-600 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <SubIcon size={14} className="shrink-0" />
                <span>{isEn ? sub.labelEn : sub.labelVi}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
