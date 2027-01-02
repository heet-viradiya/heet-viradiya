"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ViewTransition } from "react";
import {
  PROJECTS,
  getProjectsForSkill,
  type ProjectKind,
} from "@/data/portfolio";
import { ProjectCard } from "./project-card";

type KindFilter = ProjectKind | "all";

const FILTERS: { id: KindFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "client", label: "Client work" },
  { id: "open-source", label: "Open source" },
];

function buildHref(kind: KindFilter, tech: string | null) {
  const params = new URLSearchParams();
  if (kind !== "all") params.set("type", kind);
  if (tech) params.set("tech", tech);
  const query = params.toString();
  return query ? `/work?${query}` : "/work";
}

/** Project list filtered by the address bar, so every view can be shared. */
export function WorkGrid() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const kind: KindFilter =
    type === "client" || type === "open-source" ? type : "all";
  const tech = searchParams.get("tech")?.trim() || null;

  return <WorkGridView kind={kind} tech={tech} />;
}

export function WorkGridView({
  kind = "all",
  tech = null,
}: {
  kind?: KindFilter;
  tech?: string | null;
}) {
  const matchingTech = tech ? getProjectsForSkill(tech) : PROJECTS;
  const visible = matchingTech.filter(
    (project) => kind === "all" || project.kind === kind
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <nav aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isSelected = filter.id === kind;
            const count = matchingTech.filter(
              (project) => filter.id === "all" || project.kind === filter.id
            ).length;
            return (
              <Link
                key={filter.id}
                href={buildHref(filter.id, tech)}
                scroll={false}
                replace
                aria-current={isSelected ? "true" : undefined}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors ${
                  isSelected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border-control hover:bg-surface"
                }`}
              >
                {filter.label}
                <span className="tabular-nums opacity-70">{count}</span>
              </Link>
            );
          })}
        </nav>
        {tech && (
          <Link
            href={buildHref(kind, null)}
            scroll={false}
            replace
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-[0.9375rem] font-medium text-accent-ink"
          >
            Built with {tech}
            <HugeiconsIcon
              icon={Cancel01Icon}
              size={16}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="sr-only">(remove this filter)</span>
          </Link>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-lg">
          No projects match these filters.{" "}
          <Link
            href="/work"
            scroll={false}
            replace
            className="text-accent underline underline-offset-4"
          >
            Show all projects
          </Link>
        </p>
      ) : (
        <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {visible.map((project) => (
            <ViewTransition
              key={project.slug}
              enter="card-in"
              exit="card-out"
              update="card-move"
            >
              <ProjectCard project={project} />
            </ViewTransition>
          ))}
        </div>
      )}
    </div>
  );
}
