import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
} from "@/data/portfolio";

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Change this when the text or pictures change: search engines read it. */
export const SITE_UPDATED_AT = "2027-01-02";

const BASE_URL = PROFILE.portfolioUrl;
const PERSON_ID = `${BASE_URL}/#person`;
const WEBSITE_ID = `${BASE_URL}/#website`;

export const BASE_OPEN_GRAPH = {
  locale: "en_IN",
  siteName: PROFILE.name,
} as const;

const getProjectUrl = (slug: string) => `${BASE_URL}/work/${slug}`;

/** The person and the website, described once and referred to by every page. */
export function getRootGraphJsonLd(): Record<string, unknown> {
  const [university, college] = EDUCATION;
  const skills = Array.from(
    new Set(SKILL_GROUPS.flatMap((group) => group.items))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: ["heet-viradiya", "Heet Pareshbhai Viradiya"],
        url: `${BASE_URL}/`,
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
        hasOccupation: {
          "@type": "Occupation",
          name: PROFILE.role,
          occupationLocation: { "@type": "City", name: "Ahmedabad" },
          skills: skills.join(", "),
        },
        knowsAbout: skills,
        knowsLanguage: [...PROFILE.languages],
        // Still studying at the first, finished at the second.
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: university.organization,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: college.organization,
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${BASE_URL}/`,
        name: PROFILE.name,
        alternateName: ["Heet Viradiya Portfolio", PROFILE.domain],
        description: PROFILE.searchDescription,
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
    url: `${BASE_URL}/`,
    name: `${PROFILE.name}: ${PROFILE.role} Portfolio`,
    description: PROFILE.searchDescription,
    dateModified: SITE_UPDATED_AT,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    // The name is repeated because it must sit beside the type it describes.
    mainEntity: { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name },
    hasPart: {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: getProjectUrl(project.slug),
      })),
    },
  };
}

export function getCaseStudyJsonLd(
  project: Project
): Record<string, unknown> {
  const url = getProjectUrl(project.slug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PROFILE.name,
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.title,
            item: url,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: project.search.title,
        description: project.search.description,
        dateModified: SITE_UPDATED_AT,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}${project.cover.src}`,
          caption: project.cover.alt,
        },
        mainEntity: { "@id": `${url}#project` },
      },
      {
        "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        headline: project.subtitle,
        description: project.summary,
        url,
        sameAs: [project.liveUrl],
        ...(project.repoUrl
          ? {
              codeRepository: project.repoUrl,
              programmingLanguage: "TypeScript",
            }
          : {}),
        image: [project.cover, ...project.gallery].map(
          (image) => `${BASE_URL}${image.src}`
        ),
        keywords: project.stack.join(", "),
        creator: { "@id": PERSON_ID },
      },
    ],
  };
}
