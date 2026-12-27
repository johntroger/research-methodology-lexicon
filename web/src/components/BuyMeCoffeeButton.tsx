"use client";

import React from "react";
import { Coffee } from "lucide-react";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";

interface BuyMeCoffeeButtonProps {
  languageMode?: SupportedLanguage;
  size?: "sm" | "md";
  className?: string;
  labelClassName?: string;
}

export default function BuyMeCoffeeButton({
  languageMode,
  size = "md",
  className = "",
  labelClassName = "",
}: BuyMeCoffeeButtonProps) {
  const ctx = useLanguage();
  const activeLang: SupportedLanguage = languageMode ?? ctx.lang;
  const label =
    activeLang === "zh"
      ? "请我喝杯咖啡"
      : activeLang === "en"
        ? "Buy me a coffee"
        : "Mời tôi cà phê";
  const title =
    activeLang === "zh"
      ? "通过 Ko-fi 支持开放学术研究平台"
      : activeLang === "en"
        ? "Support this open research lexicon on Ko-fi"
        : "Ủng hộ dự án từ điển học thuật mở qua Ko-fi";

  const sizeClasses =
    size === "sm"
      ? "px-2.5 py-1.5 text-xs gap-1.5 rounded-lg"
      : "px-3.5 py-2 text-xs sm:text-sm gap-2 rounded-xl";

  return (
    <a
      href="https://ko-fi.com/N0X82CP8UB"
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={label}
      className={`inline-flex items-center font-semibold transition-all duration-200 border shadow-2xs hover:shadow-sm active:scale-[0.98] whitespace-nowrap shrink-0 bg-[#FF5E5B]/10 hover:bg-[#FF5E5B] text-[#C83734] hover:text-white border-[#FF5E5B]/30 hover:border-[#FF5E5B] dark:bg-[#FF5E5B]/15 dark:hover:bg-[#FF5E5B] dark:text-[#FF8A87] dark:hover:text-white dark:border-[#FF5E5B]/35 group ${sizeClasses} ${className}`}
    >
      <Coffee
        size={size === "sm" ? 13 : 15}
        className="shrink-0 transition-transform duration-200 group-hover:-rotate-12"
        aria-hidden="true"
      />
      <span className={labelClassName}>{label}</span>
    </a>
  );
}
