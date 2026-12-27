import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ExternalLink, GraduationCap, ShieldAlert, Sparkles } from "lucide-react";
import { getTermById } from "@/lib/data-loader";
import {
  buildLocalizedMetadata,
  getLocalizedPath,
  getRequestLang,
  SITE_URL,
} from "@/lib/seo-metadata";
import {
  getTermBenchmarks,
  getTermDefinition,
  getTermDomainTags,
  getTermOperationalMechanism,
  getTermPitfalls,
} from "@/lib/monolingual-academic-data";

export const revalidate = 86400;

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

  const enDef = getTermDefinition(term, "en").slice(0, 155);
  const viDef = term.core_definition.slice(0, 155);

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
        title: `${term.term} | 科研方法术语词典（英文原版）`,
        description: `科研方法术语词条（英文原版）：${term.term} — ${enDef}`,
      },
    },
    { includeZhAlternate: false }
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
  const contentLang: "vi" | "en" = isVi ? "vi" : "en";

  const definition = isVi ? term.core_definition : getTermDefinition(term, "en");
  const mechanism = isVi ? term.operational_mechanism : getTermOperationalMechanism(term, "en");
  const benchmarks = isVi ? term.benchmarks : getTermBenchmarks(term, "en");
  const pitfalls = isVi ? term.pitfalls : getTermPitfalls(term, "en");
  const domains = isVi ? term.domain_tags : getTermDomainTags(term, "en");

  const workbenchHref = `${getLocalizedPath("/tra-cuu-tu-dien", locale)}?term=${encodeURIComponent(term.id)}`;
  const homeHref = getLocalizedPath("/", locale);
  const canonicalUrl = `${SITE_URL}${getLocalizedPath(`/tra-cuu-tu-dien/${term.id}`, locale)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    ...(isVi && term.vietnamese ? { alternateName: term.vietnamese } : {}),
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
        {isZh && (
          <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/40 px-4 py-3 text-xs text-blue-900 dark:text-blue-200">
            提示：术语词典的中文译本正在建设中，当前页面为您呈现完整英文学术原版词条。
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
            {term.ipa && (
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {term.ipa} {term.part_of_speech ? `· ${term.part_of_speech}` : ""}
              </p>
            )}
          </div>

          <section className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <BookOpen size={15} className="text-blue-600 dark:text-blue-400" />
              <span>{contentLang === "vi" ? "Định nghĩa cốt lõi" : "Core Definition"}</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
              {definition}
            </p>
          </section>

          {mechanism && (
            <section className="space-y-2 pt-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <Sparkles size={15} className="text-indigo-600 dark:text-indigo-400" />
                <span>{contentLang === "vi" ? "Cơ chế vận hành" : "Operational Mechanism"}</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                {mechanism}
              </p>
            </section>
          )}

          {benchmarks && (
            <section className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {contentLang === "vi" ? "Ngưỡng kiểm định Q1" : "Q1 Empirical Benchmarks"}
              </h2>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                {benchmarks}
              </p>
            </section>
          )}

          {pitfalls && (
            <section className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 sm:p-5 space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <ShieldAlert size={15} />
                <span>{contentLang === "vi" ? "Bẫy phản biện & Lưu ý" : "Peer-Review Pitfalls"}</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                {pitfalls}
              </p>
            </section>
          )}

          {(term.apa_reference || term.seminal_citation) && (
            <section className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <GraduationCap size={15} />
                <span>{contentLang === "vi" ? "Trích dẫn kinh điển (APA 7th)" : "Seminal Citation (APA 7th)"}</span>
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
      </main>
    </div>
  );
}
