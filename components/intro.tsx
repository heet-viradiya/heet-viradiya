"use client";

import Link from "next/link";
import { Fragment } from "react";
import { INTROS, type IntroPart } from "@/data/intros";
import { PROFILE } from "@/data/portfolio";
import { chooseReader, useReader } from "@/lib/reader-store";
import { BIG_LINK, READER_OPTION, pill } from "@/lib/styles";
import { Opening } from "./opening";

/** Splits an introduction at its spaces, keeping links and full stops whole. */
function splitWords(parts: IntroPart[]): IntroPart[][] {
  const words: IntroPart[][] = [[]];
  for (const part of parts) {
    if (typeof part !== "string") {
      words[words.length - 1].push(part);
      continue;
    }
    part.split(" ").forEach((text, index) => {
      if (index > 0) words.push([]);
      if (text) words[words.length - 1].push(text);
    });
  }
  return words.filter((word) => word.length > 0);
}

function Part({ part }: { part: IntroPart }) {
  if (typeof part === "string") return part;
  if (part.href.startsWith("/work/")) {
    return (
      <Link href={part.href} prefetch transitionTypes={["nav-forward"]} className={BIG_LINK}>
        {part.text}
      </Link>
    );
  }
  return (
    <a href={part.href} target="_blank" rel="noopener noreferrer" className={BIG_LINK}>
      {part.text}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Intro() {
  const reader = useReader();

  return (
    <section id="intro" aria-labelledby="intro-heading" className="flex min-h-svh flex-col justify-between gap-12 pt-28 pb-24 lg:pt-55 lg:pb-6">
      <Opening />
      <div className="page-grid">
        <div className="main-column">
          <h1 id="intro-heading" className="sr-only">
            {PROFILE.name}, {PROFILE.role.toLowerCase()} in Ahmedabad
          </h1>
          <fieldset className="motion-safe:in-data-opening:animate-opening-arrive">
            <legend className="sr-only">Who is reading?</legend>
            <div className="-mt-2.5 flex flex-wrap gap-x-5">
              {INTROS.map(({ id, label }) => (
                <label key={id} className={READER_OPTION}>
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
          <div aria-live="polite" className="grid">
            {INTROS.map(({ id, parts }) => (
              <p
                key={id}
                data-shown={id === reader || undefined}
                className={`col-start-1 row-start-1 text-display text-wrap ${
                  id === reader
                    ? ""
                    : "invisible opacity-0 [transition:opacity_120ms,visibility_0s_120ms]"
                }`}
              >
                {splitWords(parts).map((word, index) => (
                  <Fragment key={index}>
                    {index > 0 && " "}
                    <span className="inline-block motion-safe:in-data-shown:animate-word" style={{ "--i": index } as React.CSSProperties}>
                      {word.map((part, place) => (
                        <Part key={place} part={part} />
                      ))}
                    </span>
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="page-grid">
        <p className="main-column motion-safe:in-data-opening:animate-opening-arrive flex flex-wrap gap-2 [--i:5]">
          <a href="#work" className={pill("solid")}>
            See my work
          </a>
          <a href="#contact" className={pill("quiet")}>
            Get in touch
          </a>
        </p>
      </div>
    </section>
  );
}
