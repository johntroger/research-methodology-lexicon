import { NextResponse } from "next/server";
import lexicon from "../../../../../public/data/lexicon_index.json";

// The search index for one language, prerendered at build time.
// The shared index carries three languages; a reader only needs one.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "vi" }, { lang: "en" }, { lang: "zh" }];
}

const UNUSED_FIELDS: Record<string, string[]> = {
  vi: ["core_definition_en", "core_definition_zh", "domain_tags_en", "domain_tags_zh"],
  en: ["core_definition", "core_definition_zh", "domain_tags_zh"],
  zh: ["core_definition"],
};

export async function GET(_request: Request, context: { params: Promise<{ lang: string }> }) {
  const { lang } = await context.params;
  const unused = new Set(UNUSED_FIELDS[lang] ?? []);
  const terms = (lexicon.terms as Record<string, unknown>[]).map((term) =>
    Object.fromEntries(
      Object.entries(term).filter(
        // Chinese pages fall back to English, so keep it only where Chinese is missing.
        ([key]) => !unused.has(key) && !(lang === "zh" && key === "core_definition_en" && term.core_definition_zh)
      )
    )
  );
  return NextResponse.json(
    { version: lexicon.version, count: lexicon.count, terms },
    { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } }
  );
}
