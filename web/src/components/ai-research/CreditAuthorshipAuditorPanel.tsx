"use client";

import React, { useMemo, useState } from "react";
import {
  Scale,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Copy,
  Check,
  Download,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  CREDIT_14_ROLES,
  PUBLISHER_PROFILES,
  DEFAULT_CREDIT_MAP,
  auditCreditAgainstPublisher,
  type CreditAiUsage,
  type CreditRoleMap,
  type PublisherProfileId,
} from "@/lib/ai-compliance-credit-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface CreditAuthorshipAuditorPanelProps {
  languageMode: SupportedLanguage;
  onSaveStatement?: (text: string) => void;
  onToast?: (msg: string) => void;
}

export default function CreditAuthorshipAuditorPanel({
  languageMode,
  onSaveStatement,
  onToast,
}: CreditAuthorshipAuditorPanelProps) {
  const [publisherId, setPublisherId] = useState<PublisherProfileId>("elsevier");
  const [toolName, setToolName] = useState("Claude 3.7 Sonnet / Gemini 2.5 Pro");
  const [roleMap, setRoleMap] = useState<CreditRoleMap>(DEFAULT_CREDIT_MAP);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const audit = useMemo(
    () => auditCreditAgainstPublisher(roleMap, publisherId, toolName),
    [roleMap, publisherId, toolName]
  );

  const statement = audit.combinedStatement[languageMode];

  const handleCopyAndSave = async () => {
    try {
      await navigator.clipboard.writeText(statement);
      setCopied(true);
      onSaveStatement?.(statement);
      onToast?.(
        t(
          "Đã chép & lưu Tuyên bố CRediT + AI vào AI Passport!",
          "Copied & saved CRediT + AI Disclosure to AI Passport!",
          "已复制并将 CRediT + AI 披露声明保存至 AI Passport！"
        )
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleExportPack = () => {
    const pub = PUBLISHER_PROFILES.find((p) => p.id === publisherId)?.label ?? publisherId;
    const md = [
      `# Pre-Submission Ethics & CRediT AI Disclosure Pack (${pub})`,
      `- **Compliance Score:** ${audit.complianceScore}/100 (${audit.status})`,
      `- **Placement Guidance:** ${t(audit.placementVi, audit.placementEn, audit.placementZh)}`,
      "",
      "## CRediT 14-Role AI Boundary Matrix",
      "| CRediT Role | Mode |",
      "|---|---|",
      ...CREDIT_14_ROLES.map((r) => `| ${r.nameEn} | ${roleMap[r.id] || "human"} |`),
      "",
      "## Combined CRediT & AI Transparency Statement",
      statement,
    ].join("\n");
    downloadTextFile(md, makeReportFilename("credit-ai-disclosure", publisherId, "md"));
    onSaveStatement?.(statement);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-purple-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Scale size={13} />
            <span>
              {t(
                "KIỂM TOÁN 14 VAI TRÒ TÁC GIẢ CRediT TAXONOMY & XUNG ĐỘT CHÍNH SÁCH NHÀ XUẤT BẢN",
                "CRediT 14-ROLE AUTHORSHIP & PUBLISHER AI POLICY CONFLICT AUDITOR",
                "CRediT 14 项作者角色与出版商 AI 政策冲突审计器"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Phân định rõ vai trò Con người ↔ AI trên 14 mục CRediT & sinh tuyên bố chuẩn từng NXB",
                "Map human vs. AI boundaries across all 14 CRediT roles & detect publisher policy conflicts",
                "在 14 项 CRediT 角色上界定人机分工，自动拦截出版商禁令并生成合规声明"
              )}
            </span>
            <GlossaryLink slug="credit-contributor-roles-taxonomy" label="CRediT ↗" compact />
            <GlossaryLink slug="ai-disclosure-statement" label="COPE/ICMJE ↗" compact />
          </h2>
        </div>

        <div
          className={`px-3 py-1.5 rounded-xl font-mono text-sm font-bold border shrink-0 ${
            audit.complianceScore >= 85
              ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
              : audit.complianceScore >= 60
                ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
          }`}
        >
          {t("An toàn:", "Score:", "合规分：")} {audit.complianceScore}/100
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5 text-xs">
        {/* Publisher & Tool Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold mb-1">
              {t("Nhà xuất bản / Tạp chí mục tiêu", "Target Publisher / Journal", "目标出版商 / 期刊")}
            </label>
            <select
              value={publisherId}
              onChange={(e) => setPublisherId(e.target.value as PublisherProfileId)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
            >
              {PUBLISHER_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold mb-1">
              {t("Tên công cụ & phiên bản AI đã dùng", "AI Tool Name & Version Used", "使用的 AI 工具名称与版本")}
            </label>
            <input
              type="text"
              value={toolName}
              onChange={(e) => setToolName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>
        </div>

        {/* 14-Role CRediT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
          {CREDIT_14_ROLES.map((role) => {
            const val = roleMap[role.id] ?? "human";
            const hasConflict = audit.conflicts.some((c) => c.roleId === role.id);
            return (
              <div
                key={role.id}
                className={`p-3 rounded-xl border flex flex-col justify-between gap-2 ${
                  hasConflict
                    ? "bg-rose-50/70 dark:bg-rose-950/25 border-rose-300 dark:border-rose-800"
                    : val !== "human"
                      ? "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                }`}
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white leading-tight">
                    {t(role.nameVi, role.nameEn, role.nameZh)}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">{role.nameEn}</div>
                </div>
                <div className="grid grid-cols-3 gap-1 bg-white dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[10px] font-bold">
                  {(
                    [
                      { id: "human" as CreditAiUsage, vi: "Người", en: "Human", zh: "纯人工" },
                      { id: "ai-assist" as CreditAiUsage, vi: "AI hỗ trợ", en: "AI Assist", zh: "AI 辅助" },
                      { id: "ai-heavy" as CreditAiUsage, vi: "AI sâu", en: "Heavy AI", zh: "深度 AI" },
                    ]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRoleMap((prev) => ({ ...prev, [role.id]: opt.id }))}
                      className={`py-1 rounded cursor-pointer transition ${
                        val === opt.id
                          ? opt.id === "ai-heavy"
                            ? "bg-rose-600 text-white"
                            : opt.id === "ai-assist"
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-800 text-white"
                          : "text-slate-500"
                      }`}
                    >
                      {t(opt.vi, opt.en, opt.zh)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Policy Conflicts & Placement Guidance */}
        {audit.conflicts.length > 0 ? (
          <div className="space-y-2">
            {audit.conflicts.map((c, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-start gap-2 ${
                  c.severity === "blocker"
                    ? "bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                    : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
                }`}
              >
                {c.severity === "blocker" ? (
                  <XCircle size={15} className="text-rose-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                )}
                <span>{t(c.msgVi, c.msgEn, c.msgZh)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
            <span>{t(audit.placementVi, audit.placementEn, audit.placementZh)}</span>
          </div>
        )}

        {/* Combined CRediT + AI Disclosure Output */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-100">
              {t("Tuyên bố CRediT & AI Transparency sẵn sàng dán vào bản thảo:", "Ready-to-Paste CRediT & AI Transparency Statement:", "可直接粘贴至稿件的 CRediT 与 AI 透明披露：")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportPack}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={11} />
                <span>{t("Xuất gói (.md)", "Export Pack (.md)", "导出声明包 (.md)")}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyAndSave}
                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied ? t("Đã chép & Lưu", "Copied & Saved", "已复制并保存") : t("Chép & Lưu Passport", "Copy & Save Passport", "复制并保存")}</span>
              </button>
            </div>
          </div>
          <p className="font-serif text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {statement}
          </p>
        </div>
      </div>
    </section>
  );
}
