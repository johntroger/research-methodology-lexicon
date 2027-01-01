import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const SRC_ROOT = path.join(WEB_ROOT, "src");

const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/g;
const CJK_RE = /[\u4e00-\u9fff]/;

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function stripComments(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
}

function checkLocaleFile(name, { forbidVn, forbidCjk, requireCjk }) {
  const fp = path.join(SRC_ROOT, "lib", "i18n", "locales", `${name}.ts`);
  if (!fs.existsSync(fp)) {
    fail(`Missing locale file: ${fp}`);
    return "";
  }
  const raw = fs.readFileSync(fp, "utf8");
  const code = stripComments(raw);
  if (forbidVn) {
    const vn = code.match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0) {
      fail(`[locales/${name}.ts] Forbidden Vietnamese chars found: ${[...new Set(vn)].join(", ")}`);
    }
  }
  if (forbidCjk && CJK_RE.test(code)) {
    fail(`[locales/${name}.ts] Forbidden CJK characters found.`);
  }
  if (requireCjk && !CJK_RE.test(code)) {
    fail(`[locales/${name}.ts] Expected Simplified Chinese CJK characters.`);
  }
  return code;
}

// 1. Check locale dictionaries
const viCode = checkLocaleFile("vi", { forbidVn: false, forbidCjk: true, requireCjk: false });
const enCode = checkLocaleFile("en", { forbidVn: true, forbidCjk: true, requireCjk: false });
const zhCode = checkLocaleFile("zh", { forbidVn: true, forbidCjk: false, requireCjk: true });

for (const section of ["common:", "brand:", "nav:", "aiSubnav:", "coffee:", "dictionaryNotice:", "footer:"]) {
  if (!viCode.includes(section)) fail(`[locales/vi.ts] Missing section ${section}`);
  if (!enCode.includes(section)) fail(`[locales/en.ts] Missing section ${section}`);
  if (!zhCode.includes(section)) fail(`[locales/zh.ts] Missing section ${section}`);
}

// 2. Check all tx({ vi, en, zh }) calls across src/
function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const txSingleRe =
  /tx\(\{\s*vi:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)\s*,\s*en:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)(?:\s*,\s*zh:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`))?,?\s*\}\)/g;

for (const fp of walk(SRC_ROOT)) {
  const rel = path.relative(WEB_ROOT, fp);
  const content = fs.readFileSync(fp, "utf8");
  let m;
  while ((m = txSingleRe.exec(content)) !== null) {
    const [, viStr, enStr, zhStr] = m;
    if (CJK_RE.test(viStr)) {
      fail(`[${rel}] tx.vi contains CJK: ${viStr.slice(0, 80)}`);
    }
    const enVn = enStr.match(VN_DIACRITIC_RE) || [];
    if (enVn.length > 0 || CJK_RE.test(enStr)) {
      fail(`[${rel}] tx.en is impure: ${enStr.slice(0, 80)}`);
    }
    if (!zhStr) {
      fail(`[${rel}] tx() missing zh variant for: ${enStr.slice(0, 80)}`);
    } else {
      const zhVn = zhStr.match(VN_DIACRITIC_RE) || [];
      if (zhVn.length > 0) {
        fail(`[${rel}] tx.zh contains Vietnamese chars (${[...new Set(zhVn)].join(",")}): ${zhStr.slice(0, 80)}`);
      }
    }
  }
}

// 3. Check *Vi / *En / *Zh object properties in key trilingual components
const TRILINGUAL_COMPONENTS = [
  "src/components/SiteNavTabs.tsx",
  "src/components/LandingHomePage.tsx",
  "src/components/FounderProfilePage.tsx",
];

const propEnRe = /\b([a-zA-Z0-9_]*En)\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g;
const propZhRe = /\b([a-zA-Z0-9_]*Zh)\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g;
const propViRe = /\b([a-zA-Z0-9_]*Vi)\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g;

for (const rel of TRILINGUAL_COMPONENTS) {
  const fp = path.join(WEB_ROOT, rel);
  if (!fs.existsSync(fp)) continue;
  const content = fs.readFileSync(fp, "utf8");
  let m;
  while ((m = propEnRe.exec(content)) !== null) {
    const vn = m[2].match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0 || CJK_RE.test(m[2])) {
      fail(`[${rel}] ${m[1]} is impure: ${m[2].slice(0, 80)}`);
    }
  }
  while ((m = propZhRe.exec(content)) !== null) {
    const vn = m[2].match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0) {
      fail(`[${rel}] ${m[1]} contains Vietnamese chars: ${m[2].slice(0, 80)}`);
    }
  }
  while ((m = propViRe.exec(content)) !== null) {
    if (CJK_RE.test(m[2])) {
      fail(`[${rel}] ${m[1]} contains CJK chars: ${m[2].slice(0, 80)}`);
    }
  }
}

// 4. Verify journal-i18n.ts EN/ZH blocks & datasets-catalog.ts CAT_ZH
const journalI18nPath = path.join(SRC_ROOT, "lib", "journal-i18n.ts");
if (fs.existsSync(journalI18nPath)) {
  const jCode = stripComments(fs.readFileSync(journalI18nPath, "utf8"));
  const enMatch = jCode.match(/const EN:\s*JournalStrings\s*=\s*\{([\s\S]*?)\};/);
  const zhMatch = jCode.match(/const ZH:\s*JournalStrings\s*=\s*\{([\s\S]*?)\};/);
  if (!enMatch) fail("[journal-i18n.ts] Missing EN block");
  else {
    const vn = enMatch[1].match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0 || CJK_RE.test(enMatch[1])) {
      fail(`[journal-i18n.ts] EN block is impure: ${[...new Set(vn)].join(", ")}`);
    }
  }
  if (!zhMatch) fail("[journal-i18n.ts] Missing ZH block");
  else {
    const vn = zhMatch[1].match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0) fail(`[journal-i18n.ts] ZH block has Vietnamese chars: ${[...new Set(vn)].join(", ")}`);
    if (!CJK_RE.test(zhMatch[1])) fail("[journal-i18n.ts] ZH block missing CJK chars");
  }
}

const datasetsHelpersPath = fs.existsSync(path.join(SRC_ROOT, "lib", "datasets-helpers.ts"))
  ? path.join(SRC_ROOT, "lib", "datasets-helpers.ts")
  : path.join(SRC_ROOT, "lib", "datasets-catalog.ts");
if (fs.existsSync(datasetsHelpersPath)) {
  const dCode = stripComments(fs.readFileSync(datasetsHelpersPath, "utf8"));
  const catZhMatch = dCode.match(/export const CAT_ZH:\s*Record<string,\s*string>\s*=\s*\{([\s\S]*?)\};/);
  if (!catZhMatch) fail("[datasets-helpers.ts] Missing CAT_ZH");
  else {
    const vn = catZhMatch[1].match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0) fail(`[datasets-helpers.ts] CAT_ZH has Vietnamese chars: ${[...new Set(vn)].join(", ")}`);
    if (!CJK_RE.test(catZhMatch[1])) fail("[datasets-helpers.ts] CAT_ZH missing CJK chars");
  }
}

// 5. Validate all zh-overlays files (zero Vietnamese, must contain CJK)
const zhOverlaysDir = path.join(SRC_ROOT, "lib", "i18n", "zh-overlays");
if (fs.existsSync(zhOverlaysDir)) {
  for (const file of fs.readdirSync(zhOverlaysDir)) {
    if (!file.endsWith(".ts")) continue;
    const code = stripComments(fs.readFileSync(path.join(zhOverlaysDir, file), "utf8"));
    const vn = code.match(VN_DIACRITIC_RE) || [];
    if (vn.length > 0) {
      fail(`[zh-overlays/${file}] Forbidden Vietnamese chars: ${[...new Set(vn)].join(", ")}`);
    }
    if (!CJK_RE.test(code)) {
      fail(`[zh-overlays/${file}] Expected Simplified Chinese CJK characters.`);
    }
  }
}

// 6. Guard against unsafe 2-branch `const isEn = languageMode === "en"` in trilingual Journal/Dataset components
const SAFE_IS_EN_FILES = [
  "src/components/JournalSearchPage.tsx",
  "src/components/JournalBatchModal.tsx",
  "src/components/JournalCompareModal.tsx",
  "src/components/JournalInsightsModal.tsx",
  "src/components/JournalMatcherModal.tsx",
  "src/components/JournalMethodologyModal.tsx",
  "src/components/JournalTrackerModal.tsx",
  "src/components/JournalVerificationModal.tsx",
  "src/components/OpenDatasetsPage.tsx",
];
for (const rel of SAFE_IS_EN_FILES) {
  const fp = path.join(WEB_ROOT, rel);
  if (!fs.existsSync(fp)) continue;
  const code = fs.readFileSync(fp, "utf8");
  if (/const\s+isEn\s*=\s*languageMode\s*===\s*"en"/.test(code)) {
    fail(`[${rel}] Unsafe isEn check found — use \`languageMode !== "vi"\` to prevent Vietnamese leaking into /zh.`);
  }
}

// 7. Verify routing wiring
const proxyPath = path.join(SRC_ROOT, "proxy.ts");
const layoutPath = path.join(SRC_ROOT, "app", "[lang]", "layout.tsx");
const gaPath = path.join(SRC_ROOT, "components", "GoogleAnalytics.tsx");
if (!fs.existsSync(proxyPath)) fail("Missing src/proxy.ts for /en and /zh routing");
if (!fs.readFileSync(layoutPath, "utf8").includes("LanguageProvider")) {
  fail("src/app/[lang]/layout.tsx must wrap children in LanguageProvider");
}
if (!fs.readFileSync(gaPath, "utf8").includes("isZhPathname")) {
  fail("src/components/GoogleAnalytics.tsx must skip GA4 on /zh routes");
}

if (errors.length > 0) {
  console.error(`\n❌ Trilingual purity check FAILED (${errors.length} issue(s)):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("✅ Trilingual purity check PASSED — VI (no CJK), EN (pure English), ZH (no Vietnamese).");
