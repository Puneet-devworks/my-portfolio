export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const PROFILE = {
  name: "Puneet Tiwari",
  monogram: "PT",
  location: "Bangalore, IN",
  email: "puneet.devdomain@gmail.com",
  phone: "+91 7844970993",
  linkedin: "https://www.linkedin.com/in/puneet-tiwari",
  github: "https://github.com/Puneet-devworks",
  resumePath: `${BASE_PATH}/Puneet_Tiwari_Resume.pdf`,
  photoPath: `${BASE_PATH}/me.jpg`,
  photoPlaceholderPath: `${BASE_PATH}/me-placeholder.svg`,
  defaultBadge: "Senior Full-Stack Engineer",
  hudBadge: "PROTOCOL ACTIVE · Puneet Tiwari · Software Engineer",
  headline: "I architect scalable & resilient full-stack platforms, microservices, and AI-driven systems for travel, fintech, and enterprise domains.",
  summary:
    "8+ years of engineering high-throughput booking systems, payment gateways, enterprise microservices, and AI, RAG & Agentic Systems at TBO.COM, Classic Vacations, and SAP Labs.",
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
    id: "react",
    name: "React",
    shortCode: "RCT",
    accent: "#38bdf8",
    experience: "6+ YRS // PRODUCTION UI",
    detail:
      "Contrubuted to Classic Vacations Group Booking UI, TBO Sightseeing/Transfers/Car/Rail products , Gantt Chart upgrades in Resource Scheduling at SAP Enterprise Asset Management",
    positionClass: "top-6 -left-5 sm:-left-12",
    leaderCoords: { x1: 112, y1: 102, x2: 40, y2: 68 },
  },
  {
    id: "java",
    name: "Java",
    shortCode: "JAV",
    accent: "#fb923c",
    experience: "5+ YRS // ENTERPRISE BACKEND",
    detail:
      "Core backend engineering for Plex and SAP Concur microservices, fault-tolerant REST services, and automated quality gates.",
    positionClass: "top-1/2 -left-6 sm:-left-14 -translate-y-1/2",
    leaderCoords: { x1: 92, y1: 180, x2: 24, y2: 180 },
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortCode: "NXT",
    accent: "#e2e8f0",
    experience: "4+ YRS // SSR & APP ROUTER",
    detail:
      "Built high-throughput booking frameworks, multi-segment search funnels, and TradeAstra telemetry dashboards.",
    positionClass: "bottom-7 -left-3 sm:-left-10",
    leaderCoords: { x1: 118, y1: 248, x2: 44, y2: 280 },
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortCode: "MDB",
    accent: "#22c55e",
    experience: "NOSQL // DOCUMENT STORES",
    detail:
      "Designed flexible conversation, CRM lead, and webhook event schemas for BizWapp and high-throughput Node.js services.",
    positionClass: "-top-3 left-1/2 -translate-x-1/2",
    leaderCoords: { x1: 180, y1: 86, x2: 180, y2: 26 },
  },
  {
    id: "sql",
    name: "SQL",
    shortCode: "SQL",
    accent: "#38bdf8",
    experience: "RELATIONAL DATA & TUNING",
    detail:
      "Transactional booking ledgers, receipts schemas, query optimization, and enterprise reporting across SAP & travel-tech.",
    positionClass: "-bottom-3 left-1/2 -translate-x-1/2",
    leaderCoords: { x1: 180, y1: 274, x2: 180, y2: 334 },
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortCode: "NOD",
    accent: "#4ade80",
    experience: "5+ YRS // EVENT-DRIVEN APIS",
    detail:
      "Engineered WhatsApp webhook orchestration for BizWapp, BFF layers, and resilient supplier integration bridges.",
    positionClass: "top-5 -right-4 sm:-right-10",
    leaderCoords: { x1: 246, y1: 98, x2: 316, y2: 64 },
  },
  {
    id: "springboot",
    name: "Spring Boot",
    shortCode: "SPR",
    accent: "#22c55e",
    experience: "5 YRS // SAP CONCUR MICROSERVICES",
    detail:
      "Delivered backend stability, CI/CD quality gates, and 103 features across Classic Vacations & SAP Concur Receipts microservices.",
    positionClass: "top-1/2 -right-7 sm:-right-16 -translate-y-1/2",
    leaderCoords: { x1: 268, y1: 180, x2: 338, y2: 180 },
  },
  {
    id: "aws",
    name: "AWS",
    shortCode: "AWS",
    accent: "#f59e0b",
    experience: "CLOUD & COST OPTIMIZATION",
    detail:
      "Production cloud infrastructure, CloudWatch logging cost optimization, and multi-region release automation.",
    positionClass: "bottom-6 -right-3 sm:-right-8",
    leaderCoords: { x1: 242, y1: 250, x2: 312, y2: 284 },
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
    id: "frontend",
    title: "Frontend & UI",
    code: "MOD-01 // UI",
    description: "Design-system engineering & high-conversion booking workflows",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SAP UI5"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    code: "MOD-02 // CORE",
    description: "Fault-tolerant microservices & multi-supplier REST integrations",
    skills: ["Node.js", "Java", "Spring Boot", ".NET", "REST APIs"],
  },
  {
    id: "cloud",
    title: "Cloud & Data",
    code: "MOD-03 // DATA",
    description: "Cloud cost optimization, persistence layers & automated pipelines",
    skills: ["AWS", "SQL", "MongoDB", "Firebase", "CI/CD"],
  },
  {
    id: "architecture",
    title: "Architecture, AI & Domain",
    code: "MOD-04 // ARCH + AI",
    description: "Distributed travel engines, RAG pipelines & autonomous agentic workflows",
    skills: [
      "Microservices",
      "System Design",
      "AI / RAG",
      "Agentic Systems",
      "Payment Gateways",
      "Supplier UAPI",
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
    id: "group-booking",
    title: "Group Booking Engine",
    subtitle: "Classic Vacations · Enterprise Travel Booking",
    badge: "Travel-Tech",
    badgeVariant: "blue",
    description:
      "Optimised the React & Next.js UI framework for multi-segment air booking, travel agents' call-center app (Plex), Cybersource payment validation and AWS cost optimization.",
    tech: ["Next.js", "React", "AWS", "Cybersource"],
    metricValue: "140+",
    metricLabel: "Production Releases",
    hudStatus: "LATENCY < 45ms // AWS OPTIMIZED",
    sparkline: [22, 34, 28, 48, 42, 68, 60, 86, 78, 95],
    highlights: [
      "Designed modular React/Next.js booking framework for group & call-center flows",
      "Built round-trip air booking, multi-segment search & passenger validation",
      "Integrated Cybersource payment gateway with tokenized card & fraud checks",
      "Shipped 140+ production releases and cut AWS CloudWatch billing via log tuning",
    ],
    flow: [
      { label: "Next.js Booking UI", sublabel: "Multi-segment SSR", layer: "client" },
      { label: "BFF API Layer", sublabel: "Session & Pricing", layer: "gateway" },
      { label: "Air & PNR Engine", sublabel: "GDS / Carrier Sync", layer: "service" },
      { label: "Cybersource + AWS", sublabel: "3DS Payments & Logs", layer: "data" },
    ],
  },
  {
    id: "concur-receipts",
    title: "Concur Receipts Microservices",
    subtitle: "SAP Labs · Scalable Receipts Engine",
    badge: "Enterprise",
    badgeVariant: "amber",
    description:
      "Engineered Java & Spring Boot microservices for global spend and receipt processing, strengthened CI/CD quality gates, and led the SAP UI5 team for 6 months.",
    tech: ["Spring Boot", "Java", "Microservices", "CI/CD", "SAP UI5"],
    metricValue: "103",
    metricLabel: "Features Delivered",
    hudStatus: "CI/CD GATES // 99.9% STABILITY",
    sparkline: [30, 35, 44, 42, 58, 63, 72, 75, 88, 94],
    highlights: [
      "Hardened Java & Spring Boot microservices processing enterprise receipts at scale",
      "Delivered 103 features and led the resource scheduling UI team (SAP UI5) for 6 months",
      "Strengthened CI/CD quality gates, automated test coverage & release validation",
      "Built JIT/JIS spare-parts logistics integrations via ABAP reports & RFC modules",
    ],
    flow: [
      { label: "SAP UI5 Console", sublabel: "Scheduling & Spend", layer: "client" },
      { label: "API Gateway", sublabel: "OAuth & Routing", layer: "gateway" },
      { label: "Receipts Service", sublabel: "Java / Spring Boot", layer: "service" },
      { label: "RFC & CI/CD Store", sublabel: "ABAP / SQL / Gates", layer: "data" },
    ],
  },
  {
    id: "bizwapp",
    title: "BizWapp",
    subtitle: "Open-Source WhatsApp CRM & Automation",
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
      "Persistent conversation & contact state stored in MongoDB",
      "Responsive React operator console for campaign and support teams",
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
  {
    id: "tradeastra",
    title: "TradeAstra (BITBOT)",
    subtitle: "FinTech Dashboard · Algorithmic Trading & Telemetry",
    badge: "Real-Time Telemetry",
    badgeVariant: "cyan",
    description:
      "Algorithmic automated trading & technical analysis dashboard powered by the Delta Exchange API with live WebSocket order-book telemetry and strategy execution.",
    tech: ["Next.js", "WebSockets", "Tailwind CSS", "REST APIs"],
    metricValue: "LIVE",
    metricLabel: "Real-Time Telemetry",
    hudStatus: "TELEMETRY: REAL-TIME // DELTA API",
    sparkline: [45, 38, 62, 55, 78, 69, 88, 74, 92, 96],
    highlights: [
      "Low-latency WebSocket market feed ingestion from Delta Exchange",
      "Automated technical analysis indicators & configurable signal triggers",
      "Authenticated REST execution pipeline with position & risk telemetry",
      "Clean Next.js + Tailwind dashboard for monitoring live PnL and fills",
    ],
    flow: [
      { label: "Delta WS Stream", sublabel: "Orderbook & Ticks", layer: "client" },
      { label: "TA Signal Engine", sublabel: "RSI / EMA / Rules", layer: "gateway" },
      { label: "Order Dispatcher", sublabel: "Signed REST API", layer: "service" },
      { label: "Next.js Telemetry", sublabel: "Live PnL & Alerts", layer: "data" },
    ],
    demoUrl: "https://bitbot.solutioneers.in",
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
    badge: "Current Role",
    bullets: [
      "Building ancillary booking platforms across sightseeing, transfers, car rentals, and rail.",
      "Integrated global travel suppliers including Leamigo, Hertz, and Full of Dreams via UAPI with request/response mapping and availability handling.",
      "Delivered Pay By Link, Voucher Revamp, and Favorites workflows across customer-facing ancillary applications.",
    ],
    tech: ["React", "Next.js", "Node.js", "UAPI", "REST APIs"],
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
      "Designed the UI framework of the Group Booking & call-center platforms using React and Next.js.",
      "Developed round-trip air booking, multi-segment search, passenger details, and Cybersource payment validation flows.",
      "Delivered 140+ production releases and reduced AWS billing through targeted CloudWatch logging optimization.",
    ],
    tech: ["React", "Next.js", "Cybersource", "AWS", "REST APIs"],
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
      "Engineered Concur Receipts microservices in Java and Spring Boot, led RSH-EAM SAP UI5 development (103 features), and built Daimler JIT/JIS OOABAP & RFC integrations.",
    ],
    subRoles: [
      {
        organization: "SAP Intelligent Spend and Business Network: SAP Concur",
        unit: "Concur Spend Engineering: Receipts",
        period: "Feb 2023 – Jul 2023",
        bullets: [
          "Remediated daily security vulnerability scan findings and maintained production Java/Spring Boot microservices for enterprise receipt processing.",
          "Strengthened CI/CD pipelines by tightening automated quality gates, expanding test coverage, and accelerating release validation.",
          "Improved backend service stability and production readiness by resolving defects and streamlining microservice behavior.",
        ],
      },
      {
        organization: "SAP Customer Innovation and Maintenance: RSH-EAM",
        unit: "Resource Scheduling for Maintenance Planners",
        period: "Apr 2020 – Jan 2023",
        bullets: [
          "Engineered and reviewed 103 production features across multiple releases using JavaScript and SAP UI5 SDK, delivering priority SAP Notes on schedule.",
          "Led UI development for 6 months while driving end-to-end resolution of high-priority customer incidents.",
          "Built technical PoCs to elevate developer experience, scheduling UI responsiveness, and customer UX.",
        ],
      },
      {
        organization: "SAP Innovative Business Solutions: Daimler (Mercedes-Benz)",
        unit: "JIS Implementation",
        period: "Aug 2018 – Nov 2019",
        bullets: [
          "Maintained mission-critical ABAP enterprise reports supporting JIT/JIS spare-parts data exchange and plant logistics workflows.",
          "Developed modular OOABAP and RFC-based integrations to ensure reliable cross-system enterprise synchronization.",
        ],
      },
    ],
    tech: ["Java", "Spring Boot", "SAP UI5", "CI/CD", "OOABAP / RFC"],
  },
];

export const EDUCATION = {
  degree: "B.Tech. in Electronics & Communication Engineering (E.C.E.)",
  institution: "NIT Allahabad",
  institutionUrl: "https://www.mnnit.ac.in/",
  period: "2014 – 2018",
  highlight: "5th Rank Holder in UPSEE (2014)",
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
    role: "B.Tech. in E.C.E. & 5th Rank Holder in UPSEE (2014)",
    badge: "ORIGIN CHECKPOINT // RANK #5",
    sectionId: "education",
    xp: 250,
    bullets: [
      "Secured 5th Rank in UPSEE 2014 state engineering entrance exam",
      "Graduated with B.Tech. in E.C.E. from MNNIT Allahabad (2014–2018)",
      "Festival Secretary (Avishkar 2017) & Mess Manager (2015–2017)",
    ],
    tech: ["Algorithms", "Systems", "Leadership", "E.C.E."],
  },
  {
    id: "sap",
    year: "2018",
    shortTitle: "SAP LABS",
    title: "SAP LABS · 2018–2023",
    role: "Software Engineer — Concur Receipts & SAP UI5 Lead",
    badge: "103 FEATURES | 6-MO UI LEAD",
    sectionId: "exp-sap",
    xp: 250,
    bullets: [
      "Java & Spring Boot microservices for Concur Receipts spend processing",
      "Delivered 103 features & led SAP UI5 scheduling team for 6 months",
      "Strengthened CI/CD quality gates & JIT/JIS ABAP/RFC integrations",
    ],
    tech: ["Java", "Spring Boot", "SAP UI5", "CI/CD"],
  },
  {
    id: "classic",
    year: "2023",
    shortTitle: "CLASSIC VACATIONS",
    title: "CLASSIC VACATIONS · 2023–2026",
    role: "SDE — Group Booking Engine & Cybersource Payments",
    badge: "140+ PRODUCTION RELEASES | AWS COST OPT",
    sectionId: "exp-classic",
    xp: 250,
    bullets: [
      "Designed React & Next.js Group Booking UI framework from the ground up",
      "Multi-segment air search, passenger details & Cybersource payment validation",
      "140+ production releases & significant AWS logging cost reduction",
    ],
    tech: ["React", "Next.js", "Cybersource", "AWS"],
  },
  {
    id: "tbo",
    year: "2026",
    shortTitle: "TBO.COM",
    title: "TBO.COM · 2026–PRESENT",
    role: "Full Stack Developer — Ancillary Booking & UAPI",
    badge: "ANCILLARY BOOKING | PAY BY LINK",
    sectionId: "exp-tbo",
    xp: 250,
    bullets: [
      "Ancillary booking platforms for sightseeing, transfers, car rentals & rail",
      "Supplier UAPI integrations: Leamigo, Hertz & Full of Dreams",
      "Shipped Pay By Link, Voucher Revamp & Favorites workflows",
    ],
    tech: ["React", "Next.js", "Node.js", "UAPI"],
  },
  {
    id: "projects",
    year: "PROJECTS",
    shortTitle: "BizWapp & TradeAstra",
    title: "SIDE PROJECTS · BIZWAPP & TRADEASTRA",
    role: "Open-Source WhatsApp CRM & Delta Exchange Trading Bot",
    badge: "OPEN-SOURCE | REAL-TIME TELEMETRY",
    sectionId: "work",
    xp: 250,
    bullets: [
      "BIZWAPP: WhatsApp CRM & webhook automation (Node.js, React, MongoDB)",
      "TradeAstra (BITBOT): Algorithmic trading & TA via Delta Exchange WebSockets",
      "Live production deployments with real-time telemetry dashboards",
    ],
    tech: ["Node.js", "Next.js", "WebSockets", "MongoDB"],
  },
  {
    id: "contact",
    year: "LINK",
    shortTitle: "CONTACT BEACON",
    title: "CONTACT BEACON · BANGALORE, IN",
    role: "Ready for Senior Full-Stack & Architecture Roles",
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
