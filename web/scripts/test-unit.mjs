import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  customTokenizer,
  expandQueryVariants,
  removeVietnameseTones,
} from "../src/lib/vietnamese-normalizer.ts";
import {
  filterAndScoreDatasets,
  getDomainForCategory,
  normVn,
} from "../src/lib/datasets-helpers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");

test("vietnamese-normalizer: removes tones and handles đ/Đ", () => {
  assert.equal(removeVietnameseTones("Độ tin cậy tổng hợp"), "Do tin cay tong hop");
  assert.equal(removeVietnameseTones("Phương pháp định lượng"), "Phuong phap dinh luong");
});

test("vietnamese-normalizer: expands hyphenated and tone-free variants", () => {
  const variants = expandQueryVariants("PLS-SEM");
  assert.ok(variants.includes("pls-sem"));
  assert.ok(variants.includes("pls sem"));
});

test("vietnamese-normalizer: tokenizes Vietnamese, English, and Chinese (CJK)", () => {
  const viTokens = customTokenizer("Giá trị phân biệt (HTMT)");
  assert.ok(viTokens.includes("gia"));
  assert.ok(viTokens.includes("htmt"));

  const zhTokens = customTokenizer("结构方程模型与PLS-SEM验证");
  assert.ok(zhTokens.includes("结构"), "Should segment CJK word/bigram '结构'");
  assert.ok(zhTokens.includes("方程"), "Should segment CJK word/bigram '方程'");
  assert.ok(zhTokens.includes("模型"), "Should segment CJK word/bigram '模型'");
  assert.ok(zhTokens.includes("pls") || zhTokens.includes("sem"), "Should keep attached Latin tokens");
});

test("datasets-helpers: domain mapping & search scoring", () => {
  assert.equal(normVn("Thương mại điện tử"), "thuong mai dien tu");
  assert.equal(getDomainForCategory("marketing_and_consumer"), "biz_mkt");
  assert.equal(getDomainForCategory("vietnam_and_asean"), "vn_asean");

  const sample = [
    {
      name: "World Bank Open Data",
      url: "https://data.worldbank.org",
      cat_key: "macroeconomics",
      cat: "Macroeconomics",
      cat_vi: "Kinh tế vĩ mô",
      featured: true,
      has_vietnam: true,
    },
    {
      name: "Consumer Behavior Survey",
      url: "https://example.org/consumer",
      cat_key: "marketing_and_consumer",
      cat: "Marketing",
      cat_vi: "Marketing & Hành vi tiêu dùng",
      featured: false,
      has_vietnam: false,
    },
  ];

  const hits = filterAndScoreDatasets(sample, { query: "consumer" });
  assert.equal(hits.length, 1);
  assert.equal(hits[0].name, "Consumer Behavior Survey");

  const vnHits = filterAndScoreDatasets(sample, { onlyVietnam: true });
  assert.equal(vnHits.length, 1);
  assert.equal(vnHits[0].name, "World Bank Open Data");
});

test("lexicon_index.json exists and is >75% smaller than methodology_terms.json", () => {
  const fullPath = path.join(WEB_ROOT, "public", "data", "methodology_terms.json");
  const litePath = path.join(WEB_ROOT, "public", "data", "lexicon_index.json");

  assert.ok(fs.existsSync(litePath), "lexicon_index.json must exist");
  const fullSize = fs.statSync(fullPath).size;
  const liteSize = fs.statSync(litePath).size;
  assert.ok(liteSize < fullSize * 0.25, `Expected lite (${liteSize}) < 25% of full (${fullSize})`);

  const parsed = JSON.parse(fs.readFileSync(litePath, "utf8"));
  assert.ok(Array.isArray(parsed.terms) && parsed.terms.length > 1000);
  assert.equal(parsed.terms[0]._lite, true);
});

test("every dictionary entry has a display name, a Vietnamese name and a definition", () => {
  for (const file of ["methodology_terms.json", "lexicon_index.json"]) {
    const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public", "data", file), "utf8"));
    const incomplete = terms
      .filter((t) => ["id", "term", "vietnamese", "core_definition"].some((key) => !t[key]?.trim()))
      .map((t) => t.id);
    assert.deepEqual(incomplete, [], `${file}: entries missing a required field: ${incomplete.join(", ")}`);
  }
});

test("term-lastmod.json has a date for every term (else: npm run sync:data)", () => {
  const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public", "data", "methodology_terms.json"), "utf8"));
  const lastmod = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "src", "data", "term-lastmod.json"), "utf8"));
  assert.deepEqual(terms.filter((t) => !/^\d{4}-\d{2}-\d{2}$/.test(lastmod[t.id]?.[1] ?? "")).map((t) => t.id), []);
});

test("dictionary citations: well-formed DOIs, none from the known-wrong list", () => {
  const knownWrong = new Set(
    JSON.parse(fs.readFileSync(path.join(__dirname, "known-wrong-dois.json"), "utf8")).dois.map((d) => d.toLowerCase())
  );
  const { terms } = JSON.parse(
    fs.readFileSync(path.join(WEB_ROOT, "public", "data", "methodology_terms.json"), "utf8")
  );
  const problems = [];
  for (const t of terms) {
    for (const field of ["apa_reference", "seminal_citation"]) {
      for (const [, rest] of (t[field] || "").matchAll(/doi\.org\/(\S*)/g)) {
        const doi = rest.replace(/[;.,)]+$/, (tail) => (tail.startsWith(")") && rest.includes("(") ? ")" : ""));
        if (!/^10\.\d{4,9}\/\S+$/.test(doi)) problems.push(`${t.id}.${field}: malformed DOI "${rest}"`);
        else if (knownWrong.has(doi.toLowerCase())) problems.push(`${t.id}.${field}: known-wrong DOI ${doi}`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test("dictionary citations: no reference known not to exist, no stray Cyrillic", () => {
  const { titles } = JSON.parse(fs.readFileSync(path.join(__dirname, "known-wrong-references.json"), "utf8"));
  const { terms } = JSON.parse(
    fs.readFileSync(path.join(WEB_ROOT, "public", "data", "methodology_terms.json"), "utf8")
  );
  const problems = [];
  for (const t of terms) {
    for (const field of ["apa_reference", "seminal_citation", "expert_notes"]) {
      const text = t[field] || "";
      for (const title of titles) {
        if (text.toLowerCase().includes(title.toLowerCase())) problems.push(`${t.id}.${field}: "${title}"`);
      }
      if (/\p{Script=Cyrillic}/u.test(text)) problems.push(`${t.id}.${field}: Cyrillic characters`);
    }
  }
  assert.deepEqual(problems, []);
});

test("dictionary-links.ts & inline GlossaryLink: 100% of linked slugs exist in lexicon_index.json", () => {
  const litePath = path.join(WEB_ROOT, "public", "data", "lexicon_index.json");
  const linksPath = path.join(WEB_ROOT, "src", "lib", "dictionary-links.ts");
  const indexIds = new Set(
    JSON.parse(fs.readFileSync(litePath, "utf8")).terms.map((t) => t.id)
  );
  const src = fs.readFileSync(linksPath, "utf8");
  const slugs = [...new Set([...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(slugs.length >= 40, `Expected at least 40 unique slugs, found ${slugs.length}`);
  const missing = slugs.filter((s) => !indexIds.has(s));
  assert.deepEqual(missing, [], `Broken dictionary-links.ts slugs found: ${missing.join(", ")}`);

  // Also scan every inline <GlossaryLink slug="..." /> across web/src
  const walk = (dir, out = []) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, out);
      else if (p.endsWith(".tsx") || p.endsWith(".ts")) out.push(p);
    }
    return out;
  };
  const brokenInline = [];
  for (const f of walk(path.join(WEB_ROOT, "src"))) {
    const content = fs.readFileSync(f, "utf8");
    for (const m of content.matchAll(/<GlossaryLink[^>]*slug="([^"]+)"/g)) {
      if (!indexIds.has(m[1])) brokenInline.push(`${path.basename(f)}:${m[1]}`);
    }
  }
  assert.deepEqual(brokenInline, [], `Broken inline GlossaryLink slugs: ${brokenInline.join(", ")}`);
});

test("social-experiment-presets & engine: 9 disciplines, 16x power rule, and trilingual purity", async () => {
  const { SOCIAL_EXPERIMENT_PRESETS, EXPERIMENT_STATIONS } = await import(
    "../src/lib/social-experiment-presets.ts"
  );
  const {
    computeFactorialPower,
    auditStimulusAndProtocol,
    analyzeFactorialAndFloodlight,
  } = await import("../src/lib/social-experiment-engine.ts");

  assert.equal(EXPERIMENT_STATIONS.length, 6, "Must define 6 experiment stations");
  assert.equal(SOCIAL_EXPERIMENT_PRESETS.length, 9, "Must define 9 social-science presets");

  // Verify exact 1x / 4x / 16x interaction power ratios (Simonsohn 2014 4x knockout & Gelman 2018 16x partial attenuation)
  const pwr = computeFactorialPower({
    effectSizeD: 0.45,
    targetPower: 0.8,
    alpha: 0.05,
    cellN: 80,
    structure: "between",
    interactionPattern: "attenuation",
    withinCorrelation: 0.5,
    cupedR2: 0,
    clusterSize: 2,
    clusterIcc: 0.1,
  });
  assert.ok(
    Math.abs(pwr.requiredCellNCrossover - 4 * pwr.requiredCellNMain) <= 4,
    `4x Knockout interaction per-cell requirement (${pwr.requiredCellNCrossover}) must match ceil(4 * unrounded 1x baseline ~ ${4 * pwr.requiredCellNMain})`,
  );
  assert.ok(
    Math.abs(pwr.requiredCellNAttenuation - 16 * pwr.requiredCellNMain) <= 16,
    `16x Partial 50%-attenuation per-cell requirement (${pwr.requiredCellNAttenuation}) must match ceil(16 * unrounded 1x baseline ~ ${16 * pwr.requiredCellNMain})`,
  );

  // Verify sequential LCS word-diff catches word-order inversions (unlike unordered Set diff)
  const inversionAudit = auditStimulusAndProtocol({
    controlText: "The AI system evaluated and praised the human manager during the quarterly review.",
    treatmentText: "The human manager evaluated and praised the AI system during the quarterly review.",
    flowOrder: "dv-first",
    ethicsTradition: "psych-consumer",
    usesCoverStoryDeception: false,
    includesDebriefing: true,
    includesBehavioralDv: true,
  });
  assert.ok(
    inversionAudit.sharedBackbonePct < 95 &&
      inversionAudit.controlTokens.some((t) => t.changed) &&
      inversionAudit.treatmentTokens.some((t) => t.changed),
    "LCS sequential diff must detect word-order inversions even when vocabulary set is identical",
  );

  // Verify Economics Zero-Deception linter triggers warning when deception is turned on
  const econAudit = auditStimulusAndProtocol({
    controlText: SOCIAL_EXPERIMENT_PRESETS[1].cellStimuli.A0B0.en,
    treatmentText: SOCIAL_EXPERIMENT_PRESETS[1].cellStimuli.A1B0.en,
    flowOrder: "dv-first",
    ethicsTradition: "econ-no-deception",
    usesCoverStoryDeception: true,
    includesDebriefing: true,
    includesBehavioralDv: true,
  });
  assert.ok(
    econAudit.warnings.some((w) => w.en.includes("ZERO-DECEPTION")),
    "Economics no-deception violation must trigger desk-reject warning",
  );

  // Verify 2x2 ANOVA, Guggenmos et al. (2018) residual contrast q2, and Floodlight on Marketing preset
  const an = analyzeFactorialAndFloodlight({
    mA0B0: 4.15,
    mA1B0: 5.55,
    mA0B1: 2.55,
    mA1B1: 2.65,
    sd: 1.25,
    cellN: 150,
    aPrioriFocalCellIdx: 1,
  });
  assert.ok(an.fInteraction > 10 && an.pInteraction < 0.01, "Expected significant 2x2 interaction");
  assert.equal(an.floodlightPoints.length, 25, "Expected 25 Floodlight curve points");
  assert.ok(
    an.plannedContrastF > 20 && an.contrastUnexplainedQ2 >= 0 && an.contrastUnexplainedQ2 <= 1,
    "Guggenmos et al. (2018) contrast F and unexplained q2 must be well-formed",
  );

  // Verify multi-root Johnson-Neyman quadratic solver finds BOTH transition roots on a Cross-over interaction
  const crossAn = analyzeFactorialAndFloodlight({
    mA0B0: 3.5,
    mA1B0: 5.1,
    mA0B1: 5.1,
    mA1B1: 3.5,
    sd: 1.2,
    cellN: 140,
  });
  assert.equal(
    crossAn.johnsonNeymanPoints.length,
    2,
    `Cross-over interaction must yield 2 Johnson-Neyman transition thresholds, got ${JSON.stringify(crossAn.johnsonNeymanPoints)}`,
  );

  // Verify Within-Subjects ANOVA uses N = cellN and dfError = N - 1 with repeated-measures variance reduction
  const withinAn = analyzeFactorialAndFloodlight({
    mA0B0: 4.15,
    mA1B0: 5.55,
    mA0B1: 2.55,
    mA1B1: 2.65,
    sd: 1.25,
    cellN: 100,
    structure: "within",
    withinCorrelation: 0.5,
  });
  assert.equal(withinAn.totalN, 100, "Within-subjects totalN must equal unique participants (cellN)");
  assert.equal(withinAn.dfError, 99, "Within-subjects 1-df contrast error df must equal N - 1");

  // Recursive Language Purity verification across all 9 presets & 6 station definitions
  const vnRe =
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
  const cjkRe = /[\u4e00-\u9fff]/;

  const verifyTriTree = (node, pathLabel) => {
    if (!node || typeof node !== "object") return;
    if (
      typeof node.vi === "string" &&
      typeof node.en === "string" &&
      typeof node.zh === "string"
    ) {
      assert.ok(!cjkRe.test(node.vi), `VI contains CJK at ${pathLabel}: ${node.vi}`);
      assert.ok(!vnRe.test(node.en) && !cjkRe.test(node.en), `EN impure at ${pathLabel}: ${node.en}`);
      assert.ok(!vnRe.test(node.zh) && cjkRe.test(node.zh), `ZH impure at ${pathLabel}: ${node.zh}`);
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      verifyTriTree(v, `${pathLabel}.${k}`);
    }
  };

  verifyTriTree(EXPERIMENT_STATIONS, "EXPERIMENT_STATIONS");
  verifyTriTree(SOCIAL_EXPERIMENT_PRESETS, "SOCIAL_EXPERIMENT_PRESETS");

  // Verify Station 1 causal-arc-engine (Libby Boxes 5-link audit, mechanism strategies, 9-discipline rivals)
  const {
    DEFAULT_LIBBY_AUDIT,
    MECHANISM_STRATEGIES,
    evaluateLibbyAudit,
    getRivalExplanations,
    evaluateMultiStudyBalance,
  } = await import("../src/lib/causal-arc-engine.ts");

  const libby = evaluateLibbyAudit(DEFAULT_LIBBY_AUDIT);
  assert.equal(libby.links.length, 5, "Libby Boxes must audit all 5 links");
  assert.ok(libby.overallScore > 0 && libby.overallScore <= 100);
  verifyTriTree(libby.links, "LIBBY_LINKS");
  verifyTriTree(MECHANISM_STRATEGIES, "MECHANISM_STRATEGIES");

  for (const preset of SOCIAL_EXPERIMENT_PRESETS) {
    const rivals = getRivalExplanations(preset.id);
    assert.equal(rivals.length, 3, `Expected 3 rival explanations for ${preset.id}`);
    verifyTriTree(rivals, `RIVALS_${preset.id}`);
  }

  const singleStudyBalance = evaluateMultiStudyBalance([
    {
      id: "s1",
      enabled: true,
      label: "Study 1",
      role: "Core",
      designSummary: "Single vignette",
      studyType: "lab-core",
    },
  ]);
  assert.ok(
    singleStudyBalance.externalBehavioralPct < 40,
    "Single lab-only study must show low external/behavioral validity score",
  );

  // Verify Station 2 design-matrix-engine (Williams Latin Square, seeded reproducibility, power curve, budget)
  const {
    FACTORIAL_TOPOLOGIES,
    generateWilliamsLatinSquare,
    generateSeededRandomizationSchedule,
    computePowerCurveSeries,
    calculateFieldingBudget,
  } = await import("../src/lib/design-matrix-engine.ts");

  assert.equal(FACTORIAL_TOPOLOGIES.length, 4);
  verifyTriTree(FACTORIAL_TOPOLOGIES, "FACTORIAL_TOPOLOGIES");

  const ls4 = generateWilliamsLatinSquare(["A0B0", "A1B0", "A0B1", "A1B1"]);
  assert.equal(ls4.length, 4, "Even k=4 Williams Latin square must have 4 sequences");
  const ls3 = generateWilliamsLatinSquare(["A0", "A1", "A2"]);
  assert.equal(ls3.length, 6, "Odd k=3 Williams Latin square must have 2k=6 sequences");

  const sch1 = generateSeededRandomizationSchedule({
    seed: 20261229,
    cellCodes: ["A0B0", "A1B0", "A0B1", "A1B1"],
    totalParticipants: 40,
    stratified: true,
    structure: "between",
  });
  const sch2 = generateSeededRandomizationSchedule({
    seed: 20261229,
    cellCodes: ["A0B0", "A1B0", "A0B1", "A1B1"],
    totalParticipants: 40,
    stratified: true,
    structure: "between",
  });
  assert.equal(sch1.csvContent, sch2.csvContent, "Same seed must produce identical schedule");
  assert.equal(sch1.cellCounts.A0B0, 10, "Permuted blocks must balance arm counts exactly");

  const curve = computePowerCurveSeries({
    effectSizeD: 0.45,
    alpha: 0.05,
    effectiveVarianceFactor: 1,
  });
  assert.ok(curve.length >= 30 && curve[curve.length - 1].powerMain > curve[0].powerMain);

  const budget = calculateFieldingBudget({
    analyticTotalN: 400,
    attritionBufferPct: 20,
    costPerParticipantUsd: 2,
  });
  assert.equal(budget.grossRecruitN, 500);
  assert.equal(budget.estimatedCostUsd, 1000);

  // Verify Station 3, 4, 5, 6 engines & trilingual purity
  const { analyzeFourCellParity, buildQuestionnairePipeline } = await import(
    "../src/lib/stimulus-irb-engine.ts"
  );
  const parity = analyzeFourCellParity({
    A0B0: SOCIAL_EXPERIMENT_PRESETS[0].cellStimuli.A0B0.en,
    A1B0: SOCIAL_EXPERIMENT_PRESETS[0].cellStimuli.A1B0.en,
    A0B1: SOCIAL_EXPERIMENT_PRESETS[0].cellStimuli.A0B1.en,
    A1B1: SOCIAL_EXPERIMENT_PRESETS[0].cellStimuli.A1B1.en,
  });
  assert.equal(parity.metrics.length, 4);
  const pipe = buildQuestionnairePipeline({
    flowOrder: "dv-first",
    includesBehavioralDv: true,
    includesDebriefing: true,
  });
  verifyTriTree(pipe, "QUESTIONNAIRE_PIPELINE");

  const {
    FIELDING_CRISIS_PRESETS,
    computeEstimatorComparison,
    evaluateConsortSpiChecklist,
  } = await import("../src/lib/fielding-consort-engine.ts");
  verifyTriTree(FIELDING_CRISIS_PRESETS, "FIELDING_CRISIS_PRESETS");
  const { simulateFieldingAndAttrition } = await import(
    "../src/lib/social-experiment-engine.ts"
  );
  const fld = simulateFieldingAndAttrition({
    enrolledTotal: 400,
    preScreenExcludedPct: 8,
    dropoutControlPct: 4,
    dropoutTreatmentPct: 26,
    mcFailControlPct: 6,
    mcFailTreatmentPct: 12,
    trueEffectD: 0.45,
    dropMcFailuresInAnalysis: false,
  });
  const estCmp = computeEstimatorComparison({
    fielding: fld,
    trueEffectD: 0.45,
    mcFailTreatPct: 12,
  });
  assert.ok(estCmp.caceLateD > estCmp.ittD, "2SLS CACE/LATE must scale ITT by compliance rate");

  // Under zero differential attrition, 2SLS CACE/LATE must recover exact trueEffectD (Angrist, Imbens & Rubin, 1996)
  const balancedFld = simulateFieldingAndAttrition({
    enrolledTotal: 400,
    preScreenExcludedPct: 0,
    dropoutControlPct: 5,
    dropoutTreatmentPct: 5,
    mcFailControlPct: 10,
    mcFailTreatmentPct: 20,
    trueEffectD: 0.5,
    dropMcFailuresInAnalysis: false,
  });
  const balancedCmp = computeEstimatorComparison({
    fielding: balancedFld,
    trueEffectD: 0.5,
    mcFailTreatPct: 20,
  });
  assert.equal(
    balancedCmp.caceLateD,
    0.5,
    "Under balanced attrition, 2SLS CACE = ITT / complianceRate must equal trueEffectD",
  );
  verifyTriTree(
    evaluateConsortSpiChecklist({ fielding: fld, dropMcFailures: false, preScreenPct: 8 }),
    "CONSORT_CHECKLIST",
  );

  const { computeMediationSensitivity, buildInteractionPlotSvg } = await import(
    "../src/lib/interaction-code-engine.ts"
  );
  const medSens = computeMediationSensitivity({
    simpleEffectB0: 1.4,
    sd: 1.25,
    rho: 0.25,
  });
  assert.ok(medSens.breakdownRhoStar > 0.3, "Expected meaningful breakdown rho*");
  const barSvg = buildInteractionPlotSvg({
    mode: "bar",
    mA0B0: 4.15,
    mA1B0: 5.55,
    mA0B1: 2.55,
    mA1B1: 2.65,
    ciHalfWidth: 0.22,
    labelALow: "Low A",
    labelAHigh: "High A",
    labelBLow: "Low B",
    labelBHigh: "High B",
  });
  assert.ok(barSvg.includes("<rect") && barSvg.includes("</svg>"));

  const { evaluateJarsQuantChecklist } = await import(
    "../src/lib/manuscript-q1-engine.ts"
  );
  const jarsRes = evaluateJarsQuantChecklist({
    isPowered: true,
    passesCeterisParibus: true,
    flowOrder: "dv-first",
    dropMcFailures: false,
    hasDifferentialAttrition: false,
    includesBehavioralDv: true,
    includesDebriefing: true,
    usesDeception: false,
    ethicsTradition: "psych-consumer",
  });
  assert.equal(jarsRes.items.length, 10);
  assert.equal(jarsRes.compliancePct, 100);
  verifyTriTree(jarsRes.items, "JARS_QUANT_ITEMS");
});

// ---------------------------------------------------------------------------
// Two-Layer Hybrid Internal Linking Engine Unit Tests (4 Mandatory Suites)
// ---------------------------------------------------------------------------

test("internal-link-engine (Suite 1): HTML AST safety, stoplist, smart boundaries & link budget", async () => {
  const {
    autoLinkHtml,
    buildEntityTrie,
    isValidEntitySurface,
    resolveCanonicalPath,
  } = await import("../src/lib/internal-link-engine.ts");

  // Stoplist & min-length guardrails
  assert.equal(isValidEntitySurface("data", "en"), false, "Generic stoplist word 'data' must be rejected");
  assert.equal(isValidEntitySurface("model", "en"), false, "Generic stoplist word 'model' must be rejected");
  assert.equal(isValidEntitySurface("IV", "en"), false, "2-char Latin token must be rejected");
  assert.equal(isValidEntitySurface("模型", "zh"), false, "2-char generic CJK token must be rejected");
  assert.equal(isValidEntitySurface("PLS-SEM", "en"), true);
  assert.equal(isValidEntitySurface("结构方程模型", "zh"), true);

  // Alias canonicalization blocks 301 links
  assert.equal(resolveCanonicalPath("/research-methods"), "/phuong-phap-nghien-cuu");
  assert.equal(resolveCanonicalPath("/en/journals"), "/tap-chi");

  const trie = buildEntityTrie([
    {
      term: "PLS-SEM",
      canonicalPath: "/tra-cuu-tu-dien/partial-least-squares-sem-pls-sem",
      targetId: "partial-least-squares-sem-pls-sem",
      kind: "term",
      priority: 70,
      caseSensitive: true,
    },
    {
      term: "HTMT",
      canonicalPath: "/tra-cuu-tu-dien/discriminant-validity-htmt",
      targetId: "discriminant-validity-htmt",
      kind: "term",
      priority: 70,
      caseSensitive: true,
    },
    {
      term: "Common Method Bias",
      canonicalPath: "/tra-cuu-tu-dien/common-method-bias",
      targetId: "common-method-bias",
      kind: "term",
      priority: 70,
      caseSensitive: false,
    },
    {
      term: "Gaussian Copula",
      canonicalPath: "/tra-cuu-tu-dien/gaussian-copula",
      targetId: "gaussian-copula",
      kind: "term",
      priority: 70,
      caseSensitive: false,
    },
  ]);

  const sampleHtml = [
    "<h2>PLS-SEM &amp; HTMT Overview</h2>",
    "<p><strong>PLS-SEM:</strong> See https://example.org/PLS-SEM/doc or email info@HTMT.org or run --HTMT or check HTMT.com.</p>",
    "<p>Use <code>PLS-SEM</code> and evaluate HTMT. Then test common method bias and PLS-SEM again, plus Gaussian Copula.</p>",
    "<li>Check Gaussian Copula for endogeneity.</li>",
  ].join("");

  const linked = autoLinkHtml(sampleHtml, trie, {
    locale: "en",
    selfCanonicalPath: "/tra-cuu-tu-dien/partial-least-squares-sem-pls-sem", // self-link must be blocked
    maxLinks: 3,
    maxLinksPerBlock: 2,
  });

  // Forbidden tags untouched
  assert.ok(linked.includes("<h2>PLS-SEM &amp; HTMT Overview</h2>"), "Must never link inside <h2>");
  assert.ok(linked.includes("<strong>PLS-SEM:</strong>"), "Must never link inside <strong>");
  assert.ok(linked.includes("<code>PLS-SEM</code>"), "Must never link inside <code>");

  // URL, email, CLI flag, and domain untouched
  assert.ok(linked.includes("https://example.org/PLS-SEM/doc"), "Must never link inside URL");
  assert.ok(linked.includes("info@HTMT.org"), "Must never link inside email");
  assert.ok(linked.includes("--HTMT"), "Must never link inside CLI flag");
  assert.ok(linked.includes("HTMT.com"), "Must never link inside domain name");

  // Self-link blocked
  assert.ok(
    !linked.includes("/tra-cuu-tu-dien/partial-least-squares-sem-pls-sem"),
    "Must never create a self-link"
  );

  // Sentence-ending period allowed ("HTMT.") & case preserved ("common method bias")
  assert.ok(
    linked.includes('href="/en/tra-cuu-tu-dien/discriminant-validity-htmt"'),
    "Should link 'HTMT.' at end of sentence with /en prefix"
  );
  assert.ok(
    linked.includes(">common method bias</a>"),
    "Must preserve exact original surface casing"
  );

  // Block cap (2 per <p>) pushes Gaussian Copula to <li>
  const allLinks = [...linked.matchAll(/<a\s+href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(allLinks.length, 3, "Must respect total maxLinks=3 and maxLinksPerBlock=2");
  assert.equal(new Set(allLinks).size, 3, "First-occurrence-only: every target URL must be unique");
});

test("internal-link-engine (Suite 2): Trilingual purity on Layer 1 outputs (VI / EN / ZH)", async () => {
  const {
    CJK_RE,
    VN_DIACRITIC_RE,
    buildEntityTrie,
    isValidEntitySurface,
    tokenizeTextWithLinks,
  } = await import("../src/lib/internal-link-engine.ts");

  assert.equal(isValidEntitySurface("Phương pháp hồi quy", "en"), false, "EN must reject Vietnamese");
  assert.equal(isValidEntitySurface("结构方程模型", "en"), false, "EN must reject CJK");
  assert.equal(isValidEntitySurface("结构方程模型", "vi"), false, "VI must reject CJK");
  assert.equal(isValidEntitySurface("Độ tin cậy", "zh"), false, "ZH must reject Vietnamese");
  assert.equal(isValidEntitySurface("PLS-SEM", "zh"), true, "ZH allows international academic acronyms");

  const zhTrie = buildEntityTrie([
    {
      term: "结构方程模型",
      canonicalPath: "/tra-cuu-tu-dien/partial-least-squares-sem-pls-sem",
      targetId: "partial-least-squares-sem-pls-sem",
      kind: "term",
      priority: 70,
      caseSensitive: false,
    },
  ]);

  const zhTokens = tokenizeTextWithLinks("在实证研究中广泛采用结构方程模型进行路径检验。", zhTrie, {
    locale: "zh",
    maxLinks: 2,
  });
  const zhLink = zhTokens.find((t) => t.type === "link");
  assert.ok(zhLink, "Should link CJK entity in ZH prose");
  assert.equal(zhLink.href, "/zh/tra-cuu-tu-dien/partial-least-squares-sem-pls-sem");
  assert.ok(!VN_DIACRITIC_RE.test(zhLink.text));
  assert.ok(CJK_RE.test(zhLink.text));
});

test("internal-link-engine (Suite 3): Balanced graph determinism, zero orphans & production graph check", async () => {
  const { buildBalancedGraph } = await import("../src/lib/internal-link-engine.ts");

  // 3A. Verify determinism on synthetic 20-node dataset
  const nodes = Array.from({ length: 20 }, (_, i) => ({
    id: `node-${i}`,
    canonicalPath: `/tra-cuu-tu-dien/node-${i}`,
    kind: "term",
    title: `Method Concept ${i}`,
    group: i < 10 ? "quant" : "qual",
    facets: i < 10 ? ["sem", "regression"] : ["interview", "coding"],
    titleText: i < 10 ? `structural equation regression factor ${i}` : `qualitative interview coding theme ${i}`,
    tagText: i < 10 ? "quantitative statistics" : "qualitative inquiry",
    summaryText: `Detailed research methodology explanation for topic ${i % 5}`,
    quality: i === 0 ? 1.0 : 0.4,
  }));

  const g1 = buildBalancedGraph(nodes, { k: 4, minInDegree: 3, lambda: 2.2 });
  const g2 = buildBalancedGraph(nodes, { k: 4, minInDegree: 3, lambda: 2.2 });

  assert.deepEqual(g1.adjacency, g2.adjacency, "Graph build must be 100% deterministic");
  assert.equal(g1.stats.orphanCount, 0, "Synthetic graph must have 0 orphans");
  assert.ok(g1.stats.minInDegree >= 3, `Expected minInDegree >= 3, got ${g1.stats.minInDegree}`);

  // 3B. Verify production generated internal_link_graph.json
  const prodGraphPath = path.join(WEB_ROOT, "public", "data", "internal_link_graph.json");
  assert.ok(fs.existsSync(prodGraphPath), "internal_link_graph.json must exist");
  const prod = JSON.parse(fs.readFileSync(prodGraphPath, "utf8"));
  assert.equal(prod.stats.termOrphanCount, 0, "Production term graph must have 0 orphans");
  assert.ok(prod.stats.termMinInDegree >= 3, "Production term graph must have minInDegree >= 3");
  assert.equal(prod.stats.methodOrphanCount, 0, "Production method graph must have 0 orphans");
  assert.ok(prod.stats.methodMinInDegree >= 2, "Production method graph must have minInDegree >= 2");
});

test("internal-link-engine (Suite 4): Future content automatically receives >= minInDegree incoming & K outgoing links", async () => {
  const { buildBalancedGraph } = await import("../src/lib/internal-link-engine.ts");

  const baseNodes = Array.from({ length: 18 }, (_, i) => ({
    id: `existing-${i}`,
    canonicalPath: `/tra-cuu-tu-dien/existing-${i}`,
    kind: "term",
    title: `Existing Term ${i}`,
    group: "causal",
    facets: ["causal", "econometrics"],
    titleText: `causal inference econometrics panel estimator ${i}`,
    tagText: "causal inference econometrics",
    summaryText: `Standard causal identification strategy number ${i}`,
    quality: 0.7,
  }));

  // Simulate adding a brand-new niche term in the future with zero manual backlinks
  const futureNicheTerm = {
    id: "quantum-econometric-bootstrap-2027",
    canonicalPath: "/tra-cuu-tu-dien/quantum-econometric-bootstrap-2027",
    kind: "term",
    title: "Quantum Econometric Bootstrap",
    group: "causal",
    facets: ["econometrics", "resampling"],
    titleText: "quantum econometric bootstrap resampling inference",
    tagText: "econometrics causal",
    summaryText: "A brand-new niche econometrics resampling method added in the future.",
    quality: 0.5,
  };

  const graph = buildBalancedGraph([...baseNodes, futureNicheTerm], {
    k: 5,
    minInDegree: 3,
    lambda: 2.2,
  });

  assert.equal(
    graph.adjacency[futureNicheTerm.id].length,
    5,
    "Future content must automatically receive K=5 outgoing related links"
  );
  assert.ok(
    graph.inDegree[futureNicheTerm.id] >= 3,
    `Future content must automatically receive >= 3 incoming links from older pages, got ${graph.inDegree[futureNicheTerm.id]}`
  );
  assert.equal(graph.stats.orphanCount, 0, "Adding future content must keep orphanCount === 0");
});

test("Dictionary backlinks exactly match the articles using each term", async () => {
  const { AI_RESEARCH_ARTICLES: articles, getArticlesForTerm } = await import("../src/lib/academy/ai-articles-data.ts");
  const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public/data/lexicon_index.json"), "utf8"));
  const expected = new Map();
  for (const article of articles) {
    for (const id of article.dictionarySlugs) {
      if (!expected.has(id)) expected.set(id, new Set());
      expected.get(id).add(article.slug);
    }
  }
  for (const { id } of terms) {
    const links = getArticlesForTerm(id);
    assert.deepEqual(links.map(a => a.slug), [...(expected.get(id) ?? [])], id);
    for (const a of links) {
      for (const lang of ["vi", "en", "zh"]) assert.ok(a.title[lang].trim(), a.slug + "/" + lang);
    }
  }
});

test("Academy articles: inline glossary coverage, link density, citation safety and related reading", async () => {
  const { AI_RESEARCH_ARTICLES: articles } = await import("../src/lib/academy/ai-articles-data.ts");
  const { expandArticle } = await import("../src/lib/academy/monographs/index.ts");
  const { planArticleLinks } = await import("../src/lib/academy/article-links.ts");
  const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public/data/lexicon_index.json"), "utf8"));
  const byId = new Map(terms.map(term => [term.id, term]));
  const incoming = new Set();
  for (const summary of articles) {
    const article = expandArticle(summary);
    const related = article.relatedArticleIds;
    assert.equal(related.length, 3);
    assert.equal(new Set(related).size, 3);
    for (const id of related) {
      assert.ok(id !== article.id && articles.some(other => other.id === id), id);
      incoming.add(id);
    }
    for (const slug of article.dictionarySlugs) {
      const term = byId.get(slug);
      assert.ok(term?.vietnamese && term.term && term.term_zh, slug);
    }
    for (const lang of ["vi", "en", "zh"]) {
      const found = [];
      for (const [p, hits] of planArticleLinks(article, lang)) {
        assert.ok(hits.length <= 2);
        let last = 0;
        for (const { slug, start, end } of hits) {
          assert.ok(start >= last && start < end && end <= p[lang].length);
          for (const ref of article.keyReferences) {
            const at = p[lang].indexOf(ref.cite);
            assert.ok(at < 0 || at >= end || at + ref.cite.length <= start, ref.cite);
          }
          found.push(slug);
          last = end;
        }
      }
      assert.equal(found.length, new Set(found).size);
      assert.deepEqual(found.sort(), [...article.dictionarySlugs].sort(), article.id + "/" + lang);
    }
  }
  assert.equal(incoming.size, articles.length, "Every article needs an incoming related link");
});

test("research-academy (/hoc-vien): 7 modules, 24 books + 12 OER, rubric=100, verified lexicon slugs & trilingual purity", async () => {
  const m1 = await import("../src/lib/academy/academy-types-roadmap.ts");
  const m2 = await import("../src/lib/academy/academy-books-data.ts");
  const m3 = await import("../src/lib/academy/academy-practice-data.ts");
  const m4 = await import("../src/lib/academy/academy-articles-anatomy-templates.ts");
  const m5 = await import("../src/lib/academy/bookshelf-storage.ts");
  const m6 = await import("../src/lib/academy/practice-problems-data.ts");
  const m7 = await import("../src/lib/academy/practice-arena-engine.ts");
  const m8 = await import("../src/lib/academy/ai-articles-data.ts");
  const m9 = await import("../src/lib/academy/q1-anatomy-enrichment.ts");
  const m10 = await import("../src/lib/academy/templates-viva-enrichment.ts");
  const { LMS_COURSE_JOIN_CODES } = await import("../src/lib/lms/courseCatalog.ts");

  assert.equal(m1.ACADEMY_SECTIONS.length, 7, "Must define 7 Academy subpages");
  assert.equal(m1.LEARNING_PATHS.length, 4, "Must define 4 staged learning paths");
  assert.ok(m1.ACADEMY_COURSES.length >= 6, "Expected >= 6 open interactive courses");
  assert.equal(m2.ACADEMY_BOOKS.length, 24, "Expected 24 canonical & open-access books");
  assert.equal(m2.OPEN_BOOK_REPOSITORIES.length, 12, "Expected 12 verified OER book repositories");
  assert.equal(m3.PRACTICE_MCQ_BANK.length, 20, "Expected 20 diagnostic MCQs");
  assert.equal(m3.REVIEWER2_FLAW_CASES.length, 8, "Expected 8 Reviewer-2 flaw cases");
  assert.equal(m3.METHODOLOGY_FLASHCARDS.length, 16, "Expected 16 flashcards");
  assert.equal(m6.RESEARCH_PROBLEM_TEMPLATES.length, 8, "Expected 8 seeded calculation problem templates");

  // Verify VNEconomics Practice Arena math: FSRS-6, Brier calibration, Wilson 95% CI, numeric parser, Mistake Vault & Term Matching
  const s1 = m7.fsrsNext(null, 3, 0);
  const s2 = m7.fsrsNext(s1, 3, 3);
  assert.ok(s2.stability > s1.stability, "FSRS-6 stability must grow after successful recall");
  assert.ok(m7.intervalFor(s2.stability) >= 1, "FSRS-6 interval must be >= 1 day");

  const cal = m7.computeCalibration([
    { qId: "q1", paradigm: "quantitative", kind: "mcq", ok: true, confidence: "sure", at: 1 },
    { qId: "q2", paradigm: "quantitative", kind: "mcq", ok: false, confidence: "sure", at: 2 },
  ]);
  assert.equal(cal.n, 2);
  assert.ok(cal.brier > 0 && cal.gap > 0, "Overconfident miss must yield positive Brier & gap");

  const ci = m7.wilsonInterval(8, 10);
  assert.ok(ci.lo > 0.45 && ci.hi < 0.96, "Wilson 95% CI for 8/10 must be well-formed");

  assert.equal(m7.numericCorrect(m7.parseNumberInput("0,625", true), 0.625, 3), true);
  assert.equal(m7.termMatches("cronbachs alpha", "Cronbach's Alpha"), true);
  assert.ok(m7.maskTerm("Check HTMT threshold < 0.85", "HTMT").includes("____"));

  const mk1 = m7.mistakeNext(0, true, 1000);
  assert.equal(mk1.resolved, false);
  assert.equal(mk1.stage, 1);
  const mk2 = m7.mistakeNext(1, true, 1000 + 4 * 86_400_000);
  assert.equal(mk2.resolved, true);

  for (const tpl of m6.RESEARCH_PROBLEM_TEMPLATES) {
    for (const lang of ["vi", "en", "zh"]) {
      const built = m6.buildResearchProblem(tpl.id, 123456, lang);
      assert.ok(built && Number.isFinite(built.answer) && built.prompt.length > 20);
      assert.ok(built.steps.length >= 2);
    }
  }
  assert.equal(m4.ACADEMY_ARTICLES.length, 8, "Expected 8 legacy methodology articles");
  assert.equal(m8.AI_ARTICLE_CATEGORIES.length, 6, "Expected 6 extensible AI research article categories");
  assert.ok(m8.AI_RESEARCH_ARTICLES.length >= 12, "Expected at least 12 AI-in-scientific-research pillar monographs");
  const artSlugs = new Set();
  for (const cat of m8.AI_ARTICLE_CATEGORIES) {
    const inCat = m8.AI_RESEARCH_ARTICLES.filter((a) => a.category === cat.id);
    assert.ok(inCat.length >= 2, `Category ${cat.id} must have >= 2 monographs`);
  }
  const { expandArticle } = await import("../src/lib/academy/monographs/index.ts");
  for (const summary of m8.AI_RESEARCH_ARTICLES) {
    const art = expandArticle(summary);
    assert.ok(art.abstract, "Missing monograph for " + art.slug);
    {
      const count = (s) => s.replace(/\([^()]*, (?:\d{4}[a-z]?|n\.d\.(?:-[a-z])?)\)/g, "")
        .split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
      const paragraphs = art.sections.flatMap(s => [s.leadAnswer, ...s.paragraphs]);
      const words = paragraphs.reduce((sum, p) => sum + count(p.vi), 0);
      assert.ok(words >= 3500 && words <= 6000, art.slug + " body " + words);
      assert.ok(count(art.abstract.vi) >= 150 && count(art.abstract.vi) <= 250);
      for (const p of [art.abstract, ...paragraphs]) {
        assert.ok(p.vi && p.zh && p.en && !/@\w+/.test(p.vi), art.slug);
        for (const lang of ["en", "zh"]) {
          for (const ref of art.keyReferences) {
            assert.equal(p[lang].includes(ref.cite), p.vi.includes(ref.cite),
              `${art.slug} (${lang}) citation in wrong paragraph: ${ref.cite}`);
          }
        }
      }
      const urls = new Set(art.keyReferences.map(r => r.url));
      assert.ok(urls.size >= 20 && urls.size <= 40 && urls.size === art.keyReferences.length);
    }
    assert.ok(!artSlugs.has(art.slug), `Duplicate AI article slug: ${art.slug}`);
    artSlugs.add(art.slug);
    assert.equal(m8.getAiArticleBySlug(art.slug)?.id, art.id);
    assert.ok(art.faq.length >= 3, `AI article ${art.slug} must have >= 3 FAQ items for AEO/FAQPage`);
    assert.ok(art.dictionarySlugs.length >= 3, `AI article ${art.slug} must link >= 3 lexicon slugs`);
    assert.ok(art.comparisonTable.rows.length >= 3, `AI article ${art.slug} must include comparison table`);
    const citations = art.keyReferences.map((ref) => ref.cite);
    assert.ok(citations.length && new Set(citations).size === citations.length, art.slug);
    assert.equal(new Set(art.sections.map((sec) => sec.id)).size, art.sections.length);
    for (const lang of ["vi", "en", "zh"]) {
      const body = art.sections.flatMap((sec) => [sec.leadAnswer, ...sec.paragraphs])
        .map((p) => p[lang]).join("\n");
      assert.ok(art.keywords[lang].split(",").length >= 5 && art.revisionNote[lang], art.slug);
      for (const ref of art.keyReferences) {
        assert.ok(ref.cite && ref.apa && ref.url?.startsWith("https://"), art.slug);
        // "null results" is a legitimate phrase in published research titles.
        assert.ok(!/\b(?:undefined|null(?! results\b))\b/.test(ref.apa), ref.apa);
        assert.ok(body.includes(ref.cite), `Unused citation ${ref.cite} in ${art.slug} (${lang})`);
      }
      for (const match of body.matchAll(/\(([^()]*, (?:\d{4}[a-z]?|n\.d\.(?:-[a-z])?))\)/g)) {
        for (const citation of match[1].split("; ")) {
          assert.ok(citations.includes(citation), `Missing reference ${citation} in ${art.slug} (${lang})`);
        }
      }
    }
  }
  assert.equal(m4.Q1_PAPER_ANATOMY_TRACKS.length, 4, "Expected 4 base Q1 paper anatomy tracks");
  assert.equal(m9.EXTENDED_Q1_ANATOMY_TRACKS.length, 6, "Expected 6 extended Q1 X-Ray anatomy genres");
  assert.equal(m9.EDITOR_15MIN_TRIAGE_STEPS.length, 5, "Expected 5 Editor-in-Chief 15-min triage checkpoints");
  for (const tr of m9.EXTENDED_Q1_ANATOMY_TRACKS) {
    assert.equal(tr.blocks.length, 6, `Q1 track ${tr.id} must have 6 IMRaD blocks`);
    assert.ok(tr.requiredExhibits.length >= 4, `Q1 track ${tr.id} must define >= 4 mandatory exhibits`);
    assert.ok(tr.proseDiffs.length >= 1, `Q1 track ${tr.id} must define Bad-vs-Good prose diffs`);
  }

  // Verify VNEconomics-inspired Personal Bookshelf Scholar Reader Rank tiers
  assert.equal(m5.calculateScholarReaderRank(0).level, 1);
  assert.equal(m5.calculateScholarReaderRank(80).level, 2);
  assert.equal(m5.calculateScholarReaderRank(250).level, 3);
  assert.equal(m5.calculateScholarReaderRank(500).level, 4);

  assert.equal(m10.ALL_ACADEMY_TEMPLATES.length, 9, "Expected 9 customizable research templates");
  assert.equal(m10.ALL_VIVA_DEFENSE_QA.length, 14, "Expected 14 Viva defense Q&As");
  assert.ok(
    m10.applyTemplatePlaceholders("Title: {{TITLE}} by {{AUTHOR}}", {
      title: "AI Trust",
      author: "Tung",
      target: "JBR",
      method: "SEM",
    }).includes("Title: AI Trust by Tung"),
    "Template placeholder interpolation must work",
  );
  const rubricSum = m4.PRE_SUBMISSION_RUBRIC.reduce((acc, r) => acc + r.weight, 0);
  assert.equal(rubricSum, 100, `Pre-submission rubric weights must total 100, got ${rubricSum}`);

  for (const q of m3.PRACTICE_MCQ_BANK) {
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }
  for (const fc of m3.REVIEWER2_FLAW_CASES) {
    assert.equal(fc.options.length, 3);
    assert.ok(fc.correctIndex >= 0 && fc.correctIndex < 3);
  }

  const litePath = path.join(WEB_ROOT, "public", "data", "lexicon_index.json");
  const indexIds = new Set(
    JSON.parse(fs.readFileSync(litePath, "utf8")).terms.map((t) => t.id)
  );
  const joinCodeSet = new Set(LMS_COURSE_JOIN_CODES);
  const vnRe =
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
  const cjkRe = /[\u4e00-\u9fff]/;

  // Verify every book slug lookup, LMS course bridge, Lab bridge, and localized title/author/publisher purity
  const bookIds = new Set();
  for (const book of m2.ACADEMY_BOOKS) {
    assert.ok(!bookIds.has(book.id), `Duplicate book slug: ${book.id}`);
    bookIds.add(book.id);
    assert.equal(m2.getAcademyBookBySlug(book.id)?.id, book.id);
    const courseCode = m2.getBookRelatedCourseCode(book);
    assert.ok(joinCodeSet.has(courseCode), `Unknown relatedCourseCode ${courseCode} on ${book.id}`);
    const labHref = m2.getBookRelatedLabHref(book);
    assert.ok(labHref.startsWith("/"), `Invalid relatedLabHref ${labHref} on ${book.id}`);

    for (const lang of ["vi", "en", "zh"]) {
      const t = m2.getBookDisplayTitle(book, lang);
      const a = m2.getBookDisplayAuthors(book, lang);
      const p = m2.getBookDisplayPublisher(book, lang);
      assert.ok(t.length > 3 && a.length > 2 && p.length > 2, `Empty localized display string on ${book.id} (${lang})`);
      if (lang === "vi") {
        assert.ok(!cjkRe.test(t) && !cjkRe.test(a) && !cjkRe.test(p), `VI contains CJK on book ${book.id}`);
      } else if (lang === "en") {
        assert.ok(!vnRe.test(t) && !cjkRe.test(t), `EN book title impure on ${book.id}: ${t}`);
        assert.ok(!vnRe.test(a) && !cjkRe.test(a), `EN book authors impure on ${book.id}: ${a}`);
        assert.ok(!vnRe.test(p) && !cjkRe.test(p), `EN book publisher impure on ${book.id}: ${p}`);
      } else if (lang === "zh") {
        assert.ok(!vnRe.test(t), `ZH book title contains VN on ${book.id}: ${t}`);
        assert.ok(!vnRe.test(a), `ZH book authors contains VN on ${book.id}: ${a}`);
        assert.ok(!vnRe.test(p), `ZH book publisher contains VN on ${book.id}: ${p}`);
      }
    }
    assert.ok(!vnRe.test(book.apaCitation) && !cjkRe.test(book.apaCitation), `APA citation must be pure ASCII/international on ${book.id}`);
    assert.ok(!vnRe.test(book.bibtex) && !cjkRe.test(book.bibtex), `BibTeX must be pure ASCII/international on ${book.id}`);
  }

  // A shared author–year citation can contain accents (e.g. Hernán).
  // Check the surrounding prose separately, retaining the original spelling in every locale.
  const articleCitations = m8.AI_RESEARCH_ARTICLES.map(article => article.keyReferences.map(r => r.cite));
  const verifyNode = (node, label) => {
    if (!node || typeof node !== "object") return;
    if (typeof node.vi === "string" && typeof node.en === "string" && typeof node.zh === "string") {
      assert.ok(!cjkRe.test(node.vi), `VI contains CJK at ${label}`);
      const index = label.match(/^ACADEMY\.m8\.articles\.(\d+)\.sections\./)?.[1];
      let { en, zh } = node;
      if (index !== undefined) {
        for (const cite of articleCitations[index]) {
          if (node.vi.includes(cite) && en.includes(cite) && zh.includes(cite)) {
            en = en.replaceAll(cite, "");
            zh = zh.replaceAll(cite, "");
          }
        }
      }
      assert.ok(!vnRe.test(en) && !cjkRe.test(node.en), `EN impure at ${label}: ${node.en}`);
      assert.ok(!vnRe.test(zh) && cjkRe.test(node.zh), `ZH impure at ${label}: ${node.zh}`);
    }
    if (typeof node.dictionarySlug === "string") {
      assert.ok(indexIds.has(node.dictionarySlug), `Missing slug ${node.dictionarySlug} at ${label}`);
    }
    if (Array.isArray(node.dictionarySlugs)) {
      for (const s of node.dictionarySlugs) {
        assert.ok(indexIds.has(s), `Missing slug ${s} at ${label}`);
      }
    }
    for (const [k, v] of Object.entries(node)) {
      verifyNode(v, `${label}.${k}`);
    }
  };

  verifyNode({ m1, m2, m3, m4, m6: m6.RESEARCH_PROBLEM_TEMPLATES, m7: { evidence: m7.PRACTICE_EVIDENCE, faq: m7.PRACTICE_ARENA_FAQ, conf: m7.CONFIDENCE_LABELS }, m8: { categories: m8.AI_ARTICLE_CATEGORIES, articles: m8.AI_RESEARCH_ARTICLES }, m9: { tracks: m9.EXTENDED_Q1_ANATOMY_TRACKS, triage: m9.EDITOR_15MIN_TRIAGE_STEPS }, m10: { templates: m10.EXTRA_ACADEMY_TEMPLATES, viva: m10.EXTRA_VIVA_DEFENSE_QA }, ranks: [0, 80, 250, 500].map(m5.calculateScholarReaderRank), statusLabels: m5.BOOK_STATUS_LABELS, tagLabels: m5.BOOK_NOTE_TAG_LABELS }, "ACADEMY");
});

test("vneconomics-lms-v2.2 (/hoc-vien/khoa-hoc): 12 open courses, rich parser, grading & trilingual purity", async () => {
  const {
    LMS_COURSE_JOIN_CODES,
    FOUNDATION_JOIN_CODES,
    getLmsCatalogCourses,
    getLmsCourseBundleSync,
    resolveJoinCode,
  } = await import("../src/lib/lms/courseCatalog.ts");
  const { parseRichBlocks, parseRichInline } = await import(
    "../src/lib/lms/lmsRichContentParser.ts"
  );
  const { computeWeightedCourseGrade, buildLmsCertificateCode } = await import(
    "../src/lib/lms/lmsHelpers.ts"
  );

  assert.equal(LMS_COURSE_JOIN_CODES.length, 12, "Must expose 12 LMS v2.2 open courses");
  assert.equal(resolveJoinCode("resm01"), "RESM01");
  assert.equal(resolveJoinCode("course-survey-pls-sem"), "Q1SEM1");

  // Rich Markdown Parser check
  const blocks = parseRichBlocks(
    "## 1. Heading\n\n> [!EXAMPLE] Worked Case\n> Value $R^2 = 0.64$\n\n| A | B |\n| --- | --- |\n| 1 | 2 |"
  );
  assert.equal(blocks.length, 3);
  assert.equal(blocks[0].type, "heading");
  assert.equal(blocks[1].type, "callout");
  assert.equal(blocks[2].type, "table");

  const inlines = parseRichInline("Test **bold** and $\\beta_1 \\ge 0$ link [Lab](/mo-phong)");
  assert.ok(inlines.some((n) => n.type === "bold"));
  assert.ok(inlines.some((n) => n.type === "math"));
  assert.ok(inlines.some((n) => n.type === "link"));

  // Certificate & Grade calculation check
  const certId = buildLmsCertificateCode("RESM01", "RV-2026", "u1");
  assert.match(certId, /^VNE-RESM01-[A-Z0-9]{6}$/);

  const litePath = path.join(WEB_ROOT, "public", "data", "lexicon_index.json");
  const indexIds = new Set(
    JSON.parse(fs.readFileSync(litePath, "utf8")).terms.map((t) => t.id)
  );
  const vnRe =
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
  const cjkRe = /[\u4e00-\u9fff]/;

  for (const lang of ["vi", "en", "zh"]) {
    const cat = getLmsCatalogCourses(lang);
    assert.equal(cat.length, 12);
  }

  for (const code of LMS_COURSE_JOIN_CODES) {
    for (const lang of ["vi", "en", "zh"]) {
      let dict = null;
      if (lang !== "vi" && FOUNDATION_JOIN_CODES.has(code)) {
        const p = path.join(WEB_ROOT, "public", "data", "lms-i18n", `${code}.${lang}.json`);
        assert.ok(fs.existsSync(p), `Missing translation JSON: ${p}`);
        dict = JSON.parse(fs.readFileSync(p, "utf8"));
      }
      const bundle = getLmsCourseBundleSync(code, lang, dict);
      assert.ok(bundle, `Bundle must exist for ${code} (${lang})`);
      assert.ok(bundle.modules.length >= 5, `${code} must have >= 5 modules`);
      assert.ok(bundle.items.length >= 8, `${code} must have >= 8 activities`);

      if (lang === "vi") {
        for (const s of bundle.lmsClass.dictionarySlugs || []) {
          assert.ok(indexIds.has(s), `Unknown class dictionary slug ${s} in ${code}`);
        }
        for (const it of bundle.items) {
          for (const s of it.dictionarySlugs || []) {
            assert.ok(indexIds.has(s), `Unknown item dictionary slug ${s} in ${code}/${it.id}`);
          }
        }
        // Verify full completion + passing quiz/assignment unlocks certificate
        const pmap = {};
        for (const it of bundle.items) {
          pmap[it.id] = {
            id: it.id,
            classId: bundle.lmsClass.id,
            itemId: it.id,
            studentId: "s1",
            status: "COMPLETED",
            score: 9,
            bestScore: 9,
            maxScore: 10,
            attemptsCount: 1,
            payload: {},
            completedAt: "2026-01-01",
            updatedAt: "2026-01-01",
          };
        }
        const g = computeWeightedCourseGrade(bundle.items, pmap, bundle.lmsClass.syllabus);
        assert.equal(g.certificateEligible, true, `${code} should grant certificate at 9/10 & 100%`);
        assert.equal(g.letterGrade, "A");
      }

      const scan = (obj, p = "") => {
        if (typeof obj === "string") {
          if (p.endsWith(".vi") && lang !== "vi") return;
          if (p.endsWith(".en") && lang !== "en") return;
          if (p.endsWith(".zh") && lang !== "zh") return;
          if (lang === "vi") {
            assert.ok(!cjkRe.test(obj), `[${code}.vi] CJK leak at ${p}`);
          } else if (lang === "en") {
            assert.ok(!vnRe.test(obj), `[${code}.en] VN leak at ${p}: ${obj.slice(0, 60)}`);
            assert.ok(!cjkRe.test(obj), `[${code}.en] CJK leak at ${p}: ${obj.slice(0, 60)}`);
          } else if (lang === "zh") {
            assert.ok(!vnRe.test(obj), `[${code}.zh] VN leak at ${p}: ${obj.slice(0, 60)}`);
          }
        } else if (Array.isArray(obj)) {
          obj.forEach((v, i) => scan(v, `${p}[${i}]`));
        } else if (obj && typeof obj === "object") {
          for (const [k, v] of Object.entries(obj)) scan(v, p ? `${p}.${k}` : k);
        }
      };
      scan(bundle);
    }
  }
});

test("Term ids are plain ASCII (other ids make the term page return 404)", () => {
  const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public/data/methodology_terms.json"), "utf8"));
  assert.deepEqual(terms.map((t) => t.id).filter((id) => !/^[A-Za-z0-9._-]+$/.test(id)), []);
});

test("Merged terms: old ids are gone and point to a term that exists", () => {
  const merged = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "src/data/merged-terms.json"), "utf8"));
  const { terms } = JSON.parse(fs.readFileSync(path.join(WEB_ROOT, "public/data/methodology_terms.json"), "utf8"));
  const ids = new Set(terms.map((t) => t.id));
  for (const [from, to] of Object.entries(merged)) {
    assert.ok(!ids.has(from), `${from} was merged but is still in the dictionary`);
    assert.ok(ids.has(to), `${from} redirects to ${to}, which does not exist`);
    assert.ok(!terms.some((t) => (t.related_terms || []).includes(from)), `a related term still points to ${from}`);
  }
});
