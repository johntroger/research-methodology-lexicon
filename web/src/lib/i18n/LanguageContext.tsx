"use client";

import React, { createContext, useContext, useEffect, useMemo, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  detectPathnameLanguage,
  t as translate,
  tx as translateInline,
  withLocalePrefix,
  type SupportedLanguage,
} from "./i18nService";

interface LanguageContextValue {
  lang: SupportedLanguage;
  isVi: boolean;
  isEn: boolean;
  isZh: boolean;
  isNonVi: boolean;
  setLanguage: (next: SupportedLanguage) => void;
  t: (
    key: string,
    params?: Record<string, string | number>,
    fallback?: string,
  ) => string;
  tx: <T>(variants: { vi: T; en: T; zh?: T }) => T;
  localizePath: (href: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Rewrites strip the locale prefix from the server pathname. Use the request
// locale through hydration, then let usePathname drive client navigation.
const subscribe = () => () => {};

export function LanguageProvider({
  children,
  initialLanguage = DEFAULT_LANGUAGE,
}: {
  children: React.ReactNode;
  initialLanguage?: SupportedLanguage;
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang = React.useSyncExternalStore(
    subscribe,
    () => detectPathnameLanguage(pathname),
    () => initialLanguage,
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    }
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }, [lang]);

  const setLanguage = useCallback(
    (next: SupportedLanguage) => {
      const target: SupportedLanguage =
        next === "en" ? "en" : next === "zh" ? "zh" : "vi";
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, target);
      } catch {
        // Ignore
      }
      if (typeof document !== "undefined") {
        document.documentElement.lang = target === "zh" ? "zh-CN" : target;
      }
      if (target !== lang) {
        const search =
          typeof window !== "undefined" ? window.location.search : "";
        const hash = typeof window !== "undefined" ? window.location.hash : "";
        const nextUrl = `${withLocalePrefix(pathname, target)}${search}${hash}`;
        router.push(nextUrl);
      }
    },
    [lang, pathname, router],
  );

  const localizePath = useCallback(
    (href: string) => withLocalePrefix(href, lang),
    [lang],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isVi: lang === "vi",
      isEn: lang === "en",
      isZh: lang === "zh",
      isNonVi: lang !== "vi",
      setLanguage,
      t: (key, params, fallback) => translate(key, lang, params, fallback),
      tx: (variants) => translateInline(lang, variants),
      localizePath,
    }),
    [lang, setLanguage, localizePath],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;
  return {
    lang: DEFAULT_LANGUAGE,
    isVi: true,
    isEn: false,
    isZh: false,
    isNonVi: false,
    setLanguage: () => {},
    t: (key, params, fallback) =>
      translate(key, DEFAULT_LANGUAGE, params, fallback),
    tx: (variants) => translateInline(DEFAULT_LANGUAGE, variants),
    localizePath: (href) => href,
  };
}

export const useTranslation = useLanguage;
