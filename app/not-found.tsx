import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="page-section page-grid min-h-svh">
      <div className="main-column">
        <h1 className="display">
          There’s nothing at this address. Try{" "}
          <Link href="/" className="display-link">
            the home page
          </Link>
          .
        </h1>
      </div>
    </main>
  );
}
