import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal, TextReveal } from "@/components/motion-primitives";
import { WorkGrid } from "@/components/work-grid";
import { PROFILE } from "@/data/portfolio";
import { getWorkCollectionJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Work — Engineering Case Studies",
  description:
    "Explore production software built by Heet Viradiya: 369 TradeDesk, IPOLog, BankLog, LearnOps, CampusClaim, and Present Perfect with Next.js, TypeScript, PostgreSQL, MongoDB, Firebase, and Google GenAI.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: `Selected Engineering Work | ${PROFILE.name}`,
    description:
      "Production Next.js and TypeScript systems across biomass trading ledgers, IPO/ASBA tracking, personal finance, academic ERPs, campus recovery, and Generative AI.",
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Selected Engineering Work | ${PROFILE.name}`,
    description:
      "Explore 6 shipped full-stack Next.js case studies with live apps and GitHub source repositories.",
  },
};

export default function WorkPage() {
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
            __html: serializeJsonLd(getWorkCollectionJsonLd()),
          }}
        />
        <div className="max-w-[54ch] pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Selected Projects
          </p>
          <TextReveal immediate>
            <h1 className="mt-2 font-serif text-[clamp(2.25rem,1.4rem+3vw,4rem)] leading-[1.12] tracking-[-0.012em] [word-spacing:0.03em]">
              Systems built for trading precision, ledger tracking and{" "}
              <span className="italic">workflows</span>.
            </h1>
          </TextReveal>
        </div>

        <Reveal immediate delay={0.12} y={16}>
          <WorkGrid />
        </Reveal>
      </main>
    </ViewTransition>
  );
}
