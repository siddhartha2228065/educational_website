import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "lp-theme";
const THEME_EVENT = "lp-theme-change";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyTheme = (theme) => {
  if (typeof document === "undefined") return;
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#09090B" : "#0F4C3A");
  }
};

export const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Keep multiple toggle buttons (Navbar + MobileDrawer) in sync
  useEffect(() => {
    const onThemeEvent = (e) => {
      if (e.detail === "dark" || e.detail === "light") {
        setTheme(e.detail);
      }
    };
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onSystemChange = (e) => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          const next = e.matches ? "dark" : "light";
          applyTheme(next);
          setTheme(next);
        }
      } catch {
        const next = e.matches ? "dark" : "light";
        applyTheme(next);
        setTheme(next);
      }
    };

    window.addEventListener(THEME_EVENT, onThemeEvent);
    mq?.addEventListener?.("change", onSystemChange);
    return () => {
      window.removeEventListener(THEME_EVENT, onThemeEvent);
      mq?.removeEventListener?.("change", onSystemChange);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentlyDark = document.documentElement.classList.contains("dark");
    const next = currentlyDark ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    applyTheme(next);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  }, []);

  return { theme, isDark: theme === "dark", toggleTheme };
};
