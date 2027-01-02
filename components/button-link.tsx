import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

type Variant = "solid" | "outline" | "solid-on-dark" | "outline-on-dark";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:bg-foreground/85",
  outline:
    "border border-border-control text-foreground hover:bg-surface-elevated",
  "solid-on-dark": "bg-hero-fg text-hero-bg hover:bg-white",
  "outline-on-dark": "border border-white/35 text-hero-fg hover:bg-white/10",
};

export function buttonClasses(variant: Variant = "solid", className = "") {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-medium transition-[color,background-color,scale] duration-200 active:scale-[0.96] ${VARIANTS[variant]} ${className}`;
}

/** Link styled as a button. Addresses outside the site open in a new tab. */
export function ButtonLink({
  href,
  variant = "solid",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = buttonClasses(variant, className);

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link
        href={href}
        // Project pages load in full before the click, so the page change can
        // start with the finished page.
        prefetch={href.startsWith("/work/") ? true : undefined}
        transitionTypes={["nav-forward"]}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
      <HugeiconsIcon
        icon={ArrowUpRight01Icon}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
