"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  ShuffleIcon,
} from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { ProjectStage } from "./project-stage";

type FilterValue = "all" | "finance" | "platforms-ai";

export function WorkGrid() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [items, setItems] = useState<ProjectCaseStudy[]>(PROJECTS);
  const [shuffleCount, setShuffleCount] = useState(0);

  const visibleItems =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  const handleShuffle = () => {
    setShuffleCount((prev) => prev + 1);
    setItems((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {(
            [
              { id: "all", label: "All (6)" },
              { id: "finance", label: "Finance & Ledgers" },
              { id: "platforms-ai", label: "Platforms & AI" },
            ] as const
          ).map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <m.button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                onClick={() => setFilter(tab.id)}
                className={`relative z-10 min-h-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-background"
                    : "border border-border bg-surface text-foreground hover:bg-surface-elevated"
                }`}
              >
                {isSelected && (
                  <m.span
                    layoutId="work-filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                  />
                )}
                {tab.label}
              </m.button>
            );
          })}
        </div>

        <m.button
          type="button"
          onClick={handleShuffle}
          whileHover={prefersReduced ? undefined : { y: -1 }}
          whileTap={prefersReduced ? undefined : { scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border-control px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors hover:bg-surface"
        >
          <m.span
            animate={prefersReduced ? undefined : { rotate: shuffleCount * 180 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="inline-flex"
            aria-hidden="true"
          >
            <HugeiconsIcon icon={ShuffleIcon} size={14} strokeWidth={1.75} aria-hidden="true" />
          </m.span>
          Shuffle
        </m.button>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((project, idx) => (
            <m.article
              layout
              key={project.slug}
              initial={
                prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{
                layout: { type: "spring", stiffness: 280, damping: 28 },
                duration: 0.36,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              <Link
                href={`/work/${project.slug}`}
                prefetch={true}
                transitionTypes={["nav-forward"]}
                className="block overflow-hidden rounded-xl border border-border transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:border-border-control/70 group-hover:shadow-2xl sm:rounded-2xl"
              >
                <ProjectStage
                  project={project}
                  sizes="(max-width: 768px) 95vw, (max-width: 1280px) 46vw, 620px"
                  className="group-hover:scale-[1.012]"
                />
              </Link>

              <div className="mt-4 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-serif text-2xl">
                    <Link
                      href={`/work/${project.slug}`}
                      prefetch={true}
                      transitionTypes={["nav-forward"]}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs text-muted">
                    {project.index}
                  </span>
                </div>
                <p className="text-sm text-muted">{project.subtitle}</p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-xs text-muted">
                    {project.stack.slice(0, 4).join(" · ")}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
                    >
                      Live
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        size={12}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
                    >
                      Repo
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        size={12}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                    <Link
                      href={`/work/${project.slug}`}
                      prefetch={true}
                      transitionTypes={["nav-forward"]}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-wider text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    >
                      <span>Open</span>
                      <HugeiconsIcon
                        icon={ArrowRight02Icon}
                        size={14}
                        strokeWidth={1.75}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </m.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
