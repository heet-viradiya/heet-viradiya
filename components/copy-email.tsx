"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { pill } from "@/lib/styles";

const LABELS = { idle: "Copy", copied: "Copied", failed: "Could not copy" };

export function CopyEmail() {
  const [state, setState] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className={pill("quiet", "small")}>
      <span key={state} aria-live="polite" className="motion-safe:animate-appear">
        {LABELS[state]}
      </span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
