"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
  ReactNode,
} from "react";

export type ThemePreference = "system" | "dark" | "light";
export type ResolvedTheme = "dark" | "light";

interface ThemeContextType {
  preference: ThemePreference;
  theme: ResolvedTheme;
  systemTheme: ResolvedTheme;
  setThemePreference: (pref: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const listeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "color-scheme") callback();
  };
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => callback();

  window.addEventListener("storage", onStorage);
  mql.addEventListener("change", onMediaChange);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
    mql.removeEventListener("change", onMediaChange);
  };
}

function getPreferenceSnapshot(): ThemePreference {
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Ignore storage errors
  }
  return "system";
}

function getSystemSnapshot(): ResolvedTheme {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "dark";
}

function getPreferenceServerSnapshot(): ThemePreference {
  return "system";
}

function getSystemServerSnapshot(): ResolvedTheme {
  return "dark";
}

function applyThemeToDocument(pref: ThemePreference, resolved: ResolvedTheme) {
  const root = document.documentElement;
  if (resolved === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
  }
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", pref === "system" ? "light dark" : pref);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(
    subscribeTheme,
    getPreferenceSnapshot,
    getPreferenceServerSnapshot
  );

  const systemTheme = useSyncExternalStore(
    subscribeTheme,
    getSystemSnapshot,
    getSystemServerSnapshot
  );

  const theme: ResolvedTheme = preference === "system" ? systemTheme : preference;

  useEffect(() => {
    applyThemeToDocument(preference, theme);
  }, [preference, theme]);

  const setThemePreference = useCallback((pref: ThemePreference) => {
    try {
      if (pref === "system") {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", pref);
      }
    } catch {
      // Ignore storage restrictions
    }
    const nextSystem = getSystemSnapshot();
    const nextResolved = pref === "system" ? nextSystem : pref;
    applyThemeToDocument(pref, nextResolved);
    listeners.forEach((l) => l());
  }, []);

  const toggleTheme = useCallback(() => {
    const target: ResolvedTheme = theme === "dark" ? "light" : "dark";
    const currentSystem = getSystemSnapshot();
    setThemePreference(target === currentSystem ? "system" : target);
  }, [theme, setThemePreference]);

  return (
    <ThemeContext.Provider
      value={{
        preference,
        theme,
        systemTheme,
        setThemePreference,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
