import type { MetadataRoute } from "next";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const SITE_UPDATED_AT = new Date("2027-01-02T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PROFILE.portfolioUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
      images: PROJECTS.map((project) => `${baseUrl}${project.cover.src}`),
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: SITE_UPDATED_AT,
    changeFrequency: "monthly",
    priority: 0.85,
    images: [project.cover, ...project.gallery].map(
      (image) => `${baseUrl}${image.src}`
    ),
  }));

  return [...staticRoutes, ...projectRoutes];
}
