import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell page-top">
      <h1 className="page-heading">This page doesn&apos;t exist.</h1>
      <p className="section-intro text-lg">
        The link may be old or mistyped. My projects are all on the work page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/work">See my work</ButtonLink>
        <ButtonLink href="/" variant="outline">
          Go to the home page
        </ButtonLink>
      </div>
    </main>
  );
}
