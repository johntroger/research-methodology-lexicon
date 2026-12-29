"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Download,
  Sparkles,
  ExternalLink,
  TrendingUp,
  HelpCircle,
  Undo2,
  ArrowRight,
  Highlighter,
  Upload,
  FileText,
  Keyboard,
  StickyNote,
  ShieldCheck,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import DualKappaPanel from "@/components/marketing-lab/DualKappaPanel";
import {
  ScreeningDoc,
  SAMPLE_SCOPUS_WOS_RECORDS,
  deduplicateAndAuditRecords,
  parseBibOrCsvFile,
  rankScreeningPool,
} from "@/lib/marketing-lab-algorithms";
import {
  ScreeningDecisionValue,
  parseWosPlainText,
} from "@/lib/research-lab-algorithms";

const EXCLUSION_REASONS = [
  { id: "wrong-pop", vi: "Sai đối tượng (Wrong Population)", en: "Wrong Population", zh: "研究对象不符" },
  { id: "wrong-concept", vi: "Sai khái niệm/can thiệp (Wrong Concept)", en: "Wrong Concept / Intervention", zh: "核心概念/干预不符" },
  { id: "wrong-context", vi: "Sai bối cảnh (Wrong Context)", en: "Wrong Context", zh: "研究情境不符" },
  { id: "wrong-design", vi: "Phi thực nghiệm / Editorial", en: "Non-empirical / Editorial", zh: "非实证/社论" },
  { id: "non-english", vi: "Khác ngôn ngữ / Thiếu toàn văn", en: "Non-English / No Full-text", zh: "非英文/无全文" },
];

type ScreeningViewTab = "queue" | "included" | "maybe" | "excluded";

interface ActiveScreeningLabViewProps {
  languageMode: SupportedLanguage;
  incomingDocs: ScreeningDoc[] | null;
  onStatsUpdated?: (stats: { included: number; excluded: number }) => void;
  onSendToSynthesis?: (includedDocs: ScreeningDoc[]) => void;
  onToast: (msg: string) => void;
}

const DEFAULT_DOCS: ScreeningDoc[] = deduplicateAndAuditRecords(
  SAMPLE_SCOPUS_WOS_RECORDS
).uniqueRecords.map((r) => ({
  id: r.id,
  title: r.title,
  year: r.year,
  journal: r.journal,
  abstract: r.abstract,
  keywords: r.keywords,
  doi: r.doi || undefined,
}));

function triggerDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ActiveScreeningLabView({
  languageMode,
  incomingDocs,
  onStatsUpdated,
  onSendToSynthesis,
  onToast,
}: ActiveScreeningLabViewProps) {
  const t = useCallback(
    (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh }),
    [languageMode]
  );

  const [docs, setDocs] = useState<ScreeningDoc[]>(
    incomingDocs && incomingDocs.length > 0 ? incomingDocs : DEFAULT_DOCS
  );
  const [decisions, setDecisions] = useState<Record<string, ScreeningDecisionValue>>({});
  const [exclusionReasons, setExclusionReasons] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [selectedReason, setSelectedReason] = useState(EXCLUSION_REASONS[0].id);
  const [decisionOrder, setDecisionOrder] = useState<string[]>([]);
  const [viewTab, setViewTab] = useState<ScreeningViewTab>("queue");
  const [stoppingThreshold, setStoppingThreshold] = useState<number>(25);
  const [includeHighlightText, setIncludeHighlightText] = useState(
    "impulse, trust, greenwashing, livestream, ESG"
  );
  const [excludeHighlightText, setExcludeHighlightText] = useState(
    "editorial, erratum, protocol, commentary"
  );

  useEffect(() => {
    if (incomingDocs && incomingDocs.length > 0) {
      setDocs(incomingDocs);
      setDecisions({});
      setExclusionReasons({});
      setNotes({});
      setDecisionOrder([]);
      setViewTab("queue");
    }
  }, [incomingDocs]);

  const binaryDecisions = useMemo(() => {
    const out: Record<string, "include" | "exclude"> = {};
    for (const [k, v] of Object.entries(decisions)) {
      if (v === "include" || v === "exclude") out[k] = v;
    }
    return out;
  }, [decisions]);

  const ranked = useMemo(
    () => rankScreeningPool(docs, binaryDecisions, decisionOrder),
    [docs, binaryDecisions, decisionOrder]
  );

  const queueUndecided = useMemo(
    () => ranked.rankedUndecided.filter((d) => decisions[d.id] !== "maybe"),
    [ranked.rankedUndecided, decisions]
  );

  const topCandidate = queueUndecided[0] ?? null;

  const maybeCount = useMemo(
    () => Object.values(decisions).filter((v) => v === "maybe").length,
    [decisions]
  );

  const handleDecide = useCallback(
    (id: string, verdict: ScreeningDecisionValue) => {
      setDecisions((prev) => {
        const nextDecisions = { ...prev, [id]: verdict };
        const inc = Object.values(nextDecisions).filter((v) => v === "include").length;
        const exc = Object.values(nextDecisions).filter((v) => v === "exclude").length;
        onStatsUpdated?.({ included: inc, excluded: exc });
        return nextDecisions;
      });
      setDecisionOrder((prev) => (prev.includes(id) ? prev : [...prev, id]));
      if (verdict === "exclude") {
        setExclusionReasons((prev) => ({ ...prev, [id]: selectedReason }));
      }
    },
    [onStatsUpdated, selectedReason]
  );

  const handleUndo = useCallback(() => {
    if (decisionOrder.length === 0) return;
    const lastId = decisionOrder[decisionOrder.length - 1];
    const nextOrder = decisionOrder.slice(0, -1);
    setDecisions((prev) => {
      const next = { ...prev };
      delete next[lastId];
      const inc = Object.values(next).filter((v) => v === "include").length;
      const exc = Object.values(next).filter((v) => v === "exclude").length;
      onStatsUpdated?.({ included: inc, excluded: exc });
      return next;
    });
    setDecisionOrder(nextOrder);
    onToast(t("Đã hoàn tác quyết định gần nhất", "Undid last screening decision", "已撤销上一条筛选决定"));
  }, [decisionOrder, onStatsUpdated, onToast, t]);

  // Global keyboard shortcuts (I = Include, E = Exclude, M = Maybe, Z = Undo)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "z") {
        e.preventDefault();
        handleUndo();
        return;
      }
      if (viewTab !== "queue" || !topCandidate) return;
      if (key === "i") {
        e.preventDefault();
        handleDecide(topCandidate.id, "include");
      } else if (key === "e") {
        e.preventDefault();
        handleDecide(topCandidate.id, "exclude");
      } else if (key === "m") {
        e.preventDefault();
        handleDecide(topCandidate.id, "maybe");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewTab, topCandidate, handleDecide, handleUndo]);

  const handleDirectUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const loaded = [];
    for (const file of Array.from(files)) {
      const text = await file.text();
      const lower = file.name.toLowerCase();
      const parsed =
        lower.endsWith(".txt") || lower.endsWith(".ciw")
          ? parseWosPlainText(text)
          : parseBibOrCsvFile(file.name, text);
      loaded.push(...parsed);
    }
    if (loaded.length === 0) {
      onToast(t("Không đọc được bản ghi hợp lệ", "No valid records parsed", "未解析到有效文献"));
      return;
    }
    const clean = deduplicateAndAuditRecords(loaded).uniqueRecords.map((r) => ({
      id: r.id,
      title: r.title,
      year: r.year,
      journal: r.journal,
      abstract: r.abstract,
      keywords: r.keywords,
      doi: r.doi || undefined,
    }));
    setDocs(clean);
    setDecisions({});
    setExclusionReasons({});
    setNotes({});
    setDecisionOrder([]);
    setViewTab("queue");
    onToast(
      t(
        `Đã nạp trực tiếp ${clean.length} bài (đã khử trùng) vào Xưởng Sàng lọc!`,
        `Directly loaded ${clean.length} unique papers into Active Screening!`,
        `已直接导入 ${clean.length} 篇去重文献至主动筛选台！`
      )
    );
  };

  const handleReset = () => {
    setDecisions({});
    setExclusionReasons({});
    setNotes({});
    setDecisionOrder([]);
    onStatsUpdated?.({ included: 0, excluded: 0 });
    onToast(t("Đã đặt lại phiên sàng lọc", "Screening session reset", "已重置筛选会话"));
  };

  const handleExportIncluded = () => {
    const includedDocs = docs.filter((d) => decisions[d.id] === "include");
    if (includedDocs.length === 0) {
      onToast(t("Chưa có bài nào được chọn (Include)", "No included records yet", "暂无已纳入（Include）文献"));
      return;
    }
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const csv =
      "\uFEFF" +
      [
        "Title,Year,Journal,DOI,Keywords,ReviewerNote,Abstract",
        ...includedDocs.map((d) =>
          [
            esc(d.title),
            esc(d.year),
            esc(d.journal),
            esc(d.doi || ""),
            esc(d.keywords),
            esc(notes[d.id] || ""),
            esc(d.abstract),
          ].join(",")
        ),
      ].join("\n");
    triggerDownload(csv, "screened_included_records.csv", "text/csv;charset=utf-8;");
    onToast(
      t(
        `Đã xuất ${includedDocs.length} bài đã chọn (Include)`,
        `Exported ${includedDocs.length} included articles`,
        `已导出 ${includedDocs.length} 篇纳入文献`
      )
    );
  };

  const handleExportFullLogCsv = () => {
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const csv =
      "\uFEFF" +
      [
        "Decision,ExclusionReason,ReviewerNote,Title,Year,Journal,DOI",
        ...docs.map((d) => {
          const dec = decisions[d.id] || "undecided";
          const reasonObj = EXCLUSION_REASONS.find((r) => r.id === exclusionReasons[d.id]);
          return [
            esc(dec),
            esc(dec === "exclude" && reasonObj ? reasonObj.en : ""),
            esc(notes[d.id] || ""),
            esc(d.title),
            esc(d.year),
            esc(d.journal),
            esc(d.doi || ""),
          ].join(",");
        }),
      ].join("\n");
    triggerDownload(csv, "full_screening_audit_log.csv", "text/csv;charset=utf-8;");
    onToast(
      t(
        "Đã xuất Toàn bộ Nhật ký Sàng lọc (Audit Log CSV)!",
        "Exported Full Screening Audit Log CSV!",
        "已导出完整筛选审计日志 CSV！"
      )
    );
  };

  const handleExportPrismaSummaryMd = () => {
    const reasonLines = EXCLUSION_REASONS.map((r) => {
      const cnt = Object.entries(decisions).filter(
        ([id, v]) => v === "exclude" && exclusionReasons[id] === r.id
      ).length;
      return `| ${r.en} | ${cnt} |`;
    });
    const md = [
      "# PRISMA 2020 Screening Summary",
      `- **Total Pool Screened**: ${docs.length}`,
      `- **Included**: ${ranked.includedCount}`,
      `- **Maybe / Pending Full-Text**: ${maybeCount}`,
      `- **Excluded**: ${ranked.excludedCount}`,
      `- **Consecutive Excludes at Stop**: ${ranked.consecutiveExcludes} (Threshold: ${stoppingThreshold})`,
      "",
      "## Exclusion Reasons Breakdown",
      "| Reason | Count (n) |",
      "| :--- | :---: |",
      ...reasonLines,
    ].join("\n");
    triggerDownload(md, "PRISMA_Screening_Summary.md", "text/markdown;charset=utf-8;");
    onToast(t("Đã xuất Bảng Tổng hợp Lý do Loại PRISMA (.md)!", "Exported PRISMA Exclusion Summary (.md)!", "已导出 PRISMA 排除理由汇总（.md）！"));
  };

  const renderHighlighted = (text: string) => {
    const incTerms = includeHighlightText
      .split(/[,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length >= 2);
    const excTerms = excludeHighlightText
      .split(/[,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length >= 2);
    const allTerms = [...incTerms, ...excTerms];
    if (allTerms.length === 0) return text;
    const escaped = allTerms.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    return text.split(regex).map((part, idx) => {
      const lower = part.toLowerCase();
      if (incTerms.includes(lower)) {
        return (
          <mark
            key={idx}
            className="px-1 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-semibold"
          >
            {part}
          </mark>
        );
      }
      if (excTerms.includes(lower)) {
        return (
          <mark
            key={idx}
            className="px-1 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200 font-semibold"
          >
            {part}
          </mark>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const reviewedList = useMemo(() => {
    if (viewTab === "included") return docs.filter((d) => decisions[d.id] === "include");
    if (viewTab === "maybe") return docs.filter((d) => decisions[d.id] === "maybe");
    if (viewTab === "excluded") return docs.filter((d) => decisions[d.id] === "exclude");
    return [];
  }, [docs, decisions, viewTab]);

  const stoppingReached = ranked.consecutiveExcludes >= stoppingThreshold;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
              <Sparkles size={13} />
              <span>
                {t(
                  "Sàng lọc Học máy TF-IDF + Phím tắt Rayyan + Dual Cohen's κ",
                  "Client-Side Active Learning · TF-IDF + Shortcuts + Dual Cohen's κ",
                  "本地主动学习筛选 · TF-IDF + 快捷键 + 双评审 Cohen's κ"
                )}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "04. Xưởng Sàng lọc Tiêu đề & Tóm tắt (ASReview / Rayyan Pro)",
                  "04. Active-Learning Title & Abstract Screening Studio",
                  "04. 主动学习标题与摘要筛选工作室（ASReview / Rayyan 模式）"
                )}
              </span>
              <GlossaryLink slug="active-learning-screening-tfidf" label="Active Learning ↗" compact />
              <GlossaryLink slug="cohens-kappa-coefficient" label="Cohen's κ ↗" compact />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <label className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <Upload size={13} />
              <span>{t("Nạp CSV/Bib/TXT", "Upload CSV/Bib/TXT", "直接上传文献")}</span>
              <input
                type="file"
                multiple
                accept=".csv,.bib,.ris,.txt,.ciw"
                className="hidden"
                onChange={(e) => handleDirectUpload(e.target.files)}
              />
            </label>
            {onSendToSynthesis && (
              <button
                type="button"
                onClick={() => {
                  const included = docs.filter((d) => decisions[d.id] === "include");
                  if (included.length === 0) {
                    onToast(t("Hãy chọn ít nhất 1 bài Include trước", "Include at least 1 paper first", "请先至少纳入 1 篇文献"));
                    return;
                  }
                  onSendToSynthesis(included);
                }}
                className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t("Bước 05 Synthesis", "Step 05 Synthesis", "送入步骤 05")}</span>
                <ArrowRight size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={handleExportIncluded}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={13} />
              <span>{t("CSV chọn", "Included CSV", "纳入 CSV")}</span>
            </button>
            <button
              type="button"
              onClick={handleExportFullLogCsv}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <FileText size={13} />
              <span>{t("Nhật ký đầy đủ", "Full Log CSV", "完整日志")}</span>
            </button>
            <button
              type="button"
              onClick={handleExportPrismaSummaryMd}
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={13} />
              <span>PRISMA MD</span>
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={decisionOrder.length === 0}
              className="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Undo2 size={13} />
              <span>(Z)</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
              title={t("Làm lại", "Reset", "重置")}
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* Live Counters + View Filter Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
          {(
            [
              {
                id: "queue" as const,
                count: queueUndecided.length,
                label: t("Hàng đợi AI", "AI Queue", "待筛队列"),
                tone: "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white",
              },
              {
                id: "included" as const,
                count: ranked.includedCount,
                label: t("Đã chọn (Include)", "Included", "已纳入"),
                tone: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300",
              },
              {
                id: "maybe" as const,
                count: maybeCount,
                label: t("Cân nhắc (Maybe)", "Maybe", "待定"),
                tone: "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300",
              },
              {
                id: "excluded" as const,
                count: ranked.excludedCount,
                label: t("Đã loại (Exclude)", "Excluded", "已排除"),
                tone: "bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300",
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setViewTab(item.id)}
              className={`p-3 rounded-xl border text-center cursor-pointer transition ${item.tone} ${
                viewTab === item.id ? "ring-2 ring-cyan-500 shadow-xs" : "opacity-85 hover:opacity-100"
              }`}
            >
              <div className="font-serif text-2xl font-bold">{item.count}</div>
              <div className="text-[11px] font-semibold">{item.label}</div>
            </button>
          ))}

          <div className="p-3 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-900 flex flex-col justify-center">
            <div className="font-serif text-2xl font-bold text-cyan-700 dark:text-cyan-300">
              {ranked.consecutiveExcludes}/{stoppingThreshold}
            </div>
            <div className="text-[11px] font-semibold text-cyan-800 dark:text-cyan-200">
              {t("Ngưỡng dừng SAFE", "SAFE Stop Rule", "安全停止阈值")}
            </div>
          </div>
        </div>

        {stoppingReached && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2 font-semibold">
            <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
            <span>
              {t(
                `Đã đạt ngưỡng dừng an toàn (${ranked.consecutiveExcludes} bài loại liên tiếp ≥ ${stoppingThreshold})! Bạn có thể dừng sàng lọc và ghi nhận quy tắc dừng trong báo cáo PRISMA.`,
                `SAFE stopping rule reached (${ranked.consecutiveExcludes} consecutive excludes ≥ ${stoppingThreshold})! You may stop screening and report this threshold in PRISMA.`,
                `已达到安全停止阈值（连续排除 ${ranked.consecutiveExcludes} 篇 ≥ ${stoppingThreshold}）！可安全停止筛选并在 PRISMA 中报告此规则。`
              )}
            </span>
          </div>
        )}
      </section>

      {/* Main Screening Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {viewTab === "queue" ? (
            topCandidate ? (
              <article className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-cyan-500/70 p-6 shadow-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300">
                    {t("Bài ưu tiên cao nhất tiếp theo", "Next Priority Paper", "下一篇最高优先级文献")} ·{" "}
                    {topCandidate.relevanceScore}% {t("Độ liên quan", "Relevance", "相关度")}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {topCandidate.year || "n.d."} · {topCandidate.journal}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {renderHighlighted(topCandidate.title)}
                </h3>

                {topCandidate.abstract ? (
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {renderHighlighted(topCandidate.abstract)}
                  </p>
                ) : (
                  <p className="text-xs italic text-slate-400">
                    {t("Bản ghi không có abstract.", "No abstract in metadata.", "该记录暂无摘要。")}
                  </p>
                )}

                {topCandidate.keywords && (
                  <div className="flex flex-wrap gap-1.5">
                    {topCandidate.keywords.split(/[;,]/).map((kw) => {
                      const clean = kw.trim();
                      if (!clean) return null;
                      return (
                        <span
                          key={clean}
                          className="px-2 py-0.5 rounded-md text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {clean}
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Reviewer Note Input */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs">
                  <StickyNote size={13} className="text-amber-500 shrink-0" />
                  <input
                    type="text"
                    value={notes[topCandidate.id] || ""}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [topCandidate.id]: e.target.value }))
                    }
                    placeholder={t(
                      "Ghi chú nhanh cho bài này (tùy chọn — sẽ xuất kèm trong CSV)...",
                      "Optional reviewer note (saved & exported in CSV)...",
                      "可选评审备注（将随 CSV 导出）..."
                    )}
                    className="w-full bg-transparent text-xs focus:outline-none text-slate-800 dark:text-slate-200"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-500">
                        {t("Lý do loại PRISMA:", "PRISMA Exclusion Reason:", "PRISMA 排除理由：")}
                      </span>
                      <select
                        value={selectedReason}
                        onChange={(e) => setSelectedReason(e.target.value)}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200"
                      >
                        {EXCLUSION_REASONS.map((r) => (
                          <option key={r.id} value={r.id}>
                            {t(r.vi, r.en, r.zh)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <Keyboard size={12} /> I · M · E · Z
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDecide(topCandidate.id, "include")}
                        className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <CheckCircle2 size={16} />
                        <span>{t("Chọn (I)", "Include (I)", "纳入 (I)")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecide(topCandidate.id, "maybe")}
                        className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <HelpCircle size={16} />
                        <span>{t("Cân nhắc (M)", "Maybe (M)", "待定 (M)")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecide(topCandidate.id, "exclude")}
                        className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <XCircle size={16} />
                        <span>{t("Loại (E)", "Exclude (E)", "排除 (E)")}</span>
                      </button>
                    </div>

                    {topCandidate.doi && (
                      <a
                        href={
                          topCandidate.doi.startsWith("http")
                            ? topCandidate.doi
                            : `https://doi.org/${topCandidate.doi}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                      >
                        DOI <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ) : (
              <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-8 text-center space-y-2">
                <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
                <h3 className="font-serif text-xl font-bold text-emerald-950 dark:text-emerald-100">
                  {t("Đã hoàn thành hàng đợi sàng lọc!", "Screening queue completed!", "已完成全部队列筛选！")}
                </h3>
                <p className="text-xs text-emerald-800 dark:text-emerald-200">
                  {maybeCount > 0
                    ? t(
                        `Bạn còn ${maybeCount} bài ở tab Cân nhắc (Maybe) cần chốt lại.`,
                        `You still have ${maybeCount} paper(s) in the Maybe tab to finalize.`,
                        `您还有 ${maybeCount} 篇“待定”文献需要最终确认。`
                      )
                    : t(
                        "Bấm Xuất CSV chọn hoặc chuyển sang Bước 05 Synthesis Lab.",
                        "Export your Included CSV or proceed to Step 05 Synthesis Lab.",
                        "请导出已纳入 CSV 或进入步骤 05 合成分析。"
                      )}
                </p>
              </div>
            )
          ) : (
            /* Reviewed Tabs: Included / Maybe / Excluded */
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {viewTab === "included"
                    ? t(`Danh sách Đã chọn (${reviewedList.length})`, `Included Papers (${reviewedList.length})`, `已纳入文献（${reviewedList.length}）`)
                    : viewTab === "maybe"
                      ? t(`Danh sách Cân nhắc (${reviewedList.length})`, `Maybe / Needs Full-Text (${reviewedList.length})`, `待定文献（${reviewedList.length}）`)
                      : t(`Danh sách Đã loại (${reviewedList.length})`, `Excluded Papers (${reviewedList.length})`, `已排除文献（${reviewedList.length}）`)}
                </h3>
                <button
                  type="button"
                  onClick={() => setViewTab("queue")}
                  className="text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {t("← Quay lại Hàng đợi AI", "← Back to AI Queue", "← 返回 AI 队列")}
                </button>
              </div>

              {reviewedList.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">
                  {t("Chưa có bài nào trong nhóm này.", "No papers in this bucket yet.", "该分类暂无文献。")}
                </p>
              ) : (
                <div className="space-y-2.5 max-h-[520px] overflow-y-auto">
                  {reviewedList.map((item) => {
                    const reasonObj = EXCLUSION_REASONS.find((r) => r.id === exclusionReasons[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
                      >
                        <div className="font-bold text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500">
                          {item.year || "n.d."} · {item.journal}
                          {viewTab === "excluded" && reasonObj && (
                            <span className="ml-2 px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                              {t(reasonObj.vi, reasonObj.en, reasonObj.zh)}
                            </span>
                          )}
                        </div>
                        {notes[item.id] && (
                          <div className="text-[11px] text-amber-800 dark:text-amber-300 italic">
                            Note: {notes[item.id]}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {viewTab !== "included" && (
                            <button
                              type="button"
                              onClick={() => handleDecide(item.id, "include")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer"
                            >
                              {t("Chuyển sang Chọn", "Move to Include", "改为纳入")}
                            </button>
                          )}
                          {viewTab !== "maybe" && (
                            <button
                              type="button"
                              onClick={() => handleDecide(item.id, "maybe")}
                              className="px-2.5 py-1 rounded-lg bg-amber-500 text-white font-bold cursor-pointer"
                            >
                              {t("Chuyển sang Maybe", "Move to Maybe", "改为待定")}
                            </button>
                          )}
                          {viewTab !== "excluded" && (
                            <button
                              type="button"
                              onClick={() => handleDecide(item.id, "exclude")}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                            >
                              {t("Chuyển sang Loại", "Move to Exclude", "改为排除")}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Live Re-Ranked Queue Preview */}
          {viewTab === "queue" && queueUndecided.length > 1 && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                {t(
                  "Hàng đợi tự động xếp hạng lại (TF-IDF + Cosine)",
                  "Live Re-Ranked Queue (Next Up)",
                  "实时重排队列（TF-IDF + Cosine）"
                )}
              </div>
              <div className="space-y-1.5">
                {queueUndecided.slice(1, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                  >
                    <span className="truncate text-slate-700 dark:text-slate-200">{item.title}</span>
                    <span className="font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-400 shrink-0">
                      {item.relevanceScore}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Recall Curve + SAFE Stopping Rule + Keyword Highlighter */}
        <aside className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
            <TrendingUp size={15} className="text-cyan-600" />
            <span>
              {t(
                "Biểu đồ Đường cong Phát hiện (Recall Curve)",
                "Live Discovery Recall Curve",
                "实时发现召回曲线（Recall Curve）"
              )}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {ranked.recallCurve.length === 0 ? (
              <div className="h-36 flex items-center justify-center text-xs text-slate-400 text-center">
                {t(
                  "Bấm Chọn hoặc Loại ít nhất 1 bài để vẽ đường cong phát hiện.",
                  "Screen at least 1 paper to plot the active-learning recall curve.",
                  "至少筛选 1 篇文献后即可绘制主动学习召回曲线。"
                )}
              </div>
            ) : (
              <svg viewBox="0 0 280 120" className="w-full h-36">
                <line x1="25" y1="100" x2="270" y2="100" stroke="currentColor" strokeOpacity="0.2" />
                <line x1="25" y1="10" x2="25" y2="100" stroke="currentColor" strokeOpacity="0.2" />
                <polyline
                  fill="none"
                  stroke="#0891b2"
                  strokeWidth="2.5"
                  points={ranked.recallCurve
                    .map((pt) => {
                      const x = 25 + (pt.screened / Math.max(1, docs.length)) * 240;
                      const y = 100 - (pt.included / Math.max(1, ranked.includedCount || 1)) * 85;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
                <text x="145" y="116" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">
                  {t("Số bài đã sàng lọc", "Papers Screened", "已筛选文献数")}
                </text>
              </svg>
            )}
          </div>

          {/* Configurable SAFE Stopping Rule Meter */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs space-y-2">
            <div className="flex items-center justify-between gap-2 font-bold text-amber-950 dark:text-amber-100">
              <span>{t("Ngưỡng dừng an toàn (SAFE Rule):", "SAFE Stopping Threshold:", "安全停止规则阈值：")}</span>
              <input
                type="number"
                min={5}
                max={200}
                value={stoppingThreshold}
                onChange={(e) => setStoppingThreshold(Math.max(5, Number(e.target.value) || 25))}
                className="w-16 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 font-mono text-xs text-center"
              />
            </div>
            <div className="h-2 rounded-full bg-amber-200/70 dark:bg-amber-950 overflow-hidden">
              <div
                className={`h-full transition-all ${stoppingReached ? "bg-emerald-600" : "bg-amber-500"}`}
                style={{ width: `${Math.min(100, Math.round((ranked.consecutiveExcludes / Math.max(1, stoppingThreshold)) * 100))}%` }}
              />
            </div>
            <p className="text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
              {t(
                "Khi số bài loại liên tiếp chạm ngưỡng này, đường cong Recall đã bão hòa và nhóm có thể dừng sàng lọc minh bạch theo PRISMA.",
                "When consecutive excludes reach this threshold, recall has plateaued and you may halt transparently under PRISMA.",
                "当连续排除数达到此阈值时，召回曲线趋于饱和，可按 PRISMA 规范透明停止筛选。"
              )}
            </p>
          </div>

          {/* Keyword Highlighter Controls */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
              <Highlighter size={13} className="text-emerald-600" />
              {t("Tô màu từ khóa sàng lọc nhanh", "Keyword Highlighter", "筛选关键词高亮")}
            </div>
            <div className="space-y-1.5">
              <input
                type="text"
                value={includeHighlightText}
                onChange={(e) => setIncludeHighlightText(e.target.value)}
                placeholder="Include keywords (green)..."
                className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 text-[11px]"
              />
              <input
                type="text"
                value={excludeHighlightText}
                onChange={(e) => setExcludeHighlightText(e.target.value)}
                placeholder="Exclude keywords (red)..."
                className="w-full px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-900 text-[11px]"
              />
            </div>
            {Object.keys(exclusionReasons).length > 0 && (
              <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                {t("Thống kê lý do loại:", "Exclusion breakdown:", "排除理由统计：")}{" "}
                {EXCLUSION_REASONS.map((r) => {
                  const cnt = Object.entries(decisions).filter(
                    ([id, v]) => v === "exclude" && exclusionReasons[id] === r.id
                  ).length;
                  return cnt > 0 ? `${t(r.vi, r.en, r.zh)}: ${cnt}` : null;
                })
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Dual-Reviewer Cohen's Kappa & Conflict Resolver */}
      <DualKappaPanel
        languageMode={languageMode}
        docs={docs}
        reviewerADecisions={decisions}
        onResolveConflict={(docId, verdict) => handleDecide(docId, verdict)}
        onToast={onToast}
      />
    </div>
  );
}
