"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { THEMES, THEME_ORDER } from "@/data/themes";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState("cyber");
  const [mode, setMode] = useState("dark");
  const [mounted, setMounted] = useState(false);

  // Read from localStorage after mount (avoid SSR mismatch)
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");
      const savedMode = localStorage.getItem("portfolio-mode");
      if (savedTheme && THEMES[savedTheme]) setThemeId(savedTheme);
      if (savedMode && (savedMode === "dark" || savedMode === "light")) setMode(savedMode);
    } catch {}
    setMounted(true);
  }, []);

  // Safe fallback if themeId or mode is invalid
  const activeThemeGroup = THEMES[themeId] || THEMES.cyber;
  const theme = activeThemeGroup[mode] || activeThemeGroup.dark;

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("portfolio-theme", themeId);
      localStorage.setItem("portfolio-mode", mode);
    } catch {}

    // Set CSS variables on root
    const root = document.documentElement;
    root.style.setProperty("--bg", theme.bg);
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--scrollbar-thumb", theme.scrollbarThumb);
  }, [themeId, mode, theme, mounted]);

  const cycleTheme = useCallback(() => {
    setThemeId((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    });
  }, []);

  const setThemeDirect = useCallback((id) => {
    if (THEMES[id]) setThemeId(id);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, themeId, mode, cycleTheme, toggleMode, setThemeDirect, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
