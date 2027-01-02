import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const [FIRST, ...REST] = PROFILE.name;

/** One letter that spells out the full name when pointed at. */
export function PageMark({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label={`${PROFILE.name}, ${label}`}
      transitionTypes={["nav-back"]}
      onClick={onClick}
      className="group/mark fixed start-3 top-5 z-30 inline-flex min-h-9 items-center bg-background px-2 text-[1.625rem] leading-none whitespace-pre [font-variation-settings:'opsz'_72] [view-transition-name:page-mark] motion-safe:in-data-opening:animate-opening-mark sm:start-8"
    >
      <span aria-hidden="true">{FIRST}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-[calc(100%-0.5rem)] flex items-center bg-background pe-2 transition-[clip-path] delay-60 duration-300 ease-in [clip-path:inset(0_100%_0_0)] group-[:is(:hover,:focus-visible)]/mark:delay-0 group-[:is(:hover,:focus-visible)]/mark:duration-120 group-[:is(:hover,:focus-visible)]/mark:ease-linear group-[:is(:hover,:focus-visible)]/mark:[clip-path:inset(0)]"
        style={{ "--letters": REST.length } as React.CSSProperties}
      >
        {REST.map((letter, index) => (
          <span
            key={index}
            className="-ms-[0.035em] opacity-0 transition-[margin,opacity] delay-[calc((var(--letters)-1-var(--i))*10ms)] duration-300 ease-in group-[:is(:hover,:focus-visible)]/mark:ms-0 group-[:is(:hover,:focus-visible)]/mark:opacity-100 group-[:is(:hover,:focus-visible)]/mark:delay-[calc(var(--i)*14ms)] group-[:is(:hover,:focus-visible)]/mark:ease-out"
            style={{ "--i": index } as React.CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </Link>
  );
}
