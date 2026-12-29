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
  Trash2,
  Copy,
  Check,
  Image as ImageIcon,
  ClipboardList,
  Sparkles,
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

type AppraisalToolId = "mmat-quant" | "mmat-qual" | "mmat-mixed" | "jbi" | "casp";
type ProtocolSubTab = "appraisal" | "prisma27" | "osf";

const APPRAISAL_TOOLS: Record<
  AppraisalToolId,
  { label: string; name: string; criteria: string[] }
> = {
  "mmat-quant": {
    label: "MMAT Quant",
    name: "MMAT (2018) — Quantitative Non-Randomized / Descriptive",
    criteria: ["Q1.Sampling", "Q2.Measures", "Q3.Complete", "Q4.Confound", "Q5.Analysis"],
  },
  "mmat-qual": {
    label: "MMAT Qual",
    name: "MMAT (2018) — Qualitative Studies",
    criteria: ["Q1.Approach", "Q2.DataColl", "Q3.Findings", "Q4.Interpret", "Q5.Coherence"],
  },
  "mmat-mixed": {
    label: "MMAT Mixed",
    name: "MMAT (2018) — Mixed Methods",
    criteria: ["Q1.Rationale", "Q2.Integrat", "Q3.Interpret", "Q4.Diverge", "Q5.Quality"],
  },
  jbi: {
    label: "JBI",
    name: "JBI Critical Appraisal Checklist",
    criteria: ["C1.Inclusion", "C2.Subjects", "C3.Exposure", "C4.Confound", "C5.Stats"],
  },
  casp: {
    label: "CASP",
    name: "CASP Appraisal Checklist",
    criteria: ["C1.Aim", "C2.Method", "C3.Design", "C4.Rigour", "C5.Value"],
  },
};

const PRISMA_2020_FULL_27: {
  num: number;
  sec: string;
  en: string;
  vi: string;
  zh: string;
}[] = [
  { num: 1, sec: "Title", en: "Identify the report as a systematic review.", vi: "Tiêu đề xác định rõ là Tổng quan Hệ thống.", zh: "标题明确标识为系统综述。" },
  { num: 2, sec: "Abstract", en: "See PRISMA 2020 for Abstracts checklist.", vi: "Tóm tắt có cấu trúc chuẩn PRISMA 2020.", zh: "按 PRISMA 2020 摘要清单撰写结构化摘要。" },
  { num: 3, sec: "Intro", en: "Describe the rationale for the review in context of existing knowledge.", vi: "Trình bày lý do và khoảng trống tri thức của tổng quan.", zh: "结合既有文献阐述综述的研究背景与必要性。" },
  { num: 4, sec: "Intro", en: "Provide an explicit statement of objectives or questions addressed.", vi: "Nêu rõ mục tiêu & câu hỏi nghiên cứu (PCC/PICO/CIMO/TCCM).", zh: "明确陈述研究目标与具体研究问题。" },
  { num: 5, sec: "Methods", en: "Specify inclusion and exclusion criteria and synthesis groupings.", vi: "Quy định rõ tiêu chí tuyển chọn/loại trừ & phân nhóm tổng hợp.", zh: "明确纳入与排除标准及合成研究分组方式。" },
  { num: 6, sec: "Methods", en: "Specify all databases, registers, websites, and search dates.", vi: "Liệt kê đầy đủ CSDL, nguồn tìm kiếm và ngày truy vấn cuối.", zh: "列出所有数据库、注册平台及最终检索日期。" },
  { num: 7, sec: "Methods", en: "Present full search strategies for all databases (PRISMA-S).", vi: "Công bố nguyên văn chuỗi Boolean cho mọi CSDL (PRISMA-S).", zh: "完整公开所有数据库的布尔检索式（PRISMA-S）。" },
  { num: 8, sec: "Methods", en: "Specify screening process, number of reviewers, and automation tools.", vi: "Mô tả quy trình sàng lọc, số tác giả độc lập (κ) & công cụ hỗ trợ.", zh: "说明文献筛选流程、独立评审人数及自动化工具。" },
  { num: 9, sec: "Methods", en: "Specify data collection process and reviewer independence.", vi: "Mô tả quy trình trích xuất dữ liệu (TCCM/ADO/PICO).", zh: "说明数据提取流程与独立核验机制。" },
  { num: 10, sec: "Methods", en: "List and define all outcomes and other variables extracted.", vi: "Định nghĩa đầy đủ biến kết quả và các biến đặc trưng trích xuất.", zh: "界定所有提取的结果指标及其他变量。" },
  { num: 11, sec: "Methods", en: "Specify methods used to assess risk of bias / study quality.", vi: "Nêu rõ công cụ đánh giá chất lượng/sai lệch (MMAT/JBI/CASP).", zh: "说明偏倚风险或文献质量评估工具（MMAT/JBI/CASP）。" },
  { num: 12, sec: "Methods", en: "Specify effect measures (if applicable) for each outcome.", vi: "Xác định thước đo hiệu ứng (nếu có tổng hợp định lượng).", zh: "明确每项结果的效应量指标（如适用）。" },
  { num: 13, sec: "Methods", en: "Describe synthesis methods, tabulation, and heterogeneity checks.", vi: "Mô tả phương pháp tổng hợp, lập bảng và kiểm tra tính không đồng nhất.", zh: "描述证据合成方法、制表与异质性检验。" },
  { num: 14, sec: "Methods", en: "Describe methods to assess reporting bias (publication bias).", vi: "Mô tả cách đánh giá thiên lệch báo cáo / xuất bản.", zh: "说明发表偏倚评估方法。" },
  { num: 15, sec: "Methods", en: "Describe methods to assess certainty / confidence in evidence.", vi: "Mô tả cách đánh giá mức độ chắc chắn của bằng chứng.", zh: "说明证据确定性/可信度评估方法。" },
  { num: 16, sec: "Results", en: "Describe search & selection results with PRISMA 2020 flow diagram.", vi: "Báo cáo kết quả sàng lọc kèm Sơ đồ luồng PRISMA 2020.", zh: "报告检索与筛选结果并提供 PRISMA 2020 流程图。" },
  { num: 17, sec: "Results", en: "Cite each included study and present its characteristics.", vi: "Trích dẫn và trình bày đặc điểm của từng nghiên cứu được chọn.", zh: "引用每篇纳入文献并列表展示其基本特征。" },
  { num: 18, sec: "Results", en: "Present assessments of risk of bias / quality for each study.", vi: "Trình bày kết quả đánh giá chất lượng (Traffic-Light Plot).", zh: "呈现每篇纳入研究的质量评估结果（信号灯图）。" },
  { num: 19, sec: "Results", en: "Present summary statistics / results of individual studies.", vi: "Trình bày tóm tắt phát hiện của từng nghiên cứu thành phần.", zh: "呈现各单项研究的核心统计或定性结果。" },
  { num: 20, sec: "Results", en: "Present results of each synthesis and robustness checks.", vi: "Trình bày kết quả tổng hợp chính và kiểm định độ vững.", zh: "呈现各维度证据合成结果与稳健性检验。" },
  { num: 21, sec: "Results", en: "Present assessments of risk of bias due to missing results.", vi: "Báo cáo đánh giá rủi ro do thiếu kết quả / thiên lệch xuất bản.", zh: "报告缺失结果导致的发表偏倚评估。" },
  { num: 22, sec: "Results", en: "Present assessments of certainty in the body of evidence.", vi: "Báo cáo đánh giá độ chắc chắn tổng thể của tập bằng chứng.", zh: "报告整体证据体的确定性评级。" },
  { num: 23, sec: "Discussion", en: "Discuss findings, limitations of evidence/review, and future agenda.", vi: "Thảo luận phát hiện, hạn chế và chương trình nghị sự tương lai.", zh: "讨论核心发现、证据与综述局限及未来研究议程。" },
  { num: 24, sec: "Other", en: "Provide registration information (OSF/PROSPERO) and protocol access.", vi: "Cung cấp mã đăng ký đề cương (OSF/PROSPERO) và đường dẫn protocol.", zh: "提供方案注册号（OSF/PROSPERO）及方案获取路径。" },
  { num: 25, sec: "Other", en: "Describe sources of financial or non-financial support.", vi: "Khai báo nguồn tài trợ tài chính và phi tài chính.", zh: "披露资助来源及非财务支持。" },
  { num: 26, sec: "Other", en: "Declare any competing interests of review authors.", vi: "Khai báo xung đột lợi ích của nhóm tác giả.", zh: "声明作者利益冲突。" },
  { num: 27, sec: "Other", en: "Report availability of data, code, and AI usage disclosure.", vi: "Công bố tính sẵn có của dữ liệu, mã lệnh & khai báo sử dụng AI.", zh: "说明数据、代码开放获取路径及 AI 使用披露。" },
];

function downloadBlob(content: string | Blob, filename: string, mime?: string) {
  const blob =
    content instanceof Blob
      ? content
      : new Blob([content], { type: mime || "text/plain;charset=utf-8;" });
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

  const [subTab, setSubTab] = useState<ProtocolSubTab>("appraisal");
  const [toolId, setToolId] = useState<AppraisalToolId>("mmat-quant");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [rows, setRows] = useState<AppraisalRow[]>([
    { id: "s1", study: "Zhang et al. (2023)", ratings: ["yes", "yes", "yes", "cant_tell", "yes"] },
    { id: "s2", study: "Nguyen & Tran (2024)", ratings: ["yes", "yes", "yes", "yes", "yes"] },
    { id: "s3", study: "Chen et al. (2024)", ratings: ["yes", "cant_tell", "yes", "no", "yes"] },
    { id: "s4", study: "Lim & Kumar (2025)", ratings: ["yes", "yes", "cant_tell", "yes", "yes"] },
  ]);

  const [checkedPrisma, setCheckedPrisma] = useState<Record<number, boolean>>({
    1: true,
    4: Boolean(activeProject.pccTopicText),
    6: true,
    7: Boolean(activeProject.booleanQuery),
    8: activeProject.screeningIncluded > 0,
    11: true,
    16: activeProject.prismaIdentified > 0,
  });
  const [prismaLocations, setPrismaLocations] = useState<Record<number, string>>({
    1: "Title page",
    4: "Section 1 (Introduction)",
    7: "Section 2.1 / Table 1",
    16: "Section 3.1 / Figure 1",
  });

  // Interactive OSF / PROSPERO Registration Metadata
  const [osfMeta, setOsfMeta] = useState({
    reviewTitle: activeProject.pccTopicText || activeProject.name,
    leadAuthor: "Lead Researcher",
    affiliation: "University / Research Institute",
    registry: "OSF Registries (Open Science Framework)",
    startDate: new Date().toISOString().slice(0, 10),
    targetDate: "2027-06-30",
    funding: "No specific funding / Self-funded",
    conflicts: "The authors declare no competing financial or non-financial interests.",
  });

  const tool = APPRAISAL_TOOLS[toolId];
  const trafficSvg = useMemo(
    () => buildTrafficLightSvg(tool.name, tool.criteria, rows),
    [tool, rows]
  );

  // Per-criterion summary percentages for Stacked Risk-of-Bias Bar Chart
  const criterionSummary = useMemo(() => {
    const total = Math.max(1, rows.length);
    return tool.criteria.map((c, colIdx) => {
      let yes = 0;
      let cant = 0;
      let no = 0;
      for (const r of rows) {
        const v = r.ratings[colIdx];
        if (v === "yes") yes++;
        else if (v === "no") no++;
        else cant++;
      }
      return {
        label: c,
        yesPct: Math.round((yes / total) * 100),
        cantPct: Math.round((cant / total) * 100),
        noPct: Math.round((no / total) * 100),
      };
    });
  }, [tool.criteria, rows]);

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

  const completedPrismaCount = PRISMA_2020_FULL_27.filter(
    (item) => checkedPrisma[item.num]
  ).length;

  const methodsDraftParagraph = useMemo(() => {
    const idCount = activeProject.prismaIdentified || "N";
    const dupCount = activeProject.prismaDuplicates || "k";
    const incCount = activeProject.screeningIncluded || rows.length;
    return t(
      `Tổng quan hệ thống này tuân thủ nghiêm ngặt chuẩn báo cáo PRISMA 2020 và PRISMA-S, với đề cương đăng ký công khai trên ${osfMeta.registry}. Quá trình tìm kiếm trên các cơ sở dữ liệu quốc tế thu được ${idCount} bản ghi ban đầu; sau khi khử trùng lặp (${dupCount} bản ghi trùng) và sàng lọc hai vòng (Tiêu đề/Tóm tắt bằng học máy TF-IDF kết hợp đối chiếu độc lập 2 tác giả), ${incCount} công trình đáp ứng đầy đủ tiêu chí tuyển chọn đã được đưa vào phân tích. Toàn bộ ${rows.length} nghiên cứu chính thức được thẩm định chất lượng phương pháp luận theo bộ công cụ ${tool.name}.`,
      `This systematic literature review adhered to the PRISMA 2020 and PRISMA-S reporting guidelines, with the review protocol pre-registered via ${osfMeta.registry}. Systematic database searches initially identified ${idCount} records. Following automated exact-DOI and fuzzy-title deduplication (${dupCount} duplicates removed) and two-stage active-learning screening with independent dual-reviewer verification, ${incCount} studies met all pre-specified eligibility criteria. Methodological quality and risk of bias across the ${rows.length} appraised studies were evaluated using ${tool.name}.`,
      `本系统文献综述严格遵循 PRISMA 2020 与 PRISMA-S 报告规范，研究方案预注册于 ${osfMeta.registry}。数据库系统检索初始识别 ${idCount} 条记录；经精确 DOI 与标题模糊去重（剔除 ${dupCount} 条重复）及基于 TF-IDF 主动学习与双人独立盲审筛选后，最终纳入 ${incCount} 篇符合标准的文献。纳入研究的偏倚风险与方法学质量采用 ${tool.name} 工具进行系统评估。`
    );
  }, [activeProject, osfMeta.registry, rows.length, tool.name, languageMode]);

  const handleDownloadTrafficPng = () => {
    const vbMatch = trafficSvg.match(/viewBox="0 0 (\d+) (\d+)"/);
    const svgW = vbMatch ? Number(vbMatch[1]) : 788;
    const svgH = vbMatch ? Number(vbMatch[2]) : 304;
    const exportSvg = trafficSvg.replace('width="100%"', `width="${svgW}" height="${svgH}"`);
    const img = new window.Image();
    const svgBlob = new Blob([exportSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const scale = 2.5;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(svgW * scale);
      canvas.height = Math.round(svgH * scale);
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, svgW, svgH);
        canvas.toBlob((blob) => {
          if (blob) {
            downloadBlob(blob, `${toolId}_traffic_light_300dpi.png`);
            onToast(t("Đã xuất ảnh Traffic-Light PNG 300 DPI!", "Exported 300-DPI PNG Traffic-Light Plot!", "已导出高清 PNG 信号灯图！"));
          }
        }, "image/png");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleExportAppraisalCsv = () => {
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const csv =
      "\uFEFF" +
      [
        ["Study", ...tool.criteria, "QualityScore(%)"].map(esc).join(","),
        ...rows.map((r) => {
          const pct = Math.round(
            (r.ratings.filter((x) => x === "yes").length / Math.max(1, r.ratings.length)) * 100
          );
          return [r.study, ...r.ratings, `${pct}%`].map(esc).join(",");
        }),
      ].join("\n");
    downloadBlob(csv, `${toolId}_quality_appraisal.csv`, "text/csv;charset=utf-8;");
    onToast(t("Đã xuất bảng chấm điểm chất lượng CSV!", "Exported Quality Appraisal CSV!", "已导出质量评估 CSV！"));
  };

  const handleExportPrismaChecklistCsv = () => {
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const csv =
      "\uFEFF" +
      [
        "Item#,Section,PRISMA 2020 Checklist Item,Completed,Reported on Page/Section",
        ...PRISMA_2020_FULL_27.map((it) =>
          [
            String(it.num),
            it.sec,
            it.en,
            checkedPrisma[it.num] ? "Yes" : "Pending",
            prismaLocations[it.num] || "",
          ]
            .map(esc)
            .join(",")
        ),
      ].join("\n");
    downloadBlob(csv, "PRISMA_2020_27_Item_Checklist.csv", "text/csv;charset=utf-8;");
    onToast(t("Đã xuất PRISMA 2020 Checklist 27 mục (.csv)!", "Exported full 27-item PRISMA 2020 Checklist (.csv)!", "已导出完整 27 项 PRISMA 2020 清单（.csv）！"));
  };

  const handleExportOsfPack = () => {
    const baseMd = buildPrismaProtocolMarkdown(
      activeProject,
      languageMode === "vi" ? "vi" : "en"
    );
    const extraMd = [
      "",
      "## 5. OSF / PROSPERO Registration Metadata",
      `- **Review Title**: ${osfMeta.reviewTitle}`,
      `- **Lead Author**: ${osfMeta.leadAuthor} (${osfMeta.affiliation})`,
      `- **Target Registry**: ${osfMeta.registry}`,
      `- **Timeline**: ${osfMeta.startDate} -> ${osfMeta.targetDate}`,
      `- **Funding**: ${osfMeta.funding}`,
      `- **Competing Interests**: ${osfMeta.conflicts}`,
      "",
      "## 6. Quality Appraisal Summary",
      `- **Appraisal Tool**: ${tool.name}`,
      `- **Studies Appraised**: ${rows.length}`,
      ...criterionSummary.map(
        (c) => `- **${c.label}**: ${c.yesPct}% Yes · ${c.cantPct}% Can't Tell · ${c.noPct}% No`
      ),
      "",
      `## 7. Full PRISMA 2020 27-Item Checklist (${completedPrismaCount}/27)`,
      "| # | Section | Status | Manuscript Location | Item |",
      "| :---: | :--- | :---: | :--- | :--- |",
      ...PRISMA_2020_FULL_27.map(
        (it) =>
          `| ${it.num} | ${it.sec} | ${checkedPrisma[it.num] ? "✓" : "☐"} | ${prismaLocations[it.num] || "—"} | ${it.en} |`
      ),
      "",
      "## 8. Ready-to-Adapt Methodology Paragraph",
      methodsDraftParagraph,
    ].join("\n");

    downloadBlob(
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

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(t("Đã sao chép!", "Copied!", "已复制！"));
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  return (
    <div className="space-y-6">
      {/* Unified Header + 3 Sub-Tabs */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/60 dark:from-emerald-950/35 dark:via-slate-900 dark:to-teal-950/25 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck size={13} />
                <span>
                  {t(
                    "Đánh giá Chất lượng MMAT · Checklist PRISMA 27 Mục · Hồ sơ Tái lập OSF",
                    "MMAT/JBI/CASP Appraisal · Full 27-Item PRISMA 2020 · OSF Registration Pack",
                    "MMAT 质量评估 · 完整 27 项 PRISMA 2020 清单 · OSF 方案包"
                  )}
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
                <span>
                  {t(
                    "06. Protocol & Quality Appraisal Studio (Chuẩn Nộp Bài Q1)",
                    "06. Protocol, Quality Appraisal & Reproducibility Studio",
                    "06. 质量评估与可复现研究方案工作室"
                  )}
                </span>
                <GlossaryLink slug="prospero-registration" label="PROSPERO ↗" compact />
                <GlossaryLink slug="osf" label="OSF ↗" compact />
                <GlossaryLink slug="prisma-2020-statement" label="PRISMA 2020 ↗" compact />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={withLocalePrefix("/ai-nghien-cuu/khai-bao", languageMode)}
                target="_blank"
                className="px-3 py-2 rounded-xl border border-cyan-300 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 text-xs font-bold inline-flex items-center gap-1 hover:bg-cyan-50 dark:hover:bg-cyan-950/50"
              >
                <span>{t("Khai báo Minh bạch AI", "AI Disclosure", "AI 披露声明")}</span>
                <ExternalLink size={12} />
              </Link>
              <button
                type="button"
                onClick={handleExportOsfPack}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <FileText size={14} />
                <span>{t("Xuất Gói OSF trọn bộ (.md)", "Export OSF Pack (.md)", "导出完整 OSF 包 (.md)")}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: "appraisal" as const,
                  icon: ShieldCheck,
                  label: t(
                    `1. Đánh giá Chất lượng MMAT/JBI/CASP (${rows.length} bài)`,
                    `1. Quality Appraisal & Traffic-Light (${rows.length})`,
                    `1. 质量评估与信号灯图（${rows.length} 篇）`
                  ),
                },
                {
                  id: "prisma27" as const,
                  icon: CheckSquare,
                  label: t(
                    `2. Checklist PRISMA 2020 Đầy đủ (${completedPrismaCount}/27)`,
                    `2. Full PRISMA 2020 Checklist (${completedPrismaCount}/27)`,
                    `2. PRISMA 2020 完整清单（${completedPrismaCount}/27）`
                  ),
                },
                {
                  id: "osf" as const,
                  icon: ClipboardList,
                  label: t(
                    "3. Hồ sơ OSF/PROSPERO & Bản nháp Methods",
                    "3. OSF/PROSPERO Form & Methods Draft",
                    "3. OSF/PROSPERO 注册表与方法草稿"
                  ),
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition border ${
                    subTab === tab.id
                      ? "bg-slate-900 dark:bg-emerald-600 text-white border-transparent shadow-xs"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                  }`}
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5">
          {/* TAB 1: QUALITY APPRAISAL */}
          {subTab === "appraisal" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex flex-wrap rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold gap-0.5">
                  {(Object.keys(APPRAISAL_TOOLS) as AppraisalToolId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setToolId(id)}
                      className={`px-2.5 py-1 rounded-md cursor-pointer ${
                        toolId === id
                          ? "bg-white dark:bg-emerald-600 text-emerald-700 dark:text-white shadow-2xs"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {APPRAISAL_TOOLS[id].label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportAppraisalCsv}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={12} /> CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      downloadBlob(trafficSvg, `${toolId}_traffic_light_plot.svg`, "image/svg+xml;charset=utf-8;");
                      onToast(t("Đã tải Traffic-Light SVG!", "Downloaded Traffic-Light SVG!", "已下载信号灯图 SVG！"));
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={12} /> SVG
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTrafficPng}
                    className="px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon size={12} /> PNG 300 DPI
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-6 space-y-3">
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {t(
                      "Bấm trực tiếp vào từng chấm tròn để xoay trạng thái: Xanh (+ Yes) → Vàng (? Can't Tell) → Đỏ (- No).",
                      "Click any circle to cycle rating: Green (+ Yes) -> Amber (? Can't Tell) -> Red (- No).",
                      "点击圆点即可切换评分：绿（+ 符合）→ 黄（? 不明确）→ 红（- 不符合）。"
                    )}
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-100 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-300">
                        <tr>
                          <th className="p-2.5 text-left min-w-[140px]">{t("Bài nghiên cứu", "Study", "研究文献")}</th>
                          {tool.criteria.map((c) => {
                            const [code, sub] = c.split(".");
                            return (
                              <th key={c} className="px-2 py-2 text-center whitespace-nowrap">
                                <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                                  {code}
                                </div>
                                {sub && (
                                  <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400 leading-tight">
                                    {sub}
                                  </div>
                                )}
                              </th>
                            );
                          })}
                          <th className="px-2 py-2 text-center font-mono text-[11px]">Score</th>
                          <th className="p-2 w-8"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {rows.map((r, rIdx) => {
                          const scorePct = Math.round(
                            (r.ratings.filter((x) => x === "yes").length /
                              Math.max(1, r.ratings.length)) *
                              100
                          );
                          return (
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
                              <td className="p-2 text-center font-mono font-bold text-[11px] text-slate-700 dark:text-slate-300">
                                {scorePct}%
                              </td>
                              <td className="p-2 text-center">
                                {rows.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRows((prev) => prev.filter((item) => item.id !== r.id))
                                    }
                                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                    aria-label="Remove study"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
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

                {/* Right: Traffic-Light SVG + Stacked Summary Bar Chart */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-3 overflow-x-auto">
                    <div dangerouslySetInnerHTML={{ __html: trafficSvg }} />
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-4 space-y-2.5 text-xs">
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      {t(
                        "Biểu đồ Tổng hợp Nguy cơ Sai lệch theo Tiêu chí (Summary Plot)",
                        "Risk-of-Bias Summary Plot by Criterion",
                        "各维度质量评估汇总条形图"
                      )}
                    </div>
                    {criterionSummary.map((cs) => (
                      <div key={cs.label} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{cs.label}</span>
                          <span className="text-slate-500">
                            +{cs.yesPct}% · ?{cs.cantPct}% · −{cs.noPct}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800">
                          <div style={{ width: `${cs.yesPct}%` }} className="bg-emerald-600" />
                          <div style={{ width: `${cs.cantPct}%` }} className="bg-amber-500" />
                          <div style={{ width: `${cs.noPct}%` }} className="bg-rose-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FULL 27-ITEM PRISMA 2020 CHECKLIST */}
          {subTab === "prisma27" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {t(
                    "Đủ 27 mục chuẩn PRISMA 2020 (Page et al., 2021). Ghi rõ số trang / mục trong bản thảo để xuất file CSV nộp kèm tạp chí Q1.",
                    "Complete 27-item PRISMA 2020 Checklist (Page et al., 2021). Record manuscript page/section locations and export CSV for journal submission.",
                    "完整 27 项 PRISMA 2020 清单（Page et al., 2021），填写论文页码/章节后可导出 CSV 随稿提交。"
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleExportPrismaChecklistCsv}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={12} />
                  {t("Xuất Checklist 27 mục (.csv)", "Export 27-Item CSV", "导出 27 项清单 (.csv)")}
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 max-h-[540px] overflow-y-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-300 sticky top-0 z-10">
                    <tr>
                      <th className="p-2.5 w-10 text-center">✓</th>
                      <th className="p-2.5 w-12">#</th>
                      <th className="p-2.5 w-24">{t("Phần", "Section", "章节")}</th>
                      <th className="p-2.5">{t("Nội dung yêu cầu PRISMA 2020", "Checklist Item", "核查项")}</th>
                      <th className="p-2.5 w-44">{t("Vị trí trong bài (Trang/Mục)", "Page / Section", "手稿页码/章节")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {PRISMA_2020_FULL_27.map((item) => (
                      <tr key={item.num} className="bg-white dark:bg-slate-900">
                        <td className="p-2 text-center">
                          <input
                            type="checkbox"
                            checked={Boolean(checkedPrisma[item.num])}
                            onChange={(e) =>
                              setCheckedPrisma((prev) => ({
                                ...prev,
                                [item.num]: e.target.checked,
                              }))
                            }
                            className="accent-blue-600 cursor-pointer"
                          />
                        </td>
                        <td className="p-2 font-mono font-bold text-slate-500">{item.num}</td>
                        <td className="p-2 font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400">
                          {item.sec}
                        </td>
                        <td className="p-2 text-slate-800 dark:text-slate-200">
                          {t(item.vi, item.en, item.zh)}
                        </td>
                        <td className="p-1.5">
                          <input
                            type="text"
                            value={prismaLocations[item.num] || ""}
                            onChange={(e) =>
                              setPrismaLocations((prev) => ({
                                ...prev,
                                [item.num]: e.target.value,
                              }))
                            }
                            placeholder="p. 5, Sec. 2.2"
                            className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: OSF / PROSPERO FORM & METHODS PARAGRAPH DRAFT */}
          {subTab === "osf" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6 space-y-3 text-xs">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  {t(
                    "Thông tin Đăng ký Đề cương (OSF / PROSPERO / INPLASY)",
                    "Protocol Registration Metadata (OSF / PROSPERO / INPLASY)",
                    "预注册方案信息（OSF / PROSPERO / INPLASY）"
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="sm:col-span-2 space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Tiêu đề Tổng quan", "Review Title", "综述标题")}
                    </span>
                    <input
                      type="text"
                      value={osfMeta.reviewTitle}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, reviewTitle: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Tác giả chính", "Lead Author", "第一作者")}
                    </span>
                    <input
                      type="text"
                      value={osfMeta.leadAuthor}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, leadAuthor: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Đơn vị công tác", "Affiliation", "所属单位")}
                    </span>
                    <input
                      type="text"
                      value={osfMeta.affiliation}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, affiliation: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    />
                  </label>
                  <label className="sm:col-span-2 space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Nền tảng đăng ký", "Target Registry", "目标注册平台")}
                    </span>
                    <select
                      value={osfMeta.registry}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, registry: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    >
                      <option value="OSF Registries (Open Science Framework)">OSF Registries (Open Science Framework)</option>
                      <option value="PROSPERO (University of York)">PROSPERO (University of York)</option>
                      <option value="INPLASY">INPLASY</option>
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Ngày bắt đầu", "Start Date", "开始日期")}
                    </span>
                    <input
                      type="date"
                      value={osfMeta.startDate}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, startDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Dự kiến hoàn thành", "Target Completion", "预计完成")}
                    </span>
                    <input
                      type="date"
                      value={osfMeta.targetDate}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, targetDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                    />
                  </label>
                  <label className="sm:col-span-2 space-y-1">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {t("Nguồn tài trợ", "Funding", "资助情况")}
                    </span>
                    <input
                      type="text"
                      value={osfMeta.funding}
                      onChange={(e) => setOsfMeta((p) => ({ ...p, funding: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/25 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200 inline-flex items-center gap-1.5">
                      <Sparkles size={14} className="text-emerald-600" />
                      {t(
                        "Bản nháp Mục Methods Chuẩn Q1 (tự điền số liệu dự án)",
                        "Ready-to-Adapt Q1 Methods Paragraph (Auto-Populated)",
                        "Q1 论文方法部分草稿（自动填入项目数据）"
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy("methods-draft", methodsDraftParagraph)}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === "methods-draft" ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                      {t("Chép đoạn văn", "Copy Draft", "复制草稿")}
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {methodsDraftParagraph}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2 text-xs">
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    {t("Tóm tắt Số liệu Tái lập Dự án:", "Project Reproducibility Snapshot:", "项目可复现数据快照：")}
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <div>Identified: <strong>{activeProject.prismaIdentified}</strong></div>
                    <div>Duplicates: <strong>−{activeProject.prismaDuplicates}</strong></div>
                    <div>Included: <strong>{activeProject.screeningIncluded}</strong></div>
                    <div>PRISMA 2020: <strong>{completedPrismaCount}/27</strong></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
