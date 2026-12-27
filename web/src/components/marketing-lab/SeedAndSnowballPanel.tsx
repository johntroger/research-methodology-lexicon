"use client";

import React, { useMemo, useState } from "react";
import {
  Copy,
  Check,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  XCircle,
  GitBranch,
  ArrowRight,
  Plus,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { translateBooleanToSixDatabases } from "@/lib/research-lab-algorithms";
import { ScreeningDoc } from "@/lib/marketing-lab-algorithms";

interface SeedAndSnowballPanelProps {
  languageMode: SupportedLanguage;
  queryText: string;
  onAppendKeyword?: (term: string) => void;
  onSendToScreening?: (docs: ScreeningDoc[]) => void;
  onToast: (msg: string) => void;
}

interface SeedCheckResult {
  totalSubmitted: number;
  resolvedCount: number;
  matchedCount: number;
  recallPercent: number;
  results: {
    doi: string;
    foundInOpenAlex: boolean;
    matched: boolean;
    title: string;
    year: number | null;
    journal: string;
    missingGroups: string[][];
    suggestedKeywords: string[];
  }[];
}

interface SnowballWork {
  id: string;
  title: string;
  year: number | null;
  journal: string;
  citedBy: number;
  doi: string | null;
  abstract: string;
  keywords: string;
}

export default function SeedAndSnowballPanel({
  languageMode,
  queryText,
  onAppendKeyword,
  onSendToScreening,
  onToast,
}: SeedAndSnowballPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [copiedDb, setCopiedDb] = useState<string | null>(null);
  const [seedInput, setSeedInput] = useState(
    "10.1016/j.jbusres.2021.04.070\n10.1111/ijcs.12695"
  );
  const [seedLoading, setSeedLoading] = useState(false);
  const [seedResult, setSeedResult] = useState<SeedCheckResult | null>(null);

  const [snowballDoi, setSnowballDoi] = useState("10.1016/j.jbusres.2021.04.070");
  const [snowballLoading, setSnowballLoading] = useState(false);
  const [snowballData, setSnowballData] = useState<{
    seedTitle: string;
    backward: SnowballWork[];
    forward: SnowballWork[];
  } | null>(null);

  const sixDb = useMemo(
    () => translateBooleanToSixDatabases(queryText),
    [queryText]
  );

  const handleCopy = async (key: string, text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDb(key);
      onToast(t("Đã sao chép cú pháp!", "Copied query syntax!", "已复制检索式！"));
      setTimeout(() => setCopiedDb(null), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const handleRunSeedCheck = async () => {
    const dois = seedInput
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!queryText.trim() || dois.length === 0) {
      onToast(
        t(
          "Nhập chuỗi Boolean và ít nhất 1 DOI bài hạt giống",
          "Enter a Boolean query and at least one seed DOI",
          "请输入布尔检索式与至少 1 个种子文献 DOI"
        )
      );
      return;
    }
    setSeedLoading(true);
    try {
      const res = await fetch("/api/research-lab/seed-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText, dois }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast(json.error || "Seed check failed");
      } else {
        setSeedResult(json);
      }
    } catch {
      onToast(t("Lỗi kết nối OpenAlex", "Network error calling OpenAlex", "连接 OpenAlex 失败"));
    } finally {
      setSeedLoading(false);
    }
  };

  const handleRunSnowball = async () => {
    if (!snowballDoi.trim()) return;
    setSnowballLoading(true);
    try {
      const res = await fetch("/api/research-lab/snowball", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doi: snowballDoi.trim() }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast(json.error || "Snowball failed");
      } else {
        setSnowballData({
          seedTitle: json.seedTitle,
          backward: json.backward || [],
          forward: json.forward || [],
        });
      }
    } catch {
      onToast(t("Lỗi kết nối OpenAlex", "Network error", "网络错误"));
    } finally {
      setSnowballLoading(false);
    }
  };

  const dbCards = [
    { key: "scopus", name: "Scopus", value: sixDb.scopus },
    { key: "wos", name: "Web of Science", value: sixDb.wos },
    { key: "pubmed", name: "PubMed ([tiab])", value: sixDb.pubmed },
    { key: "ebsco", name: "EBSCO / BSC (Nn)", value: sixDb.ebsco },
    { key: "dimensions", name: "Dimensions / OpenAlex", value: sixDb.dimensions },
    {
      key: "gs",
      name: sixDb.googleScholarTruncated
        ? "Google Scholar (≤256 chars · auto-trimmed)"
        : "Google Scholar (≤256 chars)",
      value: sixDb.googleScholar,
    },
  ];

  return (
    <div className="space-y-5 mt-6">
      {/* 1. 6-Database Auto-Translator */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            {t(
              "Dịch chuỗi Boolean sang 6 Cơ sở dữ liệu (Scopus, WoS, PubMed, EBSCO, Dimensions, Google Scholar)",
              "6-Database Boolean Syntax Translator",
              "6 大数据库布尔检索式自动互译"
            )}
          </h3>
          <GlossaryLink slug="prisma-s-search-reporting" label="PRISMA-S ↗" compact />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dbCards.map((c) => (
            <div
              key={c.key}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-3 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {c.name}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(c.key, c.value)}
                  className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-500 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedDb === c.key ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                  {t("Chép", "Copy", "复制")}
                </button>
              </div>
              <pre className="text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words max-h-24 overflow-y-auto">
                {c.value || "—"}
              </pre>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Seed Paper Sensitivity Check + 3. Citation Snowballing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Seed Paper Recall Check */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 p-5 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-600" />
              <span>
                {t(
                  "Kiểm định Độ nhạy bằng Bài Hạt giống (Seed Papers)",
                  "Gold-Standard Seed Paper Recall Check",
                  "种子文献召回率验证（Seed Recall）"
                )}
              </span>
            </h3>
            <GlossaryLink slug="seed-paper-validation" label="Seed Recall ↗" compact />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t(
              "Dán 2–10 DOI bài báo kinh điển bắt buộc phải xuất hiện (mỗi dòng 1 DOI). Hệ thống kiểm tra độ bao phủ (Recall %) của chuỗi Boolean hiện tại.",
              "Paste 2–10 gold-standard DOIs (one per line) that your query must capture. Checks recall % and surfaces missing keywords.",
              "每行粘贴 1 个必中经典文献 DOI，自动检测当前检索式召回率并提示缺失关键词。"
            )}
          </p>
          <textarea
            rows={3}
            value={seedInput}
            onChange={(e) => setSeedInput(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          />
          <button
            type="button"
            disabled={seedLoading}
            onClick={handleRunSeedCheck}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {seedLoading ? <Loader2 size={13} className="animate-spin" /> : <ShieldCheck size={13} />}
            <span>{t("Chạy kiểm định Seed Recall", "Run Seed Recall Check", "运行种子文献验证")}</span>
          </button>

          {seedResult && (
            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>
                  {t("Độ bao phủ (Seed Recall):", "Seed Recall:", "种子召回率：")}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono ${
                    seedResult.recallPercent >= 80
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                  }`}
                >
                  {seedResult.matchedCount}/{seedResult.resolvedCount} ({seedResult.recallPercent}%)
                </span>
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {seedResult.results.map((r) => (
                  <div
                    key={r.doi}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-xs space-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-white leading-snug">
                        {r.title}
                      </span>
                      {r.matched ? (
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle size={15} className="text-rose-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {r.year || "n.d."} · {r.journal} · {r.doi}
                    </div>
                    {!r.matched && r.suggestedKeywords.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {r.suggestedKeywords.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => onAppendKeyword?.(`"${kw.toLowerCase()}"`)}
                            className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-mono inline-flex items-center gap-0.5 cursor-pointer"
                          >
                            <Plus size={10} />
                            {kw}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Citation Snowballing (Backward & Forward) */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 p-5 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <GitBranch size={18} className="text-cyan-600" />
              <span>
                {t(
                  "Truy vết Trích dẫn (Forward & Backward Snowballing)",
                  "Citation Snowballing (Backward & Forward)",
                  "引文滚雪球追踪（前向与后向）"
                )}
              </span>
            </h3>
            <GlossaryLink slug="snowballing-citation-chaining" label="Snowballing ↗" compact />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t(
              "Nhập DOI 1 bài báo gốc để kéo danh sách tài liệu được trích dẫn (Backward) và các bài mới trích dẫn nó (Forward), nạp thẳng sang Bước 04.",
              "Enter any seed DOI to fetch Backward References and Forward Citations from OpenAlex and send them directly to Step 04 Screening.",
              "输入核心文献 DOI，从 OpenAlex 提取参考文献（后向）与施引文献（前向），一键导入步骤 04 筛选池。"
            )}
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={snowballDoi}
              onChange={(e) => setSnowballDoi(e.target.value)}
              placeholder="10.1016/j.jbusres.2021.04.070"
              className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
            />
            <button
              type="button"
              disabled={snowballLoading}
              onClick={handleRunSnowball}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {snowballLoading ? <Loader2 size={13} className="animate-spin" /> : <GitBranch size={13} />}
              <span>{t("Chạy Snowball", "Run Snowball", "开始追踪")}</span>
            </button>
          </div>

          {snowballData && (
            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-xs">
                  {snowballData.seedTitle}
                </span>
                {onSendToScreening && (
                  <button
                    type="button"
                    onClick={() => {
                      const combined = [...snowballData.backward, ...snowballData.forward];
                      const docs: ScreeningDoc[] = combined.map((w, idx) => ({
                        id: `snow-${idx}-${w.id}`,
                        title: w.title,
                        year: w.year ? String(w.year) : "",
                        journal: w.journal,
                        abstract: w.abstract,
                        keywords: w.keywords,
                        doi: w.doi || undefined,
                      }));
                      onSendToScreening(docs);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>
                      {t(
                        `Nạp ${snowballData.backward.length + snowballData.forward.length} bài sang Bước 04`,
                        `Send ${snowballData.backward.length + snowballData.forward.length} to Step 04`,
                        `将 ${snowballData.backward.length + snowballData.forward.length} 篇送入步骤 04`
                      )}
                    </span>
                    <ArrowRight size={11} />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs max-h-52 overflow-y-auto">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-bold text-slate-500">
                    BACKWARD ({snowballData.backward.length})
                  </div>
                  {snowballData.backward.slice(0, 6).map((w) => (
                    <div key={w.id} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="font-semibold line-clamp-2">{w.title}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        {w.year || "n.d."} · {w.citedBy} cites
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-bold text-cyan-600">
                    FORWARD ({snowballData.forward.length})
                  </div>
                  {snowballData.forward.slice(0, 6).map((w) => (
                    <div key={w.id} className="p-2 rounded-lg bg-cyan-50/40 dark:bg-cyan-950/20 border border-cyan-200/70 dark:border-cyan-900/50">
                      <div className="font-semibold line-clamp-2">{w.title}</div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        {w.year || "n.d."} · {w.citedBy} cites
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
