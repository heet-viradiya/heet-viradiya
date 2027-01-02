export type ProjectSlug =
  | "369-tradedesk"
  | "369-bioenergy"
  | "diaporium-stockflow"
  | "ipolog"
  | "learnops"
  | "present-perfect";

/** Client code is private, so only open-source projects carry a `repoUrl`. */
export type ProjectKind = "client" | "open-source";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  /**
   * Horizontal focus (CSS object-position) used when the picture is cropped to
   * a readable close-up on phones. Omit to always show the whole picture.
   */
  phoneFocus?: string;
}

export interface ProjectPoint {
  title: string;
  text: string;
}

export interface Project {
  slug: ProjectSlug;
  kind: ProjectKind;
  title: string;
  subtitle: string;
  /** Who or what the project is for, in a few words. */
  madeFor: string;
  year: string;
  liveUrl: string;
  repoUrl?: string;
  /** True when visitors need an account to see past the sign-in page. */
  needsLogin: boolean;
  /** True when the screenshots use made-up names and numbers. */
  sampleData: boolean;
  heroColor: string;
  accentColor: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
  summary: string;
  problem: string;
  solution: string;
  features: ProjectPoint[];
  engineering: ProjectPoint[];
  stack: string[];
}

export const PROFILE = {
  name: "Heet Viradiya",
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
    "Full-stack developer in Ahmedabad, India. I build web apps and websites with Next.js, React and TypeScript, including trading, inventory and marketing projects for clients. Open to internships, freelance projects and remote work.",
  languages: ["English", "Gujarati", "Hindi"],
} as const;

/** Visitor types the site speaks to. `topic` preselects the contact form. */
export const OPEN_TO = [
  {
    topic: "Internship",
    title: "Internships",
    text: "I am studying computer engineering and have completed a web development internship. Six projects I built are live today.",
    action: "Talk about an internship",
  },
  {
    topic: "Freelance project",
    title: "Freelance projects",
    text: "Business websites, stock and sales tools, dashboards and reports. I handle the design, the build and putting it online.",
    action: "Describe your project",
  },
  {
    topic: "Remote work",
    title: "Remote work",
    text: "I work from Ahmedabad on India time, and speak English, Gujarati and Hindi.",
    action: "Ask about remote work",
  },
] as const;

export const CONTACT_TOPICS = [
  ...OPEN_TO.map((item) => item.topic),
  "Something else",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const PROJECTS: Project[] = [
  {
    slug: "369-tradedesk",
    kind: "client",
    title: "369 TradeDesk",
    subtitle: "Trading and payments desk for a biomass company",
    madeFor: "369 BIO-ENERGY, Bhavnagar",
    year: "2026–27",
    liveUrl: "https://369-tradedesk.vercel.app",
    needsLogin: true,
    sampleData: true,
    heroColor: "#16301f",
    accentColor: "#9fd8ae",
    cover: {
      src: "/projects/369-tradedesk-home.webp",
      alt: "369 TradeDesk home screen with money to receive, money to pay, late bills and a monthly profit chart",
      caption: "The home screen shows what is owed, what is late and profit by month.",
      phoneFocus: "32%",
    },
    gallery: [
      {
        src: "/projects/369-tradedesk-trades.webp",
        alt: "369 TradeDesk trades list with supplier, client, quantity, sales value and profit for each trade",
        caption: "Every trade in one list, with its profit and anything still missing.",
        phoneFocus: "33%",
      },
    ],
    summary:
      "One place to record every purchase, truck trip and sale, and see what each trade earned and who still has to pay.",
    problem:
      "369 BIO-ENERGY buys pellets from suppliers and sells them to factories. A single deal involves a purchase bill, a truck and a sales bill, often paid in parts on different dates. The real profit is only clear once all of those are put together.",
    solution:
      "I built a private web app where one trade holds the purchase, the trip and the sale. It works out profit after transport, tracks part payments, and puts late bills on the first screen so they are hard to miss.",
    features: [
      {
        title: "A full trade on one page",
        text: "Enter the purchase, truck and sale together instead of in three separate places.",
      },
      {
        title: "Money to receive and pay",
        text: "Late, due this week and due later are separated, for clients and for suppliers.",
      },
      {
        title: "Split loads and returns",
        text: "One truck can serve more than one client, and returned stock can be resold or sent back.",
      },
      {
        title: "Reports to share",
        text: "Account statements and reports download as PDF or Excel, with a GST summary.",
      },
    ],
    engineering: [
      {
        title: "Exact money",
        text: "Amounts are stored as whole paise, never as decimals. When a cost is split, the parts always add back to the original total.",
      },
      {
        title: "Safe edits",
        text: "If a record was saved in another tab after you opened it, the app warns you before anything is overwritten.",
      },
      {
        title: "Written rules",
        text: "Profit, tax and payment calculations follow a written specification approved for the business.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Zod", "Recharts", "ExcelJS", "React PDF"],
  },
  {
    slug: "369-bioenergy",
    kind: "client",
    title: "369 BIO-ENERGY",
    subtitle: "Company website for a pellet maker",
    madeFor: "369 BIO-ENERGY, Bhavnagar",
    year: "2026–27",
    liveUrl: "https://www.369bioenergy.in",
    needsLogin: false,
    sampleData: false,
    heroColor: "#1b2f14",
    accentColor: "#e3c65c",
    cover: {
      src: "/projects/369-bioenergy-home.webp",
      alt: "369 BIO-ENERGY home page with the numbers 3, 6 and 9 built from wood pellets above a forest",
      caption: "The company name, built from its own product.",
    },
    gallery: [
      {
        src: "/projects/369-bioenergy-pellets.webp",
        alt: "369 BIO-ENERGY pellets page with pellets pouring from a machine seen through a round window",
        caption: "The pellets page opens with a view into the machine.",
        phoneFocus: "6%",
      },
    ],
    summary:
      "A website that explains what the company makes, shows the product up close, and brings in quote and site-visit requests.",
    problem:
      "369 BIO-ENERGY makes wood pellets and installs the industrial burners that use them. Factory owners need to understand both, and trust one company with them, before they will ask for a price.",
    solution:
      "I designed and built a five-page site around the product itself. The opening numbers are made of pellets in 3D, and every page leads to one of two clear requests: a pellet quote or a site assessment.",
    features: [
      {
        title: "The product in 3D",
        text: "Moving pellets form the 3, 6 and 9 on the home page.",
      },
      {
        title: "Savings estimator",
        text: "Visitors can estimate their fuel saving before they get in touch.",
      },
      {
        title: "Enquiry forms",
        text: "Quote and site-assessment requests go to the company by email.",
      },
      {
        title: "Brochures to download",
        text: "Buyers can take the details away as a PDF.",
      },
    ],
    engineering: [
      {
        title: "Motion you can stop",
        text: "Visitors can pause the moving scenes, and the site respects the reduced-motion setting on their device.",
      },
      {
        title: "Checked twice",
        text: "Form entries are checked in the browser and again on the server before an email is sent.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS", "Resend", "Zod"],
  },
  {
    slug: "diaporium-stockflow",
    kind: "client",
    title: "Diaporium StockFlow",
    subtitle: "Stock and sales tracker for a diaper brand",
    madeFor: "DIAPORIUM",
    year: "2026",
    liveUrl: "https://diaporium-stockflow.vercel.app",
    needsLogin: true,
    sampleData: true,
    heroColor: "#131d33",
    accentColor: "#9dbdf2",
    cover: {
      src: "/projects/diaporium-stockflow-overview.webp",
      alt: "Diaporium StockFlow overview with available packs, packs sold, low stock and a daily stock chart",
      caption: "Stock, sales and low-stock warnings for the day.",
      phoneFocus: "8%",
    },
    gallery: [
      {
        src: "/projects/diaporium-stockflow-conversions.webp",
        alt: "Diaporium StockFlow stock conversion history showing packs used and packs produced",
        caption: "Repacking history, with both pack sizes updated together.",
        phoneFocus: "8%",
      },
    ],
    summary:
      "Tracks every pack that comes in, sells, gets repacked or comes back, so the stock on screen matches the shelf.",
    problem:
      "DIAPORIUM sells diapers in several sizes and pack counts, and sometimes opens large packs to make smaller ones. If repacking is counted as a sale, both the stock and the sales figures go wrong.",
    solution:
      "I built an app that treats selling, repacking, returns and damage as different things. Each one changes the stock correctly, and only real sales appear in the sales figures.",
    features: [
      {
        title: "Repacking without mistakes",
        text: "Turning large packs into small ones updates both products in one step.",
      },
      {
        title: "Low-stock warnings",
        text: "Each product has its own limit and appears in alerts when it drops below it.",
      },
      {
        title: "Returns and damage",
        text: "Returned packs are recorded as good or damaged, so only good ones go back on sale.",
      },
      {
        title: "Stock counts and reports",
        text: "Compare a physical count with the system, then print or export the report.",
      },
    ],
    engineering: [
      {
        title: "All or nothing",
        text: "A repack changes two stock balances together. If one part fails, neither changes.",
      },
      {
        title: "Private by rule",
        text: "Database rules allow only the owner's account to read or change the data.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Firebase Auth", "Firestore", "TanStack Table", "Recharts", "React Hook Form", "Zod"],
  },
  {
    slug: "ipolog",
    kind: "open-source",
    title: "IPOLog",
    subtitle: "IPO application tracker for families",
    madeFor: "People who apply for IPOs from several accounts",
    year: "2026",
    liveUrl: "https://ipolog.vercel.app",
    repoUrl: "https://github.com/heet-viradiya/ipolog",
    needsLogin: true,
    sampleData: true,
    heroColor: "#102c2b",
    accentColor: "#8fd6cc",
    cover: {
      src: "/projects/ipolog-dashboard.webp",
      alt: "IPOLog dashboard with net profit, money blocked in applications, holdings and realised profit",
      caption: "Profit, blocked money and current holdings across all accounts.",
      phoneFocus: "34%",
    },
    gallery: [
      {
        src: "/projects/ipolog-applications.webp",
        alt: "IPOLog applications ledger listing IPO, account, bank, lots and allotment status",
        caption: "Every application, searchable by IPO, account or bank.",
        phoneFocus: "34%",
      },
    ],
    summary:
      "Keeps IPO applications from many family and partner accounts in one place, from applying to sharing the profit.",
    problem:
      "Families in India often apply for the same IPO from several accounts. Someone has to remember which accounts applied, which bank blocked the money, who got shares, and how the profit should be split.",
    solution:
      "IPOLog records all of it. You can apply from many accounts at once, mark results in bulk, and get a ready-to-send message showing each partner's share.",
    features: [
      {
        title: "Apply in bulk",
        text: "Record one IPO for many accounts together. Accounts that already applied are marked.",
      },
      {
        title: "Live IPO details",
        text: "Dates, prices and lot sizes can be imported instead of typed.",
      },
      {
        title: "Bank limits",
        text: "See how much money is blocked in each bank and get a warning near the limit.",
      },
      {
        title: "Profit sharing",
        text: "Each partner's share is worked out and can be sent by WhatsApp with a payment link.",
      },
    ],
    engineering: [
      {
        title: "Large updates",
        text: "Bulk changes are saved in groups, so updating many applications stays within database limits.",
      },
      {
        title: "Outside data, cleaned",
        text: "IPO details from Upstox are converted to one consistent format before they reach the app.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Firebase Auth", "Firestore", "Upstox API", "Recharts"],
  },
  {
    slug: "learnops",
    kind: "open-source",
    title: "LearnOps",
    subtitle: "Coursework platform for colleges",
    madeFor: "Colleges and their students",
    year: "2025–26",
    liveUrl: "https://learnops.vercel.app",
    repoUrl: "https://github.com/heet-viradiya/learnops",
    needsLogin: true,
    sampleData: true,
    heroColor: "#102a3f",
    accentColor: "#8fcaf0",
    cover: {
      src: "/projects/learnops-dashboard.webp",
      alt: "LearnOps admin dashboard with totals for users, departments, courses and classes",
      caption: "The admin view of users, departments, courses and classes.",
      phoneFocus: "35%",
    },
    gallery: [
      {
        src: "/projects/learnops-home.webp",
        alt: "LearnOps public home page introducing the academic management platform",
        caption: "The public home page.",
        phoneFocus: "50%",
      },
    ],
    summary:
      "Students submit work, professors grade it, and departments see progress, each from their own dashboard.",
    problem:
      "Coursework touches many people. Students need to know what is due, professors need to collect and grade it, and department heads need to see how classes are doing.",
    solution:
      "LearnOps gives each of four roles (admin, head of department, professor and student) a dashboard with only the tools they need, all working from the same records.",
    features: [
      {
        title: "Assignments end to end",
        text: "Professors set activities, students upload work, and grades go back to the student.",
      },
      {
        title: "Live notifications",
        text: "Updates appear without refreshing, and reminders go out before deadlines.",
      },
      {
        title: "Student import",
        text: "Admins can add many students at once from a spreadsheet file.",
      },
      {
        title: "Activity history",
        text: "Important actions are logged, so admins can see who changed what.",
      },
    ],
    engineering: [
      {
        title: "Access by role",
        text: "Each role has its own area of the app, and people are turned away from pages that are not theirs.",
      },
      {
        title: "Connected records",
        text: "Departments, courses, semesters, classes and subjects are linked, so one change shows up everywhere it should.",
      },
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Clerk", "Cloudinary", "Recharts", "Zod"],
  },
  {
    slug: "present-perfect",
    kind: "open-source",
    title: "Present Perfect",
    subtitle: "Gift finder and planner with AI",
    madeFor: "Anyone stuck on what to give",
    year: "2026–27",
    liveUrl: "https://presentperfect.vercel.app",
    repoUrl: "https://github.com/heet-viradiya/present-perfect",
    needsLogin: false,
    sampleData: false,
    heroColor: "#3a1512",
    accentColor: "#f4c84d",
    cover: {
      src: "/projects/present-perfect-home.webp",
      alt: "Present Perfect home page with a quick gift search and an example gift card",
      caption: "Start with who the gift is for, the occasion and a budget.",
      phoneFocus: "8%",
    },
    gallery: [
      {
        src: "/projects/present-perfect-finder.webp",
        alt: "Present Perfect gift finder form asking about interests, personality, budget and things to avoid",
        caption: "The full gift finder works without an account.",
        phoneFocus: "8%",
      },
    ],
    summary:
      "Describe a person and a budget, get five gift ideas, then refine them, save them or write the card.",
    problem:
      "Most gift lists are generic. They do not know that your friend loves film cameras, already owns a tripod and has a birthday next week.",
    solution:
      "Present Perfect asks about the person first, then uses AI to suggest gifts that fit. It also remembers people, dates and past gifts, so you can avoid giving the same thing twice.",
    features: [
      {
        title: "Five ideas that fit",
        text: "Suggestions use interests, personality, budget and things to avoid.",
      },
      {
        title: "Adjust with one click",
        text: "Ask for cheaper, more personal or more unusual options.",
      },
      {
        title: "Card messages",
        text: "Get a personal note written to go with the gift.",
      },
      {
        title: "People and dates",
        text: "Save recipients, occasions, plans and gift history in one account.",
      },
    ],
    engineering: [
      {
        title: "AI kept on the server",
        text: "All AI requests go through the app's own server, so keys never reach the browser.",
      },
      {
        title: "Open to guests",
        text: "Visitors can try the gift finder first and only need an account to save results.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Google Gemini", "Firebase Auth", "Firestore", "Tailwind CSS"],
  },
];

const RESUME_SLUGS: ProjectSlug[] = [
  "369-tradedesk",
  "diaporium-stockflow",
  "ipolog",
  "learnops",
];
export const RESUME_PROJECTS = PROJECTS.filter((p) =>
  RESUME_SLUGS.includes(p.slug)
);

export const SKILL_GROUPS = [
  {
    id: "frontend",
    category: "Front end",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "shadcn/ui"],
  },
  {
    id: "backend",
    category: "Back end",
    items: ["Node.js", "REST APIs", "Next.js Server Actions", "Zod", "React Hook Form", "Resend"],
  },
  {
    id: "data",
    category: "Data and sign-in",
    items: ["PostgreSQL", "Supabase", "MongoDB", "Firestore", "Firebase Auth", "Clerk"],
  },
  {
    id: "reporting",
    category: "Charts and reports",
    items: ["Recharts", "TanStack Table", "ExcelJS", "React PDF"],
  },
  {
    id: "motion",
    category: "3D and motion",
    items: ["Three.js", "GSAP", "Motion"],
  },
  {
    id: "tools",
    category: "AI and tools",
    items: ["Google Gemini", "Vercel", "Cloudinary", "Git", "GitHub"],
  },
] as const;

export const EXPERIENCE = [
  {
    title: "Web Developer Trainee",
    organization: "Smart WebTech, Jamnagar",
    period: "Jan–Apr 2026",
    detail:
      "Internship working with React, JavaScript, HTML, CSS and Tailwind CSS. Praised as punctual and hardworking.",
  },
] as const;

export const EDUCATION = [
  {
    title: "B.E. in Computer Engineering",
    organization: "Lok Jagruti Kendra University, Ahmedabad",
    period: "2026–2029 (expected)",
  },
  {
    title: "Diploma in Information Technology",
    organization: "Gyanmanjari Innovative University",
    period: "2023–2026",
  },
  {
    title: "Full-Stack Web Development Bootcamp",
    organization: "Udemy, 61.5 hours",
    period: "June 2025",
  },
] as const;

const ALL_SLUGS = PROJECTS.map((p) => p.slug);

/** Skills used across projects that are not listed in each project's stack. */
const SHARED_SKILLS: Record<string, ProjectSlug[]> = {
  React: ALL_SLUGS,
  "Tailwind CSS": ALL_SLUGS,
  "shadcn/ui": ALL_SLUGS,
  Vercel: ALL_SLUGS,
  "Next.js Server Actions": ["369-tradedesk", "learnops"],
  "REST APIs": ["369-bioenergy", "ipolog", "learnops", "present-perfect"],
  Motion: [
    "369-tradedesk",
    "369-bioenergy",
    "diaporium-stockflow",
    "ipolog",
    "learnops",
    "present-perfect",
  ],
};

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsForSkill(skill: string): Project[] {
  const wanted = skill.trim().toLowerCase();
  if (!wanted) return [];

  const shared = Object.entries(SHARED_SKILLS).find(
    ([name]) => name.toLowerCase() === wanted
  )?.[1];

  return PROJECTS.filter(
    (project) =>
      shared?.includes(project.slug) ||
      project.stack.some((item) => item.toLowerCase() === wanted)
  );
}

export function getProjectKindLabel(kind: ProjectKind): string {
  return kind === "client" ? "Client project" : "Open source";
}
