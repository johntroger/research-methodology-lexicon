import { en } from "./locales/en";
import { vi, type LocaleDictionary } from "./locales/vi";
import { zh } from "./locales/zh";

export type SupportedLanguage = "vi" | "en" | "zh";

export const LANGUAGE_STORAGE_KEY = "rv_lang";
export const DEFAULT_LANGUAGE: SupportedLanguage = "vi";

const dictionaries: Record<SupportedLanguage, LocaleDictionary> = {
  vi,
  en,
  zh,
};

export function isEnPathname(pathname?: string): boolean {
  const path =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname || "/" : "/");
  return /^\/en(\/|$)/i.test(path);
}

export function isZhPathname(pathname?: string): boolean {
  const path =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname || "/" : "/");
  return /^\/zh(\/|$)/i.test(path);
}

// "/vi" is the internal path of Vietnamese pages (see src/proxy.ts); usePathname returns it while prerendering.
export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const cleaned = normalized.replace(/^\/(?:vi|en|zh)(?=\/|$)/i, "");
  return cleaned === "" ? "/" : cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

export function withLocalePrefix(
  href: string,
  lang: SupportedLanguage,
): string {
  if (!href) return lang === "vi" ? "/" : `/${lang}`;
  // Do not prefix external URLs, mailto, tel, or pure hash links
  if (
    /^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(href)
  ) {
    return href;
  }

  // Split path from query string / hash fragment safely
  const match = href.match(/^([^?#]*)([\s\S]*)$/);
  const rawPath = match ? match[1] || "/" : href;
  const suffix = match ? match[2] || "" : "";

  const basePath = stripLocalePrefix(rawPath);
  if (lang === "vi") {
    return `${basePath}${suffix}`;
  }
  const prefixed = basePath === "/" ? `/${lang}` : `/${lang}${basePath}`;
  return `${prefixed}${suffix}`;
}

export function detectPathnameLanguage(pathname?: string): SupportedLanguage {
  if (isZhPathname(pathname)) return "zh";
  if (isEnPathname(pathname)) return "en";
  return "vi";
}

function resolvePath(obj: unknown, path: string): unknown {
  if (!obj || !path) return undefined;
  let cur: unknown = obj;
  for (const part of path.split(".")) {
    if (cur && typeof cur === "object" && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return cur;
}

export function t(
  key: string,
  lang: SupportedLanguage = DEFAULT_LANGUAGE,
  params?: Record<string, string | number>,
  fallback?: string,
): string {
  let raw = resolvePath(dictionaries[lang], key);
  // Fallback chain: zh -> en -> vi (never leak Vietnamese directly to Chinese)
  if (raw === undefined && lang === "zh") {
    raw = resolvePath(dictionaries.en, key);
  }
  if (raw === undefined && lang !== DEFAULT_LANGUAGE) {
    raw = resolvePath(dictionaries[DEFAULT_LANGUAGE], key);
  }
  let text = typeof raw === "string" ? raw : fallback || key;

  if (params) {
    text = text.replace(/\{(\w+)\}/g, (match, k) =>
      k in params ? String(params[k]) : match,
    );
  }
  return text;
}

/**
 * Trilingual inline helper for UI components.
 * Fallback chain: zh -> en -> vi (never zh -> vi so Vietnamese never leaks into Chinese).
 */
export function tx<T>(
  lang: SupportedLanguage,
  variants: { vi: T; en: T; zh?: T },
): T {
  if (lang === "zh") return variants.zh ?? variants.en ?? variants.vi;
  if (lang === "en") return variants.en ?? variants.vi;
  return variants.vi;
}
