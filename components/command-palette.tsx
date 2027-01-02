"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  ComputerIcon,
  Copy01Icon,
  File01Icon,
  Moon02Icon,
  Search01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { setThemePreference, toggleOppositeTheme } from "@/lib/color-scheme";
import { attachDialogEnhancements, closeDialogSmoothly } from "@/lib/dialog-utils";

type CommandAction =
  | { kind: "route"; href: string }
  | { kind: "copy-email" }
  | { kind: "toggle-theme" }
  | { kind: "system-theme" }
  | { kind: "external"; href: string };

interface CommandItem {
  id: string;
  group: "Pages" | "Projects" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  action: CommandAction;
}

export function CommandPalette({
  dialogRef,
  onReady,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onReady: () => void;
}) {
  const router = useRouter();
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
    });
  }, [dialogRef]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Pages",
        title: "Home",
        subtitle: "Introduction and selected work",
        keywords: "home index overview",
        action: { kind: "route", href: "/" },
      },
      {
        id: "nav-work",
        group: "Pages",
        title: "Work",
        subtitle: "All six projects",
        keywords: "work projects portfolio grid",
        action: { kind: "route", href: "/work" },
      },
      {
        id: "nav-about",
        group: "Pages",
        title: "About",
        subtitle: "Experience, education and tools",
        keywords: "about bio skills education experience",
        action: { kind: "route", href: "/about" },
      },
      {
        id: "nav-contact",
        group: "Pages",
        title: "Contact",
        subtitle: "Send a message or find my details",
        keywords: "contact email hire reach out",
        action: { kind: "route", href: "/contact" },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.slug}`,
        group: "Projects" as const,
        title: project.title,
        subtitle: project.subtitle,
        keywords: `${project.title} ${project.subtitle} ${project.stack.join(" ")}`,
        action: { kind: "route" as const, href: `/work/${project.slug}` },
      })),
      {
        id: "action-resume",
        group: "Actions",
        title: "Open resume",
        subtitle: "PDF, one page",
        keywords: "resume cv pdf download",
        action: { kind: "external", href: PROFILE.resumeHref },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        title: copiedEmail ? "Email address copied" : "Copy email address",
        subtitle: PROFILE.email,
        keywords: "copy email mail clipboard",
        action: { kind: "copy-email" },
      },
      {
        id: "action-theme",
        group: "Actions",
        title: "Switch light or dark theme",
        subtitle: "Changes this site only",
        keywords: "theme dark light mode appearance",
        action: { kind: "toggle-theme" },
      },
      {
        id: "action-theme-system",
        group: "Actions",
        title: "Match my device theme",
        subtitle: "Follows light or dark on your device",
        keywords: "theme system auto default os dark light",
        action: { kind: "system-theme" },
      },
      {
        id: "action-github",
        group: "Actions",
        title: "Open GitHub profile",
        subtitle: "github.com/heet-viradiya",
        keywords: "github git code repositories source",
        action: { kind: "external", href: PROFILE.github },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        title: "Open LinkedIn profile",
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
      case "copy-email":
        void navigator.clipboard?.writeText(PROFILE.email);
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
        break;
      case "toggle-theme":
        void closeDialogSmoothly(dialog).then(() => {
          toggleOppositeTheme();
        });
        break;
      case "system-theme":
        void closeDialogSmoothly(dialog).then(() => {
          setThemePreference(null);
        });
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
    if (item.id === "action-resume") return File01Icon;
    if (item.action.kind === "copy-email")
      return copiedEmail ? Tick02Icon : Copy01Icon;
    if (item.action.kind === "toggle-theme") return Moon02Icon;
    if (item.action.kind === "system-theme") return ComputerIcon;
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
        className="overflow-hidden rounded-[1.5rem] border border-border bg-surface-elevated text-foreground"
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
            Search this site
          </h1>
          <input
            ref={inputRef}
            autoFocus
            type="text"
            enterKeyHint="go"
            autoComplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={
              filtered[safeIndex]
                ? `${listboxId}-${filtered[safeIndex].id}`
                : undefined
            }
            aria-label="Search pages, projects and actions"
            placeholder="Search pages and projects"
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
            aria-label="Close search"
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
          className="max-h-[min(62vh,26rem)] overflow-y-auto overscroll-contain p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted">
              Nothing matches. Try a project name or a tool such as Firebase.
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
                    <div className="px-3 pt-2.5 pb-1 text-sm text-muted">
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
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-surface text-foreground"
                        : "text-foreground/85"
                    }`}
                  >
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

        <div className="flex items-center justify-between border-t border-border bg-surface/60 px-4 py-2.5 text-sm text-muted max-sm:hidden">
          <span>↑↓ to move, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </dialog>
  );
}
