import type { AiResearchArticle, AiArticleSectionBlock } from "../ai-articles-types.ts";
import type { TriText } from "../academy-types-roadmap.ts";
import m01 from "./01.ts";
import m02 from "./02.ts";
import m03 from "./03.ts";
import m04 from "./04.ts";
import m05 from "./05.ts";
import m06 from "./06.ts";

// Imported by the article route only. Keep long-form text out of the shared Academy bundle.
const monographs: Record<string, { abstract: TriText; sections: AiArticleSectionBlock[]; words: number }> = {
  "ai-art-01": m01,
  "ai-art-02": m02,
  "ai-art-03": m03,
  "ai-art-04": m04,
  "ai-art-05": m05,
  "ai-art-06": m06,
};

export function expandArticle(article: AiResearchArticle): AiResearchArticle {
  const study = monographs[article.id];
  if (!study) return article;
  const [opening, ...rest] = article.sections;
  return {
    ...article,
    abstract: study.abstract,
    sections: [opening, ...study.sections, ...rest],
  };
}
