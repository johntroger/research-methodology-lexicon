/**
 * Unified 1-Paste Pre-Submission Q1 Manuscript Audit Engine (/ai-nghien-cuu/cam-nang):
 * Combines:
 *  1. In-Text Citation <-> Reference List Cross-Matcher (Orphan Citations & Uncited References)
 *  2. Statcheck APA 7th Statistical Consistency Engine
 *  3. Computational Stylometry (Burstiness CV, MATTR, AI Cliches, Overclaiming)
 *  4. Composite Q1 Pre-Submission Readiness Score (0-100, Grade A-D) & Markdown Report
 */

import {
  runStatcheckAudit,
  analyzeStylometry,
  type StatcheckReport,
  type StylometryResult,
} from "@/lib/ai-research-advanced-algorithms";

export interface CitationKey {
  key: string; // e.g. "kock_2018"
  display: string; // e.g. "Kock (2018)"
}

export interface ReferenceCrossCheckReport {
  inTextCitations: CitationKey[];
  referenceEntries: CitationKey[];
  matchedCount: number;
  orphanInText: CitationKey[]; // cited in body, missing from References
  uncitedReferences: CitationKey[]; // listed in References, never cited in body
}

export interface PreSubmissionAuditReport {
  readinessScore: number; // 0-100
  grade: "A" | "B" | "C" | "D";
  crossCheck: ReferenceCrossCheckReport;
  statcheck: StatcheckReport;
  stylometry: StylometryResult | null;
}

export const SAMPLE_FULL_MANUSCRIPT = `Prior PLS-SEM research recommends the inverse square root method for statistical power (Kock & Hadaya, 2018). Moreover, generative AI plays a pivotal role in reshaping social science workflows (Bail, 2024; Nguyen, 2025).
In our experiment, Hypothesis 1 was supported, t(48) = 2.64, p = .011, while the subgroup comparison showed t(48) = 1.72, p = .012.

References
Kock, N., & Hadaya, P. (2018). Minimum sample size estimation in PLS-SEM: The inverse square root and gamma-exponential methods. Information Systems Journal, 28(1), 227-261.
Bail, C. A. (2024). Can generative AI improve social science? PNAS, 121(21), e2314021121.
Smith, J. R. (2023). Uncited phantom reference left over from an earlier draft. Journal of Example Studies, 12(3), 45-60.`;

function normalizeSurname(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .toLowerCase();
}

export function crossCheckCitationsAndReferences(fullText: string): ReferenceCrossCheckReport {
  const refSplit = fullText.split(/\n\s*(?:References|Tài liệu tham khảo|参考文献)\s*\n/i);
  const body = refSplit[0] || "";
  const refBlock = refSplit.length > 1 ? refSplit.slice(1).join("\n") : "";

  const inTextMap = new Map<string, CitationKey>();
  // Narrative: Author (2020) or Author et al. (2020) or Author & Coauthor (2020)
  for (const m of body.matchAll(
    /\b([A-ZÀ-Ỹ][a-zà-ỹ'-]{1,22})(?:\s+(?:&|and|và)\s+[A-ZÀ-Ỹ][a-zà-ỹ'-]{1,22}|\s+et\s+al\.)?\s*\(\s*((?:19|20)\d{2}[a-z]?)\s*\)/g
  )) {
    const surname = normalizeSurname(m[1]);
    const year = m[2].slice(0, 4);
    if (surname.length >= 2) {
      const key = `${surname}_${year}`;
      if (!inTextMap.has(key)) inTextMap.set(key, { key, display: `${m[1]} (${year})` });
    }
  }
  // Parenthetical: (Author, 2020; Author & B, 2021)
  for (const par of body.matchAll(/\(([^()]{5,180})\)/g)) {
    const inner = par[1];
    for (const seg of inner.split(";")) {
      const m = seg.match(
        /([A-ZÀ-Ỹ][a-zà-ỹ'-]{1,22})(?:\s+(?:&|and|và)\s+[A-ZÀ-Ỹ][a-zà-ỹ'-]{1,22}|\s+et\s+al\.)?,\s*((?:19|20)\d{2}[a-z]?)/
      );
      if (m) {
        const surname = normalizeSurname(m[1]);
        const year = m[2].slice(0, 4);
        if (surname.length >= 2) {
          const key = `${surname}_${year}`;
          if (!inTextMap.has(key)) inTextMap.set(key, { key, display: `${m[1]} (${year})` });
        }
      }
    }
  }

  const refMap = new Map<string, CitationKey>();
  if (refBlock.trim()) {
    const refLines = refBlock
      .split(/\r?\n+/)
      .map((l) => l.trim())
      .filter((l) => l.length >= 15);
    for (const line of refLines) {
      const surnameMatch = line.match(/^([A-ZÀ-Ỹ][a-zà-ỹ'-]{1,22})/);
      const yearMatch = line.match(/\(\s*((?:19|20)\d{2})[a-z]?\s*\)/) || line.match(/\b((?:19|20)\d{2})\b/);
      if (surnameMatch && yearMatch) {
        const surname = normalizeSurname(surnameMatch[1]);
        const year = yearMatch[1];
        const key = `${surname}_${year}`;
        if (!refMap.has(key)) {
          refMap.set(key, { key, display: `${surnameMatch[1]} (${year})` });
        }
      }
    }
  }

  const inTextCitations = Array.from(inTextMap.values());
  const referenceEntries = Array.from(refMap.values());

  const orphanInText =
    referenceEntries.length > 0
      ? inTextCitations.filter((c) => !refMap.has(c.key))
      : [];
  const uncitedReferences =
    inTextCitations.length > 0
      ? referenceEntries.filter((r) => !inTextMap.has(r.key))
      : [];
  const matchedCount = inTextCitations.filter((c) => refMap.has(c.key)).length;

  return {
    inTextCitations,
    referenceEntries,
    matchedCount,
    orphanInText,
    uncitedReferences,
  };
}

export function runUnifiedPreSubmissionAudit(fullText: string): PreSubmissionAuditReport {
  const crossCheck = crossCheckCitationsAndReferences(fullText);
  const bodyOnly = fullText.split(/\n\s*(?:References|Tài liệu tham khảo|参考文献)\s*\n/i)[0] || fullText;
  const statcheck = runStatcheckAudit(bodyOnly);
  const stylometry = analyzeStylometry(bodyOnly);

  let score = 100;
  score -= statcheck.decisionErrors * 22;
  score -= statcheck.warnings * 6;
  score -= crossCheck.orphanInText.length * 10;
  score -= crossCheck.uncitedReferences.length * 6;
  if (stylometry) {
    if (stylometry.naturalnessScore < 65) score -= 12;
    else if (stylometry.naturalnessScore < 80) score -= 5;
  }

  const readinessScore = Math.max(10, Math.min(100, Math.round(score)));
  const grade: PreSubmissionAuditReport["grade"] =
    readinessScore >= 88 ? "A" : readinessScore >= 72 ? "B" : readinessScore >= 55 ? "C" : "D";

  return {
    readinessScore,
    grade,
    crossCheck,
    statcheck,
    stylometry,
  };
}

export function buildPreSubmissionReportMarkdown(report: PreSubmissionAuditReport): string {
  return [
    "# Q1 Pre-Submission Manuscript Audit Report",
    `- **Date:** ${new Date().toISOString().slice(0, 10)}`,
    `- **Submission Readiness Score:** **${report.readinessScore}/100 (Grade ${report.grade})**`,
    "",
    "## 1. In-Text Citation <-> Reference Cross-Check",
    `- In-text citations detected: ${report.crossCheck.inTextCitations.length}`,
    `- Reference entries detected: ${report.crossCheck.referenceEntries.length}`,
    `- Matched: ${report.crossCheck.matchedCount}`,
    `- Orphan Citations (cited in body, missing from References): ${report.crossCheck.orphanInText.map((c) => c.display).join(", ") || "None"}`,
    `- Uncited References (in References, not cited in body): ${report.crossCheck.uncitedReferences.map((c) => c.display).join(", ") || "None"}`,
    "",
    "## 2. Statcheck APA 7th Statistical Consistency",
    `- Consistent: ${report.statcheck.consistent} | APA/Rounding Warnings: ${report.statcheck.warnings} | Decision Errors: ${report.statcheck.decisionErrors}`,
    ...report.statcheck.findings.map((f) => `- \`${f.raw}\` -> **${f.status}**: ${f.noteEn}`),
    "",
    "## 3. Computational Stylometry",
    report.stylometry
      ? `- Naturalness Score: ${report.stylometry.naturalnessScore}/100 | Burstiness CV: ${report.stylometry.cv.toFixed(2)} | MATTR: ${report.stylometry.mattr.toFixed(2)} | Hedging/Overclaiming: ${report.stylometry.hedgingCount}/${report.stylometry.overclaimingCount}`
      : "- Insufficient prose for stylometry.",
    "",
    "---",
    "_Generated locally via Research Methodology Ecosystem · https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/cam-nang_",
  ].join("\n");
}
