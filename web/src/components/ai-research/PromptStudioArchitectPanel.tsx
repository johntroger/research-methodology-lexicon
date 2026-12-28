"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Blocks,
  Plus,
  Trash2,
  Copy,
  Check,
  Save,
  Download,
  History,
  Code2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { lintAcademicPrompt } from "@/lib/ai-research-algorithms";
import {
  DEFAULT_ARCHITECT_SPEC,
  PERSONA_PRESETS,
  compileStructuredPrompt,
  type PromptArchitectSpec,
  type PromptCompileFormat,
  type PromptOutputSchemaId,
  type PromptPersonaId,
  type SavedCustomPrompt,
} from "@/lib/prompt-architect-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface PromptStudioArchitectPanelProps {
  languageMode: SupportedLanguage;
  projectTopic?: string;
  onScoreLogged?: (score: number) => void;
  onToast?: (msg: string) => void;
}

const STORAGE_VAULT_KEY = "rv_ai_custom_prompt_vault_v1";

export default function PromptStudioArchitectPanel({
  languageMode,
  projectTopic,
  onScoreLogged,
  onToast,
}: PromptStudioArchitectPanelProps) {
  const [spec, setSpec] = useState<PromptArchitectSpec>(() => ({
    ...DEFAULT_ARCHITECT_SPEC,
    contextNotes: projectTopic?.trim()
      ? `Study Topic: ${projectTopic.trim()}`
      : DEFAULT_ARCHITECT_SPEC.contextNotes,
  }));
  const [compileFormat, setCompileFormat] = useState<PromptCompileFormat>("markdown");
  const [vault, setVault] = useState<SavedCustomPrompt[]>([]);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_VAULT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setVault(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persistVault = (next: SavedCustomPrompt[]) => {
    setVault(next);
    try {
      localStorage.setItem(STORAGE_VAULT_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const patchSpec = (next: Partial<PromptArchitectSpec>) =>
    setSpec((prev) => ({ ...prev, ...next }));

  const { compiled, estimatedTokens } = useMemo(
    () => compileStructuredPrompt(spec, compileFormat),
    [spec, compileFormat]
  );

  const markdownCompiled = useMemo(
    () => compileStructuredPrompt(spec, "markdown"),
    [spec]
  );

  const rigorScore = useMemo(
    () => lintAcademicPrompt(markdownCompiled.compiled).score,
    [markdownCompiled.compiled]
  );

  const handleAddFewShot = () => {
    if (spec.fewShots.length >= 5) return;
    patchSpec({
      fewShots: [
        ...spec.fewShots,
        { id: `fs-${Date.now()}`, input: "", output: "" },
      ],
    });
  };

  const handleUpdateFewShot = (id: string, field: "input" | "output", val: string) => {
    patchSpec({
      fewShots: spec.fewShots.map((f) => (f.id === id ? { ...f, [field]: val } : f)),
    });
  };

  const handleRemoveFewShot = (id: string) => {
    patchSpec({ fewShots: spec.fewShots.filter((f) => f.id !== id) });
  };

  const handleSaveToVault = () => {
    const existingSameTitle = vault.filter(
      (v) => v.spec.title.trim().toLowerCase() === spec.title.trim().toLowerCase()
    );
    const nextVersion =
      existingSameTitle.length > 0
        ? Math.max(...existingSameTitle.map((v) => v.version)) + 1
        : 1;
    const entry: SavedCustomPrompt = {
      id: `pv-${Date.now()}`,
      version: nextVersion,
      savedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
      spec: JSON.parse(JSON.stringify(spec)),
      compiledMarkdown: markdownCompiled.compiled,
      estimatedTokens: markdownCompiled.estimatedTokens,
    };
    const next = [entry, ...vault].slice(0, 20);
    persistVault(next);
    onScoreLogged?.(rigorScore);
    onToast?.(
      t(
        `Đã lưu "${spec.title}" (v${nextVersion}) vào Kho Prompt cá nhân!`,
        `Saved "${spec.title}" (v${nextVersion}) to your local Prompt Vault!`,
        `已将“${spec.title}”(v${nextVersion}) 保存至本地 Prompt 库！`
      )
    );
  };

  const handleCopyCompiled = async () => {
    try {
      await navigator.clipboard.writeText(compiled);
      setCopied(true);
      onScoreLogged?.(rigorScore);
      onToast?.(
        t(
          `Đã chép Prompt định dạng ${compileFormat.toUpperCase()}`,
          `Copied ${compileFormat.toUpperCase()} prompt`,
          `已复制 ${compileFormat.toUpperCase()} 格式 Prompt`
        )
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleExportVaultAppendix = () => {
    if (vault.length === 0) return;
    const md = [
      "# Online Appendix: Versioned Academic Prompt Log (OSF Reproducibility)",
      `- **Exported:** ${new Date().toISOString().slice(0, 10)}`,
      `- **Total Logged Prompts:** ${vault.length}`,
      "",
      ...vault.map((v, idx) =>
        [
          `## ${idx + 1}. ${v.spec.title} (v${v.version})`,
          `- **Saved:** ${v.savedAt} | **Temperature:** ${v.spec.temperature} | **Est. Tokens:** ~${v.estimatedTokens}`,
          "```markdown",
          v.compiledMarkdown,
          "```",
          "",
        ].join("\n")
      ),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("osf-prompt-vault-appendix", "v1", "md"));
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50/90 via-white to-cyan-50/70 dark:from-teal-950/30 dark:via-slate-900 dark:to-cyan-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-teal-700 dark:text-teal-400">
            <Blocks size={13} />
            <span>
              {t(
                "XƯỞNG LẮP RÁP PROMPT 6 KHỐI CHUẨN Q1 · BIÊN DỊCH CLAUDE XML / MARKDOWN / API JSON",
                "6-BLOCK Q1 PROMPT ARCHITECT · CLAUDE XML / MARKDOWN / API JSON COMPILER",
                "6 模块 Q1 学术 PROMPT 构建器 · CLAUDE XML / MARKDOWN / API JSON 编译器"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Tự thiết kế Prompt có Few-Shot, JSON Schema & Lưu Kho Phiên bản (v1/v2) nộp OSF",
                "Design custom Few-Shot & JSON-Schema prompts with versioned OSF Vault export",
                "自定义构建含 Few-Shot 与 JSON Schema 的 Prompt，并管理 OSF 可复现版本库"
              )}
            </span>
            <GlossaryLink slug="structured-output-json-schema" label="JSON Schema ↗" compact />
            <GlossaryLink slug="few-shot-zero-shot-prompting" label="Few-Shot ↗" compact />
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
            ~{estimatedTokens} tok
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
              rigorScore >= 85
                ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
            }`}
          >
            Q1: {rigorScore}/100
          </span>
        </div>
      </div>

      {/* Main 2-Column Architect Workspace */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
        {/* LEFT (6 cols): 6 Structured Blocks */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">
                {t("Tên Prompt (để quản lý phiên bản)", "Prompt Title (for versioning)", "Prompt 名称（用于版本管理）")}
              </label>
              <input
                type="text"
                value={spec.title}
                onChange={(e) => patchSpec({ title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">
                {t("1. Vai trò chuyên gia (Persona)", "1. Domain Persona", "1. 学术专家角色")}
              </label>
              <select
                value={spec.personaId}
                onChange={(e) => patchSpec({ personaId: e.target.value as PromptPersonaId })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
              >
                {PERSONA_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(p.labelVi, p.labelEn, p.labelZh)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold mb-1">
              {t("2. Bối cảnh nghiên cứu & Nhiệm vụ chính", "2. Study Context & Core Task", "2. 研究背景与核心任务")}
            </label>
            <input
              type="text"
              value={spec.contextNotes}
              onChange={(e) => patchSpec({ contextNotes: e.target.value })}
              placeholder="Study context / variables..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 mb-2"
            />
            <textarea
              rows={2}
              value={spec.taskDescription}
              onChange={(e) => patchSpec({ taskDescription: e.target.value })}
              className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block font-bold mb-1">{t("3. Khóa nguồn", "3. Grounding", "3. 溯源锁定")}</label>
              <select
                value={spec.groundingRule}
                onChange={(e) =>
                  patchSpec({ groundingRule: e.target.value as PromptArchitectSpec["groundingRule"] })
                }
                className="w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value="text-only">{t("Chỉ văn bản dán vào", "Text-Only Strict", "仅限输入原文")}</option>
                <option value="no-external-cites">{t("Cấm tự tạo trích dẫn", "No External Cites", "禁止虚构引文")}</option>
                <option value="schema-only-no-pii">{t("Chỉ tên biến (0 PII)", "Schema-Only (0 PII)", "仅变量名 (零 PII)")}</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">{t("4. Lược đồ đầu ra", "4. Output Schema", "4. 输出结构")}</label>
              <select
                value={spec.outputSchema}
                onChange={(e) =>
                  patchSpec({ outputSchema: e.target.value as PromptOutputSchemaId })
                }
                className="w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value="json-schema">Strict JSON Schema</option>
                <option value="markdown-table">Markdown Table</option>
                <option value="codebook">Gioia Codebook</option>
                <option value="apa-prose">APA 7th Prose</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">
                Temperature: <span className="font-mono text-teal-700">{spec.temperature.toFixed(1)}</span>
              </label>
              <input
                type="range"
                min={0}
                max={0.7}
                step={0.1}
                value={spec.temperature}
                onChange={(e) => patchSpec({ temperature: Number(e.target.value) })}
                className="w-full accent-teal-600 mt-2"
              />
            </div>
          </div>

          {/* 5. Guardrails Checkboxes */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="font-bold text-slate-600 dark:text-slate-400 uppercase font-mono text-[10px]">
              {t("5. Chốt bảo vệ học thuật Q1", "5. Q1 Rigor Guardrails", "5. Q1 学术严谨性护栏")}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {(
                [
                  { key: "antiSycophancy", vi: "Chống nịnh hót / chỉ rõ lỗ hổng", en: "Anti-sycophancy critique", zh: "反迎合与批判性指出局限" },
                  { key: "verbatimQuotes", vi: "Bắt buộc trích nguyên văn", en: "Require verbatim quotes", zh: "强制摘录原话佐证" },
                  { key: "allowInsufficientNa", vi: "Cho phép trả về 'NA' khi thiếu bằng chứng", en: "Allow 'Insufficient_Evidence'", zh: "允许证据不足时输出 NA" },
                  { key: "stepByStepCot", vi: "Giải trình từng bước (CoT)", en: "Step-by-step reasoning (CoT)", zh: "展示逐步推理依据 (CoT)" },
                ] as const
              ).map((g) => (
                <label key={g.key} className="flex items-center gap-1.5 cursor-pointer text-[11px]">
                  <input
                    type="checkbox"
                    checked={spec.guardrails[g.key]}
                    onChange={(e) =>
                      patchSpec({
                        guardrails: { ...spec.guardrails, [g.key]: e.target.checked },
                      })
                    }
                    className="accent-teal-600"
                  />
                  <span>{t(g.vi, g.en, g.zh)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 6. Dynamic Few-Shot Exemplars */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-600 dark:text-slate-400 uppercase font-mono text-[10px]">
                {t(`6. Ví dụ mẫu Few-Shot (${spec.fewShots.length}/5)`, `6. Few-Shot Exemplars (${spec.fewShots.length}/5)`, `6. Few-Shot 少样本示例 (${spec.fewShots.length}/5)`)}
              </span>
              <button
                type="button"
                onClick={handleAddFewShot}
                disabled={spec.fewShots.length >= 5}
                className="px-2 py-0.5 rounded bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={10} />
                <span>{t("Thêm ví dụ", "Add Example", "添加示例")}</span>
              </button>
            </div>
            {spec.fewShots.map((fs, idx) => (
              <div key={fs.id} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Example #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFewShot(fs.id)}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
                <input
                  type="text"
                  value={fs.input}
                  onChange={(e) => handleUpdateFewShot(fs.id, "input", e.target.value)}
                  placeholder="Sample Input..."
                  className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
                />
                <input
                  type="text"
                  value={fs.output}
                  onChange={(e) => handleUpdateFewShot(fs.id, "output", e.target.value)}
                  placeholder="Expected Output / JSON..."
                  className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] font-mono"
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT (6 cols): Live Multi-Format Compiler + Versioned Vault */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Code2 size={13} className="text-teal-400" />
                {(
                  [
                    { id: "markdown" as PromptCompileFormat, label: "Markdown (GPT/Gemini)" },
                    { id: "claude-xml" as PromptCompileFormat, label: "Claude XML" },
                    { id: "api-json" as PromptCompileFormat, label: "API JSON" },
                  ]
                ).map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setCompileFormat(fmt.id)}
                    className={`px-2 py-1 rounded text-[10px] font-mono font-bold cursor-pointer ${
                      compileFormat === fmt.id
                        ? "bg-teal-600 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleSaveToVault}
                  className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Save size={11} />
                  <span>{t("Lưu v+", "Save v+", "保存版本")}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyCompiled}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>
            <pre className="p-4 text-[11px] font-mono text-slate-100 whitespace-pre-wrap overflow-x-auto max-h-96 leading-relaxed">
              {compiled}
            </pre>
          </div>

          {/* Versioned Local Prompt Vault */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5">
                <History size={13} className="text-indigo-600" />
                <span>
                  {t(
                    `Kho Prompt Cá nhân có Phiên bản (${vault.length}/20)`,
                    `Versioned Personal Prompt Vault (${vault.length}/20)`,
                    `本地版本化 Prompt 库 (${vault.length}/20)`
                  )}
                </span>
              </span>
              {vault.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportVaultAppendix}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} />
                  <span>{t("Xuất Phụ lục OSF (.md)", "Export OSF Appendix (.md)", "导出 OSF 附录 (.md)")}</span>
                </button>
              )}
            </div>

            {vault.length === 0 ? (
              <p className="text-[11px] text-slate-500">
                {t(
                  "Bấm 'Lưu v+' để lưu từng phiên bản v1, v2, v3 của câu lệnh vào trình duyệt và xuất thành Phụ lục Tái lập OSF.",
                  "Click 'Save v+' to archive prompt iterations (v1, v2, v3) locally and export an OSF Reproducibility Appendix.",
                  "点击“保存版本”将 v1/v2/v3 迭代记录保存至本地，一键导出 OSF 可复现附录。"
                )}
              </p>
            ) : (
              <div className="space-y-1.5 max-h-44 overflow-y-auto">
                {vault.map((v) => (
                  <div
                    key={v.id}
                    className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]"
                  >
                    <button
                      type="button"
                      onClick={() => setSpec(v.spec)}
                      className="text-left min-w-0 flex-1 hover:text-teal-700 cursor-pointer"
                    >
                      <span className="font-bold">{v.spec.title}</span>{" "}
                      <span className="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono text-[10px]">
                        v{v.version}
                      </span>
                      <span className="text-slate-400 ml-2 font-mono text-[10px]">
                        {v.savedAt} · ~{v.estimatedTokens}t
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => persistVault(vault.filter((x) => x.id !== v.id))}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
