/**
 * Verified mapping from /mo-phong methodology concepts to exact dictionary slugs
 * in public/data/lexicon_index.json (/tra-cuu-tu-dien/<slug>).
 * Terms without a dedicated slug fall back to /tra-cuu-tu-dien?q=<query>.
 */

export interface GlossaryRef {
  slug?: string;
  searchQuery?: string;
}

export const SIMULATION_GLOSSARY: Record<string, GlossaryRef> = {
  // 3 Tracks
  qualitative: { slug: "qualitative-research" },
  quantitative: { slug: "quantitative-research" },
  mixed: { slug: "pragmatism" },

  // 7 Variable Types
  "independent-var": { slug: "independent-variables" },
  "dependent-var": { slug: "dependent-variable" },
  "mediating-var": { slug: "mediating-variable" },
  "moderating-var": { slug: "moderator" },
  "control-var": { slug: "control-variable" },
  "confounding-var": { slug: "confounding-variable" },
  "instrumental-var": { slug: "independent-variable-instrumental-variable" },

  // Step 2A & 2B: Literature Review Strategies & Research Gap
  systematic: { slug: "preferred-reporting-items-for-systematic-reviews-and-meta-analyses" },
  scoping: { slug: "scoping-review" },
  "meta-analysis": { slug: "fixed-effect-vs-random-effects-meta-analysis" },
  bibliometric: { slug: "bibliometric-analysis" },
  integrative: { slug: "integrative-review" },
  narrative: { slug: "narrative-review" },
  critical: { slug: "critical-review" },
  adhoc: { slug: "preferred-reporting-items-for-systematic-reviews-and-meta-analyses" },
  "research-gap": { slug: "research-gap" },

  // Step 3: 8 Qualitative Designs
  grounded: { slug: "grounded-theory" },
  phenomenology: { slug: "phenomenology" },
  "case-study": { slug: "case-study" },
  ethnography: { slug: "ethnography" },
  "narrative-design": { slug: "narrative-research" },
  "thematic-content": { slug: "thematic-analysis" },
  "focus-delphi": { slug: "delphi-technique" },
  "action-research": { slug: "action-research" },

  // Step 3: Quantitative & Mixed Designs
  "pls-mediation": { slug: "sem-pls" },
  moderation: { slug: "phan-tich-dieu-tiet-nang-cao" },
  experiment: { slug: "experimental-design" },
  "exploratory-seq": { slug: "exploratory-sequential-design" },
  "explanatory-seq": { slug: "explanatory-sequential-design" },
  convergent: { slug: "convergent-design" },

  // Step 3-5: Rigor, Instruments, Ethics & Sampling
  preregistration: { slug: "preregistration" },
  harking: { slug: "harking-hypothesizing-after-results-are-known" },
  triangulation: { slug: "triangulation" },
  "member-checking": { slug: "member-checking" },
  likert: { slug: "likert-scale" },
  "pilot-test": { slug: "pilot-test" },
  "informed-consent": { slug: "informed-consent" },
  saturation: { slug: "data-saturation" },
  "verbatim-transcription": { slug: "verbatim-transcription" },
  "skewness-kurtosis": { slug: "skewness-and-kurtosis" },
  "missing-data": { slug: "missing-data" },
  "joint-display": { slug: "joint-display" },

  // Step 6: Qualitative & Quantitative Statistics
  kappa: { slug: "cohens-kappa-coefficient" },
  credibility: { slug: "credibility" },
  transferability: { slug: "transferability" },
  dependability: { slug: "dependability-lincoln-guba" },
  confirmability: { slug: "confirmability" },
  alpha: { slug: "cronbachs-alpha" },
  ave: { slug: "average-variance-extracted-ave" },
  htmt: { slug: "heterotrait-monotrait-ratio-of-correlations-htmt" },
  cmb: { slug: "common-method-bias" },
  harman: { slug: "harman-single-factor" },
  vif: { slug: "multicollinearity-vif" },
  srmr: { slug: "standardized-root-mean-square-residual-srmr" },
  bootstrap: { slug: "bootstrapping" },
  "p-value": { slug: "p-value" },
  "type-ii": { slug: "statistical-power-type-ii-error-rate" },
  "r-squared": { slug: "r-squared" },
};
