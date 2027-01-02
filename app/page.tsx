import type { Metadata } from "next";
import { CloseUpWall } from "@/components/close-up-wall";
import { ContactForm } from "@/components/contact-form";
import { Dock } from "@/components/dock";
import { Intro } from "@/components/intro";
import { JsonLd } from "@/components/json-ld";
import { PageIndex } from "@/components/page-index";
import { PageTransition } from "@/components/page-transition";
import { ProjectList } from "@/components/project-list";
import { SiteFooter } from "@/components/site-footer";
import { TextLink } from "@/components/text-link";
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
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

interface BackgroundEntry {
  title: string;
  organization: string;
  period: string;
  detail?: string;
}

const BACKGROUND: BackgroundEntry[] = [
  EDUCATION[0],
  ...EXPERIENCE,
  EDUCATION[1],
  EDUCATION[2],
];

const VALUES = [
  { word: "Clear", text: "The first screen shows what needs doing now." },
  { word: "Exact", text: "Money adds up, down to the last paisa." },
  { word: "Careful", text: "You are warned before anything is overwritten." },
  { word: "Finished", text: "Work goes live. All six projects here are online." },
];

/** A full section with its text in the wide right-hand columns. */
function Section({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="page-section">
      <div className="page-grid">
        <div className="main-column">
          <h2 id={`${id}-heading`} className="sr-only">
            {heading}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <PageTransition>
        <main id="main-content">
          <JsonLd data={getHomePageJsonLd()} />
          <Intro />

          <section id="work" aria-labelledby="work-heading">
            <h2 id="work-heading" className="sr-only">
              Work
            </h2>
            <CloseUpWall />
            <div className="page-section page-grid">
              <div className="main-column">
                <ProjectList />
                <p className="mt-24 max-w-[56ch] text-muted">
                  Apps that need an account are pictured with sample data. Client
                  code stays private.
                </p>
              </div>
            </div>
          </section>

          <Section id="values" heading="Values">
            <dl className="values">
              {VALUES.map(({ word, text }) => (
                <div key={word}>
                  <dt className="display">{word}</dt>
                  <dd className="text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="background" heading="Background">
            <ol className="space-y-24 sm:space-y-36">
              {BACKGROUND.map((entry) => (
                <li key={entry.title}>
                  <p className="text-mid">{entry.organization}</p>
                  <h3 className="display">{entry.title}</h3>
                  <div className="half-grid mt-6">
                    <p>{entry.period}</p>
                    {entry.detail && <p className="text-muted">{entry.detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="about" heading="About">
            <p className="text-mid max-w-[36em]">
              I’m a full-stack developer and computer engineering student in
              Ahmedabad. I take a project from the design to the database, then
              put it online. So far that has meant trades and payments for a
              biomass company, stock for a diaper brand, and IPO applications
              spread across a family.
            </p>
            <dl className="half-grid mt-24 gap-y-10">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <dt>{group.category}</dt>
                  <dd className="text-muted">{group.items.join(", ")}</dd>
                </div>
              ))}
              <div>
                <dt>Languages I speak</dt>
                <dd className="text-muted">{PROFILE.languages.join(", ")}</dd>
              </div>
              <div>
                <dt>This website</dt>
                <dd className="text-muted">
                  Set in Hanken Grotesk and built with Next.js. The sun changes
                  its brightness, and the bars show its columns.
                </dd>
              </div>
            </dl>
          </Section>

          <Section id="contact" heading="Contact">
            <p className="flex items-baseline gap-2.5 text-muted">
              <span aria-hidden="true" className="open-dot" />
              Open to internships, freelance projects and remote work
            </p>
            <p className="display">Tell me what you need.</p>
            <p className="text-mid mt-6">
              <a href={`mailto:${PROFILE.email}`} className="display-link">
                {PROFILE.email}
              </a>
            </p>
            <p className="mt-2 flex flex-wrap gap-x-5">
              <TextLink href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
                {PROFILE.phone}
              </TextLink>
              <TextLink href={PROFILE.resumeHref}>Resume</TextLink>
              <TextLink href={PROFILE.linkedin}>LinkedIn</TextLink>
              <TextLink href={PROFILE.github}>GitHub</TextLink>
            </p>
            <div className="mt-24">
              <ContactForm />
            </div>
            <div className="mt-32">
              <SiteFooter />
            </div>
          </Section>
        </main>
        <PageIndex />
      </PageTransition>
      <Dock />
    </>
  );
}
