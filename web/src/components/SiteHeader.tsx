"use client";

import React from "react";
import Link from "next/link";
import { Globe, Sun, Moon } from "lucide-react";
import SiteNavTabs, { MobileSiteNavBar } from "@/components/SiteNavTabs";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";

interface SiteHeaderProps {
  languageMode: "vi" | "en";
  onToggleLanguage: (mode: "vi" | "en") => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export default function SiteHeader({
  languageMode,
  onToggleLanguage,
  isDarkMode,
  onToggleTheme,
}: SiteHeaderProps) {
  const isEn = languageMode === "en";

  return (
    <>
      <header className="no-print sticky top-0 z-50 h-16 border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur-md px-4 sm:px-6 xl:px-10 flex items-center justify-between gap-3">
        {/* Brand Logo & Unified Title */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          title={
            isEn
              ? "Research Methodology Ecosystem Home"
              : "Trang chủ Hệ sinh thái Phương pháp Nghiên cứu"
          }
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-sm overflow-hidden p-0.5 shrink-0 group-hover:border-blue-400 transition">
            <img
              src="/images/logo.png"
              alt="Hệ sinh thái Phương pháp Nghiên cứu"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="whitespace-nowrap">
            <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-blue-400 block uppercase leading-none mb-0.5">
              Research Methodology Ecosystem
            </span>
            <span className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight block leading-tight">
              {isEn
                ? "Research Methodology Ecosystem"
                : "Hệ sinh thái Phương pháp Nghiên cứu"}
            </span>
          </div>
        </Link>

        {/* Center Unified Navigation Tabs */}
        <SiteNavTabs languageMode={languageMode} />

        {/* Right Controls: Language, Coffee, Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-900/80 text-xs font-semibold whitespace-nowrap">
            <button
              onClick={() => onToggleLanguage("vi")}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition flex items-center gap-1 cursor-pointer ${
                !isEn
                  ? "bg-white dark:bg-blue-600 text-blue-700 dark:text-white shadow-xs font-bold"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title="Chuyển sang ấn bản Song ngữ Anh - Việt"
            >
              <span>🇻🇳</span>
              <span className="hidden sm:inline">Song ngữ</span>
            </button>
            <button
              onClick={() => onToggleLanguage("en")}
              className={`px-2 sm:px-2.5 py-1 rounded-md transition flex items-center gap-1 cursor-pointer ${
                isEn
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title="Switch to English"
            >
              <Globe size={13} />
              <span className="hidden sm:inline">English</span>
            </button>
          </div>

          <BuyMeCoffeeButton
            languageMode={languageMode}
            size="sm"
            labelClassName="hidden 2xl:inline"
          />

          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shadow-2xs shrink-0"
              title={
                isDarkMode
                  ? isEn
                    ? "Switch to Light Mode"
                    : "Chuyển sang Chế độ Sáng"
                  : isEn
                    ? "Switch to Dark Mode"
                    : "Chuyển sang Chế độ Tối"
              }
              aria-label="Toggle theme mode"
            >
              {isDarkMode ? (
                <Sun size={16} className="text-amber-400" />
              ) : (
                <Moon size={16} className="text-slate-600" />
              )}
            </button>
          )}
        </div>
      </header>
      <MobileSiteNavBar languageMode={languageMode} />
    </>
  );
}
