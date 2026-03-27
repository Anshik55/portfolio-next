export const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];

export const PROFILE = {
  name: "Anshik Thakur",
  firstName: "Anshik",
  lastName: "Thakur",
  title: "Full Stack Engineer",
  company: "Argusoft Pvt. Ltd.",
  summary:
    "Full Stack Engineer with 2+ years of experience specializing in AI systems, RAG architecture, and secure multi-tenant cloud infrastructure.",
  heroDescription:
    "I build AI-powered products, secure cloud workflows, and complex frontend systems that stay scalable under real-world load.",
  aboutIntro:
    "I work as a Full Stack Engineer at Argusoft, building AI systems, secure cloud integrations, and advanced product experiences across React.js, Node.js, Azure, and PostgreSQL.",
  aboutBody:
    "My recent work spans Tree-RAG architecture, row-level security, OAuth flows, real-time CRM sync, and high-control UI tooling. I care about systems that are both deeply technical and dependable in production.",
  availability: "OPEN TO OPPORTUNITIES",
  location: "Ludhiana, India",
  locationLabel: "India · Remote-friendly",
  education: "B.Tech CSE · GNDEC Ludhiana · CGPA 8.3",
  email: "thakuranshik5555@gmail.com",
  phone: "+91-7973990693",
  linkedinUrl: "https://www.linkedin.com/in/anshikthakur55/",
  heroRoles: [
    "Full Stack Engineer",
    "AI Systems Builder",
    "Solution Analyst @ Argusoft",
  ],
  heroBadges: [
    { label: "RAG Pipelines", x: "8%", y: "12%", colorKey: "primary" },
    { label: "Azure", x: "68%", y: "8%", colorKey: "secondary" },
    { label: "Node.js", x: "78%", y: "72%", colorKey: "accent" },
    { label: "PostgreSQL", x: "0%", y: "76%", colorKey: "accent2" },
  ],
  heroStats: [
    ["2+", "Years Exp."],
    ["40%", "Cost Reduction"],
    ["100+", "Users Secured"],
  ],
};

export const SKILLS = [
  { name: "React.js", level: 92, color: "#00f5ff" },
  { name: "TypeScript", level: 88, color: "#00ff9f" },
  { name: "Node.js", level: 86, color: "#ff2d78" },
  { name: "PostgreSQL", level: 90, color: "#7b2fff" },
  { name: "Azure", level: 84, color: "#00f5ff" },
  { name: "RAG Pipelines", level: 87, color: "#00ff9f" },
  { name: "Django REST", level: 84, color: "#ff2d78" },
  { name: "OAuth 2.0 / RLS", level: 82, color: "#7b2fff" },
];

export const SECONDARY_SKILLS = [
  "Redux",
  "Context API",
  "Python",
  "FastAPI",
  "Azure Functions",
  "pgvector",
  "Semantic Search",
  "BM25",
  "RBAC",
  "JWT",
  "Azure AD",
  "Tailwind CSS",
  "Webpack",
  "Vite",
  "Docker",
  "CI/CD",
  "Jest",
  "Multi-tenant Isolation",
  "SQLAlchemy",
  "Gemini Embeddings",
];

export const PROJECTS = [
  {
    slug: "knova-agent-builder",
    title: "Knova — Agent Builder Platform",
    subtitle: "Current Build @ Argusoft  ·  In Progress",
    description:
      "A platform where users create AI agents backed by versioned knowledge bases. Agents live inside Spaces (inside Organizations), query multiple KBs, and answer questions through a multi-stage retrieval pipeline.",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "RAG", "Multi-tenant", "Gemini", "SQLAlchemy"],
    color: "#00f5ff",
    icon: "◈",
    status: "in-progress",
    highlights: [
      "40% reduction in embedding API costs via SHA-256 content-addressable storage",
      "Knowledge Time-Travel — chat sessions pinned to KB version at session start",
      "Hybrid Vector + BM25 + Tree retrieval with LLM reranker and RRF merge",
      "Multi-tenant: Global-Store/Local-Space with Postgres Row-Level Security",
      "Monolith being extracted into portable packages: knova_rag, knova_tools, knova_connectors",
    ],
    longDescription: `Knova is an Agent Builder platform currently in active development. Users create AI agents inside Spaces (which live inside Organizations). Each Space has one or more Knowledge Bases — agents link to those KBs to answer questions.

**Knowledge Base Versioning (Snapshot-Delta Model)**
The first ingestion creates S1 — a full index plus tree summaries. Subsequent ingestions produce lightweight deltas: chunks are embedded immediately with no tree rebuild. Every 5–6 days a cron job compacts S1 + accumulated deltas into S2. Chat sessions are pinned to the KB version that existed when they started, so there's no moving ground mid-conversation. A smart disclaimer fires only when chunks the session actually used have changed in a newer version.

**Retrieval Pipeline**
Vector search + BM25 + tree node retrieval → dedup → LLM reranker → top-k injected into prompt. Multi-KB aware — one agent can query multiple KBs, results merged via Reciprocal Rank Fusion (RRF).

**Chat Architecture**
Multi-turn sessions with rolling summary every 10 messages to manage context window size. Sessions fork rather than update — the old conversation is summarised and carried into a new session pinned to the latest KB version.

**Multi-Tenant Infrastructure**
Global-Store/Local-Space vector architecture with strict Postgres Row-Level Security (RLS). Reference-Aware Deletion engine and Vacuum protocols ensure physical vector data persists across shared spaces until all logical references are removed.

**Code Structure**
Monolith being extracted into standalone packages: \`knova_rag\`, \`knova_tools\`, \`knova_connectors\`. Repository Interface Pattern — packages define ABCs, backend implements them with SQLAlchemy 2.0 Async. Packages have zero DB imports, making them fully portable.

**Stack:** FastAPI · SQLAlchemy 2.0 Async · PostgreSQL + pgvector · Gemini Embeddings (3072-dim) · LLM-driven adaptive chunker`,
  },
  {
    slug: "breeze-editor-and-automation",
    title: "Breeze Editor and Automation",
    subtitle: "Completed Platform Work @ Argusoft",
    description:
      "Built a library-free drag-and-drop editor with undo/redo, context-menu controls, and automation tools that reduced manual project setup effort by 70%.",
    tags: ["React.js", "Python", "Django REST", "Undo/Redo", "Automation"],
    color: "#00ff9f",
    icon: "◎",
    highlights: [
      "20% smaller bundle by avoiding external DnD libraries",
      "70% reduction in manual template management effort",
      "80% faster environment setup via API propagation",
    ],
    longDescription: `Breeze combined advanced frontend behavior with internal automation to speed up how projects were generated and managed.

I architected a drag-and-drop editor without external libraries, then complemented it with Python-based migration tooling and Django REST APIs for environment propagation.

Key technical achievements:
• Built a custom drag-and-drop editor with undo/redo and context-menu actions
• Reduced bundle size by 20% by removing dependency-heavy DnD solutions
• Created a Python migration tool with Git checkpointing for Breeze Modules
• Reduced manual template management effort by 70%
• Developed APIs that cut environment setup time by 80% across generated projects`,
  },
  {
    slug: "mineral-lithology-predictor",
    title: "Mineral Lithology Predictor",
    subtitle: "Smart India Hackathon Finalist",
    description:
      "Led a 6-member team to build a geospatial intelligence system with a custom Random Forest pipeline, reaching 83.5% accuracy on 1,900+ data points.",
    tags: ["Python", "Machine Learning", "Random Forest", "Geospatial Data"],
    color: "#ff2d78",
    icon: "◉",
    highlights: [
      "83.5% predictive accuracy",
      "1,900+ geospatial data points analyzed",
      "Finalist at Smart India Hackathon 2022",
    ],
    longDescription: `This project was built for Smart India Hackathon 2022 as a geospatial intelligence solution for mineral and lithology prediction.

I led a six-member team and worked closely with domain experts to translate complex geological requirements into a practical machine learning workflow.

Key technical achievements:
• Engineered a custom Random Forest pipeline for prediction tasks
• Achieved 83.5% predictive accuracy on 1,900+ data points
• Coordinated a cross-functional team under hackathon timelines
• Converted geological problem statements into technical coordinate-processing logic
• Reached the national finalist stage at Smart India Hackathon 2022`,
  },
];

export const ACHIEVEMENTS = [
  {
    icon: "◎",
    color: "#00ff9f",
    title: "Smart India Hackathon 2022",
    label: "Finalist",
    description:
      "Led a 6-member team to build a geospatial intelligence solution and reached the national finalist stage with 83.5% predictive accuracy.",
  },
  {
    icon: "◈",
    color: "#00f5ff",
    title: "40% Embedding Cost Reduction",
    label: "Production Impact",
    description:
      "Designed a SHA-256 content-addressable storage layer inside Knova's RAG pipeline that eliminated redundant embedding API calls across versioned knowledge bases.",
  },
  {
    icon: "⬡",
    color: "#7b2fff",
    title: "Enterprise Auth for 100+ Users",
    label: "Security Engineering",
    description:
      "Implemented OAuth 2.0 flows with Azure AD, protected routes, and secure session management for a multi-tenant enterprise platform at Argusoft.",
  },
  {
    icon: "◉",
    color: "#ff2d78",
    title: "70% Reduction in Manual Effort",
    label: "Automation Win",
    description:
      "Built a Python-based Breeze Module migration tool with Git checkpointing, eliminating the majority of manual template management work across client projects.",
  },
];

export const EXPERIENCE = [
  {
    role: "Solution Analyst",
    company: "Argusoft Pvt. Ltd. · Full Stack Engineer",
    period: "Sep 2024 – Present",
    color: "#00f5ff",
    points: [
      "Currently building Knova — an Agent Builder platform with versioned Knowledge Bases, multi-stage RAG retrieval (Vector + BM25 + Tree + LLM reranker), and session-level KB pinning for auditability.",
      "Architected a Snapshot-Delta KB versioning model: full index on first ingest, lightweight deltas on subsequent ingestions, compacted by cron every 5–6 days into a new snapshot.",
      "Designed a Global-Store/Local-Space multi-tenant vector architecture with strict Postgres Row-Level Security (RLS) and a Reference-Aware Deletion engine.",
      "Engineered Node.js middleware on Azure Functions for real-time CRM synchronization, reducing reporting latency by 40%.",
      "Streamlined authentication for 100+ users via OAuth 2.0 and Azure AD with protected routes and secure session management.",
    ],
  },
  {
    role: "Programmer Analyst",
    company: "Argusoft Pvt. Ltd. · Full Stack Engineer",
    period: "Jul 2023 – Sep 2024",
    color: "#7b2fff",
    points: [
      "Architected a library-free drag-and-drop editor with undo/redo functionality and context-menu controls, reducing bundle size by 20%.",
      "Built a Python-based migration tool for Breeze Modules with Git checkpointing, reducing manual template management effort by 70%.",
      "Implemented optimized recursive directory management with frontend validations and real-time rename and delete capabilities.",
      "Developed a Django REST API to auto-propagate UI configurations and environment settings, cutting environment setup time by 80%.",
    ],
  },
];