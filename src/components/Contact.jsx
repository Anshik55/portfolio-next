"use client";

import { useActionState, useRef, useEffect } from "react";
import { CyberButton, SectionTitle, ScrollReveal, MagneticWrap } from "./UI";
import { useTheme } from "@/context/ThemeContext";
import { submitContact } from "@/actions/contact";
<<<<<<< HEAD
import { PROFILE } from "@/data";
=======
>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20

export default function Contact() {
  const { theme } = useTheme();
  const [state, formAction, isPending] = useActionState(submitContact, null);
  const formRef = useRef(null);

  // Reset form on success
  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  return (
    <section id="contact" style={{
      padding: "100px 5% 140px",
      maxWidth: "1200px",
      margin: "0 auto",
      textAlign: "center",
    }}>
      <SectionTitle label="// 005 — CONTACT" title="LET'S BUILD" />

      <ScrollReveal delay={200}>
        <p style={{
          color: theme.textMuted, fontSize: "16px", lineHeight: 1.8,
          maxWidth: "500px", margin: "0 auto 48px",
          fontFamily: theme.fontBody,
        }}>
<<<<<<< HEAD
          Working on AI systems, secure cloud products, or a complex full-stack build? Send me a message and let&apos;s talk.
=======
          Have an exciting project or opportunity? I&apos;m always open to new challenges
          and collaborations. Send me a message directly!
>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20
        </p>
      </ScrollReveal>

      {/* ─── Contact Form using Server Actions ─────────────────────────── */}
      <ScrollReveal delay={300}>
        <form
          ref={formRef}
          action={formAction}
          style={{
            maxWidth: "500px",
            margin: "0 auto 48px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            textAlign: "left",
          }}
        >
          <div>
            <label style={{
              fontFamily: theme.fontMono,
              fontSize: "11px",
              letterSpacing: "2px",
              color: theme.primary,
              display: "block",
              marginBottom: "8px",
            }}>
              NAME
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Your name"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "transparent",
                border: `1px solid ${theme.border}`,
                color: theme.textMain,
                fontFamily: theme.fontBody,
                fontSize: "14px",
                borderRadius: theme.borderRadius || "0",
                outline: "none",
                transition: "all 0.3s",
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = theme.primary;
                e.currentTarget.style.boxShadow = `0 0 20px ${theme.primary}22`;
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          <div>
            <label style={{
              fontFamily: theme.fontMono,
              fontSize: "11px",
              letterSpacing: "2px",
              color: theme.primary,
              display: "block",
              marginBottom: "8px",
            }}>
              EMAIL
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="your@email.com"
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "transparent",
                border: `1px solid ${theme.border}`,
                color: theme.textMain,
                fontFamily: theme.fontBody,
                fontSize: "14px",
                borderRadius: theme.borderRadius || "0",
                outline: "none",
                transition: "all 0.3s",
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = theme.primary;
                e.currentTarget.style.boxShadow = `0 0 20px ${theme.primary}22`;
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          <div>
            <label style={{
              fontFamily: theme.fontMono,
              fontSize: "11px",
              letterSpacing: "2px",
              color: theme.primary,
              display: "block",
              marginBottom: "8px",
            }}>
              MESSAGE
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project or idea..."
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "transparent",
                border: `1px solid ${theme.border}`,
                color: theme.textMain,
                fontFamily: theme.fontBody,
                fontSize: "14px",
                borderRadius: theme.borderRadius || "0",
                outline: "none",
                resize: "vertical",
                transition: "all 0.3s",
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = theme.primary;
                e.currentTarget.style.boxShadow = `0 0 20px ${theme.primary}22`;
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Server Action status messages */}
          {state?.error && (
            <div style={{
              padding: "10px 16px",
              background: `${theme.accent2}15`,
              border: `1px solid ${theme.accent2}44`,
              color: theme.accent2,
              fontFamily: theme.fontMono,
              fontSize: "12px",
              letterSpacing: "1px",
              borderRadius: theme.borderRadius || "0",
            }}>
              ✗ {state.error}
            </div>
          )}

          {state?.success && (
            <div style={{
              padding: "10px 16px",
              background: `${theme.accent || theme.primary}15`,
              border: `1px solid ${theme.accent || theme.primary}44`,
              color: theme.accent || theme.primary,
              fontFamily: theme.fontMono,
              fontSize: "12px",
              letterSpacing: "1px",
              borderRadius: theme.borderRadius || "0",
            }}>
              ✓ {state.message}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "8px" }}>
            <CyberButton primary type="submit" style={{ opacity: isPending ? 0.6 : 1 }}>
              {isPending ? "SENDING..." : "SEND MESSAGE"}
            </CyberButton>
          </div>
        </form>
      </ScrollReveal>

      <ScrollReveal delay={400}>
        <div style={{
          display: "flex", justifyContent: "center",
          gap: "16px", marginBottom: "60px", flexWrap: "wrap",
        }}>
<<<<<<< HEAD
          <CyberButton onClick={() => window.open(`mailto:${PROFILE.email}`)}>
            {PROFILE.email}
          </CyberButton>
          <CyberButton onClick={() => window.open(PROFILE.linkedinUrl, "_blank")}>
=======
          <CyberButton onClick={() => window.open("mailto:thakuranshik5555@gmail.com")}>
            thakuranshik5555@gmail.com
          </CyberButton>
          <CyberButton onClick={() => window.open("https://www.linkedin.com/in/anshikthakur55/", "_blank")}>
>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20
            LinkedIn
          </CyberButton>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={600}>
        <MagneticWrap strength={0.15}>
          <div style={{
            display: "inline-block",
            padding: "16px 32px",
            border: `1px solid ${theme.primary}22`,
            background: `linear-gradient(135deg, ${theme.primary}08, transparent)`,
            fontFamily: theme.fontMono,
            fontSize: "12px", color: `${theme.primary}44`, letterSpacing: "3px",
            transition: "all 0.3s",
            cursor: "default",
            borderRadius: theme.borderRadius || "0",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = `${theme.primary}55`;
            e.currentTarget.style.color = `${theme.primary}88`;
            e.currentTarget.style.boxShadow = `0 0 20px ${theme.primary}22`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = `${theme.primary}22`;
            e.currentTarget.style.color = `${theme.primary}44`;
            e.currentTarget.style.boxShadow = "none";
          }}
          >
<<<<<<< HEAD
            {PROFILE.phone}
=======
            +91-7973990693
>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20
          </div>
        </MagneticWrap>
      </ScrollReveal>
    </section>
  );
}
