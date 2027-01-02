"use client";

import { useEffect, useState } from "react";
import { PageMark } from "./page-mark";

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
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKeyDown);
    wideScreen.addEventListener("change", close);
    return () => {
      main?.removeAttribute("inert");
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
      wideScreen.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <nav aria-label="Sections" data-open={isOpen || undefined} className="page-index">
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
        className="menu-button"
      />
      <ul id="sections" className="page-index-list">
        {SECTIONS.map(({ id, label }, index) => (
          <li key={id} style={{ "--i": index } as React.CSSProperties}>
            <a
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
