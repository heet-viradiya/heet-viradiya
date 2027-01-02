export type ProjectSlug =
  | "369-tradedesk"
  | "ipolog"
  | "banklog"
  | "learnops"
  | "campusclaim"
  | "present-perfect";

export type ProjectCategory = "finance" | "platforms-ai";

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  domain: string;
  heroColor: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  /** Omitted for client projects whose source is private. */
  repoUrl?: string;
  stack: string[];
  impact: string;
  overview: string;
  highlights: string[];
  problemColumn: string;
  architectureColumn: string;
  systemSpecs: ProjectSpec[];
}

export const PROFILE = {
  name: "Heet Viradiya",
  shortMark: "HV",
  role: "Full-Stack Developer",
  location: "Ahmedabad, India",
  phone: "+91 6355410801",
  email: "hpviradiya05@gmail.com",
  domain: "heet-viradiya.vercel.app",
  portfolioUrl: "https://heet-viradiya.vercel.app",
  linkedin: "https://www.linkedin.com/in/heet-viradiya",
  github: "https://github.com/heet-viradiya",
  resumeHref: "/Heet Viradiya Full Stack Developer Resume.pdf",
  summary:
    "I build full-stack web apps with Next.js, React, and TypeScript. My shipped systems link biomass trades to settlements, coordinate 50+ IPO & ASBA accounts, reconcile multi-account bank ledgers, run 4-role academic workflows, and curate gifts with Generative AI.",
  languages: ["English", "Gujarati", "Hindi"],
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "369-tradedesk",
    index: "01",
    title: "369 TradeDesk",
    subtitle: "Biomass Trading and Settlement Desk",
    category: "finance",
    categoryLabel: "Trading & Settlement System",
    domain: "369 BIO-ENERGY",
    heroColor: "#163024",
    accentColor: "#6EE7B7",
    image: "/369TradeDesk.png",
    imageAlt:
      "369 TradeDesk executive dashboard showing FY 2026-27 finalized net profit, net sales, revenue trend chart, and margin mix",
    liveUrl: "https://369-tradedesk.vercel.app/",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Recharts",
      "ExcelJS",
    ],
    impact:
      "Connects 1:1:1 biomass pellet purchases, vehicle trips, and sales invoices for 369 BIO-ENERGY using BigInt paise arithmetic, Largest Remainder allocation, FIFO/manual invoice settlement, and ExcelJS/CSV financial exports.",
    overview:
      "An internal biomass trading and financial settlement platform built for 369 BIO-ENERGY across purchases, transport freight, client sales, deductions, and ageing liabilities.",
    highlights: [
      "Links strictly 1:1:1 purchase invoices, vehicle freight trips, and sales invoices under immutable TRD IDs with pre-close quantity and GST validation gates.",
      "Computes all currency math in integer paise with BigInt half-up rounding and deterministic Largest Remainder splitting so proportional costs never drift.",
      "Allocates customer, supplier, and transporter payments via FIFO oldest-due order or manual targets, recalculates backdated edits, and exports multi-sheet ExcelJS reports.",
    ],
    problemColumn:
      "Direct biomass trading spans supplier purchase invoices, company or client freight trips, GST eligibility checks, deductions, and partial payments. Floating-point splits and backdated ledger adjustments quickly introduce cent-level balance mismatches.",
    architectureColumn:
      "Engineered on Next.js Server Actions, TypeScript, Zod schemas, Supabase Auth, and PostgreSQL. Domain modules in lib/finance enforce branded Paise and MilliTonnes types, overdue ageing bands (1–30, 31–60, 61–90, 90+ days), and April–March financial year rules.",
    systemSpecs: [
      { label: "Precision", value: "BigInt half-up paise + Largest Remainder" },
      { label: "Trade Rules", value: "1:1:1 linking + GST close validation" },
      { label: "Settlement", value: "FIFO/manual allocation + ExcelJS export" },
    ],
  },
  {
    slug: "ipolog",
    index: "02",
    title: "IPOLog",
    subtitle: "Multi-Account IPO & ASBA Command Center",
    category: "finance",
    categoryLabel: "Portfolio & Batch Ledger",
    domain: "IPO & ASBA Tracking",
    heroColor: "#17253B",
    accentColor: "#93C5FD",
    image: "/IPOLog.png",
    imageAlt:
      "IPOLog portfolio command center displaying realized profit across 52 accounts, 307 bids filed, allotment win rate, and ASBA utilization",
    liveUrl: "https://ipolog.vercel.app/",
    repoUrl: "https://github.com/heet-viradiya/ipolog",
    stack: [
      "Next.js",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "Upstox API",
      "Recharts",
    ],
    impact:
      "Tracks IPO applications across 50+ family and partner accounts, imports live IPO schedules via Upstox, commits bulk updates in 450-record Firestore batches, and generates WhatsApp settlement summaries with UPI payment links.",
    overview:
      "A multi-account IPO portfolio, bank ASBA utilization, and profit-sharing settlement tracker built to eliminate manual spreadsheet reconciliation across dozens of investor profiles.",
    highlights: [
      "Prevents duplicate category bids per investor account while supporting bulk multi-account applications and 450-record chunked Firestore writeBatch settlement commits.",
      "Integrates Upstox market feeds with in-memory TTL caching to normalize active IPO schedules, lot sizes, price bands, and live grey/listing benchmarks.",
      "Calculates realized and unrealized gains per profit-share percentage and formats copy-ready WhatsApp settlement breakdowns with pre-filled upi://pay links.",
    ],
    problemColumn:
      "Coordinating IPO applications across family and partner accounts requires tracking bank ASBA mandates, share/lot allotment outcomes, listing exits, and customized profit-sharing payouts without manual calculation errors.",
    architectureColumn:
      "Built on Next.js, TypeScript, Firebase Auth, and Firestore with modular calculation libraries for category inference, allotment win rates, ASBA bank utilization, and one-click partner settlement formatting.",
    systemSpecs: [
      { label: "Batch Commits", value: "450-record Firestore writeBatch chunks" },
      { label: "Market Feed", value: "Upstox provider with 60s TTL normalization" },
      { label: "Payouts", value: "Profit-share math + WhatsApp UPI deep links" },
    ],
  },
  {
    slug: "banklog",
    index: "03",
    title: "BankLog",
    subtitle: "Personal Finance & Cash Flow Ledger",
    category: "finance",
    categoryLabel: "Atomic Multi-Account Ledger",
    domain: "Personal Finance",
    heroColor: "#112A24",
    accentColor: "#34D399",
    image: "/BankLog.png",
    imageAlt:
      "BankLog personal finance dashboard displaying total net balance across 4 accounts, 6-month cash flow trend chart, and recent transactions",
    liveUrl: "https://banklog.vercel.app/",
    repoUrl: "https://github.com/heet-viradiya/banklog",
    stack: [
      "Next.js",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "Recharts",
      "SheetJS (xlsx)",
      "jsPDF",
    ],
    impact:
      "Unifies multi-account balances, transfers, recurring schedules, 6-month Recharts cash flow analytics, Excel/CSV bank statement imports, and jsPDF ledger reports backed by atomic Firestore transactions.",
    overview:
      "A real-time personal finance ledger tracking liquid net worth across multiple bank accounts, income/expense categories, recurring bills, and structured statement imports and exports.",
    highlights: [
      "Executes income, expense, and inter-account transfer updates inside strict read-before-write Firestore runTransaction blocks so liquid account balances never drift.",
      "Parses multi-column CSV and Excel bank statements via SheetJS with flexible header normalization (date, narration, debit/credit columns) and validation previews.",
      "Automates daily/weekly/monthly/yearly recurring entries, visualizes cash flow trends in Recharts, and exports formatted PDF reports via jspdf-autotable.",
    ],
    problemColumn:
      "Tracking multiple bank accounts alongside recurring transactions and messy bank CSV exports often leads to balance drift during concurrent edits or tedious manual reformatting before reporting.",
    architectureColumn:
      "Constructed with Next.js, TypeScript, Firebase Auth, and live Firestore onSnapshot listeners paired with atomic account-balance transactions, SheetJS spreadsheet ingestion, and jsPDF report generation.",
    systemSpecs: [
      { label: "Consistency", value: "Read-before-write Firestore runTransaction" },
      { label: "Ingestion", value: "SheetJS Excel/CSV bank header normalization" },
      { label: "Reporting", value: "Recharts cash flow + jsPDF statement export" },
    ],
  },
  {
    slug: "learnops",
    index: "04",
    title: "LearnOps",
    subtitle: "Multi-Role Academic Operations ERP",
    category: "platforms-ai",
    categoryLabel: "Academic ERP & RBAC",
    domain: "Higher Education",
    heroColor: "#1A2238",
    accentColor: "#93C5FD",
    image: "/LearnOps.png",
    imageAlt:
      "LearnOps admin portal showing total users, departments, courses, recent student/professor/HOD accounts, and activity audit stream",
    liveUrl: "https://learnops.vercel.app/",
    repoUrl: "https://github.com/heet-viradiya/learnops",
    stack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Clerk Auth",
      "Cloudinary",
      "Recharts",
    ],
    impact:
      "Orchestrates 18 MongoDB/Mongoose domain models behind Clerk webhook sync and 4 RBAC portals (Admin, HOD, Professor, Student) with bulk CSV student onboarding, Cloudinary uploads, SSE live alerts, and HOD analytics heatmaps.",
    overview:
      "An end-to-end academic management platform connecting institutional setup, CSV/Excel roster imports, individual and group coursework (ALAs), grading workflows, and traceable audit logs.",
    highlights: [
      "Models departments, diploma/UG/PG courses, semesters, subjects, classes, and offerings across 18 Mongoose schemas protected by role-scoped middleware.",
      "Syncs user lifecycle events with Clerk and Svix webhooks, accepts individual or group assignments up to 30MB via Cloudinary, and tracks late-submission penalties.",
      "Streams real-time alerts via Server-Sent Events (/api/notifications/stream), runs deadline reminder cron endpoints, and records 26+ audit action types.",
    ],
    problemColumn:
      "Academic institutions manage coursework, class rosters, and grading across four distinct permission levels; ad-hoc spreadsheets create permission leaks, missed deadlines, and unrecorded administrative edits.",
    architectureColumn:
      "Built on Next.js Server Actions, Zod validation, Clerk RBAC, MongoDB/Mongoose, Cloudinary asset management, SSE real-time notifications, and Recharts HOD grading/submission heatmaps.",
    systemSpecs: [
      { label: "Data Model", value: "18 Mongoose schemas + Clerk Svix sync" },
      { label: "Permissions", value: "Admin · HOD · Professor · Student RBAC" },
      { label: "Realtime", value: "SSE notifications + cron deadline reminders" },
    ],
  },
  {
    slug: "campusclaim",
    index: "05",
    title: "CampusClaim",
    subtitle: "Smart Campus Lost & Found Portal",
    category: "platforms-ai",
    categoryLabel: "Campus Recovery Platform",
    domain: "Lost & Found Workflow",
    heroColor: "#24221F",
    accentColor: "#E7DFD1",
    image: "/CampusClaim.png",
    imageAlt:
      "CampusClaim dashboard displaying reported items, active claims, match rate KPIs, claim status badges, and recent match activity",
    liveUrl: "https://campusclaim.vercel.app/",
    repoUrl: "https://github.com/heet-viradiya/campusclaim",
    stack: [
      "Next.js",
      "TypeScript",
      "React 19",
      "Tailwind CSS v4",
      "Framer Motion",
      "Vercel Blob",
    ],
    impact:
      "Centralizes campus lost-and-found reporting with a multi-step intake wizard, searchable recovery feed, ownership proof claim reviews, claimant messaging threads, and an editorial admin moderation console.",
    overview:
      "A campus recovery portal designed to replace scattered notice boards with structured lost/found reporting, match tracking, proof verification claims, and admin moderation workflows.",
    highlights: [
      "Guides reporters through a multi-step item submission wizard with location metadata, item categories, photo galleries, and verification status tracking.",
      "Provides a unified dashboard tracking reported items, active claims, match rates, and lifecycle transitions (Open, Pending, Reviewing, Approved, Returned).",
      "Includes claimant-to-finder chat interfaces, multi-tab privacy/notification settings, and an admin verification workspace powered by React 19 Compiler & Framer Motion.",
    ],
    problemColumn:
      "Valuable student ID cards, keys, electronics, and bags go unclaimed on campuses because physical notice boards lack search, ownership verification steps, and status visibility.",
    architectureColumn:
      "Structured as a modular Next.js App Router application featuring domain schemas for items and claims, Vercel Blob upload endpoints, API routes for reporting/claiming, and animated editorial dashboards.",
    systemSpecs: [
      { label: "Intake Flow", value: "Multi-step wizard + location/category filters" },
      { label: "Verification", value: "Proof claims + Pending/Reviewing/Approved" },
      { label: "UI System", value: "React 19 Compiler + Framer Motion choreography" },
    ],
  },
  {
    slug: "present-perfect",
    index: "06",
    title: "Present Perfect",
    subtitle: "Atelier — Bespoke AI Gifting Concierge",
    category: "platforms-ai",
    categoryLabel: "Generative AI Product",
    domain: "AI Gifting & Curation",
    heroColor: "#332218",
    accentColor: "#FDBA74",
    image: "/PresentPerfect.png",
    imageAlt:
      "Present Perfect concierge hub dashboard with recipient dossiers, active gift pipelines, saved vault, and Instant AI Concierge launcher",
    liveUrl: "https://presentperfect.vercel.app/",
    repoUrl: "https://github.com/heet-viradiya/present-perfect",
    stack: [
      "Next.js",
      "TypeScript",
      "Google GenAI",
      "Firebase Auth",
      "Firestore",
      "shadcn/ui",
    ],
    impact:
      "Powers four Google GenAI concierge endpoints (gift curation, chat assistant, personalized notes, presentation ideas) backed by Firestore recipient dossiers, occasion milestones, saved vaults, and gift bundles.",
    overview:
      "An editorial AI gifting atelier where users model recipient personalities and dislikes, converse with an AI concierge, curate 5-tier gift matches, and organize gift bundles across milestones.",
    highlights: [
      "Runs four dedicated @google/genai endpoints (/recommendations, /assistant, /personalize-message, /presentation-ideas) with resilient curated fallbacks.",
      "Models structured recipient dossiers (interests, traits, dislikes, budget, milestones) plus one-click refinement modifiers (cheaper, more personal, unique, practical, romantic).",
      "Persists gift plans, presentation bundles, saved vaults, and gifting history per authenticated user in Firebase Firestore.",
    ],
    problemColumn:
      "Generic gift searches ignore personal context, budget constraints, and dislikes—and leave shoppers starting from scratch before every birthday or anniversary.",
    architectureColumn:
      "Combines Next.js API routes and Google GenAI prompt engineering with Firebase Authentication and five Firestore domain services for recipients, occasions, saved gifts, bundles, and history.",
    systemSpecs: [
      { label: "AI Endpoints", value: "4 @google/genai routes + resilient fallbacks" },
      { label: "Refinement", value: "5 curated tiers + conversational modifiers" },
      { label: "State Store", value: "Firestore dossiers, vaults & gift bundles" },
    ],
  },
];

const FEATURED_SLUGS: readonly ProjectSlug[] = [
  "369-tradedesk",
  "ipolog",
  "learnops",
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) =>
  FEATURED_SLUGS.includes(project.slug)
);

export const MORE_PROJECTS = PROJECTS.filter(
  (project) => !FEATURED_SLUGS.includes(project.slug)
);

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "Tailwind CSS v4",
      "shadcn/ui",
    ],
  },
  {
    id: "backend",
    category: "Backend and forms",
    items: [
      "Node.js",
      "REST APIs",
      "Next.js Server Actions",
      "React Hook Form",
      "Zod",
      "workflow automation",
    ],
  },
  {
    id: "data-auth",
    category: "Data and auth",
    items: [
      "PostgreSQL",
      "Supabase",
      "MongoDB Atlas",
      "Firebase Auth",
      "Firestore",
      "Clerk",
      "NextAuth",
      "database design",
    ],
  },
  {
    id: "reporting",
    category: "Reporting",
    items: ["Recharts", "ExcelJS"],
  },
  {
    id: "ai",
    category: "AI",
    items: [
      "Google Generative AI",
      "prompt engineering",
      "AI-assisted development",
    ],
  },
  {
    id: "deployment",
    category: "Deployment and tools",
    items: [
      "Vercel",
      "Cloudinary",
      "Vercel Blob",
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "Lok Jagruti Kendra University, Ahmedabad",
    period: "2026–2029 (expected)",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Gyanmanjari Innovative University",
    period: "2023–2026",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "Web Developer Trainee",
    organization: "Smart WebTech, Jamnagar",
    period: "Jan–Apr 2026",
    detail:
      "Completed internship at Smart WebTech, Jamnagar (Jan–Apr 2026), working with React, JavaScript, HTML, CSS and Tailwind CSS. Praised as punctual and hardworking.",
  },
  {
    title: "Full-Stack Web Development Bootcamp",
    organization: "Udemy Certificate of Completion",
    period: "June 2025",
    detail: "61.5 hours of full-stack web development training completed in June 2025.",
  },
] as const;

export const SKILL_PROJECT_MAP: Record<string, ProjectSlug[]> = {
  "Next.js": [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "campusclaim",
    "present-perfect",
  ],
  React: [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "campusclaim",
    "present-perfect",
  ],
  TypeScript: [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "campusclaim",
    "present-perfect",
  ],
  "Tailwind CSS v4": [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "campusclaim",
    "present-perfect",
  ],
  "shadcn/ui": [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "present-perfect",
  ],
  "Node.js": ["369-tradedesk", "learnops", "present-perfect"],
  "REST APIs": ["ipolog", "learnops", "campusclaim", "present-perfect"],
  "Next.js Server Actions": ["369-tradedesk", "learnops"],
  Zod: ["369-tradedesk", "learnops"],
  "workflow automation": ["369-tradedesk", "banklog", "learnops"],
  PostgreSQL: ["369-tradedesk"],
  Supabase: ["369-tradedesk"],
  "MongoDB Atlas": ["learnops"],
  "Firebase Auth": ["ipolog", "banklog", "present-perfect"],
  Firestore: ["ipolog", "banklog", "present-perfect"],
  Clerk: ["learnops"],
  "database design": ["369-tradedesk", "ipolog", "banklog", "learnops"],
  Recharts: ["369-tradedesk", "ipolog", "banklog", "learnops"],
  ExcelJS: ["369-tradedesk"],
  "Google Generative AI": ["present-perfect"],
  "prompt engineering": ["present-perfect"],
  "AI-assisted development": ["present-perfect"],
  Vercel: [
    "369-tradedesk",
    "ipolog",
    "banklog",
    "learnops",
    "campusclaim",
    "present-perfect",
  ],
  Cloudinary: ["learnops"],
  "Vercel Blob": ["campusclaim"],
};

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsForSkill(skill: string): ProjectCaseStudy[] {
  const normalized = skill.trim().toLowerCase();
  if (!normalized) return [];

  const mappedKey = Object.keys(SKILL_PROJECT_MAP).find(
    (key) => key.toLowerCase() === normalized
  );
  const mappedSlugs = new Set<string>(
    mappedKey ? SKILL_PROJECT_MAP[mappedKey] : []
  );

  return PROJECTS.filter(
    (project) =>
      mappedSlugs.has(project.slug) ||
      project.stack.some((item) => item.toLowerCase() === normalized)
  );
}

export const WORK_TECH_FILTERS = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Supabase",
  "Firebase Auth",
  "Firestore",
  "MongoDB Atlas",
  "Google Generative AI",
  "Recharts",
  "ExcelJS",
] as const;
