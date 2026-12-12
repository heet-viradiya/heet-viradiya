"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Layers01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectStage } from "./project-stage";

export function ProjectCardFrame({
  project,
  cardXrayActive,
  onToggleXray,
  sizes,
}: {
  project: ProjectCaseStudy;
  cardXrayActive: boolean;
  onToggleXray?: (slug: ProjectCaseStudy["slug"]) => void;
  sizes?: string;
}) {
  return (
    <div className="project-frame-wrap group/frame relative overflow-hidden rounded-xl border border-border bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-border-control/70 hover:shadow-2xl sm:rounded-2xl">
      <Link
        href={`/work/${project.slug}`}
        prefetch={true}
        transitionTypes={["nav-forward"]}
        data-cursor={cardXrayActive ? "OPEN" : "VIEW"}
        className="block focus-visible:outline-none"
      >
        <ProjectStage
          project={project}
          xray={cardXrayActive}
          hideXrayStatusBadge={Boolean(onToggleXray)}
          sizes={sizes}
          className="group-hover/frame:scale-[1.012]"
        />
      </Link>

      {onToggleXray && (
        <button
          type="button"
          onClick={() => onToggleXray(project.slug)}
          aria-pressed={cardXrayActive}
          aria-label={`${cardXrayActive ? "Hide" : "Inspect"} architecture specs for ${project.title}`}
          data-cursor="X-RAY"
          className={`project-xray-trigger absolute top-4 right-4 z-30 inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider backdrop-blur-md transition-colors sm:top-6 sm:right-7 ${
            cardXrayActive
              ? "border-accent bg-accent text-accent-ink shadow-md"
              : "border-white/25 bg-[#14181b]/82 text-[#faf6eb] hover:border-white/45 hover:bg-[#14181b]/95"
          }`}
        >
          <HugeiconsIcon
            icon={Layers01Icon}
            size={13}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>{cardXrayActive ? "X-Ray On" : "X-Ray"}</span>
        </button>
      )}
    </div>
  );
}
