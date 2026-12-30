"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Sun,
  Moon,
  KeyRound,
  Cpu,
  LogIn,
  LogOut,
  FileText,
  ShieldCheck,
} from "lucide-react";
import type { User } from "firebase/auth";
import SiteNavTabs, { MobileSiteNavBar } from "@/components/SiteNavTabs";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";
import { subscribeToAuth, logoutUser } from "@/lib/firebase-service";

const LoginModal = dynamic(() => import("@/components/LoginModal"), {
  ssr: false,
});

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

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAccountMenuOpen) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsAccountMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isAccountMenuOpen]);

  const handleLogout = async () => {
    setIsAccountMenuOpen(false);
    await logoutUser();
    setCurrentUser(null);
  };

  const tBrand = (viText: string, enText: string, zhText: string) =>
    isZh ? zhText : isEn ? enText : viText;

  return (
    <>
      <header className="no-print sticky top-0 z-50 h-15 border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur-md px-3 sm:px-5 xl:px-6 flex items-center justify-between gap-2 xl:gap-3">
        {/* Brand Logo & Unified Title */}
        <Link
          href={ctx.localizePath("/")}
          className="flex items-center gap-2 group shrink-0"
          title={tBrand(
            "Trang chủ Hệ sinh thái Phương pháp Nghiên cứu",
            "Research Methodology Ecosystem Home",
            "科学研究方法生态系统首页",
          )}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-xs overflow-hidden p-0.5 shrink-0 group-hover:border-blue-400 transition">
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
          <div className="hidden min-[480px]:block whitespace-nowrap">
            <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-blue-400 block leading-none mb-0.5 font-semibold">
              VNEconomics
            </span>
            <span className="font-serif font-bold text-xs sm:text-sm text-slate-900 dark:text-white tracking-tight block leading-tight">
              {tBrand(
                "Phương pháp Nghiên cứu",
                "Research Ecosystem",
                "科研方法生态",
              )}
            </span>
          </div>
        </Link>

        {/* Center Unified Navigation Tabs */}
        <SiteNavTabs languageMode={activeLang} />

        {/* Right Controls: AI Key, Language, Coffee, Theme */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={aiConfig.openSettings}
            className={`inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer shadow-2xs shrink-0 ${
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
            <span className="hidden 2xl:inline whitespace-nowrap">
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
              className={`px-1.5 py-1 rounded-md transition cursor-pointer ${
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
              className={`px-1.5 py-1 rounded-md transition cursor-pointer ${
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
              className={`px-1.5 py-1 rounded-md transition cursor-pointer ${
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
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shadow-2xs shrink-0"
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

          {/* Far-Right Scholar Auth Icon / Avatar */}
          <div
            ref={accountMenuRef}
            className="relative border-l border-slate-200 dark:border-slate-800 pl-2 ml-0.5 shrink-0"
          >
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={isAccountMenuOpen}
                  aria-label={tBrand("Tài khoản học thuật", "Scholar account", "学者账户")}
                  title={currentUser.displayName || currentUser.email || tBrand("Tài khoản", "Account", "账户")}
                  className="w-8 h-8 rounded-full ring-2 ring-blue-500 hover:ring-blue-600 overflow-hidden flex items-center justify-center bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 font-bold text-xs shadow-xs transition cursor-pointer"
                >
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt={currentUser.displayName || "User"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>
                      {(currentUser.displayName || currentUser.email || "U")[0].toUpperCase()}
                    </span>
                  )}
                </button>

                {isAccountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40 p-1.5 z-50"
                  >
                    <div className="px-2.5 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {currentUser.displayName || tBrand("Học giả", "Scholar", "学者")}
                      </p>
                      {currentUser.email && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {currentUser.email}
                        </p>
                      )}
                    </div>
                    <Link
                      href={ctx.localizePath("/my-contributions")}
                      role="menuitem"
                      onClick={() => setIsAccountMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <FileText size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>
                        {tBrand("Đóng góp của tôi", "My Contributions", "我的学术贡献")}
                      </span>
                    </Link>
                    <Link
                      href={ctx.localizePath("/moderation")}
                      role="menuitem"
                      onClick={() => setIsAccountMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>
                        {tBrand("Kiểm duyệt Học thuật", "Moderation Panel", "学术审核面板")}
                      </span>
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer mt-0.5"
                    >
                      <LogOut size={14} className="shrink-0" />
                      <span>{tBrand("Đăng xuất", "Sign out", "退出登录")}</span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginModalOpen(true)}
                aria-label={tBrand("Đăng nhập tài khoản học thuật", "Sign in", "登录")}
                title={tBrand("Đăng nhập Google", "Sign in with Google", "使用 Google 登录")}
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400 hover:bg-blue-50/70 dark:hover:bg-blue-950/40 flex items-center justify-center shadow-2xs transition cursor-pointer"
              >
                <LogIn size={15} />
              </button>
            )}
          </div>
        </div>
      </header>
      <MobileSiteNavBar languageMode={activeLang} />
      {isLoginModalOpen && (
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={(user) => setCurrentUser(user)}
          languageMode={isVi ? "vi" : "en"}
        />
      )}
    </>
  );
}
