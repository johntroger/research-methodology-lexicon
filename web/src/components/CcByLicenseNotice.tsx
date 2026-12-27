"use client";

import React from "react";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";

interface CcByLicenseNoticeProps {
  languageMode?: SupportedLanguage;
  align?: "left" | "center";
  className?: string;
}

export default function CcByLicenseNotice({
  languageMode,
  align = "left",
  className = "",
}: CcByLicenseNoticeProps) {
  const ctx = useLanguage();
  const activeLang: SupportedLanguage = languageMode ?? ctx.lang;

  const isEn = activeLang === "en";
  const isZh = activeLang === "zh";

  const alignClass =
    align === "center"
      ? "justify-center text-center"
      : "justify-start text-left";

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed ${alignClass} ${className}`}
    >
      <span className="inline-flex items-center px-1.5 py-0.5 rounded font-mono text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shrink-0">
        CC BY 4.0
      </span>
      <span>
        {isZh ? (
          <>
            本网站内容采用
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="license noopener noreferrer"
              className="text-slate-700 dark:text-slate-300 underline decoration-slate-300 dark:decoration-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition mx-0.5"
            >
              知识共享署名 4.0 国际许可协议（CC BY 4.0）
            </a>
            发布。
          </>
        ) : isEn ? (
          <>
            Content on this website is licensed under a{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="license noopener noreferrer"
              className="text-slate-700 dark:text-slate-300 underline decoration-slate-300 dark:decoration-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Creative Commons Attribution 4.0 International License (CC BY 4.0)
            </a>
            .
          </>
        ) : (
          <>
            Nội dung của website được phát hành theo giấy phép{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="license noopener noreferrer"
              className="text-slate-700 dark:text-slate-300 underline decoration-slate-300 dark:decoration-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Creative Commons Ghi công 4.0 Quốc tế (CC BY 4.0)
            </a>
            .
          </>
        )}
      </span>
    </div>
  );
}
