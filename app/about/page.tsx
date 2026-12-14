import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  File01Icon,
  Globe02Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { HairlineRule, Reveal, TextReveal } from "@/components/motion-primitives";
import { ResumePreviewButton } from "@/components/resume-trigger";
import {
  ACHIEVEMENTS,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
  getProjectsForSkill,
} from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getAboutPageJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About — Experience, Education & Tech Stack",
  description:
    "About Heet Viradiya — Full-Stack Developer in Ahmedabad, India specializing in Next.js, React, TypeScript, PostgreSQL, Supabase, MongoDB, Firebase, and Google Generative AI.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `About ${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
    url: "/about",
    type: "profile",
    firstName: "Heet",
    lastName: "Viradiya",
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
  },
};

export default function AboutPage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] px-5 pt-28 pb-16 sm:px-10 sm:pt-36 md:px-[4.5rem]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getAboutPageJsonLd()),
          }}
        />
        <section className="pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            About · {PROFILE.location}
          </p>
          <TextReveal immediate>
            <h1 className="mt-3 max-w-[30ch] font-serif text-[clamp(2.25rem,1.4rem+3vw,4rem)] leading-[1.12] tracking-[-0.012em] [word-spacing:0.03em]">
              Full-stack engineer focused on reliable state, clear data models
              and practical <span className="italic">interfaces</span>.
            </h1>
          </TextReveal>
          <Reveal immediate delay={0.12} y={14}>
            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.summary}
            </p>
          </Reveal>

          <Reveal immediate delay={0.18} y={14}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ResumePreviewButton />
              <a
                href={PROFILE.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border-control px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface"
              >
                <HugeiconsIcon icon={File01Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Raw PDF</span>
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-control px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface"
              >
                <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>
          </Reveal>
        </section>

        <HairlineRule immediate delay={0.15} />

        <section className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal>
              <h2 className="font-serif text-3xl">Experience &amp; Training</h2>
            </TextReveal>
            <Reveal delay={0.08} y={14}>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Internship production delivery paired with focused full-stack
                training and computer engineering coursework.
              </p>
            </Reveal>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} y={18}>
                <article className="rounded-2xl border border-border bg-surface/55 p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-border-control/70 hover:bg-surface/80">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl">{item.title}</h3>
                    <span className="font-mono text-xs text-accent">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <HairlineRule />

        <section className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal>
              <h2 className="font-serif text-3xl">Education &amp; Languages</h2>
            </TextReveal>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.degree} delay={idx * 0.08} y={16}>
                  <article className="h-full rounded-2xl border border-border bg-surface/55 p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-border-control/70 hover:bg-surface/80">
                    <p className="font-mono text-xs text-accent">{edu.period}</p>
                    <h3 className="mt-2 font-serif text-xl">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.14} y={14}>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface/40 px-6 py-4 transition-colors hover:border-border-control/70">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                  <HugeiconsIcon icon={Globe02Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
                  Languages
                </span>
                <span className="text-sm font-medium text-foreground">
                  {PROFILE.languages.join(" · ")}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        <HairlineRule />

        <section className="pt-14">
          <TextReveal>
            <h2 className="font-serif text-3xl">Full Technical Stack</h2>
          </TextReveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={(idx % 3) * 0.06} y={18}>
                <div className="h-full rounded-2xl border border-border bg-surface/55 p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-border-control/70 hover:bg-surface/80">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const matches = getProjectsForSkill(skill);
                      return (
                        <li key={skill}>
                          {matches.length > 0 ? (
                            <Link
                              href={`/work?tech=${encodeURIComponent(skill)}`}
                              transitionTypes={["nav-forward"]}
                              data-cursor="VIEW"
                              title={`View ${matches.length} shipped project${matches.length === 1 ? "" : "s"} using ${skill}`}
                              className="group/chip inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                            >
                              <span>{skill}</span>
                              <span className="font-mono text-[0.65rem] text-muted transition-colors group-hover/chip:text-accent">
                                {matches.length}
                              </span>
                            </Link>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-muted">
                              {skill}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </ViewTransition>
  );
}
