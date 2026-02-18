export const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];

export const SKILLS = [
  { name: "React.js", level: 94, color: "#00f5ff" },
  { name: "Next.js", level: 80, color: "#00ff9f" },
  { name: "Django", level: 88, color: "#7b2fff" },
  { name: "JavaScript (ES6+)", level: 92, color: "#00ff9f" },
  { name: "REST APIs", level: 90, color: "#ff2d78" },
  { name: "Node.js", level: 76, color: "#00f5ff" },
  { name: "PostgreSQL", level: 80, color: "#7b2fff" },
];

export const SECONDARY_SKILLS = [
  "Redux", "Context API", "HTML5", "CSS3",
  "MySQL", "Git", "GitHub", "Postman",
  "JWT / OAuth", "Agile", "OOP", "System Design",
];

export const PROJECTS = [
  {
    slug: "breeze-project-builder",
    title: "Breeze — Project Builder",
    subtitle: "Current Project @ Argusoft",
    description:
      "A full frontend platform where users build entire projects by dragging and dropping components. I led the complete drag-and-drop engine, built entirely from scratch without external DnD libraries — supporting precision placement, resizing, and complex nested layouts.",
    tags: ["React.js", "Drag & Drop", "Custom Engine", "Redux"],
    color: "#00f5ff",
    icon: "◈",
    highlights: [
      "Custom DnD engine — zero external libraries",
      "Global UI Kit for projects inside Breeze",
      "Full frontend architecture",
    ],
    longDescription: `Breeze is a powerful no-code project building platform where users can construct entire frontend projects through an intuitive drag-and-drop interface.

As a frontend developer, I designed and built the complete drag-and-drop engine from scratch — without relying on any external DnD libraries like react-dnd or dnd-kit. This was a deliberate architectural choice to maintain full control over precision placement, resizing behavior, and complex nested layout hierarchies.

Key technical achievements:
• Custom DnD engine with pixel-perfect placement and snapping
• Support for nested components and complex layout structures
• Real-time resize handles with constraint-based resizing
• Global UI Kit system allowing consistent styling across projects
• Undo/redo system with full state history
• Component tree visualization and management`,
  },
  {
    slug: "tht-testing-harness",
    title: "THT — Testing Harness Tool",
    subtitle: "Completed Project @ Argusoft",
    description:
      "Built the complete frontend UI for an internal Testing Harness Tool. Delivered reusable component modules including popups, modals, and nested editors — all production-ready and fully shipped.",
    tags: ["React.js", "Reusable Modules", "UI Components", "CSS3"],
    color: "#7b2fff",
    icon: "⬡",
    highlights: [
      "Reusable popup, modal & editor components",
      "Cross-browser compatibility & accessibility",
      "30% API response time improvement",
    ],
    longDescription: `THT (Testing Harness Tool) is an internal quality assurance platform built for Argusoft's development teams to streamline their testing workflows.

I was responsible for the complete frontend UI development, delivering a robust set of reusable component modules that became the foundation of the application's interface.

Key technical achievements:
• Built a comprehensive component library: popups, modals, nested editors, form builders
• All components are fully reusable and composable
• Achieved cross-browser compatibility across Chrome, Firefox, Safari, and Edge
• Implemented accessibility features following WCAG guidelines
• Optimized Django REST API integration — reduced response times by 30%
• Production-ready code shipped and used by internal teams daily`,
  },
];

export const ACHIEVEMENTS = [
  {
    icon: "◎",
    color: "#00ff9f",
    title: "Smart India Hackathon 2022",
    label: "Finalist",
    description:
      "Reached the national finals of SIH 2022. Delivered a production-ready full stack solution under tight deadlines, collaborating with a cross-functional team.",
  },
  {
    icon: "◉",
    color: "#ff2d78",
    title: "Mentor @ Codeyoung",
    label: "2022",
    description:
      "Taught students Python programming and guided them in building beginner-level projects — helping the next generation of developers get started.",
  },
  {
    icon: "◈",
    color: "#00f5ff",
    title: "Azure: Deploy a Web Server",
    label: "Coursera Cert",
    description:
      "Certified in creating Virtual Machines and deploying web servers on Microsoft Azure via Coursera.",
  },
  {
    icon: "⬡",
    color: "#7b2fff",
    title: "HackerRank Certifications",
    label: "MySQL & Python",
    description:
      "Earned Basic & Intermediate certifications in both MySQL and Python from HackerRank.",
  },
];

export const EXPERIENCE = [
  {
    role: "Solution Analyst",
    company: "Argusoft Pvt. Ltd.",
    period: "Sep 2024 – Present",
    color: "#00f5ff",
    points: [
      "Leading advanced frontend features in React.js — complex workflows, reusable modules, custom UI components.",
      "Collaborating with stakeholders to design scalable solutions and optimize system architecture.",
      "Enhanced REST API integration, performance tuning and debugging.",
      "Mentoring junior developers on React, Django, Git, and Agile workflows.",
    ],
  },
  {
    role: "Programmer Analyst",
    company: "Argusoft Pvt. Ltd.",
    period: "Jul 2023 – Sep 2024",
    color: "#7b2fff",
    points: [
      "Built reusable React modules: popups, modals, nested editors.",
      "Developed custom drag-and-drop editor without any external libraries.",
      "Designed and optimized Django REST APIs — reduced response times by 30%.",
      "Improved UI responsiveness, cross-browser compatibility, and accessibility.",
    ],
  },
];
