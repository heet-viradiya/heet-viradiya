"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";

export function CustomSelect<T extends string>({
  id,
  name,
  labelId,
  value,
  options,
  onChange,
}: {
  id: string;
  name: string;
  labelId: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.indexOf(value))
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActiveIndex(Math.max(0, options.indexOf(value)));
        setOpen(true);
        return;
      }
      setActiveIndex((prev) =>
        event.key === "ArrowDown"
          ? (prev + 1) % options.length
          : (prev - 1 + options.length) % options.length
      );
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      if (open) {
        event.preventDefault();
        const chosen = options[activeIndex];
        if (chosen) onChange(chosen);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={rootRef} className="relative mt-2">
      <input type="hidden" name={name} value={value} />

      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${listboxId}-opt-${activeIndex}` : undefined
        }
        onClick={() => {
          setActiveIndex(Math.max(0, options.indexOf(value)));
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        className="portfolio-field-control flex w-full items-center justify-between gap-3 border-b bg-transparent px-1 py-2.5 text-left text-foreground transition-colors hover:border-foreground"
      >
        <span className="truncate font-medium">{value}</span>
        <span
          aria-hidden="true"
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-control transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "rotate-180 bg-foreground text-background" : ""
          }`}
        >
          <HugeiconsIcon icon={ArrowDown02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-40 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-border bg-surface-elevated p-1.5 shadow-xl"
          >
            {options.map((option, idx) => {
              const isSelected = option === value;
              const isHighlighted = idx === activeIndex;
              return (
                  <li
                    key={option}
                    id={`${listboxId}-opt-${idx}`}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onChange(option);
                      setOpen(false);
                      buttonRef.current?.focus();
                    }}
                    className={`relative z-10 flex min-h-11 cursor-pointer items-center justify-between rounded-xl px-3.5 py-2 text-sm transition-colors ${
                      isHighlighted
                        ? "text-foreground"
                        : "text-foreground/85"
                    } ${isSelected ? "font-semibold" : "font-normal"}`}
                  >
                    {isHighlighted && (
                      <m.span
                        layoutId={
                          prefersReduced
                            ? undefined
                            : `${listboxId}-highlight`
                        }
                        transition={{
                          type: "spring",
                          stiffness: 460,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-xl bg-surface"
                      />
                    )}
                    <span>{option}</span>
                    {isSelected && (
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={16}
                        strokeWidth={1.75}
                        className="text-accent"
                        aria-hidden="true"
                      />
                    )}
                  </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
