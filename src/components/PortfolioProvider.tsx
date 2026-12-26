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
import dynamic from "next/dynamic";
import { LazyMotion, MotionConfig } from "framer-motion";
import { Check } from "lucide-react";
import { personal } from "@/data/personal";
import { dispatchFocusSection } from "@/lib/focusEvents";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type PortfolioTheme } from "@/lib/theme";

export type { PortfolioTheme };
export type WorkbenchTabId = "capabilities" | "benchmarks" | "profiles" | "background";

const VALID_TABS: readonly WorkbenchTabId[] = [
  "capabilities",
  "benchmarks",
  "profiles",
  "background",
];

function isValidTab(value: string | null): value is WorkbenchTabId {
  return value !== null && (VALID_TABS as readonly string[]).includes(value);
}

const THEME_CHANGE_EVENT = "satvik-theme-change";

const loadMotionFeatures = () =>
  import("@/lib/motionFeatures").then((mod) => mod.default);

const LazyCommandPalette = dynamic(
  () => import("./CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

function getPreferredScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") {
    return "auto";
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

interface PortfolioContextValue {
  theme: PortfolioTheme;
  toggleTheme: () => void;
  setTheme: (next: PortfolioTheme) => void;
  activeTab: WorkbenchTabId;
  setActiveTab: (tab: WorkbenchTabId) => void;
  jumpToWorkbench: (tab?: WorkbenchTabId) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  preloadCommandPalette: () => void;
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

function syncTabUrlParam(tab: WorkbenchTabId): void {
  if (typeof window === "undefined") {
    return;
  }
  const url = new URL(window.location.href);
  if (url.pathname !== "/") {
    return;
  }
  url.searchParams.set("tab", tab);
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl !== currentUrl) {
    window.history.replaceState(null, "", nextUrl);
  }
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const [activeTab, setActiveTabState] = useState<WorkbenchTabId>("capabilities");
  const [commandOpen, setCommandOpenState] = useState<boolean>(false);
  const [hasOpenedCommand, setHasOpenedCommand] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);
  const preloadedRef = useRef<boolean>(false);

  const setActiveTab = useCallback((tab: WorkbenchTabId) => {
    setActiveTabState(tab);
    syncTabUrlParam(tab);
  }, []);

  const setCommandOpen: React.Dispatch<React.SetStateAction<boolean>> = useCallback(
    (value) => {
      setCommandOpenState((prev) => {
        const next = typeof value === "function" ? value(prev) : value;
        if (next) {
          setHasOpenedCommand(true);
        }
        return next;
      });
    },
    []
  );

  const preloadCommandPalette = useCallback(() => {
    if (preloadedRef.current) {
      return;
    }
    preloadedRef.current = true;
    void import("./CommandPalette");
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      const param = new URLSearchParams(window.location.search).get("tab");
      if (isValidTab(param)) {
        setActiveTabState(param);
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, []);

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

  const jumpToWorkbench = useCallback(
    (tab?: WorkbenchTabId) => {
      if (tab) {
        setActiveTab(tab);
      }
      if (typeof document !== "undefined") {
        const target = document.getElementById("dossier");
        if (target) {
          target.scrollIntoView({
            behavior: getPreferredScrollBehavior(),
            block: "start",
          });
        }
      }
      dispatchFocusSection({ sectionId: "dossier", tabId: tab });
    },
    [setActiveTab]
  );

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
  }, [setCommandOpen]);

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
      preloadCommandPalette,
      copiedEmail,
      copyEmail,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      activeTab,
      setActiveTab,
      jumpToWorkbench,
      commandOpen,
      setCommandOpen,
      preloadCommandPalette,
      copiedEmail,
      copyEmail,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          {children}
          {hasOpenedCommand ? <LazyCommandPalette /> : null}
          {copiedEmail ? (
            <div
              role="status"
              aria-live="polite"
              data-testid="copy-toast"
              className="fixed bottom-5 right-5 z-50 border border-border bg-accent text-accent-ink px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] flex items-center gap-2"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>COPIED {personal.email} TO CLIPBOARD</span>
            </div>
          ) : null}
        </MotionConfig>
      </LazyMotion>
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
