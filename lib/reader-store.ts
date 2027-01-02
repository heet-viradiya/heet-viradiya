"use client";

import { useSyncExternalStore } from "react";
import { INTROS, type ReaderId } from "@/data/intros";

const listeners = new Set<() => void>();
let reader: ReaderId | undefined;

/** Links such as /?for=recruiters open with that introduction. */
function getReader(): ReaderId {
  if (!reader) {
    const wanted = new URLSearchParams(window.location.search).get("for");
    reader = INTROS.find(({ id }) => id === wanted)?.id ?? "anyone";
  }
  return reader;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function useReader(): ReaderId {
  return useSyncExternalStore(subscribe, getReader, () => "anyone");
}

export function chooseReader(next: ReaderId) {
  const url = new URL(window.location.href);
  if (next === "anyone") url.searchParams.delete("for");
  else url.searchParams.set("for", next);
  window.history.replaceState(null, "", url);
  reader = next;
  for (const listener of listeners) listener();
}
