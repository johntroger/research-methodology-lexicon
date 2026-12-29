"use client";

import React, { useState, useMemo } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Scale,
  ShieldCheck,
  Activity,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import {
  buildConsortSpiSvg,
  formatPValue,
  type FieldingSimResult,
} from "@/lib/social-experiment-engine";
import {
  FIELDING_CRISIS_PRESETS,
  buildAttritionReportParagraph,
  computeEstimatorComparison,
  evaluateConsortSpiChecklist,
} from "@/lib/fielding-consort-engine";

interface Station4FieldingConsortProps {
  preset: SocialExperimentPreset;
  fieldingRes: FieldingSimResult;
  effectSizeD: number;
  preScreenPct: number;
  onChangePreScreenPct: (v: number) => void;
  dropoutControlPct: number;
  onChangeDropoutControlPct: (v: number) => void;
  dropoutTreatPct: number;
  onChangeDropoutTreatPct: (v: number) => void;
  mcFailTreatPct: number;
  onChangeMcFailTreatPct: (v: number) => void;
  dropMcFailures: boolean;
  onChangeDropMcFailures: (v: boolean) => void;
}

export default function Station4FieldingConsort({
  preset,
  fieldingRes,
  effectSizeD,
  preScreenPct,
  onChangePreScreenPct,
  dropoutControlPct,
  onChangeDropoutControlPct,
  dropoutTreatPct,
  onChangeDropoutTreatPct,
  mcFailTreatPct,
  onChangeMcFailTreatPct,
  dropMcFailures,
  onChangeDropMcFailures,
}: Station4FieldingConsortProps) {
  const { lang, tx } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const estComparison = useMemo(
    () =>
      computeEstimatorComparison({
        fielding: fieldingRes,
        trueEffectD: effectSizeD,
        mcFailTreatPct,
      }),
    [fieldingRes, effectSizeD, mcFailTreatPct],
  );

  const consortChecklist = useMemo(
    () =>
      evaluateConsortSpiChecklist({
        fielding: fieldingRes,
        dropMcFailures,
        preScreenPct,
      }),
    [fieldingRes, dropMcFailures, preScreenPct],
  );

  const reportParagraph = useMemo(
    () =>
      buildAttritionReportParagraph({
        lang,
        fielding: fieldingRes,
        est: estComparison,
      }),
    [lang, fieldingRes, estComparison],
  );

  const consortSvg = useMemo(
    () => buildConsortSpiSvg(fieldingRes, lang),
    [fieldingRes, lang],
  );

  // SVG Forest Plot mapping for [-0.4 .. +1.2]
  const mapForestX = (val: number) => {
    const clamped = Math.min(Math.max(val, -0.4), 1.3);
    return 155 + ((clamped + 0.4) / 1.7) * 290;
  };
  const xZero = mapForestX(0);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([consortSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `consort-spi-2018-${preset.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Quick Fielding Crisis Scenario Presets */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
          {tx({
            vi: "Kịch bản mô phỏng thực địa:",
            en: "Fielding Stress-Test Presets:",
            zh: "现场数据收集压力测试场景：",
          })}
        </span>
        {FIELDING_CRISIS_PRESETS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              onChangePreScreenPct(sc.preScreenPct);
              onChangeDropoutControlPct(sc.dropoutControlPct);
              onChangeDropoutTreatPct(sc.dropoutTreatPct);
              onChangeMcFailTreatPct(sc.mcFailTreatPct);
              onChangeDropMcFailures(sc.dropMcFailures);
            }}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-teal-400 text-xs font-semibold transition cursor-pointer"
          >
            {pickExpTri(lang, sc.label)}
          </button>
        ))}
      </div>

      {/* MAIN GRID: LEFT CONTROLS + FOREST PLOT (6 COLS) | RIGHT CONSORT-SPI SVG + CHECKLIST (6 COLS) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 6 cols */}
        <div className="xl:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                <Scale size={15} className="text-teal-600" />
                <span>
                  {tx({
                    vi: "Tham số Hao hụt Chọn lọc & Lọc Mẫu Hậu nghiệm",
                    en: "Selective Attrition & Post-Treatment Exclusion Controls",
                    zh: "差异化样本流失与事后删样偏误控制面板",
                  })}
                </span>
              </h3>
              <GlossaryLink slug="differential-attrition-experiments" compact />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Loại IMC trước ngẫu nhiên", en: "Pre-randomization IMC %", zh: "前置 IMC 筛除率" })}</span>
                  <span className="font-mono font-bold text-teal-600">{preScreenPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={preScreenPct}
                  onChange={(e) => onChangePreScreenPct(Number(e.target.value))}
                  className="w-full accent-teal-600"
                />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Trượt MC nhánh Can thiệp", en: "Treatment MC Failure %", zh: "干预组操纵检验失败率" })}</span>
                  <span className="font-mono font-bold text-rose-600">{mcFailTreatPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={mcFailTreatPct}
                  onChange={(e) => onChangeMcFailTreatPct(Number(e.target.value))}
                  className="w-full accent-rose-600"
                />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Bỏ cuộc nhánh Đối chứng", en: "Control Arm Dropout %", zh: "对照组中途退出率" })}</span>
                  <span className="font-mono font-bold text-blue-600">{dropoutControlPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={dropoutControlPct}
                  onChange={(e) => onChangeDropoutControlPct(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Bỏ cuộc nhánh Can thiệp", en: "Treatment Arm Dropout %", zh: "干预组中途退出率" })}</span>
                  <span className="font-mono font-bold text-amber-600">{dropoutTreatPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={45}
                  value={dropoutTreatPct}
                  onChange={(e) => onChangeDropoutTreatPct(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/25 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={dropMcFailures}
                onChange={(e) => onChangeDropMcFailures(e.target.checked)}
                className="mt-0.5 accent-rose-600"
              />
              <div>
                <span className="font-bold text-rose-800 dark:text-rose-300 block">
                  {tx({
                    vi: "Bật BẪY SAI LẦM: Xóa đáp viên trượt Manipulation Check khỏi mẫu phân tích!",
                    en: "Toggle COMMON TRAP: Exclude post-treatment Manipulation-Check failures!",
                    zh: "开启错误示范：事后直接剔除未通过操纵检验样本！",
                  })}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
                  {tx({
                    vi: "Aronow, Baron & Pinson (2019): Loại mẫu hậu nghiệm tạo thiên lệch chọn lọc; luôn dùng ITT làm ước lượng chính. Lưu ý: 2SLS CACE/LATE chỉ hợp lệ khi có biến tiếp nhận can thiệp khách quan (objective treatment take-up D thỏa Exclusion Restriction), không dùng câu hỏi nhớ lại chủ quan làm biến nội sinh.",
                    en: "Aronow et al. (2019): Post-treatment filtering breaks randomization; keep ITT primary. Note: 2SLS CACE/LATE requires objective treatment receipt/take-up (satisfying Exclusion Restriction), never a subjective memory manipulation check.",
                    zh: "Aronow 等（2019）：事后删样破坏随机均衡，应以 ITT 为主估计量。注意：2SLS CACE/LATE 仅适用于客观干预接收/暴露指标（满足排他性约束），不可将主观记忆型操纵检验作为内生被解释工具。",
                  })}{" "}
                  <GlossaryLink slug="intention-to-treat-analysis" compact label="ITT vs. LATE ↗" />
                </span>
              </div>
            </label>
          </div>

          {/* Interactive Forest Plot comparing True d, ITT, 2SLS CACE/LATE, Naive Biased & Lee Bounds */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                <Activity size={15} className="text-indigo-600" />
                <span>
                  {tx({
                    vi: "Biểu đồ Forest So sánh Ước lượng: True d · ITT · 2SLS CACE · Naive Biased · Lee Bounds",
                    en: "Estimator Forest Plot: True d · ITT · 2SLS CACE · Naive Filtered · Lee (2009) Bounds",
                    zh: "因果估计量森林对比图：真实值 · ITT · 2SLS CACE · 有偏删样 · Lee 边界",
                  })}
                </span>
              </h4>
            </div>

            <svg viewBox="0 0 470 195" className="w-full h-auto bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
              {/* Zero vertical line */}
              <line x1={xZero} y1={15} x2={xZero} y2={168} stroke="#ef4444" strokeWidth={1.3} strokeDasharray="4 3" />
              <text x={xZero} y={183} fontSize={10} fill="#ef4444" textAnchor="middle" fontWeight={700}>0.0</text>

              {/* True Effect vertical reference */}
              <line x1={mapForestX(estComparison.trueD)} y1={15} x2={mapForestX(estComparison.trueD)} y2={168} stroke="#10b981" strokeWidth={1.3} strokeDasharray="2 2" />

              {/* Row 1: True Underlying d */}
              <text x={145} y={36} fontSize={10} fontWeight={700} fill="#0f766e" textAnchor="end">True Effect (d)</text>
              <circle cx={mapForestX(estComparison.trueD)} cy={32} r={5} fill="#10b981" />
              <text x={mapForestX(estComparison.trueD) + 8} y={36} fontSize={10} fontWeight={700} fill="#047857">{estComparison.trueD.toFixed(2)}</text>

              {/* Row 2: ITT + 95% CI */}
              <text x={145} y={66} fontSize={10} fontWeight={700} fill="#1d4ed8" textAnchor="end">ITT (95% CI)</text>
              <line x1={mapForestX(estComparison.ittCiLow)} y1={62} x2={mapForestX(estComparison.ittCiHigh)} y2={62} stroke="#2563eb" strokeWidth={3} />
              <circle cx={mapForestX(estComparison.ittD)} cy={62} r={5} fill="#2563eb" />
              <text x={mapForestX(estComparison.ittCiHigh) + 6} y={66} fontSize={10} fontWeight={700} fill="#1d4ed8">{estComparison.ittD.toFixed(2)}</text>

              {/* Row 3: 2SLS CACE / LATE */}
              <text x={145} y={96} fontSize={10} fontWeight={700} fill="#4338ca" textAnchor="end">2SLS CACE / LATE</text>
              <circle cx={mapForestX(estComparison.caceLateD)} cy={92} r={5} fill="#4f46e5" />
              <text x={mapForestX(estComparison.caceLateD) + 8} y={96} fontSize={10} fontWeight={700} fill="#4338ca">{estComparison.caceLateD.toFixed(2)}</text>

              {/* Row 4: Naive Filtered */}
              <text x={145} y={126} fontSize={10} fontWeight={700} fill="#be123c" textAnchor="end">Naive Filtered</text>
              <circle cx={mapForestX(estComparison.naiveBiasedD)} cy={122} r={5} fill="#e11d48" />
              <text x={mapForestX(estComparison.naiveBiasedD) + 8} y={126} fontSize={10} fontWeight={700} fill="#be123c">{estComparison.naiveBiasedD.toFixed(2)}</text>

              {/* Row 5: Lee (2009) Trimming Bounds */}
              <text x={145} y={156} fontSize={10} fontWeight={700} fill="#b45309" textAnchor="end">Lee (2009) Bounds</text>
              <line
                x1={mapForestX(estComparison.leeLowD)}
                y1={152}
                x2={mapForestX(estComparison.leeHighD)}
                y2={152}
                stroke={estComparison.leeExcludesZero ? "#0d9488" : "#e11d48"}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <text x={mapForestX(estComparison.leeHighD) + 8} y={156} fontSize={10} fontWeight={700} fill={estComparison.leeExcludesZero ? "#0f766e" : "#be123c"}>
                [{estComparison.leeLowD.toFixed(2)}, {estComparison.leeHighD.toFixed(2)}]
              </text>
            </svg>

            {/* Copyable Attrition Paragraph */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span>{tx({ vi: "Đoạn báo cáo Hao hụt & Lee Bounds (APA):", en: "Ready-to-Paste Attrition & Lee Bounds Prose:", zh: "可直接粘贴的流失与边界报告段落：" })}</span>
                <button
                  type="button"
                  onClick={() => handleCopy("attr-prose", reportParagraph)}
                  className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300 cursor-pointer"
                >
                  {copiedKey === "attr-prose" ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedKey === "attr-prose" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {reportParagraph}
              </p>
            </div>
          </div>
        </div>

        {/* Right 6 cols: CONSORT-SPI 2018 Vector SVG + 5-Point Compliance Audit */}
        <div className="xl:col-span-6 space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-bold">
                  {tx({
                    vi: "Lưu đồ CONSORT-SPI 2018 Vector (Tự động cập nhật)",
                    en: "Live CONSORT-SPI 2018 Participant Flow Diagram (SVG)",
                    zh: "CONSORT-SPI 2018 社会干预受试者矢量流程图",
                  })}
                </h4>
                <GlossaryLink slug="consort-spi-2018-statement" compact />
              </div>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
              >
                <Download size={13} />
                <span>{tx({ vi: "Tải .SVG", en: "Download .SVG", zh: "下载矢量 .SVG" })}</span>
              </button>
            </div>

            {fieldingRes.hasDifferentialAttritionWarning && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                <span>
                  {tx({
                    vi: `Cảnh báo Đỏ: Hao hụt chọn lọc giữa 2 nhánh đạt Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)}). Cần báo cáo Lee (2009) Bounds!`,
                    en: `Red Flag: Cross-arm differential attrition Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)}). Report Lee (2009) bounds!`,
                    zh: `红线预警：组间差异化流失 Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)})，必须补充 Lee (2009) 边界检验！`,
                  })}
                </span>
              </div>
            )}

            <div
              className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 p-2"
              dangerouslySetInnerHTML={{ __html: consortSvg }}
            />
          </div>

          {/* CONSORT-SPI 2018 Live Compliance Checklist */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <div className="text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Kiểm toán 5 Tiêu chuẩn Vàng CONSORT-SPI 2018",
                  en: "5-Point CONSORT-SPI 2018 Rigor Audit",
                  zh: "CONSORT-SPI 2018 五项核心合规实时审计",
                })}
              </span>
            </div>
            <div className="space-y-1.5">
              {consortChecklist.map((chk) => (
                <div
                  key={chk.id}
                  className={`rounded-lg px-3 py-2 border text-xs flex items-center gap-2 ${
                    chk.passed
                      ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200"
                      : "bg-rose-50/50 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/70 text-rose-900 dark:text-rose-200"
                  }`}
                >
                  {chk.passed ? (
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle size={14} className="text-rose-600 shrink-0" />
                  )}
                  <span>{pickExpTri(lang, chk.label)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
