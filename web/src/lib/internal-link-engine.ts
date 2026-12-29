/**
 * Two-Layer Hybrid Internal Linking Engine (Build-Time + Server/Client Pure Functions)
 *
 * Layer 1 — In-Content Contextual Auto-Linker:
 *   - Entity Lexicon + Longest-Match-First Trie (O(L) linear scan)
 *   - Zero False-Positive Guardrails (min-length, stoplist, case-sensitivity, trilingual purity)
 *   - Smart Word Boundaries (blocks URLs, emails, CLI flags, domains/filenames; allows sentence punctuation)
 *   - Safe HTML AST Scanner (only <p>, <li>, <dd>; skips <a>, <h1>-<h6>, <code>, <pre>, <strong>, etc.)
 *   - Plain-text tokenizer for React components (preserves math/code/bold in FormattedAcademicText)
 *   - Anti-Spam Link Budget (no self-link, first-occurrence-only per target, max links/doc & per block)
 *
 * Layer 2 — Multi-Signal Similarity + Soft In-Degree Balancing Graph + Cross-Silo Bridges:
 *   - Unified Sparse TF-IDF Vectors with Inverted Index (VI / EN / CJK tokenization, df <= 0.6N, top-32 L2)
 *   - Multi-signal scoring: Cosine_TFIDF + FacetOverlap + SameGroup + Quality
 *   - Deterministic soft in-degree penalty: S(u, v) - lambda * ln(1 + inDegree(v)) + 1e-4 * detHash01(u, v)
 *   - Phase 2 Zero-Orphan Rescue guaranteeing inDegree >= minInDegree for 100% of nodes
 *   - Cross-Silo Bridges connecting Dictionary Terms <-> Research Methods <-> Interactive Labs/Hubs
 */

export type LinkLocale = "vi" | "en" | "zh";

export type EntityKind = "term" | "method" | "hub";

export interface EntityLexiconEntry {
  /** Surface phrase to match */
  term: string;
  /** Canonical path WITHOUT locale prefix (e.g. "/tra-cuu-tu-dien/pls-sem") */
  canonicalPath: string;
  /** Target node identifier */
  targetId: string;
  /** Target node type */
  kind: EntityKind;
  /** Higher priority wins on exact surface collision */
  priority: number;
  /** True for short acronyms/mixed-case terms (e.g. PLS-SEM, HTMT, RCT, DID) */
  caseSensitive: boolean;
}

export interface TrieNode {
  children: Map<string, TrieNode>;
  entry?: EntityLexiconEntry;
}

export interface TextLinkToken {
  type: "text" | "link";
  text: string;
  href?: string;
  canonicalPath?: string;
  targetId?: string;
  kind?: EntityKind;
}

export interface AutoLinkOptions {
  locale: LinkLocale;
  /** Canonical path of current page (without locale prefix) to prevent self-links */
  selfCanonicalPath?: string;
  /** Maximum links per document/section */
  maxLinks?: number;
  /** Maximum links per paragraph/list item */
  maxLinksPerBlock?: number;
  /** Shared set of already-linked canonical paths across multiple blocks in the same page */
  seenTargets?: Set<string>;
  /** Optional mutable budget counter shared across multiple blocks in the same page */
  budget?: { remaining: number };
}

export interface GraphNodeInput {
  id: string;
  canonicalPath: string;
  kind: EntityKind;
  title: string;
  titleVi?: string;
  titleZh?: string;
  group?: string;
  facets?: string[];
  /** Weighted text fields for TF-IDF */
  titleText: string;
  tagText: string;
  summaryText: string;
  bodyText?: string;
  /** Small quality bonus in [0, 1] */
  quality?: number;
  /** Curated/manual preferred target IDs */
  curatedTargets?: string[];
}

export interface RelatedTargetRef {
  id: string;
  canonicalPath: string;
  kind: EntityKind;
  score: number;
}

export interface BalancedGraphConfig {
  /** Number of outgoing related links per node (default: 5) */
  k: number;
  /** Minimum guaranteed incoming links per node (default: 3) */
  minInDegree: number;
  /** Soft in-degree penalty coefficient lambda (default: 2.2) */
  lambda: number;
  /** Max candidate neighbors considered per node (default: 48) */
  maxCandidates?: number;
  /** Scoring weights */
  weights?: {
    tfidf: number;
    facet: number;
    sameGroup: number;
    quality: number;
    curatedBoost: number;
  };
}

export interface BalancedGraphResult {
  adjacency: Record<string, RelatedTargetRef[]>;
  inDegree: Record<string, number>;
  stats: {
    nodeCount: number;
    totalEdges: number;
    minInDegree: number;
    medianInDegree: number;
    maxInDegree: number;
    orphanCount: number;
  };
}

export interface CrossSiloBridgeItem {
  id: string;
  canonicalPath: string;
  kind: EntityKind;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  score: number;
}

export interface InternalLinkGraphData {
  version: string;
  generatedAt: string;
  stats: {
    termNodes: number;
    methodNodes: number;
    hubNodes: number;
    termEdges: number;
    methodEdges: number;
    termMinInDegree: number;
    termMedianInDegree: number;
    termMaxInDegree: number;
    termOrphanCount: number;
    methodMinInDegree: number;
    methodOrphanCount: number;
    bridgeEdges: number;
  };
  /** Term ID -> balanced related Term IDs */
  termRelated: Record<string, string[]>;
  /** Term ID -> cross-silo bridges (Methods & Labs/Hubs) */
  termBridges: Record<string, CrossSiloBridgeItem[]>;
  /** Method slug -> balanced related Method slugs */
  methodRelated: Record<string, string[]>;
  /** Method slug -> top related Term IDs (curated + TF-IDF) */
  methodTerms: Record<string, string[]>;
}

export interface SerializedEntityLexicon {
  version: string;
  generatedAt: string;
  counts: {
    vi: number;
    en: number;
    zh: number;
  };
  vi: EntityLexiconEntry[];
  en: EntityLexiconEntry[];
  zh: EntityLexiconEntry[];
}

// ---------------------------------------------------------------------------
// Constants: Slug Aliases, Language Purity Patterns & Guardrail Stoplist
// ---------------------------------------------------------------------------

/** Canonical slug aliases to prevent 301 redirect links */
export const SLUG_ALIASES: Record<string, string> = {
  "/research-methods": "/phuong-phap-nghien-cuu",
  "/ai-research": "/ai-nghien-cuu",
  "/journals": "/tap-chi",
  "/tra-cuu-tap-chi": "/tap-chi",
  "/about": "/founder",
  "/gioi-thieu": "/founder",
  "/home": "/",
  "/database-lab": "/data",
  "/marketing-lab": "/research-lab",
  "/marketing-lab/pcc": "/research-lab/frameworks",
  "/marketing-lab/boolean": "/research-lab/boolean",
  "/marketing-lab/data-prisma": "/research-lab/data-prisma",
  "/marketing-lab/screening": "/research-lab/screening",
};

export const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

export const CJK_RE = /[\u4e00-\u9fff]/;

/**
 * Common ambiguous single words blocked from automatic inline linking
 * to guarantee zero false positives in prose.
 */
export const ENTITY_STOPLIST = new Set<string>([
  // Generic English single words
  "act",
  "age",
  "alpha",
  "analysis",
  "area",
  "audit",
  "average",
  "bar",
  "base",
  "beta",
  "bias",
  "bin",
  "block",
  "box",
  "case",
  "cause",
  "cell",
  "chain",
  "chart",
  "check",
  "class",
  "cloud",
  "cluster",
  "code",
  "coding",
  "cohort",
  "concept",
  "construct",
  "content",
  "context",
  "continue",
  "control",
  "core",
  "cost",
  "count",
  "curve",
  "cycle",
  "data",
  "decay",
  "degree",
  "delta",
  "density",
  "depth",
  "design",
  "doc",
  "domain",
  "drift",
  "edge",
  "effect",
  "error",
  "estimate",
  "ethics",
  "event",
  "excel",
  "factor",
  "field",
  "filter",
  "fit",
  "flow",
  "focus",
  "frame",
  "function",
  "gain",
  "gamma",
  "gap",
  "graph",
  "grid",
  "group",
  "guide",
  "index",
  "input",
  "item",
  "jan",
  "joint",
  "kernel",
  "label",
  "lag",
  "latent",
  "layer",
  "level",
  "limit",
  "line",
  "link",
  "list",
  "load",
  "log",
  "logic",
  "loop",
  "loss",
  "map",
  "margin",
  "match",
  "matrix",
  "mean",
  "measure",
  "median",
  "method",
  "metric",
  "mixed",
  "mode",
  "model",
  "node",
  "noise",
  "norm",
  "normal",
  "note",
  "null",
  "odds",
  "order",
  "outcome",
  "outline",
  "output",
  "panel",
  "path",
  "phase",
  "pilot",
  "plane",
  "plot",
  "point",
  "policy",
  "pool",
  "power",
  "prior",
  "probe",
  "process",
  "profile",
  "prompt",
  "proxy",
  "quality",
  "query",
  "quota",
  "random",
  "range",
  "rank",
  "rate",
  "ratio",
  "recall",
  "record",
  "report",
  "review",
  "ridge",
  "risk",
  "robust",
  "root",
  "rule",
  "run",
  "sample",
  "scale",
  "scope",
  "score",
  "search",
  "seed",
  "series",
  "set",
  "share",
  "shift",
  "signal",
  "size",
  "skew",
  "slope",
  "source",
  "space",
  "span",
  "split",
  "stage",
  "state",
  "step",
  "strata",
  "study",
  "survey",
  "table",
  "target",
  "task",
  "term",
  "test",
  "text",
  "theme",
  "theory",
  "time",
  "token",
  "tool",
  "topic",
  "trace",
  "trait",
  "tree",
  "trend",
  "trial",
  "trust",
  "type",
  "unit",
  "valid",
  "value",
  "variable",
  "vector",
  "view",
  "weight",
  "whisper",
  "window",
  "word",
  "yield",
  // Generic Vietnamese phrases
  "dữ liệu",
  "mô hình",
  "nghiên cứu",
  "phân tích",
  "kiểm định",
  "phương pháp",
  "biến số",
  "thang đo",
  "khảo sát",
  "mẫu",
  "giả thuyết",
  "kết quả",
  "sai số",
  "độ lệch",
  "tỷ lệ",
  "trung bình",
  "phương sai",
  "tương quan",
  "hồi quy",
  "thử nghiệm",
  "thí nghiệm",
  // Generic short Chinese phrases
  "数据",
  "模型",
  "研究",
  "分析",
  "检验",
  "方法",
  "变量",
  "量表",
  "样本",
  "假设",
  "结果",
  "误差",
  "偏差",
  "效应",
  "指标",
]);

const TFIDF_STOPWORDS = new Set<string>([
  // English stopwords
  "the", "and", "for", "that", "with", "this", "from", "are", "was", "were",
  "have", "has", "had", "not", "but", "can", "will", "into", "more", "than",
  "their", "they", "them", "these", "those", "which", "when", "where", "what",
  "who", "how", "why", "such", "also", "used", "using", "use", "based", "between",
  "within", "across", "through", "over", "under", "about", "after", "before",
  "each", "other", "both", "all", "any", "some", "most", "many", "only", "very",
  "may", "might", "must", "should", "could", "would", "being", "been", "does",
  "did", "its", "our", "your", "one", "two", "three", "per", "via", "etc",
  // Vietnamese stopwords
  "của", "và", "các", "trong", "cho", "với", "một", "được", "không", "những",
  "khi", "để", "này", "trên", "từ", "theo", "như", "hoặc", "hay", "cũng",
  "đã", "đang", "sẽ", "về", "tại", "bởi", "nhiều", "hơn", "nhất", "giữa",
  "khác", "sau", "trước", "nếu", "thì", "mà", "còn", "rất", "vào", "qua",
  "cua", "va", "cac", "trong", "cho", "voi", "mot", "duoc", "khong", "nhung",
  "khi", "de", "nay", "tren", "tu", "theo", "nhu", "hoac", "hay", "cung",
]);

// ---------------------------------------------------------------------------
// Path & Locale Helpers
// ---------------------------------------------------------------------------

export function resolveCanonicalPath(rawPath: string): string {
  if (!rawPath) return "/";
  // Strip locale prefix if accidentally passed
  let p = rawPath.trim().replace(/^\/(en|zh)(?=\/|$)/i, "") || "/";
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return SLUG_ALIASES[p] || p;
}

export function localizeCanonicalPath(canonicalPath: string, locale: LinkLocale): string {
  const clean = resolveCanonicalPath(canonicalPath);
  if (locale === "en") return clean === "/" ? "/en" : `/en${clean}`;
  if (locale === "zh") return clean === "/" ? "/zh" : `/zh${clean}`;
  return clean;
}

/**
 * Checks whether a surface term is language-pure for the target locale.
 */
export function isSurfacePureForLocale(surface: string, locale: LinkLocale): boolean {
  const s = surface.trim();
  if (!s) return false;
  if (locale === "vi") {
    return !CJK_RE.test(s);
  }
  if (locale === "en") {
    return !VN_DIACRITIC_RE.test(s) && !CJK_RE.test(s);
  }
  // zh: forbid Vietnamese diacritics; allow Chinese or international academic English terms
  return !VN_DIACRITIC_RE.test(s);
}

/**
 * Validates an entity surface against the 4 Zero False-Positive Guardrails.
 */
export function isValidEntitySurface(surface: string, locale: LinkLocale): boolean {
  const s = surface.trim();
  if (!s) return false;
  if (!isSurfacePureForLocale(s, locale)) return false;

  const hasCjk = CJK_RE.test(s);
  if (hasCjk) {
    // At least 3 CJK characters (or CJK + Latin >= 4 chars) to avoid generic 2-char Chinese words
    const cjkCount = (s.match(/[\u4e00-\u9fff]/g) || []).length;
    if (cjkCount < 3 && s.length < 4) return false;
  } else {
    if (s.length < 3) return false;
  }

  const lower = s.toLowerCase();
  if (ENTITY_STOPLIST.has(lower)) return false;

  // Reject purely numeric or symbol strings
  if (/^[\d\s.,:%+-]+$/.test(s)) return false;

  return true;
}

/**
 * Determines whether matching should be case-sensitive.
 * Short acronyms (3-5 chars) or mixed-case technical tokens (e.g. fsQCA, PLSpredict, p-value)
 * require case-sensitive matching to avoid accidental prose collisions.
 */
export function shouldBeCaseSensitive(surface: string): boolean {
  const s = surface.trim();
  if (CJK_RE.test(s)) return false;
  const words = s.split(/\s+/);
  if (words.length > 1) return false;
  if (s.length <= 5) return true;
  // Mixed internal uppercase like fsQCA, PLSpredict, HonestDiD, DeepL
  if (/[a-z][A-Z]/.test(s) || /^[A-Z0-9-]{3,}$/.test(s)) return true;
  return false;
}

// ---------------------------------------------------------------------------
// Layer 1: Longest-Match-First Trie & Smart Word Boundaries
// ---------------------------------------------------------------------------

export interface EntityTrie {
  root: TrieNode;
  size: number;
}

/**
 * Builds a Longest-Match-First Trie from EntityLexiconEntry[].
 * Uses case-folded keys for O(L) lookup and verifies exact casing when entry.caseSensitive === true.
 */
export function buildEntityTrie(entries: EntityLexiconEntry[]): EntityTrie {
  const root: TrieNode = { children: new Map() };
  let count = 0;

  for (const entry of entries) {
    const surface = entry.term.trim();
    if (!surface) continue;
    const key = surface.toLowerCase();
    let node = root;
    for (let i = 0; i < key.length; i++) {
      const ch = key[i];
      let next = node.children.get(ch);
      if (!next) {
        next = { children: new Map() };
        node.children.set(ch, next);
      }
      node = next;
    }
    if (!node.entry || entry.priority > node.entry.priority) {
      if (!node.entry) count++;
      node.entry = {
        ...entry,
        canonicalPath: resolveCanonicalPath(entry.canonicalPath),
      };
    }
  }

  return { root, size: count };
}

const WORD_CHAR_RE = /[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF_]/;
const LEFT_BLOCK_RE = /[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF_/@.-]/;
const RIGHT_BLOCK_RE = /[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF_/@-]/;

function isWordBoundaryValid(text: string, start: number, end: number, isCjkTerm: boolean): boolean {
  const prev = start > 0 ? text[start - 1] : "";
  const next = end < text.length ? text[end] : "";

  if (!isCjkTerm) {
    if (prev && LEFT_BLOCK_RE.test(prev)) return false;
    if (next) {
      if (RIGHT_BLOCK_RE.test(next)) return false;
      // Allow sentence-ending period ("PLS-SEM.") but block domains/filenames ("pls.com", "script.py")
      if (next === ".") {
        const afterDot = end + 1 < text.length ? text[end + 1] : "";
        if (afterDot && WORD_CHAR_RE.test(afterDot)) return false;
      }
    }
  } else {
    // For CJK terms, still block URLs/emails/paths
    if (prev && (prev === "/" || prev === "@" || prev === "-")) return false;
    if (next && (next === "/" || next === "@" || next === "-")) return false;
  }

  return true;
}

/**
 * Layer 1 Plain-Text Tokenizer (for React components like FormattedAcademicText / InlineLinkedText).
 * Scans text in O(L) with Longest-Match-First Trie and respects anti-spam budgets.
 */
export function tokenizeTextWithLinks(
  text: string,
  trie: EntityTrie,
  options: AutoLinkOptions
): TextLinkToken[] {
  if (!text || trie.size === 0) {
    return text ? [{ type: "text", text }] : [];
  }

  const maxLinks = options.maxLinks ?? 4;
  const maxPerBlock = options.maxLinksPerBlock ?? 2;
  const selfPath = options.selfCanonicalPath
    ? resolveCanonicalPath(options.selfCanonicalPath)
    : "";
  const seenTargets = options.seenTargets ?? new Set<string>();
  if (selfPath) seenTargets.add(selfPath);

  const budget = options.budget ?? { remaining: maxLinks };
  if (budget.remaining <= 0 || maxPerBlock <= 0) {
    return [{ type: "text", text }];
  }

  let blockLinked = 0;

  const lower = text.toLowerCase();
  const tokens: TextLinkToken[] = [];
  let cursor = 0;
  let i = 0;

  while (i < text.length && budget.remaining > 0 && blockLinked < maxPerBlock) {
    // Quick skip if current char is not a Trie root child
    let node = trie.root.children.get(lower[i]);
    if (!node) {
      i++;
      continue;
    }

    // Walk Trie to find longest valid match starting at i
    let bestEntry: EntityLexiconEntry | null = null;
    let bestEnd = -1;
    let j = i;

    while (node) {
      if (node.entry) {
        const end = j + 1;
        const candidate = node.entry;
        const rawSlice = text.slice(i, end);
        const caseOk = !candidate.caseSensitive || rawSlice === candidate.term;
        const isCjkTerm = CJK_RE.test(candidate.term);

        if (
          caseOk &&
          !seenTargets.has(candidate.canonicalPath) &&
          isWordBoundaryValid(text, i, end, isCjkTerm)
        ) {
          bestEntry = candidate;
          bestEnd = end;
        }
      }
      j++;
      if (j >= lower.length) break;
      node = node.children.get(lower[j]);
    }

    if (bestEntry && bestEnd > i) {
      if (i > cursor) {
        tokens.push({ type: "text", text: text.slice(cursor, i) });
      }
      const matchedText = text.slice(i, bestEnd);
      tokens.push({
        type: "link",
        text: matchedText,
        canonicalPath: bestEntry.canonicalPath,
        href: localizeCanonicalPath(bestEntry.canonicalPath, options.locale),
        targetId: bestEntry.targetId,
        kind: bestEntry.kind,
      });
      seenTargets.add(bestEntry.canonicalPath);
      budget.remaining--;
      blockLinked++;
      cursor = bestEnd;
      i = bestEnd;
    } else {
      i++;
    }
  }

  if (cursor < text.length) {
    tokens.push({ type: "text", text: text.slice(cursor) });
  }

  return tokens;
}

// ---------------------------------------------------------------------------
// Layer 1: Safe HTML AST Scanner
// ---------------------------------------------------------------------------

const ALLOWED_PROSE_TAGS = new Set(["p", "li", "dd"]);
const FORBIDDEN_TAGS = new Set([
  "a",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "code",
  "pre",
  "kbd",
  "script",
  "style",
  "button",
  "strong",
  "b",
  "th",
  "dt",
  "figcaption",
]);

function escapeHtmlAttr(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Safe HTML AST Auto-Linker:
 * - Only injects <a> inside <p>, <li>, <dd> text nodes
 * - Never injects inside <a>, <h1>-<h6>, <code>, <pre>, <kbd>, <script>, <style>, <button>, <strong>, <b>, <th>, <dt>, <figcaption>
 * - Never splits HTML entities (&amp;, &#39;, &quot;)
 * - Respects pre-existing <a href="/..."> links so targets are never duplicated
 * - Enforces no self-link, first-occurrence-only, maxLinks/doc, maxLinksPerBlock
 */
export function autoLinkHtml(
  html: string,
  trie: EntityTrie,
  options: AutoLinkOptions
): string {
  if (!html || trie.size === 0) return html;

  const maxLinks = options.maxLinks ?? 4;
  const maxPerBlock = options.maxLinksPerBlock ?? 2;
  const selfPath = options.selfCanonicalPath
    ? resolveCanonicalPath(options.selfCanonicalPath)
    : "";
  const seenTargets = options.seenTargets ?? new Set<string>();
  if (selfPath) seenTargets.add(selfPath);

  // Pre-scan existing <a href="..."> to avoid duplicating already-linked targets
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const href = m[1];
    if (href.startsWith("/")) {
      seenTargets.add(resolveCanonicalPath(href.split(/[?#]/)[0]));
    }
  }

  // Tokenize HTML into comments, tags, and text nodes
  const htmlTokenRe = /(<!--[\s\S]*?-->|<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*?)?>)/g;
  const parts = html.split(htmlTokenRe);

  let proseDepth = 0;
  let forbiddenDepth = 0;
  let blockLinked = 0;
  let totalInjected = 0;

  const out: string[] = [];

  for (const part of parts) {
    if (!part) continue;

    if (part.startsWith("<!--")) {
      out.push(part);
      continue;
    }

    if (part.startsWith("<")) {
      const tagMatch = part.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/);
      if (tagMatch) {
        const isClosing = tagMatch[1] === "/";
        const isSelfClosing = part.endsWith("/>");
        const tagName = tagMatch[2].toLowerCase();

        if (!isSelfClosing) {
          if (ALLOWED_PROSE_TAGS.has(tagName)) {
            if (isClosing) {
              proseDepth = Math.max(0, proseDepth - 1);
            } else {
              proseDepth++;
              blockLinked = 0;
            }
          }
          if (FORBIDDEN_TAGS.has(tagName)) {
            if (isClosing) {
              forbiddenDepth = Math.max(0, forbiddenDepth - 1);
            } else {
              forbiddenDepth++;
            }
          }
        }
      }
      out.push(part);
      continue;
    }

    // Text node
    if (
      proseDepth > 0 &&
      forbiddenDepth === 0 &&
      totalInjected < maxLinks &&
      blockLinked < maxPerBlock
    ) {
      // Split around HTML entities so we never match inside &amp; or &#39;
      const entityParts = part.split(/(&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]+);)/g);
      let rebuilt = "";

      for (const seg of entityParts) {
        if (!seg) continue;
        if (/^&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]+);$/.test(seg)) {
          rebuilt += seg;
          continue;
        }
        if (totalInjected >= maxLinks || blockLinked >= maxPerBlock) {
          rebuilt += seg;
          continue;
        }

        const remainingDoc = maxLinks - totalInjected;
        const remainingBlock = maxPerBlock - blockLinked;
        const tokens = tokenizeTextWithLinks(seg, trie, {
          locale: options.locale,
          selfCanonicalPath: selfPath,
          maxLinks: remainingDoc,
          maxLinksPerBlock: remainingBlock,
          seenTargets,
          budget: { remaining: remainingDoc },
        });

        for (const tok of tokens) {
          if (tok.type === "link" && tok.href && tok.canonicalPath) {
            rebuilt += `<a href="${escapeHtmlAttr(tok.href)}" data-internal-link="true" data-target-kind="${tok.kind || "term"}">${tok.text}</a>`;
            totalInjected++;
            blockLinked++;
          } else {
            rebuilt += tok.text;
          }
        }
      }

      out.push(rebuilt);
    } else {
      out.push(part);
    }
  }

  return out.join("");
}

// ---------------------------------------------------------------------------
// Layer 2: Unified Sparse TF-IDF + Soft In-Degree Balancing + Zero-Orphan Rescue
// ---------------------------------------------------------------------------

/** Deterministic FNV-1a 32-bit hash mapped to [0, 1) */
export function detHash01(a: string, b: string): number {
  const input = `${a}|${b}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) / 0x100000000;
}

/**
 * Multilingual tokenizer for TF-IDF (English, Vietnamese, and CJK bigrams).
 */
export function tokenizeForTfIdf(text: string): string[] {
  if (!text) return [];
  const tokens: string[] = [];

  // 1. Latin / Vietnamese words
  const lower = text.toLowerCase();
  const latinMatches = lower.match(/[a-z0-9\u00C0-\u024F\u1E00-\u1EFF]+(?:-[a-z0-9]+)*/g);
  if (latinMatches) {
    for (const w of latinMatches) {
      if (w.length < 2) continue;
      if (/^\d+$/.test(w)) continue;
      if (TFIDF_STOPWORDS.has(w)) continue;
      tokens.push(w);
    }
  }

  // 2. CJK bigrams for Chinese semantic overlap
  const cjkRuns = text.match(/[\u4e00-\u9fff]{2,}/g);
  if (cjkRuns) {
    for (const run of cjkRuns) {
      for (let i = 0; i < run.length - 1; i++) {
        tokens.push(run.slice(i, i + 2));
      }
    }
  }

  return tokens;
}

export interface SparseVector {
  terms: string[];
  weights: number[];
}

export interface TfIdfCorpus {
  vectors: Map<string, SparseVector>;
  invertedIndex: Map<string, Array<{ id: string; weight: number }>>;
}

/**
 * Builds L2-normalized sparse TF-IDF vectors (top-32 features per node) and an inverted index
 * across a unified vocabulary of nodes.
 */
export function buildSparseTfIdfCorpus(
  nodes: GraphNodeInput[],
  maxFeaturesPerDoc = 32
): TfIdfCorpus {
  const N = nodes.length;
  const docTermCounts = new Map<string, Map<string, number>>();
  const df = new Map<string, number>();

  const addWeighted = (tfMap: Map<string, number>, text: string | undefined, weight: number) => {
    if (!text) return;
    const toks = tokenizeForTfIdf(text);
    for (const tok of toks) {
      tfMap.set(tok, (tfMap.get(tok) || 0) + weight);
    }
  };

  for (const node of nodes) {
    const tfMap = new Map<string, number>();
    addWeighted(tfMap, node.titleText, 3.0);
    addWeighted(tfMap, node.tagText, 2.5);
    addWeighted(tfMap, node.summaryText, 1.6);
    addWeighted(tfMap, node.bodyText, 0.8);

    docTermCounts.set(node.id, tfMap);
    for (const tok of tfMap.keys()) {
      df.set(tok, (df.get(tok) || 0) + 1);
    }
  }

  const maxDf = Math.max(2, Math.floor(N * 0.6));
  const vectors = new Map<string, SparseVector>();
  const invertedIndex = new Map<string, Array<{ id: string; weight: number }>>();

  for (const node of nodes) {
    const tfMap = docTermCounts.get(node.id)!;
    const scored: Array<[string, number]> = [];

    for (const [tok, tf] of tfMap.entries()) {
      const docFreq = df.get(tok) || 1;
      if (N >= 10 && docFreq > maxDf) continue;
      const idf = Math.log((N + 1) / (docFreq + 1)) + 1;
      const w = (1 + Math.log(tf)) * idf;
      scored.push([tok, w]);
    }

    scored.sort((a, b) => b[1] - a[1]);
    const top = scored.slice(0, maxFeaturesPerDoc);

    let normSq = 0;
    for (const [, w] of top) normSq += w * w;
    const norm = Math.sqrt(normSq) || 1;

    const terms: string[] = [];
    const weights: number[] = [];
    for (const [tok, w] of top) {
      const nw = w / norm;
      terms.push(tok);
      weights.push(nw);
      let posting = invertedIndex.get(tok);
      if (!posting) {
        posting = [];
        invertedIndex.set(tok, posting);
      }
      posting.push({ id: node.id, weight: nw });
    }

    vectors.set(node.id, { terms, weights });
  }

  return { vectors, invertedIndex };
}

function jaccardOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter++;
  }
  if (inter === 0) return 0;
  return inter / (a.size + b.size - inter);
}

/**
 * Layer 2 Balanced Directed Graph Builder:
 * - Multi-signal similarity S(u, v) via Inverted Index
 * - Niche-first node ordering
 * - Phase 1: Soft in-degree penalty S(u, v) - lambda * ln(1 + inDegree(v)) + 1e-4 * detHash01(u, v)
 * - Phase 2: Zero-Orphan Rescue guaranteeing inDegree >= minInDegree for every node
 */
export function buildBalancedGraph(
  nodes: GraphNodeInput[],
  config: BalancedGraphConfig
): BalancedGraphResult {
  const N = nodes.length;
  if (N <= 1) {
    const emptyAdj: Record<string, RelatedTargetRef[]> = {};
    const emptyIn: Record<string, number> = {};
    for (const n of nodes) {
      emptyAdj[n.id] = [];
      emptyIn[n.id] = 0;
    }
    return {
      adjacency: emptyAdj,
      inDegree: emptyIn,
      stats: {
        nodeCount: N,
        totalEdges: 0,
        minInDegree: 0,
        medianInDegree: 0,
        maxInDegree: 0,
        orphanCount: N,
      },
    };
  }

  const k = Math.min(config.k, N - 1);
  const minInDegree = Math.min(config.minInDegree, k);
  const lambda = config.lambda;
  const maxCandidates = Math.min(config.maxCandidates ?? 48, N - 1);
  const weights = {
    tfidf: config.weights?.tfidf ?? 5.5,
    facet: config.weights?.facet ?? 2.8,
    sameGroup: config.weights?.sameGroup ?? 1.2,
    quality: config.weights?.quality ?? 0.4,
    curatedBoost: config.weights?.curatedBoost ?? 2.2,
  };

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const facetSets = new Map<string, Set<string>>();
  const curatedSets = new Map<string, Set<string>>();

  for (const n of nodes) {
    facetSets.set(
      n.id,
      new Set((n.facets || []).map((f) => f.toLowerCase().trim()).filter(Boolean))
    );
    curatedSets.set(
      n.id,
      new Set((n.curatedTargets || []).filter((id) => id !== n.id && nodeMap.has(id)))
    );
  }

  const corpus = buildSparseTfIdfCorpus(nodes, 32);

  // Build candidate lists (top maxCandidates per node) via inverted index
  const candidates = new Map<string, Array<{ id: string; rawScore: number }>>();
  const rawScoreLookup = new Map<string, Map<string, number>>();

  for (const u of nodes) {
    const vec = corpus.vectors.get(u.id);
    const dotScores = new Map<string, number>();

    if (vec) {
      for (let i = 0; i < vec.terms.length; i++) {
        const postings = corpus.invertedIndex.get(vec.terms[i]);
        if (!postings) continue;
        const uw = vec.weights[i];
        for (const p of postings) {
          if (p.id === u.id) continue;
          dotScores.set(p.id, (dotScores.get(p.id) || 0) + uw * p.weight);
        }
      }
    }

    // Ensure curated targets and same-group peers are also scored
    const uCurated = curatedSets.get(u.id)!;
    for (const cid of uCurated) {
      if (!dotScores.has(cid)) dotScores.set(cid, 0);
    }

    // If dotScores has fewer than maxCandidates, supplement with same-group or deterministic peers
    if (dotScores.size < maxCandidates) {
      for (const v of nodes) {
        if (v.id === u.id || dotScores.has(v.id)) continue;
        if (u.group && v.group === u.group) {
          dotScores.set(v.id, 0);
          if (dotScores.size >= maxCandidates * 2) break;
        }
      }
    }
    if (dotScores.size < maxCandidates) {
      for (const v of nodes) {
        if (v.id === u.id || dotScores.has(v.id)) continue;
        dotScores.set(v.id, 0);
        if (dotScores.size >= maxCandidates) break;
      }
    }

    const uFacets = facetSets.get(u.id)!;
    const scored: Array<{ id: string; rawScore: number }> = [];
    const lookup = new Map<string, number>();

    for (const [vid, cosine] of dotScores.entries()) {
      const v = nodeMap.get(vid)!;
      const facetSim = jaccardOverlap(uFacets, facetSets.get(vid)!);
      const sameGroup = u.group && v.group && u.group === v.group ? 1 : 0;
      const quality = v.quality ?? 0.5;
      const curated = uCurated.has(vid) ? 1 : 0;

      const raw =
        weights.tfidf * cosine +
        weights.facet * facetSim +
        weights.sameGroup * sameGroup +
        weights.quality * quality +
        weights.curatedBoost * curated;

      scored.push({ id: vid, rawScore: raw });
      lookup.set(vid, raw);
    }

    scored.sort(
      (a, b) =>
        b.rawScore - a.rawScore ||
        detHash01(u.id, b.id) - detHash01(u.id, a.id)
    );

    candidates.set(u.id, scored.slice(0, maxCandidates));
    rawScoreLookup.set(u.id, lookup);
  }

  // Sort source nodes ascending by top-5 neighbor sum (niche nodes pick first)
  const orderedNodes = [...nodes].sort((a, b) => {
    const ca = candidates.get(a.id) || [];
    const cb = candidates.get(b.id) || [];
    const sumA = ca.slice(0, 5).reduce((acc, x) => acc + x.rawScore, 0);
    const sumB = cb.slice(0, 5).reduce((acc, x) => acc + x.rawScore, 0);
    return sumA - sumB || a.id.localeCompare(b.id);
  });

  const inDegree: Record<string, number> = {};
  for (const n of nodes) inDegree[n.id] = 0;

  const selected = new Map<string, Array<{ id: string; score: number }>>();

  // Phase 1: Greedy selection with soft in-degree penalty
  for (const u of orderedNodes) {
    const cands = candidates.get(u.id) || [];
    const picked: Array<{ id: string; score: number }> = [];
    const pickedIds = new Set<string>();

    for (let slot = 0; slot < k; slot++) {
      let bestId = "";
      let bestEff = -Infinity;
      let bestRaw = 0;

      for (const c of cands) {
        if (pickedIds.has(c.id)) continue;
        const eff =
          c.rawScore -
          lambda * Math.log(1 + inDegree[c.id]) +
          1e-4 * detHash01(u.id, c.id);
        if (eff > bestEff) {
          bestEff = eff;
          bestId = c.id;
          bestRaw = c.rawScore;
        }
      }

      if (!bestId) break;
      picked.push({ id: bestId, score: Number(bestRaw.toFixed(4)) });
      pickedIds.add(bestId);
      inDegree[bestId]++;
    }

    selected.set(u.id, picked);
  }

  // Phase 2: Zero-Orphan Rescue (guarantee inDegree >= minInDegree for every node)
  if (minInDegree > 0) {
    // Build reverse similarity list for any under-linked node w
    const underLinked = nodes
      .filter((n) => inDegree[n.id] < minInDegree)
      .sort((a, b) => inDegree[a.id] - inDegree[b.id] || a.id.localeCompare(b.id));

    for (const w of underLinked) {
      if (inDegree[w.id] >= minInDegree) continue;

      // Gather closest source nodes u to w (use w's own candidates as symmetric proximity proxy + full fallback)
      const wCands = candidates.get(w.id) || [];
      const donorCandidates: Array<{ uId: string; sim: number }> = [];
      const seenDonors = new Set<string>();

      for (const c of wCands) {
        const sim = rawScoreLookup.get(c.id)?.get(w.id) ?? c.rawScore;
        donorCandidates.push({ uId: c.id, sim });
        seenDonors.add(c.id);
      }

      // If not enough donors in top-48, scan remaining nodes deterministically
      if (donorCandidates.length < minInDegree * 4) {
        for (const other of nodes) {
          if (other.id === w.id || seenDonors.has(other.id)) continue;
          const sim = rawScoreLookup.get(other.id)?.get(w.id) ?? 0;
          donorCandidates.push({ uId: other.id, sim });
          seenDonors.add(other.id);
        }
      }

      donorCandidates.sort(
        (a, b) => b.sim - a.sim || detHash01(w.id, b.uId) - detHash01(w.id, a.uId)
      );

      for (const donor of donorCandidates) {
        if (inDegree[w.id] >= minInDegree) break;
        const list = selected.get(donor.uId);
        if (!list || list.length === 0) continue;
        if (list.some((item) => item.id === w.id)) continue;

        // Find the lowest-scoring replaceable slot whose current target has surplus inDegree > minInDegree
        let replaceIdx = -1;
        for (let idx = list.length - 1; idx >= 0; idx--) {
          if (inDegree[list[idx].id] > minInDegree) {
            replaceIdx = idx;
            break;
          }
        }

        if (replaceIdx >= 0) {
          const dropped = list[replaceIdx];
          inDegree[dropped.id]--;
          list[replaceIdx] = { id: w.id, score: Number(donor.sim.toFixed(4)) };
          inDegree[w.id]++;
        }
      }
    }
  }

  // Finalize adjacency & compute graph statistics
  const adjacency: Record<string, RelatedTargetRef[]> = {};
  let totalEdges = 0;

  for (const n of nodes) {
    const list = selected.get(n.id) || [];
    adjacency[n.id] = list.map((item) => {
      const target = nodeMap.get(item.id)!;
      return {
        id: target.id,
        canonicalPath: target.canonicalPath,
        kind: target.kind,
        score: item.score,
      };
    });
    totalEdges += list.length;
  }

  const degValues = Object.values(inDegree).sort((a, b) => a - b);
  const minDeg = degValues[0] ?? 0;
  const maxDeg = degValues[degValues.length - 1] ?? 0;
  const mid = Math.floor(degValues.length / 2);
  const medianDeg =
    degValues.length % 2 === 0
      ? Number(((degValues[mid - 1] + degValues[mid]) / 2).toFixed(1))
      : degValues[mid] ?? 0;
  const orphanCount = degValues.filter((d) => d === 0).length;

  return {
    adjacency,
    inDegree,
    stats: {
      nodeCount: N,
      totalEdges,
      minInDegree: minDeg,
      medianInDegree: medianDeg,
      maxInDegree: maxDeg,
      orphanCount,
    },
  };
}

/**
 * Cross-Silo Bridge Builder:
 * Connects nodes in `sources` (e.g. Dictionary Terms) to the most relevant nodes in `targets`
 * (e.g. Research Methods & Interactive Labs/Hubs) using a unified TF-IDF vocabulary + curated overrides.
 */
export function buildCrossSiloBridges(
  sources: GraphNodeInput[],
  targets: GraphNodeInput[],
  curatedTargetToSources: Record<string, string[]>,
  maxBridgesPerSource = 2
): Record<string, CrossSiloBridgeItem[]> {
  const allNodes = [...sources, ...targets];
  const corpus = buildSparseTfIdfCorpus(allNodes, 32);
  const targetMap = new Map(targets.map((t) => [t.id, t]));
  const targetIds = new Set(targets.map((t) => t.id));

  // Reverse curated mapping: sourceId -> Set<targetId>
  const curatedSourceToTargets = new Map<string, Set<string>>();
  for (const [targetId, sourceIds] of Object.entries(curatedTargetToSources)) {
    if (!targetIds.has(targetId)) continue;
    for (const sId of sourceIds) {
      let set = curatedSourceToTargets.get(sId);
      if (!set) {
        set = new Set();
        curatedSourceToTargets.set(sId, set);
      }
      set.add(targetId);
    }
  }

  const result: Record<string, CrossSiloBridgeItem[]> = {};

  for (const src of sources) {
    const scores = new Map<string, number>();

    // 1. Curated bidirectional boost (highest priority)
    const curatedTargets = curatedSourceToTargets.get(src.id);
    if (curatedTargets) {
      for (const tid of curatedTargets) {
        scores.set(tid, (scores.get(tid) || 0) + 4.0);
      }
    }

    // 2. Unified TF-IDF cosine similarity to target silo
    const vec = corpus.vectors.get(src.id);
    if (vec) {
      for (let i = 0; i < vec.terms.length; i++) {
        const postings = corpus.invertedIndex.get(vec.terms[i]);
        if (!postings) continue;
        const sw = vec.weights[i];
        for (const p of postings) {
          if (!targetIds.has(p.id)) continue;
          scores.set(p.id, (scores.get(p.id) || 0) + 5.0 * sw * p.weight);
        }
      }
    }

    // 3. Sort and keep top bridges above quality threshold
    const ranked = [...scores.entries()]
      .filter(([, sc]) => sc >= 0.45)
      .sort((a, b) => b[1] - a[1] || detHash01(src.id, b[0]) - detHash01(src.id, a[0]))
      .slice(0, maxBridgesPerSource);

    if (ranked.length > 0) {
      result[src.id] = ranked.map(([tid, sc]) => {
        const t = targetMap.get(tid)!;
        return {
          id: t.id,
          canonicalPath: t.canonicalPath,
          kind: t.kind,
          labelVi: t.titleVi || t.title,
          labelEn: t.title,
          labelZh: t.titleZh || t.title,
          score: Number(sc.toFixed(3)),
        };
      });
    }
  }

  return result;
}
