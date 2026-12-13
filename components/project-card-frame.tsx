import Link from "next/link";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectStage } from "./project-stage";

export function ProjectCardFrame({
  project,
  sizes,
}: {
  project: ProjectCaseStudy;
  sizes?: string;
}) {
  return (
    <div className="group/frame relative overflow-hidden rounded-xl border border-border bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-border-control/70 hover:shadow-2xl sm:rounded-2xl">
      <Link
        href={`/work/${project.slug}`}
        prefetch={true}
        transitionTypes={["nav-forward"]}
        data-cursor="VIEW"
        className="block focus-visible:outline-none"
      >
        <ProjectStage
          project={project}
          sizes={sizes}
          className="group-hover/frame:scale-[1.012]"
        />
      </Link>
    </div>
  );
}
