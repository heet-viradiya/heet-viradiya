import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import { Reveal, TextReveal } from "@/components/motion-primitives";
import { WorkGrid } from "@/components/work-grid";
import { PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getWorkCollectionJsonLd, serializeJsonLd } from "@/lib/seo";

function WorkGridFallback() {
  return (
    <div aria-busy="true" aria-label="Loading work showcase">
      <div className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap gap-2">
          <div className="h-10 w-24 rounded-full bg-surface" />
          <div className="h-10 w-44 rounded-full bg-surface" />
          <div className="h-10 w-36 rounded-full bg-surface" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <div className="h-8 w-16 rounded-full bg-surface" />
          <div className="h-8 w-24 rounded-full bg-surface" />
          <div className="h-8 w-24 rounded-full bg-surface" />
          <div className="h-8 w-24 rounded-full bg-surface" />
        </div>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
        <div className="aspect-[2940/1696] rounded-2xl border border-border bg-surface" />
        <div className="aspect-[2940/1696] rounded-2xl border border-border bg-surface" />
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Work — Engineering Case Studies",
  description:
    "Explore production software built by Heet Viradiya: 369 TradeDesk, IPOLog, BankLog, LearnOps, CampusClaim, and Present Perfect with Next.js, TypeScript, PostgreSQL, MongoDB, Firebase, and Google GenAI.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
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
          <Suspense fallback={<WorkGridFallback />}>
            <WorkGrid />
          </Suspense>
        </Reveal>
      </main>
    </ViewTransition>
  );
}
