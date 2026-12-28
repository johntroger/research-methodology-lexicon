/**
 * Interactive 6-Block Q1 Academic Prompt Architect & Multi-Format Compiler
 * for /ai-nghien-cuu/prompt:
 *  - Builds structured prompts from Persona, Context, Grounding, Few-Shot Exemplars, Schema, Guardrails
 *  - Compiles to 3 formats: Markdown (GPT/Gemini), Claude XML, and API JSON Payload
 *  - Estimates tokens & computes live Q1 rigor score
 *  - Manages versioned Personal Prompt Vault (localStorage) for OSF Appendix export
 */

export type PromptPersonaId =
  | "reviewer2"
  | "methodologist"
  | "qual-coder"
  | "slr-auditor"
  | "copy-editor";

export type PromptOutputSchemaId = "markdown-table" | "json-schema" | "codebook" | "apa-prose";
export type PromptCompileFormat = "markdown" | "claude-xml" | "api-json";

export interface FewShotPair {
  id: string;
  input: string;
  output: string;
}

export interface PromptArchitectSpec {
  title: string;
  personaId: PromptPersonaId;
  taskDescription: string;
  contextNotes: string;
  groundingRule: "text-only" | "no-external-cites" | "schema-only-no-pii";
  outputSchema: PromptOutputSchemaId;
  guardrails: {
    antiSycophancy: boolean;
    verbatimQuotes: boolean;
    allowInsufficientNa: boolean;
    stepByStepCot: boolean;
  };
  fewShots: FewShotPair[];
  temperature: number;
}

export interface SavedCustomPrompt {
  id: string;
  version: number;
  savedAt: string;
  spec: PromptArchitectSpec;
  compiledMarkdown: string;
  estimatedTokens: number;
}

export const PERSONA_PRESETS: {
  id: PromptPersonaId;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  systemEn: string;
}[] = [
  {
    id: "reviewer2",
    labelVi: "Phản biện Q1 Khắt khe (Reviewer #2)",
    labelEn: "Strict Q1 Journal Reviewer #2",
    labelZh: "严苛 Q1 期刊审稿人 (Reviewer #2)",
    systemEn: "Act as a rigorous, constructive Associate Editor and Reviewer #2 for a top-tier (Q1 / ABS 4*) management and social science journal.",
  },
  {
    id: "methodologist",
    labelVi: "Chuyên gia Phương pháp (SEM / Nhân quả)",
    labelEn: "Quantitative & Causal Methodologist",
    labelZh: "定量与因果推断方法论专家",
    systemEn: "Act as a senior quantitative methodologist specializing in PLS-SEM, CB-SEM, causal inference (DID, RDD, IV), and statistical power.",
  },
  {
    id: "qual-coder",
    labelVi: "Chuyên gia Mã hóa Định tính (Gioia / Thematic)",
    labelEn: "Qualitative Coder (Gioia / Thematic)",
    labelZh: "质性编码专家（Gioia / 主题分析）",
    systemEn: "Act as an experienced qualitative researcher applying Gioia methodology and reflexive thematic analysis to de-identified transcripts.",
  },
  {
    id: "slr-auditor",
    labelVi: "Kiểm toán Tổng quan Hệ thống (PRISMA 2020)",
    labelEn: "Systematic Review Auditor (PRISMA 2020)",
    labelZh: "系统综述审计专家 (PRISMA 2020)",
    systemEn: "Act as a systematic review methodologist auditing JBI PCC framing, Boolean search queries, and PRISMA 2020 / PRISMA-S compliance.",
  },
  {
    id: "copy-editor",
    labelVi: "Biên tập Học thuật APA 7th (Chống sáo ngữ)",
    labelEn: "APA 7th Academic Copy Editor",
    labelZh: "APA 7th 学术语言编辑（去套话）",
    systemEn: "Act as an academic copy editor for top-tier English journals, improving clarity and APA 7th precision while preserving cautious hedging and removing AI cliches.",
  },
];

export const DEFAULT_ARCHITECT_SPEC: PromptArchitectSpec = {
  title: "Q1 Qualitative / Abstract Coding Prompt",
  personaId: "qual-coder",
  taskDescription:
    "Classify each provided de-identified excerpt into one of the defined theoretical codes and extract the exact verbatim quote supporting your judgment.",
  contextNotes: "Domain: Digital transformation & consumer trust in emerging markets.",
  groundingRule: "text-only",
  outputSchema: "json-schema",
  guardrails: {
    antiSycophancy: true,
    verbatimQuotes: true,
    allowInsufficientNa: true,
    stepByStepCot: true,
  },
  fewShots: [
    {
      id: "fs-1",
      input: "We stopped using the app after noticing hidden fees in the checkout screen.",
      output: '{"code": "Transparency_Breach", "verbatim_quote": "hidden fees in the checkout screen", "confidence": "high"}',
    },
  ],
  temperature: 0.0,
};

function getGroundingText(rule: PromptArchitectSpec["groundingRule"]): string {
  if (rule === "text-only") {
    return "Rely STRICTLY on the verbatim text provided below. Never fabricate citations, DOIs, statistics, or external facts.";
  }
  if (rule === "no-external-cites") {
    return "Do NOT invent or suggest external references or DOIs. Focus exclusively on analytical structure and methodology.";
  }
  return "Operate strictly on variable names and schema metadata only. Never ask for or output personally identifiable information (PII).";
}

function getSchemaText(schema: PromptOutputSchemaId): string {
  if (schema === "json-schema") {
    return 'Return a strict JSON array matching: [{"item_id": string, "code": string | "Insufficient_Evidence", "verbatim_quote": string, "reasoning": string, "confidence": "high" | "medium" | "low"}]. No prose outside JSON.';
  }
  if (schema === "markdown-table") {
    return "Return a clean Markdown table with columns: [Item | Classification / Assessment | Verbatim Evidence Quote | Limitation / Actionable Fix].";
  }
  if (schema === "codebook") {
    return "Return a structured Codebook with: [1st-Order Informant Term | 2nd-Order Theme | Inclusion Rule | Exclusion Rule | Verbatim Anchor Quote].";
  }
  return "Return concise APA 7th academic prose using cautious hedging (suggests, indicates, appears consistent with) and zero generic AI cliches.";
}

export function compileStructuredPrompt(
  spec: PromptArchitectSpec,
  format: PromptCompileFormat
): { compiled: string; estimatedTokens: number } {
  const persona =
    PERSONA_PRESETS.find((p) => p.id === spec.personaId) ?? PERSONA_PRESETS[0];

  const guardLines: string[] = [];
  if (spec.guardrails.antiSycophancy) {
    guardLines.push("Do not flatter or agree uncritically; actively surface weaknesses, confounders, and alternative interpretations.");
  }
  if (spec.guardrails.verbatimQuotes) {
    guardLines.push("Support every analytical judgment with an exact verbatim quote copied from the input.");
  }
  if (spec.guardrails.allowInsufficientNa) {
    guardLines.push("If the input lacks clear evidence, output 'Insufficient_Evidence' / 'NA' rather than guessing.");
  }
  if (spec.guardrails.stepByStepCot) {
    guardLines.push("Provide brief step-by-step reasoning before your final judgment so human coders can audit the logic.");
  }

  const groundingText = getGroundingText(spec.groundingRule);
  const schemaText = getSchemaText(spec.outputSchema);
  const validShots = spec.fewShots.filter((f) => f.input.trim() && f.output.trim());

  let compiled = "";

  if (format === "claude-xml") {
    const examplesXml = validShots.length
      ? `\n<few_shot_examples>\n${validShots
          .map(
            (s, i) =>
              `  <example index="${i + 1}">\n    <input>${s.input.trim()}</input>\n    <expected_output>${s.output.trim()}</expected_output>\n  </example>`
          )
          .join("\n")}\n</few_shot_examples>`
      : "";

    compiled = [
      `<role>\n${persona.systemEn}\n</role>`,
      `<study_context>\n${spec.contextNotes.trim() || "General academic study"}\n</study_context>`,
      `<task>\n${spec.taskDescription.trim()}\n</task>`,
      `<grounding_and_guardrails>\n- ${groundingText}\n${guardLines.map((g) => `- ${g}`).join("\n")}\n</grounding_and_guardrails>`,
      examplesXml,
      `<output_schema>\n${schemaText}\n</output_schema>`,
      `<user_input>\n[PASTE DE-IDENTIFIED TEXT / EXCERPT HERE]\n</user_input>`,
    ]
      .filter(Boolean)
      .join("\n\n");
  } else if (format === "api-json") {
    const systemPrompt = [
      persona.systemEn,
      `Grounding: ${groundingText}`,
      ...guardLines,
      `Output Contract: ${schemaText}`,
    ].join("\n");

    const userPrompt = [
      `Study Context: ${spec.contextNotes.trim() || "N/A"}`,
      `Task: ${spec.taskDescription.trim()}`,
      ...(validShots.length
        ? [
            "Few-Shot Examples:",
            ...validShots.map(
              (s, i) => `Example ${i + 1} Input: ${s.input.trim()}\nExample ${i + 1} Output: ${s.output.trim()}`
            ),
          ]
        : []),
      "Input Data: [PASTE DE-IDENTIFIED TEXT HERE]",
    ].join("\n\n");

    compiled = JSON.stringify(
      {
        temperature: spec.temperature,
        response_format: spec.outputSchema === "json-schema" ? { type: "json_object" } : undefined,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      },
      null,
      2
    );
  } else {
    // Markdown (GPT / Gemini)
    const shotBlock = validShots.length
      ? [
          "### Few-Shot Exemplars (Gold Standard)",
          ...validShots.map(
            (s, i) => `- **Example ${i + 1} Input:** ${s.input.trim()}\n  **Expected Output:** \`${s.output.trim()}\``
          ),
        ].join("\n")
      : "";

    compiled = [
      `### Role\n${persona.systemEn}`,
      `### Study Context\n${spec.contextNotes.trim() || "Academic research project"}`,
      `### Task\n${spec.taskDescription.trim()}`,
      `### Grounding & Q1 Rigor Guardrails\n- ${groundingText}\n${guardLines.map((g) => `- ${g}`).join("\n")}`,
      shotBlock,
      `### Output Schema\n${schemaText}`,
      `### Input Data\n[PASTE DE-IDENTIFIED TEXT / EXCERPT HERE]`,
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  const estimatedTokens = Math.max(20, Math.round(compiled.split(/\s+/).filter(Boolean).length * 1.35));
  return { compiled, estimatedTokens };
}
