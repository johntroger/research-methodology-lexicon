"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  ExternalLink,
  Lightbulb,
  Quote,
} from "lucide-react";
import { renderAcademicInline } from "@/components/FormattedAcademicText";
import { useLanguage } from "@/lib/i18n";
import {
  buildEntityTrie,
  localizeCanonicalPath,
  tokenizeTextWithLinks,
  type EntityTrie,
  type LinkLocale,
  type SerializedEntityLexicon,
} from "@/lib/internal-link-engine";
import {
  parseRichBlocks,
  parseRichInline,
  type RichBlock,
  type RichCalloutVariant,
  type RichInlineNode,
} from "@/lib/lms";

interface LmsRichContentProps {
  text: string;
  className?: string;
  /** Canonical path of current course/page to prevent self-links in Layer 1 contextual linking */
  selfPath?: string;
  /** Max contextual dictionary/method links inserted per lecture block (default 5) */
  maxInternalLinks?: number;
}

interface ContextualLinkCtx {
  trie: EntityTrie;
  locale: LinkLocale;
  selfPath: string;
  seenTargets: Set<string>;
  budget: { remaining: number };
}

let lexiconPromise: Promise<SerializedEntityLexicon | null> | null = null;
const clientTrieCache: Partial<Record<LinkLocale, EntityTrie>> = {};

function loadClientEntityTrie(locale: LinkLocale): Promise<EntityTrie | null> {
  if (clientTrieCache[locale]) {
    return Promise.resolve(clientTrieCache[locale]!);
  }
  if (!lexiconPromise) {
    lexiconPromise = fetch("/data/entity_lexicon.json")
      .then((r) => (r.ok ? (r.json() as Promise<SerializedEntityLexicon>) : null))
      .catch(() => null);
  }
  return lexiconPromise.then((lex) => {
    if (!lex) return null;
    const trie = buildEntityTrie(lex[locale] || []);
    clientTrieCache[locale] = trie;
    return trie;
  });
}

const CALLOUT_STYLES: Record<
  RichCalloutVariant,
  {
    wrapper: string;
    titleColor: string;
    defaultTitle: { vi: string; en: string; zh: string };
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  NOTE: {
    wrapper:
      "bg-indigo-50/75 dark:bg-indigo-950/35 border-indigo-500 text-slate-800 dark:text-slate-200",
    titleColor: "text-indigo-800 dark:text-indigo-300",
    defaultTitle: {
      vi: "Ghi chú học thuật",
      en: "Academic note",
      zh: "学术笔记",
    },
    Icon: BookOpen,
  },
  TIP: {
    wrapper:
      "bg-emerald-50/75 dark:bg-emerald-950/35 border-emerald-500 text-slate-800 dark:text-slate-200",
    titleColor: "text-emerald-800 dark:text-emerald-300",
    defaultTitle: {
      vi: "Mẹo học & Góc nhìn thực tiễn",
      en: "Study tip & real-world view",
      zh: "学习技巧与现实视角",
    },
    Icon: Lightbulb,
  },
  WARNING: {
    wrapper:
      "bg-amber-50/85 dark:bg-amber-950/35 border-amber-500 text-slate-800 dark:text-slate-200",
    titleColor: "text-amber-900 dark:text-amber-300",
    defaultTitle: {
      vi: "Lưu ý & Lỗi hay gặp khi nghiên cứu / thi",
      en: "Watch out: common methodological mistakes",
      zh: "注意：常见方法论与考核误区",
    },
    Icon: AlertTriangle,
  },
  EXAMPLE: {
    wrapper:
      "bg-sky-50/80 dark:bg-sky-950/35 border-sky-500 text-slate-800 dark:text-slate-200",
    titleColor: "text-sky-900 dark:text-sky-300",
    defaultTitle: {
      vi: "Ví dụ thực nghiệm & tính toán có lời giải",
      en: "Worked empirical example",
      zh: "实证与计算例题详解",
    },
    Icon: Calculator,
  },
  QUOTE: {
    wrapper:
      "bg-slate-50 dark:bg-slate-900/80 border-slate-400 dark:border-slate-600 text-slate-700 dark:text-slate-300 italic",
    titleColor: "text-slate-700 dark:text-slate-300 not-italic",
    defaultTitle: {
      vi: "Trích dẫn kinh điển",
      en: "Classic quotation",
      zh: "经典引文",
    },
    Icon: Quote,
  },
};

function renderMathNode(expr: string, display: boolean, key: string): React.ReactNode {
  if (display) {
    return (
      <span
        key={key}
        className="my-2.5 block px-4 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-serif text-sm sm:text-base text-slate-900 dark:text-emerald-200 overflow-x-auto text-center"
      >
        {renderAcademicInline(`$${expr}$`)}
      </span>
    );
  }
  return (
    <span
      key={key}
      className="font-serif text-slate-900 dark:text-emerald-200 px-0.5"
    >
      {renderAcademicInline(`$${expr}$`)}
    </span>
  );
}

function renderInlineNodes(
  nodes: RichInlineNode[],
  keyPrefix: string,
  localizePath: (p: string) => string,
  linkCtx?: ContextualLinkCtx,
): React.ReactNode {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case "text": {
        if (!linkCtx || linkCtx.budget.remaining <= 0) {
          return <React.Fragment key={key}>{node.value}</React.Fragment>;
        }
        const tokens = tokenizeTextWithLinks(node.value, linkCtx.trie, {
          locale: linkCtx.locale,
          selfCanonicalPath: linkCtx.selfPath,
          maxLinksPerBlock: 2,
          seenTargets: linkCtx.seenTargets,
          budget: linkCtx.budget,
        });
        return (
          <React.Fragment key={key}>
            {tokens.map((tok, tIdx) =>
              tok.type === "text" || !tok.canonicalPath ? (
                <React.Fragment key={`${key}-t-${tIdx}`}>{tok.text}</React.Fragment>
              ) : (
                <Link
                  key={`${key}-il-${tIdx}`}
                  href={localizeCanonicalPath(tok.canonicalPath, linkCtx.locale)}
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                  data-internal-link="true"
                  className="font-semibold text-emerald-700 dark:text-emerald-400 underline decoration-emerald-400/70 underline-offset-2 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors"
                >
                  {tok.text}
                </Link>
              ),
            )}
          </React.Fragment>
        );
      }
      case "math":
        return renderMathNode(node.value, node.display, key);
      case "bold":
        return (
          <strong key={key} className="font-bold text-slate-900 dark:text-white">
            {/* Layer 1 guardrail: never insert auto-links inside <strong> */}
            {renderInlineNodes(node.children, key, localizePath)}
          </strong>
        );
      case "italic":
        return (
          <em key={key} className="italic text-slate-700 dark:text-slate-300">
            {renderInlineNodes(node.children, key, localizePath, linkCtx)}
          </em>
        );
      case "strike":
        return (
          <del key={key} className="line-through text-slate-400">
            {renderInlineNodes(node.children, key, localizePath)}
          </del>
        );
      case "code":
        return (
          <code
            key={key}
            className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[0.88em] font-mono text-emerald-800 dark:text-emerald-300"
          >
            {node.value}
          </code>
        );
      case "link": {
        const isInternal = node.href.startsWith("/") && !node.href.startsWith("//");
        if (isInternal) {
          return (
            <Link
              key={key}
              href={localizePath(node.href)}
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 underline decoration-emerald-400/80 underline-offset-2 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors"
            >
              <span>{node.label}</span>
            </Link>
          );
        }
        return (
          <a
            key={key}
            href={node.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400 underline decoration-blue-300 dark:decoration-blue-700 underline-offset-2 hover:text-blue-900 dark:hover:text-blue-300 transition-colors break-words"
          >
            <span>{node.label}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 inline-block opacity-75" />
          </a>
        );
      }
      default:
        return null;
    }
  });
}

function InlineText({
  text,
  keyPrefix,
  localizePath,
  linkCtx,
}: {
  text: string;
  keyPrefix: string;
  localizePath: (p: string) => string;
  linkCtx?: ContextualLinkCtx;
}) {
  const nodes = useMemo(() => parseRichInline(text), [text]);
  return <>{renderInlineNodes(nodes, keyPrefix, localizePath, linkCtx)}</>;
}

export default function LmsRichContent({
  text,
  className = "",
  selfPath = "/hoc-vien/khoa-hoc",
  maxInternalLinks = 5,
}: LmsRichContentProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [trie, setTrie] = useState<EntityTrie | null>(
    () => clientTrieCache[lang] || null,
  );

  useEffect(() => {
    let active = true;
    loadClientEntityTrie(lang).then((loaded) => {
      if (active && loaded) setTrie(loaded);
    });
    return () => {
      active = false;
    };
  }, [lang]);

  const blocks = useMemo(() => parseRichBlocks(text), [text]);
  if (blocks.length === 0) return null;

  const linkCtx: ContextualLinkCtx | undefined = trie
    ? {
        trie,
        locale: lang,
        selfPath,
        seenTargets: new Set<string>([selfPath]),
        budget: { remaining: maxInternalLinks },
      }
    : undefined;

  return (
    <div
      className={`space-y-3.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed ${className}`}
    >
      {blocks.map((block: RichBlock, idx: number) => {
        const key = `blk-${idx}`;
        switch (block.type) {
          case "heading": {
            if (block.level === 1) {
              return (
                <h2
                  key={key}
                  className="text-lg sm:text-xl font-serif font-extrabold text-slate-900 dark:text-white pt-2 pb-1.5 border-b border-slate-200 dark:border-slate-800"
                >
                  <InlineText
                    text={block.text}
                    keyPrefix={key}
                    localizePath={localizePath}
                  />
                </h2>
              );
            }
            if (block.level === 2) {
              return (
                <h3
                  key={key}
                  className="text-base sm:text-lg font-serif font-extrabold text-slate-900 dark:text-white pt-2 flex items-center gap-2"
                >
                  <span
                    className="w-1 h-5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <InlineText
                      text={block.text}
                      keyPrefix={key}
                      localizePath={localizePath}
                    />
                  </span>
                </h3>
              );
            }
            return (
              <h4
                key={key}
                className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 pt-1.5"
              >
                <InlineText
                  text={block.text}
                  keyPrefix={key}
                  localizePath={localizePath}
                />
              </h4>
            );
          }

          case "callout": {
            const style = CALLOUT_STYLES[block.variant];
            const Icon = style.Icon;
            return (
              <div
                key={key}
                className={`rounded-2xl border-l-4 px-4 py-3.5 shadow-2xs space-y-1.5 ${style.wrapper}`}
              >
                <div
                  className={`flex items-center gap-2 text-xs sm:text-sm font-extrabold ${style.titleColor}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{block.title || tx(style.defaultTitle)}</span>
                </div>
                {block.lines.length > 0 && (
                  <div className="space-y-1 text-sm leading-relaxed">
                    {block.lines.map((ln, lIdx) =>
                      ln.trim() ? (
                        <p key={`${key}-l-${lIdx}`}>
                          <InlineText
                            text={ln}
                            keyPrefix={`${key}-l-${lIdx}`}
                            localizePath={localizePath}
                            linkCtx={linkCtx}
                          />
                        </p>
                      ) : (
                        <div key={`${key}-l-${lIdx}`} className="h-1" />
                      ),
                    )}
                  </div>
                )}
              </div>
            );
          }

          case "blockquote":
            return (
              <blockquote
                key={key}
                className="border-l-4 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-r-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-300 italic space-y-1"
              >
                {block.lines.map((ln, lIdx) => (
                  <p key={`${key}-q-${lIdx}`} className="leading-relaxed">
                    <InlineText
                      text={ln}
                      keyPrefix={`${key}-q-${lIdx}`}
                      localizePath={localizePath}
                    />
                  </p>
                ))}
              </blockquote>
            );

          case "ul":
            return (
              <ul key={key} className="space-y-1.5 pl-1">
                {block.items.map((item, iIdx) => (
                  <li
                    key={`${key}-u-${iIdx}`}
                    className="flex items-start gap-2.5 leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="flex-1 min-w-0">
                      <InlineText
                        text={item}
                        keyPrefix={`${key}-u-${iIdx}`}
                        localizePath={localizePath}
                        linkCtx={linkCtx}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol
                key={key}
                className="space-y-1.5 list-decimal pl-5 marker:font-bold marker:text-emerald-700 dark:marker:text-emerald-400"
              >
                {block.items.map((item, iIdx) => (
                  <li key={`${key}-o-${iIdx}`} className="leading-relaxed pl-1">
                    <InlineText
                      text={item}
                      keyPrefix={`${key}-o-${iIdx}`}
                      localizePath={localizePath}
                      linkCtx={linkCtx}
                    />
                  </li>
                ))}
              </ol>
            );

          case "table":
            return (
              <div
                key={key}
                className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                      {block.headers.map((h, hIdx) => (
                        <th
                          key={`${key}-th-${hIdx}`}
                          className="px-3.5 py-2.5 font-extrabold text-slate-900 dark:text-white"
                        >
                          <InlineText
                            text={h}
                            keyPrefix={`${key}-th-${hIdx}`}
                            localizePath={localizePath}
                          />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={`${key}-tr-${rIdx}`}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={`${key}-td-${rIdx}-${cIdx}`}
                            className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300 align-top"
                          >
                            <InlineText
                              text={cell}
                              keyPrefix={`${key}-td-${rIdx}-${cIdx}`}
                              localizePath={localizePath}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "code":
            return (
              <pre
                key={key}
                tabIndex={0}
                className="rounded-xl bg-slate-950 text-emerald-200 border border-slate-800 p-4 text-xs font-mono overflow-x-auto leading-relaxed"
              >
                <code>{block.code}</code>
              </pre>
            );

          case "hr":
            return (
              <hr
                key={key}
                className="border-slate-200 dark:border-slate-800 my-2"
              />
            );

          case "paragraph":
          default:
            return (
              <p key={key} className="leading-relaxed whitespace-pre-line">
                <InlineText
                  text={block.text}
                  keyPrefix={key}
                  localizePath={localizePath}
                  linkCtx={linkCtx}
                />
              </p>
            );
        }
      })}
    </div>
  );
}
