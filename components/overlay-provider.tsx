"use client";

import { useLenis } from "lenis/react";
import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const DynamicCommandPalette = dynamic(
  () => import("./command-palette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

const DynamicResumeDialog = dynamic(
  () => import("./resume-dialog").then((mod) => mod.ResumeDialog),
  { ssr: false }
);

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
  const pendingOpenRef = useRef<"command" | "resume" | null>(null);
  const [commandMounted, setCommandMounted] = useState(false);
  const [resumeMounted, setResumeMounted] = useState(false);

  const showModalDialog = useCallback(
    (
      targetRef: React.RefObject<HTMLDialogElement | null>,
      otherRef: React.RefObject<HTMLDialogElement | null>
    ) => {
      const dialog = targetRef.current;
      if (!dialog || dialog.open) return false;
      if (otherRef.current?.open) {
        otherRef.current.close();
      }
      lenis?.stop();
      dialog.showModal();
      return true;
    },
    [lenis]
  );

  const openCommandPalette = useCallback(() => {
    if (showModalDialog(commandDialogRef, resumeDialogRef)) {
      pendingOpenRef.current = null;
      return;
    }
    if (!commandDialogRef.current) {
      pendingOpenRef.current = "command";
      if (resumeDialogRef.current?.open) {
        resumeDialogRef.current.close();
      }
      setCommandMounted(true);
    }
  }, [showModalDialog]);

  const openResumePreview = useCallback(() => {
    if (showModalDialog(resumeDialogRef, commandDialogRef)) {
      pendingOpenRef.current = null;
      return;
    }
    if (!resumeDialogRef.current) {
      pendingOpenRef.current = "resume";
      if (commandDialogRef.current?.open) {
        commandDialogRef.current.close();
      }
      setResumeMounted(true);
    }
  }, [showModalDialog]);

  const handleCommandReady = useCallback(() => {
    if (pendingOpenRef.current !== "command") return;
    pendingOpenRef.current = null;
    showModalDialog(commandDialogRef, resumeDialogRef);
  }, [showModalDialog]);

  const handleResumeReady = useCallback(() => {
    if (pendingOpenRef.current !== "resume") return;
    pendingOpenRef.current = null;
    showModalDialog(resumeDialogRef, commandDialogRef);
  }, [showModalDialog]);

  const handleDialogClose = useCallback(() => {
    if (
      !commandDialogRef.current?.open &&
      !resumeDialogRef.current?.open &&
      !pendingOpenRef.current
    ) {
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
      {commandMounted && (
        <DynamicCommandPalette
          dialogRef={commandDialogRef}
          onOpenResume={openResumePreview}
          onDialogClose={handleDialogClose}
          onReady={handleCommandReady}
        />
      )}
      {resumeMounted && (
        <DynamicResumeDialog
          dialogRef={resumeDialogRef}
          onDialogClose={handleDialogClose}
          onReady={handleResumeReady}
        />
      )}
    </OverlayContext.Provider>
  );
}
