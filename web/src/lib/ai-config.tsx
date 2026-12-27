"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AI_HEADER_BASE_URL,
  AI_HEADER_KEY,
  AI_HEADER_MODE,
  AI_HEADER_MODEL,
  AI_HEADER_PROVIDER,
  AiEngineMode,
  AiProviderId,
  DEFAULT_MODELS,
} from "@/lib/ai-provider-client";
import AiSettingsModal from "@/components/AiSettingsModal";

export interface UserAiConfig {
  mode: AiEngineMode;
  provider: AiProviderId;
  apiKey: string;
  model: string;
  customBaseUrl: string;
}

const STORAGE_KEY = "rv_ai_config_v1";

const DEFAULT_CONFIG: UserAiConfig = {
  mode: "algorithm",
  provider: "gemini",
  apiKey: "",
  model: DEFAULT_MODELS.gemini,
  customBaseUrl: "",
};

export interface AiConfigContextValue {
  config: UserAiConfig;
  hydrated: boolean;
  isByokReady: boolean;
  isSettingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  setMode: (mode: AiEngineMode) => void;
  updateConfig: (patch: Partial<UserAiConfig>) => void;
  clearApiKey: () => void;
  buildAiHeaders: () => Record<string, string>;
}

const AiConfigContext = createContext<AiConfigContextValue | null>(null);

function safeLoadConfig(): UserAiConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<UserAiConfig>;
    const provider: AiProviderId =
      parsed.provider === "openai" ||
      parsed.provider === "anthropic" ||
      parsed.provider === "openai-compatible"
        ? parsed.provider
        : "gemini";
    return {
      mode: parsed.mode === "byok" ? "byok" : "algorithm",
      provider,
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
      model:
        typeof parsed.model === "string" && parsed.model.trim()
          ? parsed.model.trim()
          : DEFAULT_MODELS[provider],
      customBaseUrl:
        typeof parsed.customBaseUrl === "string" ? parsed.customBaseUrl : "",
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function AiConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<UserAiConfig>(DEFAULT_CONFIG);
  const [hydrated, setHydrated] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    setConfig(safeLoadConfig());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: UserAiConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, []);

  const setMode = useCallback(
    (mode: AiEngineMode) => {
      setConfig((prev) => {
        const next: UserAiConfig = { ...prev, mode };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const updateConfig = useCallback(
    (patch: Partial<UserAiConfig>) => {
      setConfig((prev) => {
        const nextProvider = patch.provider ?? prev.provider;
        const providerChanged = patch.provider && patch.provider !== prev.provider;
        const next: UserAiConfig = {
          ...prev,
          ...patch,
          model:
            patch.model !== undefined
              ? patch.model
              : providerChanged
                ? DEFAULT_MODELS[nextProvider]
                : prev.model,
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const clearApiKey = useCallback(() => {
    persist({
      ...config,
      apiKey: "",
      mode: "algorithm",
    });
  }, [config, persist]);

  const isByokReady = config.mode === "byok" && config.apiKey.trim().length >= 8;

  const buildAiHeaders = useCallback((): Record<string, string> => {
    if (config.mode !== "byok") {
      return { [AI_HEADER_MODE]: "algorithm" };
    }
    const headers: Record<string, string> = {
      [AI_HEADER_MODE]: "byok",
      [AI_HEADER_PROVIDER]: config.provider,
      [AI_HEADER_KEY]: config.apiKey.trim(),
      [AI_HEADER_MODEL]: config.model.trim() || DEFAULT_MODELS[config.provider],
    };
    if (config.provider === "openai-compatible" && config.customBaseUrl.trim()) {
      headers[AI_HEADER_BASE_URL] = config.customBaseUrl.trim();
    }
    return headers;
  }, [config]);

  const value = useMemo<AiConfigContextValue>(
    () => ({
      config,
      hydrated,
      isByokReady,
      isSettingsOpen,
      openSettings: () => setIsSettingsOpen(true),
      closeSettings: () => setIsSettingsOpen(false),
      setMode,
      updateConfig,
      clearApiKey,
      buildAiHeaders,
    }),
    [
      config,
      hydrated,
      isByokReady,
      isSettingsOpen,
      setMode,
      updateConfig,
      clearApiKey,
      buildAiHeaders,
    ]
  );

  return (
    <AiConfigContext.Provider value={value}>
      {children}
      <AiSettingsModal />
    </AiConfigContext.Provider>
  );
}

export function useAiConfig(): AiConfigContextValue {
  const ctx = useContext(AiConfigContext);
  if (!ctx) {
    throw new Error("useAiConfig must be used inside AiConfigProvider");
  }
  return ctx;
}
