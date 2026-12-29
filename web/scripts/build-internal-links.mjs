#!/usr/bin/env node
/**
 * Build-Time Two-Layer Hybrid Internal Linking Pipeline
 *
 * Generates:
 *   1. web/public/data/internal_link_graph.json
 *      - Balanced directed graph for all 1,802+ Dictionary Terms (K=5, minInDegree=3, 0 orphans)
 *      - Balanced directed graph for all 32+ Research Methods (K=4, minInDegree=2, 0 orphans)
 *      - Bidirectional Cross-Silo Bridges (Terms <-> Research Methods <-> Interactive Labs/Hubs)
 *   2. web/public/data/entity_lexicon.json
 *      - Trilingual (VI / EN / ZH) entity lexicon filtered through 4 Zero False-Positive Guardrails
 *        for O(L) Longest-Match-First Trie contextual auto-linking.
 *
 * Automatically runs during `npm run sync:data` so any future term, method, or hub
 * receives balanced incoming/outgoing links with zero manual maintenance.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildBalancedGraph,
  buildCrossSiloBridges,
  isValidEntitySurface,
  resolveCanonicalPath,
  shouldBeCaseSensitive,
} from "../src/lib/internal-link-engine.ts";
import { RESEARCH_METHODS } from "../src/lib/research-methods-data.ts";
import { METHOD_ZH } from "../src/lib/i18n/zh-overlays/research-methods-zh.ts";
import {
  METHOD_DICTIONARY_LINKS,
  METHOD_LAB_DICTIONARY_LINKS,
  MARKETING_LAB_DICTIONARY_LINKS,
  AI_RESEARCH_DICTIONARY_LINKS,
  EXPERIMENT_LAB_DICTIONARY_LINKS,
  ACADEMY_DICTIONARY_LINKS,
} from "../src/lib/dictionary-links.ts";
import { SITE_HUB_NODES } from "../src/lib/site-hub-registry.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const PUBLIC_DATA_DIR = path.join(WEB_ROOT, "public", "data");

const t0 = Date.now();

const termsPath = path.join(PUBLIC_DATA_DIR, "methodology_terms.json");
if (!fs.existsSync(termsPath)) {
  console.error(`[build-internal-links] Missing ${termsPath}`);
  process.exit(1);
}

const rawTermsJson = JSON.parse(fs.readFileSync(termsPath, "utf8"));
const terms = Array.isArray(rawTermsJson?.terms) ? rawTermsJson.terms : [];
const termIdSet = new Set(terms.map((t) => t.id));

// ---------------------------------------------------------------------------
// 1. Build Layer 2 Graph Nodes: Terms, Methods, and Hubs
// ---------------------------------------------------------------------------

const termNodes = terms.map((t) => {
  const curated = Array.isArray(t.related_terms)
    ? t.related_terms.filter((rid) => typeof rid === "string" && rid !== t.id && termIdSet.has(rid))
    : [];

  const facets = [
    ...(Array.isArray(t.domain_tags) ? t.domain_tags : []),
    ...(Array.isArray(t.domain_tags_en) ? t.domain_tags_en : []),
    t.category || "",
  ].filter(Boolean);

  return {
    id: t.id,
    canonicalPath: `/tra-cuu-tu-dien/${t.id}`,
    kind: "term",
    title: t.term || t.id,
    titleVi: t.vietnamese || t.term || t.id,
    titleZh: t.term_zh || t.term || t.id,
    group: t.category || (Array.isArray(t.domain_tags) && t.domain_tags[0]) || "general",
    facets,
    titleText: [t.term, t.vietnamese, t.term_zh].filter(Boolean).join(" "),
    tagText: facets.join(" "),
    summaryText: [
      typeof t.core_definition === "string" ? t.core_definition.slice(0, 320) : "",
      typeof t.core_definition_en === "string" ? t.core_definition_en.slice(0, 320) : "",
    ]
      .filter(Boolean)
      .join(" "),
    bodyText: [
      typeof t.operational_mechanism === "string" ? t.operational_mechanism.slice(0, 260) : "",
      typeof t.operational_mechanism_en === "string" ? t.operational_mechanism_en.slice(0, 260) : "",
    ]
      .filter(Boolean)
      .join(" "),
    quality: (t.is_flagship || t.tier === "flagship" ? 0.6 : 0.3) + (t.apa_reference ? 0.3 : 0),
    curatedTargets: curated,
  };
});

const methodNodes = RESEARCH_METHODS.map((m) => {
  const zh = METHOD_ZH[m.slug];
  const linkedTerms = (METHOD_DICTIONARY_LINKS[m.slug] || [])
    .map((item) => item.labelEn)
    .join(" ");
  return {
    id: m.slug,
    canonicalPath: `/phuong-phap-nghien-cuu/${m.slug}`,
    kind: "method",
    title: m.nameEn,
    titleVi: m.nameVi,
    titleZh: zh?.name || m.nameEn,
    group: m.group,
    facets: [...m.goalTags, ...m.dataTags, m.group, m.aiShiftLevel],
    titleText: `${m.nameEn} ${m.nameVi} ${m.shortName} ${zh?.name || ""}`,
    tagText: `${m.goalTags.join(" ")} ${m.dataTags.join(" ")} ${m.traditionalTools.join(" ")} ${linkedTerms}`,
    summaryText: `${m.summaryEn} ${m.summaryVi} ${m.whenToUseEn}`,
    bodyText: `${m.aiBreakthroughEn} ${m.seminalCitations.join(" ")}`,
    quality: 0.9,
  };
});

const hubNodes = SITE_HUB_NODES.map((h) => ({
  id: h.id,
  canonicalPath: resolveCanonicalPath(h.canonicalPath),
  kind: "hub",
  title: h.labelEn,
  titleVi: h.labelVi,
  titleZh: h.labelZh,
  group: h.group,
  facets: [h.group, ...h.keywords.slice(0, 8)],
  titleText: `${h.labelEn} ${h.labelVi} ${h.labelZh}`,
  tagText: h.keywords.join(" "),
  summaryText: h.keywords.join(" "),
  quality: 0.95,
}));

// ---------------------------------------------------------------------------
// 2. Run Layer 2 Balanced Directed Graphs
// ---------------------------------------------------------------------------

// Terms graph: K=5, minInDegree=3, lambda=2.2 (medium scale: ~1,800 pages)
const termGraph = buildBalancedGraph(termNodes, {
  k: 5,
  minInDegree: 3,
  lambda: 2.2,
  maxCandidates: 48,
});

// Research Methods graph: K=4, minInDegree=2, lambda=1.7 (small scale: ~32 pages)
const methodGraph = buildBalancedGraph(methodNodes, {
  k: 4,
  minInDegree: 2,
  lambda: 1.7,
  maxCandidates: 24,
});

// ---------------------------------------------------------------------------
// 3. Build Bidirectional Cross-Silo Bridges (Terms <-> Methods & Hubs)
// ---------------------------------------------------------------------------

const curatedTargetToTerms = {};

for (const [methodSlug, items] of Object.entries(METHOD_DICTIONARY_LINKS)) {
  curatedTargetToTerms[methodSlug] = items.map((i) => i.slug).filter((s) => termIdSet.has(s));
}

// Map Lab dictionary links to their corresponding Hub IDs
const LAB_TO_HUB = {
  power: "hub-power-calculator",
  dag: "hub-dag-builder",
  csv: "hub-csv-audit",
  "decision-tree": "hub-test-selector",
  "methods-studio": "hub-methods-studio",
};
for (const [labKey, items] of Object.entries(METHOD_LAB_DICTIONARY_LINKS)) {
  const hubId = LAB_TO_HUB[labKey];
  if (hubId) {
    curatedTargetToTerms[hubId] = items.map((i) => i.slug).filter((s) => termIdSet.has(s));
  }
}

curatedTargetToTerms["hub-research-lab"] = [
  ...new Set(
    Object.values(MARKETING_LAB_DICTIONARY_LINKS)
      .flat()
      .map((i) => i.slug)
      .filter((s) => termIdSet.has(s))
  ),
];

curatedTargetToTerms["hub-ai-research"] = [
  ...new Set(
    Object.values(AI_RESEARCH_DICTIONARY_LINKS)
      .flat()
      .map((i) => i.slug)
      .filter((s) => termIdSet.has(s))
  ),
];

curatedTargetToTerms["hub-experiment-studio"] = [
  ...new Set(
    Object.values(EXPERIMENT_LAB_DICTIONARY_LINKS)
      .flat()
      .map((i) => i.slug)
      .filter((s) => termIdSet.has(s))
  ),
];

curatedTargetToTerms["hub-research-academy"] = [
  ...new Set(
    Object.values(ACADEMY_DICTIONARY_LINKS)
      .flat()
      .map((i) => i.slug)
      .filter((s) => termIdSet.has(s))
  ),
];

const bridgeTargets = [...methodNodes, ...hubNodes];
const termBridges = buildCrossSiloBridges(termNodes, bridgeTargets, curatedTargetToTerms, 2);

// Reverse: Method -> top related Term IDs (curated first, then TF-IDF top-ups)
const methodTerms = {};
const methodToTermsFromBridges = new Map();
for (const [termId, bridges] of Object.entries(termBridges)) {
  for (const b of bridges) {
    if (b.kind !== "method") continue;
    if (!methodToTermsFromBridges.has(b.id)) methodToTermsFromBridges.set(b.id, []);
    methodToTermsFromBridges.get(b.id).push({ termId, score: b.score });
  }
}
for (const m of RESEARCH_METHODS) {
  const curated = (METHOD_DICTIONARY_LINKS[m.slug] || [])
    .map((i) => i.slug)
    .filter((s) => termIdSet.has(s));
  const curatedSet = new Set(curated);
  const auto = (methodToTermsFromBridges.get(m.slug) || [])
    .sort((a, b) => b.score - a.score)
    .map((x) => x.termId)
    .filter((id) => !curatedSet.has(id));
  methodTerms[m.slug] = [...curated, ...auto].slice(0, 12);
}

// Serialize compact InternalLinkGraphData
const termRelated = {};
for (const [id, refs] of Object.entries(termGraph.adjacency)) {
  termRelated[id] = refs.map((r) => r.id);
}

const methodRelated = {};
for (const [id, refs] of Object.entries(methodGraph.adjacency)) {
  methodRelated[id] = refs.map((r) => r.id);
}

const bridgeEdges = Object.values(termBridges).reduce((acc, arr) => acc + arr.length, 0);

const graphOutput = {
  version: "1.0",
  generatedAt: new Date().toISOString(),
  stats: {
    termNodes: termGraph.stats.nodeCount,
    methodNodes: methodGraph.stats.nodeCount,
    hubNodes: hubNodes.length,
    termEdges: termGraph.stats.totalEdges,
    methodEdges: methodGraph.stats.totalEdges,
    termMinInDegree: termGraph.stats.minInDegree,
    termMedianInDegree: termGraph.stats.medianInDegree,
    termMaxInDegree: termGraph.stats.maxInDegree,
    termOrphanCount: termGraph.stats.orphanCount,
    methodMinInDegree: methodGraph.stats.minInDegree,
    methodOrphanCount: methodGraph.stats.orphanCount,
    bridgeEdges,
  },
  termRelated,
  termBridges,
  methodRelated,
  methodTerms,
};

// ---------------------------------------------------------------------------
// 4. Build Layer 1 Trilingual Entity Lexicon (VI / EN / ZH)
// ---------------------------------------------------------------------------

function extractShortTitle(raw) {
  if (!raw || typeof raw !== "string") return "";
  // Strip parenthetical explanations e.g. "Partial Least Squares (PLS-SEM)" -> base & acronym
  return raw.split(":")[0].trim();
}

function extractParentheticalAcronym(raw) {
  if (!raw || typeof raw !== "string") return "";
  const m = raw.match(/\(([A-Z][A-Za-z0-9-]{2,11})\)/);
  return m ? m[1] : "";
}

const lexiconByLocale = {
  vi: new Map(),
  en: new Map(),
  zh: new Map(),
};

function registerSurface(locale, surface, canonicalPath, targetId, kind, priority) {
  const clean = (surface || "").trim();
  if (!clean) return;
  if (!isValidEntitySurface(clean, locale)) return;

  const key = clean.toLowerCase();
  const map = lexiconByLocale[locale];
  const existing = map.get(key);
  if (!existing || priority > existing.priority) {
    map.set(key, {
      term: clean,
      canonicalPath: resolveCanonicalPath(canonicalPath),
      targetId,
      kind,
      priority,
      caseSensitive: shouldBeCaseSensitive(clean),
    });
  }
}

// 4.1 Strategic Hub phrases (highest priority: 100)
for (const hub of SITE_HUB_NODES) {
  if (hub.strategicPhrases?.vi) {
    for (const p of hub.strategicPhrases.vi) {
      registerSurface("vi", p, hub.canonicalPath, hub.id, "hub", 100);
    }
  }
  if (hub.strategicPhrases?.en) {
    for (const p of hub.strategicPhrases.en) {
      registerSurface("en", p, hub.canonicalPath, hub.id, "hub", 100);
    }
  }
  if (hub.strategicPhrases?.zh) {
    for (const p of hub.strategicPhrases.zh) {
      registerSurface("zh", p, hub.canonicalPath, hub.id, "hub", 100);
    }
  }
}

// 4.2 Research Method Pillar Pages (priority: 85)
for (const m of RESEARCH_METHODS) {
  const pathUrl = `/phuong-phap-nghien-cuu/${m.slug}`;
  const zh = METHOD_ZH[m.slug];

  if (m.nameVi.length >= 6) {
    registerSurface("vi", extractShortTitle(m.nameVi), pathUrl, m.slug, "method", 85);
  }
  if (m.nameEn.length >= 6) {
    registerSurface("vi", extractShortTitle(m.nameEn), pathUrl, m.slug, "method", 82);
    registerSurface("en", extractShortTitle(m.nameEn), pathUrl, m.slug, "method", 85);
  }
  if (zh?.name) {
    registerSurface("zh", extractShortTitle(zh.name), pathUrl, m.slug, "method", 85);
  }
}

// 4.3 All 1,802+ Dictionary Terms (priority: 70 for flagship full term, 60 for variants/acronyms)
for (const t of terms) {
  const pathUrl = `/tra-cuu-tu-dien/${t.id}`;
  const basePriority = t.is_flagship || t.tier === "flagship" ? 70 : 55;
  const fullEn = extractShortTitle(t.term);
  const strippedEn = fullEn.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const acronym = extractParentheticalAcronym(t.term);
  const fullVi = extractShortTitle(t.vietnamese);
  const strippedVi = fullVi.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const fullZh = extractShortTitle(t.term_zh);
  const strippedZh = fullZh.replace(/\s*[（(][^）)]*[）)]\s*/g, "").trim();

  // VI lexicon: accepts both Vietnamese term and English specialist term
  registerSurface("vi", fullEn, pathUrl, t.id, "term", basePriority);
  if (strippedEn && strippedEn !== fullEn) {
    registerSurface("vi", strippedEn, pathUrl, t.id, "term", basePriority - 2);
  }
  if (acronym) {
    registerSurface("vi", acronym, pathUrl, t.id, "term", basePriority - 5);
  }
  if (fullVi) {
    registerSurface("vi", fullVi, pathUrl, t.id, "term", basePriority);
  }
  if (strippedVi && strippedVi !== fullVi) {
    registerSurface("vi", strippedVi, pathUrl, t.id, "term", basePriority - 2);
  }

  // EN lexicon: 100% pure English only
  registerSurface("en", fullEn, pathUrl, t.id, "term", basePriority);
  if (strippedEn && strippedEn !== fullEn) {
    registerSurface("en", strippedEn, pathUrl, t.id, "term", basePriority - 2);
  }
  if (acronym) {
    registerSurface("en", acronym, pathUrl, t.id, "term", basePriority - 5);
  }

  // ZH lexicon: Chinese term + international academic English terms/acronyms (0 Vietnamese)
  if (fullZh) {
    registerSurface("zh", fullZh, pathUrl, t.id, "term", basePriority + 2);
  }
  if (strippedZh && strippedZh !== fullZh) {
    registerSurface("zh", strippedZh, pathUrl, t.id, "term", basePriority);
  }
  registerSurface("zh", fullEn, pathUrl, t.id, "term", basePriority - 4);
  if (acronym) {
    registerSurface("zh", acronym, pathUrl, t.id, "term", basePriority - 6);
  }
}

const viEntries = [...lexiconByLocale.vi.values()];
const enEntries = [...lexiconByLocale.en.values()];
const zhEntries = [...lexiconByLocale.zh.values()];

const lexiconOutput = {
  version: "1.0",
  generatedAt: new Date().toISOString(),
  counts: {
    vi: viEntries.length,
    en: enEntries.length,
    zh: zhEntries.length,
  },
  vi: viEntries,
  en: enEntries,
  zh: zhEntries,
};

// ---------------------------------------------------------------------------
// 5. Write Outputs
// ---------------------------------------------------------------------------

fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });

const graphPath = path.join(PUBLIC_DATA_DIR, "internal_link_graph.json");
const lexPath = path.join(PUBLIC_DATA_DIR, "entity_lexicon.json");

const graphStr = JSON.stringify(graphOutput);
const lexStr = JSON.stringify(lexiconOutput);

fs.writeFileSync(graphPath, graphStr, "utf8");
fs.writeFileSync(lexPath, lexStr, "utf8");

const elapsed = Date.now() - t0;
console.log(
  `✅ Built Two-Layer Internal Linking Engine in ${elapsed} ms:\n` +
    `   • Terms Graph:   ${graphOutput.stats.termNodes} nodes, ${graphOutput.stats.termEdges} edges | in-degree min=${graphOutput.stats.termMinInDegree}, median=${graphOutput.stats.termMedianInDegree}, max=${graphOutput.stats.termMaxInDegree}, orphans=${graphOutput.stats.termOrphanCount}\n` +
    `   • Methods Graph: ${graphOutput.stats.methodNodes} nodes, ${graphOutput.stats.methodEdges} edges | in-degree min=${graphOutput.stats.methodMinInDegree}, orphans=${graphOutput.stats.methodOrphanCount}\n` +
    `   • Cross-Silo:    ${graphOutput.stats.bridgeEdges} term → method/hub bridges\n` +
    `   • Entity Lexicon: VI=${lexiconOutput.counts.vi}, EN=${lexiconOutput.counts.en}, ZH=${lexiconOutput.counts.zh}\n` +
    `   • Output sizes:  internal_link_graph.json (${(Buffer.byteLength(graphStr) / 1024).toFixed(1)} KB), entity_lexicon.json (${(Buffer.byteLength(lexStr) / 1024).toFixed(1)} KB)`
);
