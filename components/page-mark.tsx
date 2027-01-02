import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const [FIRST, ...REST] = PROFILE.name;

/** One letter that spells out the full name when pointed at. */
export function PageMark({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      aria-label={`${PROFILE.name}, ${label}`}
      transitionTypes={["nav-back"]}
      onClick={onClick}
      className="page-mark"
    >
      <span aria-hidden="true">{FIRST}</span>
      <span
        aria-hidden="true"
        className="page-mark-rest"
        style={{ "--letters": REST.length } as React.CSSProperties}
      >
        {REST.map((letter, index) => (
          <span key={index} style={{ "--i": index } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    </Link>
  );
}
