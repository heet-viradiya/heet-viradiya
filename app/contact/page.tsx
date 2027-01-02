import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormFromLink } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { PROFILE } from "@/data/portfolio";
import { BASE_OPEN_GRAPH, getContactPageJsonLd } from "@/lib/seo";

const description = `Contact ${PROFILE.name} in Ahmedabad, India about internships, freelance projects or remote work.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `Contact ${PROFILE.name}`,
    description,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${PROFILE.name}`,
    description,
  },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-shell page-top">
        <JsonLd data={getContactPageJsonLd()} />
        <h1 className="page-heading">Tell me what you need.</h1>
        <p className="section-intro mb-12 text-lg sm:mb-16">
          An internship, a project or a remote role. A few lines are enough to
          start.
        </p>
        <Suspense fallback={<ContactForm />}>
          <ContactFormFromLink />
        </Suspense>
      </main>
    </PageTransition>
  );
}
