"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Menu01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { PROFILE, PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { useOverlays } from "./overlay-provider";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

/** True once the page's dark opening has left the area behind the header. */
function useScrolled(pathname: string) {
  return useSyncExternalStore(
    subscribeScroll,
    () => {
      const story = pathname === "/" && document.getElementById("paper-story");
      return story
        ? story.getBoundingClientRect().bottom < 64
        : window.scrollY > 24;
    },
    () => false
  );
}

/** Pages that open with a full-width dark section behind the header. */
function hasDarkOpening(pathname: string) {
  if (pathname === "/") return true;
  const slug = pathname.match(/^\/work\/([^/]+)$/)?.[1];
  return slug ? getProjectBySlug(slug) !== undefined : false;
}

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

const ICON_BUTTON =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10";

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled(pathname);
  const { openSearch, prepareSearch } = useOverlays();
  // Remembering the path closes the menu by itself after navigation.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const onDark = hasDarkOpening(pathname) && !scrolled && !menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-surface={onDark ? "dark" : undefined}
      style={{
        viewTransitionName: "site-header",
        backgroundColor:
          onDark && pathname === "/"
            ? `var(--stage, ${PROJECTS[0].heroColor})`
            : undefined,
      }}
      className={`fixed inset-x-0 top-0 z-50 border-b ${
        onDark
          ? "border-transparent text-hero-fg"
          : `bg-background text-foreground ${scrolled || menuOpen ? "border-border" : "border-transparent"}`
      }`}
    >
      <div className="page-shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="inline-flex min-h-11 items-center gap-2.5"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="h-8 w-8 rounded-lg"
          />
          <span className="font-title text-xl font-medium">
            Heet Viradiya
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-2 hidden md:block">
            <ul className="flex">
              {NAV_LINKS.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      transitionTypes={[href === "/" ? "nav-back" : "nav-forward"]}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center px-3.5 decoration-2 underline-offset-8 hover:underline ${
                        active ? "font-medium underline" : ""
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={PROFILE.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center px-3.5 decoration-2 underline-offset-8 hover:underline"
                >
                  Resume
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={openSearch}
            onPointerEnter={prepareSearch}
            onFocus={prepareSearch}
            aria-label="Search this site"
            title="Search (⌘K)"
            className={ICON_BUTTON}
          >
            <HugeiconsIcon
              icon={Search01Icon}
              size={19}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
          <ThemeToggle className={ICON_BUTTON} />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            className={`${ICON_BUTTON} -mr-2.5 md:hidden`}
          >
            <HugeiconsIcon
              icon={menuOpen ? Cancel01Icon : Menu01Icon}
              size={22}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!menuOpen}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-background md:hidden"
      >
        <ul className="page-shell py-6">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href} className="border-b border-border">
              <Link
                href={href}
                onClick={() => setMenuPath(null)}
                aria-current={isActive(pathname, href) ? "page" : undefined}
                className="font-title flex min-h-16 items-center text-3xl aria-[current=page]:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={PROFILE.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-title flex min-h-16 items-center text-3xl"
            >
              Resume
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
