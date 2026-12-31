import {
  AI_ARTICLE_CATEGORIES,
  type AiResearchArticle,
  type AiArticleCategoryId,
  type AiArticleCategoryMeta,
} from "./ai-articles-types.ts";
import { AI_ARTICLES_PART_1 } from "./ai-articles-part1.ts";
import { AI_ARTICLES_PART_2 } from "./ai-articles-part2.ts";
import { AI_ARTICLES_PART_3 } from "./ai-articles-part3.ts";
import { AI_ARTICLES_PART_4 } from "./ai-articles-part4.ts";
import { AI_ARTICLES_PART_5 } from "./ai-articles-part5.ts";
import { AI_ARTICLES_PART_6 } from "./ai-articles-part6.ts";
import { AI_ARTICLES_PART_7 } from "./ai-articles-part7.ts";
import { AI_ARTICLES_PART_8 } from "./ai-articles-part8.ts";

export * from "./ai-articles-types.ts";

/**
 * Canonical 100% AI-in-Scientific-Research Monograph Collection (/hoc-vien/bai-viet).
 * Organized into 6 extensible categories (AI_ARTICLE_CATEGORIES) so future articles
 * can be appended cleanly with automatic SSG routing, sitemap, JSON-LD & link auditing.
 */
export const AI_RESEARCH_ARTICLES: AiResearchArticle[] = [
  ...AI_ARTICLES_PART_1,
  ...AI_ARTICLES_PART_2,
  ...AI_ARTICLES_PART_3,
  ...AI_ARTICLES_PART_4,
  ...AI_ARTICLES_PART_5,
  ...AI_ARTICLES_PART_6,
  ...AI_ARTICLES_PART_7,
  ...AI_ARTICLES_PART_8,
];

export function getArticlesForTerm(termId: string) {
  return AI_RESEARCH_ARTICLES.filter(article => article.dictionarySlugs.includes(termId));
}

export function getAiArticleBySlug(slug?: string): AiResearchArticle | undefined {
  if (!slug) return undefined;
  return AI_RESEARCH_ARTICLES.find((a) => a.slug === slug || a.id === slug);
}

export function getAiCategoryMeta(
  id: AiArticleCategoryId,
): AiArticleCategoryMeta {
  return (
    AI_ARTICLE_CATEGORIES.find((c) => c.id === id) || AI_ARTICLE_CATEGORIES[0]
  );
}
