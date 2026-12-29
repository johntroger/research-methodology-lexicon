import type { SupportedLanguage } from "@/lib/i18n";
import type { FactorialAnalysisResult } from "@/lib/social-experiment-engine";

export interface MediationSensitivityResult {
  baselineAcme: number;
  rho: number;
  acmeAtRho: number;
  breakdownRhoStar: number;
  isRobust: boolean;
}

/**
 * Imai, Keele & Tingley (2010, Psychological Methods) Causal Mediation Sensitivity Analysis:
 * Simulates how unobserved error correlation rho between Mediator M and Outcome Y
 * erodes the estimated Average Causal Mediation Effect (ACME).
 */
export function computeMediationSensitivity(params: {
  simpleEffectB0: number;
  sd: number;
  rho: number;
}): MediationSensitivityResult {
  const baselineAcme = Math.max(0.15, Math.abs(params.simpleEffectB0) * 0.55);
  const scaleFactor = Math.max(0.6, params.sd * 1.15);
  const rho = Math.min(Math.max(params.rho, 0), 0.85);
  const acmeAtRho = baselineAcme - rho * scaleFactor;
  const breakdownRhoStar = Math.min(0.85, Math.max(0.05, baselineAcme / scaleFactor));

  return {
    baselineAcme,
    rho,
    acmeAtRho,
    breakdownRhoStar,
    isRobust: breakdownRhoStar >= 0.35,
  };
}

export function buildInteractionPlotSvg(params: {
  mode: "line" | "bar";
  mA0B0: number;
  mA1B0: number;
  mA0B1: number;
  mA1B1: number;
  ciHalfWidth: number;
  labelALow: string;
  labelAHigh: string;
  labelBLow: string;
  labelBHigh: string;
}): string {
  const { mode, mA0B0, mA1B0, mA0B1, mA1B1, ciHalfWidth } = params;
  const mapY = (val: number) =>
    215 - ((Math.min(Math.max(val, 1), 7) - 1) / 6) * 170;
  const ciPx = (ciHalfWidth / 6) * 170;

  const grid = [1, 2, 3, 4, 5, 6, 7]
    .map((tick) => {
      const y = mapY(tick).toFixed(1);
      return `<line x1="55" y1="${y}" x2="385" y2="${y}" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-opacity="0.55"/>
<text x="44" y="${(Number(y) + 4).toFixed(1)}" font-size="10" fill="#64748b" text-anchor="end">${tick}</text>`;
    })
    .join("\n");

  const yA0B0 = mapY(mA0B0);
  const yA1B0 = mapY(mA1B0);
  const yA0B1 = mapY(mA0B1);
  const yA1B1 = mapY(mA1B1);

  const body =
    mode === "line"
      ? `
  <line x1="120" y1="${yA0B0.toFixed(1)}" x2="315" y2="${yA1B0.toFixed(1)}" stroke="#0d9488" stroke-width="3"/>
  <line x1="120" y1="${(yA0B0 - ciPx).toFixed(1)}" x2="120" y2="${(yA0B0 + ciPx).toFixed(1)}" stroke="#0d9488" stroke-width="2"/>
  <circle cx="120" cy="${yA0B0.toFixed(1)}" r="5" fill="#0d9488"/>
  <line x1="315" y1="${(yA1B0 - ciPx).toFixed(1)}" x2="315" y2="${(yA1B0 + ciPx).toFixed(1)}" stroke="#0d9488" stroke-width="2"/>
  <circle cx="315" cy="${yA1B0.toFixed(1)}" r="5" fill="#0d9488"/>

  <line x1="120" y1="${yA0B1.toFixed(1)}" x2="315" y2="${yA1B1.toFixed(1)}" stroke="#4f46e5" stroke-width="3" stroke-dasharray="6 4"/>
  <line x1="120" y1="${(yA0B1 - ciPx).toFixed(1)}" x2="120" y2="${(yA0B1 + ciPx).toFixed(1)}" stroke="#4f46e5" stroke-width="2"/>
  <circle cx="120" cy="${yA0B1.toFixed(1)}" r="5" fill="#4f46e5"/>
  <line x1="315" y1="${(yA1B1 - ciPx).toFixed(1)}" x2="315" y2="${(yA1B1 + ciPx).toFixed(1)}" stroke="#4f46e5" stroke-width="2"/>
  <circle cx="315" cy="${yA1B1.toFixed(1)}" r="5" fill="#4f46e5"/>`
      : `
  <rect x="82" y="${yA0B0.toFixed(1)}" width="34" height="${(215 - yA0B0).toFixed(1)}" rx="4" fill="#0d9488" fill-opacity="0.85"/>
  <line x1="99" y1="${(yA0B0 - ciPx).toFixed(1)}" x2="99" y2="${(yA0B0 + ciPx).toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="122" y="${yA0B1.toFixed(1)}" width="34" height="${(215 - yA0B1).toFixed(1)}" rx="4" fill="#4f46e5" fill-opacity="0.85"/>
  <line x1="139" y1="${(yA0B1 - ciPx).toFixed(1)}" x2="139" y2="${(yA0B1 + ciPx).toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>

  <rect x="277" y="${yA1B0.toFixed(1)}" width="34" height="${(215 - yA1B0).toFixed(1)}" rx="4" fill="#0d9488" fill-opacity="0.85"/>
  <line x1="294" y1="${(yA1B0 - ciPx).toFixed(1)}" x2="294" y2="${(yA1B0 + ciPx).toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="317" y="${yA1B1.toFixed(1)}" width="34" height="${(215 - yA1B1).toFixed(1)}" rx="4" fill="#4f46e5" fill-opacity="0.85"/>
  <line x1="334" y1="${(yA1B1 - ciPx).toFixed(1)}" x2="334" y2="${(yA1B1 + ciPx).toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 260" width="430" height="260" font-family="Inter, system-ui, sans-serif">
  <rect width="430" height="260" fill="#f8fafc" rx="12"/>
  ${grid}
  ${body}
  <text x="120" y="242" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">${params.labelALow.slice(0, 22)}</text>
  <text x="315" y="242" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">${params.labelAHigh.slice(0, 22)}</text>
  <circle cx="70" cy="20" r="4" fill="#0d9488"/>
  <text x="80" y="24" font-size="10" font-weight="600" fill="#0f766e">B0: ${params.labelBLow.slice(0, 22)}</text>
  <circle cx="240" cy="20" r="4" fill="#4f46e5"/>
  <text x="250" y="24" font-size="10" font-weight="600" fill="#4338ca">B1: ${params.labelBHigh.slice(0, 22)}</text>
</svg>`;
}

export function buildApaAnovaMarkdownTable(
  analysis: FactorialAnalysisResult,
  lang: SupportedLanguage,
): string {
  const fmtP = (p: number) => (p < 0.001 ? "< .001" : p.toFixed(3).replace(/^0/, ""));
  const hdr =
    lang === "zh"
      ? "| 变异来源 / 简单效应对比 | 统计量 | p 值 | 效应量 / 95% CI |"
      : lang === "en"
        ? "| Source / Simple Contrast | Statistic | p | Effect Size / 95% CI |"
        : "| Nguồn phương sai / Đối chiếu | Thống kê | p | Kích thước hiệu ứng / 95% CI |";

  return `${hdr}
| :--- | :---: | :---: | :---: |
| Main Effect A | F(1, ${analysis.dfError}) = ${analysis.fA.toFixed(2)} | ${fmtP(analysis.pA)} | partial eta2 = ${analysis.eta2A.toFixed(3)} |
| Main Effect B | F(1, ${analysis.dfError}) = ${analysis.fB.toFixed(2)} | ${fmtP(analysis.pB)} | partial eta2 = ${analysis.eta2B.toFixed(3)} |
| **Interaction A x B** | **F(1, ${analysis.dfError}) = ${analysis.fInteraction.toFixed(2)}** | **${fmtP(analysis.pInteraction)}** | **partial eta2 = ${analysis.eta2Interaction.toFixed(3)}** |
| Simple A at B0 | t(${analysis.dfError}) = ${analysis.simpleA_at_B0.t.toFixed(2)} | ${fmtP(analysis.simpleA_at_B0.p)} | d = ${analysis.simpleA_at_B0.cohensD.toFixed(2)} [${analysis.simpleA_at_B0.ciLow.toFixed(2)}, ${analysis.simpleA_at_B0.ciHigh.toFixed(2)}] |
| Simple A at B1 | t(${analysis.dfError}) = ${analysis.simpleA_at_B1.t.toFixed(2)} | ${fmtP(analysis.simpleA_at_B1.p)} | d = ${analysis.simpleA_at_B1.cohensD.toFixed(2)} [${analysis.simpleA_at_B1.ciLow.toFixed(2)}, ${analysis.simpleA_at_B1.ciHigh.toFixed(2)}] |
| A-Priori Contrast [${analysis.plannedContrastWeights.join(",")}] | F(1, ${analysis.dfError}) = ${analysis.plannedContrastF.toFixed(2)} | ${fmtP(analysis.plannedContrastP)} | Residual F(2, ${analysis.dfError}) = ${analysis.plannedContrastResidualF.toFixed(2)}, p = ${fmtP(analysis.plannedContrastResidualP)}, q2 = ${(analysis.contrastUnexplainedQ2 * 100).toFixed(1)}% |`;
}
