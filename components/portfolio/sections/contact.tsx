"use client"

import { ArrowUpRight, Check, Copy } from "lucide-react"
import { portfolioData } from "../data"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { StatusLine } from "./status-line"

const { profile, contactLinks, footer } = portfolioData

export function Contact() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <section
      id="contact"
      className="flex min-h-[75vh] flex-col justify-between border-t border-[var(--line)] bg-[#181915] px-6 pt-14 pb-6 text-[#f3f1eb] dark:bg-[#0e0f0c] dark:text-[#f3f1eb] md:min-h-[80vh] md:px-12 md:pt-20 md:pb-8 lg:px-16 lg:pt-24 lg:pb-8"
    >
      {/* Top Section Kicker */}
      <div>
        <div className="mb-22 flex items-center justify-between border-b border-[var(--line)]/40 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#898982]">
          <span>(05)</span>
          <span>Get in touch</span>
          <span className="hidden sm:inline">Open for projects</span>
        </div>
        <StatusLine />
      </div>

      {/* Main Left-Aligned Heading */}
      <div className="my-[4vw]">
        <h2 className="font-serif text-[clamp(4.2rem,12vw,13rem)] font-normal leading-[0.78] tracking-[-0.1em] text-[#f3f1eb]">
          Let&apos;s make
          <br />
          <i className="font-serif font-normal text-[var(--accent)]">
            something good.
          </i>
        </h2>

        {/* Contact Actions */}
        <div className="mt-12 flex flex-wrap items-center gap-7 md:mt-16">
          <a
            className="group flex w-full max-w-[720px] items-center justify-between border-b border-[#898982]/60 pb-3.5 text-[clamp(1.3rem,3vw,3rem)] tracking-tight text-[#f3f1eb] transition-all duration-300 hover:border-[var(--accent)] hover:pl-3 hover:text-[var(--accent)]"
            href={`mailto:${profile.email}`}
          >
            <span>{profile.email}</span>
            <ArrowUpRight
              size={26}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <button
            className="flex cursor-pointer items-center gap-2 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#f3f1eb] transition-colors hover:text-[var(--accent)] focus-visible:outline-none"
            onClick={() => copy(profile.email)}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex flex-wrap items-center gap-8 border-t border-[#898982]/30 pt-8 font-mono text-[11px] uppercase tracking-[0.08em] text-[#898982]">
        {contactLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="transition-colors hover:text-[#f3f1eb]"
          >
            {link.label}
          </a>
        ))}
        <span className="sm:ml-auto">{footer}</span>
      </footer>
    </section>
  )
}
