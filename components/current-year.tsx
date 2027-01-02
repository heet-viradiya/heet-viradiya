"use client";

import { useSyncExternalStore } from "react";

const subscribeNever = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
// Prerendered HTML can't read the clock; the browser corrects this on load.
const getPrerenderedYear = () => 2027;

export function CurrentYear() {
  return useSyncExternalStore(subscribeNever, getCurrentYear, getPrerenderedYear);
}
