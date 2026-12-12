"use client";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { ViewTransition } from "react";
import type { ProjectCaseStudy, ProjectSpec } from "@/data/portfolio";

function XRayOverlay({
  specs,
  hideStatusBadge = false,
}: {
  specs: ProjectSpec[];
  hideStatusBadge?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="absolute inset-0 z-20 flex flex-col justify-between bg-[#14181b]/92 p-5 text-[#faf6eb] backdrop-blur-md sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f28b66]">
          System Architecture Specs
        </span>
        {!hideStatusBadge && (
          <span className="inline-flex items-center gap-2 font-mono text-xs text-white/65">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#f28b66]"
              aria-hidden="true"
            />
            X-RAY ACTIVE
          </span>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {specs.map((spec, idx) => (
          <m.div
            key={spec.label}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: prefersReduced ? 0 : 0.04 + idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-xl border border-white/15 bg-white/5 p-3.5 sm:p-4"
          >
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-white/60">
              {spec.label}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-snug text-[#faf6eb]">
              {spec.value}
            </p>
          </m.div>
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-white/65">
        <span>Inspect engineering invariants &amp; data flow</span>
        <span className="font-mono">click to open case study</span>
      </div>
    </m.div>
  );
}

export function ProjectStage({
  project,
  xray = false,
  enableViewTransition = true,
  hideXrayStatusBadge = false,
  sizes = "(max-width: 768px) 95vw, (max-width: 1280px) 85vw, 1280px",
  preload = false,
  className = "",
}: {
  project: ProjectCaseStudy;
  xray?: boolean;
  enableViewTransition?: boolean;
  hideXrayStatusBadge?: boolean;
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

      <AnimatePresence>
        {xray && (
          <XRayOverlay
            specs={project.xraySpecs}
            hideStatusBadge={hideXrayStatusBadge}
          />
        )}
      </AnimatePresence>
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
