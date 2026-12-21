export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const PROFILE = {
  name: "Puneet Tiwari",
  monogram: "PT",
  title: "Generative AI Engineer | Agentic AI, RAG & Python",
  location: "Bangalore, IN",
  email: "puneet.devdomain@gmail.com",
  phone: "+91 7844970993",
  linkedin: "https://www.linkedin.com/in/puneet-tiwari",
  github: "https://github.com/Puneet-devworks",
  resumePath: `${BASE_PATH}/Puneet_Tiwari_Resume.pdf`,
  photoPath: `${BASE_PATH}/me.jpg`,
  photoPlaceholderPath: `${BASE_PATH}/me-placeholder.svg`,
  defaultBadge: "Generative AI & Full Stack Engineer",
  hudBadge: "PROTOCOL ACTIVE · Generative AI & Full Stack Engineer",
  headline: "I architect scalable full-stack platforms, travel-tech & agentic AI engines.",
  summary:
    "Generative AI Engineer & Full Stack Developer with 8+ years across TBO.COM, Classic Vacations, and SAP Labs — specializing in distributed systems, OAuth 2.0/OIDC, Python, LangChain, LangGraph, RAG, MCP tool calling, and human-in-the-loop orchestration.",
} as const;

export interface StackNode {
  id: string;
  name: string;
  shortCode: string;
  accent: string;
  experience: string;
  detail: string;
  positionClass: string;
  leaderCoords: { x1: number; y1: number; x2: number; y2: number };
}

export const STACK_NODES: StackNode[] = [
  {
    id: "mongodb",
    name: "MongoDB",
    shortCode: "MDB",
    accent: "#22c55e",
    experience: "NOSQL // AUTH & CRM STORES",
    detail:
      "Engineered Centralized Identity & Authentication Platform (OIDC/OAuth2/PKCE) and BIZWAPP CRM schemas.",
    positionClass: "-top-4 left-1/2 -translate-x-1/2",
    leaderCoords: { x1: 180, y1: 84, x2: 180, y2: 24 },
  },
  {
    id: "python",
    name: "Python",
    shortCode: "PY",
    accent: "#facc15",
    experience: "GEN-AI, RAG & FASTAPI",
    detail:
      "Built AdAstra, OpsPilot AI, Resume Lens AI, and TBO.COM's Agentic AI reconciliation & RAG knowledge assistant.",
    positionClass: "top-2 left-0 sm:-left-6",
    leaderCoords: { x1: 132, y1: 96, x2: 68, y2: 46 },
  },
  {
    id: "react",
    name: "React",
    shortCode: "RCT",
    accent: "#38bdf8",
    experience: "6+ YRS // PRODUCTION UI",
    detail:
      "Contributed to Classic Vacations My Groups UI, TBO Ancillary products, Resume Lens AI, and SAP RSH-EAM SAPUI5/Fiori.",
    positionClass: "top-14 -left-6 sm:-left-16",
    leaderCoords: { x1: 102, y1: 132, x2: 34, y2: 102 },
  },
  {
    id: "java",
    name: "Java",
    shortCode: "JAV",
    accent: "#fb923c",
    experience: "7+ YRS // ENTERPRISE BACKEND",
    detail:
      "Core backend engineering for Classic Vacations My Groups services and SAP Concur Receipts microservices.",
    positionClass: "top-1/2 -left-7 sm:-left-16 -translate-y-1/2",
    leaderCoords: { x1: 90, y1: 180, x2: 22, y2: 180 },
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortCode: "NXT",
    accent: "#e2e8f0",
    experience: "4+ YRS // SSR & APP ROUTER",
    detail:
      "Owned My Groups Next.js booking platform at Classic Vacations, multi-segment search funnels, and TradeAstra dashboards.",
    positionClass: "bottom-14 -left-5 sm:-left-14",
    leaderCoords: { x1: 102, y1: 228, x2: 36, y2: 258 },
  },
  {
    id: "ragmcp",
    name: "RAG / MCP",
    shortCode: "MCP",
    accent: "#38bdf8",
    experience: "VECTOR SEARCH & TOOL CALLING",
    detail:
      "Implemented pgvector/ChromaDB RAG pipelines and read-only MCP tool contracts across OpsPilot AI & TBO.COM.",
    positionClass: "bottom-2 -left-1 sm:-left-6",
    leaderCoords: { x1: 132, y1: 264, x2: 64, y2: 314 },
  },
  {
    id: "sql",
    name: "SQL",
    shortCode: "SQL",
    accent: "#38bdf8",
    experience: "POSTGRESQL, PGVECTOR & SQLITE",
    detail:
      "PostgreSQL/pgvector for OpsPilot AI RAG, durable Temporal & paper-trading workers, and AdAstra SQL evidence retrieval.",
    positionClass: "-bottom-4 left-1/2 -translate-x-1/2",
    leaderCoords: { x1: 180, y1: 276, x2: 180, y2: 336 },
  },
  {
    id: "langgraph",
    name: "LangGraph",
    shortCode: "LGR",
    accent: "#a78bfa",
    experience: "MULTI-AGENT ORCHESTRATION",
    detail:
      "Stateful supervisor routing, typed tools, and human-in-the-loop approval workflows at TBO.COM and OpsPilot AI.",
    positionClass: "top-2 right-0 sm:-right-6",
    leaderCoords: { x1: 228, y1: 96, x2: 294, y2: 46 },
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortCode: "NOD",
    accent: "#4ade80",
    experience: "5+ YRS // EVENT-DRIVEN APIS",
    detail:
      "Built Hotel Offer Orchestrator (Express/Temporal/Redis), TradeAstra paper-trading backend, and BIZWAPP webhooks.",
    positionClass: "top-14 -right-5 sm:-right-14",
    leaderCoords: { x1: 258, y1: 132, x2: 326, y2: 102 },
  },
  {
    id: "springboot",
    name: "Spring Boot",
    shortCode: "SPR",
    accent: "#22c55e",
    experience: "6+ YRS // MICROSERVICES",
    detail:
      "Enhanced Java & Spring Boot services for Classic Vacations (140+ releases) and SAP Concur Receipts microservices.",
    positionClass: "top-1/2 -right-7 sm:-right-18 -translate-y-1/2",
    leaderCoords: { x1: 270, y1: 180, x2: 338, y2: 180 },
  },
  {
    id: "fastapi",
    name: "FastAPI",
    shortCode: "FAPI",
    accent: "#14b8a6",
    experience: "PYTHON APIS & PYDANTIC",
    detail:
      "High-performance async APIs with Pydantic structured validation powering AdAstra and OpsPilot AI.",
    positionClass: "bottom-14 -right-5 sm:-right-14",
    leaderCoords: { x1: 258, y1: 228, x2: 324, y2: 258 },
  },
  {
    id: "aws",
    name: "AWS",
    shortCode: "AWS",
    accent: "#f59e0b",
    experience: "CLOUD, DOCKER & COST OPT",
    detail:
      "Production cloud infrastructure, CloudWatch logging & retention cost optimization, Docker Compose, and CI/CD gates.",
    positionClass: "bottom-2 right-0 sm:-right-6",
    leaderCoords: { x1: 228, y1: 264, x2: 296, y2: 314 },
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    title: "Generative AI & Agentic AI",
    code: "MOD-01 // AI + RAG",
    description: "Multimodal LLMs, vector retrieval & human-in-the-loop agent orchestration",
    skills: [
      "RAG",
      "LangChain",
      "LangGraph",
      "MCP Architecture",
      "Tool Calling",
      "Gemini / OpenAI",
      "Structured Outputs",
      "Human-in-the-Loop",
    ],
  },
  {
    id: "backend",
    title: "Backend & Distributed Systems",
    code: "MOD-02 // CORE",
    description: "Resilient APIs, durable workflows & event-driven microservices",
    skills: [
      "Python",
      "FastAPI",
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      ".NET / C#",
      "Kafka",
      "Temporal",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    code: "MOD-03 // UI",
    description: "High-throughput booking funnels, analytics & enterprise consoles",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "SAPUI5",
      "SAP Fiori",
    ],
  },
  {
    id: "cloud",
    title: "Data, Cloud & Security",
    code: "MOD-04 // DATA + SEC",
    description: "Vector stores, caching, cloud cost optimization & OIDC/PKCE auth",
    skills: [
      "PostgreSQL",
      "pgvector",
      "ChromaDB",
      "Redis",
      "MongoDB",
      "SQLite",
      "AWS",
      "Docker",
      "OAuth 2.0 / OIDC",
    ],
  },
];

export interface ArchitectureFlowNode {
  label: string;
  sublabel: string;
  layer: "client" | "gateway" | "service" | "data";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeVariant: "blue" | "emerald" | "amber" | "cyan";
  description: string;
  tech: string[];
  metricValue: string;
  metricLabel: string;
  hudStatus: string;
  sparkline: number[];
  highlights: string[];
  flow: ArchitectureFlowNode[];
  demoUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "adastra",
    title: "AdAstra",
    subtitle: "AI Marketing Intelligence & Campaign Optimization · HackerRank Orchestrate",
    badge: "Generative AI",
    badgeVariant: "amber",
    description:
      "AI decision engine combining multimodal image/video creative analysis, SQL historical evidence retrieval, and deterministic constraint-based budget allocation.",
    tech: ["Python", "FastAPI", "Gemini", "Pydantic", "PostgreSQL", "Docker"],
    metricValue: "73/73",
    metricLabel: "Offline Tests · 37/37 Gold",
    hudStatus: "37/37 GOLD CASES // ZERO INVALID PLANS",
    sparkline: [32, 46, 52, 64, 71, 80, 86, 91, 96, 100],
    highlights: [
      "Provider-agnostic Gemini and OpenAI-compatible integrations with strict Pydantic structured output validation",
      "Deterministic spending caps, eligibility checks, and SQL evidence provenance before plans become actionable",
      "Revision-aware caching, single-flight request deduplication, automated failure recovery & inference usage accounting",
    ],
    flow: [
      { label: "Creative Media", sublabel: "Multimodal Analysis", layer: "client" },
      { label: "FastAPI Orchestrator", sublabel: "Single-Flight & Cache", layer: "gateway" },
      { label: "Gemini + Pydantic", sublabel: "Structured Plans", layer: "service" },
      { label: "SQLite / PostgreSQL", sublabel: "Evidence & Caps", layer: "data" },
    ],
    githubUrl: "https://github.com/Puneet-devworks",
  },
  {
    id: "opspilot",
    title: "OpsPilot AI",
    subtitle: "Incident Intelligence · Multi-Agent Triage & Runbook RAG",
    badge: "Agentic AI",
    badgeVariant: "cyan",
    description:
      "Incident triage architecture retrieving operational runbooks via pgvector RAG and routing investigations across specialized log-analysis, service-health, and remediation agents.",
    tech: ["Python", "FastAPI", "LangGraph", "RAG", "pgvector", "MCP"],
    metricValue: "MCP",
    metricLabel: "Multi-Agent + Human Approval",
    hudStatus: "SUPERVISOR ROUTING // READ-ONLY DIAGNOSTICS",
    sparkline: [25, 38, 45, 58, 62, 74, 81, 88, 93, 97],
    highlights: [
      "Stateful LangGraph supervisor routing across log-analysis, service-health, and remediation-planning agents",
      "Read-only diagnostic MCP tool contracts with evidence aggregation and source-referenced incident responses",
      "Enforced human-in-the-loop approval gates and escalation paths prior to any remediation action",
    ],
    flow: [
      { label: "Incident Alert", sublabel: "Runbook Query", layer: "client" },
      { label: "LangGraph Supervisor", sublabel: "Stateful Routing", layer: "gateway" },
      { label: "Specialist Agents", sublabel: "Logs & Health MCP", layer: "service" },
      { label: "pgvector + Approval", sublabel: "Cited Remediation", layer: "data" },
    ],
  },
  {
    id: "group-booking",
    title: "Group Booking Engine (My Groups)",
    subtitle: "Classic Vacations · Enterprise Travel Booking",
    badge: "Travel-Tech",
    badgeVariant: "blue",
    description:
      "Owned Next.js group booking platform integrated with Java & Spring Boot services for hotels, round-trip flights, transfers, insurance, Cybersource payments, and statements.",
    tech: ["Next.js", "React", "Java", "Spring Boot", "AWS", "Cybersource"],
    metricValue: "140+",
    metricLabel: "Production Releases",
    hudStatus: "LATENCY < 45ms // AWS COST OPTIMIZED",
    sparkline: [22, 34, 28, 48, 42, 68, 60, 86, 78, 95],
    highlights: [
      "Owned end-to-end Next.js My Groups booking framework integrated with Java & Spring Boot REST APIs",
      "Built round-trip flight selection, hotel & transfer workflows, optional insurance, and statement views",
      "Integrated Cybersource payment validation and optimized AWS CloudWatch logging & retention to cut cloud costs",
    ],
    flow: [
      { label: "Next.js My Groups", sublabel: "Multi-Segment UI", layer: "client" },
      { label: "Auth & BFF", sublabel: "Pricing & Search", layer: "gateway" },
      { label: "Java / Spring Boot", sublabel: "Supplier & PNR Sync", layer: "service" },
      { label: "Cybersource + AWS", sublabel: "Payments & CloudWatch", layer: "data" },
    ],
  },
  {
    id: "hotel-orchestrator",
    title: "Hotel Offer Orchestrator",
    subtitle: "Durable Concurrent Supplier Search & Atomic Caching",
    badge: "Distributed Systems",
    badgeVariant: "emerald",
    description:
      "API and independent worker built with Temporal, Redis, and PostgreSQL for concurrent supplier searches, partial results, and atomic Lua cache replacement.",
    tech: ["TypeScript", "Express.js", "Temporal", "Redis", "PostgreSQL", "Docker"],
    metricValue: "LUA",
    metricLabel: "Atomic Cache + Temporal",
    hudStatus: "DURABLE WORKFLOWS // CONCURRENT SEARCH",
    sparkline: [28, 40, 36, 54, 62, 70, 78, 84, 90, 95],
    highlights: [
      "Durable Temporal workflows orchestrating concurrent supplier searches with progressive partial results",
      "Atomic Redis Lua cache replacement with TTL management and fast price-range filtering",
      "Full automated test suite and reproducible multi-service Docker Compose environment",
    ],
    flow: [
      { label: "Express.js API", sublabel: "Search & Filters", layer: "client" },
      { label: "Temporal Worker", sublabel: "Durable Fan-Out", layer: "gateway" },
      { label: "Supplier Adapters", sublabel: "Partial Aggregation", layer: "service" },
      { label: "Redis Lua + Postgres", sublabel: "Atomic Cache & State", layer: "data" },
    ],
  },
  {
    id: "centralized-auth",
    title: "Centralized Identity & Auth Platform",
    subtitle: "OAuth 2.0, OpenID Connect & PKCE Shared SSO",
    badge: "Security",
    badgeVariant: "amber",
    description:
      "Shared enterprise identity infrastructure featuring OIDC discovery, authorization code flow with PKCE, JWKS token verification, social login, and app onboarding.",
    tech: ["OAuth 2.0", "OpenID Connect", "PKCE", "JWKS", "MongoDB", "REST APIs"],
    metricValue: "OIDC",
    metricLabel: "PKCE + JWKS Verification",
    hudStatus: "ZERO-TRUST SSO // OAUTH 2.0 + PKCE",
    sparkline: [30, 42, 48, 56, 65, 72, 79, 85, 91, 94],
    highlights: [
      "Implemented standard OIDC discovery endpoints and authorization code flow with PKCE",
      "JWKS public-key rotation & token verification for downstream microservices and SPAs",
      "Social authentication providers and streamlined multi-application client onboarding in MongoDB",
    ],
    flow: [
      { label: "Client / SPA", sublabel: "PKCE Challenge", layer: "client" },
      { label: "OIDC Auth Server", sublabel: "Discovery & Consent", layer: "gateway" },
      { label: "Token & JWKS", sublabel: "JWT Signing & Keys", layer: "service" },
      { label: "MongoDB Store", sublabel: "Clients & Sessions", layer: "data" },
    ],
  },
  {
    id: "tradeastra",
    title: "TradeAstra",
    subtitle: "Multi-Market Paper Trading · GeeksforGeeks Codex Workshop (2026)",
    badge: "Real-Time Telemetry",
    badgeVariant: "cyan",
    description:
      "Market analytics and algorithmic paper-trading platform with interactive charts, trading signals, broker selection, PostgreSQL-backed trade worker, and OIDC SSO.",
    tech: ["Node.js", "React.js", "TypeScript", "PostgreSQL", "OIDC / PKCE"],
    metricValue: "2026",
    metricLabel: "GfG Codex Workshop",
    hudStatus: "CHROMIUM E2E VERIFIED // OIDC SSO",
    sparkline: [45, 38, 62, 55, 78, 69, 88, 74, 92, 96],
    highlights: [
      "Interactive technical analysis charts, trading signal exploration, and multi-market broker selection",
      "PostgreSQL-backed paper-trading execution worker integrated with OIDC/PKCE single sign-on",
      "Validated end-to-end trading and auth workflows via automated Chromium browser tests",
    ],
    flow: [
      { label: "React.js Charts", sublabel: "Signals & Orders", layer: "client" },
      { label: "OIDC / PKCE SSO", sublabel: "Authenticated Session", layer: "gateway" },
      { label: "Node.js + Worker", sublabel: "Paper-Trade Engine", layer: "service" },
      { label: "PostgreSQL", sublabel: "Positions & Ledger", layer: "data" },
    ],
    demoUrl: "https://bitbot.solutioneers.in",
    githubUrl: "https://github.com/Puneet-devworks",
  },
  {
    id: "resume-lens",
    title: "Resume Lens AI & TeleCore",
    subtitle: "Intelligent Resume Scoring & Conversational Voice AI",
    badge: "LLM Systems",
    badgeVariant: "blue",
    description:
      "LLM-powered resume parsing and scoring application (Python + React.js) alongside TeleCore, a standalone Voice & Conversational AI platform in active development.",
    tech: ["Python", "LLM Integration", "Voice AI", "React.js", "REST APIs"],
    metricValue: "AI",
    metricLabel: "Parsing + Voice Contracts",
    hudStatus: "LLM SCORING // CONVERSATIONAL VOICE",
    sparkline: [20, 34, 44, 52, 60, 68, 76, 82, 89, 93],
    highlights: [
      "Resume Lens AI: Python LLM backend + React interface for structured resume parsing and evaluation scoring",
      "TeleCore (in development): Standalone conversational Voice AI service with decoupled frontend/backend",
      "Designed reusable API integration contracts for external enterprise applications",
    ],
    flow: [
      { label: "React / Voice UI", sublabel: "Upload & Audio Stream", layer: "client" },
      { label: "REST Gateway", sublabel: "Integration Contracts", layer: "gateway" },
      { label: "Python LLM Core", sublabel: "Scoring & Dialog", layer: "service" },
      { label: "Structured Output", sublabel: "Evaluations & Logs", layer: "data" },
    ],
  },
  {
    id: "bizwapp",
    title: "BIZWAPP",
    subtitle: "Open-Source WhatsApp CRM & Workflow Automation",
    badge: "Open-Source",
    badgeVariant: "emerald",
    description:
      "WhatsApp-based CRM and workflow automation platform enabling businesses to manage leads, trigger event webhooks, and automate customer conversations.",
    tech: ["Node.js", "React", "Webhooks", "MongoDB"],
    metricValue: "ACTIVE",
    metricLabel: "Open Source CRM",
    hudStatus: "STATUS: ACTIVE // OPEN SOURCE",
    sparkline: [18, 28, 35, 32, 52, 49, 64, 70, 82, 90],
    highlights: [
      "Event-driven Node.js webhook ingestion for real-time WhatsApp message pipelines",
      "Automated multi-step workflow triggers, lead tagging & agent handoff",
      "Persistent conversation & contact state stored in MongoDB with a React operator console",
    ],
    flow: [
      { label: "WhatsApp Cloud API", sublabel: "Inbound Events", layer: "client" },
      { label: "Webhook Router", sublabel: "Node.js Express", layer: "gateway" },
      { label: "Automation Engine", sublabel: "CRM Workflows", layer: "service" },
      { label: "MongoDB + React", sublabel: "State & Agent UI", layer: "data" },
    ],
    demoUrl: "https://www.bizwapp.com",
    githubUrl: "https://github.com/Puneet-devworks",
  },
];

export interface ExperienceSubRole {
  organization: string;
  unit: string;
  period: string;
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  anchorId: string;
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  bullets: string[];
  subRoles?: ExperienceSubRole[];
  tech: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tbo",
    anchorId: "exp-tbo",
    company: "TBO.COM",
    companyUrl: "https://www.tbo.com",
    role: "Full Stack Developer",
    period: "Apr 2026 – Present",
    location: "Gurgaon, IN",
    badge: "Current Role · GenAI + Full-Stack",
    bullets: [
      "Agentic AI Booking Reconciliation & Exception Resolution: Built real-time Ancillary reconciliation (UAPI verification & duplicate checks) with a Python, LangChain & LangGraph extension for RAG-assisted error investigation, MCP tool calling, and human-approved recovery/refunds.",
      "Intelligent Agency Support Automation: Designed a LangGraph agentic workflow to classify agency emails, extract booking IDs & intents, query cancellation policies via typed tools, draft replies, and route refunds with safeguards for human approval.",
      "Ancillary Engineering Knowledge Assistant (RAG): Built an internal Python & LangChain RAG assistant with vector search for document-grounded technical Q&A across engineering and QA teams.",
      "Pay-by-Link & Core Ancillary Deliverables: Built async payment links with DB-backed outage recovery, integrated Leamigo, Full of Dreams & Hertz via UAPI, and delivered PAN verification, audit log sanitization, Euro Rail basket booking & transfer amendments.",
    ],
    tech: ["Python", "LangChain", "LangGraph", "MCP", "RAG", "React", "Next.js", "UAPI"],
  },
  {
    id: "classic",
    anchorId: "exp-classic",
    company: "CLASSIC VACATIONS",
    companyUrl: "https://www.classicvacations.com",
    role: "Software Development Engineer",
    period: "Aug 2023 – Mar 2026",
    location: "Remote",
    badge: "140+ Releases",
    bullets: [
      "Owned development of My Groups, a Next.js group booking platform integrated with Java and Spring Boot services supporting hotels, round-trip flights, transfers, optional insurance, payments, and statements.",
      "Enhanced Java and Spring Boot backend services, REST APIs, and external travel supplier integrations.",
      "Delivered 140+ production releases across pricing, booking, flight search, authentication, and Cybersource payment validation while optimizing AWS CloudWatch logging and retention to reduce cloud costs.",
    ],
    tech: ["Next.js", "React", "Java", "Spring Boot", "Cybersource", "AWS"],
  },
  {
    id: "sap",
    anchorId: "exp-sap",
    company: "SAP LABS",
    companyUrl: "https://www.sap.com",
    role: "Software Engineer",
    period: "Jul 2018 – Jul 2023",
    location: "Bangalore, IN",
    badge: "103 Features",
    bullets: [
      "Resolved Concur Receipts security vulnerabilities & microservice defects, led RSH-EAM SAPUI5/Fiori UI development (103 features), and built Daimler JIT/JIS OOABAP & RFC integrations.",
    ],
    subRoles: [
      {
        organization: "SAP Intelligent Spend and Business Network: SAP Concur",
        unit: "Concur Spend Engineering: Receipts",
        period: "Feb 2023 – Jul 2023",
        bullets: [
          "Resolved daily security vulnerability scan findings and microservice defects across production enterprise receipt processing.",
          "Strengthened CI/CD pipelines by tightening automated quality gates, test coverage, and release validation.",
          "Improved backend service stability and production readiness through targeted defect resolution and service optimization.",
        ],
      },
      {
        organization: "SAP Customer Innovation and Maintenance: RSH-EAM",
        unit: "Resource Scheduling for Maintenance Planners",
        period: "Apr 2020 – Jan 2023",
        bullets: [
          "Led UI development and delivered 103 features using JavaScript, SAPUI5, SAP Fiori, and OData-enabled ABAP services.",
          "Conducted code reviews, built UX/DX proofs of concept, and resolved priority customer incidents via SAP Notes.",
        ],
      },
      {
        organization: "SAP Innovative Business Solutions: Daimler (Mercedes-Benz)",
        unit: "JIS Implementation",
        period: "Aug 2018 – Nov 2019",
        bullets: [
          "Maintained mission-critical ABAP enterprise reports supporting JIT/JIS spare-parts data exchange and plant logistics workflows.",
          "Developed modular OOABAP and RFC-based integrations for reliable cross-system enterprise synchronization.",
        ],
      },
    ],
    tech: ["Java", "Spring Boot", "SAPUI5", "SAP Fiori", "OData", "CI/CD", "OOABAP / RFC"],
  },
];

export const EDUCATION = {
  degree: "B.Tech. in Electronics & Communication Engineering (E.C.E.)",
  institution: "NIT Allahabad",
  institutionUrl: "https://www.mnnit.ac.in/",
  period: "2014 – 2018",
  cpi: "CPI: 8.24 / 10",
  highlight: "UPSEE 2014: Rank 5 · Festival Secretary, Avishkar 2017",
  awards: [
    {
      title: "HackerRank Orchestrate",
      detail:
        "AI advertising decision engine (Python, Gemini, SQLite) — passed 73/73 offline tests & 37/37 gold validation cases.",
    },
  ],
} as const;

export interface CareerWaypoint {
  id: string;
  year: string;
  shortTitle: string;
  title: string;
  role: string;
  badge: string;
  sectionId: string;
  xp: number;
  bullets: string[];
  tech: string[];
  isContactBeacon?: boolean;
}

export const CAREER_WAYPOINTS: CareerWaypoint[] = [
  {
    id: "mnnit",
    year: "2014",
    shortTitle: "MNNIT · UPSEE #5",
    title: "NIT ALLAHABAD · 2014–2018",
    role: "B.Tech. in E.C.E. (CPI: 8.24/10) · UPSEE 2014 Rank 5",
    badge: "ORIGIN CHECKPOINT // CPI 8.24",
    sectionId: "education",
    xp: 250,
    bullets: [
      "Secured 5th Rank in UPSEE 2014 state engineering entrance exam",
      "B.Tech. E.C.E. from NIT Allahabad (2014–2018) with CPI 8.24/10",
      "Festival Secretary, Avishkar 2017 & Mess Manager (2015–2017)",
    ],
    tech: ["Algorithms", "Systems", "Leadership", "E.C.E."],
  },
  {
    id: "sap",
    year: "2018",
    shortTitle: "SAP LABS",
    title: "SAP LABS · 2018–2023",
    role: "Software Engineer — Concur, RSH-EAM (SAPUI5/Fiori) & Daimler",
    badge: "103 FEATURES | SAPUI5 / CONCUR",
    sectionId: "exp-sap",
    xp: 250,
    bullets: [
      "SAP Concur: Security vulnerability fixes & CI/CD quality gates",
      "RSH-EAM: Led UI dev, 103 features (SAPUI5, SAP Fiori, OData ABAP)",
      "Daimler: JIT/JIS plant logistics via OOABAP & RFC modules",
    ],
    tech: ["Java", "Spring Boot", "SAPUI5", "SAP Fiori", "ABAP"],
  },
  {
    id: "classic",
    year: "2023",
    shortTitle: "CLASSIC VACATIONS",
    title: "CLASSIC VACATIONS · 2023–2026",
    role: "SDE — My Groups (Next.js & Spring Boot) + Cybersource",
    badge: "140+ PRODUCTION RELEASES | AWS COST OPT",
    sectionId: "exp-classic",
    xp: 250,
    bullets: [
      "Owned Next.js My Groups booking platform + Java/Spring Boot APIs",
      "Hotels, round-trip flights, transfers, insurance & Cybersource payments",
      "140+ production releases & AWS CloudWatch cost optimization",
    ],
    tech: ["Next.js", "Java", "Spring Boot", "Cybersource", "AWS"],
  },
  {
    id: "tbo",
    year: "2026",
    shortTitle: "TBO.COM",
    title: "TBO.COM · 2026–PRESENT",
    role: "Full Stack & Agentic AI — Reconciliation, Support RAG & Pay-by-Link",
    badge: "LANGGRAPH + MCP + RAG | UAPI",
    sectionId: "exp-tbo",
    xp: 250,
    bullets: [
      "Agentic AI booking reconciliation & agency support automation (LangGraph/MCP)",
      "Internal Ancillary Engineering RAG knowledge assistant (Python/LangChain)",
      "Pay-by-Link, Leamigo/Hertz/Full of Dreams UAPI & Euro Rail basket booking",
    ],
    tech: ["Python", "LangGraph", "MCP", "RAG", "UAPI"],
  },
  {
    id: "projects",
    year: "BUILD",
    shortTitle: "AI & DISTRIBUTED",
    title: "FLAGSHIP PROJECTS · AD-ASTRA, OPSPILOT & MORE",
    role: "AdAstra (73/73), OpsPilot AI, Hotel Orchestrator, Auth & TradeAstra",
    badge: "GEN-AI | TEMPORAL | OIDC",
    sectionId: "work",
    xp: 250,
    bullets: [
      "AdAstra: Multimodal Gemini AI decision engine (73/73 tests, 37/37 gold)",
      "OpsPilot AI: Multi-agent incident triage with pgvector RAG & MCP",
      "Hotel Offer Orchestrator (Temporal/Redis/Lua), OIDC Auth & TradeAstra",
    ],
    tech: ["FastAPI", "LangGraph", "Temporal", "pgvector", "OIDC"],
  },
  {
    id: "contact",
    year: "LINK",
    shortTitle: "CONTACT BEACON",
    title: "CONTACT BEACON · INDIA",
    role: "Generative AI Engineer & Full Stack Developer",
    badge: "EMAIL & RESUME UNLOCKED",
    sectionId: "contact",
    xp: 250,
    bullets: [
      "Direct Email: puneet.devdomain@gmail.com",
      "Phone: +91 7844970993 · LinkedIn: /in/puneet-tiwari",
      "Download Resume PDF or copy contact details instantly below",
    ],
    tech: ["puneet.devdomain@gmail.com", "Resume PDF", "Bangalore, IN"],
    isContactBeacon: true,
  },
];
