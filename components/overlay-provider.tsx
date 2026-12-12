"use client";

import { useLenis } from "lenis/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { CommandPalette } from "./command-palette";
import { ResumeDialog } from "./resume-dialog";

interface OverlayContextValue {
  openCommandPalette: () => void;
  openResumePreview: () => void;
}

const OverlayContext = createContext<OverlayContextValue>({
  openCommandPalette: () => {},
  openResumePreview: () => {},
});

export function useOverlays() {
  return useContext(OverlayContext);
}

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();
  const commandDialogRef = useRef<HTMLDialogElement>(null);
  const resumeDialogRef = useRef<HTMLDialogElement>(null);

  const openCommandPalette = useCallback(() => {
    const dialog = commandDialogRef.current;
    if (!dialog || dialog.open) return;
    if (resumeDialogRef.current?.open) {
      resumeDialogRef.current.close();
    }
    lenis?.stop();
    dialog.showModal();
  }, [lenis]);

  const openResumePreview = useCallback(() => {
    const dialog = resumeDialogRef.current;
    if (!dialog || dialog.open) return;
    if (commandDialogRef.current?.open) {
      commandDialogRef.current.close();
    }
    lenis?.stop();
    dialog.showModal();
  }, [lenis]);

  const handleDialogClose = useCallback(() => {
    if (!commandDialogRef.current?.open && !resumeDialogRef.current?.open) {
      lenis?.start();
    }
  }, [lenis]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (commandDialogRef.current?.open) {
          commandDialogRef.current.close();
        } else {
          openCommandPalette();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openCommandPalette]);

  return (
    <OverlayContext.Provider
      value={{ openCommandPalette, openResumePreview }}
    >
      {children}
      <CommandPalette
        dialogRef={commandDialogRef}
        onOpenResume={openResumePreview}
        onDialogClose={handleDialogClose}
      />
      <ResumeDialog
        dialogRef={resumeDialogRef}
        onDialogClose={handleDialogClose}
      />
    </OverlayContext.Provider>
  );
}
