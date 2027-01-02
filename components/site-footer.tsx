import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { ButtonLink } from "./button-link";
import { CopyEmailButton } from "./copy-email-button";
import { CurrentYear } from "./current-year";
import { FooterInvite } from "./footer-invite";

const LINK_CLASSES =
  "inline-flex min-h-11 items-center decoration-1 underline-offset-4 hover:underline";

const PAGES = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const PROFILES = [
  { href: PROFILE.resumeHref, label: "Resume" },
  { href: PROFILE.github, label: "GitHub" },
  { href: PROFILE.linkedin, label: "LinkedIn" },
] as const;

export function SiteFooter() {
  return (
    <footer data-surface="dark" className="overflow-clip bg-hero-bg text-hero-fg">
      <div className="page-shell py-12 has-[h2]:pt-16 sm:has-[h2]:pt-24">
        <FooterInvite>
          <div className="pb-16">
            <h2 className="section-heading max-w-[20ch]">
              Have a project or a role in mind?
            </h2>
            <p className="mt-4 text-lg text-hero-fg/80">
              Write to{" "}
              <a
                href={`mailto:${PROFILE.email}`}
                className="break-words text-hero-fg underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                {PROFILE.email}
              </a>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="solid-on-dark">
                Contact me
              </ButtonLink>
              <CopyEmailButton onDark />
            </div>
          </div>
        </FooterInvite>

        <div className="flex flex-col-reverse gap-6 border-hero-border pt-6 not-first:border-t first:pt-0 md:flex-row md:items-center md:justify-between">
          <p className="text-hero-muted">
            © <CurrentYear /> {PROFILE.name}, {PROFILE.location}
          </p>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-3 gap-x-6 sm:flex">
              {PAGES.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    transitionTypes={["nav-forward"]}
                    className={LINK_CLASSES}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              {PROFILES.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASSES}
                  >
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div aria-hidden="true" className="page-shell">
        <div className="@container">
          <p className="footer-name font-title -mb-[0.16em]">
            {Array.from(PROFILE.name, (letter, index) => (
              <span
                key={index}
                style={{ "--i": index } as React.CSSProperties}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
