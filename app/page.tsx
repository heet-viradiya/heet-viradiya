import type { Metadata } from "next";
import { CloseUpWall } from "@/components/close-up-wall";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Dock } from "@/components/dock";
import { Intro } from "@/components/intro";
import { JsonLd } from "@/components/json-ld";
import { PageIndex } from "@/components/page-index";
import { PageTransition } from "@/components/page-transition";
import { ProjectList } from "@/components/project-list";
import { SiteFooter } from "@/components/site-footer";
import { TextLink } from "@/components/text-link";
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { BIG_LINK } from "@/lib/styles";
import { BASE_OPEN_GRAPH, getHomePageJsonLd } from "@/lib/seo";

const title = `${PROFILE.name} | ${PROFILE.role} in Ahmedabad`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: PROFILE.searchDescription,
  alternates: { canonical: "/" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title,
    description: PROFILE.searchDescription,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: PROFILE.searchDescription,
  },
};

interface BackgroundEntry {
  title: string;
  organization: string;
  period: string;
  detail?: string;
}

const BACKGROUND: BackgroundEntry[] = [...EXPERIENCE, EDUCATION[0]];
const EARLIER_STUDIES: BackgroundEntry[] = [EDUCATION[1], EDUCATION[2]];

/** Small screens have no list of sections beside the text, so titles show. */
const SECTION_TITLE = "mb-6 text-muted lg:sr-only";

const VALUES = [
  { word: "Useful", text: "I design around the job you need done." },
  { word: "Simple", text: "Labels say what they do, so nobody needs a manual." },
  { word: "Careful", text: "Money adds up, and client work stays private." },
  { word: "Finished", text: "I stay until it’s live, like all six projects here." },
];

/**
 * A full section with its text in the wide right-hand columns. A link to it
 * stops a little early, so the text lines up with the list of sections.
 */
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
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-14 py-14 last:pb-8 lg:scroll-mt-27 lg:py-28 lg:last:pb-8"
    >
      <div className="page-grid">
        <div className="main-column">
          <h2 id={`${id}-heading`} className={SECTION_TITLE}>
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
            <CloseUpWall />
            <div className="pt-28 pb-14 lg:pt-55 lg:pb-28">
              <div className="page-grid">
                <h2 id="work-heading" className={SECTION_TITLE}>
                  Work
                </h2>
              </div>
              <ProjectList />
              <div className="page-grid mt-24">
                <p className="main-column max-w-[56ch] text-muted">
                  Apps that need an account are pictured with sample data. Client
                  code stays private.
                </p>
              </div>
            </div>
          </section>

          <Section id="values" heading="Values">
            <dl className="sm:grid sm:auto-rows-fr">
              {VALUES.map(({ word, text }) => (
                <div
                  key={word}
                  className="mb-5 grid items-baseline gap-x-5 sm:mb-0 sm:grid-cols-2"
                >
                  <dt className="rise text-display">{word}</dt>
                  <dd className="reveal text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="background" heading="Background">
            <ol className="space-y-16 sm:space-y-24">
              {BACKGROUND.map((entry) => (
                <li key={entry.title}>
                  <p className="reveal text-mid">{entry.organization}</p>
                  <h3 className="rise text-display">{entry.title}</h3>
                  <div className="reveal mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                    <p>{entry.period}</p>
                    {entry.detail && <p className="text-muted">{entry.detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-16 grid gap-x-5 gap-y-8 sm:mt-24 sm:grid-cols-2">
              {EARLIER_STUDIES.map((entry) => (
                <li key={entry.title} className="reveal">
                  <h3>{entry.title}</h3>
                  <p className="text-muted">
                    {entry.organization}
                    <br />
                    {entry.period}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="about" heading="About">
            <p className="reveal text-mid max-w-[36em]">
              I’m a full-stack developer and computer engineering student in
              Ahmedabad. I take a project from the design to the database, then
              put it online. So far that has meant trades and payments for a
              biomass company, stock for a diaper brand, and IPO applications
              spread across a family.
            </p>
            <dl className="mt-24 grid gap-x-5 gap-y-10 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="reveal">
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
                  Set in Bricolage Grotesque and built with Next.js. The sun
                  changes its brightness, and the bars show its columns.
                </dd>
              </div>
            </dl>
          </Section>

          <Section id="contact" heading="Contact">
            <p className="flex items-baseline gap-2.5 text-muted">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-foreground motion-safe:animate-breathe" />
              Open to internships, freelance projects and remote work
            </p>
            <p className="rise text-display text-wrap">Tell me what you need.</p>
            <div className="text-mid mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href={`mailto:${PROFILE.email}`} className={BIG_LINK}>
                {PROFILE.email}
              </a>
              <CopyEmail />
            </div>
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
            <div className="mt-20 lg:mt-28">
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
