import type { ContactTopic } from "./portfolio";

export type ReaderId = "anyone" | "recruiters" | "business" | "developers";

/** Plain text, or a few words that link somewhere. */
export type IntroPart = string | { text: string; href: string };

export interface Intro {
  id: ReaderId;
  label: string;
  parts: IntroPart[];
  /** Topic the contact form starts on for this reader. */
  topic: ContactTopic;
}

/** The first thing on the page, written for whoever is reading. */
export const INTROS: Intro[] = [
  {
    id: "anyone",
    label: "For anyone",
    parts: [
      "Hi, I’m Heet Viradiya. I design and build web apps that make busy work simple.",
    ],
    topic: "Internship",
  },
  {
    id: "recruiters",
    label: "Recruiters",
    parts: [
      "I study computer engineering and have three client projects live. I’m looking for an internship or remote work. ",
      {
        text: "Read my resume",
        href: "/Heet Viradiya Full Stack Developer Resume.pdf",
      },
      ".",
    ],
    topic: "Internship",
  },
  {
    id: "business",
    label: "Business owners",
    parts: [
      "Still running on notebooks and spreadsheets? I can turn them into one app, as I did for a ",
      { text: "biomass company", href: "/work/369-tradedesk" },
      " and a ",
      { text: "diaper brand", href: "/work/diaporium-stockflow" },
      ".",
    ],
    topic: "Freelance project",
  },
  {
    id: "developers",
    label: "Developers",
    parts: [
      "I write TypeScript, from the first screen to the database. Read the code for ",
      { text: "IPOLog", href: "https://github.com/heet-viradiya/ipolog" },
      ", ",
      { text: "LearnOps", href: "https://github.com/heet-viradiya/learnops" },
      " and ",
      {
        text: "Present Perfect",
        href: "https://github.com/heet-viradiya/present-perfect",
      },
      ".",
    ],
    topic: "Remote work",
  },
];

export function getIntro(id: ReaderId) {
  return INTROS.find((intro) => intro.id === id) ?? INTROS[0];
}
