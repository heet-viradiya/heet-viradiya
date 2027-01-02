import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectShot, ProjectStage } from "@/components/project-stage";
import {
  PROFILE,
  PROJECTS,
  getProjectBySlug,
  getProjectKindLabel,
  type Project,
  type ProjectPoint,
} from "@/data/portfolio";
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

  const title = `${project.title}: ${project.subtitle}`;
  const url = `/work/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: `${title} | ${PROFILE.name}`,
      description: project.summary,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

function Facts({ project }: { project: Project }) {
  const facts = [
    { label: "Made for", value: project.madeFor },
    { label: "My role", value: "Design and development" },
    { label: "Year", value: project.year },
    {
      label: "Type",
      value:
        project.kind === "client"
          ? "Client project, private code"
          : getProjectKindLabel(project.kind),
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-sm text-hero-fg/70">{fact.label}</dt>
          <dd className="mt-0.5">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PointList({ points }: { points: ProjectPoint[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {points.map((point) => (
        <li key={point.title}>
          <h3 className="text-xl">{point.title}</h3>
          <p className="mt-1.5 max-w-[48ch] text-muted">{point.text}</p>
        </li>
      ))}
    </ul>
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

      <header
        data-surface="dark"
        style={{ backgroundColor: project.heroColor }}
        className="text-hero-fg"
      >
        <div className="page-shell pt-24 pb-28 sm:pt-32 sm:pb-52">
          <Link
            href="/work"
            transitionTypes={["nav-back"]}
            className="-ml-1 inline-flex min-h-11 items-center gap-2 text-hero-fg/85 hover:text-hero-fg"
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            All work
          </Link>
          <h1 className="page-heading mt-4">{project.title}</h1>
          <p className="mt-4 max-w-[46ch] text-xl text-hero-fg/90 sm:text-2xl">
            {project.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={project.liveUrl} variant="solid-on-dark">
              Open live site
            </ButtonLink>
            {project.repoUrl && (
              <ButtonLink href={project.repoUrl} variant="outline-on-dark">
                View code
              </ButtonLink>
            )}
          </div>
          {project.needsLogin && (
            <p className="mt-4 max-w-[54ch] text-sm text-hero-fg/75">
              The live app asks visitors to sign in, so the screens below show
              what is inside.
            </p>
          )}
          <div className="mt-10 border-t border-white/20 pt-6">
            <Facts project={project} />
          </div>
        </div>
      </header>

      <div className="page-shell">
        <figure className="-mt-20 sm:-mt-40">
          <div className="scroll-settle rounded-xl shadow-2xl">
            <ProjectStage
              project={project}
              preload
              sizes="(max-width: 639px) 200vw, (max-width: 1440px) 92vw, 1296px"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            {project.cover.caption}
            {project.sampleData && " Names and numbers are sample data."}
          </figcaption>
        </figure>

        <div className="grid gap-10 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
          <section>
            <h2 className="text-3xl">The problem</h2>
            <p className="mt-4 max-w-[58ch] text-lg">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-3xl">What I built</h2>
            <p className="mt-4 max-w-[58ch] text-lg">{project.solution}</p>
          </section>
        </div>

        {project.gallery.map((image) => (
          <figure key={image.src}>
            <div
              style={{ backgroundColor: project.heroColor }}
              className="overflow-clip rounded-2xl px-3 py-12 sm:p-16 lg:px-24 lg:py-24"
            >
              <div className="scroll-drift overflow-hidden rounded-lg sm:rounded-xl">
                <ProjectShot
                  image={image}
                  sizes="(max-width: 639px) 200vw, (max-width: 1440px) 85vw, 1100px"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted">
              {image.caption}
              {project.sampleData &&
                image.src !== "/projects/learnops-home.webp" &&
                " Names and numbers are sample data."}
            </figcaption>
          </figure>
        ))}

        <section className="grid gap-8 py-16 sm:py-24 lg:grid-cols-12">
          <h2 className="text-3xl lg:col-span-4">What it does</h2>
          <div className="lg:col-span-8">
            <PointList points={project.features} />
          </div>
        </section>

        <section className="grid gap-8 border-t border-border py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl">How it is built</h2>
            <p className="mt-4 max-w-[36ch] text-muted">
              {project.stack.join(", ")}
            </p>
          </div>
          <div className="lg:col-span-8">
            <PointList points={project.engineering} />
          </div>
        </section>
      </div>

      <Link
        href={`/work/${next.slug}`}
        prefetch
        transitionTypes={["nav-forward"]}
        data-surface="dark"
        style={{ backgroundColor: next.heroColor }}
        className="group block overflow-clip text-hero-fg"
      >
        <div className="page-shell grid items-center gap-10 pt-14 sm:pt-20 lg:grid-cols-2">
          <div className="lg:pb-20">
            <p className="text-hero-fg/75">Next project</p>
            <p className="font-title mt-1 text-4xl decoration-1 underline-offset-8 group-hover:underline sm:text-6xl">
              {next.title}
            </p>
            <p className="mt-3 text-lg text-hero-fg/85">{next.subtitle}</p>
          </div>
          <div className="scroll-peek -mb-10 sm:-mb-24">
            <div
              className="paper-stack"
              style={{ "--sheet": next.accentColor } as React.CSSProperties}
            >
              <ProjectShot
                image={{ ...next.cover, alt: "" }}
                sizes="(max-width: 1023px) 92vw, 600px"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <main id="main-content">
        <Suspense
          fallback={
            <div aria-busy="true" className="min-h-[200svh] bg-hero-bg">
              <span className="sr-only">Loading project</span>
            </div>
          }
        >
          <CaseStudy params={params} />
        </Suspense>
      </main>
    </PageTransition>
  );
}
