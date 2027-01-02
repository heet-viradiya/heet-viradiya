/** A plain underlined link to another site or a file. */
export function TextLink({
  href,
  about,
  className = "",
  children,
}: {
  href: string;
  /** Tells apart links that share the same words, for screen readers. */
  about?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const leavesSite = !/^(mailto|tel):/.test(href);

  return (
    <a
      href={href}
      target={leavesSite ? "_blank" : undefined}
      rel={leavesSite ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-8 items-center underline decoration-1 underline-offset-4 hover:decoration-2 ${className}`}
    >
      {children}
      <span className="sr-only">
        {about && ` for ${about}`}
        {leavesSite && " (opens in a new tab)"}
      </span>
    </a>
  );
}
