import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AcademyHub from "@/components/academy/AcademyHub";
import {
  AI_RESEARCH_ARTICLES,
  getAiArticleBySlug,
} from "@/lib/academy";
import { SITE_URL, buildLocalizedMetadata } from "@/lib/seo-metadata";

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
          "Hệ thống chuyên khảo về ứng dụng AI có trách nhiệm, tái lập và chuẩn Q1 trong nghiên cứu khoa học.",
      },
      en: {
        title: "AI in Scientific Research Journal | Research Academy",
        description:
          "Peer-checked monographs on responsible, reproducible AI in scientific research.",
      },
      zh: {
        title: "AI 科学研究方法深度专刊 | 科学研究方法学院",
        description: "面向国际顶刊标准的负责任与可复现 AI 科研方法深度专刊。",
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
  const article = getAiArticleBySlug(slug);
  if (!article) notFound();

  const articleUrl = `${SITE_URL}/hoc-vien/bai-viet/${article.slug}`;

  // Multi-layer SEO + AEO + GEO Schema JSON-LD (ScholarlyArticle + FAQPage + BreadcrumbList)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle",
        "@id": `${articleUrl}#article`,
        image: `${SITE_URL}/article-banners/${article.slug}.webp`,
        headline: article.title.vi,
        alternativeHeadline: article.title.en,
        abstract: article.directAnswer.vi,
        description: article.abstractSummary.vi,
        url: articleUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: ["vi", "en", "zh-Hans"],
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
        citation: article.keyReferences.map((r) => r.apa),
        mentions: article.dictionarySlugs.map((termSlug) => ({
          "@type": "DefinedTerm",
          name: termSlug,
          url: `${SITE_URL}/tra-cuu-tu-dien/${termSlug}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q.vi,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a.vi,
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
            name: "Trang chủ",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Học viện",
            item: `${SITE_URL}/hoc-vien`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Chuyên san AI Nghiên cứu",
            item: `${SITE_URL}/hoc-vien/bai-viet`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: article.title.vi,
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
      <AcademyHub initialSection="articles" initialArticleSlug={article.slug} />
    </>
  );
}
