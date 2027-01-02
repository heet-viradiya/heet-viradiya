import Image from "next/image";
import Link from "next/link";
import { CLOSE_UPS } from "@/data/close-ups";
import { getProjectBySlug } from "@/data/portfolio";

/**
 * Details from the projects. Pointing at one keeps every detail of the same
 * project lit. The list below holds the same links in words, so the wall is
 * left out for keyboards and screen readers.
 */
export function CloseUpWall() {
  return (
    <div aria-hidden="true" className="wall">
      {CLOSE_UPS.map((column, index) => (
        <div key={index} className="wall-column">
          {column.map(({ slug, src, width, height }) => (
            <Link
              key={src}
              href={`/work/${slug}`}
              tabIndex={-1}
              data-project={slug}
              transitionTypes={["nav-forward"]}
            >
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                sizes="(max-width: 639px) 34vw, 17vw"
              />
              <span>{getProjectBySlug(slug)?.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
