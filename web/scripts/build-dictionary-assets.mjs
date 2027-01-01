#!/usr/bin/env node
/**
 * Syncs canonical JSON files from repo root `data/` into `web/public/data/` and `extensions/data/`
 * and generates a lightweight `web/public/data/lexicon_index.json` (~1 MB vs 9.5 MB)
 * so the browser never has to download or parse 9.5 MB upfront.
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(WEB_ROOT, "..");
const ROOT_DATA_DIR = path.join(REPO_ROOT, "data");
const PUBLIC_DATA_DIR = path.join(WEB_ROOT, "public", "data");
const EXTENSION_DIR = path.join(REPO_ROOT, "extensions");

fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });

// 1. Sync canonical files from root data/ -> web/public/data/ if root data/ exists
const SYNC_FILES = [
  "methodology_terms.json",
  "acronyms.json",
  "awl_vocabulary.json",
  "variant_mappings.json",
  "metadata.json",
];

// The browser extension can only read files inside its own folder, so it needs its own copy.
const EXTENSION_FILES = [
  "methodology_terms.json",
  "acronyms.json",
  "awl_vocabulary.json",
  "search_index.json",
];

function syncFiles(files, targetDir, { minifyJson = false } = {}) {
  for (const file of files) {
    const src = path.join(ROOT_DATA_DIR, file);
    const dst = path.join(targetDir, file);
    if (!fs.existsSync(src)) continue;
    let outBuf;
    if (minifyJson && file.endsWith(".json")) {
      const parsed = JSON.parse(fs.readFileSync(src, "utf8"));
      outBuf = Buffer.from(JSON.stringify(parsed), "utf8");
    } else {
      outBuf = fs.readFileSync(src);
    }
    if (fs.existsSync(dst) && outBuf.equals(fs.readFileSync(dst))) continue;
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(dst, outBuf);
    console.log(`[sync] Updated ${path.relative(REPO_ROOT, dst)} (${(outBuf.length / 1024).toFixed(1)} KB)`);
  }
}

if (fs.existsSync(ROOT_DATA_DIR)) {
  syncFiles(SYNC_FILES, PUBLIC_DATA_DIR, { minifyJson: true });
  if (fs.existsSync(EXTENSION_DIR)) syncFiles(EXTENSION_FILES, path.join(EXTENSION_DIR, "data"), { minifyJson: true });
}

// 2. Build lightweight lexicon_index.json from methodology_terms.json
const termsPath = path.join(PUBLIC_DATA_DIR, "methodology_terms.json");
if (!fs.existsSync(termsPath)) {
  console.error(`[build-dictionary-assets] Missing ${termsPath}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(termsPath, "utf8"));
const terms = Array.isArray(raw?.terms) ? raw.terms : [];

const truncate = (val, maxLen = 220) => {
  if (typeof val !== "string") return "";
  const clean = val.replace(/\s+/g, " ").trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen).trim()}...` : clean;
};

const liteTerms = terms.map((t) => ({
  id: t.id,
  term: t.term,
  vietnamese: t.vietnamese || "",
  vietnamese_variants: Array.isArray(t.vietnamese_variants) ? t.vietnamese_variants : [],
  domain_tags: Array.isArray(t.domain_tags) ? t.domain_tags.slice(0, 3) : [],
  ...(Array.isArray(t.domain_tags_en) ? { domain_tags_en: t.domain_tags_en.slice(0, 3) } : {}),
  ...(t.term_zh ? { term_zh: t.term_zh } : {}),
  ...(Array.isArray(t.domain_tags_zh) ? { domain_tags_zh: t.domain_tags_zh.slice(0, 3) } : {}),
  category: t.category || "",
  core_definition: truncate(t.core_definition, 140),
  ...(t.core_definition_en ? { core_definition_en: truncate(t.core_definition_en, 140) } : {}),
  ...(t.core_definition_zh ? { core_definition_zh: truncate(t.core_definition_zh, 120) } : {}),
  seminal_citation: t.seminal_citation ? truncate(t.seminal_citation, 90) : "",
  tier: t.tier || (t.apa_reference ? "flagship" : "textbook"),
  is_flagship: typeof t.is_flagship === "boolean" ? t.is_flagship : Boolean(t.apa_reference),
  _lite: true,
}));

const outPath = path.join(PUBLIC_DATA_DIR, "lexicon_index.json");
const outJson = JSON.stringify({
  version: raw?.version || "1.0",
  count: liteTerms.length,
  terms: liteTerms,
});
fs.writeFileSync(outPath, outJson, "utf8");

const origKB = (fs.statSync(termsPath).size / 1024).toFixed(1);
const liteKB = (Buffer.byteLength(outJson, "utf8") / 1024).toFixed(1);
console.log(
  `✅ Generated web/public/data/lexicon_index.json (${liteTerms.length} terms: ${origKB} KB -> ${liteKB} KB, ${(100 - (liteKB / origKB) * 100).toFixed(1)}% smaller)`
);

// 3. Record when each term's content last changed (used by src/app/sitemap.ts)
const lastmodPath = path.join(WEB_ROOT, "src", "data", "term-lastmod.json");
const previous = fs.existsSync(lastmodPath) ? JSON.parse(fs.readFileSync(lastmodPath, "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);
const lastmod = {};
for (const t of [...terms].sort((a, b) => (a.id < b.id ? -1 : 1))) {
  const hash = crypto.createHash("sha256").update(JSON.stringify(t)).digest("hex").slice(0, 10);
  lastmod[t.id] = previous[t.id]?.[0] === hash ? previous[t.id] : [hash, today];
}
// One term per line keeps diffs readable and merges easy.
const lastmodJson = `{\n${Object.entries(lastmod)
  .map(([id, entry]) => `${JSON.stringify(id)}:${JSON.stringify(entry)}`)
  .join(",\n")}\n}\n`;
fs.writeFileSync(lastmodPath, lastmodJson, "utf8");
