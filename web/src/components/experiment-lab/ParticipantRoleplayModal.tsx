"use client";

import React, { useState } from "react";
import {
  X,
  Shuffle,
  ShieldCheck,
  Eye,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { QuestionFlowOrder } from "@/lib/social-experiment-engine";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";

export type CellKey = "A0B0" | "A1B0" | "A0B1" | "A1B1";

interface ParticipantRoleplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  preset: SocialExperimentPreset;
  customModel?: CustomCausalModel;
  cellMeans: { A0B0: number; A1B0: number; A0B1: number; A1B1: number; sd: number };
  customStimuli: Record<CellKey, string>;
  flowOrder: QuestionFlowOrder;
  includesBehavioralDv: boolean;
}

const CELL_KEYS: CellKey[] = ["A0B0", "A1B0", "A0B1", "A1B1"];

export default function ParticipantRoleplayModal({
  isOpen,
  onClose,
  preset,
  customModel,
  cellMeans,
  customStimuli,
  flowOrder,
  includesBehavioralDv,
}: ParticipantRoleplayModalProps) {
  const { lang, tx } = useLanguage();

  const [phase, setPhase] = useState<"consent" | "stimulus" | "measures" | "reveal">("consent");
  const [showXrayLabels, setShowXrayLabels] = useState<boolean>(false);
  const [assignedCell, setAssignedCell] = useState<CellKey>(() =>
    CELL_KEYS[Math.floor(Math.random() * 4)],
  );
  const [imcAnswer, setImcAnswer] = useState<number | null>(null);
  const [dvScore, setDvScore] = useState<number>(4);
  const [medScore, setMedScore] = useState<number>(4);
  const [mcAScore, setMcAScore] = useState<number>(4);
  const [mcBScore, setMcBScore] = useState<number>(4);
  const [behavioralChoice, setBehavioralChoice] = useState<"focal" | "alt" | null>(null);

  if (!isOpen) return null;

  const rerollCondition = (specific?: CellKey) => {
    const next =
      specific ??
      CELL_KEYS.filter((k) => k !== assignedCell)[Math.floor(Math.random() * 3)];
    setAssignedCell(next);
    setPhase("stimulus");
    setDvScore(4);
    setMedScore(4);
    setMcAScore(4);
    setMcBScore(4);
    setBehavioralChoice(null);
  };

  const aLowLabel = customModel?.factorALow || pickExpTri(lang, preset.factorA.levelLow);
  const aHighLabel = customModel?.factorAHigh || pickExpTri(lang, preset.factorA.levelHigh);
  const bLowLabel = customModel?.factorBLow || pickExpTri(lang, preset.factorB.levelLow);
  const bHighLabel = customModel?.factorBHigh || pickExpTri(lang, preset.factorB.levelHigh);
  const studyTitle = customModel?.title || pickExpTri(lang, preset.title);
  const outcomeName = customModel?.outcomeYName || pickExpTri(lang, preset.outcomeY.name);
  const mediatorLabel = customModel?.mediatorName || pickExpTri(lang, preset.mediator.name);

  const cellLabelMap: Record<CellKey, string> = {
    A0B0: `${aLowLabel} × ${bLowLabel}`,
    A1B0: `${aHighLabel} × ${bLowLabel}`,
    A0B1: `${aLowLabel} × ${bHighLabel}`,
    A1B1: `${aHighLabel} × ${bHighLabel}`,
  };

  const imcPassed = imcAnswer === 2;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-5xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto">
        {/* Top bar */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-teal-700 to-emerald-700 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2 py-0.5 rounded-md bg-white/15 text-[11px] font-mono font-bold uppercase tracking-wider shrink-0">
              {tx({
                vi: "Phòng Thử vai Người tham gia",
                en: "Live Participant Sandbox",
                zh: "受试者盲测体验沙盒",
              })}
            </span>
            <h3 className="text-sm font-bold truncate">
              {studyTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition cursor-pointer"
            aria-label={tx({ vi: "Đóng", en: "Close", zh: "关闭" })}
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2 flex-wrap">
            {(["consent", "stimulus", "measures", "reveal"] as const).map((st, i) => (
              <span
                key={st}
                className={`px-2 py-0.5 rounded-full ${
                  phase === st
                    ? "bg-teal-600 text-white"
                    : "bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                {i + 1}.{" "}
                {st === "consent"
                  ? tx({ vi: "IRB & Sàng lọc trước ngẫu nhiên", en: "IRB & Pre-Randomization IMC", zh: "知情同意与前置筛查" })
                  : st === "stimulus"
                    ? tx({ vi: "Tiếp nhận Stimulus (Mù)", en: "Blind Stimulus Exposure", zh: "盲法呈现实验刺激" })
                    : st === "measures"
                      ? tx({ vi: "Đo lường DV & Kiểm tra", en: "DV & Manipulation Checks", zh: "测量因变量与操纵检验" })
                      : tx({ vi: "Giải mật Hậu trường", en: "Curtain Reveal & Debrief", zh: "揭晓分组与事后解盲" })}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-teal-700 dark:text-teal-400 shrink-0">
            {phase === "reveal"
              ? `${tx({ vi: "Ô của bạn", en: "Your Cell", zh: "您的分组" })}: ${assignedCell}`
              : tx({ vi: "Đang che mù điều kiện (Double-Blind)", en: "Condition Blinded", zh: "分组盲态隐藏中" })}
          </span>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          {phase === "consent" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/60 dark:bg-teal-950/25 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-800 dark:text-teal-300">
                  <ShieldCheck size={16} />
                  <span>
                    {tx({
                      vi: "Bước chuẩn Q1: Cam kết Đạo đức (IRB) & Sàng lọc IMC TRƯỚC khi phân ngẫu nhiên",
                      en: "Q1 Best Practice: IRB Informed Consent & IMC BEFORE Random Assignment",
                      zh: "Q1 黄金规范：在随机分配前完成知情同意与注意力筛查（IMC）",
                    })}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {tx({
                    vi: "Tại sao bước này phải nằm TRƯỚC khi tung đồng xu chia nhóm? Nếu bạn lọc người đọc ẩu sau khi đã chia nhóm, tỷ lệ bị loại ở nhóm kịch bản dài sẽ cao hơn nhóm ngắn, tạo ra thiên lệch chọn lọc (Zhou & Fishbach, 2016)!",
                    en: "Why screen BEFORE flipping the randomization coin? Screening careless respondents post-treatment causes asymmetric exclusions across arms, manufacturing selection bias (Zhou & Fishbach, 2016).",
                    zh: "为何必须在抛硬币随机分组之前完成注意力筛查？如果在分组之后再剔除敷衍受试者，高负荷处理组剔除比例往往更高，从而制造严重的选择偏误（Zhou & Fishbach, 2016）。",
                  })}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {pickExpTri(lang, preset.attentionCheckImc)}
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setImcAnswer(num)}
                      className={`py-2 rounded-lg border text-xs font-bold transition cursor-pointer ${
                        imcAnswer === num
                          ? "bg-teal-600 text-white border-teal-600"
                          : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                {imcAnswer !== null && !imcPassed && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle size={14} />
                    <span>
                      {tx({
                        vi: "Bạn vừa chọn khác mức 2 — trên thực tế hệ thống Qualtrics sẽ dừng phiếu ngay trước khi phân bổ ngẫu nhiên (không làm hỏng cân bằng mẫu!). Hãy chọn số 2 để tiếp tục.",
                        en: "You clicked an option other than 2 — in Qualtrics/Prolific, this screens out careless clicks pre-randomization without harming arm balance! Select 2 to proceed.",
                        zh: "您未选择数字 2——在正式平台中该样本会在随机分组前被拦截，从而保护各实验组均衡！请选择 2 继续体验。",
                      })}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!imcPassed}
                  onClick={() => setPhase("stimulus")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white text-xs font-bold transition cursor-pointer"
                >
                  <Shuffle size={14} />
                  <span>
                    {tx({
                      vi: "Đồng ý tham gia & Tung đồng xu Phân nhóm Mù",
                      en: "Consent & Run Blind Random Assignment",
                      zh: "同意参与并执行盲法随机分组",
                    })}
                  </span>
                </button>
              </div>
            </div>
          )}

          {phase === "stimulus" && (
            <div className="space-y-4">
              <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3.5 border border-slate-200 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white block mb-1">
                  {tx({
                    vi: "Bối cảnh tình huống dành cho bạn:",
                    en: "Scenario Context:",
                    zh: "您的实验背景导语：",
                  })}
                </span>
                {pickExpTri(lang, preset.participantContextIntro)}
              </div>

              <div className="rounded-2xl border-2 border-teal-500/70 dark:border-teal-500/50 bg-white dark:bg-slate-950 p-5 shadow-md space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400 font-bold">
                  {tx({
                    vi: "Tác nhân Kích thích Thực nghiệm (1 trong 4 ô ngẫu nhiên — Đang ẩn nhãn ô)",
                    en: "Experimental Stimulus Card (1 of 4 randomized cells — Condition label hidden)",
                    zh: "实验刺激材料卡片（4 个随机单元之 1 —— 当前隐藏组别标签）",
                  })}
                </div>
                <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
                  {customStimuli[assignedCell]}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setPhase("measures")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  <span>
                    {tx({
                      vi: "Đã đọc kỹ tình huống → Sang trang Câu hỏi",
                      en: "I Have Read the Scenario → Continue to Questions",
                      zh: "已仔细阅读情境 → 进入测量问卷",
                    })}
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {phase === "measures" && (
            <div className="space-y-4">
              {/* Blind Survey vs Researcher X-Ray Header Toggle */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600 dark:text-slate-300">
                  {tx({
                    vi: "Mặc định ẩn nhãn thuật ngữ (DV, Mediator, Manipulation Check) để tránh lộ giả thuyết (Demand Characteristics - Orne, 1962).",
                    en: "Neutral respondent headings shown by default — exposing labels like 'Mediator' or 'Manipulation Check' leaks experimental demand (Orne, 1962).",
                    zh: "默认采用受试者中性标题——在真实问卷中暴露“中介变量/操纵检验”等学术标签会诱发需求特征偏误（Orne, 1962）。",
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => setShowXrayLabels((v) => !v)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer shrink-0 ${
                    showXrayLabels
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {showXrayLabels
                    ? tx({ vi: "Đang bật Nhãn X-Ray", en: "X-Ray Labels: ON", zh: "研究者透视标签：开" })
                    : tx({ vi: "Bật Nhãn X-Ray Nhà nghiên cứu", en: "Toggle Researcher X-Ray", zh: "开启研究者透视标签" })}
                </button>
              </div>

              {flowOrder === "mc-before-dv" && (
                <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                  <span>
                    {tx({
                      vi: "Ghi chú X-Ray: Bạn đang cấu hình đặt Manipulation Check TRƯỚC biến phụ thuộc. Hãy để ý xem việc bị hỏi ngay câu dưới đây có khiến bạn đoán ra ngay ý đồ của nhà nghiên cứu không!",
                      en: "X-Ray Note: You configured Manipulation Checks BEFORE the DV. Notice how answering these first immediately tips you off to the researcher's hypothesis!",
                      zh: "X-Ray 提示：您当前将操纵检验排在因变量之前。请留意：先回答以下两题是否让您立刻看穿了研究者的实验意图！",
                    })}
                  </span>
                </div>
              )}

              {/* Render blocks dynamically according to flowOrder */}
              {flowOrder === "mc-before-dv" && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <div className="text-[11px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold">
                    {showXrayLabels
                      ? "X-Ray: Pre-DV Manipulation Checks (Priming Risk)"
                      : tx({
                          vi: "Phần mở đầu: Cảm nhận của bạn về tình huống vừa đọc",
                          en: "Section A: Your Impressions of the Scenario",
                          zh: "第一部分：您对上述情境的直观印象",
                        })}
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {pickExpTri(lang, preset.manipulationCheckA)}
                  </p>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    value={mcAScore}
                    onChange={(e) => setMcAScore(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 pt-1">
                    {pickExpTri(lang, preset.manipulationCheckB)}
                  </p>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    value={mcBScore}
                    onChange={(e) => setMcBScore(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
              )}

              {/* Primary DV */}
              <div className="rounded-xl border border-teal-200 dark:border-teal-800/80 bg-teal-50/30 dark:bg-teal-950/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase font-bold text-teal-700 dark:text-teal-300">
                    {showXrayLabels
                      ? tx({
                          vi: "X-Ray: Biến Phụ thuộc Chính (Primary Dependent Variable - Y)",
                          en: "X-Ray: Primary Dependent Variable (Y)",
                          zh: "X-Ray：核心因变量测量 (Primary DV - Y)",
                        })
                      : tx({
                          vi: "Phần 1: Đánh giá & Quyết định của bạn",
                          en: "Part 1: Your Evaluation & Decision",
                          zh: "问卷第 1 部分：您的综合评价与决定",
                        })}
                  </span>
                  <span className="text-sm font-bold text-teal-700 dark:text-teal-300">
                    {dvScore} / 7
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {outcomeName}
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setDvScore(v)}
                      className={`py-2 rounded-lg border text-xs font-bold transition cursor-pointer ${
                        dvScore === v
                          ? "bg-teal-600 text-white border-teal-600"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{pickExpTri(lang, preset.outcomeY.scaleLabelLow)}</span>
                  <span>{pickExpTri(lang, preset.outcomeY.scaleLabelHigh)}</span>
                </div>
              </div>

              {includesBehavioralDv && (
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-300">
                    {showXrayLabels
                      ? tx({
                          vi: "X-Ray: Biến Hành vi Thực / Tương thích Khuyến khích (Consequential DV)",
                          en: "X-Ray: Consequential / Incentive-Compatible Behavioral Choice",
                          zh: "X-Ray：真实后果 / 激励相容行为选择项",
                        })
                      : tx({
                          vi: "Lựa chọn thực tế cuối phiên",
                          en: "Your Action Choice",
                          zh: "您的实际行动选择",
                        })}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {pickExpTri(lang, preset.outcomeY.behavioralAddOn)}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setBehavioralChoice("focal")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        behavioralChoice === "focal"
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {tx({
                        vi: "Chọn phương án gắn kết / hành động mục tiêu",
                        en: "Choose focal target action / voucher",
                        zh: "选择目标行动 / 品牌绑定方案",
                      })}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBehavioralChoice("alt")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        behavioralChoice === "alt"
                          ? "bg-slate-700 text-white border-slate-700"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {tx({
                        vi: "Từ chối / Giữ phương án thay thế",
                        en: "Decline / Take outside option",
                        zh: "拒绝 / 选择外部替代方案",
                      })}
                    </button>
                  </div>
                </div>
              )}

              {/* Mediator */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                  <span>
                    {showXrayLabels
                      ? `${tx({ vi: "X-Ray Cơ chế Trung gian (M):", en: "X-Ray Process Mediator (M):", zh: "X-Ray 中介机制测量 (M)：" })} ${mediatorLabel}`
                      : tx({
                          vi: "Phần 2: Suy nghĩ & Cảm nhận trong quá trình đọc",
                          en: "Part 2: Your Thoughts & Perceptions",
                          zh: "问卷第 2 部分：您的阅读体验与感受",
                        })}
                  </span>
                  <span className="text-teal-600 dark:text-teal-400">{medScore}/7</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {pickExpTri(lang, preset.mediator.itemText)}
                </p>
                <input
                  type="range"
                  min={1}
                  max={7}
                  value={medScore}
                  onChange={(e) => setMedScore(Number(e.target.value))}
                  className="w-full accent-teal-600"
                />
              </div>

              {flowOrder !== "mc-before-dv" && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase text-slate-500 font-bold">
                    {showXrayLabels
                      ? tx({
                          vi: "X-Ray: Kiểm tra Thao túng đặt cuối phiếu (Chuẩn Hauser et al., 2018)",
                          en: "X-Ray: Exit Manipulation Checks (Placed Post-DV per Hauser et al., 2018)",
                          zh: "X-Ray：置于末尾的操纵检验（遵循 Hauser et al., 2018 规范）",
                        })
                      : tx({
                          vi: "Phần 3: Một vài câu hỏi kiểm tra lại thông tin tình huống",
                          en: "Part 3: Brief Questions About Scenario Details",
                          zh: "问卷第 3 部分：关于情境细节的简短回顾",
                        })}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    1) {pickExpTri(lang, preset.manipulationCheckA)} ({mcAScore}/7)
                  </p>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    value={mcAScore}
                    onChange={(e) => setMcAScore(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    2) {pickExpTri(lang, preset.manipulationCheckB)} ({mcBScore}/7)
                  </p>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    value={mcBScore}
                    onChange={(e) => setMcBScore(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setPhase("reveal")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  <Eye size={14} />
                  <span>
                    {tx({
                      vi: "Nộp phiếu & Mở màn Hậu trường Thí nghiệm!",
                      en: "Submit & Reveal Experimental Curtain!",
                      zh: "提交问卷并揭晓实验后台真相！",
                    })}
                  </span>
                </button>
              </div>
            </div>
          )}

          {phase === "reveal" && (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-emerald-500/70 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                  <CheckCircle2 size={18} />
                  <span>
                    {tx({
                      vi: "Giải mật Phân nhóm: Đồng xu ngẫu nhiên đã xếp bạn vào ô",
                      en: "Condition Unblinded: You were randomly assigned to cell",
                      zh: "盲态揭晓：随机化硬币刚才将您分配至实验单元",
                    })}{" "}
                    [{assignedCell}] — {cellLabelMap[assignedCell]}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {tx({
                    vi: "Điểm DV bạn vừa chấm:",
                    en: "Your DV score:",
                    zh: "您刚才给出的因变量得分：",
                  })}{" "}
                  <strong>{dvScore}.00</strong> |{" "}
                  {tx({
                    vi: "Trung bình thực nghiệm của ô này:",
                    en: "Empirical benchmark mean for this cell:",
                    zh: "该实验组实证基准均值：",
                  })}{" "}
                  <strong>
                    {cellMeans[assignedCell].toFixed(2)} (SD = {cellMeans.sd.toFixed(2)})
                  </strong>
                </p>
              </div>

              {/* All 4 cells comparison */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-teal-600" />
                  <span>
                    {tx({
                      vi: "So sánh cả 4 ô điều kiện trong Ma trận 2×2 (Bấm vào ô bất kỳ để thử trải nghiệm kịch bản đó):",
                      en: "Compare all 4 conditions in the 2×2 Matrix (Click any cell to test that stimulus):",
                      zh: "对比 2×2 矩阵全部四个实验组（点击任意卡片可切换体验该组刺激）：",
                    })}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CELL_KEYS.map((ck) => {
                    const isMine = ck === assignedCell;
                    return (
                      <button
                        key={ck}
                        type="button"
                        onClick={() => rerollCondition(ck)}
                        className={`text-left rounded-xl p-3 border transition cursor-pointer ${
                          isMine
                            ? "border-teal-500 bg-teal-50/70 dark:bg-teal-950/40 ring-1 ring-teal-500"
                            : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 hover:border-teal-400"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold mb-1">
                          <span className="text-teal-700 dark:text-teal-300">
                            [{ck}] {cellLabelMap[ck]}
                          </span>
                          <span className="font-mono text-slate-800 dark:text-slate-100">
                            M = {cellMeans[ck].toFixed(2)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-3">
                          {customStimuli[ck]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* IRB Debriefing box */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  {tx({
                    vi: "Tuyên bố Giải mật Đạo đức (IRB Exit Debriefing Standard):",
                    en: "IRB Exit Debriefing Statement:",
                    zh: "IRB 事后伦理解盲说明（Debriefing）：",
                  })}
                </div>
                <p>
                  {tx({
                    vi: "Cảm ơn bạn đã tham gia! Mọi tình huống văn bản trong phiên vừa rồi là kịch bản mô phỏng phục vụ nghiên cứu học thuật nhằm kiểm định tác động nhân quả của các nhân tố bối cảnh. Trong thí nghiệm thực tế, người tham gia được giải thích rõ mục tiêu nghiên cứu và có quyền yêu cầu rút dữ liệu nếu có sử dụng kịch bản che giấu (APA Standard 8.08).",
                    en: "Thank you for participating! The scenario above was an experimental simulation designed to isolate how contextual factors shape human judgment. In live IRB protocols using cover stories, participants receive full corrective debriefing and an option to withdraw data (APA Standard 8.08).",
                    zh: "感谢您的参与！上述情境为旨在识别因果机制的学术模拟实验材料。在涉及轻度掩护故事或模拟谣言刺激的正式实验中，研究者须在结束页履行完整解盲纠偏并赋予受试者撤回数据的权利（APA 8.08 准则）。",
                  })}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => rerollCondition()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 text-xs font-bold hover:bg-teal-50 dark:hover:bg-teal-950/50 transition cursor-pointer"
                >
                  <Shuffle size={14} />
                  <span>
                    {tx({
                      vi: "Tung đồng xu sang ô khác",
                      en: "Randomize Into Another Cell",
                      zh: "重新随机抽取另一实验组",
                    })}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
                >
                  {tx({
                    vi: "Quay lại Bàn Thiết kế Nhà nghiên cứu",
                    en: "Return to Researcher X-Ray Studio",
                    zh: "返回研究者设计工作台",
                  })}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
