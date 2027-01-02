import { ViewTransition } from "react";

const NAV_CLASSES = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/** The old page lifts away and the next one rises in its place. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={NAV_CLASSES} exit={NAV_CLASSES} default="none">
      {children}
    </ViewTransition>
  );
}
