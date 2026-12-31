import type { AiResearchArticle, AiArticleSectionBlock } from "../ai-articles-types.ts";
import type { TriText } from "../academy-types-roadmap.ts";
import m01 from "./01.ts";
import m02 from "./02.ts";
import m03 from "./03.ts";
import m04 from "./04.ts";
import m05 from "./05.ts";
import m06 from "./06.ts";
import m07 from "./07.ts";
import m08 from "./08.ts";
import m09 from "./09.ts";
import m10 from "./10.ts";
import m11 from "./11.ts";
import m12 from "./12.ts";
import m13 from "./13.ts";
import m14 from "./14.ts";
import m15 from "./15.ts";
import m16 from "./16.ts";
import m17 from "./17.ts";
import m18 from "./18.ts";
import m19 from "./19.ts";
import m20 from "./20.ts";
import m21 from "./21.ts";
import m22 from "./22.ts";
import m23 from "./23.ts";
import m24 from "./24.ts";
import m25 from "./25.ts";
import m26 from "./26.ts";
import m27 from "./27.ts";
import m28 from "./28.ts";
import m29 from "./29.ts";
import m30 from "./30.ts";

// Imported by the article route only. Keep long-form text out of the shared Academy bundle.
const monographs: Record<string, { abstract: TriText; sections: AiArticleSectionBlock[]; words: number }> = {
  "ai-art-01": m01,
  "ai-art-02": m02,
  "ai-art-03": m03,
  "ai-art-04": m04,
  "ai-art-05": m05,
  "ai-art-06": m06,
  "ai-art-07": m07,
  "ai-art-08": m08,
  "ai-art-09": m09,
  "ai-art-10": m10,
  "ai-art-11": m11,
  "ai-art-12": m12,
  "ai-art-13": m13,
  "ai-art-14": m14,
  "ai-art-15": m15,
  "ai-art-16": m16,
  "ai-art-17": m17,
  "ai-art-18": m18,
  "ai-art-19": m19,
  "ai-art-20": m20,
  "ai-art-21": m21,
  "ai-art-22": m22,
  "ai-art-23": m23,
  "ai-art-24": m24,
  "ai-art-25": m25,
  "ai-art-26": m26,
  "ai-art-27": m27,
  "ai-art-28": m28,
  "ai-art-29": m29,
  "ai-art-30": m30,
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
