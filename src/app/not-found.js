"use client";

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { CyberButton, MagneticWrap } from "@/components/UI";

export default function NotFound() {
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
          fontSize: "120px",
          fontFamily: theme.fontMono,
          color: theme.primary,
          textShadow: `0 0 60px ${theme.primary}44`,
          lineHeight: 1,
          cursor: "default",
        }}>
          404
        </div>
      </MagneticWrap>

      <div style={{
        fontFamily: theme.fontMono,
        fontSize: "14px",
        letterSpacing: "6px",
        color: theme.textMuted,
        textTransform: "uppercase",
      }}>
        Page Not Found
      </div>

      <p style={{
        color: theme.textDim,
        fontSize: "15px",
        maxWidth: "400px",
        lineHeight: 1.7,
      }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>

      <Link href="/" style={{ textDecoration: "none", marginTop: "16px" }}>
        <CyberButton primary>← BACK TO HOME</CyberButton>
      </Link>
    </div>
  );
}
