"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Download,
  CheckSquare,
  Plus,
  ExternalLink,
  FileText,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  AppraisalRating,
  AppraisalRow,
  buildTrafficLightSvg,
} from "@/lib/research-lab-algorithms";
import { SavedLabProject, buildPrismaProtocolMarkdown } from "@/lib/marketing-lab-algorithms";

interface ProtocolAppraisalLabViewProps {
  languageMode: SupportedLanguage;
  activeProject: SavedLabProject;
  onToast: (msg: string) => void;
}

type AppraisalToolId = "mmat" | "jbi" | "casp";

const APPRAISAL_TOOLS: Record<
  AppraisalToolId,
  { name: string; criteria: string[] }
> = {
  mmat: {
    name: "MMAT (2018)",
    criteria: ["Q1.Sampling", "Q2.Measures", "Q3.Complete", "Q4.Confound", "Q5.Analysis"],
  },
  jbi: {
    name: "JBI Critical Appraisal",
    criteria: ["C1.Inclusion", "C2.Subjects", "C3.Exposure", "C4.Confound", "C5.Stats"],
  },
  casp: {
    name: "CASP Checklist",
    criteria: ["C1.Aim", "C2.Method", "C3.Design", "C4.Rigour", "C5.Value"],
  },
};

const PRISMA_2020_KEY_ITEMS = [
  { id: "p1", sec: "Title", vi: "1. Tiêu đề xác định rõ là Tổng quan Hệ thống / Scoping / Bibliometrics", en: "1. Title identifies the report as a systematic review", zh: "1. 标题明确标注系统综述类型" },
  { id: "p4", sec: "Intro", vi: "4. Mục tiêu & câu hỏi nghiên cứu rõ ràng (PCC / PICO / CIMO / TCCM)", en: "4. Explicit statement of objectives / review question", zh: "4. 明确陈述研究目标与核心问题" },
  { id: "p5", sec: "Methods", vi: "5. Tiêu chí lựa chọn & loại trừ (Inclusion / Exclusion Criteria)", en: "5. Eligibility criteria clearly specified", zh: "5. 明确界定纳入与排除标准" },
  { id: "p6", sec: "Methods", vi: "6. Liệt kê đầy đủ nguồn thông tin & ngày truy vấn (Scopus, WoS, OpenAlex...)", en: "6. Information sources & exact search dates reported", zh: "6. 完整报告数据库来源与检索日期" },
  { id: "p7", sec: "Methods", vi: "7. Công bố nguyên văn chuỗi Boolean cho từng CSDL (PRISMA-S)", en: "7. Full verbatim Boolean search strategies presented (PRISMA-S)", zh: "7. 完整公开各数据库布尔检索式（PRISMA-S）" },
  { id: "p8", sec: "Methods", vi: "8. Quy trình sàng lọc & độ tin cậy 2 tác giả (Cohen's κ / Active Learning)", en: "8. Selection process, dual screening & stopping rule reported", zh: "8. 报告双人独立筛选流程、Cohen's κ 与停止规则" },
  { id: "p11", sec: "Methods", vi: "11. Đánh giá chất lượng / nguy cơ sai lệch (MMAT / JBI / CASP)", en: "11. Study risk of bias / quality appraisal tool specified", zh: "11. 报告质量评估/偏倚风险工具（MMAT/JBI/CASP）" },
  { id: "p16", sec: "Results", vi: "16. Sơ đồ luồng PRISMA 2020 kèm lý do loại ở vòng toàn văn", en: "16. PRISMA 2020 flow diagram with full-text exclusion reasons", zh: "16. 提供含全文排除理由的 PRISMA 2020 流程图" },
  { id: "p24", sec: "Other", vi: "24. Đăng ký đề cương (OSF / PROSPERO) & Khai báo minh bạch AI", en: "24. Registration (OSF/PROSPERO), protocol & AI disclosure", zh: "24. 方案注册（OSF/PROSPERO）与 AI 使用披露" },
];

function downloadText(content: string, filename: string, mime = "text/plain;charset=utf-8;") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ProtocolAppraisalLabView({
  languageMode,
  activeProject,
  onToast,
}: ProtocolAppraisalLabViewProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [toolId, setToolId] = useState<AppraisalToolId>("mmat");
  const [rows, setRows] = useState<AppraisalRow[]>([
    { id: "s1", study: "Zhang et al. (2023)", ratings: ["yes", "yes", "yes", "cant_tell", "yes"] },
    { id: "s2", study: "Nguyen & Tran (2024)", ratings: ["yes", "yes", "yes", "yes", "yes"] },
    { id: "s3", study: "Chen et al. (2024)", ratings: ["yes", "cant_tell", "yes", "no", "yes"] },
    { id: "s4", study: "Lim & Kumar (2025)", ratings: ["yes", "yes", "cant_tell", "yes", "yes"] },
  ]);

  const [checkedPrisma, setCheckedPrisma] = useState<Record<string, boolean>>({
    p4: Boolean(activeProject.pccTopicText),
    p7: Boolean(activeProject.booleanQuery),
    p16: activeProject.prismaIdentified > 0,
  });

  const tool = APPRAISAL_TOOLS[toolId];
  const trafficSvg = useMemo(
    () => buildTrafficLightSvg(tool.name, tool.criteria, rows),
    [tool, rows]
  );

  const cycleRating = (rowIdx: number, colIdx: number) => {
    const order: AppraisalRating[] = ["yes", "cant_tell", "no"];
    setRows((prev) => {
      const next = [...prev];
      const cur = next[rowIdx].ratings[colIdx];
      const nextVal = order[(order.indexOf(cur) + 1) % order.length];
      const newRatings = [...next[rowIdx].ratings];
      newRatings[colIdx] = nextVal;
      next[rowIdx] = { ...next[rowIdx], ratings: newRatings };
      return next;
    });
  };

  const completedPrismaCount = PRISMA_2020_KEY_ITEMS.filter(
    (item) => checkedPrisma[item.id]
  ).length;

  const handleExportOsfPack = () => {
    const baseMd = buildPrismaProtocolMarkdown(
      activeProject,
      languageMode === "vi" ? "vi" : "en"
    );
    const extraMd = [
      "",
      "## 5. Quality Appraisal Summary",
      `- Appraisal Tool: ${tool.name}`,
      `- Studies Appraised: ${rows.length}`,
      "",
      "## 6. PRISMA 2020 Key Reporting Readiness",
      `- Checked Items: ${completedPrismaCount}/${PRISMA_2020_KEY_ITEMS.length}`,
      ...PRISMA_2020_KEY_ITEMS.map(
        (it) => `- [${checkedPrisma[it.id] ? "x" : " "}] ${it.en}`
      ),
      "",
      "## 7. Ready-to-Adapt Methodology Paragraph (Draft)",
      `This systematic literature review followed the PRISMA 2020 and PRISMA-S reporting guidelines. Initial database searches identified ${activeProject.prismaIdentified || "N"} records, of which ${activeProject.prismaDuplicates || "k"} duplicates were removed prior to screening. Following title/abstract and full-text screening, ${activeProject.screeningIncluded || "m"} studies met all eligibility criteria and were appraised using ${tool.name}.`,
    ].join("\n");

    downloadText(
      `${baseMd}\n${extraMd}`,
      `OSF-PROSPERO-Protocol-Pack-${activeProject.id}.md`,
      "text/markdown;charset=utf-8;"
    );
    onToast(
      t(
        "Đã xuất Gói Tái lập OSF / PROSPERO trọn bộ (.md)!",
        "Exported full OSF / PROSPERO Reproducibility Pack (.md)!",
        "已导出完整 OSF / PROSPERO 可复现研究方案包（.md）！"
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Quality Appraisal & Traffic-Light Plot */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/60 dark:from-emerald-950/35 dark:via-slate-900 dark:to-teal-950/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck size={13} />
              <span>
                {t(
                  "Đánh giá Chất lượng Nghiên cứu & Nguy cơ Sai lệch (Risk of Bias)",
                  "Study Quality Appraisal & Risk of Bias (MMAT / JBI / CASP)",
                  "纳入文献质量评估与偏倚风险（MMAT / JBI / CASP）"
                )}
              </span>
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "06. Protocol & Quality Lab · Chấm điểm MMAT & Biểu đồ Traffic-Light Plot",
                  "06. Protocol & Quality Lab · MMAT Appraisal & Traffic-Light Plot",
                  "06. 质量评估与方案包 · MMAT 评分与信号灯图"
                )}
              </span>
              <GlossaryLink slug="prospero-registration" label="PROSPERO ↗" compact />
              <GlossaryLink slug="osf" label="OSF ↗" compact />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
              {(["mmat", "jbi", "casp"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setToolId(id)}
                  className={`px-2.5 py-1 rounded-md uppercase cursor-pointer ${
                    toolId === id
                      ? "bg-white dark:bg-emerald-600 text-emerald-700 dark:text-white shadow-2xs"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                downloadText(trafficSvg, `${toolId}_traffic_light_plot.svg`, "image/svg+xml;charset=utf-8;");
                onToast(t("Đã tải biểu đồ Traffic-Light SVG!", "Downloaded Traffic-Light SVG!", "已下载信号灯图 SVG！"));
              }}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={13} />
              <span>{t("Tải SVG Traffic-Light", "Export SVG Plot", "导出 SVG 信号灯图")}</span>
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs text-slate-600 dark:text-slate-400">
              {t(
                "Bấm trực tiếp vào từng chấm tròn để đổi đánh giá: Xanh (+ Yes) → Vàng (? Can't Tell) → Đỏ (- No).",
                "Click any circle to cycle rating: Green (+ Yes) -> Amber (? Can't Tell) -> Red (- No).",
                "点击任意圆点即可切换评分：绿色（+ 符合）→ 黄色（? 不明确）→ 红色（- 不符合）。"
              )}
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs">
                <thead className="bg-slate-100 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="p-2 text-left">{t("Bài nghiên cứu", "Study", "研究文献")}</th>
                    {tool.criteria.map((c) => (
                      <th key={c} className="p-2 text-center font-mono text-[10px]">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {rows.map((r, rIdx) => (
                    <tr key={r.id}>
                      <td className="p-2">
                        <input
                          type="text"
                          value={r.study}
                          onChange={(e) => {
                            const next = [...rows];
                            next[rIdx] = { ...next[rIdx], study: e.target.value };
                            setRows(next);
                          }}
                          className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                        />
                      </td>
                      {r.ratings.map((val, cIdx) => (
                        <td key={cIdx} className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => cycleRating(rIdx, cIdx)}
                            className={`w-6 h-6 rounded-full text-white font-bold text-xs cursor-pointer transition ${
                              val === "yes"
                                ? "bg-emerald-600 hover:bg-emerald-700"
                                : val === "cant_tell"
                                  ? "bg-amber-500 hover:bg-amber-600"
                                  : "bg-rose-600 hover:bg-rose-700"
                            }`}
                          >
                            {val === "yes" ? "+" : val === "cant_tell" ? "?" : "-"}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={() =>
                setRows((prev) => [
                  ...prev,
                  {
                    id: `s-${Date.now()}`,
                    study: `Study #${prev.length + 1} (2025)`,
                    ratings: ["yes", "yes", "cant_tell", "yes", "yes"],
                  },
                ])
              }
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus size={12} />
              {t("Thêm bài đánh giá", "Add Study", "新增评估文献")}
            </button>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-3 overflow-x-auto">
            <div dangerouslySetInnerHTML={{ __html: trafficSvg }} />
          </div>
        </div>
      </section>

      {/* 2. PRISMA 2020 Checklist & 1-Click OSF Export Pack */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <CheckSquare size={18} className="text-blue-600" />
              <span>
                {t(
                  `Checklist Chuẩn PRISMA 2020 & Gói Tái lập OSF (${completedPrismaCount}/${PRISMA_2020_KEY_ITEMS.length})`,
                  `PRISMA 2020 Readiness Checklist & OSF Export Pack (${completedPrismaCount}/${PRISMA_2020_KEY_ITEMS.length})`,
                  `PRISMA 2020 合规核查清单与 OSF 方案包（${completedPrismaCount}/${PRISMA_2020_KEY_ITEMS.length}）`
                )}
              </span>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={withLocalePrefix("/ai-nghien-cuu/khai-bao", languageMode)}
              target="_blank"
              className="px-3 py-2 rounded-xl border border-cyan-300 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 text-xs font-bold inline-flex items-center gap-1 hover:bg-cyan-50 dark:hover:bg-cyan-950/50"
            >
              <span>{t("Tạo Khai báo Minh bạch AI", "Create AI Disclosure", "生成 AI 使用披露声明")}</span>
              <ExternalLink size={12} />
            </Link>
            <button
              type="button"
              onClick={handleExportOsfPack}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <FileText size={14} />
              <span>
                {t(
                  "Xuất Gói Tái lập OSF / PROSPERO (.md)",
                  "Export OSF / PROSPERO Pack (.md)",
                  "一键导出 OSF / PROSPERO 方案包（.md）"
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {PRISMA_2020_KEY_ITEMS.map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 cursor-pointer hover:border-blue-400 transition"
            >
              <input
                type="checkbox"
                checked={Boolean(checkedPrisma[item.id])}
                onChange={(e) =>
                  setCheckedPrisma((prev) => ({
                    ...prev,
                    [item.id]: e.target.checked,
                  }))
                }
                className="mt-0.5 accent-blue-600"
              />
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-blue-600 dark:text-blue-400 mr-1.5">
                  [{item.sec}]
                </span>
                <span className="text-slate-800 dark:text-slate-200">
                  {t(item.vi, item.en, item.zh)}
                </span>
              </div>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
