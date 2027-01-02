import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { WorkGrid, WorkGridView } from "@/components/work-grid";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getWorkCollectionJsonLd } from "@/lib/seo";

const description = `Client and open-source projects by ${PROFILE.name}: ${PROJECTS.map((p) => p.title).join(", ")}.`;

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `Work | ${PROFILE.name}`,
    description,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Work | ${PROFILE.name}`,
    description,
  },
};

export default function WorkPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-shell page-top">
        <JsonLd data={getWorkCollectionJsonLd()} />
        <h1 className="page-heading">Work</h1>
        <p className="section-intro mb-10 text-lg">
          Six finished projects, all live. Apps that need an account are shown
          here with sample data.
        </p>
        <Suspense fallback={<WorkGridView />}>
          <WorkGrid />
        </Suspense>
      </main>
    </PageTransition>
  );
}
