import { ViewTransition } from "react";

const NAV_CLASSES = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/** Slides a page in or out depending on the direction of navigation. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={NAV_CLASSES} exit={NAV_CLASSES} default="none">
      {children}
    </ViewTransition>
  );
}
