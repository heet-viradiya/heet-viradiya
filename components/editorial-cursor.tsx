"use client";

import {
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine) and (hover: hover)").matches;
}

function getServerSnapshot() {
  return false;
}

function EditorialCursorInner() {
  const pointerX = useMotionValue(-120);
  const pointerY = useMotionValue(-120);
  const visibility = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    stiffness: 520,
    damping: 36,
    mass: 0.35,
  });
  const smoothY = useSpring(pointerY, {
    stiffness: 520,
    damping: 36,
    mass: 0.35,
  });

  const [cursorTag, setCursorTag] = useState<string | null>(null);
  const lastTagRef = useRef<string | null>(null);

  useEffect(() => {
    const updateTagFromTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const inEditable = Boolean(
        el?.closest("input, textarea, select, [contenteditable='true']")
      );

      if (inEditable) {
        visibility.set(0);
        if (lastTagRef.current !== null) {
          lastTagRef.current = null;
          setCursorTag(null);
        }
        return;
      }

      const tagged = el?.closest<HTMLElement>("[data-cursor]");
      const nextTag = tagged?.dataset.cursor || null;
      if (nextTag !== lastTagRef.current) {
        lastTagRef.current = nextTag;
        setCursorTag(nextTag);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);

      const el = event.target instanceof Element ? event.target : null;
      const hideOnInput = Boolean(
        el?.closest("input, textarea, select, [contenteditable='true']")
      );
      visibility.set(hideOnInput ? 0 : 1);
      updateTagFromTarget(event.target);
    };

    const handlePointerLeave = () => {
      visibility.set(0);
      if (lastTagRef.current !== null) {
        lastTagRef.current = null;
        setCursorTag(null);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [pointerX, pointerY, visibility]);

  return (
    <m.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY, opacity: visibility }}
      className="pointer-events-none fixed top-0 left-0 z-[95] will-change-transform"
    >
      <AnimatePresence mode="wait">
        {cursorTag ? (
          <m.span
            key={cursorTag}
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.84 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex translate-x-3.5 translate-y-3.5 items-center gap-1.5 rounded-full border border-white/20 bg-hero-bg/95 px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-hero-fg shadow-lg backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-hero-accent" />
            {cursorTag}
          </m.span>
        ) : (
          <m.span
            key="dot"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.14 }}
            className="block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/80 shadow-[0_0_10px_rgba(242,139,102,0.35)]"
          />
        )}
      </AnimatePresence>
    </m.div>
  );
}

export function EditorialCursor() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );

  if (!isFinePointer || prefersReduced) {
    return null;
  }

  return <EditorialCursorInner />;
}
