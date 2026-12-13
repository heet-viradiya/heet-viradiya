import Image from "next/image";
import { ViewTransition } from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

export function ProjectStage({
  project,
  enableViewTransition = true,
  sizes = "(max-width: 768px) 95vw, (max-width: 1280px) 85vw, 1280px",
  preload = false,
  className = "",
}: {
  project: ProjectCaseStudy;
  enableViewTransition?: boolean;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  const inner = (
    <div
      data-surface="dark"
      style={{ backgroundColor: project.heroColor }}
      className={`relative w-full overflow-hidden border border-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.16), transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-2.5 sm:p-4 lg:p-6">
        <div className="relative overflow-hidden rounded-lg border border-white/12 bg-[#0f1316] shadow-2xl sm:rounded-xl">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={2940}
            height={1696}
            sizes={sizes}
            preload={preload}
            className="block h-auto w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );

  if (!enableViewTransition) {
    return inner;
  }

  return (
    <ViewTransition
      name={`project-stage-${project.slug}`}
      share="morph"
      default="none"
    >
      {inner}
    </ViewTransition>
  );
}
