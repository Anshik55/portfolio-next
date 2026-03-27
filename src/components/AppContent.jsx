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
  const { theme } = useTheme();
  const [activeSection, setActiveSection] = useState("Home");

  const scrollTo = useCallback((section) => {
    setActiveSection(section);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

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
