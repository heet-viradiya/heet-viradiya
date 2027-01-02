import Link from "next/link";
import { getProjectKindLabel, type Project } from "@/data/portfolio";
import { ButtonLink } from "./button-link";
import { ProjectStage } from "./project-stage";

/** A project in the work list, framed in its own colour. */
export function ProjectCard({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;

  return (
    <article className="flex h-full flex-col gap-5">
      <Link
        href={href}
        prefetch
        transitionTypes={["nav-forward"]}
        tabIndex={-1}
        aria-hidden="true"
        style={{ backgroundColor: project.heroColor }}
        className="group block overflow-hidden rounded-2xl p-5 sm:p-8"
      >
        <div
          className="paper-stack"
          style={{ "--sheet": project.accentColor } as React.CSSProperties}
        >
          <ProjectStage
            project={project}
            sizes="(max-width: 639px) 200vw, (max-width: 1023px) 46vw, 600px"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col">
        <p className="mb-1 text-sm text-muted">
          {getProjectKindLabel(project.kind)}
        </p>
        <h2 className="text-2xl leading-tight sm:text-3xl">
          <Link
            href={href}
            prefetch
            transitionTypes={["nav-forward"]}
            className="decoration-1 underline-offset-4 hover:underline"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-1.5 font-medium">{project.subtitle}</p>
        <p className="mt-3 max-w-[56ch] text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
          <ButtonLink href={href}>
            See how it works
            <span className="sr-only">: {project.title}</span>
          </ButtonLink>
          <ButtonLink href={project.liveUrl} variant="outline">
            Live site
          </ButtonLink>
          {project.repoUrl && (
            <ButtonLink href={project.repoUrl} variant="outline">
              Code
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}
