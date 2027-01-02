"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { closeDialogSmoothly } from "@/lib/dialog-utils";

const loadCommandPalette = () =>
  import("./command-palette").then((mod) => mod.CommandPalette);

const CommandPalette = dynamic(
  loadCommandPalette,
  { ssr: false }
);

const OverlayContext = createContext<{
  openSearch: () => void;
  /** Downloads the search early so it opens at once. */
  prepareSearch: () => void;
}>({
  openSearch: () => {},
  prepareSearch: () => {},
});

const prepareSearch = () => void loadCommandPalette();

export function useOverlays() {
  return useContext(OverlayContext);
}

/** Owns the site search, which is only downloaded once someone is about to open it. */
export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  const showDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const openSearch = useCallback(() => {
    if (dialogRef.current) showDialog();
    else setMounted(true);
  }, [showDialog]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") {
        return;
      }
      event.preventDefault();
      if (dialogRef.current?.open) void closeDialogSmoothly(dialogRef.current);
      else openSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  return (
    <OverlayContext.Provider value={{ openSearch, prepareSearch }}>
      {children}
      {mounted && <CommandPalette dialogRef={dialogRef} onReady={showDialog} />}
    </OverlayContext.Provider>
  );
}
