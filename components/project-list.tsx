import Link from "next/link";
import { PROJECTS, getProjectKindLabel } from "@/data/portfolio";
import { ProjectLogo } from "./project-logo";
import { TextLink } from "./text-link";

export function ProjectList() {
  return (
    <ul className="project-list space-y-24 sm:space-y-36">
      {PROJECTS.map((project) => (
        <li key={project.slug} id={project.slug} className="scroll-mt-24">
          <ProjectLogo slug={project.slug} />
          <p className="text-mid">{project.subtitle}</p>
          <h3 className="display">
            <Link
              href={`/work/${project.slug}`}
              prefetch
              transitionTypes={["nav-forward"]}
              className="display-link no-underline hover:underline"
            >
              {/* Keeps hyphenated names on one line */}
              {project.title.replace("-", "\u2011")}
            </Link>
          </h3>
          <div className="half-grid mt-6">
            <p>
              {getProjectKindLabel(project.kind)}
              <br />
              <span className="text-muted">{project.year}</span>
            </p>
            <div>
              <p className="text-muted">{project.summary}</p>
              <p className="mt-2 flex flex-wrap gap-x-5">
                <TextLink href={project.liveUrl} about={project.title}>
                  Live site
                </TextLink>
                {project.repoUrl && (
                  <TextLink href={project.repoUrl} about={project.title}>
                    Code
                  </TextLink>
                )}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
