import type { MetadataRoute } from "next";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { SITE_UPDATED_AT } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PROFILE.portfolioUrl;

  return [
    {
      url: baseUrl,
      lastModified: SITE_UPDATED_AT,
      images: PROJECTS.map((project) => `${baseUrl}${project.cover.src}`),
    },
    ...PROJECTS.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: SITE_UPDATED_AT,
      images: [project.cover, ...project.gallery].map(
        (image) => `${baseUrl}${image.src}`
      ),
    })),
  ];
}
