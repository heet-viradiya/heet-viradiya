import type { Metadata } from "next";
import { ViewTransition } from "react";
import { HomeShowcase } from "@/components/home-showcase";
import { PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getHomePageJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.role} | Next.js, TypeScript & AI`,
  description: PROFILE.summary,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `${PROFILE.name} — ${PROFILE.role} | Next.js, TypeScript & AI`,
    description: PROFILE.summary,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
  },
};

export default function HomePage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getHomePageJsonLd()),
        }}
      />
      <HomeShowcase />
    </ViewTransition>
  );
}
