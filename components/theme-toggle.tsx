"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import * as m from "motion/react-m";
import { useEffect, useSyncExternalStore } from "react";
import {
  applySchemePreference,
  getSystemScheme,
  readStoredOverride,
  setThemePreference,
  subscribeSchemeChange,
  toggleOppositeTheme,
  type SchemeOverride,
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
      return "Theme: Light (pinned) — Switch to dark";
    case "dark":
      return "Theme: Dark (pinned) — Switch to light";
    case "system-dark":
      return "Theme: System (Dark) — Switch to light";
    default:
      return "Theme: System (Light) — Switch to dark";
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
  const isPinned = snapshot === "light" || snapshot === "dark";

  return (
    <m.button
      type="button"
      onClick={(event) => {
        toggleOppositeTheme(getButtonOrigin(event.currentTarget));
      }}
      title={getThemeTooltip(snapshot)}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 450, damping: 28 }}
      className={`group relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/18 bg-current/[0.04] text-sm transition-colors hover:border-current/35 hover:bg-current/10 ${className}`}
    >
      <span
        aria-hidden="true"
        className="theme-icon-light transition-transform duration-300 group-hover:-rotate-12"
      >
        <HugeiconsIcon
          icon={Moon02Icon}
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>
      <span
        aria-hidden="true"
        className="theme-icon-dark transition-transform duration-300 group-hover:rotate-45"
      >
        <HugeiconsIcon
          icon={Sun03Icon}
          size={16}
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

      {isPinned && (
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent ring-1 ring-background"
        />
      )}
    </m.button>
  );
}

export function ThemeModeSwitch({ onAfterSelect }: { onAfterSelect?: () => void }) {
  const snapshot = useThemeSnapshot();
  const activeMode: "system" | "light" | "dark" =
    snapshot === "light" || snapshot === "dark" ? snapshot : "system";
  const systemLabel = snapshot === "system-dark" ? "Dark" : "Light";

  const options: {
    id: "system" | "light" | "dark";
    override: SchemeOverride;
    label: string;
    icon: typeof Sun03Icon;
  }[] = [
    { id: "system", override: null, label: `Auto (${systemLabel})`, icon: ComputerIcon },
    { id: "light", override: "light", label: "Light", icon: Sun03Icon },
    { id: "dark", override: "dark", label: "Dark", icon: Moon02Icon },
  ];

  return (
    <div
      role="group"
      aria-label="Color theme preference"
      className="grid grid-cols-3 gap-1.5 rounded-2xl border border-hero-border bg-hero-surface/75 p-1"
    >
      {options.map((opt) => {
        const selected = activeMode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={selected}
            onClick={(event) => {
              setThemePreference(
                opt.override,
                getButtonOrigin(event.currentTarget)
              );
              onAfterSelect?.();
            }}
            className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-[0.7rem] transition-colors ${
              selected
                ? "bg-hero-fg font-semibold text-hero-bg shadow-sm"
                : "text-hero-muted hover:bg-white/5 hover:text-hero-fg"
            }`}
          >
            <HugeiconsIcon
              icon={opt.icon}
              size={13}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="truncate">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
