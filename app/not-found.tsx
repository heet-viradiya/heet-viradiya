import type { Metadata } from "next";
import Link from "next/link";
import { BIG_LINK } from "@/lib/styles";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main-content" className="page-grid min-h-svh py-28 lg:py-55">
      <div className="main-column">
        <h1 className="text-display">
          There’s nothing at this address. Try{" "}
          <Link href="/" className={BIG_LINK}>
            the home page
          </Link>
          .
        </h1>
      </div>
    </main>
  );
}
