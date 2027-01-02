import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Dock } from "@/components/dock";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { PageTransition } from "@/components/page-transition";
import { PageMark } from "@/components/page-mark";
import { ProjectShot } from "@/components/project-shot";
import { ProjectLogo } from "@/components/project-logo";
import { TextLink } from "@/components/text-link";
import {
  PROFILE,
  PROJECTS,
  getProjectBySlug,
  getProjectKindLabel,
  type ProjectImage,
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

function PointList({ points }: { points: ProjectPoint[] }) {
  return (
    <ul className="half-grid gap-y-8">
      {points.map((point) => (
        <li key={point.title}>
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
  preload,
}: {
  image: ProjectImage;
  isSampleData: boolean;
  preload?: boolean;
}) {
  return (
    <figure>
      <ProjectShot
        image={image}
        preload={preload}
        sizes="(max-width: 639px) 200vw, 100vw"
      />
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

      <header className="page-section page-grid lg:pb-28">
        <div className="main-column">
          <ProjectLogo slug={project.slug} />
          <p className="text-mid">{project.subtitle}</p>
          <h1 className="display">{project.title.replace("-", "\u2011")}</h1>
          <div className="half-grid mt-10">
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
              <p className="mt-2 flex flex-wrap gap-x-5">
                <TextLink href={project.liveUrl}>Live site</TextLink>
                {project.repoUrl && (
                  <TextLink href={project.repoUrl}>Code</TextLink>
                )}
              </p>
            </div>
          </div>
        </div>
      </header>

      <Picture image={project.cover} isSampleData={project.sampleData} preload />

      <div className="page-section page-grid lg:py-28">
        <div className="main-column space-y-20">
          <section>
            <h2 className="text-muted">The problem</h2>
            <p className="text-mid mt-1 max-w-[34em]">{project.problem}</p>
          </section>
          <section>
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

      <div className="page-section page-grid lg:py-28">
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
          <p>
            <span className="text-mid block">Next project</span>
            <Link
              href={`/work/${next.slug}`}
              prefetch
              transitionTypes={["nav-forward"]}
              className="display display-link"
            >
              {next.title.replace("-", "\u2011")}
            </Link>
          </p>
          <SiteFooter />
        </div>
      </div>

      <nav aria-label="Back to all work" className="page-index">
        <PageMark label="home page" />
        <Link
          href={`/#${project.slug}`}
          transitionTypes={["nav-back"]}
          className="page-back"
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
