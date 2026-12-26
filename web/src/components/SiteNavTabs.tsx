"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookMarked, BookOpen, Database, Trophy, FlaskConical, Sparkles } from "lucide-react";

interface SiteNavTabsProps {
  languageMode?: "vi" | "en";
  className?: string;
}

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
    href: "/ai-nghien-cuu",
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
    id: "hall-of-fame",
    href: "/hall-of-fame",
    labelVi: "Vinh danh",
    labelEn: "Hall of Fame",
    icon: Trophy,
    match: (p: string) => p.startsWith("/hall-of-fame"),
    activeColor:
      "bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-amber-500 dark:text-amber-400",
  },
];

export default function SiteNavTabs({
  languageMode = "vi",
  className = "",
}: SiteNavTabsProps) {
  const pathname = usePathname() || "/";
  const isEn = languageMode === "en";

  return (
    <nav
      aria-label={isEn ? "Primary navigation" : "Điều hướng chính"}
      className={`hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shrink-0 ${className}`}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.match(pathname);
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

  return (
    <nav
      aria-label={isEn ? "Mobile navigation" : "Điều hướng di động"}
      className="no-print lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.match(pathname);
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
                isActive ? item.iconColor : "text-slate-400 dark:text-slate-500"
              }`}
            />
            <span>{isEn ? item.labelEn : item.labelVi}</span>
          </Link>
        );
      })}
    </nav>
  );
}
