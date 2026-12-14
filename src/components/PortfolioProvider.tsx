"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { MotionConfig } from "framer-motion";
import { personal } from "@/data/personal";
import { dispatchFocusSection } from "@/lib/focusEvents";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type PortfolioTheme } from "@/lib/theme";

export type { PortfolioTheme };
export type WorkbenchTabId = "capabilities" | "benchmarks" | "profiles" | "background";

const THEME_CHANGE_EVENT = "satvik-theme-change";

interface PortfolioContextValue {
  theme: PortfolioTheme;
  toggleTheme: () => void;
  setTheme: (next: PortfolioTheme) => void;
  activeTab: WorkbenchTabId;
  setActiveTab: (tab: WorkbenchTabId) => void;
  jumpToWorkbench: (tab?: WorkbenchTabId) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  copiedEmail: boolean;
  copyEmail: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const next: PortfolioTheme = event.newValue === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      onStoreChange();
    }
  };

  const handleCustom = () => onStoreChange();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, handleCustom);
  };
}

function getThemeSnapshot(): PortfolioTheme {
  if (typeof document === "undefined") {
    return DEFAULT_THEME;
  }
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): PortfolioTheme {
  return DEFAULT_THEME;
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const [activeTab, setActiveTab] = useState<WorkbenchTabId>("capabilities");
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  const setTheme = useCallback((next: PortfolioTheme) => {
    if (typeof document === "undefined") {
      return;
    }
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage access restriction errors
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const jumpToWorkbench = useCallback((tab?: WorkbenchTabId) => {
    if (tab) {
      setActiveTab(tab);
    }
    if (typeof document !== "undefined") {
      const target = document.getElementById("dossier");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    dispatchFocusSection({ sectionId: "dossier", tabId: tab });
  }, []);

  const copyEmail = useCallback(async () => {
    let copied = false;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(personal.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== "undefined") {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = personal.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2200);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      activeTab,
      setActiveTab,
      jumpToWorkbench,
      commandOpen,
      setCommandOpen,
      copiedEmail,
      copyEmail,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      activeTab,
      jumpToWorkbench,
      commandOpen,
      copiedEmail,
      copyEmail,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
