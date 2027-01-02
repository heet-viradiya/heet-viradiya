import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { PaperStory } from "@/components/paper-story/paper-story";
import { ScrollStatement } from "@/components/scroll-statement";
import { SkillList } from "@/components/skill-list";
import { OPEN_TO, PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getHomePageJsonLd } from "@/lib/seo";

const title = `${PROFILE.name} | ${PROFILE.role} in Ahmedabad`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: PROFILE.summary,
  alternates: { canonical: "/" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title,
    description: PROFILE.summary,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: PROFILE.summary,
  },
};

export default function HomePage() {
  return (
    <PageTransition>
      <main id="main-content">
        <JsonLd data={getHomePageJsonLd()} />
        <PaperStory />

        <section aria-label="What I do" className="page-shell py-28 sm:py-44">
          <ScrollStatement text="Most of what I build replaces notebooks, spreadsheets and memory: payments for a biomass company, stock for a diaper brand, IPO applications spread across a family." />
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="/work">See all work</ButtonLink>
            <p className="max-w-[48ch] text-muted">
              Private apps are shown with sample data. Client code stays private.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="open-to"
          className="bg-surface py-20 sm:py-28"
        >
          <div className="page-shell">
            <h2 id="open-to" className="section-heading">
              Ways to work with me
            </h2>
            <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-3 md:gap-12">
              {OPEN_TO.map((item) => (
                <div key={item.topic} className="flex flex-col">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-3 max-w-[44ch] text-muted">{item.text}</p>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(item.topic)}`}
                    transitionTypes={["nav-forward"]}
                    className="mt-auto inline-flex min-h-11 items-center self-start pt-4 font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    {item.action}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="tools"
          className="page-shell grid gap-10 py-20 sm:py-28 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <h2 id="tools" className="section-heading">
              Tools I use
            </h2>
            <p className="section-intro">
              Choose an underlined tool to see the projects built with it.
            </p>
            <ButtonLink href="/about" variant="outline" className="mt-6">
              Experience and education
            </ButtonLink>
          </div>
          <SkillList className="lg:col-span-8" />
        </section>
      </main>
    </PageTransition>
  );
}
