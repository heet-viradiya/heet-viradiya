import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCaseStudy,
} from "@/data/portfolio";

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const BASE_URL = PROFILE.portfolioUrl;
const PERSON_ID = `${BASE_URL}/#person`;
const WEBSITE_ID = `${BASE_URL}/#website`;

export const BASE_OPEN_GRAPH = {
  locale: "en_IN",
  siteName: PROFILE.name,
} as const;

export function getRootGraphJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: ["heet-viradiya", "Heet Pareshbhai Viradiya"],
        url: BASE_URL,
        image: `${BASE_URL}/logo.png`,
        jobTitle: PROFILE.role,
        description: PROFILE.summary,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        sameAs: [PROFILE.github, PROFILE.linkedin],
        knowsAbout: Array.from(
          new Set(SKILL_GROUPS.flatMap((group) => group.items))
        ),
        knowsLanguage: [...PROFILE.languages],
        alumniOf: EDUCATION.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${BASE_URL}/`,
        name: PROFILE.name,
        alternateName: ["Heet Viradiya Portfolio", PROFILE.domain],
        description: PROFILE.summary,
        inLanguage: "en-IN",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

export function getHomePageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${BASE_URL}/#profilepage`,
    url: BASE_URL,
    name: `${PROFILE.name} — ${PROFILE.role} Portfolio`,
    description: PROFILE.summary,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export function getAboutPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${BASE_URL}/about`,
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": `${BASE_URL}/about#aboutpage`,
        url: `${BASE_URL}/about`,
        name: `About ${PROFILE.name} — ${PROFILE.role}`,
        description: PROFILE.summary,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function getContactPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact",
            item: `${BASE_URL}/contact`,
          },
        ],
      },
      {
        "@type": "ContactPage",
        "@id": `${BASE_URL}/contact#contactpage`,
        url: `${BASE_URL}/contact`,
        name: `Contact ${PROFILE.name}`,
        description: `Reach out to ${PROFILE.name} (${PROFILE.email}) in Ahmedabad, India for full-stack software engineering roles and Next.js builds.`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function getWorkCollectionJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${BASE_URL}/work`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/work#collection`,
        url: `${BASE_URL}/work`,
        name: `Selected Engineering Work — ${PROFILE.name}`,
        description:
          "Production full-stack applications across trading ledgers, IPO tracking, personal finance, academic ERP, campus recovery, and Generative AI.",
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${BASE_URL}/work/${project.slug}`,
            name: `${project.title} — ${project.subtitle}`,
          })),
        },
      },
    ],
  };
}

export function getCaseStudyJsonLd(
  project: ProjectCaseStudy
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${BASE_URL}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${BASE_URL}/work/${project.slug}`,
          },
        ],
      },
      {
        "@type": project.repoUrl
          ? ["CreativeWork", "SoftwareSourceCode"]
          : ["CreativeWork", "WebApplication"],
        "@id": `${BASE_URL}/work/${project.slug}#project`,
        name: `${project.title} — ${project.subtitle}`,
        headline: project.subtitle,
        description: project.impact,
        url: `${BASE_URL}/work/${project.slug}`,
        sameAs: project.repoUrl
          ? [project.liveUrl, project.repoUrl]
          : [project.liveUrl],
        ...(project.repoUrl
          ? {
              codeRepository: project.repoUrl,
              programmingLanguage: "TypeScript",
              runtimePlatform: "Next.js",
            }
          : {}),
        image: `${BASE_URL}${project.image}`,
        thumbnailUrl: `${BASE_URL}/work/${project.slug}/opengraph-image`,
        keywords: [...project.stack, project.domain, project.categoryLabel].join(
          ", "
        ),
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  };
}
