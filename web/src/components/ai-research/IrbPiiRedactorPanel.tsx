"use client";

import React, { useMemo, useState } from "react";
import { ShieldAlert, Lock, Unlock, Copy, Check, Download, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  redactPiiLocally,
  SAMPLE_IRB_TRANSCRIPT_VI,
  SAMPLE_IRB_TRANSCRIPT_EN,
  type PiiMappingEntry,
} from "@/lib/ai-research-algorithms";
import { restorePseudonymizedText } from "@/lib/ai-compliance-credit-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface IrbPiiRedactorPanelProps {
  languageMode: SupportedLanguage;
  onRedactionComplete?: (count: number) => void;
  onToast?: (msg: string) => void;
}

export default function IrbPiiRedactorPanel({
  languageMode,
  onRedactionComplete,
  onToast,
}: IrbPiiRedactorPanelProps) {
  const [mode, setMode] = useState<"redact" | "restore">("redact");
  const [rawText, setRawText] = useState("");
  const [customTerms, setCustomTerms] = useState("");
  const [aiReturnText, setAiReturnText] = useState("");
  const [customKeyJson, setCustomKeyJson] = useState("");
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const result = useMemo(
    () => redactPiiLocally(rawText, customTerms),
    [rawText, customTerms]
  );

  const activeRestoreMappings = useMemo<PiiMappingEntry[]>(() => {
    if (customKeyJson.trim()) {
      try {
        const parsed = JSON.parse(customKeyJson);
        const list = Array.isArray(parsed) ? parsed : parsed?.mappings;
        if (Array.isArray(list)) return list;
      } catch {
        return result.mappings;
      }
    }
    return result.mappings;
  }, [customKeyJson, result.mappings]);

  const restoreResult = useMemo(
    () => restorePseudonymizedText(aiReturnText, activeRestoreMappings),
    [aiReturnText, activeRestoreMappings]
  );

  const handleCopySafe = async () => {
    if (!result.redactedText) return;
    try {
      await navigator.clipboard.writeText(result.redactedText);
      setCopied(true);
      onRedactionComplete?.(result.totalReplacements);
      onToast?.(
        t(
          `Đã chép văn bản đã ẩn danh (${result.totalReplacements} thực thể nhạy cảm)`,
          `Copied anonymized text (${result.totalReplacements} PII entities masked)`,
          `已复制匿名化文本（已脱敏 ${result.totalReplacements} 处敏感信息）`
        )
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadKey = () => {
    if (result.mappings.length === 0) return;
    const payload = JSON.stringify(
      {
        warning: "KEEP LOCAL — DO NOT UPLOAD THIS MAPPING KEY TO ANY PUBLIC AI",
        generatedAt: new Date().toISOString(),
        mappings: result.mappings,
      },
      null,
      2
    );
    downloadTextFile(payload, makeReportFilename("irb-redaction-key", "local", "json"));
    onRedactionComplete?.(result.totalReplacements);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
            <Lock size={13} />
            <span>
              {t(
                "XƯỞNG ẨN DANH DỮ LIỆU IRB CỤC BỘ · 0 BYTE GỬI LÊN MÁY CHỦ",
                "100% BROWSER-LOCAL IRB PII REDACTOR · ZERO SERVER UPLOAD",
                "100% 浏览器本地 IRB 隐私脱敏工作台 · 零数据上传"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Ẩn danh biên bản phỏng vấn & dữ liệu nhạy cảm trước khi dán vào AI",
                "Mask names, emails, phones, IDs & organizations locally before prompting LLMs",
                "在发送给 AI 之前本地脱敏访谈记录中的姓名、邮箱、电话与机构名"
              )}
            </span>
            <GlossaryLink slug="de-identification-anonymization" label="Anonymization ↗" compact />
            <GlossaryLink slug="zero-data-retention-zdr" label="ZDR ↗" compact />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-emerald-200 dark:border-slate-700 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("redact")}
              className={`px-2.5 py-1 rounded-lg cursor-pointer inline-flex items-center gap-1 ${
                mode === "redact" ? "bg-emerald-600 text-white" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Lock size={11} />
              <span>{t("1. Ẩn danh PII", "1. Redact PII", "1. 本地脱敏")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("restore");
                if (!aiReturnText && result.redactedText) setAiReturnText(result.redactedText);
              }}
              className={`px-2.5 py-1 rounded-lg cursor-pointer inline-flex items-center gap-1 ${
                mode === "restore" ? "bg-emerald-600 text-white" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Unlock size={11} />
              <span>{t("2. Giải mã khôi phục", "2. Restore Key", "2. 本地还原")}</span>
            </button>
          </div>
          {mode === "redact" && (
            <button
              type="button"
              onClick={() =>
                setRawText(languageMode === "vi" ? SAMPLE_IRB_TRANSCRIPT_VI : SAMPLE_IRB_TRANSCRIPT_EN)
              }
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 cursor-pointer shrink-0 inline-flex items-center gap-1"
            >
              <Sparkles size={12} />
              <span>{t("Biên bản mẫu", "Sample", "示例")}</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {mode === "restore" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                {t("1. Dán kết quả AI trả về (chứa [PARTICIPANT_01], [ORG_01]...)", "1. Paste AI Output Containing Pseudonym Tokens", "1. 粘贴含脱敏占位符的 AI 返回结果")}
              </label>
              <textarea
                rows={5}
                value={aiReturnText}
                onChange={(e) => setAiReturnText(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono"
              />
              <textarea
                rows={2}
                value={customKeyJson}
                onChange={(e) => setCustomKeyJson(e.target.value)}
                placeholder={t(
                  "Tùy chọn: Dán nội dung file khóa .json đã tải trước đó (nếu để trống sẽ dùng khóa phiên hiện tại)...",
                  "Optional: Paste previously downloaded .json key (leave blank to use current session key)...",
                  "可选：粘贴之前下载的 .json 密钥文件内容（留空则自动使用当前会话密钥）..."
                )}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11px] font-mono"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  {t("2. Bản khôi phục cục bộ trên máy bạn", "2. Restored Original Output (Local Only)", "2. 本地还原后的原始文本")}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {t(`Đã khôi phục ${restoreResult.restoredCount} vị trí`, `${restoreResult.restoredCount} restored`, `已还原 ${restoreResult.restoredCount} 处`)}
                </span>
              </div>
              <textarea
                rows={7}
                readOnly
                value={restoreResult.restoredText}
                className="w-full p-3 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 text-xs font-mono"
              />
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              {t("1. Văn bản gốc (chứa dữ liệu định danh PII)", "1. Raw Text (Contains PII)", "1. 原始文本（含敏感身份信息）")}
            </label>
            <textarea
              rows={6}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={t(
                "Dán biên bản phỏng vấn, phản hồi mở khảo sát hoặc ghi chú thực địa tại đây...",
                "Paste interview transcripts, open-ended survey answers, or field notes here...",
                "在此粘贴访谈逐字稿、开放题回答或田野笔记..."
              )}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
            />
            <input
              type="text"
              value={customTerms}
              onChange={(e) => setCustomTerms(e.target.value)}
              placeholder={t(
                "Từ khóa nhạy cảm bổ sung cần che (cách nhau bởi dấu phẩy, VD: Tên dự án, Mã bệnh viện)...",
                "Extra custom sensitive terms to mask (comma-separated, e.g., Project Alpha, Clinic X)...",
                "额外需要脱敏的自定义词（逗号分隔，如项目代号、内部机构名）..."
              )}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                {t("2. Bản sạch an toàn để gửi vào LLM", "2. LLM-Safe Pseudonymized Output", "2. 可安全输入 LLM 的脱敏文本")}
              </label>
              <span className="text-[11px] font-mono font-bold text-slate-500">
                {t(
                  `Đã che ${result.totalReplacements} vị trí`,
                  `${result.totalReplacements} masked`,
                  `已脱敏 ${result.totalReplacements} 处`
                )}
              </span>
            </div>
            <textarea
              rows={6}
              readOnly
              value={result.redactedText}
              placeholder={t(
                "Văn bản sau khi thay thế nhất quán [PARTICIPANT_01], [ORG_01], [EMAIL_01]... sẽ hiện tại đây.",
                "Consistently pseudonymized output ([PARTICIPANT_01], [ORG_01], [EMAIL_01]...) appears here.",
                "一致替换后的文本（[PARTICIPANT_01]、[ORG_01]、[EMAIL_01]...）将在此显示。"
              )}
              className="w-full p-3 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 text-xs font-mono leading-relaxed"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!result.redactedText}
                onClick={handleCopySafe}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? t("Đã chép bản sạch", "Copied Safe Text", "已复制安全文本") : t("Chép bản sạch cho AI", "Copy LLM-Safe Text", "复制脱敏文本")}</span>
              </button>
              <button
                type="button"
                disabled={result.mappings.length === 0}
                onClick={handleDownloadKey}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={12} />
                <span>{t("Tải khóa giải mã cục bộ (.json)", "Download Local Key (.json)", "下载本地映射密钥 (.json)")}</span>
              </button>
            </div>
          </div>
        </div>
        )}

        {mode === "redact" && result.mappings.length > 0 && (
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2 text-[11px]">
            <ShieldAlert size={14} className="text-amber-600 shrink-0" />
            <span className="font-bold text-slate-700 dark:text-slate-200">
              {t("Thực thể đã phát hiện:", "Detected entities:", "已识别敏感实体：")}
            </span>
            {result.mappings.map((m) => (
              <span
                key={m.token}
                className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono"
              >
                <strong className="text-emerald-700 dark:text-emerald-400">{m.token}</strong> ← {m.original} (×{m.count})
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
