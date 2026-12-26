"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  Ban,
  ArrowRight,
  Wrench,
  Compass,
  ShieldCheck,
} from "lucide-react";
import {
  WORKFLOW_STAGES,
  AI_TOOLS,
  StageId,
} from "@/lib/ai-research-data";

interface WorkflowMapViewProps {
  languageMode: "vi" | "en";
  onJumpToToolsForStage: (stageId: StageId) => void;
}

export default function WorkflowMapView({
  languageMode,
  onJumpToToolsForStage,
}: WorkflowMapViewProps) {
  const isEn = languageMode === "en";
  const [selectedStageId, setSelectedStageId] = useState<StageId>("ideation");

  const activeStage =
    WORKFLOW_STAGES.find((s) => s.id === selectedStageId) ?? WORKFLOW_STAGES[0];
  const recommendedTools = AI_TOOLS.filter((t) =>
    activeStage.recommendedToolIds.includes(t.id)
  );

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/30 dark:via-slate-900 dark:to-teal-950/20 border border-cyan-200/80 dark:border-cyan-900/50 p-6 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
              <ShieldCheck size={13} />
              <span>
                {isEn
                  ? "Academic Traffic-Light Framework · Q1 Standards"
                  : "Hệ thống Đèn giao thông Học thuật · Chuẩn Q1"}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {isEn
                ? "AI Across the 6-Stage Research Lifecycle"
                : "Bản đồ AI theo 6 Giai đoạn Nghiên cứu Khoa học"}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isEn
                ? "Select any stage below to see where AI genuinely accelerates rigor (Green), where human-in-the-loop verification is mandatory (Amber), and which uses risk retraction or ethical violations (Red)."
                : "Chọn một giai đoạn bên dưới để nắm rõ tác vụ AI nên dùng (Xanh), tác vụ bắt buộc con người kiểm chứng chặt (Vàng), và ranh giới cấm để tránh rủi ro rút bài/vi phạm đạo đức (Đỏ)."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {isEn ? "Safe / Recommended" : "Nên dùng"}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {isEn ? "Verify (HITL)" : "Cần kiểm chứng"}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              {isEn ? "Prohibited" : "Cấm / Rủi ro"}
            </span>
          </div>
        </div>
      </section>

      {/* Stage Selector Grid */}
      <div
        role="tablist"
        aria-label={isEn ? "Research stages" : "Các giai đoạn nghiên cứu"}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {WORKFLOW_STAGES.map((stage) => {
          const isActive = stage.id === selectedStageId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedStageId(stage.id)}
              className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                isActive
                  ? "bg-cyan-600 dark:bg-cyan-600 text-white border-cyan-600 shadow-md shadow-cyan-900/15"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-700 hover:bg-cyan-50/40 dark:hover:bg-slate-800/80"
              }`}
            >
              <div
                className={`text-[10px] font-mono font-bold tracking-wider mb-1 ${
                  isActive
                    ? "text-cyan-100"
                    : "text-cyan-600 dark:text-cyan-400"
                }`}
              >
                {isEn ? `STAGE ${stage.number}` : `BƯỚC ${stage.number}`}
              </div>
              <div className="text-xs font-bold leading-snug">
                {isEn ? stage.shortTitleEn : stage.shortTitleVi}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
              {isEn
                ? `STAGE ${activeStage.number} / 06`
                : `GIAI ĐOẠN ${activeStage.number} / 06`}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
            {isEn ? activeStage.titleEn : activeStage.titleVi}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            {isEn ? activeStage.summaryEn : activeStage.summaryVi}
          </p>
        </div>

        {/* 3-Column Traffic Light Matrix */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Green */}
          <div className="rounded-xl p-5 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                {isEn ? "Green · Recommended Uses" : "Xanh · Nên sử dụng"}
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
              {(isEn ? activeStage.greenTasksEn : activeStage.greenTasksVi).map(
                (item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Amber */}
          <div className="rounded-xl p-5 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 space-y-3">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
              <AlertTriangle size={18} className="text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                {isEn
                  ? "Amber · Human Verification Required"
                  : "Vàng · Cần kiểm chứng chặt (HITL)"}
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              {(isEn ? activeStage.amberTasksEn : activeStage.amberTasksVi).map(
                (item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Red */}
          <div className="rounded-xl p-5 bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 space-y-3">
            <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-sm">
              <Ban size={18} className="text-rose-600 dark:text-rose-400 shrink-0" />
              <span>
                {isEn
                  ? "Red · Prohibited / Retraction Risk"
                  : "Đỏ · Cấm / Rủi ro rút bài"}
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
              {(isEn ? activeStage.redTasksEn : activeStage.redTasksVi).map(
                (item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Recommended Tools + Ecosystem Cross-Links */}
        <div className="px-6 py-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <Wrench size={13} className="text-cyan-600 dark:text-cyan-400" />
                <span>
                  {isEn ? "Recommended Tools" : "Công cụ gợi ý cho giai đoạn này"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onJumpToToolsForStage(activeStage.id)}
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{isEn ? "Filter in Directory" : "Xem chi tiết"}</span>
                <ArrowRight size={13} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recommendedTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onJumpToToolsForStage(activeStage.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-cyan-500 hover:text-cyan-700 dark:hover:text-cyan-300 transition cursor-pointer"
                >
                  {tool.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
              <Compass size={13} className="text-teal-600 dark:text-teal-400" />
              <span>
                {isEn
                  ? "Connected Ecosystem Modules"
                  : "Liên kết trong Hệ sinh thái"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeStage.ecosystemLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 transition"
                >
                  <span>{isEn ? link.labelEn : link.labelVi}</span>
                  <ArrowRight size={12} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
