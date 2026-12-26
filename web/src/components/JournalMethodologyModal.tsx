"use client";

import React from "react";
import { X, ShieldCheck, Database, Info, CheckSquare } from "lucide-react";
import type { JournalLang } from "@/lib/journal-i18n";

interface JournalMethodologyModalProps {
  languageMode?: JournalLang;
  onClose: () => void;
}

const DATA_SOURCES = [
  { name: "SCImago Journal & Country Rank (SJR)", scopeVi: "Phân vị Q1–Q4, chỉ số SJR", scopeEn: "Q1–Q4 quartiles & SJR indicator", cadence: "Annual / Snapshot" },
  { name: "Scopus Discontinued Titles", scopeVi: "Tạp chí bị Scopus ngừng lập chỉ mục", scopeEn: "Journals removed from Scopus", cadence: "Sep 2026" },
  { name: "Clarivate WoS Delisted / On Hold", scopeVi: "Tạp chí bị loại / tạm dừng trên WoS", scopeEn: "Delisted / on-hold WoS titles", cadence: "Periodic" },
  { name: "Retraction Watch Database", scopeVi: "Số lượng bài bị rút theo tạp chí", scopeEn: "Retracted article counts", cadence: "Periodic" },
  { name: "Retraction Watch Hijacked Checker", scopeVi: "Tên miền giả mạo vs website thật", scopeEn: "Hijacked vs authentic domains", cadence: "Periodic" },
  { name: "Beall's List (Archived)", scopeVi: "Danh sách NXB/tạp chí săn mồi tham khảo", scopeEn: "Archived predatory reference list", cadence: "Reference" },
  { name: "ABDC Journal Quality List (AU)", scopeVi: "Phân hạng A*, A, B, C khối Kinh tế – Quản trị", scopeEn: "A*, A, B, C business & econ tiers", cadence: "Snapshot" },
  { name: "HĐGSNN Việt Nam (QĐ 26)", scopeVi: "Khung điểm 27 Hội đồng ngành & NAFOSTED/ACI", scopeEn: "27 Vietnamese council scorebands", cadence: "2025–2026" },
  { name: "OpenAlex API", scopeVi: "229k+ hồ sơ tạp chí mở, OA/DOAJ, APC, xu hướng năm", scopeEn: "229k+ open journal records, OA/APC, trends", cadence: "Live (12h cache)" },
  { name: "Crossref REST API", scopeVi: "Ngày Received → Accepted từ bài báo công khai", scopeEn: "Received → Accepted dates (accepted works)", cadence: "Live (12h cache)" }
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

export default function JournalMethodologyModal({
  languageMode = "vi",
  onClose
}: JournalMethodologyModalProps) {
  const isEn = languageMode === "en";
  const checklist = isEn ? CHECKLIST_EN : CHECKLIST_VI;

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
                {isEn ? "Methodology & Data Provenance" : "Phương pháp thẩm định & Nguồn dữ liệu"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Transparent sources, update cadence, and metric caveats"
                  : "Minh bạch hóa 10 nguồn dữ liệu, tần suất cập nhật và giới hạn chỉ số"}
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
              <span>{isEn ? "Data Sources (10)" : "10 Nguồn dữ liệu tích hợp"}</span>
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                    <th className="text-left px-3 py-2">{isEn ? "Source" : "Nguồn"}</th>
                    <th className="text-left px-3 py-2">{isEn ? "Coverage" : "Phạm vi"}</th>
                    <th className="text-right px-3 py-2 whitespace-nowrap">{isEn ? "Update" : "Cập nhật"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {DATA_SOURCES.map((src) => (
                    <tr key={src.name}>
                      <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">{src.name}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">
                        {isEn ? src.scopeEn : src.scopeVi}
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
              <span>{isEn ? "Important Metric Caveats" : "Lưu ý quan trọng về chỉ số"}</span>
            </h4>
            <ul className="list-disc pl-5 space-y-1 leading-relaxed">
              <li>
                {isEn
                  ? "OpenAlex 2-year mean citedness is an open proxy and differs from Clarivate's licensed Journal Impact Factor (JIF)."
                  : "Chỉ số trích dẫn trung bình 2 năm từ OpenAlex chỉ là chỉ số mở tham khảo, KHÔNG phải Journal Impact Factor (JIF) độc quyền của Clarivate."}
              </li>
              <li>
                {isEn
                  ? "Crossref submission-to-acceptance durations reflect accepted articles with publisher-supplied dates only (not desk rejections or first-decision time)."
                  : "Thời gian phản biện (Received → Accepted) từ Crossref chỉ tính trên các bài đã được chấp nhận có công khai ngày, không bao gồm bài bị từ chối hoặc thời gian phản hồi vòng 1."}
              </li>
              <li>
                {isEn
                  ? "Journals found only via the OpenAlex fallback are explicitly labeled UNVERIFIED and are never given a safe verdict."
                  : "Các tạp chí chỉ tìm thấy qua OpenAlex được gắn nhãn rõ ràng là CHƯA KIỂM ĐỊNH để tránh hiểu nhầm rằng tạp chí đã an toàn."}
              </li>
            </ul>
          </section>

          {/* Think Check Submit */}
          <section className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckSquare size={14} />
              <span>{isEn ? "Think. Check. Submit. Checklist" : "Danh mục kiểm tra nhanh (Think. Check. Submit.)"}</span>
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
