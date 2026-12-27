"use client";

import React, { useState } from "react";
import {
  X,
  GitCompare,
  Trash2,
  Share2,
  Check,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Save
} from "lucide-react";
import { JournalItemResult } from "@/lib/journal-search";
import {
  CRITERIA_PRESETS,
  CriteriaPreset,
  evaluateJournalCriteria,
  getJournalKey,
  JournalCriteria,
  normalizeIssnForLink
} from "@/lib/journal-storage";

import type { JournalLang } from "@/lib/journal-i18n";

interface JournalCompareModalProps {
  items: JournalItemResult[];
  criteria: JournalCriteria;
  onChangeCriteria: (next: JournalCriteria) => void;
  onRemoveItem: (key: string) => void;
  onClearAll: () => void;
  onClose: () => void;
  languageMode?: JournalLang;
}

export default function JournalCompareModal({
  items,
  criteria,
  onChangeCriteria,
  onRemoveItem,
  onClearAll,
  onClose,
  languageMode = "vi"
}: JournalCompareModalProps) {
  const isEn = languageMode === "en";
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleSelectPreset = (presetId: Exclude<CriteriaPreset, "custom">) => {
    const found = CRITERIA_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    onChangeCriteria({ preset: presetId, ...found.criteria });
  };

  const handleCopyCompareLink = () => {
    if (typeof window === "undefined") return;
    const issns = items
      .map((it) => normalizeIssnForLink(it.issn) || it.issn || "")
      .filter((s) => s && s !== "N/A");
    const url = new URL(window.location.origin + "/tap-chi");
    if (issns.length > 0) {
      url.searchParams.set("compare", issns.join(","));
    }
    navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleNotifySaved = () => {
    onChangeCriteria({ ...criteria });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const statusBadge = (item: JournalItemResult) => {
    if (item.status === "discontinued" || item.status === "wos_delisted" || item.status === "hijacked") {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-900">
          <AlertTriangle size={12} />
          {item.status === "discontinued"
            ? "Bị loại Scopus"
            : item.status === "wos_delisted"
            ? "Bị loại WoS"
            : "Giả mạo (Hijacked)"}
        </span>
      );
    }
    if (item.status === "predatory" || (item.retraction && item.retraction.count >= 5)) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
          <AlertTriangle size={12} />
          Cảnh báo
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
        <CheckCircle2 size={12} />
        An toàn
      </span>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <GitCompare size={18} />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {isEn
                  ? `Compare Journals (${items.length}/4) & Criteria Check`
                  : `So sánh Tạp chí (${items.length}/4) & Kiểm tra tiêu chí`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Side-by-side comparison of international metrics, HĐGSNN points, and integrity status"
                  : "Đối chiếu song song chỉ số quốc tế, điểm HĐGSNN và rủi ro liêm chính"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <>
                <button
                  onClick={handleCopyCompareLink}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedLink ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
                  <span>{copiedLink ? "Đã chép link!" : "Chia sẻ so sánh"}</span>
                </button>
                <button
                  onClick={onClearAll}
                  className="px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-1 transition cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Xóa hết</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer"
              aria-label="Đóng bảng so sánh"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Bộ tiêu chí (Check your criteria) */}
          <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-900/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                Kiểm tra nhanh theo tiêu chí Việt Nam (Check your criteria)
              </div>
              <button
                onClick={handleNotifySaved}
                className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                {savedToast ? <Check size={12} /> : <Save size={12} />}
                <span>{savedToast ? "Đã ghi nhớ trên máy!" : "Ghi nhớ tiêu chí"}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {CRITERIA_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p.id)}
                  title={p.descVi}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    criteria.preset === p.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                  }`}
                >
                  {p.labelVi}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Scopus tối thiểu</span>
                <select
                  value={criteria.minQuartile}
                  onChange={(e) =>
                    onChangeCriteria({
                      ...criteria,
                      preset: "custom",
                      minQuartile: e.target.value as JournalCriteria["minQuartile"]
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="">Bất kỳ</option>
                  <option value="Q1">Q1</option>
                  <option value="Q2">Q2 trở lên</option>
                  <option value="Q3">Q3 trở lên</option>
                  <option value="Q4">Q4 trở lên</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400 font-medium">ABDC tối thiểu</span>
                <select
                  value={criteria.minAbdc}
                  onChange={(e) =>
                    onChangeCriteria({
                      ...criteria,
                      preset: "custom",
                      minAbdc: e.target.value as JournalCriteria["minAbdc"]
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="">Bất kỳ</option>
                  <option value="A*">A*</option>
                  <option value="A">A trở lên</option>
                  <option value="B">B trở lên</option>
                  <option value="C">C trở lên</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400 font-medium">HĐGSNN tối thiểu</span>
                <select
                  value={criteria.minHdgsPoints ?? ""}
                  onChange={(e) =>
                    onChangeCriteria({
                      ...criteria,
                      preset: "custom",
                      minHdgsPoints: e.target.value ? parseFloat(e.target.value) : null
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  <option value="">Bất kỳ</option>
                  <option value="0.5">≥ 0,50 điểm</option>
                  <option value="0.75">≥ 0,75 điểm</option>
                  <option value="1">≥ 1,00 điểm</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Retraction tối đa</span>
                <input
                  type="number"
                  min={0}
                  placeholder="Không giới hạn"
                  value={criteria.maxRetractions ?? ""}
                  onChange={(e) =>
                    onChangeCriteria({
                      ...criteria,
                      preset: "custom",
                      maxRetractions: e.target.value === "" ? null : Math.max(0, parseInt(e.target.value, 10) || 0)
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="flex items-end pb-1.5 gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={criteria.requireSafe}
                  onChange={(e) =>
                    onChangeCriteria({
                      ...criteria,
                      preset: "custom",
                      requireSafe: e.target.checked
                    })
                  }
                  className="w-4 h-4 accent-indigo-600 rounded"
                />
                <span className="text-slate-700 dark:text-slate-300 font-medium">Bắt buộc An toàn</span>
              </label>
            </div>
          </div>

          {/* Comparison Table */}
          {items.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
              Chưa có tạp chí nào trong danh sách so sánh. Hãy bấm nút <strong>So sánh</strong> trên từng thẻ tạp chí.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs sm:text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                    <th className="text-left p-3.5 w-44 font-bold text-slate-600 dark:text-slate-400 align-top">
                      Tiêu chí đối chiếu
                    </th>
                    {items.map((item) => {
                      const key = getJournalKey(item);
                      return (
                        <th key={key} className="text-left p-3.5 align-top border-l border-slate-200 dark:border-slate-800 min-w-[180px]">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-slate-900 dark:text-white leading-snug">
                              {item.title}
                            </span>
                            <button
                              onClick={() => onRemoveItem(key)}
                              className="p-1 text-slate-400 hover:text-red-500 rounded shrink-0 cursor-pointer"
                              title="Bỏ tạp chí này"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <div className="font-mono text-[11px] text-slate-500 mt-1">
                            ISSN: {item.issn || "N/A"}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {/* Đánh giá tiêu chí cá nhân */}
                  <tr className="bg-indigo-50/40 dark:bg-indigo-950/15">
                    <td className="p-3 font-semibold text-indigo-800 dark:text-indigo-300">
                      Kết quả bộ tiêu chí
                    </td>
                    {items.map((item) => {
                      const ev = evaluateJournalCriteria(item, criteria);
                      return (
                        <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800">
                          {!ev.active ? (
                            <span className="text-slate-400 text-xs">Chưa bật tiêu chí</span>
                          ) : ev.pass ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                              <CheckCircle2 size={14} />
                              Đạt tất cả
                            </span>
                          ) : (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold text-xs">
                                <XCircle size={14} />
                                Chưa đạt
                              </span>
                              <ul className="text-[11px] text-rose-600 dark:text-rose-300 list-disc pl-4 space-y-0.5">
                                {ev.failures.map((f, i) => (
                                  <li key={i}>{f}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Trạng thái Liêm chính</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800">
                        {statusBadge(item)}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Scopus Quartile</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 font-bold">
                        {item.scopus?.quartile ? (
                          <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                            {item.scopus.quartile}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-normal">—</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Chỉ số SJR</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 font-mono">
                        {item.scopus?.sjr !== undefined ? item.scopus.sjr : "—"}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Xếp hạng ABDC</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 font-bold">
                        {item.abdc?.rating ? (
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                            {item.abdc.rating}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-normal">—</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Điểm HĐGSNN (Max)</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800">
                        {item.hdgsnn?.maxPoints && item.hdgsnn.maxPoints !== "N/A" ? (
                          <div className="space-y-1">
                            <span className="font-bold text-indigo-700 dark:text-indigo-300">
                              {item.hdgsnn.maxPoints} điểm
                            </span>
                            <div className="text-[11px] text-slate-500">
                              {item.hdgsnn.councils.map((c) => `${c.council} (${c.points})`).join("; ")}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">NAFOSTED / ACI</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 text-xs space-x-1.5">
                        {item.nafosted && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                            NAFOSTED
                          </span>
                        )}
                        {item.aci && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">
                            ACI
                          </span>
                        )}
                        {!item.nafosted && !item.aci && <span className="text-slate-400">—</span>}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Retraction Watch</td>
                    {items.map((item) => {
                      const cnt = item.retraction?.count ?? 0;
                      return (
                        <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 font-mono">
                          <span className={cnt > 0 ? "text-rose-600 dark:text-rose-400 font-bold" : "text-emerald-600 dark:text-emerald-400"}>
                            {cnt} bài bị rút
                          </span>
                        </td>
                      );
                    })}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">NXB / Quốc gia</td>
                    {items.map((item) => (
                      <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                        <div>{item.publisher || "—"}</div>
                        {item.country && <div className="text-slate-400 mt-0.5">{item.country}</div>}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">Kiểm chứng ngoài</td>
                    {items.map((item) => {
                      const issn = normalizeIssnForLink(item.issn);
                      const raw = issn.replace("-", "");
                      return (
                        <td key={getJournalKey(item)} className="p-3 border-l border-slate-200 dark:border-slate-800">
                          {issn ? (
                            <div className="flex flex-wrap gap-1.5 text-[11px]">
                              <a
                                href={`https://www.scimagojr.com/journalsearch.php?q=${raw}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-0.5 text-blue-600 hover:underline"
                              >
                                SCImago <ExternalLink size={10} />
                              </a>
                              <a
                                href={`https://mjl.clarivate.com/search-results?issn=${issn}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-0.5 text-blue-600 hover:underline"
                              >
                                WoS <ExternalLink size={10} />
                              </a>
                            </div>
                          ) : (
                            <span className="text-slate-400 text-xs">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
