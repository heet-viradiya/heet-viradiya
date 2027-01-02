"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { useEffect, useSyncExternalStore } from "react";
import {
  applySchemePreference,
  getSystemScheme,
  readStoredOverride,
  subscribeSchemeChange,
  toggleOppositeTheme,
} from "@/lib/color-scheme";

type ThemeSnapshot = "light" | "dark" | "system-light" | "system-dark";

function getThemeSnapshot(): ThemeSnapshot {
  const stored = readStoredOverride();
  if (stored === "light" || stored === "dark") return stored;
  return getSystemScheme() === "dark" ? "system-dark" : "system-light";
}

function getServerThemeSnapshot(): ThemeSnapshot {
  return "system-light";
}

function getThemeTooltip(snapshot: ThemeSnapshot): string {
  switch (snapshot) {
    case "light":
      return "Light theme. Switch to dark";
    case "dark":
      return "Dark theme. Switch to light";
    case "system-dark":
      return "Dark theme, from your device. Switch to light";
    default:
      return "Light theme, from your device. Switch to dark";
  }
}

function useThemeSnapshot() {
  useEffect(() => {
    applySchemePreference(readStoredOverride());
  }, []);

  return useSyncExternalStore(
    subscribeSchemeChange,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
}

function getButtonOrigin(button: HTMLElement): { x: number; y: number } {
  const rect = button.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const snapshot = useThemeSnapshot();

  return (
    <button
      type="button"
      onClick={(event) => {
        toggleOppositeTheme(getButtonOrigin(event.currentTarget));
      }}
      title={getThemeTooltip(snapshot)}
      className={`relative ${className}`}
    >
      <span
        aria-hidden="true"
        className="theme-icon-light"
      >
        <HugeiconsIcon
          icon={Moon02Icon}
          size={19}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>
      <span
        aria-hidden="true"
        className="theme-icon-dark"
      >
        <HugeiconsIcon
          icon={Sun03Icon}
          size={19}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>

      <span className="theme-label-light visually-hidden">
        Switch to dark theme
      </span>
      <span className="theme-label-dark visually-hidden">
        Switch to light theme
      </span>

    </button>
  );
}
