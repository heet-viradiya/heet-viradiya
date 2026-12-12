import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { Reveal, TextReveal } from "@/components/motion-primitives";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start justify-center px-5 pt-32 pb-20 sm:px-10 md:px-[4.5rem]"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
        404 · Route Not Found
      </p>
      <TextReveal immediate>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl">
          This page isn&apos;t in the <span className="italic">index</span>.
        </h1>
      </TextReveal>
      <Reveal immediate delay={0.12} y={14}>
        <p className="mt-4 max-w-[46ch] text-base text-muted">
          Head back to the homepage or browse the selected engineering case
          studies.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-transform duration-200 hover:-translate-y-0.5"
          >
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={16}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to Home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center rounded-full border border-border-control px-6 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface"
          >
            Browse Work
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
