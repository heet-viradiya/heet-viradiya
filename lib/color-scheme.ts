export type SchemeOverride = "light" | "dark" | null;
export type ResolvedScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";
const THEME_CHANGE_EVENT = "hv-theme-change";

function getMetaTag(): HTMLMetaElement | null {
  if (typeof document === "undefined") return null;
  return document.querySelector('meta[name="color-scheme"]');
}

export function getSystemScheme(): ResolvedScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function readStoredOverride(): SchemeOverride {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

export function resolveActiveScheme(): ResolvedScheme {
  return readStoredOverride() ?? getSystemScheme();
}

export function applySchemePreference(override: SchemeOverride) {
  const meta = getMetaTag();
  if (meta) {
    meta.content = override ?? "light dark";
  }
}

export function writeStoredOverride(override: SchemeOverride) {
  if (typeof window === "undefined") return;
  try {
    if (override) {
      localStorage.setItem(STORAGE_KEY, override);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage may be blocked; DOM meta update still applies for current session
  }
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT));
}

export function setThemePreference(
  nextOverride: SchemeOverride,
  origin?: { x: number; y: number }
) {
  if (typeof document === "undefined") return;

  const commit = () => {
    writeStoredOverride(nextOverride);
    applySchemePreference(nextOverride);
  };

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (
    prefersReduced ||
    typeof docWithVT.startViewTransition !== "function"
  ) {
    commit();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 24;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const root = document.documentElement;
  root.style.setProperty("--theme-x", `${Math.round(x)}px`);
  root.style.setProperty("--theme-y", `${Math.round(y)}px`);
  root.style.setProperty("--theme-r", `${Math.ceil(maxRadius)}px`);
  root.dataset.themeTransition = "true";

  try {
    const transition = docWithVT.startViewTransition(commit);
    void transition.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  } catch {
    delete root.dataset.themeTransition;
    commit();
  }
}

export function toggleOppositeTheme(origin?: { x: number; y: number }) {
  const system = getSystemScheme();
  const currentRendered = resolveActiveScheme();
  const target: ResolvedScheme = currentRendered === "dark" ? "light" : "dark";
  // Only store an explicit override when differing from OS at the time of toggle
  const nextOverride: SchemeOverride = target === system ? null : target;
  setThemePreference(nextOverride, origin);
}

export function subscribeSchemeChange(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      applySchemePreference(readStoredOverride());
      callback();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  mediaQuery.addEventListener("change", callback);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
    mediaQuery.removeEventListener("change", callback);
  };
}
