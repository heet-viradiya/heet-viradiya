export type ProjectSlug =
  | "369-tradedesk"
  | "ipolog"
  | "learnops"
  | "present-perfect";

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
  category: "systems" | "ai-product";
  categoryLabel: string;
  domain: string;
  heroColor: string;
  accentColor: string;
  stack: string[];
  impact: string;
  overview: string;
  highlights: string[];
  problemColumn: string;
  architectureColumn: string;
  xraySpecs: ProjectSpec[];
}

export const PROFILE = {
  name: "Heet Viradiya",
  shortMark: "HV",
  role: "Full-Stack Developer",
  location: "Ahmedabad, India",
  phone: "+91 6355410801",
  email: "hpviradiya05@gmail.com",
  domain: "heetviradiya.codes",
  linkedin: "https://www.linkedin.com/in/heet-viradiya",
  resumeHref: "/Heet Viradiya Full Stack Developer Resume.pdf",
  summary:
    "I build web apps with Next.js, React and TypeScript. My projects link biomass purchases to sales, track IPO allotments across investor accounts and help colleges manage coursework.",
  languages: ["English", "Gujarati", "Hindi"],
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "369-tradedesk",
    index: "01",
    title: "369 TradeDesk",
    subtitle: "Biomass Trading and Payments",
    category: "systems",
    categoryLabel: "Trading & Ledger System",
    domain: "369 BIO-ENERGY",
    heroColor: "#163024",
    accentColor: "#6EE7B7",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    impact:
      "Links purchases, sales and transport trips with pre-close GST verification, FIFO payment allocation and integer-paise rounding distribution.",
    overview:
      "An operational trading and payment settlement platform built for 369 BIO-ENERGY to connect supply purchases, transport trips and buyer sales without balance drift.",
    highlights: [
      "Links purchases, sales and transport trips for 369 BIO-ENERGY. Checks quantities and GST details before a trade can close.",
      "Allocates payments to the oldest invoices first or lets the administrator choose. Recalculates balances after backdated edits.",
      "Splits amounts in integer paise and distributes rounding remainders so the shares sum to the original amount.",
    ],
    problemColumn:
      "Biomass supply trades span purchase orders, transport trips, tax checks and partial settlements. Floating-point splits and backdated ledger adjustments easily introduce cent-level balance mismatches across invoices.",
    architectureColumn:
      "Built on Next.js, TypeScript, Supabase and PostgreSQL with trade-close quantity and GST validation gates, FIFO or manual invoice allocation, deterministic recalculation after backdated edits and integer-paise splitting that preserves exact totals.",
    xraySpecs: [
      { label: "Precision", value: "Integer paise + remainder distribution" },
      { label: "Close Gate", value: "Quantity & GST detail verification" },
      { label: "Ledger", value: "FIFO allocation + backdated recalculation" },
    ],
  },
  {
    slug: "ipolog",
    index: "02",
    title: "IPOLog",
    subtitle: "IPO Portfolio and Settlement Tracker",
    category: "systems",
    categoryLabel: "Portfolio & Batch Ledger",
    domain: "IPO Settlement",
    heroColor: "#17253B",
    accentColor: "#93C5FD",
    stack: ["Next.js", "TypeScript", "Firebase Auth", "Firestore"],
    impact:
      "Tracks multi-account IPO applications, previews share/lot investments and refunds, and commits updates in Firestore batches up to 450 records.",
    overview:
      "A multi-account IPO portfolio and settlement tracker for managing applications across investor and bank accounts, allotment outcomes and partner profit shares.",
    highlights: [
      "Tracks applications across investor and bank accounts. Records allotments in shares or lots and previews investment and refund totals.",
      "Saves allotment updates in Firestore batches of up to 450 records. Calculates partner profit shares and outstanding balances across IPOs.",
    ],
    problemColumn:
      "Coordinating IPO applications across multiple investor profiles and bank accounts creates repetitive manual entry during allotment, along with error-prone calculations for refunds and partner profit splits.",
    architectureColumn:
      "Engineered with Next.js, TypeScript, Firebase Auth and Firestore. Supports share or lot entry with instant investment and refund previews, atomic Firestore batched writes capped at 450 records, and cross-IPO partner balance settlement.",
    xraySpecs: [
      { label: "Batching", value: "Firestore commits up to 450 records" },
      { label: "Units", value: "Shares or lots + live refund preview" },
      { label: "Settlement", value: "Partner profit shares across IPOs" },
    ],
  },
  {
    slug: "learnops",
    index: "03",
    title: "LearnOps",
    subtitle: "Academic ERP",
    category: "systems",
    categoryLabel: "Multi-Role Academic Platform",
    domain: "Higher Education",
    heroColor: "#291D36",
    accentColor: "#D8B4FE",
    stack: ["Next.js", "TypeScript", "RBAC", "Audit Logs"],
    impact:
      "Combines CSV roster imports, assignments and grading with role-scoped dashboards, notifications and audit logs across four permission tiers.",
    overview:
      "An academic ERP designed to help colleges manage coursework, roster onboarding, grading workflows and institutional visibility under strict role boundaries.",
    highlights: [
      "Combines CSV roster imports, assignments and grading with dashboards, notifications and audit logs.",
      "Separate permissions cover students, professors, department heads and administrators.",
    ],
    problemColumn:
      "Colleges coordinate coursework, rosters and grading across stakeholders with very different access needs—mixing student submissions, faculty grading and administrative oversight risks permission leaks and unrecorded edits.",
    architectureColumn:
      "Unifies CSV roster imports, assignment distribution, grading workflows, notifications and traceable audit logs behind four distinct permission scopes tailored to students, professors, department heads and administrators.",
    xraySpecs: [
      { label: "Ingestion", value: "Structured CSV roster imports" },
      { label: "Permissions", value: "Student · Professor · Dept Head · Admin" },
      { label: "Observability", value: "Role dashboards, alerts & audit logs" },
    ],
  },
  {
    slug: "present-perfect",
    index: "04",
    title: "Present Perfect",
    subtitle: "AI Gift Finder",
    category: "ai-product",
    categoryLabel: "Generative AI Consumer App",
    domain: "AI Recommendations",
    heroColor: "#362019",
    accentColor: "#FDBA74",
    stack: ["Generative AI", "Authentication", "Profiles", "Collections"],
    impact:
      "Suggests personalized gifts with generative AI backed by authenticated recipient profiles and saved idea collections.",
    overview:
      "An AI-assisted gift discovery application where users sign in, model recipient profiles and organize curated suggestions into reusable collections.",
    highlights: [
      "Suggests gifts using generative AI. Users can sign in, create recipient profiles and save gift ideas to collections.",
    ],
    problemColumn:
      "Generic gift searches ignore individual context and make it hard to revisit thoughtful ideas across occasions once a session ends.",
    architectureColumn:
      "Pairs prompt-engineered generative AI suggestions with user authentication, persistent recipient profiles and organized gift collections so recommendations stay contextual and easy to bookmark.",
    xraySpecs: [
      { label: "AI Engine", value: "Context-aware generative AI suggestions" },
      { label: "Context", value: "Persistent recipient profile modeling" },
      { label: "State", value: "Authenticated user collections" },
    ],
  },
];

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
  "Next.js": ["369-tradedesk", "ipolog"],
  React: ["369-tradedesk", "ipolog"],
  TypeScript: ["369-tradedesk", "ipolog"],
  "Tailwind CSS v4": ["369-tradedesk", "ipolog"],
  "shadcn/ui": ["369-tradedesk", "ipolog"],
  "Next.js Server Actions": ["369-tradedesk"],
  "React Hook Form": ["369-tradedesk"],
  Zod: ["369-tradedesk"],
  "workflow automation": ["369-tradedesk", "learnops"],
  PostgreSQL: ["369-tradedesk"],
  Supabase: ["369-tradedesk"],
  "database design": ["369-tradedesk", "ipolog", "learnops"],
  "Firebase Auth": ["ipolog"],
  Firestore: ["ipolog"],
  "Google Generative AI": ["present-perfect"],
  "prompt engineering": ["present-perfect"],
  "AI-assisted development": ["present-perfect"],
  Vercel: ["369-tradedesk", "ipolog"],
};

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsForSkill(skill: string): ProjectCaseStudy[] {
  const slugs = SKILL_PROJECT_MAP[skill] ?? [];
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is ProjectCaseStudy => p !== undefined);
}
