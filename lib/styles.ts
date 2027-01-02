/** Class names shared by more than one component. */

export const BIG_LINK =
  "underline decoration-[0.05em] underline-offset-[0.1em] transition-[text-decoration-thickness,text-decoration-color] duration-200 hover:decoration-[0.085em]";

/** A label around a hidden radio button. */
export const READER_OPTION =
  "inline-flex min-h-10 cursor-pointer items-center text-muted underline-offset-[0.25em] transition-colors duration-200 hover:text-foreground has-checked:text-foreground has-checked:[text-decoration:var(--mark)] has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground";

/** On small screens text passes under a strip, not behind loose buttons. */
export const SIDE_NAV =
  "group/index max-lg:before:pointer-events-none max-lg:before:fixed max-lg:before:inset-x-0 max-lg:before:top-0 max-lg:before:z-19 max-lg:before:h-20 max-lg:before:bg-linear-to-b max-lg:before:from-background max-lg:before:from-70% max-lg:before:to-transparent";

export const ROUND_BUTTON =
  "grid size-12 cursor-pointer place-content-center rounded-3xl bg-soft text-foreground transition-colors duration-200 hover:bg-soft-strong aria-expanded:bg-soft-strong aria-pressed:bg-soft-strong forced-colors:border-2";

const PILL_TONES = {
  solid: "bg-foreground text-background hover:bg-foreground/82",
  quiet: "bg-soft text-foreground hover:bg-soft-strong",
};

const PILL_SIZES = {
  normal: "min-h-12 px-5.5",
  small: "min-h-8 px-3.5 text-base tracking-normal",
};

export function pill(
  tone: keyof typeof PILL_TONES,
  size: keyof typeof PILL_SIZES = "normal"
) {
  return `inline-flex cursor-pointer items-center rounded-3xl whitespace-nowrap transition-[background-color,scale] duration-200 ease-settle active:scale-96 disabled:cursor-wait disabled:opacity-60 forced-colors:border-2 ${PILL_TONES[tone]} ${PILL_SIZES[size]}`;
}
