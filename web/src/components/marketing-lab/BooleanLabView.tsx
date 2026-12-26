"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Plus,
  X,
  Download,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  Info,
  Wand2,
  ClipboardList,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import {
  DatabaseSyntax,
  FieldScope,
  BooleanTopology,
  SearchLogEntry,
  HandoffPayload,
  BOOLEAN_OPERATORS,
  MKT_EXAMPLES,
  MKT_CONCEPTS,
  MKT_POPULATIONS,
  MKT_CONTEXTS,
  MKT_BOOLEAN_QUIZ,
  MKT_FIXIT_DRILLS,
  INITIAL_SEARCH_LOG,
  buildDatabaseQuery,
  transformTermVariant,
  generateSearchLogCsv,
  searchTermEntries,
} from "@/lib/marketing-lab-data";
import { ScreeningDoc } from "@/lib/marketing-lab-algorithms";
import BooleanLiveWorkbench from "@/components/marketing-lab/BooleanLiveWorkbench";

interface BooleanLabViewProps {
  languageMode: "vi" | "en";
  onToast: (msg: string) => void;
  handoffPayload: HandoffPayload | null;
  onClearHandoff: () => void;
  savedBooleanQuery?: string;
  onSaveBooleanQuery?: (q: string) => void;
  onLiveHitsRecorded?: (hits: number) => void;
  onSendToScreening?: (docs: ScreeningDoc[]) => void;
}

type BoolTab = 1 | 2 | 3 | 4 | 5;

const TONE_MAP = {
  blue: {
    card: "border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40",
    active: "ring-2 ring-blue-500 border-blue-500",
    badge: "bg-blue-600 text-white",
    text: "text-blue-700 dark:text-blue-300",
  },
  emerald: {
    card: "border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40",
    active: "ring-2 ring-emerald-500 border-emerald-500",
    badge: "bg-emerald-600 text-white",
    text: "text-emerald-700 dark:text-emerald-300",
  },
  rose: {
    card: "border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40",
    active: "ring-2 ring-rose-500 border-rose-500",
    badge: "bg-rose-600 text-white",
    text: "text-rose-700 dark:text-rose-300",
  },
  purple: {
    card: "border-purple-200 dark:border-purple-800 bg-purple-50/70 dark:bg-purple-950/40",
    active: "ring-2 ring-purple-500 border-purple-500",
    badge: "bg-purple-600 text-white",
    text: "text-purple-700 dark:text-purple-300",
  },
  teal: {
    card: "border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40",
    active: "ring-2 ring-teal-500 border-teal-500",
    badge: "bg-teal-600 text-white",
    text: "text-teal-700 dark:text-teal-300",
  },
  amber: {
    card: "border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40",
    active: "ring-2 ring-amber-500 border-amber-500",
    badge: "bg-amber-600 text-white",
    text: "text-amber-700 dark:text-amber-300",
  },
};

const PRESET_TOPICS = MKT_EXAMPLES.slice(0, 16);

export default function BooleanLabView({
  languageMode,
  onToast,
  handoffPayload,
  onClearHandoff,
  savedBooleanQuery = "",
  onSaveBooleanQuery,
  onLiveHitsRecorded,
  onSendToScreening,
}: BooleanLabViewProps) {
  const isEn = languageMode === "en";

  const [tab, setTab] = useState<BoolTab>(1);
  const [showIntroHistory, setShowIntroHistory] = useState(false);

  // Tab 01 state
  const [selectedOpId, setSelectedOpId] = useState("or");
  const [showAdvancedOps, setShowAdvancedOps] = useState(false);
  const [showOpNote, setShowOpNote] = useState(false);

  // Tab 02 state
  const [builderMode, setBuilderMode] = useState<"preset" | "custom">("preset");
  const [presetId, setPresetId] = useState(PRESET_TOPICS[0].id);
  const [groupALabel, setGroupALabel] = useState("Người xem livestream mua sắm");
  const [groupBLabel, setGroupBLabel] = useState("Mua sắm bốc đồng");
  const [groupCLabel, setGroupCLabel] = useState("Thương mại phát trực tiếp (Live Commerce)");
  const [groupDLabel, setGroupDLabel] = useState("Nhóm bổ sung");
  const [groupATerms, setGroupATerms] = useState<string[]>([
    '"livestream* viewer*"',
    '"live-streaming shopper*"',
  ]);
  const [groupBTerms, setGroupBTerms] = useState<string[]>([
    '"impulse buy*"',
    '"impulsive buying"',
  ]);
  const [groupCTerms, setGroupCTerms] = useState<string[]>([
    '"live commerce"',
    '"live-streaming commerce"',
  ]);
  const [groupDTerms, setGroupDTerms] = useState<string[]>([]);
  const [showGroupD, setShowGroupD] = useState(false);
  const [customSyn, setCustomSyn] = useState({ A: "", B: "", C: "", D: "" });
  const [dictSearch, setDictSearch] = useState({ A: "", B: "", C: "" });
  const [topology, setTopology] = useState<BooleanTopology>("A_AND_B_AND_C");
  const [showMoreTopologies, setShowMoreTopologies] = useState(false);
  const [db, setDb] = useState<DatabaseSyntax>("scopus");
  const [scope, setScope] = useState<FieldScope>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Tab 03 state (Variant tester)
  const [selectedVariantTarget, setSelectedVariantTarget] = useState<{
    group: "A" | "B" | "C";
    term: string;
  } | null>(null);
  const [variantMode, setVariantMode] = useState<
    "phrase" | "and_words" | "exact" | "wildcard" | "proximity"
  >("wildcard");
  const [variantHistory, setVariantHistory] = useState<{
    group: "A" | "B" | "C";
    oldTerm: string;
    newTerm: string;
  } | null>(null);

  // Tab 04 state (Search log)
  const [logRows, setLogRows] = useState<SearchLogEntry[]>(INITIAL_SEARCH_LOG);
  const [newLogReason, setNewLogReason] = useState("");
  const [newLogHits, setNewLogHits] = useState("");

  // Tab 05 state (Quiz & Fix-It)
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizChecked, setQuizChecked] = useState<Record<string, boolean>>({});
  const [showFixIt, setShowFixIt] = useState(false);
  const [fixInputs, setFixInputs] = useState<Record<string, string>>(() =>
    Object.fromEntries(MKT_FIXIT_DRILLS.map((d) => [d.id, d.brokenQuery]))
  );
  const [fixResults, setFixResults] = useState<
    Record<string, { ok: boolean; feedbackVi: string; feedbackEn: string }>
  >({});
  const [fixHintsOpen, setFixHintsOpen] = useState<Record<string, boolean>>({});
  const [fixSolutionOpen, setFixSolutionOpen] = useState<Record<string, boolean>>({});

  // Receive handoff from PCC Lab
  useEffect(() => {
    if (!handoffPayload) return;
    setBuilderMode("custom");
    setGroupALabel(handoffPayload.populationLabel || (isEn ? "Population" : "Đối tượng"));
    setGroupBLabel(handoffPayload.conceptLabel || (isEn ? "Concept" : "Khái niệm"));
    setGroupCLabel(handoffPayload.contextLabel || (isEn ? "Context" : "Bối cảnh"));
    setGroupATerms(handoffPayload.populationTerms);
    setGroupBTerms(handoffPayload.conceptTerms);
    setGroupCTerms(handoffPayload.contextTerms);
    if (handoffPayload.subTerms.length > 0) {
      setShowGroupD(true);
      setGroupDLabel(handoffPayload.subLabel || (isEn ? "Context modifier" : "Đặc trưng bối cảnh"));
      setGroupDTerms(handoffPayload.subTerms);
    }
    setTopology(
      handoffPayload.populationTerms.length > 0 && handoffPayload.contextTerms.length > 0
        ? "A_AND_B_AND_C"
        : "A_AND_B"
    );
    setTab(2);
    onToast(
      isEn
        ? "Imported keyword groups from PCC Lab!"
        : "Đã nạp bộ từ khóa từ PCC Lab sang Tab 02!"
    );
    onClearHandoff();
  }, [handoffPayload, isEn, onClearHandoff, onToast]);

  const applyPreset = (id: string) => {
    setPresetId(id);
    const ex = PRESET_TOPICS.find((x) => x.id === id);
    if (!ex) return;
    const p = MKT_POPULATIONS.find((x) => x.id === ex.populationId);
    const c = MKT_CONCEPTS.find((x) => x.id === ex.conceptId);
    const ctx = MKT_CONTEXTS.find((x) => x.id === ex.contextId);
    if (p) {
      setGroupALabel(isEn ? p.en : p.vi);
      setGroupATerms(p.terms.filter((t) => t.defaultSelected !== false).map((t) => t.term));
    }
    if (c) {
      setGroupBLabel(isEn ? c.en : c.vi);
      setGroupBTerms(c.terms.filter((t) => t.defaultSelected !== false).map((t) => t.term));
    }
    if (ctx) {
      setGroupCLabel(isEn ? ctx.en : ctx.vi);
      setGroupCTerms(ctx.terms.filter((t) => t.defaultSelected !== false).map((t) => t.term));
    }
    setTopology("A_AND_B_AND_C");
    onToast(isEn ? `Loaded preset: ${ex.titleEn}` : `Đã chọn chủ đề mẫu: ${ex.titleVi}`);
  };

  const liveQuery = useMemo(
    () =>
      buildDatabaseQuery(
        [
          { key: "A", label: groupALabel, terms: groupATerms, enabled: true },
          { key: "B", label: groupBLabel, terms: groupBTerms, enabled: true },
          { key: "C", label: groupCLabel, terms: groupCTerms, enabled: true },
          { key: "D", label: groupDLabel, terms: groupDTerms, enabled: showGroupD },
        ],
        topology,
        db,
        scope
      ),
    [groupALabel, groupATerms, groupBLabel, groupBTerms, groupCLabel, groupCTerms, groupDLabel, groupDTerms, showGroupD, topology, db, scope]
  );

  const plainExplanation = useMemo(() => {
    const map: Record<BooleanTopology, { vi: string; en: string }> = {
      A_AND_B: {
        vi: "Chỉ lấy bài chứa đồng thời cả nhóm A (Đối tượng) VÀ nhóm B (Khái niệm).",
        en: "Matches papers containing BOTH Group A AND Group B.",
      },
      A_OR_B: {
        vi: "Lấy bài có ít nhất một trong hai nhóm A HOẶC B (rộng hơn).",
        en: "Matches papers containing EITHER Group A OR Group B (broader).",
      },
      A_AND_B_AND_C: {
        vi: "Chỉ lấy bài chứa đồng thời cả 3 nhóm: A, B VÀ C (chặt chẽ, chuẩn PCC).",
        en: "Matches papers containing ALL three groups: A, B, AND C.",
      },
      A_ONLY: {
        vi: "Chỉ lọc theo nhóm A để đo độ lớn ban đầu của đối tượng.",
        en: "Filters solely by Group A to gauge baseline volume.",
      },
      A_OR_B_AND_C: {
        vi: "Lấy bài có (A HOẶC B) nhưng bắt buộc phải gắn với bối cảnh C.",
        en: "Matches (A OR B) only when paired with context C.",
      },
      A_OR_BC: {
        vi: "Lấy bài có A, HOẶC bài có đồng thời cả B lẫn C.",
        en: "Matches either A alone, OR the intersection of B AND C.",
      },
      AB_NOT_C: {
        vi: "Lấy bài chứa cả A VÀ B, nhưng LOẠI TRỪ các bài có nhóm C.",
        en: "Matches A AND B while EXCLUDING records matching C.",
      },
    };
    return isEn ? map[topology].en : map[topology].vi;
  }, [topology, isEn]);

  const copyText = (id: string, text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onToast(isEn ? "Copied!" : "Đã sao chép!");
    setTimeout(() => setCopiedId(null), 1600);
  };

  const addSynonym = (group: "A" | "B" | "C" | "D") => {
    const raw = customSyn[group].trim();
    if (!raw) return;
    const formatted = raw.includes(" ") && !raw.startsWith('"') ? `"${raw}"` : raw;
    if (group === "A") setGroupATerms((p) => (p.includes(formatted) ? p : [...p, formatted]));
    if (group === "B") setGroupBTerms((p) => (p.includes(formatted) ? p : [...p, formatted]));
    if (group === "C") setGroupCTerms((p) => (p.includes(formatted) ? p : [...p, formatted]));
    if (group === "D") setGroupDTerms((p) => (p.includes(formatted) ? p : [...p, formatted]));
    setCustomSyn((p) => ({ ...p, [group]: "" }));
  };

  const removeTerm = (group: "A" | "B" | "C" | "D", term: string) => {
    if (group === "A") setGroupATerms((p) => p.filter((x) => x !== term));
    if (group === "B") setGroupBTerms((p) => p.filter((x) => x !== term));
    if (group === "C") setGroupCTerms((p) => p.filter((x) => x !== term));
    if (group === "D") setGroupDTerms((p) => p.filter((x) => x !== term));
  };

  const activeOp = BOOLEAN_OPERATORS.find((o) => o.id === selectedOpId) || BOOLEAN_OPERATORS[0];

  // Tab 03 derived list of all active terms
  const allActiveTerms = useMemo(() => {
    const list: { group: "A" | "B" | "C"; term: string }[] = [];
    groupATerms.forEach((t) => list.push({ group: "A", term: t }));
    groupBTerms.forEach((t) => list.push({ group: "B", term: t }));
    groupCTerms.forEach((t) => list.push({ group: "C", term: t }));
    return list;
  }, [groupATerms, groupBTerms, groupCTerms]);

  const variantTarget = selectedVariantTarget || allActiveTerms[0] || null;
  const variantPreview = variantTarget
    ? transformTermVariant(variantTarget.term, variantMode, db)
    : "";

  const applyVariant = () => {
    if (!variantTarget || !variantPreview || variantPreview === variantTarget.term) return;
    const swap = (arr: string[]) =>
      arr.map((t) => (t === variantTarget.term ? variantPreview : t));
    if (variantTarget.group === "A") setGroupATerms(swap);
    if (variantTarget.group === "B") setGroupBTerms(swap);
    if (variantTarget.group === "C") setGroupCTerms(swap);
    setVariantHistory({
      group: variantTarget.group,
      oldTerm: variantTarget.term,
      newTerm: variantPreview,
    });
    setSelectedVariantTarget({ group: variantTarget.group, term: variantPreview });
    onToast(isEn ? "Applied syntax variant to query!" : "Đã áp dụng biến thể vào chuỗi!");
  };

  const undoVariant = () => {
    if (!variantHistory) return;
    const swap = (arr: string[]) =>
      arr.map((t) => (t === variantHistory.newTerm ? variantHistory.oldTerm : t));
    if (variantHistory.group === "A") setGroupATerms(swap);
    if (variantHistory.group === "B") setGroupBTerms(swap);
    if (variantHistory.group === "C") setGroupCTerms(swap);
    setSelectedVariantTarget({
      group: variantHistory.group,
      term: variantHistory.oldTerm,
    });
    setVariantHistory(null);
    onToast(isEn ? "Reverted previous term." : "Đã hoàn tác từ khóa.");
  };

  const handleAppendLog = () => {
    if (!liveQuery) {
      onToast(isEn ? "Build a query in Tab 02 first." : "Hãy tạo chuỗi ở Tab 02 trước.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const nextVer = `v1.${logRows.length}`;
    setLogRows((prev) => [
      ...prev,
      {
        id: `log-${Date.now()}`,
        version: nextVer,
        date: today,
        database: db,
        query: liveQuery,
        adjustment: isEn ? `Topology: ${topology}` : `Cấu trúc: ${topology} (${scope})`,
        reason: newLogReason.trim() || (isEn ? "Iterative refinement" : "Tinh chỉnh phạm vi"),
        hits: newLogHits.trim() || "—",
      },
    ]);
    setNewLogReason("");
    setNewLogHits("");
    onToast(isEn ? "Added query snapshot to log." : "Đã thêm phiên bản vào nhật ký!");
  };

  const handleDownloadCsv = () => {
    const csv = generateSearchLogCsv(logRows);
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "marketing-boolean-search-log.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const quizScore = MKT_BOOLEAN_QUIZ.filter(
    (q) => quizChecked[q.id] && quizAnswers[q.id] === q.correctId
  ).length;
  const fixScore = MKT_FIXIT_DRILLS.filter((d) => fixResults[d.id]?.ok).length;
  const currentQuiz = MKT_BOOLEAN_QUIZ[quizIndex];

  const renderGroupBuilderCard = (
    key: "A" | "B" | "C" | "D",
    label: string,
    terms: string[],
    accent: "blue" | "purple" | "teal" | "amber",
    entries?: typeof MKT_POPULATIONS
  ) => {
    const tone = TONE_MAP[accent];
    const searchVal = key === "D" ? "" : dictSearch[key];
    const matches =
      entries && searchVal.trim().length >= 2
        ? searchTermEntries(entries, searchVal).slice(0, 5)
        : [];

    return (
      <div className={`p-4 rounded-2xl border space-y-3 bg-white dark:bg-slate-900 ${accent === "blue" ? "border-blue-200 dark:border-blue-800/70" : accent === "purple" ? "border-purple-200 dark:border-purple-800/70" : accent === "teal" ? "border-teal-200 dark:border-teal-800/70" : "border-amber-200 dark:border-amber-800/70"}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-6 h-6 rounded-md font-mono font-bold text-xs flex items-center justify-center shrink-0 ${tone.badge}`}>
              {key}
            </span>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{label}</h4>
          </div>
          {key === "D" && (
            <button
              type="button"
              onClick={() => {
                setShowGroupD(false);
                setGroupDTerms([]);
              }}
              className="text-slate-400 hover:text-rose-500 cursor-pointer"
              aria-label="Remove group D"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {entries && key !== "D" && (
          <div className="relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setDictSearch((p) => ({ ...p, [key]: e.target.value }))}
              placeholder={isEn ? "Search Marketing dictionary..." : "Tìm nhanh trong từ điển..."}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
            />
            {matches.length > 0 && (
              <div className="absolute z-20 left-0 right-0 mt-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {matches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      const defaults = m.terms.filter((t) => t.defaultSelected !== false).map((t) => t.term);
                      if (key === "A") {
                        setGroupALabel(isEn ? m.en : m.vi);
                        setGroupATerms(defaults);
                      } else if (key === "B") {
                        setGroupBLabel(isEn ? m.en : m.vi);
                        setGroupBTerms(defaults);
                      } else {
                        setGroupCLabel(isEn ? m.en : m.vi);
                        setGroupCTerms(defaults);
                      }
                      setDictSearch((p) => ({ ...p, [key]: "" }));
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <div className="font-semibold text-slate-900 dark:text-white">{isEn ? m.en : m.vi}</div>
                    <div className="text-[11px] text-slate-500">{m.terms.map((t) => t.term).join(", ")}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {terms.map((term) => (
            <span
              key={term}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono font-semibold ${tone.badge}`}
            >
              {term}
              <button
                type="button"
                onClick={() => removeTerm(key, term)}
                className="opacity-80 hover:opacity-100 cursor-pointer"
                aria-label={`Remove ${term}`}
              >
                <X size={12} />
              </button>
            </span>
          ))}
          {terms.length === 0 && (
            <span className="text-xs italic text-slate-400">
              {isEn ? "No terms yet" : "Chưa có từ khóa"}
            </span>
          )}
        </div>

        <div className="flex gap-1.5">
          <input
            type="text"
            value={customSyn[key]}
            onChange={(e) => setCustomSyn((p) => ({ ...p, [key]: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSynonym(key);
              }
            }}
            placeholder={isEn ? "Add English synonym..." : "Thêm từ đồng nghĩa tiếng Anh..."}
            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => addSynonym(key)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Algorithmic Boolean AST Linter + Live OpenAlex Sandbox */}
      <BooleanLiveWorkbench
        languageMode={languageMode}
        queryText={savedBooleanQuery || liveQuery}
        onChangeQueryText={(q) => onSaveBooleanQuery?.(q)}
        targetDb={db}
        onSyncFromBuilder={() => {
          onSaveBooleanQuery?.(liveQuery);
          onToast(
            isEn
              ? "Synced query from Boolean Builder!"
              : "Đã đồng bộ chuỗi từ Boolean Builder!"
          );
        }}
        onLiveHitsRecorded={onLiveHitsRecorded}
        onSendToScreening={onSendToScreening}
        onToast={onToast}
      />

      {/* Compact Hero */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white border border-slate-800 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-teal-400 font-bold">
            {isEn ? "Boolean Lab · Marketing Search Workshop" : "Boolean Lab · Hiểu toán tử, tìm đúng phạm vi"}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
            {isEn ? "Master operators. Target the right literature." : "Hiểu toán tử. Tìm đúng phạm vi Marketing."}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isEn
              ? "Practice OR / AND / NOT, test wildcards and proximity operators, maintain a PRISMA-S search log, and validate your skills with a 10-question quiz."
              : "Thực hành OR / AND / NOT, thử nghiệm ký tự đại diện và khoảng cách từ, lưu nhật ký tìm kiếm chuẩn PRISMA-S và tự kiểm tra kiến thức."}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowIntroHistory((v) => !v)}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 cursor-pointer transition"
          >
            {isEn ? "What is Boolean?" : "Boolean dùng để làm gì?"}
          </button>
          <button
            type="button"
            onClick={() => setTab(2)}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <span>{isEn ? "Start building" : "Bắt đầu thực hành"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {showIntroHistory && (
        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/70 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">
            {isEn ? "Foundations (George Boole & PRISMA-S):" : "Nền tảng của cách tìm (George Boole & PRISMA-S):"}
          </strong>{" "}
          {isEn
            ? "Boolean logic lets Scopus and Web of Science evaluate exact set relationships (union, intersection, exclusion). Documenting every Boolean revision follows PRISMA-S reproducibility standards."
            : "Logic đại số của George Boole (1854) giúp Scopus và Web of Science tính toán chính xác phép hợp (OR), phép giao (AND) và phép loại trừ (NOT). Ghi lại đầy đủ các phiên bản chuỗi là yêu cầu bắt buộc của PRISMA-S."}
        </div>
      )}

      {/* 5-Tab Bar */}
      <div
        role="tablist"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
      >
        {[
          { id: 1 as BoolTab, code: "01", vi: "Hiểu toán tử", en: "Operators" },
          { id: 2 as BoolTab, code: "02", vi: "Ghép từ khóa", en: "Query Builder" },
          { id: 3 as BoolTab, code: "03", vi: "Thử biến thể", en: "Variants" },
          { id: 4 as BoolTab, code: "04", vi: "Nhật ký tìm kiếm", en: "Search Log" },
          { id: 5 as BoolTab, code: "05", vi: "Tự kiểm tra", en: "Self-Check" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer ${
                active
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full font-mono text-[11px] font-bold flex items-center justify-center shrink-0 ${
                  active ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                {item.code}
              </span>
              <span className="truncate">{isEn ? item.en : item.vi}</span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 01: OPERATORS ================= */}
      {tab === 1 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BOOLEAN_OPERATORS.filter((o) => o.group === "core").map((op) => {
              const t = TONE_MAP[op.tone];
              const isSelected = op.id === activeOp.id;
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => {
                    setSelectedOpId(op.id);
                    setShowOpNote(false);
                  }}
                  className={`text-left p-5 rounded-2xl border transition cursor-pointer ${t.card} ${isSelected ? t.active : "hover:shadow-sm"}`}
                >
                  <span className={`inline-block px-3 py-1 rounded-lg font-mono font-bold text-base mb-3 ${t.badge}`}>
                    {op.symbol}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {isEn ? op.nameEn : op.nameVi}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {isEn ? op.shortEn : op.shortVi}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Advanced syntax toggle */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setShowAdvancedOps((v) => !v)}
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
            >
              <Sparkles size={15} className="text-purple-500" />
              <span>
                {isEn
                  ? "Parentheses, quotes & advanced syntax (6)"
                  : "Ngoặc, cụm từ và ký hiệu nâng cao (6)"}
              </span>
              {showAdvancedOps ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {showAdvancedOps && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {BOOLEAN_OPERATORS.filter((o) => o.group === "advanced").map((op) => {
                  const t = TONE_MAP[op.tone];
                  const isSelected = op.id === activeOp.id;
                  return (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => {
                        setSelectedOpId(op.id);
                        setShowOpNote(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition cursor-pointer ${t.card} ${isSelected ? t.active : "hover:shadow-sm"}`}
                    >
                      <span className={`inline-block px-2.5 py-0.5 rounded font-mono font-bold text-xs mb-2 ${t.badge}`}>
                        {op.symbol}
                      </span>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {isEn ? op.nameEn : op.nameVi}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {isEn ? op.shortEn : op.shortVi}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Detail Article */}
          <article className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg font-mono font-bold text-sm ${TONE_MAP[activeOp.tone].badge}`}>
                  {activeOp.symbol}
                </span>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {isEn ? activeOp.nameEn : activeOp.nameVi}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTab(2)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{isEn ? "Practice combining" : "Thực hành kết hợp"}</span>
                <ArrowRight size={13} />
              </button>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {isEn ? activeOp.meaningEn : activeOp.meaningVi}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                <div className="text-[10px] uppercase tracking-wider text-teal-400 mb-1">Scopus</div>
                <code>{activeOp.exampleScopus}</code>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                <div className="text-[10px] uppercase tracking-wider text-blue-400 mb-1">Web of Science</div>
                <code>{activeOp.exampleWos}</code>
              </div>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setShowOpNote((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 cursor-pointer"
              >
                <AlertTriangle size={14} />
                <span>{isEn ? "Important caution" : "Điều cần lưu ý"}</span>
                {showOpNote ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
              {showOpNote && (
                <p className="mt-2 text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 p-3 rounded-lg border border-amber-200 dark:border-amber-800/70">
                  {isEn ? activeOp.noteEn : activeOp.noteVi}
                </p>
              )}
            </div>
          </article>
        </div>
      )}

      {/* ================= TAB 02: QUERY BUILDER ================= */}
      {tab === 2 && (
        <div className="space-y-5">
          {/* Mode & Preset Picker */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBuilderMode("preset")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  builderMode === "preset" ? "bg-blue-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {isEn ? "Sample Marketing topic" : "Thử chủ đề mẫu"}
              </button>
              <button
                type="button"
                onClick={() => setBuilderMode("custom")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  builderMode === "custom" ? "bg-purple-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {isEn ? "Use my own topic" : "Dùng chủ đề của tôi"}
              </button>
            </div>
            {builderMode === "preset" && (
              <select
                value={presetId}
                onChange={(e) => applyPreset(e.target.value)}
                aria-label="Choose Marketing preset topic"
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
              >
                {PRESET_TOPICS.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {isEn ? ex.titleEn : ex.titleVi}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Concept Groups Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {renderGroupBuilderCard("A", groupALabel, groupATerms, "blue", MKT_POPULATIONS)}
            {renderGroupBuilderCard("B", groupBLabel, groupBTerms, "purple", MKT_CONCEPTS)}
            {renderGroupBuilderCard("C", groupCLabel, groupCTerms, "teal", MKT_CONTEXTS)}
          </div>

          {showGroupD ? (
            renderGroupBuilderCard("D", groupDLabel, groupDTerms, "amber")
          ) : (
            <button
              type="button"
              onClick={() => setShowGroupD(true)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus size={14} />
              <span>{isEn ? "Add an extra required group (D)" : "Thêm một ý bắt buộc (Nhóm D)"}</span>
            </button>
          )}

          {/* Topology Selector */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
              {isEn ? "Group Relationship Topology" : "Đổi quan hệ giữa các nhóm"}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "A_AND_B" as BooleanTopology, label: "A AND B" },
                { id: "A_OR_B" as BooleanTopology, label: "A OR B" },
                { id: "A_AND_B_AND_C" as BooleanTopology, label: "A AND B AND C" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTopology(item.id)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold border transition cursor-pointer ${
                    topology === item.id
                      ? "bg-slate-900 dark:bg-blue-600 text-white border-transparent"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowMoreTopologies((v) => !v)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer flex items-center gap-1"
              >
                <span>{isEn ? "More & exclusions" : "Cấu trúc khác & loại trừ"}</span>
                {showMoreTopologies ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
            </div>
            {showMoreTopologies && (
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { id: "A_ONLY" as BooleanTopology, label: "A" },
                  { id: "A_OR_B_AND_C" as BooleanTopology, label: "(A OR B) AND C" },
                  { id: "A_OR_BC" as BooleanTopology, label: "A OR (B AND C)" },
                  { id: "AB_NOT_C" as BooleanTopology, label: "(A AND B) NOT C" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopology(item.id)}
                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold border transition cursor-pointer ${
                      topology === item.id
                        ? "bg-rose-600 text-white border-transparent"
                        : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Live Query Output */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-teal-400 font-bold">
                {isEn ? "Live English Search String" : "Chuỗi tiếng Anh đang tạo"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setDb("scopus")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${db === "scopus" ? "bg-teal-600 text-white" : "text-slate-300"}`}
                  >
                    Scopus
                  </button>
                  <button
                    type="button"
                    onClick={() => setDb("wos")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${db === "wos" ? "bg-blue-600 text-white" : "text-slate-300"}`}
                  >
                    WoS
                  </button>
                </div>
                <div className="flex rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setScope("all")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${scope === "all" ? "bg-slate-600 text-white" : "text-slate-300"}`}
                  >
                    {isEn ? "Title-Abs-Key" : "Tiêu đề, tóm tắt, từ khóa"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScope("title")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer ${scope === "title" ? "bg-slate-600 text-white" : "text-slate-300"}`}
                  >
                    {isEn ? "Title only" : "Chỉ tiêu đề"}
                  </button>
                </div>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-black/50 border border-slate-800 text-xs sm:text-sm font-mono text-emerald-300 whitespace-pre-wrap break-words">
              {liveQuery || "(Add at least one term)"}
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-300 flex items-center gap-1.5">
                <Info size={14} className="text-teal-400 shrink-0" />
                <span>{plainExplanation}</span>
              </p>
              <button
                type="button"
                onClick={() => copyText("live", liveQuery)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === "live" ? <Check size={14} /> : <Copy size={14} />}
                <span>{isEn ? "Copy query" : "Sao chép chuỗi"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 03: VARIANT TESTER ================= */}
      {tab === 3 && (
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Wand2 size={18} className="text-amber-500" />
              <span>{isEn ? "Syntax Variant Transformer" : "Thử nghiệm biến thể từ khóa"}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isEn
                ? "Pick any active keyword from Tab 02 and preview how quotes, truncation (*), or proximity (W/3 · NEAR/3) transform it."
                : "Chọn một từ khóa đang có ở Tab 02 để xem trước khi chuyển sang cụm từ chính xác, cắt gốc từ (*) hoặc toán tử khoảng cách."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {allActiveTerms.map((item) => {
              const active =
                variantTarget?.group === item.group && variantTarget?.term === item.term;
              return (
                <button
                  key={`${item.group}-${item.term}`}
                  type="button"
                  onClick={() => setSelectedVariantTarget(item)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${
                    active
                      ? "bg-amber-500 text-white border-amber-500 font-bold"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  [{item.group}] {item.term}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { id: "phrase" as const, vi: "Cụm từ", en: "Phrase" },
              { id: "and_words" as const, vi: "Tách AND", en: "Split AND" },
              { id: "exact" as const, vi: "Khớp tuyệt đối", en: "Exact" },
              { id: "wildcard" as const, vi: "Cắt gốc *", en: "Wildcard *" },
              { id: "proximity" as const, vi: "Khoảng cách", en: "Proximity" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setVariantMode(m.id)}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  variantMode === m.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {isEn ? m.en : m.vi}
              </button>
            ))}
          </div>

          {variantTarget && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-mono uppercase text-slate-500 mb-1">
                  {isEn ? "Current term" : "Cách tìm hiện tại"}
                </div>
                <code className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                  {variantTarget.term}
                </code>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                <div className="text-[11px] font-mono uppercase text-amber-700 dark:text-amber-300 mb-1">
                  {isEn ? "Preview variant" : "Cách tìm dự kiến"} ({db.toUpperCase()})
                </div>
                <code className="text-sm font-mono font-bold text-amber-900 dark:text-amber-100">
                  {variantPreview}
                </code>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={applyVariant}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
            >
              {isEn ? "Apply to query" : "Áp dụng vào chuỗi"}
            </button>
            {variantHistory && (
              <button
                type="button"
                onClick={undoVariant}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>{isEn ? "Undo" : "Hoàn tác"}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 04: SEARCH LOG ================= */}
      {tab === 4 && (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ClipboardList size={18} className="text-teal-600 dark:text-teal-400" />
                  <span>{isEn ? "PRISMA-S Search Log" : "Nhật ký tìm kiếm (PRISMA-S)"}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isEn
                    ? "Track every query revision, rationale, and hit count for peer-review reproducibility."
                    : "Lưu lịch sử tinh chỉnh chuỗi, lý do và số lượng bài trả về để đảm bảo minh bạch khi gửi bài."}
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={14} />
                <span>{isEn ? "Export CSV" : "Tải nhật ký CSV"}</span>
              </button>
            </div>

            {/* Append Current Query */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {isEn ? "Log your current live query from Tab 02:" : "Ghi nhận chuỗi hiện tại từ Tab 02:"}
              </div>
              <code className="block text-[11px] font-mono text-emerald-700 dark:text-emerald-300 break-words">
                {liveQuery || "(Chưa có chuỗi)"}
              </code>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newLogReason}
                  onChange={(e) => setNewLogReason(e.target.value)}
                  placeholder={isEn ? "Reason for adjustment..." : "Lý do điều chỉnh..."}
                  className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newLogHits}
                    onChange={(e) => setNewLogHits(e.target.value)}
                    placeholder={isEn ? "Hit count" : "Số kết quả"}
                    className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAppendLog}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isEn ? "Save" : "Lưu dòng"}
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-3 font-semibold">{isEn ? "Version" : "Phiên bản"}</th>
                    <th className="py-2 pr-3 font-semibold">{isEn ? "Date / DB" : "Ngày / CSDL"}</th>
                    <th className="py-2 pr-3 font-semibold">{isEn ? "Adjustment" : "Điều chỉnh"}</th>
                    <th className="py-2 pr-3 font-semibold">{isEn ? "Reason" : "Lý do"}</th>
                    <th className="py-2 font-semibold">{isEn ? "Hits" : "Kết quả"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {logRows.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 pr-3 font-mono font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                        {row.version}
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap text-slate-600 dark:text-slate-400">
                        <div>{row.date}</div>
                        <div className="font-mono text-[10px] uppercase">{row.database}</div>
                      </td>
                      <td className="py-3 pr-3 text-slate-800 dark:text-slate-200">
                        <div className="font-medium">{row.adjustment}</div>
                        <code className="text-[10px] font-mono text-slate-500 block mt-0.5 break-all max-w-md">
                          {row.query}
                        </code>
                      </td>
                      <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{row.reason}</td>
                      <td className="py-3 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        {row.hits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 05: SELF-CHECK QUIZ ================= */}
      {tab === 5 && (
        <div className="space-y-5">
          {/* 10-Question Quiz */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {isEn ? "10-Question Marketing Boolean Quiz" : "Trắc nghiệm nhanh Boolean Marketing (10 câu)"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isEn ? `Question ${quizIndex + 1} / ${MKT_BOOLEAN_QUIZ.length}` : `Câu ${quizIndex + 1} / ${MKT_BOOLEAN_QUIZ.length}`}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {quizScore} / {MKT_BOOLEAN_QUIZ.length} {isEn ? "correct" : "câu đúng"}
              </span>
            </div>

            <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
              {isEn ? currentQuiz.promptEn : currentQuiz.promptVi}
            </p>

            <div className="space-y-2">
              {currentQuiz.options.map((opt) => {
                const chosen = quizAnswers[currentQuiz.id] === opt.id;
                const checked = quizChecked[currentQuiz.id];
                const isRight = opt.id === currentQuiz.correctId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setQuizAnswers((p) => ({ ...p, [currentQuiz.id]: opt.id }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer flex items-center justify-between ${
                      checked
                        ? isRight
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100"
                          : chosen
                            ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100"
                            : "border-slate-200 dark:border-slate-800 opacity-60"
                        : chosen
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100"
                          : "border-slate-200 dark:border-slate-700 hover:border-blue-300"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {checked && isRight && <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />}
                    {checked && chosen && !isRight && <XCircle size={16} className="text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {quizChecked[currentQuiz.id] && (
              <div
                className={`p-3.5 rounded-xl text-xs sm:text-sm border ${
                  quizAnswers[currentQuiz.id] === currentQuiz.correctId
                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100"
                    : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100"
                }`}
              >
                {isEn ? currentQuiz.explanationEn : currentQuiz.explanationVi}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={quizIndex === 0}
                  onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  ← {isEn ? "Prev" : "Câu trước"}
                </button>
                <button
                  type="button"
                  disabled={quizIndex === MKT_BOOLEAN_QUIZ.length - 1}
                  onClick={() => setQuizIndex((i) => Math.min(MKT_BOOLEAN_QUIZ.length - 1, i + 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  {isEn ? "Next" : "Câu tiếp"} →
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizChecked({});
                    setQuizIndex(0);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  {isEn ? "Reset quiz" : "Làm lại 10 câu"}
                </button>
                <button
                  type="button"
                  disabled={!quizAnswers[currentQuiz.id]}
                  onClick={() =>
                    setQuizChecked((p) => ({ ...p, [currentQuiz.id]: true }))
                  }
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  {isEn ? "Check answer" : "Kiểm tra"}
                </button>
              </div>
            </div>
          </div>

          {/* 3-Item Syntax Repair Drill */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <button
              type="button"
              onClick={() => setShowFixIt((v) => !v)}
              className="w-full flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {isEn ? "Hands-on: Fix 3 broken Boolean strings" : "Thực hành sửa 3 chuỗi lỗi"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {fixScore} / {MKT_FIXIT_DRILLS.length} {isEn ? "strings fixed" : "chuỗi đã sửa đúng"}
                </p>
              </div>
              {showFixIt ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {showFixIt && (
              <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                {MKT_FIXIT_DRILLS.map((drill) => {
                  const res = fixResults[drill.id];
                  return (
                    <div
                      key={drill.id}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5"
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {isEn ? drill.titleEn : drill.titleVi}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {isEn ? drill.promptEn : drill.promptVi}
                      </p>
                      <input
                        type="text"
                        value={fixInputs[drill.id] || ""}
                        onChange={(e) =>
                          setFixInputs((p) => ({ ...p, [drill.id]: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs text-slate-900 dark:text-white"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setFixResults((p) => ({
                              ...p,
                              [drill.id]: drill.validate(fixInputs[drill.id] || ""),
                            }))
                          }
                          className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          {isEn ? "Verify string" : "Kiểm tra chuỗi"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFixHintsOpen((p) => ({ ...p, [drill.id]: !p[drill.id] }))
                          }
                          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
                        >
                          {isEn ? "Hint" : "Gợi ý"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFixSolutionOpen((p) => ({ ...p, [drill.id]: !p[drill.id] }))
                          }
                          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
                        >
                          {isEn ? "Model answer" : "Một cách sửa"}
                        </button>
                      </div>
                      {fixHintsOpen[drill.id] && (
                        <p className="text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-lg">
                          💡 {isEn ? drill.hintEn : drill.hintVi}
                        </p>
                      )}
                      {fixSolutionOpen[drill.id] && (
                        <code className="block text-xs font-mono text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 p-2.5 rounded-lg">
                          {drill.modelSolution}
                        </code>
                      )}
                      {res && (
                        <div
                          className={`p-2.5 rounded-lg text-xs font-medium ${
                            res.ok
                              ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200"
                              : "bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200"
                          }`}
                        >
                          {isEn ? res.feedbackEn : res.feedbackVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
