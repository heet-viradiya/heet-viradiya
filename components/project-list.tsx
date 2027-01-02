import Image from "next/image";
import Link from "next/link";
import { PROJECTS, getProjectKindLabel } from "@/data/portfolio";
import { BIG_LINK } from "@/lib/styles";
import { Morph } from "./morph";
import { TextLink } from "./text-link";

export function ProjectList() {
  return (
    <ul className="group/list space-y-24 sm:space-y-32">
      {PROJECTS.map((project) => (
        <li key={project.slug} id={project.slug} className="group/item page-grid scroll-mt-24 transition-opacity duration-250 pointer-fine:group-has-[[data-case]:hover]/list:not-has-[[data-case]:hover]:opacity-30">
          {/* The name beside it is the same link, so this one is for pointers. */}
          <Link
            href={`/work/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            transitionTypes={["nav-forward"]}
            data-case=""
            className="mb-6 block self-start sm:max-w-md lg:col-[2/span_3] lg:row-start-1 lg:ms-3 lg:mb-0 xl:ms-0"
          >
            <Morph name={`cover-${project.slug}`}>
              <span className="uncover block overflow-hidden outline-1 -outline-offset-1 outline-foreground/14">
                <Image
                  src={project.cover.src}
                  alt=""
                  width={2400}
                  height={1500}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 28rem, 25vw"
                  className="h-auto w-full transition-[scale] duration-700 ease-settle pointer-fine:group-has-[[data-case]:hover]/item:scale-104"
                />
              </span>
            </Morph>
          </Link>
          <div className="main-column lg:row-start-1">
            <p className="reveal text-mid">{project.subtitle}</p>
            <h3 className="rise text-display">
              <Link
                href={`/work/${project.slug}`}
                prefetch
                transitionTypes={["nav-forward"]}
                data-case=""
                className={`${BIG_LINK} decoration-transparent focus-visible:decoration-current pointer-fine:group-has-[[data-case]:hover]/item:decoration-current`}
              >
                <Morph name={`title-${project.slug}`}>
                  {/* Keeps hyphenated names on one line */}
                  <span>{project.title.replace("-", "\u2011")}</span>
                </Morph>
              </Link>
            </h3>
            <div className="reveal mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <p>
                {getProjectKindLabel(project.kind)}
                <br />
                <span className="text-muted">{project.year}</span>
              </p>
              <div>
                <p className="text-muted">{project.summary}</p>
                <p className="mt-2 flex flex-wrap gap-x-5">
                  <TextLink href={project.liveUrl} about={project.title}>
                    Live site
                  </TextLink>
                  {project.repoUrl && (
                    <TextLink href={project.repoUrl} about={project.title}>
                      Code
                    </TextLink>
                  )}
                </p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
