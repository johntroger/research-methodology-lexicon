"use client";

import React from "react";
import { Award, Printer, ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  buildLmsCertificateCode,
  type LmsClass,
  type LmsLearnerProfile,
  type WeightedCourseGrade,
} from "@/lib/lms";

interface LmsCertificateModalProps {
  lmsClass: LmsClass;
  learner: LmsLearnerProfile;
  grade: WeightedCourseGrade;
  onClose: () => void;
  onEditProfile?: () => void;
}

export default function LmsCertificateModal({
  lmsClass,
  learner,
  grade,
  onClose,
  onEditProfile,
}: LmsCertificateModalProps) {
  const { lang, tx } = useLanguage();
  const certCode = buildLmsCertificateCode(
    lmsClass.joinCode,
    learner.studentCode,
    learner.id,
  );

  const localeTag =
    lang === "zh" ? "zh-CN" : lang === "en" ? "en-US" : "vi-VN";
  const issueDate = new Date().toLocaleDateString(localeTag, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:bg-white print:p-0">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 print:shadow-none print:rounded-none print:border-0">
        {/* Toolbar (hidden when printing) */}
        <div className="px-5 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 text-xs font-extrabold">
            <Award className="w-4 h-4 text-amber-400" />
            <span>
              {tx({
                vi: "Chứng nhận Hoàn thành Khóa học (VNEconomics LMS v2.2)",
                en: "Academic Course Completion Certificate (VNEconomics LMS v2.2)",
                zh: "学术课程结业证书 (VNEconomics LMS v2.2)",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onEditProfile && (
              <button
                type="button"
                onClick={onEditProfile}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition"
              >
                {tx({
                  vi: "Sửa tên trên chứng chỉ",
                  en: "Edit Learner Name",
                  zh: "修改姓名信息",
                })}
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: "In / Lưu PDF",
                  en: "Print / Save PDF",
                  zh: "打印 / 导出 PDF",
                })}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label={tx({ vi: "Đóng", en: "Close", zh: "关闭" })}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Academic Certificate Canvas */}
        <div className="p-6 sm:p-10 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 text-slate-900">
          <div className="border-4 border-double border-emerald-900/80 rounded-2xl p-6 sm:p-10 bg-white relative space-y-6 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>VNEconomics &amp; Research Vocabulary Academy</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-slate-900 uppercase">
                {tx({
                  vi: "Chứng nhận Hoàn thành Khóa học",
                  en: "Certificate of Course Completion",
                  zh: "学术课程结业证书",
                })}
              </h2>
              <p className="text-xs text-slate-500 font-semibold">
                {tx({
                  vi: "Trân trọng chứng nhận học viên / nhà nghiên cứu dưới đây đã hoàn thành đạt chuẩn chương trình:",
                  en: "This is to certify that the learner below has successfully met the academic requirements of:",
                  zh: "兹证明以下学员/研究者已顺利达到本课程全部学术考核要求：",
                })}
              </p>
            </div>

            <div className="py-3.5 border-y border-slate-200 space-y-1">
              <div className="text-2xl sm:text-3xl font-serif font-extrabold text-emerald-800">
                {learner.fullName}
              </div>
              <div className="text-xs font-semibold text-slate-500">
                {learner.studentCode
                  ? `${tx({ vi: "Mã học viên:", en: "ID:", zh: "编号：" })} ${learner.studentCode}`
                  : ""}
                {learner.institution ? ` • ${learner.institution}` : ""}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-lg sm:text-xl font-serif font-extrabold text-slate-900">
                {lmsClass.title}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-slate-600">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {tx({ vi: "Tiến độ:", en: "Completion:", zh: "完成度：" })}{" "}
                  {grade.completionPercent}%
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200">
                  {tx({
                    vi: "Điểm tổng kết:",
                    en: "Weighted Grade:",
                    zh: "综合成绩：",
                  })}{" "}
                  {grade.weightedScore10}/10 ({grade.letterGrade})
                </span>
                {lmsClass.semester && (
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                    {lmsClass.semester}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-5 flex flex-wrap items-end justify-between gap-4 text-left border-t border-slate-100">
              <div className="space-y-1 text-xs">
                <div className="text-slate-400 font-semibold">
                  {tx({
                    vi: "Hội đồng Học thuật Phụ trách",
                    en: "Academic Editorial Board",
                    zh: "主讲与学术编委会",
                  })}
                </div>
                <div className="text-sm font-serif font-extrabold text-slate-900">
                  {lmsClass.syllabus?.instructorName ||
                    tx({
                      vi: "Ban biên tập VNEconomics",
                      en: "VNEconomics Editorial Board",
                      zh: "VNEconomics 学术编委会",
                    })}
                </div>
                <div className="text-[11px] text-slate-500">
                  {tx({ vi: "Ngày cấp:", en: "Issued:", zh: "签发日期：" })}{" "}
                  {issueDate}
                </div>
              </div>

              <div className="text-right space-y-1">
                <div className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                  {tx({
                    vi: "Mã tham chiếu khóa học",
                    en: "Course Reference ID",
                    zh: "证书参考编号",
                  })}
                </div>
                <div className="font-mono font-extrabold text-emerald-700 text-xs sm:text-sm">
                  {certCode}
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  vnresearch-dictionary.vercel.app/hoc-vien/khoa-hoc/{lmsClass.joinCode}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
