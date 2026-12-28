/**
 * Advanced browser-local mathematical & NLP algorithms for /ai-nghien-cuu:
 *  1. Statcheck APA 7th Statistical Consistency Auditor (exact t, F, chi2, r, z p-values)
 *  2. Claim-to-Source Faithfulness & Negation-Flip Scorer (BM25/N-gram + Polarity + Numbers)
 *  3. Computational Stylometry & Burstiness Heatmap (CV, Burstiness B, MATTR, Hedging)
 *  4. Multi-Rater Reliability (Krippendorff's alpha, Fleiss' kappa, Shannon Entropy Adjudicator, n_val)
 *  5. LLM Corpus Batching, Token Cost & "Lost-in-the-Middle" Simulator + Python/R scripts
 */

import type { SupportedLanguage } from "@/lib/i18n";

/* ==========================================================================
 * EXACT PROBABILITY DISTRIBUTION HELPERS (ZERO EXTERNAL DEPS)
 * ========================================================================== */

function logGamma(z: number): number {
  const cof = [
    76.18009172947146, -86.50532032941677, 24.01409824083091,
    -1.231739572450155, 0.001208650973866179, -0.000005395239384953,
  ];
  let x = z;
  let y = z;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) ser += cof[j] / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

function betacf(a: number, b: number, x: number): number {
  const MAXIT = 200;
  const EPS = 3e-7;
  const FPMIN = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

/** Regularized incomplete beta function I_x(a, b) */
function betai(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(
    logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x)
  );
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betacf(a, b, x)) / a;
  }
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

/** Upper regularized incomplete gamma Q(a, x) for chi-square upper tail */
function gammq(a: number, x: number): number {
  if (x <= 0) return 1;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 3e-7) break;
    }
    return Math.max(0, Math.min(1, 1 - sum * Math.exp(-x + a * Math.log(x) - gln)));
  }
  let b = x + 1 - a;
  let c = 1 / 1e-30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 3e-7) break;
  }
  return Math.max(0, Math.min(1, Math.exp(-x + a * Math.log(x) - gln) * h));
}

function erfcApprox(x: number): number {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const ans =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t *
                              (-1.13520398 +
                                t *
                                  (1.48851587 +
                                    t * (-0.82215223 + t * 0.17087277))))))))
    );
  return x >= 0 ? ans : 2 - ans;
}

export function pValueTwoTailedT(tVal: number, df: number): number {
  if (df <= 0) return 1;
  const x = df / (df + tVal * tVal);
  return Math.max(0, Math.min(1, betai(df / 2, 0.5, x)));
}

export function pValueF(fVal: number, df1: number, df2: number): number {
  if (df1 <= 0 || df2 <= 0 || fVal <= 0) return 1;
  const x = df2 / (df2 + df1 * fVal);
  return Math.max(0, Math.min(1, betai(df2 / 2, df1 / 2, x)));
}

export function pValueChiSq(chi2: number, df: number): number {
  if (df <= 0 || chi2 <= 0) return 1;
  return gammq(df / 2, chi2 / 2);
}

export function pValueTwoTailedZ(z: number): number {
  return Math.max(0, Math.min(1, erfcApprox(Math.abs(z) / Math.SQRT2)));
}

export function pValueTwoTailedR(r: number, df: number): number {
  if (df <= 0 || Math.abs(r) >= 1) return Math.abs(r) >= 1 ? 0 : 1;
  const t = (Math.abs(r) * Math.sqrt(df)) / Math.sqrt(1 - r * r);
  return pValueTwoTailedT(t, df);
}

/* ==========================================================================
 * 1. STATCHECK APA 7TH STATISTICAL CONSISTENCY AUDITOR
 * ========================================================================== */

export interface StatcheckFinding {
  raw: string;
  testType: "t" | "F" | "chi2" | "r" | "z";
  statValue: number;
  dfText: string;
  reportedComparator: "=" | "<" | ">";
  reportedP: number;
  reportedPStr: string;
  computedP: number;
  status: "consistent" | "apa-or-rounding" | "decision-error";
  noteVi: string;
  noteEn: string;
  noteZh: string;
}

export interface StatcheckReport {
  findings: StatcheckFinding[];
  consistent: number;
  warnings: number;
  decisionErrors: number;
}

export const SAMPLE_STATCHECK_TEXT = `Hypothesis 1 was supported, showing a significant difference between treatment and control groups, t(48) = 2.64, p = .011.
However, in the subgroup comparison, the AI summary reported a significant effect, t(48) = 1.72, p = .012.
The ANOVA interaction was highly significant, F(2, 117) = 6.45, p = 0.000, while the chi-square independence test showed χ²(3, N = 240) = 9.82, p = .020.
Finally, correlation between trust and adoption was r(148) = .31, p < .001, and the Sobel test yielded z = 1.45, p = .031.`;

function formatP(p: number): string {
  if (p < 0.0001) return "< .0001";
  return p.toFixed(4).replace(/^0/, "");
}

function evaluateFinding(
  raw: string,
  testType: StatcheckFinding["testType"],
  statValue: number,
  dfText: string,
  comp: "=" | "<" | ">",
  reportedPStr: string,
  computedP: number
): StatcheckFinding {
  const reportedP = Number(reportedPStr);
  const reportedSig = comp === "<" ? reportedP <= 0.05 : comp === "=" ? reportedP < 0.05 : false;
  const computedSig = computedP < 0.05;
  const isZeroZero = comp === "=" && /^0?\.0{3,}$/.test(reportedPStr.trim());

  let inconsistent = false;
  if (comp === "=") {
    inconsistent = Math.abs(computedP - reportedP) > 0.006;
  } else if (comp === "<") {
    inconsistent = computedP >= reportedP + 0.002;
  } else {
    inconsistent = computedP <= reportedP - 0.002;
  }

  if (inconsistent && reportedSig !== computedSig) {
    return {
      raw,
      testType,
      statValue,
      dfText,
      reportedComparator: comp,
      reportedP,
      reportedPStr,
      computedP,
      status: "decision-error",
      noteVi: `LỖI ĐẢO NGƯỢC KẾT LUẬN: Báo cáo p ${comp} ${reportedPStr} (${reportedSig ? "có ý nghĩa" : "không có ý nghĩa"}), nhưng tính chính xác ra p = ${formatP(computedP)} (${computedSig ? "có ý nghĩa" : "KHÔNG có ý nghĩa ở α = .05"}).`,
      noteEn: `DECISION ERROR: Reported p ${comp} ${reportedPStr} (${reportedSig ? "significant" : "non-significant"}), but exact recomputation yields p = ${formatP(computedP)} (${computedSig ? "significant" : "NON-SIGNIFICANT at α = .05"}).`,
      noteZh: `显著性结论反转错误：正文报告 p ${comp} ${reportedPStr}（${reportedSig ? "显著" : "不显著"}），但精确复算为 p = ${formatP(computedP)}（α = .05 下${computedSig ? "显著" : "不显著"}）。`,
    };
  }

  if (isZeroZero) {
    return {
      raw,
      testType,
      statValue,
      dfText,
      reportedComparator: comp,
      reportedP,
      reportedPStr,
      computedP,
      status: "apa-or-rounding",
      noteVi: `Sai quy chuẩn APA 7th: Không viết p = ${reportedPStr}, hãy sửa thành p < .001 (p tính lại = ${formatP(computedP)}).`,
      noteEn: `APA 7th formatting violation: Report p < .001 instead of p = ${reportedPStr} (recomputed p = ${formatP(computedP)}).`,
      noteZh: `不符合 APA 7th 格式：不应写 p = ${reportedPStr}，应改为 p < .001（复算 p = ${formatP(computedP)}）。`,
    };
  }

  if (inconsistent) {
    return {
      raw,
      testType,
      statValue,
      dfText,
      reportedComparator: comp,
      reportedP,
      reportedPStr,
      computedP,
      status: "apa-or-rounding",
      noteVi: `Lệch làm tròn / trị số p: Báo cáo p ${comp} ${reportedPStr}, tính lại 2 phía = ${formatP(computedP)} (kiểm tra lại làm tròn hoặc kiểm định 1 phía).`,
      noteEn: `Rounding / p-value discrepancy: Reported p ${comp} ${reportedPStr} vs. two-tailed recomputed p = ${formatP(computedP)}.`,
      noteZh: `舍入或 p 值偏差：报告 p ${comp} ${reportedPStr}，双侧精确复算为 ${formatP(computedP)}（请核对舍入或是否单侧检验）。`,
    };
  }

  return {
    raw,
    testType,
    statValue,
    dfText,
    reportedComparator: comp,
    reportedP,
    reportedPStr,
    computedP,
    status: "consistent",
    noteVi: `Khớp toán học (p tính lại = ${formatP(computedP)}).`,
    noteEn: `Mathematically consistent (recomputed p = ${formatP(computedP)}).`,
    noteZh: `数学一致（复算 p = ${formatP(computedP)}）。`,
  };
}

export function runStatcheckAudit(text: string): StatcheckReport {
  const findings: StatcheckFinding[] = [];
  if (!text.trim()) {
    return { findings, consistent: 0, warnings: 0, decisionErrors: 0 };
  }

  // t(df) = val, p <=/> val
  for (const m of text.matchAll(
    /\bt\s*\(\s*(\d+(?:\.\d+)?)\s*\)\s*=\s*(-?\d+(?:\.\d+)?)\s*[,;]\s*p\s*(=|<|>)\s*(0?\.\d+)/gi
  )) {
    const df = Number(m[1]);
    const val = Number(m[2]);
    const comp = m[3] as "=" | "<" | ">";
    const pStr = m[4];
    findings.push(evaluateFinding(m[0], "t", val, `df=${df}`, comp, pStr, pValueTwoTailedT(val, df)));
  }

  // F(df1, df2) = val, p <=/> val
  for (const m of text.matchAll(
    /\bF\s*\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\)\s*=\s*(\d+(?:\.\d+)?)\s*[,;]\s*p\s*(=|<|>)\s*(0?\.\d+)/gi
  )) {
    const df1 = Number(m[1]);
    const df2 = Number(m[2]);
    const val = Number(m[3]);
    const comp = m[4] as "=" | "<" | ">";
    const pStr = m[5];
    findings.push(evaluateFinding(m[0], "F", val, `df=${df1},${df2}`, comp, pStr, pValueF(val, df1, df2)));
  }

  // χ²(df[, N=...]) = val, p <=/> val
  for (const m of text.matchAll(
    /(?:χ²|chi2|chi-square|x2)\s*\(\s*(\d+(?:\.\d+)?)(?:\s*,\s*N\s*=\s*\d+)?\s*\)\s*=\s*(\d+(?:\.\d+)?)\s*[,;]\s*p\s*(=|<|>)\s*(0?\.\d+)/gi
  )) {
    const df = Number(m[1]);
    const val = Number(m[2]);
    const comp = m[3] as "=" | "<" | ">";
    const pStr = m[4];
    findings.push(evaluateFinding(m[0], "chi2", val, `df=${df}`, comp, pStr, pValueChiSq(val, df)));
  }

  // r(df) = val, p <=/> val
  for (const m of text.matchAll(
    /\br\s*\(\s*(\d+)\s*\)\s*=\s*(-?(?:0?\.\d+|\d+(?:\.\d+)?))\s*[,;]\s*p\s*(=|<|>)\s*(0?\.\d+)/gi
  )) {
    const df = Number(m[1]);
    const val = Number(m[2]);
    const comp = m[3] as "=" | "<" | ">";
    const pStr = m[4];
    findings.push(evaluateFinding(m[0], "r", val, `df=${df}`, comp, pStr, pValueTwoTailedR(val, df)));
  }

  // z = val, p <=/> val
  for (const m of text.matchAll(
    /\bz\s*=\s*(-?\d+(?:\.\d+)?)\s*[,;]\s*p\s*(=|<|>)\s*(0?\.\d+)/gi
  )) {
    const val = Number(m[1]);
    const comp = m[2] as "=" | "<" | ">";
    const pStr = m[3];
    findings.push(evaluateFinding(m[0], "z", val, "Normal", comp, pStr, pValueTwoTailedZ(val)));
  }

  return {
    findings,
    consistent: findings.filter((f) => f.status === "consistent").length,
    warnings: findings.filter((f) => f.status === "apa-or-rounding").length,
    decisionErrors: findings.filter((f) => f.status === "decision-error").length,
  };
}

/* ==========================================================================
 * 2. CLAIM-TO-SOURCE FAITHFULNESS & NEGATION-FLIP SCORER
 * ========================================================================== */

export interface ClaimFaithfulnessResult {
  score: number;
  verdict: "faithful" | "caution" | "misattributed";
  conceptCoveragePct: number;
  matchedTerms: string[];
  unmatchedNumbers: string[];
  polarityFlipDetected: boolean;
  polarityDetailVi: string;
  polarityDetailEn: string;
  polarityDetailZh: string;
}

const STOPWORDS = new Set([
  "the", "and", "for", "that", "with", "from", "this", "have", "were", "their", "which",
  "into", "also", "more", "than", "such", "when", "they", "these", "been", "show", "shows",
  "study", "paper", "research", "results", "findings", "cua", "trong", "cho", "rang", "nhung",
  "duoc", "cac", "mot", "nhieu", "theo", "nghien", "cuu", "ket", "qua",
]);

function tokenizeMeaningful(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9à-ỹ\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
}

const POSITIVE_CUES = /\b(supports?|confirms?|validates?|recommends?|sufficient|accurate|improves?|increases?|positive|significant|đồng tình|khẳng định|ủng hộ|đủ chính xác|cải thiện|tăng|tích cực)\b/i;
const NEGATIVE_CUES = /\b(rejects?|refutes?|fails?|insufficient|inaccurate|underestimates?|overestimates?|not recommended|no significant|discourages?|bác bỏ|phủ nhận|không đủ|đánh giá quá thấp|không khuyến nghị|không có ý nghĩa|tránh)\b/i;

export function scoreClaimFaithfulness(
  claim: string,
  sourceText: string
): ClaimFaithfulnessResult | null {
  if (!claim.trim() || !sourceText.trim()) return null;

  const claimTokens = Array.from(new Set(tokenizeMeaningful(claim)));
  const sourceTokenSet = new Set(tokenizeMeaningful(sourceText));
  const matchedTerms = claimTokens.filter((t) => sourceTokenSet.has(t));
  const conceptCoveragePct =
    claimTokens.length > 0 ? Math.round((matchedTerms.length / claimTokens.length) * 100) : 0;

  // Numeric anchor check (ignore 4-digit years 1900-2029)
  const extractNums = (txt: string) =>
    (txt.match(/\b\d+(?:\.\d+)?%?\b/g) || []).filter((n) => !/^(19\d{2}|20[0-2]\d)$/.test(n));
  const claimNums = Array.from(new Set(extractNums(claim)));
  const sourceNums = new Set(extractNums(sourceText));
  const unmatchedNumbers = claimNums.filter((n) => !sourceNums.has(n));

  // Polarity / Negation flip check
  const claimPos = POSITIVE_CUES.test(claim);
  const claimNeg = NEGATIVE_CUES.test(claim);
  const srcPos = POSITIVE_CUES.test(sourceText);
  const srcNeg = NEGATIVE_CUES.test(sourceText);

  const polarityFlipDetected =
    (claimPos && !claimNeg && srcNeg && !srcPos) ||
    (claimNeg && !claimPos && srcPos && !srcNeg);

  let score = Math.min(100, Math.round(conceptCoveragePct * 1.15));
  if (polarityFlipDetected) score = Math.max(5, score - 50);
  if (unmatchedNumbers.length > 0) score = Math.max(10, score - unmatchedNumbers.length * 15);

  const verdict: ClaimFaithfulnessResult["verdict"] =
    polarityFlipDetected || score < 40
      ? "misattributed"
      : score < 70 || unmatchedNumbers.length > 0
        ? "caution"
        : "faithful";

  return {
    score,
    verdict,
    conceptCoveragePct,
    matchedTerms: matchedTerms.slice(0, 12),
    unmatchedNumbers,
    polarityFlipDetected,
    polarityDetailVi: polarityFlipDetected
      ? "CẢNH BÁO ĐẢO CHIỀU LUẬN ĐIỂM: Câu trích dẫn mang sắc thái ngược lại (khẳng định ↔ phủ định/bác bỏ) so với văn bản gốc!"
      : "Không phát hiện đảo chiều khẳng định–phủ định giữa câu trích dẫn và văn bản gốc.",
    polarityDetailEn: polarityFlipDetected
      ? "POLARITY FLIP ALERT: Your claim asserts the opposite stance (affirmative vs. refuting/negative) of the source text!"
      : "No direct affirmative–negative polarity contradiction detected.",
    polarityDetailZh: polarityFlipDetected
      ? "极性反转警报：您的引述立场与原文（肯定 ↔ 否定/反驳）相反！"
      : "未检测到明显的肯定/否定极性反转。",
  };
}

/* ==========================================================================
 * 3. COMPUTATIONAL STYLOMETRY & BURSTINESS HEATMAP
 * ========================================================================== */

export interface SentenceHeatItem {
  text: string;
  wordCount: number;
  flags: ("uniform" | "cliche" | "overclaim" | "grounded")[];
}

export interface StylometryResult {
  wordCount: number;
  sentenceCount: number;
  meanSentenceLen: number;
  sdSentenceLen: number;
  cv: number;
  burstinessB: number;
  mattr: number;
  hedgingCount: number;
  overclaimingCount: number;
  evidenceAnchors: number;
  naturalnessScore: number;
  sentences: SentenceHeatItem[];
}

export const SAMPLE_AI_STYLE_TEXT = `In today's rapidly evolving digital landscape, generative artificial intelligence plays a pivotal role in reshaping marketing research. Furthermore, this groundbreaking technology seamlessly transforms how scholars delve into complex consumer datasets. Moreover, our findings undeniably prove that algorithmic tools revolutionize academic productivity across all industries. Notably, the tapestry of modern methodology demonstrates unprecedented efficiency in every organizational context.`;

const AI_CLICHE_RE = /\b(delve into|tapestry|testament to|pivotal role|rapidly evolving|groundbreaking|seamlessly|unprecedented|in today's|furthermore,|moreover,|notably,|landscape)\b/i;
const OVERCLAIM_RE = /\b(undeniably|proves? that|proves? conclusively|always|never fails|revolutionize|all industries|every organizational|hoàn toàn chứng minh|chắc chắn 100%)\b/i;
const HEDGING_RE = /\b(suggests?|indicates?|may|might|appears? to|consistent with|under these conditions|potentially|tends? to|gợi ý|cho thấy|có thể|trong phạm vi)\b/i;
const EVIDENCE_RE = /(\(\d{4}\)|et al\.|p\s*[<=>]\s*0?\.\d+|n\s*=\s*\d+|\d+(?:\.\d+)?%)/i;

export function analyzeStylometry(text: string): StylometryResult | null {
  const clean = text.trim();
  if (!clean) return null;

  const rawSentences = clean
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
  if (rawSentences.length === 0) return null;

  const words = clean
    .toLowerCase()
    .replace(/[^a-z0-9à-ỹ\s'-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;
  if (wordCount < 5) return null;

  const lengths = rawSentences.map((s) => s.split(/\s+/).filter(Boolean).length);
  const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
  const variance =
    lengths.reduce((acc, l) => acc + Math.pow(l - mean, 2), 0) / Math.max(1, lengths.length);
  const sd = Math.sqrt(variance);
  const cv = mean > 0 ? sd / mean : 0;
  const burstinessB = sd + mean > 0 ? (sd - mean) / (sd + mean) : 0;

  // MATTR (Moving-Average Type-Token Ratio, window = 25)
  const win = Math.min(25, words.length);
  let mattrSum = 0;
  const windows = words.length - win + 1;
  for (let i = 0; i < windows; i++) {
    const slice = words.slice(i, i + win);
    mattrSum += new Set(slice).size / win;
  }
  const mattr = mattrSum / Math.max(1, windows);

  let hedgingCount = 0;
  let overclaimingCount = 0;
  let evidenceAnchors = 0;
  let clicheCount = 0;

  const sentences: SentenceHeatItem[] = rawSentences.map((s, idx) => {
    const wc = lengths[idx];
    const flags: SentenceHeatItem["flags"] = [];
    if (AI_CLICHE_RE.test(s)) {
      flags.push("cliche");
      clicheCount++;
    }
    if (OVERCLAIM_RE.test(s)) {
      flags.push("overclaim");
      overclaimingCount++;
    }
    if (HEDGING_RE.test(s)) hedgingCount++;
    if (EVIDENCE_RE.test(s)) {
      flags.push("grounded");
      evidenceAnchors++;
    }
    if (lengths.length >= 3 && cv < 0.24 && Math.abs(wc - mean) <= 3) {
      flags.push("uniform");
    }
    return { text: s, wordCount: wc, flags };
  });

  // Composite Naturalness & Q1 Calibration Score (0-100)
  let score = 55;
  score += Math.min(25, Math.round(cv * 50)); // reward natural sentence rhythm
  score += Math.min(15, Math.round((mattr - 0.5) * 40));
  score += Math.min(10, evidenceAnchors * 4 + hedgingCount * 3);
  score -= clicheCount * 10 + overclaimingCount * 12;
  const naturalnessScore = Math.max(5, Math.min(100, score));

  return {
    wordCount,
    sentenceCount: rawSentences.length,
    meanSentenceLen: mean,
    sdSentenceLen: sd,
    cv,
    burstinessB,
    mattr,
    hedgingCount,
    overclaimingCount,
    evidenceAnchors,
    naturalnessScore,
    sentences,
  };
}

/* ==========================================================================
 * 4. MULTI-RATER RELIABILITY: KRIPPENDORFF'S ALPHA, FLEISS' KAPPA & ENTROPY
 * ========================================================================== */

export interface DisagreementRow {
  rowIndex: number;
  labels: string[];
  entropy: number;
  majorityLabel: string;
}

export interface MultiRaterResult {
  nItems: number;
  nRaters: number;
  raterNames: string[];
  categories: string[];
  missingCells: number;
  krippendorffAlpha: number;
  fleissKappa: number | null;
  completeRowsForFleiss: number;
  recommendedValN: number;
  topDisagreements: DisagreementRow[];
  methodsText: Record<SupportedLanguage, string>;
}

export const SAMPLE_MULTI_RATER_CSV = `Human1,Human2,Claude,Gemini
Positive,Positive,Positive,Positive
Negative,Negative,Negative,Negative
Neutral,Positive,Neutral,Positive
Positive,Positive,Positive,Positive
Negative,Neutral,Negative,-
Positive,Positive,Positive,Positive
Neutral,Neutral,Neutral,Neutral
Negative,Negative,Neutral,Negative
Positive,Neutral,Negative,Positive
Neutral,Neutral,Neutral,Neutral
Positive,Positive,Positive,Positive
Negative,Negative,Negative,Negative`;

export function computeMultiRaterReliability(raw: string): MultiRaterResult | null {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 3) return null;

  const splitRow = (line: string) => line.split(/[,\t;]+/).map((s) => s.trim());
  const firstParts = splitRow(lines[0]);
  const hasHeader = firstParts.some((c) => /^(human|coder|rater|claude|gemini|gpt|llm|ai)/i.test(c));
  const raterNames = hasHeader
    ? firstParts
    : firstParts.map((_, i) => `Rater_${i + 1}`);
  const dataLines = hasHeader ? lines.slice(1) : lines;
  const nRaters = raterNames.length;
  if (nRaters < 2 || dataLines.length < 2) return null;

  const isMissing = (v: string) => !v || v === "-" || v.toUpperCase() === "NA" || v === "?";

  let missingCells = 0;
  const catSet = new Set<string>();
  const rows: (string | null)[][] = [];

  for (const line of dataLines) {
    const parts = splitRow(line);
    const row: (string | null)[] = [];
    for (let j = 0; j < nRaters; j++) {
      const val = parts[j] ?? "";
      if (isMissing(val)) {
        row.push(null);
        missingCells++;
      } else {
        row.push(val);
        catSet.add(val);
      }
    }
    if (row.filter(Boolean).length >= 2) rows.push(row);
  }

  const categories = Array.from(catSet).sort();
  if (rows.length < 2 || categories.length < 2) return null;

  // Krippendorff's alpha (nominal metric)
  let totalPairable = 0;
  let observedDisagreementSum = 0;
  const catTotals = new Map<string, number>();

  for (const row of rows) {
    const valid = row.filter((v): v is string => v !== null);
    const mu = valid.length;
    if (mu < 2) continue;
    totalPairable += mu;
    const counts = new Map<string, number>();
    for (const v of valid) {
      counts.set(v, (counts.get(v) || 0) + 1);
      catTotals.set(v, (catTotals.get(v) || 0) + 1);
    }
    let concordantPairs = 0;
    for (const c of counts.values()) concordantPairs += c * (c - 1);
    const totalPairs = mu * (mu - 1);
    const discordantPairs = totalPairs - concordantPairs;
    observedDisagreementSum += discordantPairs / (mu - 1);
  }

  const Do = totalPairable > 0 ? observedDisagreementSum / totalPairable : 0;
  let expectedConcordant = 0;
  for (const nc of catTotals.values()) expectedConcordant += nc * (nc - 1);
  const De =
    totalPairable > 1 ? 1 - expectedConcordant / (totalPairable * (totalPairable - 1)) : 1;
  const krippendorffAlpha = De > 1e-9 ? 1 - Do / De : 1;

  // Fleiss' kappa (on complete rows only)
  const completeRows = rows.filter((r) => r.every((v) => v !== null)) as string[][];
  let fleissKappa: number | null = null;
  if (completeRows.length >= 2) {
    const N = completeRows.length;
    const n = nRaters;
    const pj = new Map<string, number>();
    let sumPi = 0;
    for (const r of completeRows) {
      const counts = new Map<string, number>();
      for (const v of r) {
        counts.set(v, (counts.get(v) || 0) + 1);
        pj.set(v, (pj.get(v) || 0) + 1);
      }
      let sq = 0;
      for (const c of counts.values()) sq += c * c;
      sumPi += (sq - n) / (n * (n - 1));
    }
    const Pbar = sumPi / N;
    let Pe = 0;
    for (const total of pj.values()) {
      const p = total / (N * n);
      Pe += p * p;
    }
    fleissKappa = Math.abs(1 - Pe) > 1e-9 ? (Pbar - Pe) / (1 - Pe) : 1;
  }

  // Shannon Entropy Disagreement Ranker
  const disagreements: DisagreementRow[] = [];
  rows.forEach((r, idx) => {
    const valid = r.filter((v): v is string => v !== null);
    const counts = new Map<string, number>();
    for (const v of valid) counts.set(v, (counts.get(v) || 0) + 1);
    if (counts.size > 1) {
      let H = 0;
      let maj = valid[0];
      let majC = 0;
      for (const [lbl, c] of counts.entries()) {
        const p = c / valid.length;
        H -= p * Math.log2(p);
        if (c > majC) {
          majC = c;
          maj = lbl;
        }
      }
      disagreements.push({
        rowIndex: idx + 1,
        labels: r.map((v) => v ?? "—"),
        entropy: H,
        majorityLabel: maj,
      });
    }
  });
  disagreements.sort((a, b) => b.entropy - a.entropy);

  // Recommended manual validation sample size for ±0.05 CI around observed alpha (Cantor approx)
  const kEst = Math.max(0.5, Math.min(0.95, krippendorffAlpha));
  const recommendedValN = Math.max(
    50,
    Math.ceil((1.96 * 1.96 * (1 - kEst * kEst)) / (0.05 * 0.05 * 4))
  );

  const aStr = krippendorffAlpha.toFixed(3);
  const fStr = fleissKappa !== null ? fleissKappa.toFixed(3) : "N/A";

  return {
    nItems: rows.length,
    nRaters,
    raterNames,
    categories,
    missingCells,
    krippendorffAlpha,
    fleissKappa,
    completeRowsForFleiss: completeRows.length,
    recommendedValN,
    topDisagreements: disagreements.slice(0, 6),
    methodsText: {
      vi: `Quy trình mã hóa tam giác đa nguồn (${nRaters} mã hóa viên/mô hình: ${raterNames.join(", ")}) trên tập kiểm định n = ${rows.length} đơn vị (${categories.length} nhãn) đạt độ tin cậy Krippendorff's α = ${aStr}${fleissKappa !== null ? ` và Fleiss' κ = ${fStr} (n_đủ = ${completeRows.length})` : ""}. ${disagreements.length} ca bất đồng có entropy cao nhất đã được phân xử thủ công.`,
      en: `Triangulated multi-rater coding across ${nRaters} coders/models (${raterNames.join(", ")}) on n = ${rows.length} validation items (${categories.length} categories) achieved Krippendorff's α = ${aStr}${fleissKappa !== null ? ` and Fleiss' κ = ${fStr} (complete n = ${completeRows.length})` : ""}. The ${disagreements.length} highest-entropy disagreement cases were resolved via human adjudication.`,
      zh: `跨 ${nRaters} 位编码员/模型（${raterNames.join("、")}）在 n = ${rows.length} 条验证样本（${categories.length} 个类别）上的三角交叉编码显示：Krippendorff's α = ${aStr}${fleissKappa !== null ? `，Fleiss' κ = ${fStr}（完整样本 n = ${completeRows.length}）` : ""}。针对 ${disagreements.length} 条高熵分歧样本已由人工专家完成仲裁。`,
    },
  };
}

/* ==========================================================================
 * 5. LLM CORPUS BATCHING, TOKEN COST & "LOST-IN-THE-MIDDLE" SIMULATOR
 * ========================================================================== */

export interface LlmModelSpec {
  id: string;
  name: string;
  inputPer1M: number; // USD
  outputPer1M: number; // USD
  rpmLimit: number;
  contextK: number;
}

export const LLM_PRICING_MODELS: LlmModelSpec[] = [
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", inputPer1M: 0.15, outputPer1M: 0.6, rpmLimit: 60, contextK: 1000 },
  { id: "gpt-4o-mini", name: "GPT-4o mini", inputPer1M: 0.15, outputPer1M: 0.6, rpmLimit: 60, contextK: 128 },
  { id: "deepseek-v3", name: "DeepSeek V3", inputPer1M: 0.27, outputPer1M: 1.1, rpmLimit: 60, contextK: 64 },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", inputPer1M: 1.25, outputPer1M: 10.0, rpmLimit: 30, contextK: 1000 },
  { id: "claude-3.7-sonnet", name: "Claude 3.7 Sonnet", inputPer1M: 3.0, outputPer1M: 15.0, rpmLimit: 40, contextK: 200 },
  { id: "gpt-4o", name: "GPT-4o", inputPer1M: 2.5, outputPer1M: 10.0, rpmLimit: 40, contextK: 128 },
];

export interface BatchSimParams {
  modelId: string;
  numItems: number;
  avgWordsPerItem: number;
  systemPromptTokens: number;
  outputTokensPerItem: number;
  batchSize: number;
}

export interface BatchSimResult {
  model: LlmModelSpec;
  totalRequests: number;
  tokensPerRequest: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  estimatedCostUsd: number;
  estimatedMinutes: number;
  attentionRetentionPct: number; // Liu et al. (2024) Lost-in-the-Middle curve
  optimalBatchSize: number;
  validationSampleN: number;
  pythonScript: string;
}

export function simulateLlmBatching(p: BatchSimParams): BatchSimResult {
  const model = LLM_PRICING_MODELS.find((m) => m.id === p.modelId) ?? LLM_PRICING_MODELS[0];
  const n = Math.max(10, p.numItems);
  const batch = Math.max(1, Math.min(100, p.batchSize));
  const itemTokens = Math.round(p.avgWordsPerItem * 1.35);
  const totalRequests = Math.ceil(n / batch);
  const tokensPerRequest = p.systemPromptTokens + batch * itemTokens;
  const totalInputTokens = totalRequests * p.systemPromptTokens + n * itemTokens;
  const totalOutputTokens = n * p.outputTokensPerItem;

  const estimatedCostUsd =
    (totalInputTokens / 1_000_000) * model.inputPer1M +
    (totalOutputTokens / 1_000_000) * model.outputPer1M;

  const estimatedMinutes = Math.max(0.1, totalRequests / Math.max(1, model.rpmLimit));

  // Empirical Lost-in-the-Middle retention approximation (drops steeply past batch ~15-20 or >16k tokens/req)
  const batchPenalty = batch <= 5 ? 0 : Math.min(28, (batch - 5) * 0.65);
  const ctxPenalty = tokensPerRequest > 12000 ? Math.min(18, ((tokensPerRequest - 12000) / 4000) * 3.5) : 0;
  const attentionRetentionPct = Math.max(52, Math.round(98 - batchPenalty - ctxPenalty));

  const optimalBatchSize = itemTokens > 350 ? 5 : itemTokens > 150 ? 10 : 15;
  const validationSampleN = Math.min(n, Math.max(100, Math.min(384, Math.ceil(n * 0.15))));

  const pythonScript = `# Safe Resumable LLM Batch Coding Script (${model.name})
# Recommended batch_size=${optimalBatchSize} (guards against Lost-in-the-Middle, Liu et al. 2024)
import json, time
from pathlib import Path

BATCH_SIZE = ${batch}
CHECKPOINT = Path("coding_checkpoint.jsonl")

def run_batched_coding(items, call_llm_fn):
    done_ids = set()
    if CHECKPOINT.exists():
        for line in CHECKPOINT.read_text(encoding="utf-8").splitlines():
            done_ids.add(json.loads(line)["id"])
    pending = [x for x in items if x["id"] not in done_ids]
    with CHECKPOINT.open("a", encoding="utf-8") as f:
        for i in range(0, len(pending), BATCH_SIZE):
            chunk = pending[i : i + BATCH_SIZE]
            preds = call_llm_fn(chunk)  # enforce JSON schema + temperature=0.0
            for row in preds:
                f.write(json.dumps(row, ensure_ascii=False) + "\\n")
            f.flush()
            time.sleep(${(60 / Math.max(1, model.rpmLimit)).toFixed(2)})  # respect RPM=${model.rpmLimit}
`;

  return {
    model,
    totalRequests,
    tokensPerRequest,
    totalInputTokens,
    totalOutputTokens,
    estimatedCostUsd,
    estimatedMinutes,
    attentionRetentionPct,
    optimalBatchSize,
    validationSampleN,
    pythonScript,
  };
}
