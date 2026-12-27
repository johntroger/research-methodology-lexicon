"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Sparkles,
  ExternalLink,
  SearchCheck,
  Wand2,
} from "lucide-react";
import {
  AI_GUIDES,
  auditAcademicText,
  auditCitationsText,
} from "@/lib/ai-research-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import { AI_GUIDE_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";

interface AiGuidesViewProps {
  languageMode: SupportedLanguage;
  onToast: (msg: string) => void;
}

const SAMPLE_PROSE = `In today's ever-evolving landscape, this study delves into the multifaceted tapestry of green marketing. Our findings undoubtedly underscore the importance of brand trust and prove that eco-labels definitely play a pivotal role in consumer behavior. In conclusion, this study is a testament to sustainable innovation.`;

const SAMPLE_CITATIONS = `Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based structural equation modeling. Journal of the Academy of Marketing Science, 43(1), 115–135. https://doi.org/10.1007/s11747-014-0403-8
Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779. https://doi.org/10.1016/j.patter.2023.100779
Smith, J. & Doe, A. (2029). Future imagined study on consumer AI adoption. Journal of Marketing.
Prior research highlights the importance of rigor (Hair et al., 2022) and validity (Gioia et al., 2013).`;

export default function AiGuidesView({ languageMode, onToast }: AiGuidesViewProps) {
  const isZh = languageMode === "zh";
  const isEn = languageMode !== "vi";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  void isZh; void AI_GUIDE_ZH;
  const [selectedGuideId, setSelectedGuideId] = useState<string>(AI_GUIDES[0].id);

  // Quick Auditor state
  const [auditorMode, setAuditorMode] = useState<"style" | "citations">("style");
  const [auditInput, setAuditInput] = useState("");

  const styleAudit = useMemo(() => auditAcademicText(auditInput), [auditInput]);
  const citationAudit = useMemo(() => auditCitationsText(auditInput), [auditInput]);

  const activeGuide =
    AI_GUIDES.find((g) => g.id === selectedGuideId) ?? AI_GUIDES[0];

  const loadSample = () => {
    setAuditInput(auditorMode === "style" ? SAMPLE_PROSE : SAMPLE_CITATIONS);
    onToast(
      isEn ? "Sample text loaded — review live audit below" : "Đã dán đoạn mẫu — xem kết quả kiểm tra ngay bên dưới"
    );
  };

  return (
    <div className="space-y-8">
      {/* INTERACTIVE ACADEMIC QUICK AUDITOR */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
              <Sparkles size={13} />
              <span>
                {isEn
                  ? "Interactive Quick Auditor (Zero Upload · Runs in Browser)"
                  : "Công cụ Kiểm tra Nhanh (Chạy ngay trên trình duyệt)"}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              {isEn
                ? "Audit AI Clichés, Overclaiming & Citations Instantly"
                : "Soi sáo ngữ AI, lỗi khẳng định quá đà & trích dẫn DOI"}
            </h2>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-semibold shrink-0">
            <button
              type="button"
              onClick={() => {
                setAuditorMode("style");
                setAuditInput("");
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                auditorMode === "style"
                  ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <Wand2 size={13} />
              <span>{t("Sáo ngữ AI & Hedging", "AI Cliche & Hedging", "AI 套话与措辞审计")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuditorMode("citations");
                setAuditInput("");
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                auditorMode === "citations"
                  ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <SearchCheck size={13} />
              <span>{t("Trích dẫn & DOI", "Citations & DOI", "引文与 DOI 核验")}</span>
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {auditorMode === "style"
                  ? t(
                      "Dán đoạn tiếng Anh học thuật cần kiểm tra",
                      "Paste English academic paragraph",
                      "粘贴需要审计的英文学术段落",
                    )
                  : t(
                      "Dán danh mục TLTK hoặc đoạn có trích dẫn",
                      "Paste references or in-text citations",
                      "粘贴参考文献列表或含引文段落",
                    )}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {t("Dán đoạn mẫu", "Load sample", "加载示例文本")}
                </button>
                {auditInput && (
                  <button
                    type="button"
                    onClick={() => setAuditInput("")}
                    className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                  >
                    {t("Xóa", "Clear", "清空")}
                  </button>
                )}
              </div>
            </div>
            <textarea
              rows={7}
              value={auditInput}
              onChange={(e) => setAuditInput(e.target.value)}
              placeholder={
                auditorMode === "style"
                  ? t(
                      "Dán đoạn văn bản tiếng Anh vào đây để quét các cụm sáo ngữ đặc trưng của LLM...",
                      "Paste your draft text here to detect common LLM cliches and overclaiming words...",
                      "在此粘贴英文草稿，自动检测常见 LLM 套话与过度断言词汇...",
                    )
                  : t(
                      "Dán danh mục tài liệu tham khảo hoặc đoạn chứa DOI vào đây...",
                      "Paste your APA references or paragraphs with DOIs here...",
                      "在此粘贴 APA 参考文献或包含 DOI 的段落...",
                    )
              }
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          {/* Live Audit Output */}
          <div className="lg:col-span-6 space-y-3">
            {auditorMode === "style" ? (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
                      {styleAudit.cleanlinessScore}/100
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">
                      {t("Độ sạch văn phong", "Tone Score", "学术文风评分")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 text-center">
                    <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
                      {styleAudit.clicheCount}
                    </div>
                    <div className="text-[10px] text-amber-700 dark:text-amber-300 uppercase font-semibold">
                      {t("Sáo ngữ AI", "AI Cliches", "AI 高频套话")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 text-center">
                    <div className="text-xl font-bold text-rose-600 dark:text-rose-400">
                      {styleAudit.overclaimCount}
                    </div>
                    <div className="text-[10px] text-rose-700 dark:text-rose-300 uppercase font-semibold">
                      {t("Khẳng định quá đà", "Overclaims", "过度断言")}
                    </div>
                  </div>
                </div>

                {styleAudit.wordCount === 0 ? (
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
                    {t(
                      'Dán văn bản hoặc bấm "Dán đoạn mẫu" để xem gợi ý thay thế chuẩn Q1.',
                      'Paste text or click "Load sample" to see instant Q1 replacement suggestions.',
                      '粘贴文本或点击“加载示例文本”，立即获取 Q1 期刊级学术替换建议。',
                    )}
                  </div>
                ) : styleAudit.hits.length === 0 ? (
                  <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>
                      {t(
                        "Văn phong sạch sẽ! Không phát hiện cụm sáo ngữ AI hay từ khẳng định quá đà phổ biến.",
                        "Clean academic tone! No common AI cliches or overclaiming phrases detected.",
                        "学术文风严谨自然！未检测到常见 AI 套话或过度断言表达。",
                      )}
                    </span>
                  </div>
                ) : (
                  <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                    {styleAudit.hits.map((hit) => (
                      <div
                        key={hit.phrase}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900 dark:text-white">
                              &ldquo;{hit.phrase}&rdquo;
                            </span>
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                hit.kind === "overclaim"
                                  ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                                  : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                              }`}
                            >
                              ×{hit.count}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {isEn ? "Avoid overused LLM phrasing in formal manuscripts." : hit.noteVi}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">
                            {t("Nên thay bằng", "Prefer", "建议替换为")}
                          </div>
                          <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                            {hit.suggestionEn}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 text-center">
                    <div className="text-xl font-bold text-emerald-600">
                      {citationAudit.dois.length}
                    </div>
                    <div className="text-[10px] text-emerald-700 uppercase font-semibold">
                      DOIs
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/20 border border-cyan-200/70 text-center">
                    <div className="text-xl font-bold text-cyan-600">
                      {citationAudit.inTextCitations.length}
                    </div>
                    <div className="text-[10px] text-cyan-700 uppercase font-semibold">
                      In-text
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 text-center">
                    <div className="text-xl font-bold text-amber-600">
                      {citationAudit.missingDoiLineCount + citationAudit.suspiciousLines.length}
                    </div>
                    <div className="text-[10px] text-amber-700 uppercase font-semibold">
                      {isEn ? "Alerts" : "Cảnh báo"}
                    </div>
                  </div>
                </div>

                {auditInput.trim() === "" ? (
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
                    {isEn
                      ? "Paste references or click \"Load sample\" to extract clickable DOI verification links."
                      : "Dán tài liệu tham khảo hoặc bấm \"Dán đoạn mẫu\" để tách link kiểm chứng DOI trực tiếp."}
                  </div>
                ) : (
                  <div className="max-h-56 overflow-y-auto space-y-2 pr-1 text-xs">
                    {citationAudit.suspiciousLines.map((line, i) => (
                      <div
                        key={`sus-${i}`}
                        className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200"
                      >
                        <strong>{isEn ? "Future/unusual year: " : "Năm bất thường: "}</strong>
                        {line}
                      </div>
                    ))}
                    {citationAudit.missingDoiLineCount > 0 && (
                      <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200">
                        {isEn
                          ? `${citationAudit.missingDoiLineCount} reference line(s) look missing a DOI — verify manually on Crossref/Scholar.`
                          : `Phát hiện ${citationAudit.missingDoiLineCount} dòng TLTK chưa có mã DOI — hãy kiểm chứng thủ công trên Crossref/Google Scholar.`}
                      </div>
                    )}
                    {citationAudit.dois.map((doi) => (
                      <a
                        key={doi}
                        href={`https://doi.org/${doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition"
                      >
                        <span className="font-mono text-slate-800 dark:text-slate-200 truncate">
                          {doi}
                        </span>
                        <span className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-semibold shrink-0">
                          {isEn ? "Verify" : "Mở DOI"}
                          <ExternalLink size={11} />
                        </span>
                      </a>
                    ))}
                    {citationAudit.inTextCitations.map((cit) => (
                      <a
                        key={cit}
                        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(
                          cit.replace(/[()]/g, "")
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition"
                      >
                        <span className="text-slate-700 dark:text-slate-300 truncate">
                          {cit}
                        </span>
                        <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold shrink-0">
                          Scholar
                          <ExternalLink size={11} />
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PLAYBOOKS READER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-36">
          <div className="px-1 pb-1">
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {t("Chuyên đề & Cẩm nang", "Research Playbooks", "专题与深度指南")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t(
                "Các hướng dẫn chuyên sâu, ngắn gọn và có trích dẫn gốc.",
                "Deep-dive scholarly guides on responsible AI workflows.",
                "聚焦负责任 AI 科研工作流的权威深度指南。",
              )}
            </p>
          </div>

          {AI_GUIDES.map((guide) => {
            const isActive = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedGuideId(guide.id)}
                className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-slate-900 border-cyan-500 shadow-sm ring-1 ring-cyan-500/30"
                    : "bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-cyan-400/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                    {isEn ? guide.tagEn : guide.tagVi}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                    <Clock size={11} />
                    {guide.readTimeMin} {t("phút", "min", "分钟")}
                  </span>
                </div>
                <div className="font-serif font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {isZh && AI_GUIDE_ZH[guide.id] ? AI_GUIDE_ZH[guide.id].title : isEn ? guide.titleEn : guide.titleVi}
                </div>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-cyan-50/70 via-white to-slate-50 dark:from-cyan-950/25 dark:via-slate-900 dark:to-slate-950 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
                {isEn ? activeGuide.tagEn : activeGuide.tagVi}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock size={13} />
                {activeGuide.readTimeMin} {t("phút đọc", "min read", "分钟阅读")}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {isZh && AI_GUIDE_ZH[activeGuide.id] ? AI_GUIDE_ZH[activeGuide.id].title : isEn ? activeGuide.titleEn : activeGuide.titleVi}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isZh && AI_GUIDE_ZH[activeGuide.id] ? AI_GUIDE_ZH[activeGuide.id].summary : isEn ? activeGuide.summaryEn : activeGuide.summaryVi}
            </p>

            <div className="mt-4 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/50 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                <span>{t("Điểm cốt lõi cần nhớ", "Key Takeaways", "核心要点")}</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
                {(isEn ? activeGuide.keyTakeawaysEn : activeGuide.keyTakeawaysVi).map(
                  (item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">•</span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            {activeGuide.sections.map((sec) => (
              <section key={sec.id} className="space-y-3">
                <h4 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {isEn ? sec.headingEn : sec.headingVi}
                </h4>
                {(isEn ? sec.bodyEn : sec.bodyVi).map((para, i) => (
                  <p
                    key={i}
                    className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {(sec.calloutVi || sec.calloutEn) && (
                  <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/50 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                    <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                    <span>{isEn ? sec.calloutEn : sec.calloutVi}</span>
                  </div>
                )}
              </section>
            ))}

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <h5 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                <BookOpen size={13} />
                <span>{isEn ? "References (APA 7th)" : "Tài liệu tham khảo (APA 7th)"}</span>
              </h5>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-serif">
                {activeGuide.references.map((ref, idx) => (
                  <li key={idx} className="pl-4 -indent-4 leading-relaxed">
                    {ref}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
              {activeGuide.relatedTerms.map((term) => (
                <Link
                  key={term.id}
                  href={`/tra-cuu-tu-dien?term=${term.id}&lang=${languageMode}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition"
                >
                  <span>{term.label}</span>
                  <ArrowRight size={12} />
                </Link>
              ))}
              {activeGuide.relatedLabHref && (
                <Link
                  href={activeGuide.relatedLabHref.href}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 transition"
                >
                  <span>
                    {isEn
                      ? activeGuide.relatedLabHref.labelEn
                      : activeGuide.relatedLabHref.labelVi}
                  </span>
                  <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
