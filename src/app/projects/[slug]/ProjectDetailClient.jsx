"use client";

import { useTheme } from "@/context/ThemeContext";
import { CyberButton, ScrollReveal, MagneticWrap, TiltCard } from "@/components/UI";
import Link from "next/link";

export default function ProjectDetailClient({ project }) {
  const { theme } = useTheme();

  const paragraphs = project.longDescription
    ? project.longDescription.split("\n\n")
    : [project.description];

  return (
    <div style={{
      background: theme.bg,
      color: theme.textMain,
      fontFamily: theme.fontBody,
      minHeight: "100vh",
      transition: "background 0.5s, color 0.5s",
    }}>
      {/* Navigation */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "20px 5%",
        background: theme.navBg,
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${theme.border}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <MagneticWrap strength={0.2}>
            <div style={{
              fontFamily: theme.fontMono,
              fontSize: "20px", letterSpacing: "4px",
              color: theme.primary,
              textShadow: `0 0 20px ${theme.primary}88`,
              fontWeight: "bold", cursor: "pointer",
            }}>
              {"<AT/>"}
            </div>
          </MagneticWrap>
        </Link>
        <Link href="/" style={{ textDecoration: "none" }}>
          <CyberButton>← BACK TO HOME</CyberButton>
        </Link>
      </nav>

      {/* Content */}
      <main style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "140px 5% 100px",
      }}>
        <ScrollReveal>
          <div style={{ marginBottom: "48px" }}>
            <div style={{
              fontFamily: theme.fontMono,
              fontSize: "12px", letterSpacing: "4px",
              color: project.color, marginBottom: "16px",
            }}>
              PROJECT DETAIL
            </div>

            <div style={{
              display: "flex", alignItems: "center", gap: "20px", marginBottom: "16px",
            }}>
              <span style={{
                fontSize: "48px", color: project.color,
                textShadow: `0 0 30px ${project.color}`,
              }}>
                {project.icon}
              </span>
              <h1 style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontFamily: theme.fontHeading,
                letterSpacing: "2px", lineHeight: 1.1,
              }}>
                {project.title}
              </h1>
            </div>

            <div style={{
              display: "inline-block",
              padding: "6px 16px",
              border: `1px solid ${project.color}44`,
              color: project.color,
              fontFamily: theme.fontMono,
              fontSize: "11px", letterSpacing: "2px",
              background: `${project.color}11`,
              borderRadius: theme.borderRadius || "0",
            }}>
              {project.subtitle}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <TiltCard intensity={5} glareColor={project.color}>
            <div style={{
              padding: "40px",
              background: theme.cardBg,
              border: `1px solid ${theme.border}`,
              borderRadius: theme.borderRadius || "0",
              marginBottom: "40px",
            }}>
              {paragraphs.map((para, i) => {
                // Check if it's a list (starts with •)
                if (para.includes("• ")) {
                  const items = para.split("\n").filter(l => l.startsWith("•"));
                  return (
                    <ul key={i} style={{
                      listStyle: "none", padding: 0, marginBottom: "20px",
                    }}>
                      {items.map((item, j) => (
                        <li key={j} style={{
                          color: theme.textMuted, fontSize: "14px", lineHeight: 1.8,
                          paddingLeft: "20px", position: "relative", marginBottom: "6px",
                          fontFamily: theme.fontBody,
                        }}>
                          <span style={{
                            position: "absolute", left: 0, color: project.color,
                          }}>▸</span>
                          {item.replace("• ", "")}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} style={{
                    color: theme.textMuted, fontSize: "15px", lineHeight: 1.9,
                    marginBottom: "20px", fontFamily: theme.fontBody,
                  }}>
                    {para}
                  </p>
                );
              })}
            </div>
          </TiltCard>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{
              fontFamily: theme.fontMono,
              fontSize: "14px", letterSpacing: "3px",
              color: theme.primary, marginBottom: "20px",
            }}>
              KEY HIGHLIGHTS
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {project.highlights.map((h, i) => (
                <MagneticWrap key={i} strength={0.1}>
                  <div style={{
                    padding: "16px 20px",
                    border: `1px solid ${project.color}22`,
                    background: `${project.color}08`,
                    color: theme.textMuted,
                    fontFamily: theme.fontBody,
                    fontSize: "14px",
                    borderRadius: theme.borderRadius || "0",
                    transition: "all 0.3s",
                    cursor: "default",
                    display: "flex", alignItems: "center", gap: "12px",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${project.color}55`;
                    e.currentTarget.style.background = `${project.color}15`;
                    e.currentTarget.style.transform = "translateX(8px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = `${project.color}22`;
                    e.currentTarget.style.background = `${project.color}08`;
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                  >
                    <span style={{ color: project.color, fontSize: "16px" }}>◆</span>
                    {h}
                  </div>
                </MagneticWrap>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div style={{ marginBottom: "48px" }}>
            <h2 style={{
              fontFamily: theme.fontMono,
              fontSize: "14px", letterSpacing: "3px",
              color: theme.primary, marginBottom: "16px",
            }}>
              TECHNOLOGIES
            </h2>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {project.tags.map(tag => (
                <span key={tag} style={{
                  padding: "8px 18px",
                  border: `1px solid ${project.color}44`,
                  color: project.color,
                  fontFamily: theme.fontMono,
                  fontSize: "12px", letterSpacing: "2px",
                  background: `${project.color}11`,
                  borderRadius: theme.borderRadius || "0",
                  transition: "all 0.3s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${project.color}33`;
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = `0 6px 20px ${project.color}22`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = `${project.color}11`;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <div style={{ textAlign: "center" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <CyberButton primary>← BACK TO PORTFOLIO</CyberButton>
            </Link>
          </div>
        </ScrollReveal>
      </main>
    </div>
  );
}
