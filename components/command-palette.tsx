"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Copy01Icon,
  File01Icon,
  Moon02Icon,
  Search01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { attachDialogEnhancements, closeDialogSmoothly } from "@/lib/dialog-utils";

type CommandAction =
  | { kind: "route"; href: string }
  | { kind: "resume" }
  | { kind: "copy-email" }
  | { kind: "toggle-theme" }
  | { kind: "external"; href: string };

interface CommandItem {
  id: string;
  group: "Pages" | "Case Studies" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  action: CommandAction;
}

function toggleColorScheme() {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  const systemDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem("color-scheme");
  } catch {
    stored = null;
  }
  const currentRendered =
    stored === "light" || stored === "dark"
      ? stored
      : systemDark
        ? "dark"
        : "light";
  const target = currentRendered === "dark" ? "light" : "dark";
  const systemVal = systemDark ? "dark" : "light";
  const nextOverride = target === systemVal ? null : target;
  try {
    if (nextOverride) localStorage.setItem("color-scheme", nextOverride);
    else localStorage.removeItem("color-scheme");
  } catch {
    // ignore storage errors
  }
  if (meta) {
    meta.content = nextOverride ?? "light dark";
  }
}

export function CommandPalette({
  dialogRef,
  onOpenResume,
  onDialogClose,
  onReady,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onOpenResume: () => void;
  onDialogClose: () => void;
  onReady?: () => void;
}) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const titleId = useId();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navSourceRef = useRef<"keyboard" | "pointer">("keyboard");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    return attachDialogEnhancements(dialog, () => {
      navSourceRef.current = "keyboard";
      setQuery("");
      setActiveIndex(0);
      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
      onDialogClose();
    });
  }, [dialogRef, onDialogClose]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Pages",
        title: "Home",
        subtitle: "Hero, manifesto & selected projects",
        keywords: "home index overview",
        action: { kind: "route", href: "/" },
      },
      {
        id: "nav-work",
        group: "Pages",
        title: "Work Index",
        subtitle: "Filter & browse engineering projects",
        keywords: "work projects portfolio grid",
        action: { kind: "route", href: "/work" },
      },
      {
        id: "nav-about",
        group: "Pages",
        title: "About & Credentials",
        subtitle: "Internship, education & full tech stack",
        keywords: "about bio skills education experience",
        action: { kind: "route", href: "/about" },
      },
      {
        id: "nav-contact",
        group: "Pages",
        title: "Contact",
        subtitle: "Send a message directly or copy details",
        keywords: "contact email hire reach out",
        action: { kind: "route", href: "/contact" },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.slug}`,
        group: "Case Studies" as const,
        title: project.title,
        subtitle: `${project.subtitle} · ${project.stack.join(" · ")}`,
        keywords: `${project.title} ${project.subtitle} ${project.stack.join(" ")}`,
        action: { kind: "route" as const, href: `/work/${project.slug}` },
      })),
      {
        id: "action-resume-preview",
        group: "Actions",
        title: "Preview Resume",
        subtitle: "Open formatted resume modal with PDF download",
        keywords: "resume cv pdf preview",
        action: { kind: "resume" },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        title: copiedEmail ? "Email Copied!" : `Copy ${PROFILE.email}`,
        subtitle: "Copy direct contact address to clipboard",
        keywords: "copy email mail clipboard",
        action: { kind: "copy-email" },
      },
      {
        id: "action-theme",
        group: "Actions",
        title: "Toggle Light / Dark Theme",
        subtitle: "Switch color scheme preference",
        keywords: "theme dark light mode appearance",
        action: { kind: "toggle-theme" },
      },
      {
        id: "action-github",
        group: "Actions",
        title: "Open GitHub Profile",
        subtitle: "github.com/Heet115",
        keywords: "github git code repositories source",
        action: { kind: "external", href: PROFILE.github },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/heet-viradiya",
        keywords: "linkedin social profile",
        action: { kind: "external", href: PROFILE.linkedin },
      },
    ],
    [copiedEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (navSourceRef.current !== "keyboard") return;
    const list = listRef.current;
    if (!list || list.clientHeight === 0) return;

    if (safeIndex === 0) {
      list.scrollTop = 0;
      return;
    }

    const activeOption = list.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!activeOption) return;

    const listRect = list.getBoundingClientRect();
    const itemRect = activeOption.getBoundingClientRect();
    const padding = 8;

    if (itemRect.top < listRect.top + padding) {
      list.scrollTop -= listRect.top + padding - itemRect.top;
    } else if (itemRect.bottom > listRect.bottom - padding) {
      list.scrollTop += itemRect.bottom - (listRect.bottom - padding);
    }
  }, [safeIndex, filtered.length]);

  const executeItem = (
    item: CommandItem,
    dialog: HTMLDialogElement | null
  ) => {
    const { action } = item;
    switch (action.kind) {
      case "route":
        void closeDialogSmoothly(dialog);
        router.push(action.href);
        break;
      case "resume":
        void closeDialogSmoothly(dialog).then(() => {
          onOpenResume();
        });
        break;
      case "copy-email":
        void navigator.clipboard?.writeText(PROFILE.email);
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
        break;
      case "toggle-theme":
        toggleColorScheme();
        void closeDialogSmoothly(dialog);
        break;
      case "external":
        window.open(action.href, "_blank", "noopener,noreferrer");
        void closeDialogSmoothly(dialog);
        break;
    }
  };

  const handleContainerKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowDown" && filtered.length > 0) {
      event.preventDefault();
      navSourceRef.current = "keyboard";
      setActiveIndex((safeIndex + 1) % filtered.length);
    } else if (event.key === "ArrowUp" && filtered.length > 0) {
      event.preventDefault();
      navSourceRef.current = "keyboard";
      setActiveIndex((safeIndex - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home" && filtered.length > 0) {
      event.preventDefault();
      navSourceRef.current = "keyboard";
      setActiveIndex(0);
    } else if (event.key === "End" && filtered.length > 0) {
      event.preventDefault();
      navSourceRef.current = "keyboard";
      setActiveIndex(filtered.length - 1);
    } else if (
      event.key === "Enter" &&
      document.activeElement === inputRef.current &&
      filtered[safeIndex]
    ) {
      event.preventDefault();
      executeItem(filtered[safeIndex], event.currentTarget.closest("dialog"));
    }
  };

  const renderIcon = (item: CommandItem) => {
    if (item.action.kind === "resume") return File01Icon;
    if (item.action.kind === "copy-email")
      return copiedEmail ? Tick02Icon : Copy01Icon;
    if (item.action.kind === "toggle-theme") return Moon02Icon;
    if (item.action.kind === "external") return ArrowUpRight01Icon;
    return ArrowRight02Icon;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="portfolio-dialog w-[min(92vw,38rem)] max-w-2xl"
    >
      <div
        onKeyDown={handleContainerKeyDown}
        className="overflow-hidden rounded-[1.5rem] border border-border bg-surface-elevated text-foreground shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 sm:px-5">
          <HugeiconsIcon
            icon={Search01Icon}
            size={18}
            strokeWidth={1.75}
            className="shrink-0 text-muted"
            aria-hidden="true"
          />
          <h1 id={titleId} className="visually-hidden">
            Command Palette
          </h1>
          <input
            ref={inputRef}
            autoFocus
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={
              filtered[safeIndex]
                ? `${listboxId}-${filtered[safeIndex].id}`
                : undefined
            }
            aria-label="Search pages, projects, and quick actions"
            placeholder="Jump to project, page, or action..."
            value={query}
            onChange={(event) => {
              navSourceRef.current = "keyboard";
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            className="w-full appearance-none bg-transparent text-base text-foreground placeholder:text-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={(e) =>
              void closeDialogSmoothly(e.currentTarget.closest("dialog"))
            }
            aria-label="Close command palette"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <HugeiconsIcon
              icon={Cancel01Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>

        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          data-lenis-prevent
          className="max-h-[min(62vh,26rem)] overflow-y-auto overscroll-contain p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted">
              No matching pages, projects, or actions found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === safeIndex;
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              const showHeading = item.group !== prevGroup;

              return (
                <li
                  key={item.id}
                  id={`${listboxId}-${item.id}`}
                  role="option"
                  aria-selected={selected}
                >
                  {showHeading && (
                    <div className="px-3 pt-2.5 pb-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => {
                      navSourceRef.current = "pointer";
                      setActiveIndex(idx);
                    }}
                    onClick={(e) =>
                      executeItem(item, e.currentTarget.closest("dialog"))
                    }
                    className={`relative z-10 flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                      selected
                        ? "text-foreground"
                        : "text-foreground/85 hover:bg-surface/45"
                    }`}
                  >
                    {selected && (
                      <m.span
                        layoutId={
                          prefersReduced
                            ? undefined
                            : `${listboxId}-highlight`
                        }
                        transition={{
                          type: "spring",
                          stiffness: 460,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-xl bg-surface"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {item.subtitle}
                      </p>
                    </div>
                    <HugeiconsIcon
                      icon={renderIcon(item)}
                      size={16}
                      strokeWidth={1.75}
                      className={`shrink-0 transition-transform ${
                        selected ? "translate-x-0.5 text-accent" : "text-muted"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border bg-surface/60 px-4 py-2.5 font-mono text-[0.7rem] text-muted">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </dialog>
  );
}
