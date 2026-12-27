"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  GitFork,
  Code2,
  Copy,
  Check,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  FileText,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  STATISTICAL_TESTS,
  type AnalysisGoal,
  type DvScaleType,
  type DataStructureType,
  type AssumptionProfile,
} from "@/lib/statistical-test-tree";

interface StatisticalTestTreeViewProps {
  languageMode: SupportedLanguage;
}

export default function StatisticalTestTreeView({
  languageMode,
}: StatisticalTestTreeViewProps) {
  const [goal, setGoal] = useState<AnalysisGoal>("compare-groups");
  const [dvType, setDvType] = useState<DvScaleType>("continuous");
  const [structure, setStructure] = useState<DataStructureType>("independent-2");
  const [assumption, setAssumption] = useState<AssumptionProfile>("parametric");
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const rankedTests = useMemo(() => {
    return STATISTICAL_TESTS.map((item) => {
      let score = 0;
      if (item.goals.includes(goal)) score += 35;
      if (item.dvTypes.includes(dvType)) score += 30;
      if (item.structures.includes(structure)) score += 20;
      if (item.assumptions.includes(assumption)) score += 15;
      return { ...item, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [goal, dvType, structure, assumption]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-violet-50/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/20 space-y-2.5">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
          <GitFork size={13} />
          <span>
            {t(
              "Cây Quyết định Kiểm định Thống kê & Chiến lược Định danh",
              "Statistical Test & Identification Decision Tree",
              "统计检验与因果识别策略决策树"
            )}
          </span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t(
            "Chọn đúng phép kiểm định trong 4 bước — nhận ngay mã R / Stata / Python & câu báo cáo APA 7",
            "Pick the right statistical test in 4 steps — with R / Stata / Python code & APA 7 wording",
            "4 步锁定最佳统计检验 — 即刻获取 R / Stata / Python 代码与 APA 7 报告模板"
          )}
        </h2>
      </div>

      <div className="p-6 space-y-6">
        {/* 4-Step Decision Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
          {/* Step 1: Goal */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
              1. {t("Mục tiêu phân tích", "Analysis Goal", "分析目标")}
            </div>
            {(
              [
                { id: "compare-groups" as AnalysisGoal, vi: "So sánh nhóm (Trung bình/Tỷ lệ)", en: "Compare Groups (Means/Rates)", zh: "组间差异比较（均值/比例）" },
                { id: "association" as AnalysisGoal, vi: "Kiểm tra tương quan / liên hệ", en: "Test Correlation / Association", zh: "变量相关性 / 关联检验" },
                { id: "predict-model" as AnalysisGoal, vi: "Mô hình hồi quy / Dự báo Y", en: "Regression / Predict Outcome Y", zh: "回归建模 / 预测因变量 Y" },
                { id: "causal-panel" as AnalysisGoal, vi: "Ước lượng nhân quả / Dữ liệu bảng", en: "Causal Inference / Panel Shock", zh: "因果效应识别 / 面板冲击" },
              ]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setGoal(opt.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                  goal === opt.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {t(opt.vi, opt.en, opt.zh)}
              </button>
            ))}
          </div>

          {/* Step 2: DV Scale */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
              2. {t("Loại biến phụ thuộc (DV)", "Dependent Variable (DV)", "因变量类型 (DV)")}
            </div>
            {(
              [
                { id: "continuous" as DvScaleType, vi: "Liên tục (Doanh số, Điểm số, ROA)", en: "Continuous (Sales, Score, ROA)", zh: "连续变量（销售额、得分、ROA）" },
                { id: "binary" as DvScaleType, vi: "Nhị phân 0/1 (Mua/Không mua)", en: "Binary 0/1 (Yes/No, Churn)", zh: "二元 0/1（购买/流失/违约）" },
                { id: "ordinal" as DvScaleType, vi: "Thứ bậc (Likert đơn, Xếp hạng)", en: "Ordinal (Rank, Single Likert)", zh: "有序分类（评级、单题 Likert）" },
                { id: "count" as DvScaleType, vi: "Số đếm (0, 1, 2... Bằng sáng chế)", en: "Count (0, 1, 2... Patents)", zh: "非负计数（专利数、被引数）" },
                { id: "time-to-event" as DvScaleType, vi: "Thời gian sống còn (Survival)", en: "Time-to-Event (Survival)", zh: "生存时间（事件发生时长）" },
                { id: "categorical" as DvScaleType, vi: "Định danh nhiều nhóm", en: "Nominal Categorical", zh: "无序多分类变量" },
              ]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDvType(opt.id)}
                className={`w-full text-left px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${
                  dvType === opt.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {t(opt.vi, opt.en, opt.zh)}
              </button>
            ))}
          </div>

          {/* Step 3: Structure */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
              3. {t("Cấu trúc nhóm / Dữ liệu", "Group / Data Structure", "分组与数据结构")}
            </div>
            {(
              [
                { id: "independent-2" as DataStructureType, vi: "2 nhóm độc lập (A vs. B)", en: "2 Independent Groups", zh: "2 个独立组别（A vs B）" },
                { id: "independent-3plus" as DataStructureType, vi: "≥ 3 nhóm độc lập / 2×2", en: "3+ Independent Groups / 2×2", zh: "≥ 3 个独立组别 / 2×2 因子" },
                { id: "paired-repeated" as DataStructureType, vi: "Ghép cặp / Đo lặp (Trước–Sau)", en: "Paired / Repeated (Pre–Post)", zh: "配对 / 重复测量（前后测）" },
                { id: "cross-sectional-multi" as DataStructureType, vi: "Cắt ngang nhiều biến giải thích", en: "Cross-Sectional (Multi-X)", zh: "横截面多自变量回归" },
                { id: "panel-nested" as DataStructureType, vi: "Dữ liệu bảng / Phân cụm (Panel/HLM)", en: "Panel / Nested Clusters", zh: "面板数据 / 多层次聚类" },
              ]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStructure(opt.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                  structure === opt.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {t(opt.vi, opt.en, opt.zh)}
              </button>
            ))}
          </div>

          {/* Step 4: Distribution / Identification */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
              4. {t("Giả định phân phối & Nội sinh", "Distribution & Endogeneity", "分布假设与内生性")}
            </div>
            {(
              [
                { id: "parametric" as AssumptionProfile, vi: "Tham số (Chuẩn / Mẫu đủ lớn)", en: "Parametric (Normal / Large N)", zh: "参数检验（近似正态 / 大样本）" },
                { id: "non-parametric" as AssumptionProfile, vi: "Phi tham số (Lệch nặng / Chặn 0 / Nhỏ)", en: "Non-Parametric (Skewed / Censored)", zh: "非参数（严重偏态 / 删失 / 小样本）" },
                { id: "endogenous" as AssumptionProfile, vi: "Nghi ngờ Nội sinh / Biến ẩn", en: "Suspected Endogeneity / OVB", zh: "存在遗漏变量 / 双向因果内生性" },
              ]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAssumption(opt.id)}
                className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                  assumption === opt.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                }`}
              >
                {t(opt.vi, opt.en, opt.zh)}
              </button>
            ))}
          </div>
        </div>

        {/* Matched Statistical Tests */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600" />
              <span>
                {t(
                  "Phép kiểm định phù hợp nhất (Xếp hạng theo độ khớp)",
                  "Best-Matched Statistical Tests (Ranked by Fit)",
                  "最佳匹配统计检验方案（按契合度排序）"
                )}
              </span>
            </h3>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-semibold">{t("Mã lệnh:", "Code:", "代码语言：")}</span>
              {(["r", "stata", "python"] as const).map((langKey) => (
                <button
                  key={langKey}
                  type="button"
                  onClick={() => setCodeLang(langKey)}
                  className={`px-2.5 py-1 rounded-lg font-mono uppercase font-bold cursor-pointer ${
                    codeLang === langKey
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {langKey}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {rankedTests.map((test, idx) => {
              const code =
                codeLang === "r"
                  ? test.codeR
                  : codeLang === "stata"
                    ? test.codeStata
                    : test.codePython;
              const apaText = t(test.apaTemplateVi, test.apaTemplateEn, test.apaTemplateZh);
              return (
                <article
                  key={test.id}
                  className={`rounded-2xl border p-5 space-y-4 ${
                    idx === 0
                      ? "bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-300 dark:border-indigo-800"
                      : "bg-slate-50/70 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-600 text-white">
                          #{idx + 1} · {test.score}% MATCH
                        </span>
                        {test.dictSlug && <GlossaryLink slug={test.dictSlug} compact />}
                      </div>
                      <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                        {t(test.nameVi, test.nameEn, test.nameZh)}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t(test.whenToUseVi, test.whenToUseEn, test.whenToUseZh)}
                      </p>
                      {test.nonParametricAltVi && (
                        <div className="text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                          {t("Phương án phi tham số thay thế: ", "Non-parametric fallback: ", "非参数替代方案：")}
                          {t(test.nonParametricAltVi, test.nonParametricAltEn ?? "", test.nonParametricAltZh ?? "")}
                        </div>
                      )}
                    </div>
                    {test.methodSlug && (
                      <Link
                        href={withLocalePrefix(`/phuong-phap-nghien-cuu/${test.methodSlug}`, languageMode)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:border-indigo-500 shrink-0"
                      >
                        <span>{t("Mở hồ sơ PP", "Open Method", "查看方法档案")}</span>
                        <ArrowRight size={12} />
                      </Link>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-5 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div className="font-bold text-slate-800 dark:text-slate-100">
                        {t("Giả định & Chỉ số bắt buộc báo cáo:", "Assumptions & Required Reporting:", "必备前提假设与报告指标：")}
                      </div>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                        {tx(languageMode, {
                          vi: test.assumptionsCheckVi,
                          en: test.assumptionsCheckEn,
                          zh: test.assumptionsCheckZh,
                        }).map((item, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
                        <div className="px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold text-indigo-300 inline-flex items-center gap-1">
                            <Code2 size={12} /> {codeLang.toUpperCase()}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(`${test.id}-code`, code)}
                            className="text-slate-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === `${test.id}-code` ? <Check size={11} /> : <Copy size={11} />}
                            <span>{copiedId === `${test.id}-code` ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                          </button>
                        </div>
                        <pre className="p-3 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                          {code}
                        </pre>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-900 dark:text-emerald-300 inline-flex items-center gap-1">
                            <FileText size={12} />
                            {t("Mẫu câu viết kết quả chuẩn APA 7:", "APA 7 Reporting Template:", "APA 7 结果写作模板：")}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(`${test.id}-apa`, apaText)}
                            className="text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === `${test.id}-apa` ? <Check size={11} /> : <Copy size={11} />}
                            <span>Copy</span>
                          </button>
                        </div>
                        <p className="font-serif italic text-emerald-950 dark:text-emerald-100 leading-relaxed">
                          {apaText}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
