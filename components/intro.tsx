"use client";

import Link from "next/link";
import { useEffect } from "react";
import { INTROS, type IntroPart } from "@/data/intros";
import { PROFILE } from "@/data/portfolio";
import { chooseReader, useReader } from "@/lib/reader-store";

function Part({ part }: { part: IntroPart }) {
  if (typeof part === "string") return part;
  if (part.href.startsWith("/work/")) {
    return (
      <Link href={part.href} prefetch transitionTypes={["nav-forward"]} className="display-link">
        {part.text}
      </Link>
    );
  }
  return (
    <a href={part.href} target="_blank" rel="noopener noreferrer" className="display-link">
      {part.text}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Intro() {
  const reader = useReader();

  // The opening plays once; coming back from a project skips it.
  useEffect(() => {
    const timer = setTimeout(() => {
      delete document.documentElement.dataset.opening;
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="intro" aria-labelledby="intro-heading" className="page-section intro min-h-svh">
      <p aria-hidden="true" className="opening display">
        {PROFILE.name}
        <br />
        {PROFILE.role.replace("Stack Developer", "stack developer")}
      </p>
      <div className="page-grid">
        <div className="main-column">
          <h1 id="intro-heading" className="sr-only">
            {PROFILE.name}, {PROFILE.role.toLowerCase()} in Ahmedabad
          </h1>
          <fieldset>
            <legend className="sr-only">Who is reading?</legend>
            <div className="-mt-2.5 flex flex-wrap gap-x-5">
              {INTROS.map(({ id, label }) => (
                <label key={id} className="reader-option">
                  <input
                    type="radio"
                    name="reader"
                    value={id}
                    checked={id === reader}
                    onChange={() => chooseReader(id)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {/* Every version shares one space, so choosing one moves nothing. */}
          <div aria-live="polite" className="intro-versions">
            {INTROS.map(({ id, parts }) => (
              <p key={id} data-shown={id === reader || undefined} className="display">
                {parts.map((part, index) => (
                  <Part key={index} part={part} />
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
