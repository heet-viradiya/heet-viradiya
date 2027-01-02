import Image from "next/image";
import Link from "next/link";
import { CLOSE_UPS } from "@/data/close-ups";
import { getProjectBySlug, type ProjectSlug } from "@/data/portfolio";

/** Keeps every detail of a project lit while one of them is pointed at. */
const STAY_LIT: Record<ProjectSlug, string> = {
  "369-tradedesk":
    "pointer-fine:group-has-[[data-project='369-tradedesk']:hover]/wall:opacity-100",
  "369-bioenergy":
    "pointer-fine:group-has-[[data-project='369-bioenergy']:hover]/wall:opacity-100",
  "diaporium-stockflow":
    "pointer-fine:group-has-[[data-project='diaporium-stockflow']:hover]/wall:opacity-100",
  ipolog:
    "pointer-fine:group-has-[[data-project='ipolog']:hover]/wall:opacity-100",
  learnops:
    "pointer-fine:group-has-[[data-project='learnops']:hover]/wall:opacity-100",
  "present-perfect":
    "pointer-fine:group-has-[[data-project='present-perfect']:hover]/wall:opacity-100",
};

/** The columns pass each other while the wall scrolls by. */
const DRIFTS = [
  "[--from:0rem] [--to:0rem]",
  "[--from:7rem] [--to:-5rem]",
  "[--from:3rem] [--to:-2rem]",
];

/**
 * Details from the projects. The list below holds the same links in words, so
 * the wall is left out for keyboards and screen readers.
 */
export function CloseUpWall() {
  return (
    <div
      aria-hidden="true"
      className="group/wall grid grid-cols-3 items-start [view-timeline:--wall] sm:grid-cols-6"
    >
      {CLOSE_UPS.map((column, index) => (
        <div
          key={index}
          className={`drift ${DRIFTS[index % 3]} ${index > 2 ? "max-sm:hidden" : ""}`}
        >
          {column.map(({ slug, src, width, height }) => (
            <Link
              key={src}
              href={`/work/${slug}`}
              tabIndex={-1}
              data-project={slug}
              transitionTypes={["nav-forward"]}
              className={`group/tile relative block overflow-hidden transition-opacity duration-250 pointer-fine:group-has-[a:hover]/wall:opacity-20 ${STAY_LIT[slug]}`}
            >
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                sizes="(max-width: 639px) 34vw, 17vw"
                className="settle h-auto w-full transition-[scale] duration-600 ease-settle group-hover/tile:scale-105"
              />
              <span className="absolute start-0 bottom-0 translate-y-full bg-background px-2 py-0.5 text-foreground transition-[translate] duration-250 ease-settle group-hover/tile:translate-y-0">
                {getProjectBySlug(slug)?.title}
              </span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
