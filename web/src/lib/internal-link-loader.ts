/**
 * Server-side & Build-time cached loader for precomputed Internal Link Graph
 * (`web/public/data/internal_link_graph.json`) and Entity Lexicon
 * (`web/public/data/entity_lexicon.json`).
 */
import fs from "fs";
import path from "path";
import {
  buildEntityTrie,
  type CrossSiloBridgeItem,
  type EntityTrie,
  type InternalLinkGraphData,
  type LinkLocale,
  type SerializedEntityLexicon,
} from "./internal-link-engine";

function getPublicDataPath(fileName: string): string {
  const localPublic = path.join(process.cwd(), "public", "data", fileName);
  if (fs.existsSync(localPublic)) return localPublic;
  const nestedPublic = path.join(process.cwd(), "web", "public", "data", fileName);
  if (fs.existsSync(nestedPublic)) return nestedPublic;
  return localPublic;
}

let cachedGraph: InternalLinkGraphData | null = null;
let cachedLexicon: SerializedEntityLexicon | null = null;
const cachedTries: Partial<Record<LinkLocale, EntityTrie>> = {};

export function getInternalLinkGraph(): InternalLinkGraphData | null {
  if (cachedGraph) return cachedGraph;
  try {
    const p = getPublicDataPath("internal_link_graph.json");
    if (!fs.existsSync(p)) return null;
    cachedGraph = JSON.parse(fs.readFileSync(p, "utf8")) as InternalLinkGraphData;
    return cachedGraph;
  } catch (err) {
    console.warn("[internal-link-loader] Failed to read internal_link_graph.json:", err);
    return null;
  }
}

export function getEntityLexicon(): SerializedEntityLexicon | null {
  if (cachedLexicon) return cachedLexicon;
  try {
    const p = getPublicDataPath("entity_lexicon.json");
    if (!fs.existsSync(p)) return null;
    cachedLexicon = JSON.parse(fs.readFileSync(p, "utf8")) as SerializedEntityLexicon;
    return cachedLexicon;
  } catch (err) {
    console.warn("[internal-link-loader] Failed to read entity_lexicon.json:", err);
    return null;
  }
}

export function getEntityTrieForLocale(locale: LinkLocale): EntityTrie | null {
  if (cachedTries[locale]) return cachedTries[locale]!;
  const lex = getEntityLexicon();
  if (!lex) return null;
  const trie = buildEntityTrie(lex[locale] || []);
  cachedTries[locale] = trie;
  return trie;
}

export function getRelatedTermIdsFromGraph(termId: string): string[] {
  const g = getInternalLinkGraph();
  return g?.termRelated?.[termId] || [];
}

export function getTermCrossSiloBridges(termId: string): CrossSiloBridgeItem[] {
  const g = getInternalLinkGraph();
  return g?.termBridges?.[termId] || [];
}

export function getRelatedMethodSlugsFromGraph(methodSlug: string): string[] {
  const g = getInternalLinkGraph();
  return g?.methodRelated?.[methodSlug] || [];
}
