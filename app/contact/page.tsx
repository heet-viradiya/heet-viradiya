import type { Metadata } from "next";
import { ViewTransition } from "react";
import { ContactForm } from "@/components/contact-form";
import { HairlineRule, Reveal, TextReveal } from "@/components/motion-primitives";
import { PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getContactPageJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact — Hire or Collaborate",
  description:
    "Contact Heet Viradiya in Ahmedabad, India for Full-Stack Developer roles, Next.js and TypeScript web applications, or product collaborations.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `Contact ${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Reach out directly for full-stack software engineering roles, Next.js builds, and technical product collaborations.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${PROFILE.name}`,
    description:
      "Direct contact form, email, LinkedIn, and GitHub for Heet Viradiya.",
  },
};

export default function ContactPage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] px-5 pt-28 pb-16 sm:px-10 sm:pt-36 md:px-[4.5rem]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getContactPageJsonLd()),
          }}
        />
        <div className="pb-10 sm:pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Get in Touch · Ahmedabad, India
          </p>
          <TextReveal immediate>
            <h1 className="mt-3 max-w-[22ch] font-serif text-[clamp(2.5rem,1.4rem+3.8vw,4.75rem)] leading-[1.08] tracking-[-0.012em] [word-spacing:0.035em]">
              Potential collaborators &amp;{" "}
              <span className="italic text-accent">teams</span>.
            </h1>
          </TextReveal>
          <Reveal immediate delay={0.12} y={14}>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg">
              Reach out for full-stack software engineering roles, Next.js and
              TypeScript builds, or technical product collaborations.
            </p>
          </Reveal>
        </div>

        <HairlineRule immediate delay={0.12} />

        <div className="pt-10 sm:pt-14">
          <Reveal immediate delay={0.16} y={18}>
            <ContactForm />
          </Reveal>
        </div>
      </main>
    </ViewTransition>
  );
}
