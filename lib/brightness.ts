"use client";

import { useSyncExternalStore } from "react";
import { STYLE_KEY } from "./brightness-key";

/** From night (0, black) through dawn to daylight (16, white). */
export const BRIGHTEST = 16;

const STEP_KEY = "brightness";
const LIGHT_DEVICE = "(prefers-color-scheme: light)";

const listeners = new Set<() => void>();
let current: number | undefined;

/** OKLCH to linear sRGB, where hue is in degrees. */
function toLinear(lightness: number, chroma: number, hue: number) {
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((value) => Math.min(1, Math.max(0, value)));
}

const toLuminance = ([r, g, b]: number[]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const toCss = (linear: number[]) =>
  `rgb(${linear
    .map((value) =>
      Math.round(
        255 *
          (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)
      )
    )
    .join(" ")})`;

/** Text stays readable at every step: lines and quieter text keep a set contrast. */
function getStyle(step: number): string {
  const time = step / BRIGHTEST;
  const chroma = 0.05 * Math.sin(Math.PI * time);
  // Night blue warms through mauve to the yellow of early sun.
  const hue = 265 + 175 * time;

  const page = toLinear(time, chroma, hue);
  const light = toLuminance(page);
  const isDark = light < 0.179;

  const withContrast = (ratio: number) => {
    const target = isDark
      ? (light + 0.05) * ratio - 0.05
      : (light + 0.05) / ratio - 0.05;
    if (target >= 1) return [1, 1, 1];
    if (target <= 0) return [0, 0, 0];
    let low = 0;
    let high = 1;
    for (let round = 0; round < 18; round += 1) {
      const middle = (low + high) / 2;
      if (toLuminance(toLinear(middle, chroma, hue)) < target) low = middle;
      else high = middle;
    }
    return toLinear(high, chroma, hue);
  };

  const muted = withContrast(5.6);
  // In the middle quiet text needs full strength, so a line marks the choice.
  const needsMark = muted.every((value) => value === muted[0] && value % 1 === 0);

  return [
    `color-scheme:${isDark ? "dark" : "light"}`,
    `--background:${toCss(page)}`,
    `--foreground:${isDark ? "rgb(255 255 255)" : "rgb(0 0 0)"}`,
    `--muted:${toCss(muted)}`,
    `--control:${toCss(withContrast(3.3))}`,
    `--mark:${needsMark ? "underline" : "none"}`,
  ].join(";");
}

function getStep(): number {
  if (current === undefined) {
    current = window.matchMedia(LIGHT_DEVICE).matches ? BRIGHTEST : 0;
    try {
      const stored = localStorage.getItem(STEP_KEY);
      const step = Math.round(Number(stored));
      if (stored !== null && step >= 0 && step <= BRIGHTEST) current = step;
    } catch {
      // Storage can be blocked; the page then follows the device.
    }
  }
  return current;
}

export function setBrightness(step: number) {
  current = step;
  const style = getStyle(step);
  document.documentElement.style.cssText = style;
  try {
    localStorage.setItem(STEP_KEY, String(step));
    localStorage.setItem(STYLE_KEY, style);
  } catch {
    // The choice still applies until the page is closed.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  const device = window.matchMedia(LIGHT_DEVICE);
  const onDeviceChange = () => {
    current = undefined;
    listener();
  };
  listeners.add(listener);
  device.addEventListener("change", onDeviceChange);
  return () => {
    listeners.delete(listener);
    device.removeEventListener("change", onDeviceChange);
  };
}

export function useBrightness(): number {
  return useSyncExternalStore(subscribe, getStep, () => 0);
}
