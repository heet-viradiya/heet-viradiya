import { ViewTransition } from "react";

const NAV_CLASSES = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/** Fades between pages when a project is opened or closed. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={NAV_CLASSES} exit={NAV_CLASSES} default="none">
      {children}
    </ViewTransition>
  );
}
