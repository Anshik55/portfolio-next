"use client";

import { useState, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";
import { CursorGlow } from "./UI";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Achievements from "./Achievements";
import Contact from "./Contact";
import Footer from "./Footer";
import ThemeSwitcher from "./ThemeSwitcher";

export default function AppContent() {
<<<<<<< HEAD
  const { theme } = useTheme();
=======
  const { theme, mounted } = useTheme();
>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20
  const [activeSection, setActiveSection] = useState("Home");

  const scrollTo = useCallback((section) => {
    setActiveSection(section);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

<<<<<<< HEAD
=======
  // Prevent flash of unstyled content before theme is mounted
  if (!mounted) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#06060f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <div style={{
          fontFamily: "monospace",
          fontSize: "14px",
          color: "#00f5ff88",
          letterSpacing: "4px",
        }}>
          LOADING...
        </div>
      </div>
    );
  }

>>>>>>> 0cb7dd17e0ef63505aa1532cca36543769defe20
  return (
    <div style={{
      background: theme.bg,
      color: theme.textMain,
      fontFamily: theme.fontBody,
      transition: "background 0.5s, color 0.5s",
      minHeight: "100vh",
    }}>
      <CursorGlow />
      <Navbar activeSection={activeSection} onNav={scrollTo} />
      <main>
        <Hero onNav={scrollTo} />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
