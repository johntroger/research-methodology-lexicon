"use client";

import React from "react";
import { Coffee } from "lucide-react";

interface BuyMeCoffeeButtonProps {
  languageMode?: "vi" | "en";
  size?: "sm" | "md";
  className?: string;
  labelClassName?: string;
}

export default function BuyMeCoffeeButton({
  languageMode = "vi",
  size = "md",
  className = "",
  labelClassName = "",
}: BuyMeCoffeeButtonProps) {
  const isEn = languageMode === "en";
  const label = isEn ? "Buy me a coffee" : "Mời tôi cà phê";
  const title = isEn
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
