import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { SkillList } from "@/components/skill-list";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getAboutPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: PROFILE.summary,
  alternates: { canonical: "/about" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `About ${PROFILE.name}`,
    description: PROFILE.summary,
    url: "/about",
    type: "profile",
    firstName: "Heet",
    lastName: "Viradiya",
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${PROFILE.name}`,
    description: PROFILE.summary,
  },
};

interface TimelineEntry {
  title: string;
  organization: string;
  period: string;
  detail?: string;
}

function Timeline({
  title,
  entries,
}: {
  title: string;
  entries: readonly TimelineEntry[];
}) {
  return (
    <section className="grid gap-6 border-t border-border py-14 sm:py-20 lg:grid-cols-12">
      <h2 className="text-3xl lg:col-span-4">{title}</h2>
      <ol className="space-y-9 lg:col-span-8">
        {entries.map((entry) => (
          <li
            key={entry.title}
            className="grid gap-x-8 gap-y-1 sm:grid-cols-[12rem_1fr]"
          >
            <p className="text-muted tabular-nums">{entry.period}</p>
            <div>
              <h3 className="text-xl sm:text-2xl">{entry.title}</h3>
              <p className="mt-0.5 font-medium">{entry.organization}</p>
              {entry.detail && (
                <p className="mt-2 max-w-[58ch] text-muted">{entry.detail}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-shell page-top">
        <JsonLd data={getAboutPageJsonLd()} />

        <section className="pb-14 sm:pb-20">
          <h1 className="page-heading max-w-[18ch]">
            Full-stack developer, still studying, already shipping.
          </h1>
          <div className="mt-8 max-w-[62ch] space-y-4 text-lg">
            <p>
              I&apos;m Heet Viradiya, a full-stack developer and computer
              engineering student in Ahmedabad. Most of what I build replaces
              notebooks, spreadsheets and memory: trades and payments for a
              biomass company, stock for a diaper brand, IPO applications spread
              across a family.
            </p>
            <p>
              I work on the whole thing, from the first screen to the database,
              mostly with Next.js, React and TypeScript.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={PROFILE.resumeHref}>Open resume</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact me
            </ButtonLink>
          </div>
        </section>

        <Timeline title="Experience" entries={EXPERIENCE} />
        <Timeline title="Education and training" entries={EDUCATION} />

        <section className="grid gap-6 border-t border-border py-14 sm:py-20 lg:grid-cols-12">
          <h2 className="text-3xl lg:col-span-4">Tools</h2>
          <SkillList className="lg:col-span-8" />
        </section>

        <section className="grid gap-6 border-t border-border pt-14 sm:pt-20 lg:grid-cols-12">
          <h2 className="text-3xl lg:col-span-4">Languages</h2>
          <p className="text-lg lg:col-span-8">
            {PROFILE.languages.join(", ")}
          </p>
        </section>
      </main>
    </PageTransition>
  );
}
