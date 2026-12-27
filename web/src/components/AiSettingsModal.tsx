"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  ExternalLink,
  KeyRound,
  Loader2,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";
import { useAiConfig } from "@/lib/ai-config";
import {
  AI_HEADER_BASE_URL,
  AI_HEADER_KEY,
  AI_HEADER_MODE,
  AI_HEADER_MODEL,
  AI_HEADER_PROVIDER,
  AiProviderId,
  DEFAULT_MODELS,
} from "@/lib/ai-provider-client";
import { useLanguage, tx } from "@/lib/i18n";

interface ProviderMeta {
  id: AiProviderId;
  label: string;
  keyPlaceholder: string;
  docsUrl: string;
  docsLabel: string;
  models: { value: string; label: string }[];
}

const PROVIDERS: ProviderMeta[] = [
  {
    id: "gemini",
    label: "Google Gemini",
    keyPlaceholder: "AIzaSy...",
    docsUrl: "https://aistudio.google.com/apikey",
    docsLabel: "Google AI Studio",
    models: [
      { value: "gemini-2.5-flash", label: "gemini-2.5-flash (Fast · Recommended)" },
      { value: "gemini-2.5-pro", label: "gemini-2.5-pro (Deep reasoning)" },
      { value: "gemini-2.0-flash", label: "gemini-2.0-flash" },
    ],
  },
  {
    id: "openai",
    label: "OpenAI",
    keyPlaceholder: "sk-proj-...",
    docsUrl: "https://platform.openai.com/api-keys",
    docsLabel: "OpenAI Platform",
    models: [
      { value: "gpt-4o-mini", label: "gpt-4o-mini (Fast · Low cost)" },
      { value: "gpt-4.1-mini", label: "gpt-4.1-mini" },
      { value: "gpt-4o", label: "gpt-4o (High quality)" },
    ],
  },
  {
    id: "anthropic",
    label: "Anthropic Claude",
    keyPlaceholder: "sk-ant-...",
    docsUrl: "https://console.anthropic.com/settings/keys",
    docsLabel: "Anthropic Console",
    models: [
      { value: "claude-3-5-haiku-latest", label: "claude-3-5-haiku-latest (Fast)" },
      { value: "claude-sonnet-4-20250514", label: "claude-sonnet-4 (Deep analysis)" },
    ],
  },
  {
    id: "openai-compatible",
    label: "OpenAI-Compatible",
    keyPlaceholder: "sk-...",
    docsUrl: "https://openrouter.ai/keys",
    docsLabel: "DeepSeek / OpenRouter / Groq",
    models: [
      { value: "deepseek-chat", label: "deepseek-chat" },
      { value: "deepseek-reasoner", label: "deepseek-reasoner" },
      { value: "llama-3.3-70b-versatile", label: "llama-3.3-70b-versatile (Groq)" },
    ],
  },
];

export default function AiSettingsModal() {
  const { lang } = useLanguage();
  const {
    config,
    isSettingsOpen,
    closeSettings,
    updateConfig,
    clearApiKey,
  } = useAiConfig();

  const [draftMode, setDraftMode] = useState(config.mode);
  const [draftProvider, setDraftProvider] = useState<AiProviderId>(config.provider);
  const [draftApiKey, setDraftApiKey] = useState(config.apiKey);
  const [draftModel, setDraftModel] = useState(config.model);
  const [draftBaseUrl, setDraftBaseUrl] = useState(config.customBaseUrl);
  const [showKey, setShowKey] = useState(false);

  const [testing, setTesting] = useState(false);
  const [testState, setTestState] = useState<{
    type: "idle" | "ok" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const t = (vi: string, en: string, zh: string) => tx(lang, { vi, en, zh });

  useEffect(() => {
    if (isSettingsOpen) {
      setDraftMode(config.mode);
      setDraftProvider(config.provider);
      setDraftApiKey(config.apiKey);
      setDraftModel(config.model);
      setDraftBaseUrl(config.customBaseUrl);
      setShowKey(false);
      setTestState({ type: "idle", message: "" });
    }
  }, [isSettingsOpen, config]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSettings();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSettingsOpen, closeSettings]);

  if (!isSettingsOpen) return null;

  const activeProviderMeta =
    PROVIDERS.find((p) => p.id === draftProvider) ?? PROVIDERS[0];

  const handleSelectProvider = (nextProvider: AiProviderId) => {
    setDraftProvider(nextProvider);
    setDraftModel(DEFAULT_MODELS[nextProvider]);
    setTestState({ type: "idle", message: "" });
  };

  const handleSave = () => {
    updateConfig({
      mode: draftMode,
      provider: draftProvider,
      apiKey: draftApiKey.trim(),
      model: draftModel.trim() || DEFAULT_MODELS[draftProvider],
      customBaseUrl: draftBaseUrl.trim(),
    });
    closeSettings();
  };

  const handleTestKey = async () => {
    if (!draftApiKey.trim() || draftApiKey.trim().length < 8) {
      setTestState({
        type: "error",
        message: t(
          "Vui lòng nhập API Key hợp lệ trước khi kiểm tra.",
          "Please enter a valid API key before testing.",
          "请先输入有效的 API Key 再进行测试。"
        ),
      });
      return;
    }

    setTesting(true);
    setTestState({ type: "idle", message: "" });
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        [AI_HEADER_MODE]: "byok",
        [AI_HEADER_PROVIDER]: draftProvider,
        [AI_HEADER_KEY]: draftApiKey.trim(),
        [AI_HEADER_MODEL]: draftModel.trim() || DEFAULT_MODELS[draftProvider],
      };
      if (draftProvider === "openai-compatible" && draftBaseUrl.trim()) {
        headers[AI_HEADER_BASE_URL] = draftBaseUrl.trim();
      }
      const res = await fetch("/api/ai/test-key", {
        method: "POST",
        headers,
      });
      const data = await res.json();
      if (data?.success) {
        setTestState({
          type: "ok",
          message: t(
            `Kết nối thành công tới ${data.providerLabel} (${data.model}) trong ${data.latencyMs}ms.`,
            `Connected to ${data.providerLabel} (${data.model}) in ${data.latencyMs}ms.`,
            `已成功连接至 ${data.providerLabel} (${data.model})，耗时 ${data.latencyMs}ms。`
          ),
        });
      } else {
        setTestState({
          type: "error",
          message:
            data?.error ||
            t(
              "Không thể kết nối với API Key này.",
              "Could not connect with this API key.",
              "无法使用此 API Key 建立连接。"
            ),
        });
      }
    } catch {
      setTestState({
        type: "error",
        message: t(
          "Lỗi mạng khi kiểm tra kết nối.",
          "Network error while testing connection.",
          "测试连接时发生网络错误。"
        ),
      });
    } finally {
      setTesting(false);
    }
  };

  const handleClear = () => {
    clearApiKey();
    setDraftApiKey("");
    setDraftMode("algorithm");
    setTestState({ type: "idle", message: "" });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSettings();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <KeyRound size={18} />
            </div>
            <div>
              <h2
                id="ai-settings-title"
                className="font-serif font-bold text-base text-slate-900 dark:text-white"
              >
                {t(
                  "Cài đặt Bộ máy AI & API Key",
                  "AI Engine & API Key Settings",
                  "AI 引擎与 API Key 设置"
                )}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t(
                  "Chọn chạy bằng Thuật toán Website miễn phí hoặc gắn API Key AI cá nhân",
                  "Choose between the free Website Algorithm or your own AI API key",
                  "选择免费的网站内置算法，或配置您自己的 AI API Key"
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSettings}
            aria-label={t("Đóng", "Close", "关闭")}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* 2-Option Engine Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDraftMode("algorithm")}
              className={`text-left p-4 rounded-xl border-2 transition cursor-pointer ${
                draftMode === "algorithm"
                  ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/30"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Cpu size={16} className="text-blue-600 dark:text-blue-400" />
                  {t("1. Thuật toán Website", "1. Website Algorithm", "1. 网站内置算法")}
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                  {t("Miễn phí", "Free", "免费")}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "Bộ máy quy tắc học thuật nội bộ: phản hồi tức thì, không cần API key, không tốn phí, không gửi dữ liệu ra ngoài.",
                  "Built-in academic rule engine: instant results, no API key needed, zero cost, zero external data transfer.",
                  "内置学术规则引擎：即时响应、无需 API Key、零费用，不向外传输任何数据。"
                )}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setDraftMode("byok")}
              className={`text-left p-4 rounded-xl border-2 transition cursor-pointer ${
                draftMode === "byok"
                  ? "border-cyan-600 bg-cyan-50/70 dark:bg-cyan-950/30"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Sparkles size={16} className="text-cyan-600 dark:text-cyan-400" />
                  {t("2. API Key AI của tôi", "2. My AI API Key", "2. 我的 AI API Key")}
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300">
                  BYOK
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  "Dùng trực tiếp Gemini, OpenAI, Claude hoặc endpoint tương thích để phân tích sâu và chạy thử prompt ngay trên web.",
                  "Connect your own Gemini, OpenAI, Claude, or compatible endpoint for live LLM analysis and prompt execution.",
                  "直连您的 Gemini、OpenAI、Claude 或兼容接口，实时生成深度科研分析并运行 Prompt。"
                )}
              </p>
            </button>
          </div>

          {/* BYOK Configuration Form */}
          {draftMode === "byok" && (
            <div className="space-y-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              {/* Provider Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {t("Nhà cung cấp AI", "AI Provider", "AI 服务商")}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PROVIDERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectProvider(p.id)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer truncate ${
                        draftProvider === p.id
                          ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* API Key Input */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="byok-api-key-input"
                    className="text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    API Key ({activeProviderMeta.label})
                  </label>
                  <a
                    href={activeProviderMeta.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    <span>
                      {t("Lấy Key tại", "Get key at", "获取 Key:")}{" "}
                      {activeProviderMeta.docsLabel}
                    </span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <div className="relative flex items-center">
                  <input
                    id="byok-api-key-input"
                    type={showKey ? "text" : "password"}
                    value={draftApiKey}
                    onChange={(e) => {
                      setDraftApiKey(e.target.value);
                      setTestState({ type: "idle", message: "" });
                    }}
                    placeholder={activeProviderMeta.keyPlaceholder}
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full pr-20 pl-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <div className="absolute right-2 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setShowKey((s) => !s)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      title={
                        showKey
                          ? t("Ẩn Key", "Hide Key", "隐藏 Key")
                          : t("Hiện Key", "Show Key", "显示 Key")
                      }
                    >
                      {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    {draftApiKey && (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="p-1.5 rounded-md text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                        title={t("Xóa Key đã lưu", "Clear saved key", "清除已保存的 Key")}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Model & Custom Base URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="byok-model-input"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Model
                  </label>
                  {draftProvider !== "openai-compatible" ? (
                    <select
                      id="byok-model-input"
                      value={
                        activeProviderMeta.models.some((m) => m.value === draftModel)
                          ? draftModel
                          : activeProviderMeta.models[0].value
                      }
                      onChange={(e) => setDraftModel(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    >
                      {activeProviderMeta.models.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="byok-model-input"
                      type="text"
                      value={draftModel}
                      onChange={(e) => setDraftModel(e.target.value)}
                      placeholder="deepseek-chat / meta-llama/..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-slate-100"
                    />
                  )}
                </div>

                {draftProvider === "openai-compatible" ? (
                  <div>
                    <label
                      htmlFor="byok-base-url-input"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Base URL (HTTPS)
                    </label>
                    <input
                      id="byok-base-url-input"
                      type="url"
                      value={draftBaseUrl}
                      onChange={(e) => setDraftBaseUrl(e.target.value)}
                      placeholder="https://api.deepseek.com/v1"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-slate-100"
                    />
                  </div>
                ) : (
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={handleTestKey}
                      disabled={testing}
                      className="w-full py-2 px-3 rounded-lg border border-cyan-300 dark:border-cyan-700 bg-white dark:bg-slate-900 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {testing ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                      <span>
                        {testing
                          ? t("Đang kiểm tra...", "Testing...", "测试中...")
                          : t("Kiểm tra kết nối", "Test Connection", "测试连接")}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {draftProvider === "openai-compatible" && (
                <button
                  type="button"
                  onClick={handleTestKey}
                  disabled={testing}
                  className="w-full py-2 px-3 rounded-lg border border-cyan-300 dark:border-cyan-700 bg-white dark:bg-slate-900 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {testing ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={14} />
                  )}
                  <span>
                    {testing
                      ? t("Đang kiểm tra...", "Testing...", "测试中...")
                      : t("Kiểm tra kết nối", "Test Connection", "测试连接")}
                  </span>
                </button>
              )}

              {/* Test Status Banner */}
              {testState.type !== "idle" && (
                <div
                  className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
                    testState.type === "ok"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                      : "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800"
                  }`}
                >
                  {testState.type === "ok" ? (
                    <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                  )}
                  <span>{testState.message}</span>
                </div>
              )}
            </div>
          )}

          {/* Privacy Guarantee */}
          <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
            <ShieldCheck size={16} className="shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            <p className="leading-relaxed">
              {t(
                "Bảo mật tuyệt đối: API Key chỉ được lưu cục bộ trên trình duyệt của bạn (localStorage) và chỉ gửi trực tiếp khi bạn bấm chạy tính năng AI. Website không bao giờ lưu trữ hay ghi log API Key trên máy chủ.",
                "Privacy first: Your API key is stored locally in your browser (localStorage) only and transmitted solely when you trigger an AI request. The website never stores or logs your key on any server.",
                "隐私保护：您的 API Key 仅保存在本地浏览器 (localStorage) 中，且仅在您触发 AI 功能时通过加密连接转发。本网站绝不在服务器端存储或记录您的密钥。"
              )}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={closeSettings}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {t("Hủy", "Cancel", "取消")}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            {t("Lưu cài đặt", "Save Settings", "保存设置")}
          </button>
        </div>
      </div>
    </div>
  );
}
