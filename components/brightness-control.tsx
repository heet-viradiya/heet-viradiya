"use client";

import { useEffect, useRef, useState } from "react";
import { BRIGHTEST, setBrightness, useBrightness } from "@/lib/brightness";

const STEPS = Array.from({ length: BRIGHTEST + 1 }, (_, step) => step);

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
      className="sun-control"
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
      <svg viewBox="0 0 32 32" aria-hidden="true" className="sun-icon">
        <circle cx="16" cy="16" r="5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line key={angle} x1="16" y1="2" x2="16" y2="7" transform={`rotate(${angle} 16 16)`} />
        ))}
      </svg>
      {STEPS.map((step) => (
        <span
          key={step}
          aria-hidden="true"
          data-current={step === brightness || undefined}
          className="sun-dot"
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
        aria-valuetext={`${Math.round((100 * brightness) / BRIGHTEST)}%`}
      />
    </div>
  );
}
