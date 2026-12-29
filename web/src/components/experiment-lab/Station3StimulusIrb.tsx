"use client";

import React, { useState, useMemo } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Eye,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type EthicsTradition,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import type {
  QuestionFlowOrder,
  StimulusAuditResult,
} from "@/lib/social-experiment-engine";
import {
  analyzeFourCellParity,
  buildQuestionnairePipeline,
  generateIrbConsentAndDebriefing,
  type CellKey4,
} from "@/lib/stimulus-irb-engine";

interface Station3StimulusIrbProps {
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  customStimuli: Record<CellKey4, string>;
  onChangeCustomStimuli: (next: Record<CellKey4, string>) => void;
  onResetStimuli: () => void;
  compareTargetCell: CellKey4;
  onChangeCompareTargetCell: (c: CellKey4) => void;
  stimulusAudit: StimulusAuditResult;
  flowOrder: QuestionFlowOrder;
  onChangeFlowOrder: (o: QuestionFlowOrder) => void;
  ethicsTradition: EthicsTradition;
  onChangeEthicsTradition: (t: EthicsTradition) => void;
  usesDeception: boolean;
  onChangeUsesDeception: (v: boolean) => void;
  includesDebriefing: boolean;
  onChangeIncludesDebriefing: (v: boolean) => void;
  includesBehavioralDv: boolean;
  onChangeIncludesBehavioralDv: (v: boolean) => void;
  onOpenSandbox: () => void;
}

export default function Station3StimulusIrb({
  preset,
  customModel,
  customStimuli,
  onChangeCustomStimuli,
  onResetStimuli,
  compareTargetCell,
  onChangeCompareTargetCell,
  stimulusAudit,
  flowOrder,
  onChangeFlowOrder,
  ethicsTradition,
  onChangeEthicsTradition,
  usesDeception,
  onChangeUsesDeception,
  includesDebriefing,
  onChangeIncludesDebriefing,
  includesBehavioralDv,
  onChangeIncludesBehavioralDv,
  onOpenSandbox,
}: Station3StimulusIrbProps) {
  const { lang, tx } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<"diff-flow" | "irb-script">(
    "diff-flow",
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fourCellParity = useMemo(
    () => analyzeFourCellParity(customStimuli),
    [customStimuli],
  );

  const pipeline = useMemo(
    () =>
      buildQuestionnairePipeline({
        flowOrder,
        includesBehavioralDv,
        includesDebriefing,
      }),
    [flowOrder, includesBehavioralDv, includesDebriefing],
  );

  const irbScript = useMemo(
    () =>
      generateIrbConsentAndDebriefing({
        lang,
        preset,
        customModel,
        ethicsTradition,
        usesDeception,
        includesDebriefing,
      }),
    [lang, preset, customModel, ethicsTradition, usesDeception, includesDebriefing],
  );

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadMd = () => {
    const blob = new Blob([irbScript], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `irb-consent-debrief-${preset.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* SEGMENTED SUB-VIEW SWITCHER */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "diff-flow",
              label: {
                vi: "1. Soi Ceteris Paribus 4 Ô & Luồng Câu hỏi",
                en: "1. 4-Cell Ceteris Paribus Diff & Flow",
                zh: "1. 四组刺激控制比对与测量顺序",
              },
            },
            {
              id: "irb-script",
              label: {
                vi: "2. Kịch bản Đồng thuận IRB & Giải mật Phễu",
                en: "2. Verbatim IRB Consent & Funnel Debriefing",
                zh: "2. IRB 知情同意书与漏斗式解盲原稿",
              },
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeSubTab === tab.id
                ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {pickExpTri(lang, tab.label)}
          </button>
        ))}
      </div>

      {/* ROW 1: CETERIS PARIBUS 4-CELL DIFF STUDIO (7 COLS) + FLOW & IRB AUDITOR (5 COLS) */}
      {activeSubTab === "diff-flow" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 7 cols */}
        <div className="xl:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-teal-600" />
              <h3 className="text-xs sm:text-sm font-bold">
                {tx({
                  vi: "Xưởng Đối chiếu Ceteris Paribus 4 Ô & Quét Rò rỉ Demand Effects",
                  en: "4-Cell Ceteris Paribus Diff Studio & Demand-Leakage Scanner",
                  zh: "四组刺激材料逐词控制工坊与需求效应词汇扫描器",
                })}
              </h3>
              <GlossaryLink slug="experimental-vignette-methodology-evm" compact />
            </div>

            <div className="flex items-center gap-1.5">
              {(["A1B0", "A0B1", "A1B1"] as CellKey4[]).map((ck) => (
                <button
                  key={ck}
                  type="button"
                  onClick={() => onChangeCompareTargetCell(ck)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer ${
                    compareTargetCell === ck
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  A0B0 vs. {ck}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Cell Reading Time & Length Parity Dashboard */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            {fourCellParity.metrics.map((m) => (
              <div
                key={m.cell}
                className={`rounded-xl border p-2.5 space-y-0.5 ${
                  m.lengthDeltaFromBasePct > 25 || m.demandLeakHits.length > 0
                    ? "border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/25"
                    : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50"
                }`}
              >
                <div className="flex items-center justify-between font-mono font-bold">
                  <span className="text-teal-700 dark:text-teal-300">[{m.cell}]</span>
                  <span>~{m.estReadSeconds}s</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  {m.tokenCount} tokens ({m.lengthDeltaFromBasePct.toFixed(0)}% Δ)
                </div>
                {m.demandLeakHits.length > 0 && (
                  <div className="text-[10px] font-bold text-rose-600">
                    Leak: {m.demandLeakHits.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Side-by-side Editable Textareas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-blue-700 dark:text-blue-400 block">
                [A0B0] {customModel.factorALow} × {customModel.factorBLow}
              </label>
              <textarea
                rows={5}
                value={customStimuli.A0B0}
                onChange={(e) =>
                  onChangeCustomStimuli({ ...customStimuli, A0B0: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-teal-700 dark:text-teal-400 block">
                [{compareTargetCell}]{" "}
                {tx({ vi: "Kịch bản Can thiệp Đối chiếu", en: "Manipulated Cell Text", zh: "对比处理组刺激文本" })}
              </label>
              <textarea
                rows={5}
                value={customStimuli[compareTargetCell]}
                onChange={(e) =>
                  onChangeCustomStimuli({
                    ...customStimuli,
                    [compareTargetCell]: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-teal-400 dark:border-teal-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs leading-relaxed"
              />
            </div>
          </div>

          {/* Highlighted X-Ray Diff */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {tx({
                  vi: "X-Ray Từ ngữ Thao túng (màu ngọc = phần thay đổi; màu xám = khung giữ bất biến):",
                  en: "X-Ray Lexical Diff (teal = manipulated tokens; gray = constant ceteris-paribus backbone):",
                  zh: "X-Ray 逐词差异高亮（青色 = 操纵词；灰色 = 保持恒定背景骨架）：",
                })}
              </span>
              <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
                {tx({ vi: "Khung chung", en: "Backbone", zh: "重合度" })}:{" "}
                {stimulusAudit.sharedBackbonePct.toFixed(0)}% |{" "}
                {tx({ vi: "Lệch độ dài", en: "Length Δ", zh: "篇幅差" })}:{" "}
                {stimulusAudit.lengthImbalancePct.toFixed(0)}%
              </span>
            </div>
            <div className="text-xs leading-relaxed flex flex-wrap gap-1 pt-0.5">
              {stimulusAudit.treatmentTokens.map((tok, idx) => (
                <span
                  key={idx}
                  className={
                    tok.changed
                      ? "px-1.5 py-0.5 rounded-md bg-teal-500/20 text-teal-900 dark:text-teal-200 font-bold border border-teal-500/40"
                      : "text-slate-500 dark:text-slate-400"
                  }
                >
                  {tok.text}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onResetStimuli}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-600 cursor-pointer"
            >
              <RefreshCw size={13} />
              <span>
                {tx({ vi: "Khôi phục kịch bản gốc", en: "Reset Preset Stimuli", zh: "恢复默认剧本" })}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
            >
              <Eye size={14} />
              <span>
                {tx({
                  vi: "Chạy thử Phiên Người tham gia với kịch bản này",
                  en: "Run Live Participant Sandbox With These Stimuli",
                  zh: "使用当前剧本启动受试者盲测沙盒",
                })}
              </span>
            </button>
          </div>
        </div>

        {/* Right 5 cols: Questionnaire Flow Architect + Ethics & Linter */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Workflow size={14} className="text-indigo-600" />
                <span>
                  {tx({
                    vi: "Kiến trúc Luồng Câu hỏi (Hauser et al., 2018) & Luật IRB",
                    en: "Questionnaire Flow Pipeline & IRB Deception Guard",
                    zh: "问卷测量时序流与 IRB 伦理规则护栏",
                  })}
                </span>
              </h4>
              <GlossaryLink slug="manipulation-check-measure" compact />
            </div>

            {/* Visual Horizontal Pipeline */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
              {pipeline.map((blk, i) => (
                <React.Fragment key={blk.id}>
                  <span
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                      blk.status === "warning"
                        ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800"
                        : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {pickExpTri(lang, blk.label)}
                  </span>
                  {i < pipeline.length - 1 && (
                    <span className="text-slate-400 text-[10px]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="space-y-1.5">
              {(
                [
                  {
                    id: "dv-first",
                    label: {
                      vi: "Chuẩn Q1: DV chính → Mediator → Manipulation Check cuối",
                      en: "Q1 Gold: Primary DV → Mediator → Manipulation Check last",
                      zh: "Q1 黄金顺序：主因变量 → 中介 → 操纵检验置后",
                    },
                  },
                  {
                    id: "mc-before-dv",
                    label: {
                      vi: "Bẫy sai lầm: Hỏi Manipulation Check TRƯỚC DV!",
                      en: "Trap: Ask Manipulation Check BEFORE Primary DV!",
                      zh: "常见错误：在核心因变量之前先问操纵检验！",
                    },
                  },
                  {
                    id: "mediator-before-dv",
                    label: {
                      vi: "Đo Trung gian (M) trước DV chính",
                      en: "Measure Mediator (M) before Primary DV",
                      zh: "在主因变量前先测量中介变量 (M)",
                    },
                  },
                ] as const
              ).map((fo) => (
                <button
                  key={fo.id}
                  type="button"
                  onClick={() => onChangeFlowOrder(fo.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    flowOrder === fo.id
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {pickExpTri(lang, fo.label)}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold flex items-center justify-between">
                <span>
                  {tx({
                    vi: "Truyền thống đạo đức tạp chí mục tiêu:",
                    en: "Target Journal Ethics Norm:",
                    zh: "目标期刊伦理传统：",
                  })}
                </span>
                <GlossaryLink slug="deception-and-debriefing-irb" compact />
              </div>
              <select
                value={ethicsTradition}
                onChange={(e) =>
                  onChangeEthicsTradition(e.target.value as EthicsTradition)
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold"
              >
                <option value="psych-consumer">
                  {tx({
                    vi: "Tâm lý / Marketing / OB (Cover Story + Debriefing APA 8.08)",
                    en: "Psychology / Marketing / OB (Cover Story + APA 8.08 Debriefing)",
                    zh: "心理 / 营销 / 组织行为（允许轻度掩护 + 必做解盲）",
                  })}
                </option>
                <option value="econ-no-deception">
                  {tx({
                    vi: "Kinh tế học Thực nghiệm (CẤM TUYỆT ĐỐI Deception!)",
                    en: "Experimental Economics (STRICT ZERO-DECEPTION BAN!)",
                    zh: "实验经济学（严格零欺骗禁令！）",
                  })}
                </option>
                <option value="field-waiver">
                  {tx({
                    vi: "Thí nghiệm Hiện trường / Audit CV (IRB Waiver of Consent)",
                    en: "Field / Correspondence Audit (IRB Waiver of Consent)",
                    zh: "现场简历审计实验（IRB 知情同意豁免）",
                  })}
                </option>
              </select>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includesBehavioralDv}
                  onChange={(e) => onChangeIncludesBehavioralDv(e.target.checked)}
                  className="accent-teal-600"
                />
                <span>
                  {tx({
                    vi: "Tích hợp Biến Hành vi thực / Khuyến khích tiền thật",
                    en: "Include Consequential Behavioral / Incentive DV",
                    zh: "包含真实行为 / 激励相容因变量",
                  })}
                </span>
                <GlossaryLink slug="incentive-compatibility-experiments" compact />
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usesDeception}
                  onChange={(e) => onChangeUsesDeception(e.target.checked)}
                  className="accent-teal-600"
                />
                <span>
                  {tx({
                    vi: "Sử dụng kịch bản che giấu nhẹ / bot giả lập (Deception)",
                    en: "Uses mild cover-story deception / simulated partner",
                    zh: "使用轻度掩护故事或模拟交互对象 (Deception)",
                  })}
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includesDebriefing}
                  onChange={(e) => onChangeIncludesDebriefing(e.target.checked)}
                  className="accent-teal-600"
                />
                <span>
                  {tx({
                    vi: "Trang Giải mật Phễu & Quyền rút dữ liệu (Funnel Debriefing)",
                    en: "Includes Funnel Debriefing & Data-Withdrawal Exit Page",
                    zh: "包含漏斗式探测与事后解盲退出页",
                  })}
                </span>
              </label>
            </div>
          </div>

          {/* Live Validity & Ethics Audit Panel */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>
                {tx({ vi: "Điểm Kiểm toán Hiệu lực Trạm 3:", en: "Station 3 Validity Score:", zh: "第 3 站效度与伦理评分：" })}
              </span>
              <span className="font-mono text-teal-600">{stimulusAudit.rigorScore}/100</span>
            </div>
            {stimulusAudit.warnings.length === 0 ? (
              <div className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 size={15} />
                <span>
                  {tx({
                    vi: "Đạt chuẩn Q1: Cân bằng Ceteris Paribus, thứ tự đo lường chuẩn Hauser (2018) và tuân thủ đầy đủ chuẩn IRB.",
                    en: "Q1 Compliant: Balanced stimuli, post-DV check order, and full IRB compliance.",
                    zh: "完全合规：刺激材料对等、操纵检验置后且符合学科伦理要求。",
                  })}
                </span>
              </div>
            ) : (
              <div className="space-y-1.5">
                {stimulusAudit.warnings.map((w, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 p-2.5 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2"
                  >
                    <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600" />
                    <span>{pickExpTri(lang, w)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      )}

      {/* ROW 2: VERBATIM IRB INFORMED CONSENT & FUNNEL DEBRIEFING EXPORTER */}
      {activeSubTab === "irb-script" && (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-emerald-600" />
            <span>
              {tx({
                vi: "Kịch bản Đồng thuận IRB & Giải mật Phễu Nguyên văn (Sẵn sàng dán vào Qualtrics / Hồ sơ Hội đồng Đạo đức)",
                en: "Verbatim IRB Informed Consent & Funnel Debriefing Script (Qualtrics / IRB Submission Ready)",
                zh: "IRB 知情同意书与漏斗式解盲原稿（可直接粘贴至问卷平台与伦理申报书）",
              })}
            </span>
          </h4>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCopy("irb", irbScript)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-bold cursor-pointer"
            >
              {copiedKey === "irb" ? <Check size={12} /> : <Copy size={12} />}
              <span>
                {copiedKey === "irb"
                  ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                  : tx({ vi: "Sao chép", en: "Copy Script", zh: "复制脚本" })}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              <Download size={12} />
              <span>.MD</span>
            </button>
          </div>
        </div>
        <pre className="text-[11px] whitespace-pre-wrap font-mono bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 max-h-[60vh] overflow-y-auto text-slate-700 dark:text-slate-300 leading-relaxed">
          {irbScript}
        </pre>
      </div>
      )}
    </div>
  );
}
