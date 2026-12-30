import type { AiResearchArticle } from "./ai-articles-types.ts";
import type { TriText } from "./academy-types-roadmap.ts";
import { articleTerms } from "./article-terms.ts";

type Match = { slug: string; start: number; end: number };

function phrasePattern(phrase: string) {
  // Chinese words may abut an acronym. Do not match Latin word fragments.
  const left = /^[\p{Script=Latin}\d]/u.test(phrase) ? "(?<![\\p{Script=Latin}\\d_])" : "";
  const right = /[\p{Script=Latin}\d]$/u.test(phrase) ? "(?![\\p{Script=Latin}\\d_])" : "";
  const escaped = phrase.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
  return new RegExp(left + escaped + right, "iu");
}

/** A fresh plan per article and locale, independent of React render order. */
export function planArticleLinks(article: AiResearchArticle, lang: "vi" | "en" | "zh") {
  const plan = new Map<TriText, Match[]>();
  const remaining = new Map(article.dictionarySlugs.map(slug =>
    [slug, (articleTerms[slug] ?? []).map(phrasePattern)] as const));
  for (const section of article.sections) {
    for (const paragraph of [section.leadAnswer, ...section.paragraphs]) {
      const value = paragraph[lang];
      const candidates: Match[] = [];
      for (const [slug, patterns] of remaining) {
        for (const pattern of patterns) {
          const match = pattern.exec(value);
          if (!match) continue;
          const start = match.index;
          const end = start + match[0].length;
          if (article.keyReferences.some(({ cite }) => {
            const at = value.indexOf(cite);
            return at >= 0 && start < at + cite.length && end > at;
          })) continue;
          candidates.push({ slug, start, end });
        }
      }
      // Prefer the longest expression at a common start. Defer excess links.
      candidates.sort((a, b) => a.start - b.start || b.end - a.end);
      const selected: Match[] = [];
      for (const hit of candidates) {
        if (!remaining.has(hit.slug) || hit.start < (selected.at(-1)?.end ?? 0)) continue;
        selected.push(hit);
        remaining.delete(hit.slug);
        if (selected.length === 2) break;
      }
      if (selected.length) plan.set(paragraph, selected);
    }
  }
  return plan;
}
