"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  GitCompareArrows,
  ClipboardCheck,
  ShieldCheck,
  Terminal,
  Copy,
  Check,
  Download,
  Code2,
  CheckCircle2,
  AlertTriangle,
  Ban,
  RotateCcw,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  pickLang,
  type MethodAiStudioConfig,
  type StudioAccent,
} from "@/lib/method-ai-studio-types";

interface MethodAiStudioShellProps {
  config: MethodAiStudioConfig;
  languageMode: SupportedLanguage;
  topic?: string;
}

type StudioTab = "router" | "auditor" | "governance" | "prompts";

const ACCENT_STYLES: Record<
  StudioAccent,
  {
    border: string;
    headerBg: string;
    eyebrow: string;
    tabActive: string;
    chipActive: string;
    badge: string;
  }
> = {
  orange: {
    border: "border-orange-300/90 dark:border-orange-800/80",
    headerBg:
      "from-orange-50 via-white to-amber-50/70 dark:from-orange-950/35 dark:via-slate-900 dark:to-amber-950/20",
    eyebrow: "text-orange-800 dark:text-orange-300",
    tabActive: "bg-orange-600 text-white border-orange-600 shadow-sm",
    chipActive:
      "bg-orange-50 dark:bg-orange-950/40 border-orange-500 text-orange-900 dark:text-orange-200",
    badge: "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200",
  },
  violet: {
    border: "border-violet-300/90 dark:border-violet-800/80",
    headerBg:
      "from-violet-50 via-white to-fuchsia-50/70 dark:from-violet-950/35 dark:via-slate-900 dark:to-fuchsia-950/20",
    eyebrow: "text-violet-800 dark:text-violet-300",
    tabActive: "bg-violet-600 text-white border-violet-600 shadow-sm",
    chipActive:
      "bg-violet-50 dark:bg-violet-950/40 border-violet-500 text-violet-900 dark:text-violet-200",
    badge: "bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200",
  },
  teal: {
    border: "border-teal-300/90 dark:border-teal-800/80",
    headerBg:
      "from-teal-50 via-white to-cyan-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-cyan-950/20",
    eyebrow: "text-teal-800 dark:text-teal-300",
    tabActive: "bg-teal-600 text-white border-teal-600 shadow-sm",
    chipActive:
      "bg-teal-50 dark:bg-teal-950/40 border-teal-500 text-teal-900 dark:text-teal-200",
    badge: "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200",
  },
  sky: {
    border: "border-sky-300/90 dark:border-sky-800/80",
    headerBg:
      "from-sky-50 via-white to-blue-50/70 dark:from-sky-950/35 dark:via-slate-900 dark:to-blue-950/20",
    eyebrow: "text-sky-800 dark:text-sky-300",
    tabActive: "bg-sky-600 text-white border-sky-600 shadow-sm",
    chipActive:
      "bg-sky-50 dark:bg-sky-950/40 border-sky-500 text-sky-900 dark:text-sky-200",
    badge: "bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200",
  },
  emerald: {
    border: "border-emerald-300/90 dark:border-emerald-800/80",
    headerBg:
      "from-emerald-50 via-white to-teal-50/70 dark:from-emerald-950/35 dark:via-slate-900 dark:to-teal-950/20",
    eyebrow: "text-emerald-800 dark:text-emerald-300",
    tabActive: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
    chipActive:
      "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200",
    badge:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
  },
  indigo: {
    border: "border-indigo-300/90 dark:border-indigo-800/80",
    headerBg:
      "from-indigo-50 via-white to-blue-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-blue-950/20",
    eyebrow: "text-indigo-800 dark:text-indigo-300",
    tabActive: "bg-indigo-600 text-white border-indigo-600 shadow-sm",
    chipActive:
      "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-900 dark:text-indigo-200",
    badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200",
  },
};

export default function MethodAiStudioShell({
  config,
  languageMode,
  topic = "",
}: MethodAiStudioShellProps) {
  const styles = ACCENT_STYLES[config.accent];
  const [activeTab, setActiveTab] = useState<StudioTab>("router");
  const [scenarioId, setScenarioId] = useState(config.routerScenarios[0].id);
  const [codeTabIndex, setCodeTabIndex] = useState(0);
  const [promptId, setPromptId] = useState(config.promptKit[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const defaultAuditState = useMemo(() => {
    const map: Record<string, number | boolean> = {};
    for (const f of config.auditorFields) {
      map[f.id] = f.defaultValue;
    }
    return map;
  }, [config.auditorFields]);

  const [auditValues, setAuditValues] =
    useState<Record<string, number | boolean>>(defaultAuditState);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const l = (lt: { vi: string; en: string; zh: string }) =>
    pickLang(languageMode, lt);

  const topicDisplay = topic.trim() || l(config.defaultTopic);

  const activeScenario =
    config.routerScenarios.find((s) => s.id === scenarioId) ??
    config.routerScenarios[0];
  const safeCodeIndex =
    codeTabIndex < activeScenario.codeSnippets.length ? codeTabIndex : 0;
  const activeSnippet = activeScenario.codeSnippets[safeCodeIndex];
  const renderedCode = activeSnippet.code.replace(/\[TOPIC\]/g, topicDisplay);

  const auditResults = useMemo(() => {
    return config.auditorFields.map((field) => {
      const current = auditValues[field.id] ?? field.defaultValue;
      const evaluation =
        field.kind === "number"
          ? field.evaluate(Number(current))
          : field.evaluate(Boolean(current));
      const displayValue =
        field.kind === "number"
          ? `${current}${field.unit ? ` ${field.unit}` : ""}`
          : Boolean(current)
            ? t("Có / Đã thực hiện", "Yes / Verified", "是 / 已核验")
            : t("Chưa thực hiện", "No / Missing", "否 / 未执行");
      return {
        field,
        displayValue,
        status: evaluation.status,
        note: evaluation.note,
      };
    });
  }, [config.auditorFields, auditValues, languageMode]);

  const passCount = auditResults.filter((r) => r.status === "pass").length;

  const activePrompt =
    config.promptKit.find((p) => p.id === promptId) ?? config.promptKit[0];
  const activePromptText = l(activePrompt.prompt).replace(
    /\[TOPIC\]/g,
    topicDisplay
  );

  const copyItem = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadAudit = () => {
    const md = [
      `# ${l(config.auditReportTitle)}`,
      `- **Topic:** ${topicDisplay}`,
      `- **Passed Checks:** ${passCount}/${auditResults.length}`,
      "",
      "| Diagnostic Criterion | Value | Status | Q1 Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...auditResults.map(
        (r) =>
          `| ${l(r.field.label)} | ${r.displayValue} | **${r.status.toUpperCase()}** | ${r.field.benchmarkLabel} | ${l(r.note)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(
      md,
      makeReportFilename(config.auditReportPrefix, topicDisplay, "md")
    );
  };

  const redRules = config.governanceRules.filter((r) => r.zone === "red");
  const yellowRules = config.governanceRules.filter((r) => r.zone === "yellow");
  const greenRules = config.governanceRules.filter((r) => r.zone === "green");

  return (
    <section
      className={`no-print rounded-2xl bg-white dark:bg-slate-900 border-2 ${styles.border} shadow-sm overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r ${styles.headerBg} space-y-3`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold ${styles.eyebrow}`}
          >
            <Sparkles size={13} />
            <span>{l(config.eyebrow)}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {config.headerGlossary.map((g) => (
              <GlossaryLink
                key={g.slug}
                slug={g.slug}
                label={g.label}
                compact
              />
            ))}
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {l(config.heading)}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "router" as StudioTab,
                icon: GitCompareArrows,
                label: l(config.tabLabels.router),
              },
              {
                id: "auditor" as StudioTab,
                icon: ClipboardCheck,
                label: l(config.tabLabels.auditor),
              },
              {
                id: "governance" as StudioTab,
                icon: ShieldCheck,
                label: l(config.tabLabels.governance),
              },
              {
                id: "prompts" as StudioTab,
                icon: Terminal,
                label: l(config.tabLabels.prompts),
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  isActive
                    ? styles.tabActive
                    : "bg-white/90 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: ROUTER & CODE/PROTOCOL SCAFFOLDER */}
        {activeTab === "router" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {config.routerScenarios.map((sc) => {
                const selected = sc.id === activeScenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setScenarioId(sc.id);
                      setCodeTabIndex(0);
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      selected
                        ? styles.chipActive
                        : "bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                    }`}
                  >
                    <div className="font-semibold text-sm text-slate-900 dark:text-white">
                      {l(sc.label)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                      {l(sc.summary)}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Recommendation Card */}
              <div className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t(
                      "Lựa chọn Chuẩn Q1 Khuyến nghị",
                      "Recommended Q1 Specification",
                      "推荐 Q1 标准方案"
                    )}
                  </div>
                  <div className="font-bold text-base text-slate-900 dark:text-white mt-0.5">
                    {l(activeScenario.recommendedEstimator)}
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {t(
                      "Kiểm định Độ bền / Đối chứng Bắt buộc",
                      "Mandatory Robustness / Triangulation Pair",
                      "必配稳健性/三角验证组合"
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-800 dark:text-slate-200 mt-0.5">
                    {l(activeScenario.robustnessPair)}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {l(activeScenario.rationale)}
                </p>

                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200">
                  <span className="font-bold">
                    {t("Bẫy Reviewer 2: ", "Reviewer-2 Trap: ", "审稿人常见质疑：")}
                  </span>
                  {l(activeScenario.pitfallWarning)}
                </div>

                {activeScenario.glossaryLinks &&
                  activeScenario.glossaryLinks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeScenario.glossaryLinks.map((g) => (
                        <GlossaryLink
                          key={g.slug}
                          slug={g.slug}
                          label={g.label}
                          compact
                        />
                      ))}
                    </div>
                  )}
              </div>

              {/* Code / Protocol Scaffolder */}
              <div className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-slate-100 overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Code2 size={14} className="text-slate-400" />
                    {activeScenario.codeSnippets.map((sn, idx) => (
                      <button
                        key={sn.id}
                        type="button"
                        onClick={() => setCodeTabIndex(idx)}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                          idx === safeCodeIndex
                            ? "bg-slate-700 text-white font-semibold"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {sn.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyItem("code", renderedCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors"
                  >
                    {copiedKey === "code" ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>
                      {copiedKey === "code"
                        ? t("Đã chép", "Copied", "已复制")
                        : t("Sao chép", "Copy", "复制代码")}
                    </span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-slate-100 flex-1 whitespace-pre-wrap">
                  <code>{renderedCode}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE DIAGNOSTIC AUDITOR */}
        {activeTab === "auditor" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${styles.badge}`}
                >
                  {passCount} / {auditResults.length}{" "}
                  {t("Đạt chuẩn Q1", "Q1 Checks Passed", "项达 Q1 标准")}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-300">
                  {t(
                    "Điều chỉnh thông số nghiên cứu của bạn để kiểm toán tức thì.",
                    "Adjust your study diagnostics below for live Q1 auditing.",
                    "调整下方研究指标以实时进行 Q1 质量审计。"
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAuditValues(defaultAuditState)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700"
                >
                  <RotateCcw size={13} />
                  <span>{t("Đặt lại", "Reset", "重置")}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadAudit}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90"
                >
                  <Download size={13} />
                  <span>
                    {t("Xuất Báo cáo (.md)", "Export Audit (.md)", "导出审计报告 (.md)")}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {auditResults.map(({ field, displayValue, status, note }) => {
                const rawVal = auditValues[field.id] ?? field.defaultValue;
                const statusBadge =
                  status === "pass"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                    : status === "warn"
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300";

                return (
                  <div
                    key={field.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {l(field.label)}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {t("Ngưỡng chuẩn:", "Benchmark:", "基准阈值:")}{" "}
                          {field.benchmarkLabel}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${statusBadge}`}
                      >
                        {status}
                      </span>
                    </div>

                    {field.kind === "number" ? (
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={Number(rawVal)}
                          onChange={(e) =>
                            setAuditValues((prev) => ({
                              ...prev,
                              [field.id]: Number(e.target.value),
                            }))
                          }
                          className="flex-1 accent-slate-800 dark:accent-slate-200"
                        />
                        <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 min-w-[72px] text-center">
                          {displayValue}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setAuditValues((prev) => ({
                              ...prev,
                              [field.id]: true,
                            }))
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                            Boolean(rawVal)
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {t("Có / Đã đạt", "Yes / Done", "是 / 已完成")}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setAuditValues((prev) => ({
                              ...prev,
                              [field.id]: false,
                            }))
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                            !Boolean(rawVal)
                              ? "bg-rose-600 text-white border-rose-600"
                              : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {t("Chưa", "No", "否")}
                        </button>
                      </div>
                    )}

                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {l(note)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: AI GOVERNANCE MATRIX */}
        {activeTab === "governance" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {/* RED */}
              <div className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-3">
                <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-bold text-sm">
                  <Ban size={16} />
                  <span>
                    {t(
                      "Vùng Đỏ — Cấm tuyệt đối",
                      "Red Zone — Strictly Prohibited",
                      "红区 — 严禁使用 AI"
                    )}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {redRules.map((r, i) => (
                    <li key={i} className="text-xs space-y-0.5">
                      <div className="font-semibold text-rose-900 dark:text-rose-200">
                        {l(r.title)}
                      </div>
                      <p className="text-rose-800/90 dark:text-rose-300/90 leading-relaxed">
                        {l(r.detail)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* YELLOW */}
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/60 dark:bg-amber-950/20 p-4 space-y-3">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                  <AlertTriangle size={16} />
                  <span>
                    {t(
                      "Vùng Vàng — Cần kiểm chứng người",
                      "Yellow Zone — Human Verification Required",
                      "黄区 — 须人工核验"
                    )}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {yellowRules.map((r, i) => (
                    <li key={i} className="text-xs space-y-0.5">
                      <div className="font-semibold text-amber-950 dark:text-amber-200">
                        {l(r.title)}
                      </div>
                      <p className="text-amber-900/90 dark:text-amber-300/90 leading-relaxed">
                        {l(r.detail)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* GREEN */}
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                  <CheckCircle2 size={16} />
                  <span>
                    {t(
                      "Vùng Xanh — Tăng tốc an toàn",
                      "Green Zone — Safe AI Acceleration",
                      "绿区 — 安全提效"
                    )}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {greenRules.map((r, i) => (
                    <li key={i} className="text-xs space-y-0.5">
                      <div className="font-semibold text-emerald-950 dark:text-emerald-200">
                        {l(r.title)}
                      </div>
                      <p className="text-emerald-900/90 dark:text-emerald-300/90 leading-relaxed">
                        {l(r.detail)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Copyable AI Disclosure Statement */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  {t(
                    "Mẫu Tuyên bố Minh bạch AI cho Bản thảo Q1",
                    "Copyable Q1 AI Transparency Disclosure Statement",
                    "可复制 Q1 期刊 AI 透明声明模板"
                  )}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyItem("disclosure", l(config.disclosureTemplate))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                >
                  {copiedKey === "disclosure" ? (
                    <Check size={13} className="text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>
                    {copiedKey === "disclosure"
                      ? t("Đã chép", "Copied", "已复制")
                      : t("Sao chép mẫu", "Copy Statement", "复制声明")}
                  </span>
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 italic">
                {l(config.disclosureTemplate)}
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: 6-STAGE AI PROMPT KIT */}
        {activeTab === "prompts" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {config.promptKit.map((stage) => {
                const selected = stage.id === activePrompt.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setPromptId(stage.id)}
                    className={`text-left p-2.5 rounded-xl border transition-all ${
                      selected
                        ? styles.chipActive
                        : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider opacity-75">
                      {stage.stageNum}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 line-clamp-2">
                      {l(stage.title)}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {activePrompt.stageNum} · {l(activePrompt.title)}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {l(activePrompt.goal)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyItem("prompt", activePromptText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90"
                >
                  {copiedKey === "prompt" ? (
                    <Check size={13} className="text-emerald-400 dark:text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>
                    {copiedKey === "prompt"
                      ? t("Đã chép Prompt", "Prompt Copied", "已复制提示词")
                      : t("Sao chép Prompt", "Copy Prompt", "复制提示词")}
                  </span>
                </button>
              </div>
              <pre className="p-3.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap overflow-x-auto">
                {activePromptText}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
