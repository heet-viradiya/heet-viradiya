"use client";

import { usePathname } from "next/navigation";

/** Hides the footer's contact prompt on the page it would point to. */
export function FooterInvite({ children }: { children: React.ReactNode }) {
  return usePathname() === "/contact" ? null : children;
}
