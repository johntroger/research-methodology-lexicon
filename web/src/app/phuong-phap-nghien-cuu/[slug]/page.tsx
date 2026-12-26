import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResearchMethodDetailView from "@/components/research-methods/ResearchMethodDetailView";
import {
  RESEARCH_METHODS,
  getMethodBySlug,
  getAdjacentMethods,
  getRelatedMethods,
} from "@/lib/research-methods-data";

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
  return {
    title: `${method.nameVi} (${method.shortName}) | Phương pháp Nghiên cứu & AI`,
    description: `${method.summaryVi} Điểm đột phá khi ứng dụng AI: ${method.aiBreakthroughVi}`,
    alternates: {
      canonical: `/phuong-phap-nghien-cuu/${method.slug}`,
    },
    openGraph: {
      title: `${method.nameVi} — ${method.nameEn}`,
      description: method.aiBreakthroughVi,
      url: `https://vnresearch-dictionary.vercel.app/phuong-phap-nghien-cuu/${method.slug}`,
    },
  };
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
  const related = getRelatedMethods(method);

  return (
    <ResearchMethodDetailView
      method={method}
      prevMethod={prev}
      nextMethod={next}
      relatedMethods={related}
    />
  );
}
