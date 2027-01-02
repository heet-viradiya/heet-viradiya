import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Dock } from "@/components/dock";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { PageTransition } from "@/components/page-transition";
import { Morph } from "@/components/morph";
import { PageMark } from "@/components/page-mark";
import { ProjectShot } from "@/components/project-shot";
import { TextLink } from "@/components/text-link";
import {
  PROFILE,
  PROJECTS,
  getProjectBySlug,
  getProjectKindLabel,
  type ProjectImage,
  type ProjectPoint,
} from "@/data/portfolio";
import { BIG_LINK, SIDE_NAV, pill } from "@/lib/styles";
import { BASE_OPEN_GRAPH, getCaseStudyJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const { title, description } = project.search;
  const url = `/work/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: `${title} | ${PROFILE.name}`,
      description,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function PointList({ points }: { points: ProjectPoint[] }) {
  return (
    <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
      {points.map((point) => (
        <li key={point.title} className="reveal">
          <h3>{point.title}</h3>
          <p className="text-muted">{point.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Picture({
  image,
  isSampleData,
  morphName,
}: {
  image: ProjectImage;
  isSampleData: boolean;
  /** Set on the first picture, which grows out of the one that was pressed. */
  morphName?: string;
}) {
  const shot = (
    <div className="grow-wide">
      <ProjectShot
        image={image}
        preload={Boolean(morphName)}
        sizes="(max-width: 639px) 200vw, 100vw"
      />
    </div>
  );

  return (
    <figure>
      {morphName ? <Morph name={morphName}>{shot}</Morph> : shot}
      <figcaption className="page-grid mt-3">
        <span className="main-column text-muted">
          {image.caption}
          {isSampleData && " Names and numbers are sample data."}
        </span>
      </figcaption>
    </figure>
  );
}

async function CaseStudy({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <article>
      <JsonLd data={getCaseStudyJsonLd(project)} />

      <header className="page-grid pt-28 pb-28 lg:pt-55">
        <div className="main-column">
          <p className="text-mid">{project.subtitle}</p>
          <h1 className="text-display">
            <Morph name={`title-${project.slug}`}>
              <span className="inline-block">
                {project.title.replace("-", "\u2011")}
              </span>
            </Morph>
          </h1>
          <div className="mt-10 grid gap-x-5 gap-y-4 motion-safe:animate-arrive sm:grid-cols-2">
            <dl className="space-y-1">
              {[
                ["Made for", project.madeFor],
                ["My role", "Design and development"],
                ["Year", project.year],
                [
                  "Type",
                  project.kind === "client"
                    ? "Client project, private code"
                    : getProjectKindLabel(project.kind),
                ],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <dt className="w-20 shrink-0 text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p>{project.summary}</p>
              {project.needsLogin && (
                <p className="mt-2 text-muted">
                  The live app asks visitors to sign in, so the pictures below
                  show what is inside.
                </p>
              )}
              <p className="mt-5 flex flex-wrap gap-2">
                <TextLink href={project.liveUrl} tone="solid">
                  Live site
                </TextLink>
                {project.repoUrl && (
                  <TextLink href={project.repoUrl} tone="quiet">
                    Code
                  </TextLink>
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      <Picture
        image={project.cover}
        isSampleData={project.sampleData}
        morphName={`cover-${project.slug}`}
      />

      <div className="page-grid py-28">
        <div className="main-column space-y-20">
          <section className="reveal">
            <h2 className="text-muted">The problem</h2>
            <p className="text-mid mt-1 max-w-[34em]">{project.problem}</p>
          </section>
          <section className="reveal">
            <h2 className="text-muted">What I built</h2>
            <p className="text-mid mt-1 max-w-[34em]">{project.solution}</p>
          </section>
        </div>
      </div>

      {project.gallery.map((image) => (
        <Picture
          key={image.src}
          image={image}
          isSampleData={
            project.sampleData && image.src !== "/projects/learnops-home.webp"
          }
        />
      ))}

      <div className="page-grid py-28">
        <div className="main-column space-y-24">
          <section>
            <h2 className="text-mid mb-6">What it does</h2>
            <PointList points={project.features} />
          </section>
          <section>
            <h2 className="text-mid mb-6">How it is built</h2>
            <PointList points={project.engineering} />
            <p className="mt-8">{project.stack.join(", ")}</p>
          </section>
          <section>
            <h2 className="rise text-display text-wrap">
              Need something like this?
            </h2>
            <div className="reveal mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Link
                href="/#contact"
                transitionTypes={["nav-back"]}
                className={pill("solid")}
              >
                Get in touch
              </Link>
              <p className="text-muted">
                I’m open to internships, freelance projects and remote work.
              </p>
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="next-project">
        <div className="page-grid">
          <h2 id="next-project" className="main-column">
            <span className="reveal block text-mid">Next project</span>
            <Link
              href={`/work/${next.slug}`}
              prefetch
              transitionTypes={["nav-forward"]}
              className={`${BIG_LINK} rise inline-block text-display decoration-transparent hover:decoration-current focus-visible:decoration-current`}
            >
              <Morph name={`title-${next.slug}`}>
                <span>{next.title.replace("-", "\u2011")}</span>
              </Morph>
            </Link>
          </h2>
        </div>
        <Link
          href={`/work/${next.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          transitionTypes={["nav-forward"]}
          className="group/next mt-10 block"
        >
          <Morph name={`cover-${next.slug}`}>
            {/* Only the top shows, as an invitation to carry on */}
            <span className="uncover block h-[46svh] overflow-hidden outline-1 -outline-offset-1 outline-foreground/14">
              <ProjectShot
                image={{ ...next.cover, alt: "" }}
                sizes="100vw"
                className="transition-[scale] duration-700 ease-settle pointer-fine:group-hover/next:scale-104"
              />
            </span>
          </Morph>
        </Link>
        <div className="page-grid py-8">
          <div className="main-column">
            <SiteFooter />
          </div>
        </div>
      </section>

      <nav aria-label="Back to all work" className={SIDE_NAV}>
        <PageMark label="home page" />
        <Link
          href={`/#${project.slug}`}
          transitionTypes={["nav-back"]}
          className="fixed end-3 top-5 z-20 inline-flex min-h-9 items-center bg-background px-2 lg:start-8 lg:end-auto lg:top-53 lg:[view-transition-name:page-side]"
        >
          All work
        </Link>
      </nav>
    </article>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <PageTransition>
        <main id="main-content">
          <Suspense
            fallback={
              <div aria-busy="true" className="min-h-[200svh]">
                <span className="sr-only">Loading project</span>
              </div>
            }
          >
            <CaseStudy params={params} />
          </Suspense>
        </main>
      </PageTransition>
      <Dock />
    </>
  );
}
