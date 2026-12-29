"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  Plus,
  Download,
  Printer,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Info,
  X,
} from "lucide-react";
import {
  ResearchMode,
  DatabaseSyntax,
  TermEntry,
  MarketingExample,
  HandoffPayload,
  MKT_CATEGORIES,
  MKT_CONCEPTS,
  MKT_POPULATIONS,
  MKT_CONTEXTS,
  MKT_EXAMPLES,
  MKT_QUESTION_ANGLES,
  searchTermEntries,
  formatGroupBoolean,
} from "@/lib/marketing-lab-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import { removeVietnameseTones } from "@/lib/vietnamese-normalizer";
import MultiFrameworkStudioPanel from "@/components/marketing-lab/MultiFrameworkStudioPanel";
import { ResearchDomainId } from "@/lib/research-lab-domains";

interface PccLabViewProps {
  languageMode: SupportedLanguage;
  domainId?: ResearchDomainId;
  onToast: (msg: string) => void;
  onHandoffToBoolean: (payload: HandoffPayload) => void;
  savedTopicText?: string;
  onSaveTopicText?: (text: string) => void;
}

interface ComboboxProps {
  label: string;
  badge: string;
  required?: boolean;
  accent: "purple" | "blue" | "teal";
  entries: TermEntry[];
  value: string;
  selectedEntry: TermEntry | null;
  onChangeText: (text: string) => void;
  onSelectEntry: (entry: TermEntry) => void;
  onClear: () => void;
  placeholder: string;
  languageMode: SupportedLanguage;
  guideTitle: string;
}

const ACCENT_STYLES = {
  purple: {
    card: "border-purple-200 dark:border-purple-800/70 bg-white dark:bg-slate-900",
    header: "bg-purple-50/80 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/60",
    badge: "bg-purple-600 text-white",
    pill: "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/70",
    activeRing: "focus-within:ring-purple-500/30 focus-within:border-purple-500",
    text: "text-purple-700 dark:text-purple-300",
  },
  blue: {
    card: "border-blue-200 dark:border-blue-800/70 bg-white dark:bg-slate-900",
    header: "bg-blue-50/80 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/60",
    badge: "bg-blue-600 text-white",
    pill: "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/70",
    activeRing: "focus-within:ring-blue-500/30 focus-within:border-blue-500",
    text: "text-blue-700 dark:text-blue-300",
  },
  teal: {
    card: "border-teal-200 dark:border-teal-800/70 bg-white dark:bg-slate-900",
    header: "bg-teal-50/80 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900/60",
    badge: "bg-teal-600 text-white",
    pill: "bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/70",
    activeRing: "focus-within:ring-teal-500/30 focus-within:border-teal-500",
    text: "text-teal-700 dark:text-teal-300",
  },
};

function TermCombobox({
  label,
  badge,
  required,
  accent,
  entries,
  value,
  selectedEntry,
  onChangeText,
  onSelectEntry,
  onClear,
  placeholder,
  languageMode,
  guideTitle,
}: ComboboxProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const useEnData = languageMode !== "vi";
  const [open, setOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const s = ACCENT_STYLES[accent];

  const suggestions = useMemo(() => {
    if (value.trim().length < 2) return [];
    return searchTermEntries(entries, value).slice(0, 8);
  }, [entries, value]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      onSelectEntry(suggestions[activeIndex]);
      setOpen(false);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className={`rounded-2xl border overflow-visible shadow-2xs ${s.card}`}>
      <div className={`px-4 py-3 border-b rounded-t-2xl flex items-center justify-between gap-2 ${s.header}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <span className={`w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 ${s.badge}`}>
            {badge}
          </span>
          <div className="min-w-0">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
              {label} {required && <span className="text-rose-500">*</span>}
            </h3>
          </div>
        </div>
        {!required && (
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
            {t("Tùy chọn", "Optional", "可选")}
          </span>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div className="relative">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus-within:ring-2 transition ${s.activeRing}`}>
            <Search size={15} className="text-slate-400 shrink-0" />
            <input
              type="text"
              value={value}
              onChange={(e) => {
                onChangeText(e.target.value);
                setOpen(true);
                setActiveIndex(0);
              }}
              onFocus={() => {
                if (value.trim().length >= 2) setOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
            {value && (
              <button
                type="button"
                onClick={onClear}
                aria-label={t("Xóa nội dung", "Clear input", "清空输入")}
                className="p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {open && suggestions.length > 0 && (
            <ul
              role="listbox"
              className="absolute z-30 left-0 right-0 mt-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800"
            >
              {suggestions.map((entry, idx) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectEntry(entry);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-sm transition flex items-center justify-between gap-2 cursor-pointer ${
                      idx === activeIndex
                        ? "bg-slate-100 dark:bg-slate-800"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {useEnData ? entry.en : entry.vi}
                      </div>
                      {!useEnData && (
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.en}
                        </div>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">
                      {entry.terms.length} {t("từ khóa", "terms", "个检索词")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Mapped English preview pills */}
        {selectedEntry && (
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t("Từ khóa tiếng Anh gợi ý:", "Mapped English search terms:", "推荐英文检索词：")}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedEntry.terms.map((item) => (
                <span
                  key={item.term}
                  className={`px-2 py-0.5 rounded-md border text-[11px] font-mono ${s.pill}`}
                >
                  {item.term}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Quick-fill Accordion */}
        <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            className={`w-full flex items-center justify-between text-xs font-semibold py-1 cursor-pointer ${s.text}`}
          >
            <span>{guideTitle} ({entries.length})</span>
            {guideOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {guideOpen && (
            <div className="mt-2 flex flex-wrap gap-1.5 max-h-44 overflow-y-auto pr-1">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    onSelectEntry(entry);
                    setOpen(false);
                  }}
                  className={`px-2.5 py-1 rounded-full border text-xs transition cursor-pointer ${
                    selectedEntry?.id === entry.id
                      ? `${s.badge} border-transparent font-semibold`
                      : s.pill
                  }`}
                >
                  {useEnData ? entry.en : entry.vi}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PccLabView({
  languageMode,
  domainId = "marketing",
  onToast,
  onHandoffToBoolean,
  savedTopicText = "",
  onSaveTopicText,
}: PccLabViewProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const useEnData = languageMode !== "vi";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<ResearchMode>("bibliometric");
  const [showPccTheory, setShowPccTheory] = useState(false);
  const [showDeepPccDrawer, setShowDeepPccDrawer] = useState(false);

  // Example Library filters
  const [exQuery, setExQuery] = useState("");
  const [exCategory, setExCategory] = useState("all");
  const [exVisibleCount, setExVisibleCount] = useState(6);

  // PCC Selections
  const [conceptText, setConceptText] = useState("");
  const [populationText, setPopulationText] = useState("");
  const [contextText, setContextText] = useState("");
  const [conceptEntry, setConceptEntry] = useState<TermEntry | null>(null);
  const [populationEntry, setPopulationEntry] = useState<TermEntry | null>(null);
  const [contextEntry, setContextEntry] = useState<TermEntry | null>(null);

  // Custom term fallback
  const [showCustomNotice, setShowCustomNotice] = useState(false);
  const [customAck, setCustomAck] = useState(false);

  // Step 2: Question
  const [selectedAngleId, setSelectedAngleId] = useState("angle-01");
  const [anglesVisible, setAnglesVisible] = useState(3);
  const [questionText, setQuestionText] = useState("");
  const [showAngleGuide, setShowAngleGuide] = useState(false);

  // Step 3: Keyword Builder
  const [enabledGroups, setEnabledGroups] = useState({
    concept: true,
    population: true,
    context: true,
    sub: true,
  });
  const [selectedConceptTerms, setSelectedConceptTerms] = useState<string[]>([]);
  const [selectedPopulationTerms, setSelectedPopulationTerms] = useState<string[]>([]);
  const [selectedContextTerms, setSelectedContextTerms] = useState<string[]>([]);
  const [selectedSubTerms, setSelectedSubTerms] = useState<string[]>([]);
  const [customInputs, setCustomInputs] = useState({
    concept: "",
    population: "",
    context: "",
    sub: "",
  });
  const [activeDb, setActiveDb] = useState<DatabaseSyntax>("scopus");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCheckTips, setShowCheckTips] = useState(false);
  const [showMethodFoundation, setShowMethodFoundation] = useState(false);

  // Filtered Examples
  const filteredExamples = useMemo(() => {
    const q = removeVietnameseTones(exQuery.trim().toLowerCase());
    return MKT_EXAMPLES.filter((ex) => {
      if (exCategory !== "all" && ex.category !== exCategory) return false;
      if (!q) return true;
      const hay = removeVietnameseTones(
        `${ex.titleVi} ${ex.titleEn} ${ex.questionVi} ${ex.questionEn}`.toLowerCase()
      );
      return hay.includes(q);
    });
  }, [exQuery, exCategory]);

  const applyEntryDefaults = (
    kind: "concept" | "population" | "context",
    entry: TermEntry
  ) => {
    const defaults = entry.terms.filter((item) => item.defaultSelected !== false).map((item) => item.term);
    if (kind === "concept") {
      setConceptEntry(entry);
      setConceptText(useEnData ? entry.en : entry.vi);
      setSelectedConceptTerms(defaults.length > 0 ? defaults : [entry.terms[0].term]);
    } else if (kind === "population") {
      setPopulationEntry(entry);
      setPopulationText(useEnData ? entry.en : entry.vi);
      setSelectedPopulationTerms(defaults.length > 0 ? defaults : [entry.terms[0].term]);
    } else {
      setContextEntry(entry);
      setContextText(useEnData ? entry.en : entry.vi);
      setSelectedContextTerms(defaults.length > 0 ? defaults : [entry.terms[0].term]);
      if (entry.subFeature) {
        const subDefaults = entry.subFeature.terms
          .filter((item) => item.defaultSelected !== false)
          .map((item) => item.term);
        setSelectedSubTerms(subDefaults.length > 0 ? subDefaults : [entry.subFeature.terms[0].term]);
      } else {
        setSelectedSubTerms([]);
      }
    }
  };

  const handleApplyExample = (ex: MarketingExample) => {
    setMode(ex.mode);
    const c = MKT_CONCEPTS.find((x) => x.id === ex.conceptId);
    const p = MKT_POPULATIONS.find((x) => x.id === ex.populationId);
    const ctx = MKT_CONTEXTS.find((x) => x.id === ex.contextId);
    if (c) applyEntryDefaults("concept", c);
    if (p) applyEntryDefaults("population", p);
    if (ctx) applyEntryDefaults("context", ctx);
    setQuestionText(useEnData ? ex.questionEn : ex.questionVi);
    onToast(
      t(
        `Đã điền ví dụ: ${ex.titleVi}`,
        `Loaded example: ${ex.titleEn}`,
        `已加载示例：${ex.titleEn}`
      )
    );
  };

  const activeConceptLabel =
    conceptText.trim() || t("khái niệm nghiên cứu", "your concept", "研究核心概念");
  const activePopulationLabel = populationText.trim();
  const activeContextLabel = contextText.trim();

  const currentAngle =
    MKT_QUESTION_ANGLES.find((a) => a.id === selectedAngleId) || MKT_QUESTION_ANGLES[0];

  const handleGoToStep2 = () => {
    if (!conceptText.trim()) {
      onToast(
        t(
          "Vui lòng nhập hoặc chọn Khái niệm (C) trước.",
          "Please enter or choose a Concept (C) first.",
          "请先输入或选择一个核心概念（C）。"
        )
      );
      return;
    }
    if (!conceptEntry && !customAck) {
      setShowCustomNotice(true);
      onToast(
        t(
          "Vui lòng xác nhận dùng nội dung tự nhập bên dưới.",
          "Please confirm custom term acknowledgment below.",
          "请先在下方确认使用自定义术语。"
        )
      );
      return;
    }
    if (!questionText.trim()) {
      const generated = useEnData
        ? currentAngle.templateEn[mode](activeConceptLabel, activePopulationLabel, activeContextLabel)
        : currentAngle.templateVi[mode](activeConceptLabel, activePopulationLabel, activeContextLabel);
      setQuestionText(generated);
    }
    setStep(2);
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const handleSelectAngle = (angleId: string) => {
    setSelectedAngleId(angleId);
    const ang = MKT_QUESTION_ANGLES.find((a) => a.id === angleId);
    if (ang) {
      setQuestionText(
        useEnData
          ? ang.templateEn[mode](activeConceptLabel, activePopulationLabel, activeContextLabel)
          : ang.templateVi[mode](activeConceptLabel, activePopulationLabel, activeContextLabel)
      );
    }
  };

  const handleGoToStep3 = () => {
    if (!questionText.trim()) {
      onToast(
        t(
          "Vui lòng nhập câu hỏi nghiên cứu.",
          "Please enter a research question.",
          "请输入研究问题。"
        )
      );
      return;
    }
    if (!conceptEntry && selectedConceptTerms.length === 0 && conceptText.trim()) {
      setSelectedConceptTerms([`"${conceptText.trim()}"`]);
    }
    if (!populationEntry && selectedPopulationTerms.length === 0 && populationText.trim()) {
      setSelectedPopulationTerms([`"${populationText.trim()}"`]);
    }
    if (!contextEntry && selectedContextTerms.length === 0 && contextText.trim()) {
      setSelectedContextTerms([`"${contextText.trim()}"`]);
    }
    setStep(3);
    window.scrollTo({ top: 140, behavior: "smooth" });
  };

  const toggleTerm = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    term: string
  ) => {
    setList((prev) =>
      prev.includes(term) ? prev.filter((x) => x !== term) : [...prev, term]
    );
  };

  const addCustomTerm = (
    key: "concept" | "population" | "context" | "sub",
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const raw = customInputs[key].trim();
    if (!raw) return;
    const formatted = raw.includes(" ") && !raw.startsWith('"') ? `"${raw}"` : raw;
    setList((prev) => (prev.includes(formatted) ? prev : [...prev, formatted]));
    setCustomInputs((prev) => ({ ...prev, [key]: "" }));
  };

  // Query construction
  const conceptGroupStr = enabledGroups.concept ? formatGroupBoolean(selectedConceptTerms) : "";
  const popGroupStr = enabledGroups.population ? formatGroupBoolean(selectedPopulationTerms) : "";
  const ctxGroupStr = enabledGroups.context ? formatGroupBoolean(selectedContextTerms) : "";
  const subGroupStr =
    contextEntry?.subFeature && enabledGroups.sub ? formatGroupBoolean(selectedSubTerms) : "";

  const combinedBoolean = [conceptGroupStr, popGroupStr, ctxGroupStr, subGroupStr]
    .filter(Boolean)
    .map((g) => `(${g})`)
    .join(" AND ");

  const fullDatabaseQuery = combinedBoolean
    ? activeDb === "scopus"
      ? `TITLE-ABS-KEY(${combinedBoolean})`
      : `TS=(${combinedBoolean})`
    : "";

  const copyText = (id: string, text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onToast(t("Đã sao chép vào bộ nhớ tạm!", "Copied to clipboard!", "已复制到剪贴板！"));
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownloadTxt = () => {
    const content = [
      `=== MARKETING PCC LAB REPORT ===`,
      `Mode: ${mode === "bibliometric" ? "Bibliometric" : "Scoping Review"}`,
      `Concept (C): ${conceptText}`,
      `Population (P): ${populationText || "-"}`,
      `Context (C): ${contextText || "-"}`,
      ``,
      `Research Question:`,
      questionText,
      ``,
      `Database Query (${activeDb === "scopus" ? "Scopus" : "Web of Science"}):`,
      fullDatabaseQuery,
      ``,
      `Manual Boolean Groups:`,
      combinedBoolean,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "marketing-pcc-query.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderTermGroupCard = ({
    groupKey,
    badge,
    title,
    accent,
    entry,
    selected,
    setSelected,
    customVal,
    subTerms,
  }: {
    groupKey: "concept" | "population" | "context" | "sub";
    badge: string;
    title: string;
    accent: "purple" | "blue" | "teal";
    entry: TermEntry | null;
    selected: string[];
    setSelected: React.Dispatch<React.SetStateAction<string[]>>;
    customVal: string;
    subTerms?: { term: string; warningVi?: string; warningEn?: string }[];
  }) => {
    const s = ACCENT_STYLES[accent];
    const isEnabled = enabledGroups[groupKey];
    const baseOptions: { term: string; warningVi?: string; warningEn?: string }[] =
      subTerms ||
      entry?.terms ||
      selected.map((term) => ({ term }));
    const allTerms = Array.from(
      new Set([...baseOptions.map((o) => o.term), ...selected])
    );

    const warnings = baseOptions.filter(
      (o) => selected.includes(o.term) && (o.warningVi || o.warningEn)
    );

    return (
      <div
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isEnabled
            ? `${s.card} shadow-2xs`
            : "border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 opacity-80"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-xs ${s.badge}`}>
              {badge}
            </span>
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              {title}
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              setEnabledGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }))
            }
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
              isEnabled
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-blue-400"
            }`}
          >
            {isEnabled
              ? t("✓ Đang dùng trong chuỗi", "✓ Included in query", "✓ 已纳入检索式")
              : t("+ Thêm vào chuỗi", "+ Include in query", "+ 加入检索式")}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {allTerms.map((term) => {
            const active = selected.includes(term);
            const opt = baseOptions.find((o) => o.term === term);
            const hasWarn = Boolean(opt?.warningVi || opt?.warningEn);
            return (
              <button
                key={term}
                type="button"
                onClick={() => toggleTerm(selected, setSelected, term)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? `${s.badge} border-transparent font-semibold shadow-2xs`
                    : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                }`}
              >
                {active ? <Check size={12} /> : <Plus size={12} />}
                <span>{term}</span>
                {hasWarn && (
                  <AlertTriangle
                    size={12}
                    className={active ? "text-amber-200" : "text-amber-500"}
                  />
                )}
              </button>
            );
          })}
        </div>

        {warnings.length > 0 && (
          <div className="mb-3 space-y-1.5">
            {warnings.map((w) => (
              <div
                key={w.term}
                className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 rounded-lg px-3 py-2"
              >
                <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong className="font-mono">{w.term}:</strong>{" "}
                  {useEnData ? w.warningEn || w.warningVi : w.warningVi}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <input
            type="text"
            value={customVal}
            onChange={(e) =>
              setCustomInputs((prev) => ({ ...prev, [groupKey]: e.target.value }))
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomTerm(groupKey, setSelected);
              }
            }}
            placeholder={t(
              "Thêm từ khóa tiếng Anh (VD: \"brand equity\")",
              "Add custom English term (e.g., \"brand equity\")",
              "添加自定义英文检索词（如 \"brand equity\"）"
            )}
            className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => addCustomTerm(groupKey, setSelected)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition cursor-pointer shrink-0 flex items-center gap-1"
          >
            <Plus size={13} />
            <span>{t("Thêm", "Add", "添加")}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Unified Multi-Framework Studio (7 Frameworks × 7 Domains + Wizard + Synonym Matrix + Sub-RQs + PRISMA Eligibility) */}
      <MultiFrameworkStudioPanel
        languageMode={languageMode}
        domainId={domainId}
        savedTopicText={savedTopicText}
        onSaveTopicText={onSaveTopicText}
        onHandoffToBoolean={onHandoffToBoolean}
        onToast={onToast}
      />

      {/* Collapsible Deep PCC Marketing Dictionary & 3-Step Guided Practice */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowDeepPccDrawer((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
        >
          <div className="space-y-0.5">
            <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-purple-600 dark:text-purple-400">
              {t(
                "Chế độ Thực hành Chuyên sâu · JBI PCC Marketing",
                "Deep Guided Practice · JBI PCC Marketing Dictionary",
                "深度实训模式 · JBI PCC 营销专业词库"
              )}
            </div>
            <div className="font-serif font-bold text-base text-slate-900 dark:text-white">
              {t(
                "Mở Kho Từ điển PCC Marketing (25+ Khái niệm, 16+ Ví dụ mẫu & Quy trình 3 bước có dẫn dắt)",
                "Open Deep PCC Marketing Dictionary (25+ Concepts, 16+ Examples & Guided 3-Step Builder)",
                "展开 PCC 营销专业词库（25+ 构念、16+ 范例与 3 步引导式构建器）"
              )}
            </div>
          </div>
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 shrink-0">
            {showDeepPccDrawer ? (
              <>
                <ChevronUp size={14} />
                {t("Thu gọn", "Collapse", "收起")}
              </>
            ) : (
              <>
                <ChevronDown size={14} />
                {t("Mở rộng", "Expand", "展开")}
              </>
            )}
          </span>
        </button>

        {showDeepPccDrawer && (
          <div className="p-5 border-t border-slate-200 dark:border-slate-800 space-y-8">
      {/* Step Progress Bar */}
      <div className="no-print flex flex-wrap items-center justify-center gap-2 sm:gap-4 p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
        {[
          { num: 1 as const, code: "01", vi: "Xác định PCC", en: "Define PCC", zh: "确定 PCC", color: "bg-blue-600" },
          { num: 2 as const, code: "02", vi: "Chọn câu hỏi", en: "Select Question", zh: "选择研究问题", color: "bg-purple-600" },
          { num: 3 as const, code: "03", vi: "Chọn từ khóa", en: "Build Keywords", zh: "构建检索词", color: "bg-teal-600" },
        ].map((item, idx) => {
          const isCurrent = step === item.num;
          const isPast = step > item.num;
          const canJump = item.num === 1 || (item.num === 2 && conceptText.trim()) || (item.num === 3 && questionText.trim());
          return (
            <React.Fragment key={item.num}>
              <button
                type="button"
                disabled={!canJump}
                onClick={() => canJump && setStep(item.num)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  isCurrent
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white ring-1 ring-slate-300 dark:ring-slate-600"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold text-white flex items-center justify-center ${
                    isPast ? "bg-emerald-600" : isCurrent ? item.color : "bg-slate-400 dark:bg-slate-600"
                  }`}
                >
                  {isPast ? <Check size={13} /> : item.code}
                </span>
                <span>{tx(languageMode, item)}</span>
              </button>
              {idx < 2 && (
                <ArrowRight size={14} className="text-slate-300 dark:text-slate-600 hidden sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ================= STEP 01 ================= */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Intro + Research Mode */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">
                  {t(
                    "Bước 01 · Khoanh vùng đề tài Marketing",
                    "Step 01 · Scope your Marketing review",
                    "步骤 01 · 界定营销综述主题范围"
                  )}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  {t(
                    "Chọn loại nghiên cứu và xác định PCC",
                    "Choose research type & PCC components",
                    "选择研究类型并确定 PCC 要素"
                  )}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
                <button
                  type="button"
                  onClick={() => setMode("bibliometric")}
                  className={`text-left p-4 rounded-xl border-2 transition cursor-pointer ${
                    mode === "bibliometric"
                      ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/40"
                      : "border-slate-200 dark:border-slate-700 hover:border-blue-300"
                  }`}
                >
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {t("Trắc lượng thư mục", "Bibliometric analysis", "文献计量分析")}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {t(
                      "Xu hướng, mạng lưới đồng trích dẫn, cụm chủ đề (Donthu et al., 2021).",
                      "Trends, citation networks, co-occurrence clusters (Donthu et al., 2021).",
                      "发表趋势、共被引网络与关键词共现聚类（Donthu et al., 2021）。"
                    )}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("scoping")}
                  className={`text-left p-4 rounded-xl border-2 transition cursor-pointer ${
                    mode === "scoping"
                      ? "border-purple-600 bg-purple-50/70 dark:bg-purple-950/40"
                      : "border-slate-200 dark:border-slate-700 hover:border-purple-300"
                  }`}
                >
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {t("Tổng quan phạm vi (Scoping)", "Scoping / SLR review", "范围综述 / 系统综述（Scoping / SLR）")}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {t(
                      "Khái niệm, thang đo, cơ chế, bằng chứng & khoảng trống (JBI & SPAR-4-SLR).",
                      "Concepts, scales, mechanisms, evidence gaps (JBI & SPAR-4-SLR).",
                      "构念定义、测量量表、作用机制与证据缺口（JBI & SPAR-4-SLR）。"
                    )}
                  </p>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-blue-50 via-purple-50/60 to-teal-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 border border-blue-200/70 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setShowPccTheory((v) => !v)}
                  className="w-full flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                    <Info size={16} className="text-blue-600 dark:text-blue-400" />
                    <span>{t("PCC là gì?", "What is the PCC framework?", "什么是 PCC 框架？")}</span>
                  </span>
                  {showPccTheory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {t(
                    "Khung do Viện Joanna Briggs (JBI) đề xuất cho tổng quan phạm vi và rất hữu ích để thiết kế câu hỏi trắc lượng thư mục Marketing: Khái niệm (C), Đối tượng (P), Bối cảnh (C).",
                    "Developed by JBI for scoping reviews and adapted effectively to bibliometric marketing queries: Concept (what), Population (who), and Context (where/which channel).",
                    "由 JBI 提出并广泛用于范围综述与营销文献计量检索的构念框架：核心概念（Concept）、研究对象（Population）与研究情境（Context）。"
                  )}
                </p>
                {showPccTheory && (
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 border-t border-slate-200/70 dark:border-slate-800 pt-3">
                    <li><strong className="text-purple-700 dark:text-purple-300">C · Concept:</strong> {t("Biến/khái niệm trung tâm (VD: Niềm tin thương hiệu, Mua bốc đồng).", "Core construct (e.g., Brand Trust, Impulse Buying).", "核心构念或变量（如 Brand Trust、Impulse Buying）。")}</li>
                    <li><strong className="text-blue-700 dark:text-blue-300">P · Population:</strong> {t("Nhóm khách hàng/doanh nghiệp (VD: Gen Z, B2B buyers).", "Target consumers or firms (e.g., Gen Z, SMEs).", "目标消费者或企业群体（如 Z 世代、中小企业）。")}</li>
                    <li><strong className="text-teal-700 dark:text-teal-300">C · Context:</strong> {t("Kênh, ngành hàng, thị trường (VD: Live Commerce, Việt Nam).", "Channel, industry, or market (e.g., Live Commerce, Vietnam).", "渠道、行业或市场情境（如直播电商、新兴市场）。")}</li>
                  </ul>
                )}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <Sparkles size={13} className="text-amber-500" />
                <span>
                  {t(
                    "36 ví dụ Marketing · 65 thuật ngữ song ngữ",
                    "36 Marketing examples · 65 bilingual terms",
                    "36 个营销研究示例 · 65 个标准化检索词条"
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Searchable Example Library */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen size={17} className="text-blue-600 dark:text-blue-400" />
                  <span>{t("Tìm ví dụ Marketing", "Marketing Example Library", "营销研究示例库")}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t(
                    `Hiển thị ${Math.min(exVisibleCount, filteredExamples.length)} / ${filteredExamples.length} ví dụ — bấm để điền nhanh vào 3 ô PCC.`,
                    `Showing ${Math.min(exVisibleCount, filteredExamples.length)} / ${filteredExamples.length} examples — click any card to autofill PCC.`,
                    `当前显示 ${Math.min(exVisibleCount, filteredExamples.length)} / ${filteredExamples.length} 个示例 — 点击任意卡片即可自动填充 PCC。`
                  )}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={exQuery}
                    onChange={(e) => {
                      setExQuery(e.target.value);
                      setExVisibleCount(6);
                    }}
                    placeholder={t("Tìm chủ đề...", "Search topic...", "搜索主题...")}
                    className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 w-full sm:w-52"
                  />
                </div>
                <select
                  value={exCategory}
                  onChange={(e) => {
                    setExCategory(e.target.value);
                    setExVisibleCount(6);
                  }}
                  aria-label={t("Lọc nhóm chủ đề Marketing", "Filter by Marketing category", "按营销类别筛选")}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="all">{t("Tất cả nhóm (10)", "All categories (10)", "全部分类（10）")}</option>
                  {MKT_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {useEnData ? cat.en : cat.vi}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredExamples.slice(0, exVisibleCount).map((ex) => {
                const cat = MKT_CATEGORIES.find((c) => c.id === ex.category);
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleApplyExample(ex)}
                    className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 truncate">
                        {useEnData ? cat?.en : cat?.vi}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                        {ex.mode === "bibliometric" ? "Biblio" : "Scoping"}
                      </span>
                    </div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-300 transition">
                      {useEnData ? ex.titleEn : ex.titleVi}
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredExamples.length > exVisibleCount && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setExVisibleCount((c) => c + 6)}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  {t(
                    `Xem thêm 6 ví dụ (còn ${filteredExamples.length - exVisibleCount})`,
                    `Show 6 more (${filteredExamples.length - exVisibleCount} left)`,
                    `再显示 6 个示例（剩余 ${filteredExamples.length - exVisibleCount} 个）`
                  )}
                </button>
              </div>
            )}
          </div>

          {/* 3 PCC Combobox Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <TermCombobox
              label={t("Concept (Khái niệm)", "Concept (Core construct)", "Concept（核心概念）")}
              badge="C"
              required
              accent="purple"
              entries={MKT_CONCEPTS}
              value={conceptText}
              selectedEntry={conceptEntry}
              onChangeText={(txt) => {
                setConceptText(txt);
                if (conceptEntry && txt !== (useEnData ? conceptEntry.en : conceptEntry.vi)) {
                  setConceptEntry(null);
                }
              }}
              onSelectEntry={(entry) => applyEntryDefaults("concept", entry)}
              onClear={() => {
                setConceptText("");
                setConceptEntry(null);
                setSelectedConceptTerms([]);
              }}
              placeholder={t(
                "VD: niềm tin thương hiệu, mua bốc đồng...",
                "e.g., brand trust, impulse buying...",
                "例如：brand trust、impulse buying..."
              )}
              languageMode={languageMode}
              guideTitle={t("Định hướng C", "Browse Concepts", "浏览核心概念 C")}
            />
            <TermCombobox
              label={t("Population (Đối tượng)", "Population (Target group)", "Population（研究对象）")}
              badge="P"
              accent="blue"
              entries={MKT_POPULATIONS}
              value={populationText}
              selectedEntry={populationEntry}
              onChangeText={(txt) => {
                setPopulationText(txt);
                if (populationEntry && txt !== (useEnData ? populationEntry.en : populationEntry.vi)) {
                  setPopulationEntry(null);
                }
              }}
              onSelectEntry={(entry) => applyEntryDefaults("population", entry)}
              onClear={() => {
                setPopulationText("");
                setPopulationEntry(null);
                setSelectedPopulationTerms([]);
              }}
              placeholder={t(
                "VD: Gen Z, SMEs, người mua online...",
                "e.g., Gen Z, SMEs, online shoppers...",
                "例如：Gen Z、SMEs、online shoppers..."
              )}
              languageMode={languageMode}
              guideTitle={t("Định hướng P", "Browse Populations", "浏览研究对象 P")}
            />
            <TermCombobox
              label={t("Context (Bối cảnh)", "Context (Channel / Market)", "Context（研究情境）")}
              badge="C"
              accent="teal"
              entries={MKT_CONTEXTS}
              value={contextText}
              selectedEntry={contextEntry}
              onChangeText={(txt) => {
                setContextText(txt);
                if (contextEntry && txt !== (useEnData ? contextEntry.en : contextEntry.vi)) {
                  setContextEntry(null);
                  setSelectedSubTerms([]);
                }
              }}
              onSelectEntry={(entry) => applyEntryDefaults("context", entry)}
              onClear={() => {
                setContextText("");
                setContextEntry(null);
                setSelectedContextTerms([]);
                setSelectedSubTerms([]);
              }}
              placeholder={t(
                "VD: live commerce, TikTok, Việt Nam...",
                "e.g., live commerce, TikTok, Vietnam...",
                "例如：live commerce、TikTok、emerging markets..."
              )}
              languageMode={languageMode}
              guideTitle={t("Định hướng C", "Browse Contexts", "浏览研究情境 C")}
            />
          </div>

          {/* Custom fallback notice */}
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70">
            <button
              type="button"
              onClick={() => setShowCustomNotice((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-semibold text-amber-900 dark:text-amber-200 cursor-pointer"
            >
              <span>
                {t(
                  "Vấn đề của tôi chưa có trong gợi ý",
                  "My topic is not listed in suggestions",
                  "我的研究主题不在推荐列表中"
                )}
              </span>
              {showCustomNotice ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {showCustomNotice && (
              <div className="mt-2.5 space-y-2 text-xs text-amber-900 dark:text-amber-200">
                <p>
                  {t(
                    "Bạn hoàn toàn có thể nhập thuật ngữ riêng vào 3 ô PCC bên trên. Hãy tự kiểm chứng từ đồng nghĩa tiếng Anh chuẩn học thuật trước khi chạy trên Scopus/Web of Science.",
                    "You can type any custom Marketing concept directly into the PCC inputs above. Please double-check English synonyms before searching Scopus/Web of Science.",
                    "您可以直接在上方 3 个 PCC 输入框中键入自定义营销构念。在 Scopus / Web of Science 执行检索前，请自行核对标准英文同义词。"
                  )}
                </p>
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={customAck}
                    onChange={(e) => setCustomAck(e.target.checked)}
                    className="rounded border-amber-400"
                  />
                  <span>
                    {t(
                      "Tôi muốn dùng nội dung này và sẽ tự kiểm tra thuật ngữ tiếng Anh.",
                      "I want to use my custom term and will verify English keywords myself.",
                      "我确认使用自定义内容，并将自行核查英文检索词。"
                    )}
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleGoToStep2}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <span>{t("Khám phá câu hỏi", "Explore research questions", "探索研究问题")}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 02 ================= */}
      {step === 2 && (
        <div className="space-y-6">
          {/* Summary bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                {mode === "bibliometric"
                  ? t("Trắc lượng thư mục", "Bibliometric", "文献计量")
                  : t("Tổng quan phạm vi", "Scoping Review", "范围综述")}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-medium">
                C: {activeConceptLabel}
              </span>
              {activePopulationLabel && (
                <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium">
                  P: {activePopulationLabel}
                </span>
              )}
              {activeContextLabel && (
                <span className="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-medium">
                  C: {activeContextLabel}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>{t("Chỉnh PCC", "Edit PCC", "修改 PCC")}</span>
            </button>
          </div>

          {/* 12 Question Angles */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {t("Chọn góc nhìn câu hỏi nghiên cứu", "Choose a research question angle", "选择研究问题切入角度")}
              </h2>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {Math.min(anglesVisible, MKT_QUESTION_ANGLES.length)} / {MKT_QUESTION_ANGLES.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {MKT_QUESTION_ANGLES.slice(0, anglesVisible).map((ang) => {
                const selected = selectedAngleId === ang.id;
                const qPreview = useEnData
                  ? ang.templateEn[mode](activeConceptLabel, activePopulationLabel, activeContextLabel)
                  : ang.templateVi[mode](activeConceptLabel, activePopulationLabel, activeContextLabel);
                return (
                  <button
                    key={ang.id}
                    type="button"
                    onClick={() => handleSelectAngle(ang.id)}
                    className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between gap-2 ${
                      selected
                        ? "border-purple-600 bg-purple-50/70 dark:bg-purple-950/40 shadow-sm"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-purple-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${selected ? "bg-purple-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                        {ang.code}
                      </span>
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {useEnData ? ang.labelEn : ang.labelVi}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {qPreview}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center gap-2">
              {anglesVisible < MKT_QUESTION_ANGLES.length && (
                <button
                  type="button"
                  onClick={() => setAnglesVisible((v) => Math.min(v + 3, MKT_QUESTION_ANGLES.length))}
                  className="px-4 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t("Xem thêm 3 góc nhìn", "Show 3 more angles", "展开更多 3 个角度")}
                </button>
              )}
              {anglesVisible > 3 && (
                <button
                  type="button"
                  onClick={() => setAnglesVisible(3)}
                  className="px-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  {t("Thu gọn câu hỏi", "Collapse", "收起问题")}
                </button>
              )}
            </div>
          </div>

          {/* Editable Question Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
            <label className="block text-xs font-mono font-bold tracking-wider uppercase text-purple-700 dark:text-purple-400">
              {t("Câu hỏi của bạn", "Your research question", "您的研究问题")}
            </label>
            <textarea
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />

            <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setShowAngleGuide((v) => !v)}
                className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <Info size={14} className="text-purple-600 dark:text-purple-400" />
                <span>
                  {t(
                    "Mục tiêu, dữ liệu và giới hạn",
                    "Goal, data needed, approach & limitations",
                    "研究目标、所需数据、方法与局限性"
                  )}
                </span>
                {showAngleGuide ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {showAngleGuide && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white mb-1">{t("Mục tiêu", "Goal", "研究目标")}</div>
                    <p className="text-slate-600 dark:text-slate-400">{useEnData ? currentAngle.goalEn : currentAngle.goalVi}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white mb-1">{t("Dữ liệu cần có", "Data needed", "所需数据")}</div>
                    <p className="text-slate-600 dark:text-slate-400">{useEnData ? currentAngle.dataNeededEn : currentAngle.dataNeededVi}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white mb-1">{t("Cách tiếp cận", "Approach", "分析方法")}</div>
                    <p className="text-slate-600 dark:text-slate-400">{useEnData ? currentAngle.approachEn : currentAngle.approachVi}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold text-slate-900 dark:text-white mb-1">{t("Giới hạn kết luận", "Limitations", "结论局限")}</div>
                    <p className="text-slate-600 dark:text-slate-400">{useEnData ? currentAngle.limitationsEn : currentAngle.limitationsVi}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleGoToStep3}
                className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <span>{t("Đề xuất từ khóa", "Suggest keywords", "生成检索词建议")}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 03 ================= */}
      {step === 3 && (
        <div className="space-y-6">
          {/* Selected Question Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 font-bold mb-1">
                {t("Câu hỏi đang xây dựng từ khóa", "Selected research question", "当前构建检索词的研究问题")}
              </div>
              <p className="font-serif text-base sm:text-lg text-slate-900 dark:text-white font-semibold">
                {questionText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>{t("Đổi hoặc sửa câu hỏi", "Change question", "修改研究问题")}</span>
            </button>
          </div>

          {/* Advisory Notice */}
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-100">
            <AlertTriangle size={18} className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div>
              <strong>{t("Lưu ý phương pháp:", "Methodological note:", "方法学提示：")}</strong>{" "}
              {t(
                "Hãy bật/tắt từng từ đồng nghĩa tiếng Anh cẩn thận. Các từ rộng nên đi kèm nhóm Bối cảnh (AND) để giữ đúng phạm vi Marketing. Luôn chạy thử và đọc nhanh 20–30 tiêu đề đầu tiên.",
                "Toggle individual English synonyms carefully. Broad terms may require an extra Context block (AND) to keep Marketing relevance high. Always pilot your query and inspect the first 20–30 titles.",
                "请谨慎启用或停用英文同义词。较宽泛的术语建议搭配研究情境（AND）组块，以保持营销领域相关性。正式检索前请先试检并浏览前 20–30 篇文献标题。"
              )}
            </div>
          </div>

          {/* Keyword Group Cards */}
          <div className="space-y-4">
            {renderTermGroupCard({
              groupKey: "concept",
              badge: "C",
              title: t(
                `Concept · Khái niệm: ${activeConceptLabel}`,
                `Concept: ${activeConceptLabel}`,
                `核心概念（Concept）：${activeConceptLabel}`
              ),
              accent: "purple",
              entry: conceptEntry,
              selected: selectedConceptTerms,
              setSelected: setSelectedConceptTerms,
              customVal: customInputs.concept,
            })}
            {(populationEntry || selectedPopulationTerms.length > 0 || populationText.trim()) &&
              renderTermGroupCard({
                groupKey: "population",
                badge: "P",
                title: t(
                  `Population · Đối tượng: ${activePopulationLabel}`,
                  `Population: ${activePopulationLabel}`,
                  `研究对象（Population）：${activePopulationLabel}`
                ),
                accent: "blue",
                entry: populationEntry,
                selected: selectedPopulationTerms,
                setSelected: setSelectedPopulationTerms,
                customVal: customInputs.population,
              })}
            {(contextEntry || selectedContextTerms.length > 0 || contextText.trim()) &&
              renderTermGroupCard({
                groupKey: "context",
                badge: "C",
                title: t(
                  `Context · Bối cảnh: ${activeContextLabel}`,
                  `Context: ${activeContextLabel}`,
                  `研究情境（Context）：${activeContextLabel}`
                ),
                accent: "teal",
                entry: contextEntry,
                selected: selectedContextTerms,
                setSelected: setSelectedContextTerms,
                customVal: customInputs.context,
              })}
            {contextEntry?.subFeature &&
              renderTermGroupCard({
                groupKey: "sub",
                badge: "C+",
                title: useEnData ? contextEntry.subFeature.labelEn : contextEntry.subFeature.labelVi,
                accent: "teal",
                entry: null,
                selected: selectedSubTerms,
                setSelected: setSelectedSubTerms,
                customVal: customInputs.sub,
                subTerms: contextEntry.subFeature.terms,
              })}
          </div>

          {/* Output Format 01: Full Database Query */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono tracking-widest uppercase text-teal-400 font-bold">
                  {t(
                    "Dạng 01 · Dùng trên cơ sở dữ liệu",
                    "Format 01 · Ready for database",
                    "格式 01 · 数据库直接检索式"
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {t(
                    "Dán trực tiếp vào ô Advanced Search.",
                    "Paste directly into Advanced Search.",
                    "可直接粘贴至高级检索（Advanced Search）框。"
                  )}
                </p>
              </div>
              <div className="flex items-center rounded-lg bg-slate-800 p-1 border border-slate-700 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveDb("scopus")}
                  className={`px-3 py-1 rounded-md transition cursor-pointer ${
                    activeDb === "scopus" ? "bg-teal-600 text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  Scopus
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDb("wos")}
                  className={`px-3 py-1 rounded-md transition cursor-pointer ${
                    activeDb === "wos" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  Web of Science
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-black/50 border border-slate-800 text-xs sm:text-sm font-mono text-emerald-300 whitespace-pre-wrap break-words leading-relaxed">
              {fullDatabaseQuery ||
                t("(Chọn ít nhất một từ khóa)", "(Select at least one keyword)", "（请至少选择一个检索词）")}
            </pre>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => copyText("full", fullDatabaseQuery)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
              >
                {copiedId === "full" ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  {copiedId === "full"
                    ? t("Đã sao chép", "Copied", "已复制")
                    : t("Sao chép chuỗi đầy đủ", "Copy full query", "复制完整检索式")}
                </span>
              </button>
            </div>
          </div>

          {/* Output Format 02: Manual Group-by-Group */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-mono tracking-widest uppercase text-slate-500 dark:text-slate-400 font-bold">
                {t(
                  "Dạng 02 · Sao chép và ghép thủ công",
                  "Format 02 · Manual copy by group",
                  "格式 02 · 分组复制与手动拼接"
                )}
              </div>
              <button
                type="button"
                onClick={() => copyText("manual", combinedBoolean)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedId === "manual" ? <Check size={13} /> : <Copy size={13} />}
                <span>{t("Sao chép bộ từ khóa", "Copy combined string", "复制组合检索词")}</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {[
                { id: "g-c", label: "Concept", value: conceptGroupStr },
                { id: "g-p", label: "Population", value: popGroupStr },
                { id: "g-ctx", label: "Context", value: ctxGroupStr },
                { id: "g-sub", label: "Context+", value: subGroupStr },
              ]
                .filter((g) => Boolean(g.value))
                .map((g, idx, arr) => (
                  <div key={g.id}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-0.5">
                          {g.label}
                        </span>
                        <code className="text-xs font-mono text-slate-800 dark:text-slate-200 break-words">
                          ({g.value})
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(g.id, `(${g.value})`)}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 shrink-0 cursor-pointer flex items-center gap-1"
                      >
                        {copiedId === g.id ? <Check size={12} /> : <Copy size={12} />}
                        <span>{t("Sao chép nhóm", "Copy", "复制本组")}</span>
                      </button>
                    </div>
                    {idx < arr.length - 1 && (
                      <div className="text-center text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 py-1">
                        AND
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowCheckTips((v) => !v)}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 cursor-pointer"
            >
              <Info size={14} />
              <span>{t("Kiểm tra chuỗi tìm kiếm", "Search verification checklist", "检索式核查清单")}</span>
              {showCheckTips ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={14} />
                <span>{t("Tải kết quả", "Download (.txt)", "下载结果（.txt）")}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>{t("In / Lưu PDF", "Print / PDF", "打印 / 保存 PDF")}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onHandoffToBoolean({
                    conceptLabel: activeConceptLabel,
                    populationLabel: activePopulationLabel,
                    contextLabel: activeContextLabel,
                    conceptTerms: enabledGroups.concept ? selectedConceptTerms : [],
                    populationTerms: enabledGroups.population ? selectedPopulationTerms : [],
                    contextTerms: enabledGroups.context ? selectedContextTerms : [],
                    subTerms: enabledGroups.sub ? selectedSubTerms : [],
                    subLabel: contextEntry?.subFeature
                      ? useEnData
                        ? contextEntry.subFeature.labelEn
                        : contextEntry.subFeature.labelVi
                      : undefined,
                    question: questionText,
                  })
                }
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer transition"
              >
                <span>{t("Tiếp tục với Boolean", "Continue in Boolean Lab", "前往 Boolean 实训台")}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {showCheckTips && (
            <ul className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-8">
              <li>
                {t(
                  "Kiểm tra mọi nhóm từ đồng nghĩa OR đều đã được bọc trong ngoặc đơn ( ).",
                  "Verify every OR synonym block is wrapped in parentheses.",
                  "确认每个 OR 同义词组块均已用圆括号 ( ) 括起。"
                )}
              </li>
              <li>
                {t(
                  "Đảm bảo 3–5 bài báo kinh điển bạn đã biết đều nằm trong kết quả trả về.",
                  "Check that at least 3–5 known seminal marketing papers appear in the hits.",
                  "核查已知的 3–5 篇领域经典营销文献是否均出现在检索结果中。"
                )}
              </li>
              <li>
                {t(
                  "Lưu lại nguyên văn chuỗi, CSDL, ngày chạy và số kết quả ở tab Nhật ký tìm kiếm của Boolean Lab.",
                  "Export the exact string, database name, run date, and hit count to Boolean Lab Tab 04.",
                  "将完整检索式、数据库名称、检索日期和命中数记录在 Boolean Lab 的检索日志中。"
                )}
              </li>
            </ul>
          )}
        </div>
      )}

      {/* Expandable Methodological Foundation */}
      <div className="no-print border-t border-slate-200 dark:border-slate-800 pt-6">
        <button
          type="button"
          onClick={() => setShowMethodFoundation((v) => !v)}
          className="w-full flex items-center justify-between text-left py-2 cursor-pointer"
        >
          <span className="font-serif font-bold text-lg text-slate-900 dark:text-white">
            {t(
              "Cơ sở phương pháp JBI, PCC & SPAR-4-SLR trong Marketing",
              "Methodological Foundation: JBI, PCC & SPAR-4-SLR in Marketing",
              "方法学基础：营销研究中的 JBI、PCC 与 SPAR-4-SLR"
            )}
          </span>
          {showMethodFoundation ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {showMethodFoundation && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400">01 · SCOPING & SLR</div>
              <h4 className="font-bold text-slate-900 dark:text-white">
                {t("Với nghiên cứu tổng quan", "Review transparency", "综述透明度")}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "Giao thức SPAR-4-SLR (Paul et al., 2021) yêu cầu quy trình thu thập, sàng lọc và tổng hợp minh bạch để bài tổng quan Marketing đạt chuẩn Q1.",
                  "Paul et al. (2021) SPAR-4-SLR stresses clear assembly, arrangement, and assessment protocols. Scoping reviews map conceptual evidence before narrow meta-analyses.",
                  "SPAR-4-SLR 协议（Paul et al., 2021）强调清晰透明的文献收集、整理与评估流程，确保营销系统综述达到 Q1 期刊标准。"
                )}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-purple-600 dark:text-purple-400">02 · PCC FORMULA</div>
              <h4 className="font-bold text-slate-900 dark:text-white">
                {t("Với công thức PCC", "Balanced query design", "均衡检索式设计")}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "Khác PICO của y khoa, PCC không ép phải có biến can thiệp/đối chứng nên rất phù hợp với các khái niệm Marketing như Tình yêu thương hiệu, eWOM hay Cá nhân hóa AI.",
                  "Unlike clinical PICO, PCC avoids forcing an intervention/comparator when researching constructs such as Brand Love, eWOM, or AI Personalization.",
                  "不同于医学领域的 PICO，PCC 不强制要求干预/对照组，因而高度契合品牌之爱、电子口碑（eWOM）与 AI 个性化等营销构念。"
                )}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-teal-600 dark:text-teal-400">03 · BIBLIOMETRICS</div>
              <h4 className="font-bold text-slate-900 dark:text-white">
                {t("Với trắc lượng thư mục", "Corpus integrity", "语料完整性")}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "Donthu et al. (2021) nhấn mạnh chất lượng bản đồ VOSviewer/Bibliometrix phụ thuộc trực tiếp vào độ chuẩn của chuỗi từ khóa Boolean đầu vào.",
                  "Donthu et al. (2021) caution that bibliometric maps are only as reliable as the search string: missing synonyms distort thematic clusters.",
                  "Donthu et al.（2021）指出，VOSviewer / Bibliometrix 图谱的可靠性直接取决于输入 Boolean 检索式的完备性，遗漏同义词会导致主题聚类失真。"
                )}
              </p>
            </div>
          </div>
        )}
      </div>
          </div>
        )}
      </section>
    </div>
  );
}
