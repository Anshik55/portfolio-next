"use client";

import { useTheme } from "@/context/ThemeContext";
import { CyberButton, MagneticWrap } from "@/components/UI";

export default function GlobalError({ error, reset }) {
  const { theme } = useTheme();
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: theme.bg,
      fontFamily: theme.fontBody,
      flexDirection: "column",
      gap: "24px",
      textAlign: "center",
      padding: "40px",
    }}>
      <MagneticWrap strength={0.1}>
        <div style={{
          fontSize: "60px",
          color: theme.accent2 || "#ff2d78",
          textShadow: `0 0 40px ${theme.accent2 || "#ff2d78"}44`,
          cursor: "default",
        }}>
          ⚠
        </div>
      </MagneticWrap>

      <div style={{
        fontFamily: theme.fontMono,
        fontSize: "14px",
        letterSpacing: "4px",
        color: theme.accent2 || "#ff2d78",
        textTransform: "uppercase",
      }}>
        Something Went Wrong
      </div>

      <p style={{
        color: theme.textDim,
        fontSize: "14px",
        maxWidth: "400px",
        lineHeight: 1.7,
      }}>
        An unexpected error occurred. You can try again or head back to the home page.
      </p>

      <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
        <CyberButton primary onClick={() => reset()}>
          TRY AGAIN
        </CyberButton>
        <CyberButton onClick={() => window.location.href = "/"}>
          GO HOME
        </CyberButton>
      </div>
    </div>
  );
}
