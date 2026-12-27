"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Copy,
  Check,
  ExternalLink,
  FileText,
  Scale,
  Ban,
  Quote,
  Search,
  ShieldCheck,
  AlertTriangle,
  ArrowDown,
} from "lucide-react";
import {
  PUBLISHER_POLICIES,
  THESIS_VN_TEMPLATE,
  DISCLOSURE_TOOLS,
  DISCLOSURE_PURPOSES,
  COMPLIANCE_ACTIVITIES,
  evaluateCompliance,
} from "@/lib/ai-research-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import { PUBLISHER_POLICY_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";

interface DisclosureBuilderViewProps {
  languageMode: SupportedLanguage;
  handoffToolIds?: string[] | null;
  onClearHandoff?: () => void;
  onToast: (msg: string) => void;
}

export default function DisclosureBuilderView({
  languageMode,
  handoffToolIds,
  onClearHandoff,
  onToast,
}: DisclosureBuilderViewProps) {
  const isZh = languageMode === "zh";
  const isEn = languageMode !== "vi";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  void isZh; void t; void PUBLISHER_POLICY_ZH;

  // Compliance Checker state
  const [checkedActivities, setCheckedActivities] = useState<string[]>([
    "grammar-polish",
  ]);
  const complianceResult = useMemo(
    () => evaluateCompliance(checkedActivities),
    [checkedActivities]
  );

  // Generator state
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>("elsevier");
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>(["chatgpt"]);
  const [customTool, setCustomTool] = useState<string>("");
  const [selectedPurposeIds, setSelectedPurposeIds] = useState<string[]>([
    "language-editing",
  ]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Apply handoff tools from Tool Stack Recommender
  useEffect(() => {
    if (handoffToolIds && handoffToolIds.length > 0) {
      setSelectedToolIds(handoffToolIds);
      onClearHandoff?.();
    }
  }, [handoffToolIds, onClearHandoff]);

  // APA 7th citation helper state
  const [apaCompany, setApaCompany] = useState("OpenAI");
  const [apaYear, setApaYear] = useState("2025");
  const [apaModel, setApaModel] = useState("ChatGPT");
  const [apaVersion, setApaVersion] = useState("Mar 2025 version");
  const [apaUrl, setApaUrl] = useState("https://chat.openai.com/chat");

  // Policy filter state
  const [policySearch, setPolicySearch] = useState("");

  const toggleActivity = (id: string) => {
    setCheckedActivities((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const applyComplianceToGenerator = () => {
    if (complianceResult.mappedPurposeIds.length > 0) {
      setSelectedPurposeIds(complianceResult.mappedPurposeIds);
    }
    const el = document.getElementById("disclosure-generator-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    onToast(
      isEn
        ? "Applied valid purposes into Disclosure Generator"
        : "Đã nạp các mục đích hợp lệ xuống Trình tạo Khai báo"
    );
  };

  const toggleTool = (id: string) => {
    setSelectedToolIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const togglePurpose = (id: string) => {
    setSelectedPurposeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toolsText = useMemo(() => {
    const names = selectedToolIds
      .map((id) => {
        const t = DISCLOSURE_TOOLS.find((item) => item.id === id);
        if (!t) return null;
        return t.defaultModel
          ? `${t.labelEn} (${t.defaultModel})`
          : t.labelEn;
      })
      .filter(Boolean) as string[];
    if (customTool.trim()) names.push(customTool.trim());
    if (names.length === 0) return isEn ? "[AI tool name]" : "[tên công cụ AI]";
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  }, [selectedToolIds, customTool, isEn]);

  const purposesEnText = useMemo(() => {
    const items = selectedPurposeIds
      .map((id) => DISCLOSURE_PURPOSES.find((p) => p.id === id)?.labelEn)
      .filter(Boolean) as string[];
    if (items.length === 0) return "[specified purpose]";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
  }, [selectedPurposeIds]);

  const purposesViText = useMemo(() => {
    const items = selectedPurposeIds
      .map((id) => DISCLOSURE_PURPOSES.find((p) => p.id === id)?.labelVi)
      .filter(Boolean) as string[];
    if (items.length === 0) return "[mục đích cụ thể]";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")}, và ${items[items.length - 1]}`;
  }, [selectedPurposeIds]);

  const activeTemplate = useMemo(() => {
    if (selectedPolicyId === THESIS_VN_TEMPLATE.id) {
      return {
        name: THESIS_VN_TEMPLATE.name,
        en: THESIS_VN_TEMPLATE.templateEn,
        vi: THESIS_VN_TEMPLATE.templateVi,
        placement: isEn
          ? "Place in Declaration / Methodology section of your thesis."
          : "Đặt tại Lời cam đoan hoặc mục Phương pháp nghiên cứu của luận văn/luận án.",
      };
    }
    const found =
      PUBLISHER_POLICIES.find((p) => p.id === selectedPolicyId) ??
      PUBLISHER_POLICIES[0];
    return {
      name: found.name,
      en: found.templateEn,
      vi: found.templateVi,
      placement: isEn ? found.disclosurePlacementEn : found.disclosurePlacementVi,
    };
  }, [selectedPolicyId, isEn]);

  const generatedEn = activeTemplate.en
    .replace("{TOOLS}", toolsText)
    .replace("{PURPOSES}", purposesEnText);

  const generatedVi = activeTemplate.vi
    .replace("{TOOLS}", toolsText.replace(" and ", " và "))
    .replace("{PURPOSES}", purposesViText);

  const apaInText = `(${apaCompany || "Company"}, ${apaYear || "n.d."})`;
  const apaReference = `${apaCompany || "Company"}. (${apaYear || "n.d."}). ${apaModel || "Model"}${
    apaVersion.trim() ? ` (${apaVersion.trim()})` : ""
  } [Large language model]. ${apaUrl || "https://"}`;

  const filteredPolicies = useMemo(() => {
    const q = policySearch.trim().toLowerCase();
    if (!q) return PUBLISHER_POLICIES;
    return PUBLISHER_POLICIES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.disclosurePlacementVi.toLowerCase().includes(q) ||
        p.disclosurePlacementEn.toLowerCase().includes(q)
    );
  }, [policySearch]);

  const handleCopy = async (key: string, text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(msg);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      onToast(isEn ? "Unable to copy automatically" : "Không thể sao chép tự động");
    }
  };

  const statusStyles =
    complianceResult.status === "high-risk"
      ? "bg-rose-50/90 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
      : complianceResult.status === "caution"
        ? "bg-amber-50/90 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
        : "bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100";

  return (
    <div className="space-y-8">
      {/* INTERACTIVE COMPLIANCE CHECKER */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/25">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
            <ShieldCheck size={13} />
            <span>
              {isEn
                ? "Interactive Compliance Diagnosis"
                : "Chẩn đoán Tuân thủ Chính sách NXB"}
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            {isEn
              ? "Check if your AI usage complies with Q1 publisher rules"
              : "Tích chọn các việc bạn đã/định dùng AI để kiểm tra mức rủi ro"}
          </h2>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMPLIANCE_ACTIVITIES.map((act) => {
              const checked = checkedActivities.includes(act.id);
              const badgeCls =
                act.severity === "high-risk"
                  ? "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50"
                  : act.severity === "caution"
                    ? "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50"
                    : "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50";
              return (
                <label
                  key={act.id}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                    checked
                      ? "bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-400 dark:border-cyan-700"
                      : "bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleActivity(act.id)}
                    className="mt-0.5 accent-cyan-600"
                  />
                  <div className="space-y-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-100 block leading-snug">
                      {isEn ? act.labelEn : act.labelVi}
                    </span>
                    <span
                      className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded ${badgeCls}`}
                    >
                      {act.severity === "high-risk"
                        ? isEn
                          ? "High Risk"
                          : "Rủi ro vi phạm"
                        : act.severity === "caution"
                          ? isEn
                            ? "Disclose"
                            : "Cần khai báo"
                          : isEn
                            ? "Safe"
                            : "An toàn"}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className={`p-5 rounded-xl border space-y-3 ${statusStyles}`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {complianceResult.status === "high-risk" ? (
                  <Ban size={18} className="text-rose-600 shrink-0" />
                ) : complianceResult.status === "caution" ? (
                  <AlertTriangle size={18} className="text-amber-600 shrink-0" />
                ) : (
                  <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
                )}
                <span>
                  {complianceResult.status === "high-risk"
                    ? isEn
                      ? "Risk of Policy Violation"
                      : "Cảnh báo: Nguy cơ vi phạm"
                    : complianceResult.status === "caution"
                      ? isEn
                        ? "Mandatory Disclosure Required"
                        : "Cần khai báo minh bạch"
                      : isEn
                        ? "Compliant & Low Risk"
                        : "An toàn & Đạt chuẩn"}
                </span>
              </div>
              <p className="text-xs leading-relaxed font-medium">
                {isEn ? complianceResult.headlineEn : complianceResult.headlineVi}
              </p>

              {complianceResult.findings.length > 0 && (
                <ul className="space-y-1.5 text-[11px] pt-2 border-t border-current/15">
                  {complianceResult.findings.map(({ activity }) => (
                    <li key={activity.id} className="leading-relaxed">
                      • <strong>{isEn ? activity.labelEn : activity.labelVi}:</strong>{" "}
                      {isEn ? activity.noteEn : activity.noteVi}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={applyComplianceToGenerator}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>
                {isEn
                  ? "Apply valid purposes to Declaration Generator"
                  : "Áp dụng mục đích hợp lệ xuống Trình tạo Khai báo"}
              </span>
              <ArrowDown size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION A: Disclosure Statement Generator */}
      <section
        id="disclosure-generator-section"
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
      >
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
            <FileText size={13} />
            <span>
              {isEn
                ? "Interactive Generator · Bilingual"
                : "Công cụ tạo mẫu · Song ngữ Anh – Việt"}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            {isEn
              ? "AI Disclosure Statement Generator"
              : "Trình tạo Tuyên bố Sử dụng AI (AI Disclosure)"}
          </h3>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isEn
                  ? "1. Target Publisher / Format"
                  : "1. Mẫu theo Nhà xuất bản / Luận văn"}
              </label>
              <select
                value={selectedPolicyId}
                onChange={(e) => setSelectedPolicyId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                {PUBLISHER_POLICIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
                <option value={THESIS_VN_TEMPLATE.id}>
                  {THESIS_VN_TEMPLATE.name}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isEn ? "2. AI Tools Used" : "2. Công cụ AI đã sử dụng"}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DISCLOSURE_TOOLS.map((tool) => {
                  const active = selectedToolIds.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                        active
                          ? "bg-cyan-600 text-white border-cyan-600"
                          : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
                      }`}
                    >
                      {isEn ? tool.labelEn : tool.labelVi}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={customTool}
                onChange={(e) => setCustomTool(e.target.value)}
                placeholder={
                  isEn
                    ? "Other tool / specific version (optional)"
                    : "Công cụ khác hoặc phiên bản cụ thể (tùy chọn)"
                }
                className="mt-2.5 w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isEn ? "3. Purpose of Use" : "3. Mục đích sử dụng"}
              </label>
              <div className="space-y-1.5">
                {DISCLOSURE_PURPOSES.map((purpose) => {
                  const checked = selectedPurposeIds.includes(purpose.id);
                  return (
                    <label
                      key={purpose.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        checked
                          ? "bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-300 dark:border-cyan-800 text-slate-900 dark:text-white"
                          : "bg-slate-50/60 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePurpose(purpose.id)}
                        className="mt-0.5 accent-cyan-600"
                      />
                      <span>{isEn ? purpose.labelEn : purpose.labelVi}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400">
                  ENGLISH DECLARATION ({activeTemplate.name})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      "decl-en",
                      generatedEn,
                      isEn ? "Copied English disclosure" : "Đã chép bản khai báo tiếng Anh"
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {copiedKey === "decl-en" ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === "decl-en" ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy" : "Chép")}</span>
                </button>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-serif">
                {generatedEn}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
                  BẢN KHAI BÁO TIẾNG VIỆT ({activeTemplate.name})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      "decl-vi",
                      generatedVi,
                      isEn ? "Copied Vietnamese disclosure" : "Đã chép bản khai báo tiếng Việt"
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {copiedKey === "decl-vi" ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === "decl-vi" ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy" : "Chép")}</span>
                </button>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                {generatedVi}
              </p>
            </div>

            <div className="px-4 py-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              <span className="font-bold">
                {isEn ? "Where to place: " : "Vị trí đặt trong bản thảo: "}
              </span>
              {activeTemplate.placement}
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <Quote size={14} className="text-cyan-600 dark:text-cyan-400" />
                  <span>
                    {isEn ? "APA 7th AI Software Citation Helper" : "Trích dẫn công cụ AI theo chuẩn APA 7th"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      "apa-ref",
                      apaReference,
                      isEn ? "Copied APA 7th reference" : "Đã chép trích dẫn APA 7th"
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {copiedKey === "apa-ref" ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === "apa-ref" ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy APA" : "Chép APA")}</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <input type="text" value={apaCompany} onChange={(e) => setApaCompany(e.target.value)} placeholder="Company" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaYear} onChange={(e) => setApaYear(e.target.value)} placeholder="Year" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaModel} onChange={(e) => setApaModel(e.target.value)} placeholder="Model" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaVersion} onChange={(e) => setApaVersion(e.target.value)} placeholder="Version" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
              </div>
              <input type="text" value={apaUrl} onChange={(e) => setApaUrl(e.target.value)} placeholder="Official URL" className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono" />
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase mr-2">In-text:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{apaInText}</span>
                </div>
                <div className="font-serif italic text-slate-700 dark:text-slate-300 leading-relaxed">
                  {apaReference}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Publisher Policy Comparison Matrix */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scale size={20} className="text-cyan-600 dark:text-cyan-400" />
              <span>
                {isEn ? "Publisher AI Policy Matrix (8 Major Bodies)" : "Ma trận So sánh Chính sách AI của 8 NXB & Tổ chức"}
              </span>
            </h3>
          </div>
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={policySearch}
              onChange={(e) => setPolicySearch(e.target.value)}
              placeholder={isEn ? "Filter publisher..." : "Lọc nhà xuất bản..."}
              className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPolicies.map((pol) => (
            <article
              key={pol.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                    {pol.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 shrink-0">
                    <Ban size={11} />
                    {isEn ? "No AI Authorship" : "Cấm AI làm tác giả"}
                  </span>
                </div>
                <div className="space-y-2 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{isEn ? "Allowed: " : "Cho phép: "}</span>
                    <span className="text-slate-700 dark:text-slate-300">{(isEn ? pol.allowedUsesEn : pol.allowedUsesVi).join(" ")}</span>
                  </div>
                  <div>
                    <span className="font-bold text-rose-700 dark:text-rose-400">{isEn ? "Prohibited: " : "Cấm: "}</span>
                    <span className="text-slate-700 dark:text-slate-300">{(isEn ? pol.prohibitedUsesEn : pol.prohibitedUsesVi).join(" ")}</span>
                  </div>
                  <div>
                    <span className="font-bold text-cyan-700 dark:text-cyan-400">{isEn ? "Disclosure: " : "Khai báo: "}</span>
                    <span className="text-slate-700 dark:text-slate-300">{isEn ? pol.disclosureRequiredEn : pol.disclosureRequiredVi}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{isEn ? "Placement: " : "Vị trí đặt: "}</span>
                    <span className="text-slate-600 dark:text-slate-400">{isEn ? pol.disclosurePlacementEn : pol.disclosurePlacementVi}</span>
                  </div>
                  <div>
                    <span className="font-bold text-amber-700 dark:text-amber-400">{isEn ? "AI Images: " : "Hình ảnh AI: "}</span>
                    <span className="text-slate-600 dark:text-slate-400">{isEn ? pol.imagePolicyEn : pol.imagePolicyVi}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPolicyId(pol.id);
                    const el = document.getElementById("disclosure-generator-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    onToast(isEn ? `Loaded ${pol.shortName} template` : `Đã nạp mẫu khai báo ${pol.shortName}`);
                  }}
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {isEn ? "Use template ↑" : "Dùng mẫu này ↑"}
                </button>
                <a
                  href={pol.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400"
                >
                  <span>{isEn ? "Official Policy" : "Chính sách gốc"}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
