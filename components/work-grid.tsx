"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Link01Icon,
  ShuffleIcon,
} from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import {
  PROJECTS,
  WORK_TECH_FILTERS,
  getProjectsForSkill,
  type ProjectCaseStudy,
  type ProjectSlug,
} from "@/data/portfolio";
import { ProjectCardFrame } from "./project-card-frame";
import { useToast } from "./toast-provider";

type FilterValue = "all" | "finance" | "platforms-ai";

function parseCategory(value: string | null): FilterValue {
  if (value === "finance" || value === "platforms-ai") return value;
  return "all";
}

export function WorkGrid() {
  const prefersReduced = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const filter = parseCategory(searchParams.get("category"));
  const activeTech = searchParams.get("tech")?.trim() || null;

  const [items, setItems] = useState<ProjectCaseStudy[]>(PROJECTS);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [globalXray, setGlobalXray] = useState(false);
  const [cardXrayOverrides, setCardXrayOverrides] = useState<
    Partial<Record<ProjectSlug, boolean>>
  >({});

  const updateFilters = useCallback(
    (next: { category?: FilterValue; tech?: string | null }) => {
      const params = new URLSearchParams(searchParams.toString());

      if (next.category !== undefined) {
        if (next.category === "all") params.delete("category");
        else params.set("category", next.category);
      }

      if (next.tech !== undefined) {
        if (!next.tech) params.delete("tech");
        else params.set("tech", next.tech);
      }

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const techSlugs = useMemo(() => {
    if (!activeTech) return null;
    return new Set(getProjectsForSkill(activeTech).map((p) => p.slug));
  }, [activeTech]);

  const visibleItems = useMemo(
    () =>
      items.filter(
        (item) =>
          (filter === "all" || item.category === filter) &&
          (!techSlugs || techSlugs.has(item.slug))
      ),
    [filter, items, techSlugs]
  );

  const techChips = useMemo(() => {
    const base = [...WORK_TECH_FILTERS] as string[];
    if (
      activeTech &&
      !base.some((t) => t.toLowerCase() === activeTech.toLowerCase())
    ) {
      return [activeTech, ...base];
    }
    return base;
  }, [activeTech]);

  const financeCount = useMemo(
    () => PROJECTS.filter((p) => p.category === "finance").length,
    []
  );
  const platformsCount = useMemo(
    () => PROJECTS.filter((p) => p.category === "platforms-ai").length,
    []
  );

  const hasActiveFilters = filter !== "all" || activeTech !== null;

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

  const handleToggleGlobalXray = () => {
    setGlobalXray((prev) => !prev);
    setCardXrayOverrides({});
  };

  const handleToggleCardXray = useCallback(
    (slug: ProjectSlug) => {
      setCardXrayOverrides((prev) => {
        const current = prev[slug] ?? globalXray;
        return { ...prev, [slug]: !current };
      });
    },
    [globalXray]
  );

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(
        "Filter link copied",
        activeTech ? `${activeTech} view ready to share` : "Work grid URL copied"
      );
    } catch {
      showToast("Copy unavailable", "Copy the URL from your address bar");
    }
  };

  return (
    <div>
      <div className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by domain"
          >
            {(
              [
                { id: "all", label: `All (${PROJECTS.length})` },
                { id: "finance", label: `Finance & Ledgers (${financeCount})` },
                { id: "platforms-ai", label: `Platforms & AI (${platformsCount})` },
              ] as const
            ).map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <m.button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                  onClick={() => updateFilters({ category: tab.id })}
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

          <div className="flex flex-wrap items-center gap-2">
            <m.button
              type="button"
              role="switch"
              aria-checked={globalXray}
              data-cursor="X-RAY"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              onClick={handleToggleGlobalXray}
              className={`inline-flex min-h-10 items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                globalXray
                  ? "border-accent bg-accent text-accent-ink shadow-sm"
                  : "border-border-control text-foreground hover:bg-surface"
              }`}
            >
              <span>X-Ray Specs</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                  globalXray ? "bg-accent-ink/25" : "bg-foreground/15"
                }`}
              >
                <m.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  className={`h-3 w-3 rounded-full transition-colors ${
                    globalXray ? "ml-auto bg-accent-ink" : "bg-foreground"
                  }`}
                />
              </span>
            </m.button>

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
                <HugeiconsIcon
                  icon={ShuffleIcon}
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </m.span>
              Shuffle
            </m.button>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="-mx-5 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-5 py-0.5 [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-24px),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter projects by technology stack"
          >
            <span className="mr-1 shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
              Stack:
            </span>
            {techChips.map((tech) => {
              const isSelected =
                activeTech !== null &&
                tech.toLowerCase() === activeTech.toLowerCase();
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    updateFilters({ tech: isSelected ? null : tech })
                  }
                  className={`min-h-8 shrink-0 rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                    isSelected
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-border bg-surface text-muted hover:border-border-control/70 hover:text-foreground"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                data-cursor="COPY"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-border-control hover:text-foreground"
              >
                <HugeiconsIcon
                  icon={Link01Icon}
                  size={12}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Copy Link
              </button>
              <button
                type="button"
                onClick={() => updateFilters({ category: "all", tech: null })}
                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-border-control px-3 py-1 font-mono text-xs text-foreground transition-colors hover:bg-surface"
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={12}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Reset
              </button>
            </div>
          )}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              No Matching Projects
            </p>
            <p className="mt-2 text-base text-foreground">
              No shipped systems combine{" "}
              <span className="font-mono font-semibold">{activeTech}</span>{" "}
              with the{" "}
              <span className="font-medium">
                {filter === "finance" ? "Finance & Ledgers" : "Platforms & AI"}
              </span>{" "}
              category.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeTech && (
              <button
                type="button"
                onClick={() => updateFilters({ category: "all" })}
                className="min-h-10 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                All {activeTech} Projects
              </button>
            )}
            <button
              type="button"
              onClick={() => updateFilters({ category: "all", tech: null })}
              className="min-h-10 rounded-full border border-border-control px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-surface"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((project, idx) => {
              const cardXray = cardXrayOverrides[project.slug] ?? globalXray;
              return (
                <m.article
                  layout
                  key={project.slug}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced ? undefined : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    layout: { type: "spring", stiffness: 280, damping: 28 },
                    duration: 0.36,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col"
                >
                  <ProjectCardFrame
                    project={project}
                    cardXrayActive={cardXray}
                    onToggleXray={handleToggleCardXray}
                    sizes="(max-width: 768px) 95vw, (max-width: 1280px) 46vw, 620px"
                  />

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
                          data-cursor="OPEN"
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
                          data-cursor="OPEN"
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
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
