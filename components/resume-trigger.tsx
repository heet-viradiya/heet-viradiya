"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { File01Icon } from "@hugeicons/core-free-icons";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useOverlays } from "./overlay-provider";

export function ResumePreviewButton({
  className = "",
}: {
  className?: string;
}) {
  const { openResumePreview } = useOverlays();
  const prefersReduced = useReducedMotion();

  return (
    <m.button
      type="button"
      onClick={openResumePreview}
      whileHover={prefersReduced ? undefined : { y: -1.5 }}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-shadow hover:shadow-lg ${className}`}
    >
      <HugeiconsIcon
        icon={File01Icon}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      Preview Resume
    </m.button>
  );
}
