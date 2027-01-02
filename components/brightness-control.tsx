"use client";

import { useEffect, useRef, useState } from "react";
import { BRIGHTEST, setBrightness, useBrightness } from "@/lib/brightness";

const STEPS = Array.from({ length: BRIGHTEST + 1 }, (_, step) => step);

function getDotStyle(step: number, brightness: number): string {
  if (step === brightness) {
    // The top step sits inside the sun, so its dot stays smaller.
    const size =
      step === BRIGHTEST
        ? "group-data-open/sun:scale-175"
        : "group-data-open/sun:scale-250";
    return `bg-current group-data-open/sun:delay-0 ${size}`;
  }
  const tone = step % 4 === 0 ? "bg-current" : "bg-current/40";
  const visibility = step === BRIGHTEST ? "invisible" : "";
  return `${tone} ${visibility} group-data-open/sun:scale-100 group-data-open/sun:delay-[calc(var(--i)*20ms)] group-data-open/sun:duration-300`;
}

/** A sun that stretches into a slider when pointed at, tapped or focused. */
export function BrightnessControl() {
  const brightness = useBrightness();
  const [isOpen, setIsOpen] = useState(false);
  const controlRef = useRef<HTMLDivElement>(null);

  // Closes when a press lands elsewhere, or a drag ends outside.
  useEffect(() => {
    if (!isOpen) return;
    const closeIfOutside = (event: PointerEvent) => {
      const box = controlRef.current?.getBoundingClientRect();
      if (!box) return;
      const isInside =
        event.clientX >= box.left &&
        event.clientX <= box.right &&
        event.clientY >= box.top &&
        event.clientY <= box.bottom;
      if (!isInside) setIsOpen(false);
    };
    window.addEventListener("pointerdown", closeIfOutside);
    window.addEventListener("pointerup", closeIfOutside);
    return () => {
      window.removeEventListener("pointerdown", closeIfOutside);
      window.removeEventListener("pointerup", closeIfOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={controlRef}
      data-open={isOpen || undefined}
      className="group/sun relative size-12 cursor-pointer overflow-hidden rounded-3xl bg-soft text-foreground [--track:min(20rem,100svh_-_12rem)] [transition:height_300ms_ease_180ms,background-color_200ms] has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-3 has-focus-visible:outline-foreground data-open:h-[calc(3rem+var(--track))] data-open:bg-soft-mid data-open:[transition:height_300ms,background-color_200ms]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && event.buttons === 0) setIsOpen(false);
      }}
      onClick={() => setIsOpen(true)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setIsOpen(true);
      }}
      onBlur={() => setIsOpen(false)}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="absolute start-2 top-2 size-8 fill-none stroke-current stroke-2 transition-[rotate] duration-500 ease-glide group-data-open/sun:rotate-45">
        <circle cx="16" cy="16" r="5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line key={angle} x1="16" y1="2" x2="16" y2="7" transform={`rotate(${angle} 16 16)`} />
        ))}
      </svg>
      {STEPS.map((step) => (
        <span
          key={step}
          aria-hidden="true"
          className={`absolute bottom-[calc(1.375rem+var(--track)*var(--i)/16)] left-[calc(50%-0.125rem)] size-1 scale-0 rounded-full opacity-0 transition-[opacity,scale] delay-[calc((16-var(--i))*8ms)] duration-180 group-data-open/sun:opacity-100 ${getDotStyle(step, brightness)}`}
          style={{ "--i": step } as React.CSSProperties}
        />
      ))}
      <input
        type="range"
        min={0}
        max={BRIGHTEST}
        value={brightness}
        onChange={(event) => setBrightness(Number(event.target.value))}
        aria-label="Page brightness"
        className="pointer-events-none absolute inset-0 m-0 size-full cursor-pointer touch-none appearance-none bg-transparent outline-none [direction:rtl] [writing-mode:vertical-lr] group-data-open/sun:pointer-events-auto [&::-moz-range-thumb]:size-12 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-12 [&::-webkit-slider-thumb]:appearance-none"
        aria-valuetext={`${Math.round((100 * brightness) / BRIGHTEST)}%`}
      />
    </div>
  );
}
