import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between overflow-x-clip bg-background text-foreground">
      <header className="flex w-full items-center justify-between px-6 py-6 md:px-12 lg:px-16">
        <Link
          href="/"
          className="font-serif text-2xl tracking-[-0.08em]"
          aria-label="Home"
        >
          HV<span className="text-[var(--accent)]">.</span>
        </Link>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          404 / Page Not Found
        </div>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 py-28 text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Error (404)
          </p>

          <h1 className="my-6 text-center font-serif text-[clamp(4.5rem,13vw,11rem)] font-normal leading-[0.82] tracking-[-0.08em]">
            Lost in
            <br />
            <i className="font-serif font-normal text-muted-foreground">
              cyberspace.
            </i>
          </h1>

          <p className="mt-5 mb-10 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            The page you are looking for doesn&apos;t exist, has been moved, or
            is temporarily unavailable.
          </p>

          <div className="flex items-center justify-center gap-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 border-b border-foreground pb-2 font-mono text-xs uppercase tracking-[0.1em] text-foreground transition-[gap,color] duration-300 hover:gap-[18px]"
            >
              Return to portfolio <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex items-center justify-between border-t border-[var(--line)] px-6 py-6 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase md:px-12 lg:px-16">
        <span>Heet Viradiya</span>
        <span>HV. · 2026</span>
      </footer>
    </main>
  )
}
