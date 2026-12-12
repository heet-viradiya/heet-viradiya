let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport =
    initialDisplay === "block" && getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

/**
 * Smoothly closes a native modal <dialog>, waiting for exit animations in
 * browsers that lack discrete `display` / `overlay` top-layer transitions.
 */
export async function closeDialogSmoothly(
  dialog: HTMLDialogElement | null
): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => window.setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
}

/**
 * Registers Esc cancel interception for smooth exit plus Safari light-dismiss
 * fallback when `closedby="any"` is unsupported.
 */
export function attachDialogEnhancements(
  dialog: HTMLDialogElement,
  onAfterClose?: () => void
): () => void {
  const handleCancel = (event: Event) => {
    event.preventDefault();
    void closeDialogSmoothly(dialog);
  };

  const handleClose = () => {
    dialog.removeAttribute("data-closing");
    dialog.returnValue = "";
    onAfterClose?.();
  };

  dialog.addEventListener("cancel", handleCancel);
  dialog.addEventListener("close", handleClose);

  let cleanupOutside: (() => void) | undefined;
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        void closeDialogSmoothly(dialog);
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    cleanupOutside = () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }

  return () => {
    dialog.removeEventListener("cancel", handleCancel);
    dialog.removeEventListener("close", handleClose);
    cleanupOutside?.();
  };
}
