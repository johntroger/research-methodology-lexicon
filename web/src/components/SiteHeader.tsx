"use client";

import React from "react";
import Link from "next/link";
import { Sun, Moon, KeyRound, Cpu } from "lucide-react";
import SiteNavTabs, { MobileSiteNavBar } from "@/components/SiteNavTabs";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";

interface SiteHeaderProps {
  languageMode?: SupportedLanguage;
  onToggleLanguage?: (mode: SupportedLanguage) => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export default function SiteHeader({
  languageMode,
  onToggleLanguage,
  isDarkMode,
  onToggleTheme,
}: SiteHeaderProps) {
  const ctx = useLanguage();
  const aiConfig = useAiConfig();
  const activeLang: SupportedLanguage = languageMode ?? ctx.lang;
  const handleLangChange = (mode: SupportedLanguage) => {
    if (onToggleLanguage) {
      onToggleLanguage(mode);
    } else {
      ctx.setLanguage(mode);
    }
  };
  const isVi = activeLang === "vi";
  const isEn = activeLang === "en";
  const isZh = activeLang === "zh";

  const tBrand = (viText: string, enText: string, zhText: string) =>
    isZh ? zhText : isEn ? enText : viText;

  return (
    <>
      <header className="no-print sticky top-0 z-50 h-16 border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur-md px-4 sm:px-6 xl:px-10 flex items-center justify-between gap-3">
        {/* Brand Logo & Unified Title */}
        <Link
          href={ctx.localizePath("/")}
          className="flex items-center gap-2.5 group shrink-0"
          title={tBrand(
            "Trang chủ Hệ sinh thái Phương pháp Nghiên cứu",
            "Research Methodology Ecosystem Home",
            "科学研究方法生态系统首页",
          )}
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-sm overflow-hidden p-0.5 shrink-0 group-hover:border-blue-400 transition">
            <img
              src="/images/logo.png"
              alt={tBrand(
                "Hệ sinh thái Phương pháp Nghiên cứu",
                "Research Methodology Ecosystem",
                "科学研究方法生态系统",
              )}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="whitespace-nowrap">
            <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-blue-400 block uppercase leading-none mb-0.5">
              Research Methodology Ecosystem
            </span>
            <span className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight block leading-tight">
              {tBrand(
                "Hệ sinh thái Phương pháp Nghiên cứu",
                "Research Methodology Ecosystem",
                "科学研究方法生态系统",
              )}
            </span>
          </div>
        </Link>

        {/* Center Unified Navigation Tabs */}
        <SiteNavTabs languageMode={activeLang} />

        {/* Right Controls: AI Key, Language, Coffee, Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={aiConfig.openSettings}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer shadow-2xs shrink-0 ${
              aiConfig.isByokReady
                ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                : aiConfig.config.mode === "byok"
                  ? "border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-400 dark:hover:border-cyan-600 hover:text-cyan-700 dark:hover:text-cyan-300"
            }`}
            title={tBrand(
              "Cài đặt API Key AI (Thuật toán Website / API Key cá nhân)",
              "AI API Key Settings (Website Algorithm / My AI API Key)",
              "AI API Key 设置（网站内置算法 / 我的 AI API Key）",
            )}
          >
            {aiConfig.config.mode === "byok" ? (
              <KeyRound size={13} />
            ) : (
              <Cpu size={13} />
            )}
            <span className="hidden xl:inline whitespace-nowrap">
              {aiConfig.isByokReady
                ? getProviderDisplayName(aiConfig.config.provider)
                : aiConfig.config.mode === "byok"
                  ? tBrand("Gắn Key AI", "Add AI Key", "配置 Key")
                  : tBrand("API AI", "AI Key", "AI 密钥")}
            </span>
          </button>

          <div
            role="group"
            aria-label={tBrand("Chuyển đổi ngôn ngữ", "Language switcher", "语言切换")}
            className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-100 dark:bg-slate-900/80 text-[11px] font-bold tracking-wide whitespace-nowrap"
          >
            <button
              type="button"
              onClick={() => handleLangChange("vi")}
              aria-pressed={isVi}
              className={`px-2 py-1 rounded-md transition cursor-pointer ${
                isVi
                  ? "bg-white dark:bg-blue-600 text-blue-700 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title={tBrand(
                "Tiếng Việt (Song ngữ Anh - Việt)",
                "Vietnamese (with English technical terms)",
                "越南语版本",
              )}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => handleLangChange("en")}
              aria-pressed={isEn}
              className={`px-2 py-1 rounded-md transition cursor-pointer ${
                isEn
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title={tBrand("English (100% Tiếng Anh)", "English (Pure English)", "英文版（纯英文）")}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangChange("zh")}
              aria-pressed={isZh}
              className={`px-2 py-1 rounded-md transition cursor-pointer ${
                isZh
                  ? "bg-red-600 text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title={tBrand("Tiếng Trung Giản thể (简体中文)", "Simplified Chinese", "简体中文")}
            >
              中文
            </button>
          </div>

          <BuyMeCoffeeButton
            languageMode={activeLang}
            size="sm"
            labelClassName="hidden 2xl:inline"
          />

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shadow-2xs shrink-0"
              title={
                isDarkMode
                  ? tBrand("Chuyển sang Chế độ Sáng", "Switch to Light Mode", "切换至浅色模式")
                  : tBrand("Chuyển sang Chế độ Tối", "Switch to Dark Mode", "切换至深色模式")
              }
              aria-label={tBrand("Chuyển giao diện Sáng / Tối", "Toggle theme mode", "切换主题模式")}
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
      <MobileSiteNavBar languageMode={activeLang} />
    </>
  );
}
