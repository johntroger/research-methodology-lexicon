import mergedTerms from "../data/merged-terms.json";

const MERGED_TERMS: Record<string, string> = mergedTerms;

/** Returns the current id of a term whose duplicate entry was merged into another one. */
export function resolveTermId(id: string): string {
  return Object.hasOwn(MERGED_TERMS, id) ? MERGED_TERMS[id] : id;
}

/** Same for a saved list: old ids become current ones, without repeats. */
export function resolveTermIds(ids: string[]): string[] {
  return [...new Set(ids.map(resolveTermId))];
}
