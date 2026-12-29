import React from "react";
import Link from "next/link";
import type { TextLinkToken } from "@/lib/internal-link-engine";

interface InlineLinkedTextProps {
  tokens: TextLinkToken[];
  className?: string;
  linkClassName?: string;
}

/**
 * Renders plain-text tokens enriched by Layer 1 Contextual Auto-Linker.
 * Server-Component safe (0 KB client JS overhead) and preserves exact matched surface casing.
 */
export default function InlineLinkedText({
  tokens,
  className,
  linkClassName = "text-blue-700 dark:text-blue-400 underline decoration-blue-400/50 dark:decoration-blue-500/50 underline-offset-2 hover:decoration-blue-600 dark:hover:decoration-blue-300 font-medium transition-colors",
}: InlineLinkedTextProps) {
  if (!tokens || tokens.length === 0) return null;

  return (
    <span className={className}>
      {tokens.map((tok, idx) =>
        tok.type === "link" && tok.href ? (
          <Link
            key={`${tok.targetId || "lnk"}-${idx}`}
            href={tok.href}
            data-internal-link="true"
            data-target-kind={tok.kind || "term"}
            className={linkClassName}
          >
            {tok.text}
          </Link>
        ) : (
          <React.Fragment key={`txt-${idx}`}>{tok.text}</React.Fragment>
        )
      )}
    </span>
  );
}
