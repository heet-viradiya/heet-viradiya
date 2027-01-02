"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { PROJECTS, getProjectKindLabel } from "@/data/portfolio";
import { ButtonLink } from "../button-link";
import { ProjectShot } from "../project-stage";
import type { createPaperScene } from "./paper-scene";

const HEADLINE = ["I turn", "paperwork", "into software."];
const ROOMY_ENOUGH = "(min-height: 35rem)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** 1 while `distance` (in screens) is near zero, fading to 0 further away. */
function nearness(distance: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (Math.abs(distance) - from) / (to - from)));
  return 1 - t * t * (3 - 2 * t);
}

/**
 * The home page opening. Loose paperwork gathers into a real app screen, and
 * every further screen of scrolling turns the sheets over to the next project.
 *
 * The page underneath is ordinary headings, links and pictures. They stay
 * visible when the scene cannot run or reduced motion is requested.
 */
export function PaperStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<ReturnType<typeof createPaperScene>>(null);
  const [mode, setMode] = useState<"plain" | "still" | "live">("plain");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const host = hostRef.current;
    if (!section || !host) return;

    const blocks = Array.from(section.querySelectorAll<HTMLElement>("[data-stop]"));
    const texts = blocks.map((block) => block.querySelector<HTMLElement>("[data-stop-text]"));
    const railItems = Array.from(railRef.current?.querySelectorAll<HTMLElement>("a") ?? []);
    const queries = [window.matchMedia(REDUCED_MOTION), window.matchMedia(ROOMY_ENOUGH)];
    const wide = window.matchMedia("(min-width: 64rem)");
    let cancelled = false;

    const stop = () => {
      sceneRef.current?.destroy();
      sceneRef.current = null;
      document.documentElement.style.removeProperty("--stage");
      for (const element of [introRef.current, ...texts]) {
        element?.style.removeProperty("opacity");
      }
    };

    const start = async () => {
      const still = queries[0].matches || !queries[1].matches;
      const [{ createPaperScene }] = await Promise.all([
        import("./paper-scene"),
        document.fonts.ready,
      ]);
      if (cancelled) return;
      stop();
      sceneRef.current = createPaperScene({
        host,
        still,
        stops: blocks.map((block, index) => ({
          block,
          picture: block.querySelector("img")!,
          colour: PROJECTS[index].heroColor,
        })),
        onFirstFrame: () => setMode(still ? "still" : "live"),
        onMove: ({ position, offsets, backdrop }) => {
          // The header shares this colour, so it is set on the whole page.
          document.documentElement.style.setProperty("--stage", backdrop);
          if (introRef.current) {
            introRef.current.style.opacity = String(nearness(offsets[0] + 1, 0.25, 0.65));
          }
          // On narrow screens the words would scroll across the picture above
          // them, so they fade sooner. On wide screens the next project's words
          // stay hidden until they are clear of the project menu.
          const stacked = !wide.matches;
          texts.forEach((text, index) => {
            const offset = offsets[index];
            const fade =
              stacked && offset > 0 && index < texts.length - 1
                ? nearness(offset, 0.02, 0.16)
                : index === texts.length - 1 && offset > 0
                  ? 1
                  : !stacked && offset < 0
                    ? nearness(offset, 0.06, 0.28)
                    : nearness(offset, 0.2, 0.6);
            if (text) text.style.opacity = String(fade);
          });
          railRef.current?.toggleAttribute("data-shown", position > 0.75);
          railItems.forEach((item, index) => {
            item.style.setProperty("--fill", String(Math.min(1, Math.max(0, position - index))));
            item.toggleAttribute("data-current", Math.round(position) === index + 1);
          });
        },
      });
      if (!sceneRef.current) setMode("plain");
    };

    void start();
    for (const query of queries) query.addEventListener("change", start);
    return () => {
      cancelled = true;
      for (const query of queries) query.removeEventListener("change", start);
      stop();
      setMode("plain");
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setPaused(paused);
  }, [paused, mode]);

  const scrollToProject = (slug: string, behavior: ScrollBehavior) =>
    document.getElementById(slug)?.scrollIntoView({ behavior });

  return (
    <section
      ref={sectionRef}
      id="paper-story"
      data-surface="dark"
      data-mode={mode}
      aria-labelledby="hero-heading"
      style={{ backgroundColor: `var(--stage, ${PROJECTS[0].heroColor})` }}
      className="paper-story relative text-hero-fg"
    >
      <div className="paper-story-track">
        <div className="paper-story-stage">
          <div ref={hostRef} className="paper-story-canvas" />
          <nav ref={railRef} aria-label="Projects on this page" className="paper-story-rail">
            <ul className="page-shell grid grid-cols-6 gap-4">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToProject(project.slug, "smooth");
                    }}
                  >
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div ref={introRef} className="paper-story-intro page-shell">
        <h1
          id="hero-heading"
          aria-label={HEADLINE.join(" ")}
          className="text-[clamp(3.25rem,1.6rem+7vw,9rem)] leading-[0.95] font-medium"
        >
          {HEADLINE.map((line, index) => (
            <span
              key={line}
              aria-hidden="true"
              className="headline-line"
              style={{ "--i": index } as React.CSSProperties}
            >
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero-enter mt-7 sm:mt-9">
          <p className="max-w-[40ch] text-lg sm:text-xl">
            I&apos;m Heet Viradiya, a full-stack developer in Ahmedabad. I build
            web apps and websites for small businesses.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="solid-on-dark">
              Contact me
            </ButtonLink>
            <ButtonLink href="/work" variant="outline-on-dark">
              See all work
            </ButtonLink>
          </div>
        </div>
        {mode === "live" && (
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4 sm:inset-x-10 md:inset-x-18">
            <p className="max-sm:sr-only">Scroll to sort it out</p>
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
              className="ml-auto min-h-11 rounded-full border border-white/35 bg-hero-bg px-4 text-sm transition-colors hover:border-white"
            >
              {paused ? "Play movement" : "Pause movement"}
            </button>
          </div>
        )}
      </div>

      {PROJECTS.map((project, index) => (
        <article
          key={project.slug}
          id={project.slug}
          data-stop
          aria-labelledby={`${project.slug}-title`}
          onFocus={(event) => {
            // Keyboard users land on the finished screen, not halfway there.
            if (mode === "live" && event.target.matches(":focus-visible")) {
              scrollToProject(project.slug, "instant");
            }
          }}
          className="paper-story-stop page-shell"
        >
          <div data-stop-text className="lg:col-span-4">
            <p style={{ color: project.accentColor }}>
              {getProjectKindLabel(project.kind)}
            </p>
            <h2
              id={`${project.slug}-title`}
              className="mt-1 text-[clamp(2.25rem,1.6rem+1.5vw,3rem)] leading-none font-medium"
            >
              {/* Keeps hyphenated names on one line */}
              {project.title.replace("-", "\u2011")}
            </h2>
            <p className="mt-3 max-w-[38ch] text-hero-fg/90 sm:mt-5 sm:text-lg">
              {project.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-7">
              <ButtonLink href={`/work/${project.slug}`} variant="solid-on-dark">
                See how it works
                <span className="sr-only">: {project.title}</span>
              </ButtonLink>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                Live site
                <span className="sr-only">: {project.title} (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <Link
            href={`/work/${project.slug}`}
            prefetch
            transitionTypes={["nav-forward"]}
            tabIndex={-1}
            aria-hidden="true"
            className="paper-story-picture lg:col-span-8"
          >
            <ViewTransition
              name={`project-stage-${project.slug}`}
              share="morph"
              default="none"
            >
              <ProjectShot
                image={project.cover}
                preload={index === 0}
                sizes="(max-width: 639px) 160vw, (max-width: 1023px) 92vw, 860px"
                className={`rounded-[14px] ${project.cover.phoneFocus ? "max-sm:aspect-square!" : ""}`}
              />
            </ViewTransition>
          </Link>
        </article>
      ))}
    </section>
  );
}
