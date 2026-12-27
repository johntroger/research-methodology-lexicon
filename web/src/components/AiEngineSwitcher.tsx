"use client";

import React from "react";
import { Cpu, KeyRound, Sparkles } from "lucide-react";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";
import { SupportedLanguage, tx } from "@/lib/i18n";

interface AiEngineSwitcherProps {
  languageMode: SupportedLanguage;
  compact?: boolean;
}

export default function AiEngineSwitcher({
  languageMode,
  compact = false,
}: AiEngineSwitcherProps) {
  const { config, isByokReady, setMode, openSettings } = useAiConfig();
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const handleSelectByok = () => {
    setMode("byok");
    if (!config.apiKey.trim()) {
      openSettings();
    }
  };

  return (
    <div
      className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 ${
        compact ? "p-2.5" : "p-3"
      } flex flex-wrap items-center justify-between gap-2.5`}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
          {t("Chế độ xử lý:", "Engine:", "运行模式：")}
        </span>
        <div
          role="group"
          aria-label={t("Chọn chế độ AI", "Select AI engine mode", "选择 AI 运行模式")}
          className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5 text-[11px] font-bold"
        >
          <button
            type="button"
            onClick={() => setMode("algorithm")}
            aria-pressed={config.mode === "algorithm"}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 transition cursor-pointer ${
              config.mode === "algorithm"
                ? "bg-blue-600 text-white shadow-2xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Cpu size={12} />
            <span>{t("Thuật toán Website", "Website Algorithm", "网站内置算法")}</span>
          </button>
          <button
            type="button"
            onClick={handleSelectByok}
            aria-pressed={config.mode === "byok"}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 transition cursor-pointer ${
              config.mode === "byok"
                ? "bg-cyan-600 text-white shadow-2xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Sparkles size={12} />
            <span>
              {isByokReady
                ? `${getProviderDisplayName(config.provider)} (${config.model})`
                : t("API Key AI của tôi", "My AI API Key", "我的 AI API Key")}
            </span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={openSettings}
        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
      >
        <KeyRound size={12} />
        <span>
          {config.mode === "byok" && !isByokReady
            ? t("Nhập API Key ngay", "Add API Key", "立即配置 API Key")
            : t("Cài đặt API Key", "API Key Settings", "配置 API Key")}
        </span>
      </button>
    </div>
  );
}
