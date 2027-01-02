import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  Network,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { getAllTerms, getTermById } from "@/lib/data-loader";
import { getArticlesForTerm } from "@/lib/academy/ai-articles-data";
import {
  buildLocalizedMetadata,
  getLocalizedPath,
  getRequestLang,
  SITE_URL,
} from "@/lib/seo-metadata";
import {
  getTermBenchmarks,
  getTermDebates,
  getTermExample,
  getTermDefinition,
  getTermDomainTags,
  getTermOperationalMechanism,
  getTermPitfalls,
} from "@/lib/monolingual-academic-data";
import { tokenizeTextWithLinks } from "@/lib/internal-link-engine";
import {
  getEntityTrieForLocale,
  getRelatedTermIdsFromGraph,
  getTermCrossSiloBridges,
} from "@/lib/internal-link-loader";
import InlineLinkedText from "@/components/InlineLinkedText";

export const revalidate = 86400;

// Entries may mark emphasis as **text**, which only the interactive lexicon renders as bold.
const stripBold = (text: string) => text.replace(/(?<!\*)\*\*(?![\s*])([^*\n]+?)(?<!\s)\*\*(?!\*)/g, "$1");

// Only the most linked Vietnamese term pages are built ahead, so each deployment stays small (the
// hosting plan caps total storage). Every other page is rendered on its first visit and then served
// from the CDN cache. Each language still needs one entry here: if any returns an empty list,
// Next.js builds no term page at all.
const PREBUILT_TERM_COUNT = 100;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const terms = getAllTerms();
  if (params.lang !== "vi") return terms.slice(0, 1).map((term) => ({ slug: term.id }));

  const inboundLinks = new Map<string, number>();
  for (const term of terms) {
    for (const id of term.related_terms ?? []) {
      inboundLinks.set(id, (inboundLinks.get(id) ?? 0) + 1);
    }
  }
  return [...terms]
    .sort((a, b) => (inboundLinks.get(b.id) ?? 0) - (inboundLinks.get(a.id) ?? 0))
    .slice(0, PREBUILT_TERM_COUNT)
    .map((term) => ({ slug: term.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getTermById(slug);
  if (!term) {
    return { title: "Term Not Found" };
  }

  const enDef = stripBold(getTermDefinition(term, "en")).slice(0, 155);
  const viDef = stripBold(term.core_definition).slice(0, 155);
  const zhDef = stripBold(getTermDefinition(term, "zh")).slice(0, 140);
  const zhTitle = term.term_zh
    ? `${term.term}（${term.term_zh}） | 科研方法术语词典`
    : `${term.term} | 科研方法术语词典`;

  return buildLocalizedMetadata(
    `/tra-cuu-tu-dien/${term.id}`,
    {
      vi: {
        title: `${term.term} (${term.vietnamese}) | Từ điển Phương pháp Nghiên cứu`,
        description: `${term.term} (${term.vietnamese}): ${viDef}`,
      },
      en: {
        title: `${term.term} | Research Methodology Lexicon`,
        description: `${term.term}: ${enDef}`,
      },
      zh: {
        title: zhTitle,
        description: term.term_zh
          ? `${term.term}（${term.term_zh}）：${zhDef}`
          : `科研方法术语词条：${term.term} — ${zhDef}`,
      },
    },
    { includeZhAlternate: Boolean(term.core_definition_zh) }
  );
}

export default async function TermDetailSsrPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getTermById(slug);
  if (!term) notFound();

  const locale = await getRequestLang();
  const isVi = locale === "vi";
  const isZh = locale === "zh";
  const hasZhTranslation = Boolean(term.core_definition_zh);

  const definition = stripBold(getTermDefinition(term, locale));
  const mechanism = getTermOperationalMechanism(term, locale);
  const benchmarks = getTermBenchmarks(term, locale);
  const pitfalls = getTermPitfalls(term, locale);
  const debates = getTermDebates(term, locale);
  const example = getTermExample(term, locale);
  const domains = getTermDomainTags(term, locale);

  // Layer 1: Contextual Auto-Linking (shared budget across sections: max 5/page, max 2/section, no self-link)
  const selfCanonicalPath = `/tra-cuu-tu-dien/${term.id}`;
  const trie = getEntityTrieForLocale(locale);
  const seenTargets = new Set<string>([selfCanonicalPath]);
  const linkBudget = { remaining: 5 };
  const linkSection = (raw: string) => {
    const text = stripBold(raw);
    return trie
      ? tokenizeTextWithLinks(text, trie, {
          locale,
          selfCanonicalPath,
          maxLinks: 5,
          maxLinksPerBlock: 2,
          seenTargets,
          budget: linkBudget,
        })
      : [{ type: "text" as const, text }];
  };

  const definitionTokens = linkSection(definition);
  const mechanismTokens = mechanism ? linkSection(mechanism) : [];
  const benchmarksTokens = benchmarks ? linkSection(benchmarks) : [];
  const pitfallsTokens = pitfalls ? linkSection(pitfalls) : [];
  const debatesTokens = debates ? linkSection(debates) : [];
  const exampleTokens = example ? linkSection(example) : [];

  // Layer 2: Balanced Related Terms Graph (zero-orphan) + Cross-Silo Bridges
  const relatedTermIds = getRelatedTermIdsFromGraph(term.id);
  const relatedTerms = relatedTermIds
    .map((id) => getTermById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const crossSiloBridges = getTermCrossSiloBridges(term.id);
  const articles = getArticlesForTerm(term.id);

  const workbenchHref = `${getLocalizedPath("/tra-cuu-tu-dien", locale)}?term=${encodeURIComponent(term.id)}`;
  const homeHref = getLocalizedPath("/", locale);
  const canonicalUrl = `${SITE_URL}${getLocalizedPath(`/tra-cuu-tu-dien/${term.id}`, locale)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    ...(isVi && term.vietnamese ? { alternateName: term.vietnamese } : {}),
    ...(isZh && term.term_zh ? { alternateName: term.term_zh } : {}),
    description: definition.slice(0, 500),
    url: canonicalUrl,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Research Methodology Ecosystem Lexicon",
      url: `${SITE_URL}/tra-cuu-tu-dien`,
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link
            href={workbenchHref}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <ArrowLeft size={16} />
            <span>
              {isZh
                ? "在交互式词典中打开"
                : isVi
                  ? "Mở trong Từ điển tương tác"
                  : "Open in Interactive Lexicon"}
            </span>
          </Link>
          <Link
            href={homeHref}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
          >
            {isZh ? "首页" : isVi ? "Trang chủ" : "Home"}
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        {isZh && !hasZhTranslation && (
          <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/40 px-4 py-3 text-xs text-blue-900 dark:text-blue-200">
            提示：该词条的中文译本正在建设中，当前页面为您呈现完整英文学术原版词条。
          </div>
        )}

        <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              {domains.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {term.term}
            </h1>
            {isVi && term.vietnamese && (
              <p className="text-lg font-semibold text-blue-700 dark:text-blue-400">
                {term.vietnamese}
              </p>
            )}
            {isZh && term.term_zh && (
              <p className="text-lg font-semibold text-blue-700 dark:text-blue-400">
                {term.term_zh}
              </p>
            )}
            {term.ipa && (
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {term.ipa} {term.part_of_speech ? `· ${term.part_of_speech}` : ""}
              </p>
            )}
          </div>

          <section className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <BookOpen size={15} className="text-blue-600 dark:text-blue-400" />
              <span>{isZh ? "核心概念定义" : isVi ? "Định nghĩa cốt lõi" : "Core Definition"}</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
              <InlineLinkedText tokens={definitionTokens} />
            </p>
          </section>

          {example && (
            <section className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 p-4 sm:p-5 space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 flex items-center gap-2">
                <Lightbulb size={15} />
                <span>{isZh ? "示例" : isVi ? "Ví dụ" : "Example"}</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                <InlineLinkedText tokens={exampleTokens} />
              </p>
            </section>
          )}

          {mechanism && (
            <section className="space-y-2 pt-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <Sparkles size={15} className="text-indigo-600 dark:text-indigo-400" />
                <span>{isZh ? "运作机制" : isVi ? "Cơ chế vận hành" : "Operational Mechanism"}</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                <InlineLinkedText tokens={mechanismTokens} />
              </p>
            </section>
          )}

          {benchmarks && (
            <section className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {isZh ? "Q1 实证检验阈值" : isVi ? "Ngưỡng kiểm định Q1" : "Q1 Empirical Benchmarks"}
              </h2>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                <InlineLinkedText tokens={benchmarksTokens} />
              </p>
            </section>
          )}

          {pitfalls && (
            <section className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 sm:p-5 space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <ShieldAlert size={15} />
                <span>{isZh ? "审稿陷阱与注意事项" : isVi ? "Bẫy phản biện & Lưu ý" : "Peer-Review Pitfalls"}</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                <InlineLinkedText tokens={pitfallsTokens} />
              </p>
            </section>
          )}

          {debates && (
            <section className="space-y-2 pt-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <MessagesSquare size={15} className="text-violet-600 dark:text-violet-400" />
                <span>{isZh ? "范式争鸣与认识论立场" : isVi ? "Tranh luận học thuật & Trường phái" : "Paradigm Debates & Epistemological Stance"}</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                <InlineLinkedText tokens={debatesTokens} />
              </p>
            </section>
          )}

          {(term.apa_reference || term.seminal_citation) && (
            <section className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <GraduationCap size={15} />
                <span>{isZh ? "经典奠基引文 (APA 7th)" : isVi ? "Trích dẫn kinh điển (APA 7th)" : "Seminal Citation (APA 7th)"}</span>
              </h2>
              <p className="text-sm font-serif text-slate-700 dark:text-slate-300">
                {term.apa_reference || term.seminal_citation}
              </p>
            </section>
          )}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
            <Link
              href={workbenchHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
            >
              <span>
                {isZh
                  ? "查看完整交互式词条、BibTeX 与讨论"
                  : isVi
                    ? "Xem đầy đủ công thức, BibTeX & Thảo luận"
                    : "Open full interactive dossier, BibTeX & Talk"}
              </span>
              <ExternalLink size={15} />
            </Link>
          </div>
        </article>

        {articles.length > 0 && (
          <section aria-labelledby="term-articles" className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-3">
            <h2 id="term-articles" className="flex items-center gap-2 font-bold">
              <BookOpen size={16} aria-hidden="true" className="text-blue-600 dark:text-blue-400" />
              {isZh ? "相关专题文章" : isVi ? "Chuyên khảo liên quan" : "Related monographs"}
            </h2>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {articles.map(article => (
                <li key={article.id}>
                  <Link
                    href={getLocalizedPath(`/hoc-vien/bai-viet/${article.slug}`, locale)}
                    data-internal-link="true"
                    data-target-kind="article"
                    className="flex items-center justify-between gap-3 py-3 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline underline-offset-4"
                  >
                    {article.title[locale]}
                    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Layer 2: Cross-Silo Bridges (Research Methods & Interactive Labs) */}
        {crossSiloBridges.length > 0 && (
          <section className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
              <Compass size={16} />
              <span>
                {isZh
                  ? "关联研究方法与交互实验室"
                  : isVi
                    ? "Phương pháp Nghiên cứu & Phòng Lab ứng dụng"
                    : "Applied Research Methods & Interactive Labs"}
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {crossSiloBridges.map((bridge) => {
                const label = isZh
                  ? bridge.labelZh
                  : isVi
                    ? bridge.labelVi
                    : bridge.labelEn;
                const badge =
                  bridge.kind === "method"
                    ? isZh
                      ? "研究方法"
                      : isVi
                        ? "Phương pháp"
                        : "Method"
                    : isZh
                      ? "交互工具"
                      : isVi
                        ? "Phòng Lab"
                        : "Interactive Lab";
                return (
                  <Link
                    key={bridge.id}
                    href={getLocalizedPath(bridge.canonicalPath, locale)}
                    data-internal-link="true"
                    data-target-kind={bridge.kind}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 hover:border-indigo-400 dark:hover:border-indigo-600 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 transition"
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100/80 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {badge}
                      </span>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition leading-snug">
                        {label}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 mt-1 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition"
                    />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Layer 2: Balanced Related Terms Graph (Zero-Orphan Semantic Neighbors) */}
        {relatedTerms.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-2">
              <Network size={16} className="text-blue-600 dark:text-blue-400" />
              <span>
                {isZh
                  ? "相关学术术语推荐"
                  : isVi
                    ? "Thuật ngữ liên quan trong Hệ sinh thái"
                    : "Related Methodology Terms"}
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedTerms.map((rel) => {
                const subLabel = isZh
                  ? rel.term_zh || ""
                  : isVi
                    ? rel.vietnamese || ""
                    : "";
                const snippet = stripBold(getTermDefinition(rel, locale)).slice(0, 95);
                return (
                  <Link
                    key={rel.id}
                    href={getLocalizedPath(`/tra-cuu-tu-dien/${rel.id}`, locale)}
                    data-internal-link="true"
                    data-target-kind="term"
                    className="group rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 transition flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition leading-snug">
                        {rel.term}
                      </p>
                      {subLabel && (
                        <p className="text-xs font-medium text-blue-700/90 dark:text-blue-400/90 leading-snug">
                          {subLabel}
                        </p>
                      )}
                      {snippet && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {snippet}...
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
