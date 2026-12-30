#!/usr/bin/env node
/**
 * Layer 3 — Automated Internal Link Graph Audit & CI Gate
 *
 * Verifies against canonical site routes (terms, methods, hubs):
 *   1. Broken / 404 internal links === 0
 *   2. Redirect / Alias targets (301) === 0
 *   3. Self-links === 0
 *   4. Orphan pages (in-degree === 0) === 0 (terms min >= 3, methods min >= 2)
 *   5. Trilingual Language Purity (VI / EN / ZH) === 0 violations
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  CJK_RE,
  SLUG_ALIASES,
  VN_DIACRITIC_RE,
  isSurfacePureForLocale,
} from "../src/lib/internal-link-engine.ts";
import { RESEARCH_METHODS } from "../src/lib/research-methods-data.ts";
import { SITE_HUB_NODES } from "../src/lib/site-hub-registry.ts";
import { LMS_COURSE_JOIN_CODES } from "../src/lib/lms/courseCatalog.ts";
import { ACADEMY_BOOKS } from "../src/lib/academy/academy-books-data.ts";
import { AI_RESEARCH_ARTICLES } from "../src/lib/academy/ai-articles-data.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const PUBLIC_DATA_DIR = path.join(WEB_ROOT, "public", "data");

const termsPath = path.join(PUBLIC_DATA_DIR, "methodology_terms.json");
const graphPath = path.join(PUBLIC_DATA_DIR, "internal_link_graph.json");
const lexPath = path.join(PUBLIC_DATA_DIR, "entity_lexicon.json");

for (const p of [termsPath, graphPath, lexPath]) {
  if (!fs.existsSync(p)) {
    console.error(`[audit-internal-links] Missing required file: ${p}`);
    console.error("Run `npm run sync:data` first.");
    process.exit(1);
  }
}

const terms = JSON.parse(fs.readFileSync(termsPath, "utf8")).terms || [];
const graph = JSON.parse(fs.readFileSync(graphPath, "utf8"));
const lexicon = JSON.parse(fs.readFileSync(lexPath, "utf8"));

const validTermIds = new Set(terms.map((t) => t.id));
const validMethodSlugs = new Set(RESEARCH_METHODS.map((m) => m.slug));
const validCanonicalPaths = new Set([
  "/",
  "/tra-cuu-tu-dien",
  "/phuong-phap-nghien-cuu",
  "/phuong-phap-nghien-cuu/so-sanh",
  "/hoc-vien",
  "/hoc-vien/lo-trinh",
  "/hoc-vien/khoa-hoc",
  ...LMS_COURSE_JOIN_CODES.map((code) => `/hoc-vien/khoa-hoc/${code}`),
  "/hoc-vien/sach",
  ...ACADEMY_BOOKS.map((b) => `/hoc-vien/sach/${b.id}`),
  "/hoc-vien/luyen-tap",
  "/hoc-vien/bai-viet",
  ...AI_RESEARCH_ARTICLES.map((a) => `/hoc-vien/bai-viet/${a.slug}`),
  "/hoc-vien/giai-phau-q1",
  "/hoc-vien/mau-bieu",
  "/founder",
  "/hall-of-fame",
  ...SITE_HUB_NODES.map((h) => h.canonicalPath),
  ...RESEARCH_METHODS.map((m) => `/phuong-phap-nghien-cuu/${m.slug}`),
  ...terms.map((t) => `/tra-cuu-tu-dien/${t.id}`),
]);
const aliasPaths = new Set(Object.keys(SLUG_ALIASES));

const errors = [];

// 1. Audit Terms Graph
const termInDegree = new Map();
for (const id of validTermIds) termInDegree.set(id, 0);

let brokenTermLinks = 0;
let selfTermLinks = 0;

for (const [srcId, targets] of Object.entries(graph.termRelated || {})) {
  if (!validTermIds.has(srcId)) {
    brokenTermLinks++;
    errors.push(`Unknown source term in graph: ${srcId}`);
    continue;
  }
  const seen = new Set();
  for (const tid of targets) {
    if (tid === srcId) {
      selfTermLinks++;
      errors.push(`Self-link in termRelated: ${srcId}`);
    }
    if (!validTermIds.has(tid)) {
      brokenTermLinks++;
      errors.push(`Broken target term: ${srcId} -> ${tid}`);
    } else {
      termInDegree.set(tid, (termInDegree.get(tid) || 0) + 1);
    }
    if (seen.has(tid)) {
      errors.push(`Duplicate target in termRelated: ${srcId} -> ${tid}`);
    }
    seen.add(tid);
  }
}

const termDegrees = [...termInDegree.values()].sort((a, b) => a - b);
const termOrphans = termDegrees.filter((d) => d === 0).length;
const termMinIn = termDegrees[0] ?? 0;
const termMaxIn = termDegrees[termDegrees.length - 1] ?? 0;
const termMedianIn = termDegrees[Math.floor(termDegrees.length / 2)] ?? 0;

if (termOrphans > 0) errors.push(`Term orphan pages found: ${termOrphans}`);
if (termMinIn < 3) errors.push(`Term minInDegree (${termMinIn}) < 3`);

// 2. Audit Methods Graph
const methodInDegree = new Map();
for (const slug of validMethodSlugs) methodInDegree.set(slug, 0);

let brokenMethodLinks = 0;
let selfMethodLinks = 0;

for (const [srcSlug, targets] of Object.entries(graph.methodRelated || {})) {
  if (!validMethodSlugs.has(srcSlug)) {
    brokenMethodLinks++;
    errors.push(`Unknown source method: ${srcSlug}`);
    continue;
  }
  for (const tSlug of targets) {
    if (tSlug === srcSlug) {
      selfMethodLinks++;
      errors.push(`Self-link in methodRelated: ${srcSlug}`);
    }
    if (!validMethodSlugs.has(tSlug)) {
      brokenMethodLinks++;
      errors.push(`Broken target method: ${srcSlug} -> ${tSlug}`);
    } else {
      methodInDegree.set(tSlug, (methodInDegree.get(tSlug) || 0) + 1);
    }
  }
}

const methodDegrees = [...methodInDegree.values()].sort((a, b) => a - b);
const methodOrphans = methodDegrees.filter((d) => d === 0).length;
const methodMinIn = methodDegrees[0] ?? 0;
if (methodOrphans > 0) errors.push(`Method orphan pages found: ${methodOrphans}`);
if (methodMinIn < 2) errors.push(`Method minInDegree (${methodMinIn}) < 2`);

// 3. Audit Cross-Silo Bridges (404, 301 aliases, and trilingual purity)
let brokenBridgeLinks = 0;
let aliasTargets = 0;
let purityViolations = 0;

for (const [termId, bridges] of Object.entries(graph.termBridges || {})) {
  if (!validTermIds.has(termId)) {
    brokenBridgeLinks++;
    errors.push(`Bridge source term missing: ${termId}`);
  }
  for (const b of bridges) {
    if (aliasPaths.has(b.canonicalPath)) {
      aliasTargets++;
      errors.push(`Bridge targets 301 alias path: ${b.canonicalPath}`);
    }
    if (!validCanonicalPaths.has(b.canonicalPath)) {
      brokenBridgeLinks++;
      errors.push(`Bridge targets unknown path: ${termId} -> ${b.canonicalPath}`);
    }
    if (CJK_RE.test(b.labelVi || "")) {
      purityViolations++;
      errors.push(`Bridge VI label contains CJK: ${b.id} (${b.labelVi})`);
    }
    if (VN_DIACRITIC_RE.test(b.labelEn || "") || CJK_RE.test(b.labelEn || "")) {
      purityViolations++;
      errors.push(`Bridge EN label impure: ${b.id} (${b.labelEn})`);
    }
    if (VN_DIACRITIC_RE.test(b.labelZh || "")) {
      purityViolations++;
      errors.push(`Bridge ZH label contains Vietnamese: ${b.id} (${b.labelZh})`);
    }
  }
}

// 4. Audit Layer 1 Entity Lexicon (404, 301 aliases, and trilingual purity)
let brokenLexiconLinks = 0;
for (const locale of ["vi", "en", "zh"]) {
  const entries = lexicon[locale] || [];
  for (const e of entries) {
    if (aliasPaths.has(e.canonicalPath)) {
      aliasTargets++;
      errors.push(`Lexicon [${locale}] targets alias: ${e.term} -> ${e.canonicalPath}`);
    }
    if (!validCanonicalPaths.has(e.canonicalPath)) {
      brokenLexiconLinks++;
      errors.push(`Lexicon [${locale}] broken path: ${e.term} -> ${e.canonicalPath}`);
    }
    if (!isSurfacePureForLocale(e.term, locale)) {
      purityViolations++;
      errors.push(`Lexicon [${locale}] impure surface: "${e.term}"`);
    }
  }
}

// Summary Report
console.log("═══════════════════════════════════════════════════════════════");
console.log("  LAYER 3 INTERNAL LINK GRAPH AUDIT REPORT");
console.log("═══════════════════════════════════════════════════════════════");
console.log(`  Broken / 404 Internal Links : ${brokenTermLinks + brokenMethodLinks + brokenBridgeLinks + brokenLexiconLinks}`);
console.log(`  Redirect / 301 Alias Targets: ${aliasTargets}`);
console.log(`  Self-Links                  : ${selfTermLinks + selfMethodLinks}`);
console.log(`  Term Orphans (inDegree=0)   : ${termOrphans} / ${validTermIds.size} (min=${termMinIn}, median=${termMedianIn}, max=${termMaxIn})`);
console.log(`  Method Orphans (inDegree=0) : ${methodOrphans} / ${validMethodSlugs.size} (min=${methodMinIn})`);
console.log(`  Trilingual Purity Errors    : ${purityViolations}`);
console.log("═══════════════════════════════════════════════════════════════");

if (errors.length > 0) {
  console.error(`❌ AUDIT FAILED with ${errors.length} issue(s):`);
  for (const err of errors.slice(0, 20)) {
    console.error(`   - ${err}`);
  }
  process.exit(1);
}

console.log("✅ AUDIT PASSED: 0 broken links, 0 redirects, 0 self-links, 0 orphans, 100% trilingual purity.");
