"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SIMULATION_GLOSSARY } from "@/lib/simulation-glossary-links";

interface GlossaryLinkProps {
  termKey?: string;
  slug?: string;
  label?: string;
  className?: string;
  compact?: boolean;
  inline?: boolean;
}

/**
 * Opens the verified dictionary entry in a new tab so students can
 * explore unfamiliar research methodology concepts without losing interactive lab state.
 */
export default function GlossaryLink({
  termKey,
  slug,
  label,
  className = "",
  compact = false,
  inline = false,
}: GlossaryLinkProps) {
  const { localizePath, tx } = useLanguage();
  const entry = termKey ? SIMULATION_GLOSSARY[termKey] : undefined;
  const resolvedSlug = slug || entry?.slug;
  if (!resolvedSlug && !entry?.searchQuery && !termKey) return null;

  const baseHref = resolvedSlug
    ? `/tra-cuu-tu-dien/${resolvedSlug}`
    : `/tra-cuu-tu-dien?q=${encodeURIComponent(entry?.searchQuery || termKey || "")}`;
  const href = localizePath(baseHref);

  const tooltip = tx({
    vi: "Mở từ điển (tab mới) để hiểu sâu khái niệm này",
    en: "Open dictionary in new tab to learn this concept",
    zh: "在新标签页打开词典以深入学习该术语",
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={tooltip}
      onClick={(e) => e.stopPropagation()}
      data-lexicon-inline={inline ? resolvedSlug : undefined}
      className={inline ? "text-sky-800 dark:text-sky-300 underline decoration-dotted underline-offset-4 hover:decoration-solid focus-visible:outline-2" : `inline-flex items-center gap-1 rounded-md transition cursor-pointer ${
        compact
          ? "px-1 py-0.5 text-[10px] text-blue-600 dark:text-blue-400 hover:bg-blue-100/80 dark:hover:bg-blue-950/70"
          : "px-1.5 py-0.5 text-[10px] font-semibold bg-blue-50/90 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/70 hover:bg-blue-100 dark:hover:bg-blue-900/60"
      } ${className}`}
    >
      {!inline && <BookOpen size={10} className="shrink-0" />}
      {label ? <span>{label}</span> : !compact && <span>{tx({ vi: "Tra từ điển ↗", en: "Lexicon ↗", zh: "查词典 ↗" })}</span>}
    </a>
  );
}
