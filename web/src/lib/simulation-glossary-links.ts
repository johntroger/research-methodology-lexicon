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
  "moderating-var": { slug: "moderating-variable" },
  "control-var": { searchQuery: "control variable" },
  "confounding-var": { slug: "confounding-variable" },
  "instrumental-var": { slug: "independent-variable-instrumental-variable" },

  // Step 2A: Literature Review Strategies
  systematic: { slug: "preferred-reporting-items-for-systematic-reviews-and-meta-analyses" },
  scoping: { slug: "scoping-review" },
  "meta-analysis": { slug: "fixed-effect-vs-random-effects-meta-analysis" },
  bibliometric: { slug: "bibliometric-analysis" },
  integrative: { searchQuery: "integrative review" },
  narrative: { searchQuery: "narrative review" },
  critical: { searchQuery: "critical review" },
  adhoc: { slug: "preferred-reporting-items-for-systematic-reviews-and-meta-analyses" },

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
  saturation: { slug: "saturation" },

  // Step 6: Qualitative & Quantitative Statistics
  kappa: { slug: "cohens-kappa-coefficient" },
  credibility: { slug: "credibility" },
  transferability: { slug: "transferability" },
  dependability: { slug: "dependability-lincoln-guba" },
  confirmability: { slug: "confirmability" },
  alpha: { slug: "cronbachs-alpha" },
  ave: { slug: "average-variance-extracted-ave" },
  htmt: { slug: "discriminant-validity-htmt" },
  cmb: { slug: "common-method-bias" },
  harman: { slug: "harman-single-factor" },
  vif: { slug: "multicollinearity-vif" },
  srmr: { slug: "standardized-root-mean-square-residual-srmr" },
  bootstrap: { slug: "bootstrapping" },
  "p-value": { slug: "p-value" },
  "type-ii": { slug: "statistical-power-type-ii-error-rate" },
  "r-squared": { slug: "r-squared" },
};
