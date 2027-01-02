"use client";

import { useLenis } from "lenis/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp02Icon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import {
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { PROFILE } from "@/data/portfolio";
import { useToast } from "./toast-provider";

const subscribeNever = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
// Prerendered HTML can't read the clock; the browser corrects this on load.
const getPrerenderedYear = () => 2027;

export function SiteFooter() {
  const currentYear = useSyncExternalStore(
    subscribeNever,
    getCurrentYear,
    getPrerenderedYear
  );
  const footerRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const prefersReduced = useReducedMotion();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const waveProgress = useTransform(scrollYProgress, [0.15, 0.9], [0, 1]);
  const orbX = useTransform(scrollYProgress, [0.15, 0.92], ["14%", "86%"]);
  const rippleScale = useTransform(scrollYProgress, [0.45, 1], [0.55, 1.35]);
  const rippleOpacity = useTransform(scrollYProgress, [0.45, 0.8, 1], [0, 0.55, 0.2]);
  const wordmarkY = useTransform(scrollYProgress, [0.2, 1], [22, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0.15, 0.85], [0.5, 1]);

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast("Email copied", PROFILE.email);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      ref={footerRef}
      data-surface="dark"
      className="cv-section relative mx-3 mb-4 mt-20 flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-hero-border bg-hero-bg px-6 pt-12 pb-6 text-hero-fg shadow-[0_24px_64px_-24px_rgba(0,0,0,0.48)] sm:mx-6 sm:mb-8 sm:min-h-[420px] sm:rounded-[2.25rem] sm:px-12 sm:pt-14 sm:pb-8 md:mx-10 md:px-14"
    >
      {/* Minimal scroll-drawn horizon wave + traveling ripple point */}
      <div
        className="pointer-events-none relative mx-auto mb-8 h-8 w-full max-w-[1296px]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 32" className="h-8 w-full overflow-visible">
          <path
            d="M0,16 Q300,2 600,16 T1200,16"
            fill="none"
            stroke="rgba(250, 246, 235, 0.14)"
            strokeWidth="1"
          />
          <m.path
            d="M0,16 Q300,2 600,16 T1200,16"
            fill="none"
            stroke="rgba(242, 139, 102, 0.7)"
            strokeWidth="1.5"
            style={prefersReduced ? undefined : { pathLength: waveProgress }}
          />
        </svg>

        <m.div
          style={
            prefersReduced
              ? { left: "86%" }
              : { left: orbX }
          }
          className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <m.span
            style={
              prefersReduced
                ? { opacity: 0.2 }
                : { scale: rippleScale, opacity: rippleOpacity }
            }
            className="absolute h-9 w-9 rounded-full border border-hero-accent/60"
          />
          {!prefersReduced && (
            <span className="absolute h-4 w-4 animate-ping rounded-full bg-hero-accent opacity-50 [animation-duration:2.4s]" />
          )}
          <span className="h-2.5 w-2.5 rounded-full bg-hero-accent shadow-[0_0_16px_rgba(242,139,102,0.65)]" />
        </m.div>
      </div>

      <m.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-[1296px]"
      >
        <div className="flex flex-col justify-between gap-8 border-b border-hero-border pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <h2 className="font-title text-2xl leading-snug text-hero-fg sm:text-3xl">
              Available for full-stack roles.{" "}
              <Link
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="italic text-hero-accent underline decoration-1 underline-offset-8 transition-colors hover:text-hero-fg"
              >
                Let&apos;s build together.
              </Link>
            </h2>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-hero-muted sm:text-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="COPY"
                className="inline-flex min-h-8 items-center gap-1.5 font-mono text-hero-fg/90 transition-colors hover:text-hero-accent"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <m.span
                      key="copied"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5 text-emerald-400"
                    >
                      <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                      Copied {PROFILE.email}
                    </m.span>
                  ) : (
                    <m.span
                      key="copy"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <HugeiconsIcon
                        icon={Copy01Icon}
                        size={14}
                        strokeWidth={1.75}
                        className="text-hero-accent"
                        aria-hidden="true"
                      />
                      {PROFILE.email}
                    </m.span>
                  )}
                </AnimatePresence>
              </button>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">/</span>
              <span>&copy; {currentYear}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-hero-muted"
            >
              <Link
                href="/work"
                transitionTypes={["nav-forward"]}
                className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                Work
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/about"
                transitionTypes={["nav-forward"]}
                className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                About
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="relative transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                Contact
              </Link>
              <span aria-hidden="true">/</span>
              <a
                href={PROFILE.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-0.5 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                Resume
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-0.5 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                GitHub
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-0.5 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-hero-accent after:transition-transform after:duration-300 hover:text-hero-fg hover:after:scale-x-100"
              >
                LinkedIn
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </nav>

            <m.button
              type="button"
              onClick={handleBackToTop}
              data-cursor="TOP"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              aria-label="Scroll back to top"
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-hero-border bg-hero-surface px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-hero-fg transition-colors hover:border-hero-fg/45"
            >
              <span>Top</span>
              <HugeiconsIcon
                icon={ArrowUp02Icon}
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </m.button>
          </div>
        </div>
      </m.div>

      <m.div
        style={
          prefersReduced
            ? undefined
            : { y: wordmarkY, opacity: wordmarkOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-[1296px] pt-8"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 170"
          className="h-auto w-full select-none fill-hero-fg"
          role="presentation"
        >
          <text
            x="600"
            y="136"
            textAnchor="middle"
            style={{
              fontFamily: "var(--font-title)",
              fontVariationSettings: '"SOFT" 60, "WONK" 1',
              fontSize: "142px",
              fontWeight: 500,
              letterSpacing: "-0.015em",
              wordSpacing: "0.08em",
            }}
          >
            heet viradiya
          </text>
        </svg>
      </m.div>
    </footer>
  );
}
