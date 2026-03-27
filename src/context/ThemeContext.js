"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { THEMES, THEME_ORDER } from "@/data/themes";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    if (typeof window === "undefined") return "cyber";
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");
      return savedTheme && THEMES[savedTheme] ? savedTheme : "cyber";
    } catch {
      return "cyber";
    }
  });
  const [mode, setMode] = useState(() => {
    if (typeof window === "undefined") return "dark";
    try {
      const savedMode = localStorage.getItem("portfolio-mode");
      return savedMode === "dark" || savedMode === "light" ? savedMode : "dark";
    } catch {
      return "dark";
    }
  });
  // Safe fallback if themeId or mode is invalid
  const activeThemeGroup = THEMES[themeId] || THEMES.cyber;
  const theme = activeThemeGroup[mode] || activeThemeGroup.dark;

  useEffect(() => {
    try {
      localStorage.setItem("portfolio-theme", themeId);
      localStorage.setItem("portfolio-mode", mode);
    } catch {}

    // Set CSS variables on root
    const root = document.documentElement;
    root.style.setProperty("--bg", theme.bg);
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--scrollbar-thumb", theme.scrollbarThumb);
  }, [themeId, mode, theme]);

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
    <ThemeContext.Provider value={{ theme, themeId, mode, cycleTheme, toggleMode, setThemeDirect }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
