"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Cancel01Icon,
  Download01Icon,
} from "@hugeicons/core-free-icons";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId } from "react";
import {
  ACHIEVEMENTS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { attachDialogEnhancements, closeDialogSmoothly } from "@/lib/dialog-utils";

export function ResumeDialog({
  dialogRef,
  onDialogClose,
  onReady,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onDialogClose: () => void;
  onReady?: () => void;
}) {
  const titleId = useId();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogEnhancements(dialog, onDialogClose);
  }, [dialogRef, onDialogClose]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="portfolio-dialog w-[min(94vw,56rem)] max-w-4xl"
    >
      <div className="flex max-h-[88svh] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-background text-foreground shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/80 px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
              Resume Preview · {PROFILE.location}
            </p>
            <h1 id={titleId} className="font-title text-2xl sm:text-3xl">
              {PROFILE.name}{" "}
              <span className="italic text-accent">— {PROFILE.role}</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <m.a
              href={PROFILE.resumeHref}
              download="Heet Viradiya Full Stack Developer Resume.pdf"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-background transition-shadow hover:shadow-md"
            >
              <HugeiconsIcon
                icon={Download01Icon}
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Download PDF
            </m.a>
            <a
              href={PROFILE.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden min-h-10 items-center gap-1.5 rounded-full border border-border-control px-4 py-1.5 text-xs font-medium transition-colors hover:bg-surface sm:inline-flex"
            >
              <span>Raw PDF</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <m.button
              type="button"
              whileHover={prefersReduced ? undefined : { rotate: 90 }}
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              onClick={() => void closeDialogSmoothly(dialogRef.current)}
              aria-label="Close resume preview"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-border-control text-foreground transition-colors hover:bg-surface"
            >
              <HugeiconsIcon
                icon={Cancel01Icon}
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </m.button>
          </div>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6 text-sm text-muted">
            <p className="max-w-[60ch] text-foreground">{PROFILE.summary}</p>
            <div className="space-y-1 font-mono text-xs">
              <p>{PROFILE.email}</p>
              <p>{PROFILE.phone}</p>
              <p>{PROFILE.domain}</p>
            </div>
          </div>

          <section aria-label="Selected Projects">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Selected Projects
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.slug}
                  className="rounded-2xl border border-border bg-surface/55 p-4 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-border-control/70 hover:bg-surface/80"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-title text-lg font-medium">
                      {project.title}:{" "}
                      <span className="italic">{project.subtitle}</span>
                    </h3>
                    <div className="flex shrink-0 items-center gap-2 font-mono text-[0.65rem]">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted underline underline-offset-2 transition-colors hover:text-foreground"
                      >
                        Live
                      </a>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted underline underline-offset-2 transition-colors hover:text-foreground"
                        >
                          Repo
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-[0.7rem] text-accent">
                    {project.stack.join(" · ")}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section
            aria-label="Skills"
            className="border-t border-border pt-6"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Skills
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-border bg-surface/40 p-3.5"
                >
                  <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-foreground">
                    {group.category}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {group.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-label="Education and Achievements"
            className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2"
          >
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Achievements &amp; Internship
              </h2>
              <div className="mt-3 space-y-3">
                {ACHIEVEMENTS.map((item) => (
                  <div key={item.title} className="text-sm">
                    <p className="font-semibold text-foreground">
                      {item.title} ·{" "}
                      <span className="font-mono text-xs text-accent">
                        {item.period}
                      </span>
                    </p>
                    <p className="text-xs text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Education &amp; Languages
              </h2>
              <div className="mt-3 space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="text-sm">
                    <p className="font-semibold text-foreground">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-muted">
                      {edu.institution} ({edu.period})
                    </p>
                  </div>
                ))}
                <p className="pt-1 font-mono text-xs text-muted">
                  Languages: {PROFILE.languages.join(", ")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </dialog>
  );
}
