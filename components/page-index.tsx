"use client";

import { useEffect, useState } from "react";
import { SIDE_NAV } from "@/lib/styles";
import { PageMark } from "./page-mark";

/** Two lines that cross when the menu is open. */
const MENU_LINE =
  "col-start-1 row-start-1 h-0.5 w-6 bg-current [transition:translate_120ms_ease-out_120ms,rotate_120ms_ease-in] group-aria-expanded/menu:translate-y-0 group-aria-expanded/menu:[transition:translate_120ms_ease-in,rotate_120ms_ease-out_120ms]";

/**
 * On wide screens the page colour behind each word keeps it readable over the
 * pictures, and a short line draws itself in front of the current section.
 */
const SECTION_LINK =
  "flex items-center text-muted underline-offset-[0.25em] hover:text-foreground aria-[current]:text-foreground aria-[current]:[text-decoration:var(--mark)] max-lg:min-h-14 max-lg:text-[2.5rem] max-lg:leading-none max-lg:tracking-[-0.03em] lg:w-fit lg:bg-background lg:px-2 lg:py-px lg:transition-colors lg:duration-200 lg:before:h-[1.5px] lg:before:w-0 lg:before:bg-current lg:before:transition-[width,margin] lg:before:duration-350 lg:before:ease-settle lg:aria-[current]:before:me-2 lg:aria-[current]:before:w-4";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "values", label: "Values" },
  { id: "background", label: "Background" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

function useCurrentSection() {
  const [current, setCurrent] = useState<string>("intro");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      // A section is current once it reaches the upper part of the screen.
      { rootMargin: "-30% 0px -69% 0px" }
    );
    for (const { id } of SECTIONS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return current;
}

/**
 * Stays at the left and marks the section being read. On small screens it is a
 * full-page menu behind a button.
 */
export function PageIndex() {
  const current = useCurrentSection();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const main = document.getElementById("main-content");
    const close = () => setIsOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const wideScreen = window.matchMedia("(min-width: 64rem)");

    main?.setAttribute("inert", "");
    document.documentElement.classList.add("overflow-hidden");
    window.addEventListener("keydown", onKeyDown);
    wideScreen.addEventListener("change", close);
    return () => {
      main?.removeAttribute("inert");
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
      wideScreen.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <nav aria-label="Sections" data-open={isOpen || undefined} className={SIDE_NAV}>
      <PageMark
        label="back to the top"
        onClick={() => {
          setIsOpen(false);
          window.scrollTo({ top: 0 });
        }}
      />
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="sections"
        aria-label={isOpen ? "Close sections" : "Open sections"}
        onClick={() => setIsOpen(!isOpen)}
        className="group/menu fixed end-3 top-4 z-30 grid size-11 cursor-pointer place-content-center bg-background motion-safe:in-data-opening:animate-opening-arrive sm:end-8 lg:hidden"
      >
        <span className={`${MENU_LINE} -translate-y-1 group-aria-expanded/menu:rotate-45`} />
        <span className={`${MENU_LINE} translate-y-1 group-aria-expanded/menu:-rotate-45`} />
      </button>
      <ul id="sections" className="max-lg:invisible max-lg:fixed max-lg:inset-0 max-lg:z-25 max-lg:overflow-y-auto max-lg:bg-background max-lg:px-5 max-lg:pt-28 max-lg:pb-24 max-lg:opacity-0 max-lg:[transition:opacity_200ms_ease-in_160ms,visibility_0s_360ms] max-lg:group-data-open/index:visible max-lg:group-data-open/index:opacity-100 max-lg:group-data-open/index:[transition:opacity_200ms_ease-out] sm:max-lg:px-10 lg:fixed lg:start-8 lg:top-54.5 lg:z-20 lg:[view-transition-name:page-side]">
        {SECTIONS.map(({ id, label }, index) => (
          <li
            key={id}
            style={{ "--i": index } as React.CSSProperties}
            className="lg:motion-safe:in-data-opening:animate-opening-arrive max-lg:-translate-y-2 max-lg:opacity-0 max-lg:transition-[opacity,translate] max-lg:delay-[calc((5-var(--i))*20ms)] max-lg:duration-200 max-lg:ease-in max-lg:group-data-open/index:translate-y-0 max-lg:group-data-open/index:opacity-100 max-lg:group-data-open/index:delay-[calc(120ms+var(--i)*25ms)] max-lg:group-data-open/index:ease-out"
          >
            <a
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              onClick={() => setIsOpen(false)}
              className={SECTION_LINK}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
