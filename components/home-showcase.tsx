"use client";

import { useLenis } from "lenis/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown02Icon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Layers01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import {
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ACHIEVEMENTS,
  EDUCATION,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  PROJECTS,
  SKILL_GROUPS,
  getProjectsForSkill,
} from "@/data/portfolio";
import {
  HairlineRule,
  HeroParallaxWrapper,
  Reveal,
  TextReveal,
} from "./motion-primitives";
import { useOverlays } from "./overlay-provider";
import { ProjectCardFrame } from "./project-card-frame";

const HERO_STATEMENTS = [
  { top: "HEET VIRADIYA.", bottom: "FULL-STACK BY CRAFT." },
  { top: "NEXT.JS & TYPESCRIPT.", bottom: "ENGINEERED TO SCALE." },
] as const;

export function HomeShowcase() {
  const lenis = useLenis();
  const prefersReduced = useReducedMotion();
  const { openCommandPalette } = useOverlays();
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>("all");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [statementIndex, setStatementIndex] = useState(0);
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const sphereX = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
  const sphereY = useSpring(rawPointerY, { stiffness: 120, damping: 24 });
  const glowX = useTransform(sphereX, (v) => v * 0.45);
  const glowY = useTransform(sphereY, (v) => v * 0.45);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight * 0.95) {
        return;
      }
      setStatementIndex((prev) => (prev + 1) % HERO_STATEMENTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const visibleSkillGroups =
    selectedSkillGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedSkillGroup);

  const matchedProjects = activeSkill ? getProjectsForSkill(activeSkill) : [];

  const activeStatement = HERO_STATEMENTS[statementIndex];

  const handleHeroScrollCue = () => {
    const target = document.getElementById("manifesto");
    const extraOffset = window.innerWidth >= 640 ? 44 : 16;
    if (lenis && target) {
      lenis.scrollTo(target, { offset: extraOffset, duration: 1.25 });
    } else if (target) {
      const top =
        target.getBoundingClientRect().top + window.scrollY + extraOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        data-surface="dark"
        onMouseMove={(event) => {
          if (prefersReduced) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          rawPointerX.set(nx * 18);
          rawPointerY.set(ny * 18);
        }}
        onMouseLeave={() => {
          rawPointerX.set(0);
          rawPointerY.set(0);
        }}
        className="relative flex h-[100svh] min-h-[560px] w-full flex-col justify-between overflow-hidden border-b border-hero-border bg-hero-bg px-5 py-8 text-hero-fg sm:px-10 sm:py-10"
      >
        <m.div
          className="pointer-events-none absolute inset-0"
          style={{
            x: prefersReduced ? 0 : glowX,
            y: prefersReduced ? 0 : glowY,
            backgroundImage:
              "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.065), transparent 56%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-4 px-1 pt-0.5">
          <p className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-hero-fg/65">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            <span>Heet Viradiya · Ahmedabad</span>
          </p>

          <button
            type="button"
            onClick={openCommandPalette}
            data-cursor="INDEX"
            aria-label="Open command index (Command+K)"
            className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-hero-fg/75 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-hero-fg"
          >
            <HugeiconsIcon
              icon={Search01Icon}
              size={13}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Index</span>
            <kbd className="font-mono text-[0.65rem] text-hero-fg/55">⌘K</kbd>
          </button>
        </div>

        <HeroParallaxWrapper className="relative z-10 flex flex-1 items-center justify-center">
          <div className="relative flex w-full max-w-[1360px] items-center justify-center py-8">
            <m.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
              }}
              style={prefersReduced ? undefined : { x: sphereX, y: sphereY }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 420 420"
                className="h-[clamp(15rem,38vw,28rem)] w-[clamp(15rem,38vw,28rem)] opacity-90"
              >
                <defs>
                  <radialGradient id="obsidian-sphere" cx="38%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#3c444c" />
                    <stop offset="45%" stopColor="#1c2126" />
                    <stop offset="100%" stopColor="#090b0d" />
                  </radialGradient>
                  <radialGradient id="rim-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="82%" stopColor="transparent" />
                    <stop offset="100%" stopColor="rgba(250, 246, 235, 0.14)" />
                  </radialGradient>
                </defs>
                <circle
                  cx="210"
                  cy="210"
                  r="168"
                  fill="url(#obsidian-sphere)"
                />
                <circle cx="210" cy="210" r="168" fill="url(#rim-glow)" />
                <g
                  className={prefersReduced ? undefined : "animate-hero-orbit"}
                  style={{ transformOrigin: "210px 210px", transformBox: "view-box" }}
                >
                  <ellipse
                    cx="210"
                    cy="210"
                    rx="196"
                    ry="68"
                    fill="none"
                    stroke="rgba(250, 246, 235, 0.14)"
                    strokeWidth="1"
                    transform="rotate(-16 210 210)"
                  />
                  <circle
                    cx="400"
                    cy="192"
                    r="3.2"
                    fill="rgba(242, 139, 102, 0.85)"
                  />
                </g>
              </svg>
            </m.div>

            <h1
              aria-label="Heet Viradiya, Full-Stack Developer"
              className="font-title relative z-10 w-full text-center font-semibold uppercase tracking-[0.02em] [word-spacing:0.12em] text-hero-fg"
            >
              <AnimatePresence mode="wait">
                <m.span
                  key={statementIndex}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(2.15rem,1rem+5.8vw,5.75rem)] leading-[1.04]"
                >
                  <span className="block">{activeStatement.top}</span>
                  <span className="mt-1 block text-hero-fg/92">
                    {activeStatement.bottom}
                  </span>
                </m.span>
              </AnimatePresence>
            </h1>
          </div>
        </HeroParallaxWrapper>

        <div className="relative z-10 flex justify-center pb-2">
          <m.button
            type="button"
            onClick={handleHeroScrollCue}
            data-cursor="SCROLL"
            whileHover={prefersReduced ? undefined : { scale: 1.08, y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            aria-label="Scroll to portfolio introduction"
            className="animate-float-cue inline-flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-white/65 text-hero-fg transition-colors hover:border-white hover:bg-white/10"
          >
            <HugeiconsIcon
              icon={ArrowDown02Icon}
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </m.button>
        </div>
      </section>

      <div className="relative z-20 bg-background">
        <main
          id="main-content"
          className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 md:px-[4.5rem]"
        >
          <section id="manifesto" className="pt-24 pb-20 sm:pt-32 sm:pb-28">
            <div className="max-w-[54ch]">
              <TextReveal>
                <h2 className="font-serif text-[clamp(1.9rem,1.25rem+2.6vw,3.4rem)] leading-[1.2] tracking-[-0.01em] [word-spacing:0.035em] text-foreground">
                  Building full-stack web apps with Next.js, React and
                  TypeScript, linking biomass trading to sales, tracking IPO
                  allotments across investor accounts and powering college{" "}
                  <span className="italic">workflows</span>.
                </h2>
              </TextReveal>

              <Reveal delay={0.12}>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    transitionTypes={["nav-forward"]}
                    className="font-serif text-2xl italic underline decoration-1 underline-offset-8 transition-colors hover:text-accent sm:text-3xl"
                  >
                    Ready to build together?
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          <section
            id="work-showcase"
            aria-labelledby="selected-work-heading"
            className="space-y-20 pb-20 sm:space-y-28 sm:pb-28"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Selected Projects
                  </p>
                  <TextReveal>
                    <h2
                      id="selected-work-heading"
                      className="mt-1 font-serif text-3xl sm:text-4xl"
                    >
                      Featured Engineering Work
                    </h2>
                  </TextReveal>
                </div>
                <Link
                  href="/work"
                  transitionTypes={["nav-forward"]}
                  className="group inline-flex min-h-10 items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground"
                >
                  <span>View All {PROJECTS.length} Projects</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={1.75}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <HairlineRule />
            </div>

            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx === 0 ? 0 : 0.04} y={24}>
                <article className={idx > 0 ? "group cv-section" : "group"}>
                  <ProjectCardFrame project={project} />

                  <div className="mt-6 grid gap-5 pb-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-6">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs tracking-wider text-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-serif text-2xl leading-snug tracking-[-0.01em] [word-spacing:0.03em] sm:text-3xl">
                          <Link
                            href={`/work/${project.slug}`}
                            prefetch={true}
                            transitionTypes={["nav-forward"]}
                            className="transition-colors hover:text-accent"
                          >
                            {project.title}:{" "}
                            <span className="italic">{project.subtitle}</span>
                          </Link>
                        </h3>
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                        Impact &amp; Engineering
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.impact}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between gap-3 lg:col-span-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                          Stack
                        </p>
                        <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
                          {project.stack.join(" · ")}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2.5 pt-1">
                        <Link
                          href={`/work/${project.slug}`}
                          prefetch={true}
                          transitionTypes={["nav-forward"]}
                          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                        >
                          <span>Read Case Study</span>
                          <HugeiconsIcon
                            icon={ArrowRight02Icon}
                            size={14}
                            strokeWidth={1.75}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="OPEN"
                            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[0.7rem] text-foreground transition-colors hover:border-border-control hover:bg-surface-elevated"
                          >
                            Live
                            <HugeiconsIcon
                              icon={ArrowUpRight01Icon}
                              size={12}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </a>
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="OPEN"
                              className="inline-flex min-h-8 items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[0.7rem] text-muted transition-colors hover:border-border-control hover:bg-surface-elevated hover:text-foreground"
                            >
                              GitHub
                              <HugeiconsIcon
                                icon={ArrowUpRight01Icon}
                                size={12}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <HairlineRule className="bg-border/80" />
                </article>
              </Reveal>
            ))}

            <Reveal y={18}>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl">
                  More Projects
                </h3>
                <ul className="mt-6 border-t border-border">
                  {MORE_PROJECTS.map((project) => (
                    <li key={project.slug} className="border-b border-border">
                      <Link
                        href={`/work/${project.slug}`}
                        transitionTypes={["nav-forward"]}
                        data-cursor="VIEW"
                        className="group/more flex min-h-16 items-center justify-between gap-5 py-5 transition-colors hover:text-accent"
                      >
                        <span className="grid gap-1 sm:flex sm:items-baseline sm:gap-4">
                          <span className="font-serif text-xl sm:text-2xl">
                            {project.title}
                          </span>
                          <span className="text-sm text-muted">
                            {project.subtitle}
                          </span>
                        </span>
                        <HugeiconsIcon
                          icon={ArrowRight02Icon}
                          size={18}
                          strokeWidth={1.75}
                          className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/more:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/work"
                  transitionTypes={["nav-forward"]}
                  className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-border-control px-6 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
                >
                  <span>View All {PROJECTS.length} Projects</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={16}
                    strokeWidth={1.75}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </section>

          <section
            aria-labelledby="skills-heading"
            className="cv-section py-16 sm:py-24"
          >
            <HairlineRule className="mb-14 sm:mb-16" />
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Technical Stack
                  </p>
                  <TextReveal>
                    <h2
                      id="skills-heading"
                      className="mt-1 font-serif text-3xl sm:text-4xl"
                    >
                      Tools I Ship With
                    </h2>
                  </TextReveal>
                </div>

                <div
                  className="-mx-5 flex flex-nowrap gap-1.5 overflow-x-auto px-5 pb-1 [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-24px),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
                  role="group"
                  aria-label="Filter skills by category"
                >
                  {[
                    { id: "all", category: "All" },
                    ...SKILL_GROUPS.map((g) => ({
                      id: g.id,
                      category: g.category,
                    })),
                  ].map((tab) => {
                    const isSelected = selectedSkillGroup === tab.id;
                    return (
                      <m.button
                        key={tab.id}
                        type="button"
                        aria-pressed={isSelected}
                        whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                        onClick={() => setSelectedSkillGroup(tab.id)}
                        className={`relative z-10 min-h-9 shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                          isSelected
                            ? "text-background"
                            : "border border-border bg-surface text-foreground hover:bg-surface-elevated"
                        }`}
                      >
                        {isSelected && (
                          <m.span
                            layoutId="home-skill-filter-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-foreground"
                          />
                        )}
                        {tab.category}
                      </m.button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence>
                {activeSkill && (
                  <m.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-accent/35 bg-surface p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-accent">
                        Skill Spotlight · {activeSkill}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {matchedProjects.length > 0
                          ? `Featured in ${matchedProjects.map((p) => p.title).join(", ")}`
                          : "Part of my full-stack engineering toolkit across client and personal builds."}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {matchedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/work/${project.slug}`}
                          prefetch={true}
                          transitionTypes={["nav-forward"]}
                          data-cursor="VIEW"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          {project.title}
                          <HugeiconsIcon
                            icon={ArrowUpRight01Icon}
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                      <Link
                        href={`/work?tech=${encodeURIComponent(activeSkill)}`}
                        transitionTypes={["nav-forward"]}
                        data-cursor="VIEW"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border-control bg-background px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>Filter in Grid</span>
                        <HugeiconsIcon
                          icon={ArrowRight02Icon}
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveSkill(null)}
                        className="min-h-9 rounded-full border border-border-control px-3.5 py-1 font-mono text-xs text-muted hover:text-foreground"
                      >
                        Clear
                      </button>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visibleSkillGroups.map((group, groupIdx) => (
                    <m.div
                      layout
                      key={group.id}
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, y: 14, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced
                          ? undefined
                          : { opacity: 0, scale: 0.96 }
                      }
                      transition={{
                        duration: 0.32,
                        delay: groupIdx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-2xl border border-border bg-surface/65 p-6 transition-colors hover:border-border-control/70 hover:bg-surface/85"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
                          {group.category}
                        </h3>
                        <HugeiconsIcon
                          icon={Layers01Icon}
                          size={16}
                          strokeWidth={1.75}
                          className="text-muted"
                          aria-hidden="true"
                        />
                      </div>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => {
                          const isSelected = activeSkill === item;
                          const hasLinkedProject =
                            getProjectsForSkill(item).length > 0;
                          return (
                            <li key={item}>
                              <m.button
                                type="button"
                                aria-pressed={isSelected}
                                whileHover={
                                  prefersReduced ? undefined : { y: -1.5 }
                                }
                                whileTap={
                                  prefersReduced ? undefined : { scale: 0.94 }
                                }
                                transition={{
                                  type: "spring",
                                  stiffness: 450,
                                  damping: 26,
                                }}
                                onClick={() =>
                                  setActiveSkill((prev) =>
                                    prev === item ? null : item
                                  )
                                }
                                className={`min-h-8 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                                  isSelected
                                    ? "border-accent bg-accent text-accent-ink shadow-sm"
                                    : hasLinkedProject
                                      ? "border-border-control/70 bg-surface-elevated text-foreground hover:border-accent"
                                      : "border-border bg-surface-elevated text-muted hover:text-foreground"
                                }`}
                              >
                                {item}
                              </m.button>
                            </li>
                          );
                        })}
                      </ul>
                    </m.div>
                  ))}
                </AnimatePresence>
              </div>
            </Reveal>
          </section>

          <section
            aria-labelledby="credentials-heading"
            className="cv-section py-16 sm:py-24"
          >
            <HairlineRule className="mb-14 sm:mb-16" />
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Background
                  </p>
                  <TextReveal>
                    <h2
                      id="credentials-heading"
                      className="mt-1 font-serif text-3xl sm:text-4xl"
                    >
                      Experience &amp; Education
                    </h2>
                  </TextReveal>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Combining hands-on React and Tailwind CSS production
                    internship experience with formal computer engineering
                    studies.
                  </p>
                  <Link
                    href="/about"
                    transitionTypes={["nav-forward"]}
                    className="group mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-border-control px-5 py-2 text-sm font-medium transition-colors hover:bg-surface"
                  >
                    <span>Full Profile &amp; Resume</span>
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={16}
                      strokeWidth={1.75}
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
                  <div className="space-y-6">
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      Experience &amp; Certifications
                    </h3>
                    {ACHIEVEMENTS.map((item, idx) => (
                      <Reveal key={item.title} delay={idx * 0.08} y={16}>
                        <div className="rounded-2xl border border-border bg-surface/55 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-border-control/70 hover:bg-surface/80">
                          <p className="font-mono text-xs text-accent">
                            {item.period}
                          </p>
                          <h4 className="mt-1 font-serif text-xl">{item.title}</h4>
                          <p className="text-sm font-medium text-foreground">
                            {item.organization}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            {item.detail}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      Education
                    </h3>
                    {EDUCATION.map((edu, idx) => (
                      <Reveal key={edu.degree} delay={idx * 0.08} y={16}>
                        <div className="rounded-2xl border border-border bg-surface/55 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-border-control/70 hover:bg-surface/80">
                          <p className="font-mono text-xs text-accent">
                            {edu.period}
                          </p>
                          <h4 className="mt-1 font-serif text-xl">{edu.degree}</h4>
                          <p className="mt-1 text-sm text-muted">
                            {edu.institution}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>
      </div>
    </>
  );
}
