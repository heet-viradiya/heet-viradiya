"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import {
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useOverlays } from "./overlay-provider";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/work", label: "Work", index: "02" },
  { href: "/about", label: "About", index: "03" },
  { href: "/contact", label: "Contact", index: "04" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { openCommandPalette, openResumePreview } = useOverlays();
  const { scrollY } = useScroll();
  const [scrollState, setScrollState] = useState({
    pastHero: false,
    elevated: false,
    inHeroZone: true,
    path: pathname,
  });
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);

  const isHomeRoute = pathname === "/";
  const isCaseStudyHero = pathname.startsWith("/work/");
  const menuOpen = menuOpenPath === pathname;

  const synced = scrollState.path === pathname;
  const pastHero = synced ? scrollState.pastHero : false;
  const elevated = synced ? scrollState.elevated : false;
  const inHeroZone = synced ? scrollState.inHeroZone : true;

  const atCaseStudyTop = isCaseStudyHero && !pastHero;
  const hiddenOnHero = isHomeRoute && inHeroZone && !menuOpen;

  useEffect(() => {
    const syncInitialScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const nextPastHero = y >= 72;
      const nextInHeroZone = isHomeRoute ? y < vh * 0.72 : false;
      const nextElevated = isHomeRoute ? y >= vh * 0.72 : y >= 36;

      setScrollState((prev) => {
        if (
          prev.path === pathname &&
          prev.pastHero === nextPastHero &&
          prev.elevated === nextElevated &&
          prev.inHeroZone === nextInHeroZone
        ) {
          return prev;
        }
        return {
          pastHero: nextPastHero,
          elevated: nextElevated,
          inHeroZone: nextInHeroZone,
          path: pathname,
        };
      });
    };

    const rafId = window.requestAnimationFrame(syncInitialScroll);
    return () => window.cancelAnimationFrame(rafId);
  }, [isHomeRoute, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const nextPastHero = latest >= 72;
    const nextInHeroZone = isHomeRoute ? latest < vh * 0.72 : false;
    const nextElevated = isHomeRoute ? latest >= vh * 0.72 : latest >= 36;

    setScrollState((prev) => {
      if (
        prev.path === pathname &&
        prev.pastHero === nextPastHero &&
        prev.elevated === nextElevated &&
        prev.inHeroZone === nextInHeroZone
      ) {
        return prev;
      }
      return {
        pastHero: nextPastHero,
        elevated: nextElevated,
        inHeroZone: nextInHeroZone,
        path: pathname,
      };
    });
  });

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      data-surface={atCaseStudyTop && !menuOpen ? "dark" : undefined}
      style={{ viewTransitionName: "site-header" }}
      inert={hiddenOnHero ? true : undefined}
      aria-hidden={hiddenOnHero || undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hiddenOnHero ? "pointer-events-none" : "pointer-events-none"
      } ${elevated && !menuOpen ? "px-3 sm:px-6" : "px-0"}`}
    >
      <m.div
        initial={
          isHomeRoute && !prefersReduced
            ? { opacity: 0, y: "-115%" }
            : false
        }
        animate={
          hiddenOnHero
            ? { opacity: 0, y: prefersReduced ? 0 : "-115%" }
            : {
                opacity: 1,
                y: elevated && !menuOpen && !prefersReduced ? 10 : 0,
              }
        }
        transition={
          prefersReduced
            ? { duration: 0.15 }
            : {
                opacity: {
                  duration: hiddenOnHero ? 0.28 : 0.24,
                  delay: hiddenOnHero ? 0.4 : 0,
                },
                y: {
                  duration: 0.38,
                  delay: hiddenOnHero ? 0.4 : 0,
                  ease: [0.22, 1, 0.36, 1],
                },
              }
        }
        className={`mx-auto transition-[max-width,border-radius,background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hiddenOnHero ? "pointer-events-none" : "pointer-events-auto"
        } ${
          atCaseStudyTop && !menuOpen
            ? "max-w-[1440px] border-b border-transparent bg-transparent px-5 py-3 text-hero-fg sm:px-10 md:px-[4.5rem]"
            : elevated && !menuOpen
              ? "max-w-[1160px] rounded-full border border-border/90 bg-background/84 px-4 py-2 text-foreground shadow-[0_14px_38px_-14px_rgba(20,24,27,0.22)] backdrop-blur-xl sm:px-6"
              : "max-w-full border-b border-border/80 bg-background/88 px-5 py-3 text-foreground backdrop-blur-md sm:px-10 md:px-[4.5rem]"
        }`}
      >
        <div
          className={`mx-auto grid grid-cols-2 items-center md:grid-cols-12 ${
            elevated && !menuOpen ? "max-w-full" : "max-w-[1296px]"
          }`}
        >
          {/* Left: Custom logo mark + brand signature + availability indicator */}
          <div className="flex items-center md:col-span-3">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="group inline-flex min-h-10 items-center gap-2.5 py-1 transition-transform duration-200 active:scale-[0.97]"
            >
              <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <Image
                  src="/logo.svg"
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  className="h-full w-full rounded-lg object-cover"
                />
                <span
                  className="absolute -right-0.5 -bottom-0.5 flex h-2.5 w-2.5 items-center justify-center"
                  aria-hidden="true"
                >
                  {!prefersReduced && (
                    <m.span
                      animate={{ scale: [1, 2.1], opacity: [0.6, 0] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-full bg-emerald-400"
                    />
                  )}
                  <m.span
                    animate={
                      prefersReduced
                        ? undefined
                        : { scale: [1, 1.15, 1], opacity: [0.95, 1, 0.95] }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="relative inline-block h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-background"
                  />
                </span>
              </span>
              <span className="font-title text-2xl font-medium tracking-[-0.02em]">
                Heet
                <span className="inline-block italic text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:scale-125">
                  .
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Dual gliding pill navigation + kinetic label roll (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden justify-center md:col-span-6 md:flex"
          >
            <div
              onMouseLeave={() => setHoveredHref(null)}
              className={`inline-flex items-center gap-1 rounded-full border p-1 transition-colors ${
                atCaseStudyTop
                  ? "border-white/15 bg-white/[0.06]"
                  : "border-border bg-surface/80"
              }`}
            >
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.href);
                const hovered = hoveredHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    transitionTypes={
                      item.href === "/" ? ["nav-back"] : ["nav-forward"]
                    }
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                    className={`group relative z-10 inline-flex min-h-9 items-center rounded-full px-4 py-1.5 text-[0.875rem] tracking-[0.005em] transition-colors duration-200 ${
                      active
                        ? atCaseStudyTop
                          ? "font-medium text-hero-bg"
                          : "font-medium text-background"
                        : atCaseStudyTop
                          ? "text-hero-fg/82 hover:text-hero-fg"
                          : "text-foreground/75 hover:text-foreground"
                    }`}
                  >
                    {hovered && !prefersReduced && (
                      <m.span
                        layoutId="nav-hover-pill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          opacity: { duration: 0.16 },
                          layout: {
                            type: "spring",
                            stiffness: 460,
                            damping: 34,
                            mass: 0.7,
                          },
                        }}
                        className={`absolute inset-0 -z-20 rounded-full ${
                          atCaseStudyTop
                            ? "bg-white/14"
                            : "bg-foreground/[0.08]"
                        }`}
                      />
                    )}
                    {active && (
                      <m.span
                        layoutId="nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                          mass: 0.8,
                        }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          atCaseStudyTop ? "bg-hero-fg" : "bg-foreground"
                        }`}
                      />
                    )}

                    <span className="relative inline-flex h-[1.25em] overflow-hidden leading-[1.25]">
                      <span
                        className={`inline-flex items-center ${
                          prefersReduced
                            ? ""
                            : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                        }`}
                      >
                        {item.label}
                      </span>
                      {!prefersReduced && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-full inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                        >
                          {item.label}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: Command Palette + Theme switch + Resume CTA + Mobile menu trigger */}
          <div className="flex items-center justify-end gap-2 md:col-span-3">
            <m.button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette (Command+K)"
              whileHover={prefersReduced ? undefined : { y: -1, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.93 }}
              transition={{ type: "spring", stiffness: 450, damping: 28 }}
              className={`group inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors ${
                atCaseStudyTop
                  ? "border-white/20 bg-white/[0.05] text-hero-fg hover:bg-white/12"
                  : "border-current/18 bg-current/[0.04] text-foreground hover:bg-current/10"
              }`}
            >
              <span className="inline-flex transition-transform duration-300 group-hover:-rotate-12">
                <HugeiconsIcon
                  icon={Search01Icon}
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <kbd className="hidden font-mono text-[0.7rem] tracking-wider opacity-75 lg:inline">
                ⌘K
              </kbd>
            </m.button>

            <ThemeToggle />

            <m.button
              type="button"
              onClick={openResumePreview}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={`group hidden min-h-10 items-center gap-2 rounded-full border py-1.5 pr-2 pl-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors sm:inline-flex ${
                atCaseStudyTop
                  ? "border-white/25 bg-white/[0.06] text-hero-fg hover:bg-white/12"
                  : "border-border-control bg-surface-elevated/80 text-foreground hover:bg-surface"
              }`}
            >
              <span>Resume</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full ${
                  atCaseStudyTop
                    ? "bg-hero-fg text-hero-bg"
                    : "bg-foreground text-background"
                }`}
              >
                <span
                  className={`inline-flex ${
                    prefersReduced
                      ? ""
                      : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                  }`}
                >
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                {!prefersReduced && (
                  <span className="absolute inline-flex -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                )}
              </span>
            </m.button>

            <m.button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              onClick={() =>
                setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
              }
              className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-current/20 bg-current/[0.04] px-3.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-current/10 md:hidden"
            >
              <span className="inline-flex min-w-[3.1ch] justify-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={menuOpen ? "close" : "menu"}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.14 }}
                  >
                    {menuOpen ? "Close" : "Menu"}
                  </m.span>
                </AnimatePresence>
              </span>
              <span
                className="relative flex h-3.5 w-4 flex-col justify-center gap-1"
                aria-hidden="true"
              >
                <m.span
                  animate={menuOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="block h-[1.5px] w-full origin-center bg-current"
                />
                <m.span
                  animate={
                    menuOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }
                  }
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="block h-[1.5px] w-full origin-center bg-current"
                />
              </span>
            </m.button>
          </div>
        </div>
      </m.div>

      {/* Mobile Drawer & Backdrop Scrim */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpenPath(null)}
              aria-hidden="true"
              className="pointer-events-auto fixed inset-0 -z-10 bg-black/45 backdrop-blur-[2px] md:hidden"
            />
            <m.div
              key="mobile-drawer"
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              data-surface="dark"
              className="pointer-events-auto border-t border-hero-border bg-hero-bg px-5 py-6 text-hero-fg shadow-2xl md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item, idx) => {
                  const active = isRouteActive(item.href);
                  return (
                    <m.div
                      key={item.href}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpenPath(null)}
                        className={`flex min-h-12 items-baseline justify-between rounded-xl px-3 py-2 transition-colors hover:bg-white/5 ${
                          active ? "text-hero-accent" : "text-hero-fg"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-hero-muted">
                            {item.index}
                          </span>
                          <span
                            className={`font-title text-3xl ${
                              active ? "italic" : ""
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        {active && (
                          <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em]">
                            Active
                          </span>
                        )}
                      </Link>
                    </m.div>
                  );
                })}

                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-2 border-t border-hero-border pt-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpenPath(null);
                      openResumePreview();
                    }}
                    className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 text-left text-hero-fg transition-colors hover:bg-white/5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-hero-muted">
                        05
                      </span>
                      <span className="font-title text-3xl">
                        Resume Preview
                      </span>
                    </span>
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={20}
                      strokeWidth={1.75}
                      className="text-hero-accent"
                      aria-hidden="true"
                    />
                  </button>
                </m.div>
              </nav>

              <div className="mt-5 flex items-center justify-between border-t border-hero-border pt-4 font-mono text-xs text-hero-muted">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.email}</span>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

