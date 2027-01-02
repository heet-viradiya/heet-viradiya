import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { HairlineRule, Reveal, TextReveal } from "@/components/motion-primitives";
import { ProjectStage } from "@/components/project-stage";
import { PROFILE, PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getCaseStudyJsonLd, serializeJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const canonicalPath = `/work/${project.slug}`;
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.impact,
    keywords: [
      project.title,
      project.subtitle,
      project.domain,
      ...project.stack,
      PROFILE.name,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: `${project.title} — ${project.subtitle} | ${PROFILE.name}`,
      description: project.impact,
      url: canonicalPath,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle}`,
      description: project.impact,
    },
  };
}

function CaseStudyFallback() {
  return (
    <div aria-busy="true" aria-label="Loading case study">
      <div className="bg-hero-bg pb-16 text-hero-fg sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]">
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="h-4 w-44 rounded bg-white/10" />
              <div className="h-14 w-3/4 rounded-lg bg-white/10" />
            </div>
            <div className="space-y-2 lg:col-span-5">
              <div className="h-3 w-28 rounded bg-white/10" />
              <div className="h-5 w-full rounded bg-white/10" />
              <div className="h-5 w-4/5 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]">
        <div className="-mt-8 aspect-[2940/1696] w-full rounded-2xl border border-border bg-hero-surface sm:-mt-12" />
      </div>
    </div>
  );
}

async function getCaseStudy(slug: string) {
  "use cache";
  return getProjectBySlug(slug);
}

async function CaseStudyDetails({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = await getCaseStudy(slug);
  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getCaseStudyJsonLd(project)),
        }}
      />
      <section
        data-surface="dark"
        className="border-b border-hero-border bg-hero-bg pt-8 pb-16 text-hero-fg sm:pt-10 sm:pb-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/75">
                {project.index} · {project.categoryLabel}
              </p>
              <TextReveal immediate>
                <h1 className="mt-3 font-serif text-[clamp(2.25rem,1.3rem+3.2vw,4.25rem)] leading-[1.1] tracking-[-0.012em] [word-spacing:0.03em]">
                  {project.title}:{" "}
                  <span className="italic">{project.subtitle}</span>
                </h1>
              </TextReveal>
            </div>

            <Reveal immediate delay={0.1} y={16} className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-white/70">
                Impact &amp; Scope
              </p>
              <p className="mt-2 text-base leading-relaxed text-white/90">
                {project.impact}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-hero-fg px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-hero-bg transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Visit Live App</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.06] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-hero-fg transition-colors hover:bg-white/12"
                  >
                    <span>Source on GitHub</span>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]">
        <Reveal immediate delay={0.08} y={24}>
          <div className="-mt-8 overflow-hidden rounded-2xl border border-border shadow-xl sm:-mt-12">
            <ProjectStage project={project} preload={true} />
          </div>
        </Reveal>

        <section className="grid gap-10 py-14 md:grid-cols-2 lg:gap-16 lg:py-20">
          <Reveal>
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Problem &amp; Domain Rules
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                {project.problemColumn}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Architecture &amp; Implementation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                {project.architectureColumn}
              </p>
            </div>
          </Reveal>
        </section>

        <HairlineRule />

        <section className="grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <TextReveal>
              <h2 className="font-serif text-3xl">Key System Guarantees</h2>
            </TextReveal>
            <Reveal delay={0.08} y={14}>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-border-control/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <ul className="space-y-4">
              {project.highlights.map((bullet, idx) => (
                <Reveal key={bullet} delay={idx * 0.06} y={16}>
                  <li className="flex items-start gap-3 rounded-2xl border border-border bg-surface/55 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-border-control/70 hover:bg-surface/80">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={20}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-base leading-relaxed text-foreground">
                      {bullet}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <div className="grid gap-4 sm:grid-cols-3">
              {project.systemSpecs.map((spec, idx) => (
                <Reveal key={spec.label} delay={idx * 0.06} y={16}>
                  <div className="h-full rounded-xl border border-border bg-surface-elevated p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-border-control/70">
                    <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                      {spec.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-snug text-foreground">
                      {spec.value}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <HairlineRule />

        <section className="py-12 sm:py-16">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-border-control/70 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Next Case Study
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl">
                  {nextProject.title}:{" "}
                  <span className="italic">{nextProject.subtitle}</span>
                </h2>
              </div>

              <Link
                href={`/work/${nextProject.slug}`}
                prefetch={true}
                transitionTypes={["nav-forward"]}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Explore {nextProject.title}</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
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
      <main id="main-content">
        <div
          data-surface="dark"
          className="bg-hero-bg pt-28 text-hero-fg sm:pt-36"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/work"
                transitionTypes={["nav-back"]}
                className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium text-hero-fg transition-colors hover:bg-white/10"
              >
                <HugeiconsIcon
                  icon={ArrowLeft02Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                Back to Work
              </Link>

              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-mono text-xs text-white/70"
              >
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/work" className="hover:text-white">
                  Work
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-white">Case Study</span>
              </nav>
            </div>
          </div>
        </div>

        <Suspense
          fallback={
            <ViewTransition exit="slide-down" default="none">
              <CaseStudyFallback />
            </ViewTransition>
          }
        >
          <ViewTransition enter="slide-up" default="none">
            <CaseStudyDetails params={params} />
          </ViewTransition>
        </Suspense>
      </main>
    </ViewTransition>
  );
}
