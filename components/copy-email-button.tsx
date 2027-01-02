"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon } from "@hugeicons/core-free-icons";
import { PROFILE } from "@/data/portfolio";
import { buttonClasses } from "./button-link";
import { useToast } from "./toast-provider";

export function CopyEmailButton({ onDark = false }: { onDark?: boolean }) {
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast("Email address copied", PROFILE.email);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copyEmail}
      className={buttonClasses(onDark ? "outline-on-dark" : "outline")}
    >
      <HugeiconsIcon
        icon={Copy01Icon}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      Copy email address
    </button>
  );
}
