import type { Metadata } from "next";
import { headers } from "next/headers";

export type SeoLocale = "vi" | "en" | "zh";

export const SITE_URL = "https://vnresearch-dictionary.vercel.app";

export async function getRequestLang(): Promise<SeoLocale> {
  try {
    const h = await headers();
    const raw = (h.get("x-rv-lang") || "").toLowerCase();
    if (raw === "en") return "en";
    if (raw === "zh") return "zh";
  } catch {
    // Static generation fallback
  }
  return "vi";
}

export function getHtmlLang(locale: SeoLocale): string {
  if (locale === "zh") return "zh-CN";
  if (locale === "en") return "en";
  return "vi";
}

export function getOgLocale(locale: SeoLocale): string {
  if (locale === "zh") return "zh_CN";
  if (locale === "en") return "en_US";
  return "vi_VN";
}

export function getLocalizedPath(basePath: string, locale: SeoLocale): string {
  const clean = basePath === "/" ? "" : basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (locale === "en") return clean ? `/en${clean}` : "/en";
  if (locale === "zh") return clean ? `/zh${clean}` : "/zh";
  return clean || "/";
}

export interface LocalizedMetaCopy {
  vi: { title: string; description: string };
  en: { title: string; description: string };
  zh: { title: string; description: string };
}

export async function buildLocalizedMetadata(
  basePath: string,
  copy: LocalizedMetaCopy,
  options?: { includeZhAlternate?: boolean; articleImage?: string }
): Promise<Metadata> {
  const locale = await getRequestLang();
  const includeZh = options?.includeZhAlternate ?? true;
  const active = copy[locale];
  const image = options?.articleImage;
  const images = image ? [{ url: image, width: 1200, height: 630, alt: active.title }] : undefined;
  const canonicalPath = getLocalizedPath(basePath, locale);

  const languages: Record<string, string> = {
    vi: getLocalizedPath(basePath, "vi"),
    en: getLocalizedPath(basePath, "en"),
    "x-default": getLocalizedPath(basePath, "vi"),
  };
  if (includeZh) {
    languages["zh-Hans"] = getLocalizedPath(basePath, "zh");
  }

  return {
    title: active.title,
    description: active.description,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title: active.title,
      description: active.description,
      url: `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`,
      locale: getOgLocale(locale),
      type: image ? "article" : "website",
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      ...(images && { images }),
      title: active.title,
      description: active.description,
    },
  };
}
