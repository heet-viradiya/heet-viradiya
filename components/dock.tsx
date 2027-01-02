"use client";

import { useEffect, useRef, useState } from "react";
import { ROUND_BUTTON } from "@/lib/styles";
import { BrightnessControl } from "./brightness-control";

/** Round controls at the bottom left: brightness and column lines. */
export function Dock() {
  const [linesShown, setLinesShown] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  // On small screens it would cover the text, so it leaves while reading on
  // and comes back when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      dockRef.current?.toggleAttribute("data-away", y > lastY && y > 80);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden="true" data-shown={linesShown || undefined} className="group/lines page-grid pointer-events-none fixed inset-0 z-15 max-lg:grid-cols-4 max-lg:gap-x-5">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className="border-x border-control/75 transition-[clip-path] delay-[calc(var(--i)*25ms)] duration-500 ease-glide [clip-path:inset(0_-1px_100%)] group-data-shown/lines:[clip-path:inset(0_-1px)] max-lg:nth-[n+5]:hidden"
            style={{ "--i": index } as React.CSSProperties}
          />
        ))}
      </div>
      <div
        ref={dockRef}
        className="fixed start-5 bottom-6 z-40 flex items-end gap-2 [view-transition-name:dock] motion-safe:in-data-opening:animate-opening-arrive [--i:7] max-lg:transition-[translate,opacity] max-lg:duration-450 max-lg:ease-settle max-lg:data-away:not-focus-within:not-has-[[data-open]]:pointer-events-none max-lg:data-away:not-focus-within:not-has-[[data-open]]:translate-y-24 max-lg:data-away:not-focus-within:not-has-[[data-open]]:opacity-0 lg:start-7 lg:flex-col"
      >
        <BrightnessControl />
        <button
          type="button"
          aria-pressed={linesShown}
          onClick={() => setLinesShown(!linesShown)}
          aria-label="Show column lines"
          className={ROUND_BUTTON}
        >
          <span aria-hidden="true" className="h-5.5 w-5.75 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_5.25px)] forced-color-adjust-none" />
        </button>
      </div>
    </>
  );
}
