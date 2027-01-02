"use client";

import { useState } from "react";
import { BrightnessControl } from "./brightness-control";

/** Round controls at the bottom left: brightness and column lines. */
export function Dock() {
  const [linesShown, setLinesShown] = useState(false);

  return (
    <>
      <div aria-hidden="true" data-shown={linesShown || undefined} className="column-lines page-grid">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} style={{ "--i": index } as React.CSSProperties} />
        ))}
      </div>
      <div className="dock">
        <BrightnessControl />
        <button
          type="button"
          aria-pressed={linesShown}
          onClick={() => setLinesShown(!linesShown)}
          aria-label="Show column lines"
          className="dock-button"
        >
          <span aria-hidden="true" className="dock-bars" />
        </button>
      </div>
    </>
  );
}
