import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResearchMethodDetailView from "@/components/research-methods/ResearchMethodDetailView";
import {
  RESEARCH_METHODS,
  getMethodBySlug,
  getAdjacentMethods,
  getRelatedMethods,
} from "@/lib/research-methods-data";
import { getRelatedMethodSlugsFromGraph } from "@/lib/internal-link-loader";
import { METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import { buildLocalizedMetadata } from "@/lib/seo-metadata";

export function generateStaticParams() {
  return RESEARCH_METHODS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const method = getMethodBySlug(slug);
  if (!method) {
    return { title: "Method Not Found" };
  }
  const zh = METHOD_ZH[method.slug];
  return buildLocalizedMetadata(`/phuong-phap-nghien-cuu/${method.slug}`, {
    vi: {
      title: `${method.nameVi} (${method.shortName}) | Phương pháp Nghiên cứu & AI`,
      description: `${method.summaryVi} Điểm đột phá khi ứng dụng AI: ${method.aiBreakthroughVi}`,
    },
    en: {
      title: `${method.nameEn} (${method.shortName}) | Research Methods & AI`,
      description: `${method.summaryEn} AI breakthrough: ${method.aiBreakthroughEn}`,
    },
    zh: {
      title: `${zh?.name || method.nameEn}（${method.shortName}） | 科学研究方法与 AI`,
      description: zh?.summary || `${method.nameEn} 科研方法指南与 AI 辅助流程。`,
    },
  });
}

export default async function ResearchMethodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const method = getMethodBySlug(slug);
  if (!method) notFound();

  const { prev, next } = getAdjacentMethods(slug);
  const graphSlugs = getRelatedMethodSlugsFromGraph(slug);
  const graphRelated = graphSlugs
    .map((s) => getMethodBySlug(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const related = graphRelated.length > 0 ? graphRelated : getRelatedMethods(method);

  return (
    <ResearchMethodDetailView
      method={method}
      prevMethod={prev}
      nextMethod={next}
      relatedMethods={related}
    />
  );
}
