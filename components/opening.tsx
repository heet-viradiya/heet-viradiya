"use client";

import { useEffect } from "react";
import { PROFILE } from "@/data/portfolio";

const LETTERS = [...PROFILE.name];
const ROLE = PROFILE.role.replace("Stack Developer", "stack developer").split(" ");

/** When the last part of the opening has arrived, in milliseconds. */
const LENGTH = 3400;
const HURRY = 4;

/** The browser reports these while someone wants to get on with the page. */
const IMPATIENT = ["wheel", "touchmove", "pointerdown", "keydown"] as const;

function end() {
  delete document.documentElement.dataset.opening;
  window.history.scrollRestoration = "auto";
}

/**
 * The name fills the screen, folds into its first letter, and that letter
 * travels to the corner, where the page mark takes its place.
 *
 * It plays when the page loads; coming back from a project skips it.
 */
export function Opening() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("opening" in root.dataset)) return;
    let timer = setTimeout(end, LENGTH);

    const hurry = () => {
      stopListening();
      for (const animation of document.getAnimations()) {
        const isLoop = animation.effect?.getTiming().iterations === Infinity;
        if (animation.timeline === document.timeline && !isLoop) {
          animation.updatePlaybackRate(HURRY);
        }
      }
      clearTimeout(timer);
      timer = setTimeout(end, LENGTH / HURRY);
    };
    const stopListening = () => {
      for (const type of IMPATIENT) window.removeEventListener(type, hurry);
    };
    for (const type of IMPATIENT) {
      window.addEventListener(type, hurry, { passive: true });
    }
    return () => {
      clearTimeout(timer);
      stopListening();
    };
  }, []);

  // The browser settles where a refresh lands before the next page can say so.
  // Asking on the way out keeps the opening at the top of the page.
  useEffect(() => {
    const startAtTop = () => {
      if (!window.location.hash) window.history.scrollRestoration = "manual";
    };
    const keepPlace = (event: PageTransitionEvent) => {
      if (event.persisted) window.history.scrollRestoration = "auto";
    };
    window.addEventListener("pagehide", startAtTop);
    window.addEventListener("pageshow", keepPlace);
    return () => {
      window.removeEventListener("pagehide", startAtTop);
      window.removeEventListener("pageshow", keepPlace);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden text-display motion-safe:in-data-opening:block"
    >
      {/* Sits exactly where the page mark is, in the same cut of the font, and starts from the middle */}
      <p
        className="absolute start-5 top-6.25 origin-top-left animate-opening-name leading-none whitespace-pre [font-variation-settings:'opsz'_72] [clip-path:inset(-0.1em_-0.5em_-0.25em)] sm:start-10"
        style={{ "--last": LETTERS.length - 1 } as React.CSSProperties}
      >
        {LETTERS.map((letter, index) => (
          <span
            key={index}
            className={`inline-block ${index === 0 ? "animate-opening-first" : "animate-opening-letter"}`}
            style={{ "--i": index } as React.CSSProperties}
          >
            {letter}
          </span>
        ))}
      </p>
      <p className="absolute inset-x-5 top-1/2 sm:inset-x-10">
        {ROLE.map((word, index) => (
          <span key={word} className="me-[0.25em] inline-block [clip-path:inset(-0.1em_-0.1em_-0.25em)]">
            <span
              className="inline-block animate-opening-role"
              style={{ "--i": index } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}
