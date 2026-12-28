import type { SupportedLanguage } from "@/lib/i18n";

export type StudioAccent =
  | "orange"
  | "violet"
  | "teal"
  | "sky"
  | "emerald"
  | "indigo";

export interface LocalizedText {
  vi: string;
  en: string;
  zh: string;
}

export interface StudioGlossaryPill {
  slug: string;
  label: string;
}

export interface StudioCodeSnippet {
  id: string;
  label: string;
  code: string;
}

export interface StudioRouterScenario {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  recommendedEstimator: LocalizedText;
  robustnessPair: LocalizedText;
  rationale: LocalizedText;
  pitfallWarning: LocalizedText;
  glossaryLinks?: StudioGlossaryPill[];
  codeSnippets: StudioCodeSnippet[];
}

export type AuditorFieldSpec =
  | {
      id: string;
      kind: "number";
      label: LocalizedText;
      unit?: string;
      min: number;
      max: number;
      step: number;
      defaultValue: number;
      benchmarkLabel: string;
      /** Evaluate numeric value into pass / warn / fail */
      evaluate: (val: number) => {
        status: "pass" | "warn" | "fail";
        note: LocalizedText;
      };
    }
  | {
      id: string;
      kind: "boolean";
      label: LocalizedText;
      defaultValue: boolean;
      benchmarkLabel: string;
      evaluate: (val: boolean) => {
        status: "pass" | "warn" | "fail";
        note: LocalizedText;
      };
    };

export interface StudioGovernanceRule {
  zone: "red" | "yellow" | "green";
  title: LocalizedText;
  detail: LocalizedText;
}

export interface StudioPromptStage {
  id: string;
  stageNum: string;
  title: LocalizedText;
  goal: LocalizedText;
  prompt: LocalizedText;
}

export interface MethodAiStudioConfig {
  methodSlug: string;
  accent: StudioAccent;
  eyebrow: LocalizedText;
  heading: LocalizedText;
  headerGlossary: StudioGlossaryPill[];
  tabLabels: {
    router: LocalizedText;
    auditor: LocalizedText;
    governance: LocalizedText;
    prompts: LocalizedText;
  };
  defaultTopic: LocalizedText;
  auditReportPrefix: string;
  auditReportTitle: LocalizedText;
  routerScenarios: StudioRouterScenario[];
  auditorFields: AuditorFieldSpec[];
  governanceRules: StudioGovernanceRule[];
  disclosureTemplate: LocalizedText;
  promptKit: StudioPromptStage[];
}

export function pickLang(lang: SupportedLanguage, text: LocalizedText): string {
  if (lang === "en") return text.en;
  if (lang === "zh") return text.zh;
  return text.vi;
}
