"use client";

import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { THEMES, THEME_ORDER } from "@/data/themes";
import { MagneticWrap } from "./UI";

export default function ThemeSwitcher() {
  const { theme, themeId, cycleTheme, toggleMode, mode } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [hoverTheme, setHoverTheme] = useState(null);
  const [hoverMode, setHoverMode] = useState(false);

  return (
    <div style={{
      position: "fixed",
      bottom: "30px",
      right: "30px",
      zIndex: 9998,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "8px",
    }}>

      {expanded && (
        <>
          {/* Theme List */}
          {THEME_ORDER.map(tid => {
            const t = THEMES[tid];
            const isActive = tid === themeId;
            return (
              <MagneticWrap key={tid} strength={0.15}>
                <button
                  onClick={() => {
                    cycleTheme();
                    setExpanded(false);
                  }}
                  onMouseEnter={() => setHoverTheme(tid)}
                  onMouseLeave={() => setHoverTheme(null)}
                  style={{
                    padding: "8px 16px",
                    background: isActive
                      ? `linear-gradient(135deg, ${theme.primary}22, ${theme.secondary}22)`
                      : hoverTheme === tid ? `${theme.primary}0d` : `${theme.bg}ee`,
                    border: `1px solid ${isActive ? theme.primary : theme.border}`,
                    color: isActive ? theme.primary : theme.textMuted,
                    fontFamily: theme.fontMono,
                    fontSize: "11px",
                    letterSpacing: "2px",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    backdropFilter: "blur(10px)",
                    display: "flex", alignItems: "center", gap: "8px",
                    borderRadius: theme.borderRadius || "0",
                    clipPath: (theme.borderRadius ? "none" : theme.clipPath) || "none",
                    boxShadow: isActive ? `0 0 15px ${theme.primary}33` : "none",
                  }}
                >
                  <span style={{ fontSize: "14px" }}>{t.icon}</span>
                  {t.label.toUpperCase()}
                </button>
              </MagneticWrap>
            );
          })}

          {/* Mode Toggle */}
          <MagneticWrap strength={0.15}>
            <button
              onClick={toggleMode}
              onMouseEnter={() => setHoverMode(true)}
              onMouseLeave={() => setHoverMode(false)}
              style={{
                padding: "8px 16px",
                background: hoverMode ? `${theme.primary}0d` : `${theme.bg}ee`,
                border: `1px solid ${theme.border}`,
                color: theme.textMuted,
                fontFamily: theme.fontMono,
                fontSize: "11px",
                letterSpacing: "2px",
                cursor: "pointer",
                transition: "all 0.3s",
                backdropFilter: "blur(10px)",
                display: "flex", alignItems: "center", gap: "8px",
                borderRadius: theme.borderRadius || "0",
              }}
            >
              {mode === "dark" ? "☀️" : "🌙"} {mode === "dark" ? "LIGHT" : "DARK"}
            </button>
          </MagneticWrap>
        </>
      )}

      {/* Trigger Button */}
      <MagneticWrap strength={0.2}>
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.primary}22, ${theme.secondary}22)`,
            border: `1px solid ${theme.primary}44`,
            color: theme.primary,
            fontSize: "18px",
            cursor: "pointer",
            transition: "all 0.3s",
            boxShadow: `0 0 20px ${theme.primary}33`,
            display: "flex", alignItems: "center", justifyContent: "center",
            transform: expanded ? "rotate(45deg)" : "rotate(0)",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = `0 0 30px ${theme.primary}66`;
            e.currentTarget.style.transform = expanded ? "rotate(45deg) scale(1.1)" : "scale(1.1)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = `0 0 20px ${theme.primary}33`;
            e.currentTarget.style.transform = expanded ? "rotate(45deg)" : "rotate(0)";
          }}
        >
          {THEMES[themeId].icon}
        </button>
      </MagneticWrap>
    </div>
  );
}
