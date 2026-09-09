"use client"

import { ArrowUpRight, Check, Copy } from "lucide-react"
import { portfolioData } from "../data"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { StatusLine } from "./status-line"

const { profile, contactLinks, footer } = portfolioData

export function Contact() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <section id="contact" className="editorial-contact editorial-section">
      <div className="section-kicker">
        <span>(05)</span>
        <span>Get in touch</span>
      </div>
      <StatusLine />
      <h2>
        Let&apos;s make
        <br />
        <i>something good.</i>
      </h2>
      <div className="contact-actions">
        <a className="contact-link" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight size={24} />
        </a>
        <button className="copy-email" onClick={() => copy(profile.email)}>
          {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
      <footer>
        {contactLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
        <span>{footer}</span>
      </footer>
    </section>
  )
}
