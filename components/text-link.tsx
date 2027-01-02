import { pill } from "@/lib/styles";

/** A link to another site or a file: underlined, or a button when `tone` is set. */
export function TextLink({
  href,
  about,
  tone,
  children,
}: {
  href: string;
  /** Tells apart links that share the same words, for screen readers. */
  about?: string;
  tone?: "solid" | "quiet";
  children: React.ReactNode;
}) {
  const leavesSite = !/^(mailto|tel):/.test(href);

  return (
    <a
      href={href}
      target={leavesSite ? "_blank" : undefined}
      rel={leavesSite ? "noopener noreferrer" : undefined}
      className={
        tone
          ? pill(tone)
          : "inline-flex min-h-8 items-center underline decoration-1 underline-offset-[0.25em] transition-[text-underline-offset] duration-200 hover:underline-offset-[0.4em]"
      }
    >
      {children}
      <span className="sr-only">
        {about && ` for ${about}`}
        {leavesSite && " (opens in a new tab)"}
      </span>
    </a>
  );
}
