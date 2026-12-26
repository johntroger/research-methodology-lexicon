"use client";

import React, { useMemo, useState } from "react";
import {
  Copy,
  Check,
  Search,
  ShieldAlert,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  ACADEMIC_PROMPTS,
  PROMPT_CATEGORY_LABELS,
  PromptCategory,
} from "@/lib/ai-research-data";

interface PromptLibraryViewProps {
  languageMode: "vi" | "en";
  onToast: (msg: string) => void;
}

export default function PromptLibraryView({
  languageMode,
  onToast,
}: PromptLibraryViewProps) {
  const isEn = languageMode === "en";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PromptCategory | "all">("all");
  const [promptLang, setPromptLang] = useState<"vi" | "en">(languageMode);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [varValues, setVarValues] = useState<Record<string, Record<string, string>>>({});

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACADEMIC_PROMPTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.titleVi,
        p.titleEn,
        p.goalVi,
        p.goalEn,
        p.promptVi,
        p.promptEn,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  const buildRenderedPrompt = (promptId: string, raw: string) => {
    const filled = varValues[promptId] ?? {};
    let text = raw;
    Object.entries(filled).forEach(([placeholder, val]) => {
      if (val.trim()) {
        text = text.split(placeholder).join(val.trim());
      }
    });
    return text;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onToast(
        isEn ? "Prompt copied to clipboard" : "Đã sao chép mẫu prompt"
      );
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      onToast(isEn ? "Unable to copy automatically" : "Không thể sao chép tự động");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isEn
                ? "Q1-Grade Academic Prompt Library"
                : "Thư viện Prompt Chuẩn Học thuật"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? "Structured prompts engineered with anti-hallucination constraints and post-run verification checklists."
                : "10 mẫu prompt thiết kế theo cấu trúc Vai trò – Ngữ cảnh – Ràng buộc chống bịa nguồn – Checklist kiểm chứng."}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {isEn ? "Prompt language:" : "Ngôn ngữ prompt:"}
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPromptLang("vi")}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                  promptLang === "vi"
                    ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setPromptLang("en")}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                  promptLang === "en"
                    ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search prompts (Boolean, Gioia, Reviewer 2...)"
                  : "Tìm mẫu prompt (Boolean, Gioia, Reviewer 2...)"
              }
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                category === "all"
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
              }`}
            >
              {isEn ? "All" : "Tất cả"}
            </button>
            {(Object.keys(PROMPT_CATEGORY_LABELS) as PromptCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    category === cat
                      ? "bg-cyan-600 text-white border-cyan-600"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
                  }`}
                >
                  {isEn
                    ? PROMPT_CATEGORY_LABELS[cat].en
                    : PROMPT_CATEGORY_LABELS[cat].vi}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Prompt Cards */}
      <div className="space-y-4">
        {filteredPrompts.map((p) => {
          const rawPrompt = promptLang === "en" ? p.promptEn : p.promptVi;
          const rendered = buildRenderedPrompt(p.id, rawPrompt);
          const isCopied = copiedId === p.id;
          return (
            <article
              key={p.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs"
            >
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-950/60">
                <div>
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400 mb-1">
                    {isEn
                      ? PROMPT_CATEGORY_LABELS[p.category].en
                      : PROMPT_CATEGORY_LABELS[p.category].vi}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                    {isEn ? p.titleEn : p.titleVi}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {isEn ? p.goalEn : p.goalVi}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(p.id, rendered)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                    isCopied
                      ? "bg-emerald-600 text-white"
                      : "bg-cyan-600 hover:bg-cyan-700 text-white"
                  }`}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>
                    {isCopied
                      ? isEn
                        ? "Copied"
                        : "Đã chép"
                      : isEn
                        ? "Copy Prompt"
                        : "Chép Prompt"}
                  </span>
                </button>
              </div>

              <div className="p-5 space-y-4">
                {/* Optional variable quick-fill */}
                {p.variables.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {p.variables.map((v) => (
                      <div key={v}>
                        <label className="block text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1 truncate">
                          {v}
                        </label>
                        <input
                          type="text"
                          value={varValues[p.id]?.[v] ?? ""}
                          onChange={(e) =>
                            setVarValues((prev) => ({
                              ...prev,
                              [p.id]: {
                                ...(prev[p.id] ?? {}),
                                [v]: e.target.value,
                              },
                            }))
                          }
                          placeholder={
                            isEn ? "Optional quick fill..." : "Điền nhanh (tùy chọn)..."
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Prompt Body */}
                <pre className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto">
                  {rendered}
                </pre>

                {/* Anti-hallucination & Verification */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200/70 dark:border-cyan-900/50 flex items-start gap-2">
                    <ShieldAlert
                      size={15}
                      className="text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <span className="font-bold text-cyan-900 dark:text-cyan-200 block mb-0.5">
                        {isEn
                          ? "Anti-hallucination Design"
                          : "Cơ chế chống bịa nguồn"}
                      </span>
                      <span className="text-cyan-900/80 dark:text-cyan-100/80">
                        {isEn
                          ? p.antiHallucinationNoteEn
                          : p.antiHallucinationNoteVi}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <span className="font-bold text-emerald-900 dark:text-emerald-200 block mb-0.5">
                        {isEn
                          ? "Post-run Verification"
                          : "Lưu ý kiểm chứng sau khi chạy"}
                      </span>
                      <ul className="space-y-0.5 text-emerald-900/80 dark:text-emerald-100/80">
                        {(isEn
                          ? p.verificationStepsEn
                          : p.verificationStepsVi
                        ).map((step, i) => (
                          <li key={i}>• {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
