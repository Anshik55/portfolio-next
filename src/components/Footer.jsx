"use client";

import { useTheme } from "@/context/ThemeContext";
import { ScrollReveal, MagneticWrap } from "./UI";

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer style={{
      padding: "40px 5%",
      borderTop: `1px solid ${theme.border}`,
      textAlign: "center",
    }}>
      <ScrollReveal>
        <MagneticWrap strength={0.1}>
          <div style={{
            fontFamily: theme.fontMono,
            fontSize: "12px", letterSpacing: "3px",
            color: theme.textDimmer, cursor: "default",
            transition: "all 0.3s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = theme.textMuted;
            e.currentTarget.style.textShadow = `0 0 10px ${theme.primary}44`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = theme.textDimmer;
            e.currentTarget.style.textShadow = "none";
          }}
          >
            &copy; {new Date().getFullYear()} ANSHIK THAKUR
            <span style={{ margin: "0 12px", color: theme.primary }}>•</span>
            <span style={{ fontSize: "10px", color: theme.textDimmer }}>v3.0 — NEXT.JS</span>
          </div>
        </MagneticWrap>
      </ScrollReveal>
    </footer>
  );
}
