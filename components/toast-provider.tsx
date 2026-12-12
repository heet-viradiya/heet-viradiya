"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface ToastState {
  id: number;
  title: string;
  detail?: string;
}

interface ToastContextValue {
  showToast: (title: string, detail?: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();
  const [toast, setToast] = useState<ToastState | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const toastRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const lastAnnouncementRef = useRef("");
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const idCounterRef = useRef(0);

  const supportsPopover =
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover");

  const clearDismissTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hideToast = useCallback(
    (restoreFocus = false) => {
      clearDismissTimer();
      const currentEl = toastRef.current;
      const focusWasInside =
        currentEl !== null &&
        document.activeElement instanceof Node &&
        currentEl.contains(document.activeElement);

      setToast(null);
      setAnnouncement("");

      if (
        restoreFocus &&
        focusWasInside &&
        previousFocusRef.current?.isConnected
      ) {
        previousFocusRef.current.focus({ preventScroll: true });
      }
      previousFocusRef.current = null;
    },
    [clearDismissTimer]
  );

  const scheduleDismiss = useCallback(() => {
    clearDismissTimer();
    timerRef.current = window.setTimeout(() => {
      if (!pausedRef.current) {
        hideToast(false);
      }
    }, 3200);
  }, [clearDismissTimer, hideToast]);

  const showToast = useCallback(
    (title: string, detail?: string) => {
      // Do not surface background notifications while an inert modal dialog is open
      if (typeof document !== "undefined" && document.querySelector("dialog[open]")) {
        return;
      }

      const id = ++idCounterRef.current;
      const text = detail ? `${title}: ${detail}` : title;
      const nextAnnouncement =
        text === lastAnnouncementRef.current ? `${text}\u00A0` : text;
      lastAnnouncementRef.current = nextAnnouncement;

      pausedRef.current = false;
      setToast({ id, title, detail });
      setAnnouncement(nextAnnouncement);
      scheduleDismiss();
    },
    [scheduleDismiss]
  );

  useEffect(() => {
    if (!toast || !supportsPopover) return;
    const el = toastRef.current;
    if (!el) return;
    try {
      if (!el.matches(":popover-open")) {
        el.showPopover();
      }
    } catch {
      // fallback container handles display gracefully
    }
  }, [toast, supportsPopover]);

  useEffect(() => clearDismissTimer, [clearDismissTimer]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none"
      >
        <div role="status" aria-live="polite" className="visually-hidden">
          {announcement}
        </div>

        <AnimatePresence>
          {toast && (
            <div
              key={toast.id}
              ref={toastRef}
              popover={supportsPopover ? "manual" : undefined}
              className={
                supportsPopover
                  ? "portfolio-toast-layer pointer-events-auto"
                  : "portfolio-toast-fallback pointer-events-auto"
              }
              onMouseEnter={() => {
                pausedRef.current = true;
                clearDismissTimer();
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
                scheduleDismiss();
              }}
              onFocus={(event) => {
                if (
                  event.relatedTarget instanceof HTMLElement &&
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  previousFocusRef.current = event.relatedTarget;
                }
                pausedRef.current = true;
                clearDismissTimer();
              }}
              onBlur={(event) => {
                if (
                  event.relatedTarget instanceof Node &&
                  event.currentTarget.contains(event.relatedTarget)
                ) {
                  return;
                }
                pausedRef.current = false;
                scheduleDismiss();
              }}
            >
              <m.div
                initial={
                  prefersReduced ? false : { opacity: 0, y: 10, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 rounded-full border border-white/15 bg-hero-bg/95 py-2 pr-2.5 pl-3.5 text-hero-fg shadow-[0_18px_42px_-12px_rgba(10,12,14,0.45)] backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/18 text-emerald-400"
                >
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={13}
                    strokeWidth={2}
                  />
                </span>

                <div className="flex flex-wrap items-baseline gap-x-2 text-xs leading-tight">
                  <span className="font-semibold tracking-[0.01em] text-hero-fg">
                    {toast.title}
                  </span>
                  {toast.detail && (
                    <span className="max-w-[26ch] truncate font-mono text-[0.7rem] text-hero-muted">
                      {toast.detail}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => hideToast(true)}
                  aria-label="Dismiss notification"
                  className="inline-flex min-h-7 min-w-7 shrink-0 items-center justify-center rounded-full text-hero-muted transition-colors hover:bg-white/10 hover:text-hero-fg"
                >
                  <HugeiconsIcon
                    icon={Cancel01Icon}
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </m.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
