"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import * as m from "motion/react-m";
import { useCallback, useEffect } from "react";

type SchemeOverride = "light" | "dark" | null;

function getMetaTag(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredOverride(): SchemeOverride {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applySchemeMeta(override: SchemeOverride) {
  const meta = getMetaTag();
  if (meta) {
    meta.content = override ?? "light dark";
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  useEffect(() => {
    applySchemeMeta(readStoredOverride());

    const handleStorage = (event: StorageEvent) => {
      if (event.key === "color-scheme") {
        const next =
          event.newValue === "light" || event.newValue === "dark"
            ? event.newValue
            : null;
        applySchemeMeta(next);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleToggle = useCallback(() => {
    const system = getSystemScheme();
    const currentOverride = readStoredOverride();
    const currentRendered = currentOverride ?? system;
    const target = currentRendered === "dark" ? "light" : "dark";

    const nextOverride: SchemeOverride = target === system ? null : target;

    try {
      if (nextOverride) {
        localStorage.setItem("color-scheme", nextOverride);
      } else {
        localStorage.removeItem("color-scheme");
      }
    } catch {
      // Storage may be blocked; continue updating active scheme in DOM
    }

    applySchemeMeta(nextOverride);
  }, []);

  return (
    <m.button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle light or dark theme"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
      className={`group relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/18 bg-current/[0.04] text-sm transition-colors hover:border-current/35 hover:bg-current/10 ${className}`}
    >
      <span
        aria-hidden="true"
        className="theme-icon-light transition-transform duration-300 group-hover:-rotate-12"
      >
        <HugeiconsIcon icon={Moon02Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span
        aria-hidden="true"
        className="theme-icon-dark transition-transform duration-300 group-hover:rotate-45"
      >
        <HugeiconsIcon icon={Sun03Icon} size={16} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </m.button>
  );
}
