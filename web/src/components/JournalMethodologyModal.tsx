"use client";

import React from "react";
import { X, ShieldCheck, Database, Info, CheckSquare } from "lucide-react";
import type { JournalLang } from "@/lib/journal-i18n";
import { tx } from "@/lib/i18n";

interface JournalMethodologyModalProps {
  languageMode?: JournalLang;
  onClose: () => void;
}

const DATA_SOURCES = [
  {
    name: "SCImago Journal & Country Rank (SJR)",
    scopeVi: "Phân vị Q1–Q4, chỉ số SJR",
    scopeEn: "Q1–Q4 quartiles & SJR indicator",
    scopeZh: "Scopus Q1–Q4 分区与 SJR 指标",
    cadence: "Annual / Snapshot"
  },
  {
    name: "Scopus Discontinued Titles",
    scopeVi: "Tạp chí bị Scopus ngừng lập chỉ mục",
    scopeEn: "Journals removed from Scopus",
    scopeZh: "被 Scopus 停止收录的期刊名单",
    cadence: "Sep 2026"
  },
  {
    name: "Clarivate WoS Delisted / On Hold",
    scopeVi: "Tạp chí bị loại / tạm dừng trên WoS",
    scopeEn: "Delisted / on-hold WoS titles",
    scopeZh: "WoS 剔除或暂停收录（On Hold）期刊",
    cadence: "Periodic"
  },
  {
    name: "Retraction Watch Database",
    scopeVi: "Số lượng bài bị rút theo tạp chí",
    scopeEn: "Retracted article counts",
    scopeZh: "按期刊统计的撤稿论文数量",
    cadence: "Periodic"
  },
  {
    name: "Retraction Watch Hijacked Checker",
    scopeVi: "Tên miền giả mạo vs website thật",
    scopeEn: "Hijacked vs authentic domains",
    scopeZh: "劫持假冒域名与官方正版网站对照",
    cadence: "Periodic"
  },
  {
    name: "Beall's List (Archived)",
    scopeVi: "Danh sách NXB/tạp chí săn mồi tham khảo",
    scopeEn: "Archived predatory reference list",
    scopeZh: "掠夺性出版商与期刊归档参考名单",
    cadence: "Reference"
  },
  {
    name: "ABDC Journal Quality List (AU)",
    scopeVi: "Phân hạng A*, A, B, C khối Kinh tế – Quản trị",
    scopeEn: "A*, A, B, C business & econ tiers",
    scopeZh: "经管类期刊 A*、A、B、C 分级列表",
    cadence: "Snapshot"
  },
  {
    name: "HDGSNN Vietnam (Decision 26)",
    nameVi: "HĐGSNN Việt Nam (QĐ 26)",
    nameZh: "越南 HDGSNN（第 26 号决定）",
    scopeVi: "Khung điểm 27 Hội đồng ngành & NAFOSTED/ACI",
    scopeEn: "27 Vietnamese council scorebands",
    scopeZh: "27 个学科委员会评分标准与 NAFOSTED/ACI",
    cadence: "2025–2026"
  },
  {
    name: "OpenAlex API",
    scopeVi: "229k+ hồ sơ tạp chí mở, OA/DOAJ, APC, xu hướng năm",
    scopeEn: "229k+ open journal records, OA/APC, trends",
    scopeZh: "22.9 万+ 开放期刊档案、OA/DOAJ、APC 与年度趋势",
    cadence: "Live (12h cache)"
  },
  {
    name: "Crossref REST API",
    scopeVi: "Ngày Received → Accepted từ bài báo công khai",
    scopeEn: "Received → Accepted dates (accepted works)",
    scopeZh: "公开录用论文的投稿至录用周期统计",
    cadence: "Live (12h cache)"
  }
];

const CHECKLIST_VI = [
  "Xác thực mã ISSN / eISSN trùng khớp trên website tạp chí và ISSN Portal.",
  "Kiểm tra URL website không nằm trong danh sách Hijacked / cướp tên miền.",
  "Đối chiếu tình trạng lập chỉ mục trực tiếp trên Scopus Sources hoặc WoS Master Journal List.",
  "Xem xét biểu đồ sản lượng năm và phân bổ quốc gia để phát hiện tăng đột biến bất thường.",
  "Đọc kỹ chính sách phản biện, phí APC và quy định công nhận của cơ sở đào tạo / HĐGSNN."
];

const CHECKLIST_EN = [
  "Verify print/electronic ISSN matches both the journal website and ISSN Portal.",
  "Confirm the submission URL is not listed as a hijacked or cloned domain.",
  "Cross-check active indexing directly on Scopus Sources or Clarivate WoS MJL.",
  "Inspect yearly volume and country concentration charts for sudden anomalies.",
  "Review peer-review policy, APC terms, and institutional / council recognition rules."
];

const CHECKLIST_ZH = [
  "核对期刊官网与 ISSN Portal 上的印刷版/电子版 ISSN 是否完全一致。",
  "确认投稿网址未列入劫持期刊（Hijacked）或假冒域名预警名单。",
  "直接在 Scopus Sources 或 Clarivate WoS Master Journal List 核实当前收录状态。",
  "查看年度发文量与作者国家分布图表，排查异常激增或过度集中现象。",
  "仔细阅读同行评审政策、APC 费用条款以及所在机构或 HDGSNN 的认定规则。"
];

export default function JournalMethodologyModal({
  languageMode = "vi",
  onClose
}: JournalMethodologyModalProps) {
  const checklist = tx(languageMode, {
    vi: CHECKLIST_VI,
    en: CHECKLIST_EN,
    zh: CHECKLIST_ZH
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {tx(languageMode, {
                  vi: "Phương pháp thẩm định & Nguồn dữ liệu",
                  en: "Methodology & Data Provenance",
                  zh: "核验方法与数据来源"
                })}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx(languageMode, {
                  vi: "Minh bạch hóa 10 nguồn dữ liệu, tần suất cập nhật và giới hạn chỉ số",
                  en: "Transparent sources, update cadence, and metric caveats",
                  zh: "公开 10 大权威数据源、更新周期及指标使用说明"
                })}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Sources Table */}
          <section className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
              <Database size={14} />
              <span>{tx(languageMode, { vi: "10 Nguồn dữ liệu tích hợp", en: "Data Sources (10)", zh: "整合的 10 个数据源" })}</span>
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                    <th className="text-left px-3 py-2">{tx(languageMode, { vi: "Nguồn", en: "Source", zh: "数据来源" })}</th>
                    <th className="text-left px-3 py-2">{tx(languageMode, { vi: "Phạm vi", en: "Coverage", zh: "覆盖范围" })}</th>
                    <th className="text-right px-3 py-2 whitespace-nowrap">{tx(languageMode, { vi: "Cập nhật", en: "Update", zh: "更新频率" })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {DATA_SOURCES.map((src) => (
                    <tr key={src.name}>
                      <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">
                        {tx(languageMode, {
                          vi: src.nameVi || src.name,
                          en: src.name,
                          zh: src.nameZh || src.name
                        })}
                      </td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">
                        {tx(languageMode, {
                          vi: src.scopeVi,
                          en: src.scopeEn,
                          zh: src.scopeZh
                        })}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {src.cadence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Caveats */}
          <section className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 space-y-2 text-xs text-amber-950 dark:text-amber-200">
            <h4 className="font-bold flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              <Info size={14} />
              <span>{tx(languageMode, { vi: "Lưu ý quan trọng về chỉ số", en: "Important Metric Caveats", zh: "指标使用重要说明" })}</span>
            </h4>
            <ul className="list-disc pl-5 space-y-1 leading-relaxed">
              <li>
                {tx(languageMode, {
                  vi: "Chỉ số trích dẫn trung bình 2 năm từ OpenAlex chỉ là chỉ số mở tham khảo, KHÔNG phải Journal Impact Factor (JIF) độc quyền của Clarivate.",
                  en: "OpenAlex 2-year mean citedness is an open proxy and differs from Clarivate's licensed Journal Impact Factor (JIF).",
                  zh: "OpenAlex 的 2 年篇均被引次数为开放参考指标，并非 Clarivate 授权发布的 Journal Impact Factor (JIF)。"
                })}
              </li>
              <li>
                {tx(languageMode, {
                  vi: "Thời gian phản biện (Received → Accepted) từ Crossref chỉ tính trên các bài đã được chấp nhận có công khai ngày, không bao gồm bài bị từ chối hoặc thời gian phản hồi vòng 1.",
                  en: "Crossref submission-to-acceptance durations reflect accepted articles with publisher-supplied dates only (not desk rejections or first-decision time).",
                  zh: "Crossref 统计的投稿至录用周期仅基于出版商公开日期的已录用论文，不包含拒稿案例或初审回复耗时。"
                })}
              </li>
              <li>
                {tx(languageMode, {
                  vi: "Các tạp chí chỉ tìm thấy qua OpenAlex được gắn nhãn rõ ràng là CHƯA KIỂM ĐỊNH để tránh hiểu nhầm rằng tạp chí đã an toàn.",
                  en: "Journals found only via the OpenAlex fallback are explicitly labeled UNVERIFIED and are never given a safe verdict.",
                  zh: "仅通过 OpenAlex 开放库检索到的期刊将明确标注为“未经核验”，不会给出安全结论。"
                })}
              </li>
            </ul>
          </section>

          {/* Think Check Submit */}
          <section className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckSquare size={14} />
              <span>
                {tx(languageMode, {
                  vi: "Danh mục kiểm tra nhanh (Think. Check. Submit.)",
                  en: "Think. Check. Submit. Checklist",
                  zh: "投稿前自查清单（Think. Check. Submit.）"
                })}
              </span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5 w-4 h-4 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
