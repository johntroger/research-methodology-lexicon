import { expandArticle } from "@/lib/academy/monographs";
import lexicon from "../../../../../../public/data/lexicon_index.json";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AcademyHub from "@/components/academy/AcademyHub";
import {
  AI_RESEARCH_ARTICLES,
  getAiArticleBySlug,
} from "@/lib/academy";
import { SITE_URL, buildLocalizedMetadata, getRequestLang, getLocalizedPath, getHtmlLang } from "@/lib/seo-metadata";

// Resolve names on the server. Send only the selected entries to the reader.
const labels = new Map(lexicon.terms.map(t => [
  t.id, { vi: t.vietnamese, en: t.term, zh: t.term_zh || t.term },
]));

export function generateStaticParams() {
  return AI_RESEARCH_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getAiArticleBySlug(slug);
  if (!article) {
    return buildLocalizedMetadata("/hoc-vien/bai-viet", {
      vi: {
        title: "Chuyên san AI trong Nghiên cứu Khoa học | Học viện",
        description:
          "Hướng dẫn dùng AI trong nghiên cứu, từ bảo mật dữ liệu và kiểm chứng trích dẫn đến phân tích, phản biện và khai báo khi công bố.",
      },
      en: {
        title: "AI in Scientific Research Journal | Research Academy",
        description:
          "Practical guides to AI in research, from privacy and citation checks to analysis, peer review and disclosure.",
      },
      zh: {
        title: "AI 科学研究方法深度专刊 | 科学研究方法学院",
        description: "科研人工智能实践指南，涵盖隐私保护、引文核验、分析、同行评审与使用披露。",
      },
    });
  }

  return buildLocalizedMetadata(`/hoc-vien/bai-viet/${article.slug}`, {
    vi: {
      title: `${article.title.vi} | Chuyên san AI Nghiên cứu`,
      description: article.abstractSummary.vi,
    },
    en: {
      title: `${article.title.en} | AI Research Journal`,
      description: article.abstractSummary.en,
    },
    zh: {
      title: `${article.title.zh} | AI 科研专刊`,
      description: article.abstractSummary.zh,
    },
  }, { articleImage: `${SITE_URL}/article-banners/${article.slug}.webp` });
}

export default async function HocVienBaiVietDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const summary = getAiArticleBySlug(slug);
  if (!summary) notFound();
  const article = expandArticle(summary);
  const dictionaryLabels = Object.fromEntries(article.dictionarySlugs.map(slug => {
    const name = labels.get(slug);
    if (!name) throw new Error(`Unknown article term: ${slug}`);
    return [slug, name];
  }));

  const lang = await getRequestLang();
  const articleUrl = SITE_URL + getLocalizedPath(`/hoc-vien/bai-viet/${article.slug}`, lang);

  // Multi-layer SEO + AEO + GEO Schema JSON-LD (ScholarlyArticle + FAQPage + BreadcrumbList)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${articleUrl}#article`,
        image: `${SITE_URL}/article-banners/${article.slug}.webp`,
        headline: article.title[lang],
        keywords: article.keywords[lang],
        abstract: (article.abstract ?? article.directAnswer)[lang],
        description: article.abstractSummary[lang],
        url: articleUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: getHtmlLang(lang),
        isAccessibleForFree: true,
        license: "https://creativecommons.org/licenses/by/4.0/",
        author: {
          "@type": "Organization",
          name: "VNEconomics Research Methodology Editorial Board",
          url: `${SITE_URL}/founder`,
        },
        publisher: {
          "@type": "Organization",
          name: "VNEconomics Research Ecosystem",
          url: SITE_URL,
        },
        citation: article.keyReferences.map((r) => [r.apa, r.url].filter(Boolean).join(" ")),
        mentions: article.dictionarySlugs.map((termSlug) => ({
          "@type": "DefinedTerm",
            name: dictionaryLabels[termSlug][lang],
          url: SITE_URL + getLocalizedPath(`/tra-cuu-tu-dien/${termSlug}`, lang),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q[lang],
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a[lang],
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: { vi: "Trang chủ", en: "Home", zh: "首页" }[lang],
            item: SITE_URL + getLocalizedPath("/", lang),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: { vi: "Học viện", en: "Academy", zh: "学院" }[lang],
            item: SITE_URL + getLocalizedPath("/hoc-vien", lang),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: { vi: "Chuyên san AI Nghiên cứu", en: "AI in research", zh: "科研人工智能" }[lang],
            item: SITE_URL + getLocalizedPath("/hoc-vien/bai-viet", lang),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: article.title[lang],
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AcademyHub initialSection="articles" initialArticle={{ ...article, dictionaryLabels }} />
    </>
  );
}
