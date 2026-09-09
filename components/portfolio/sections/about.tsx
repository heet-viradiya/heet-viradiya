import { portfolioData } from "../data"
import { Words } from "./words"

const { profile } = portfolioData

const PILLARS = [
  {
    index: "01",
    title: "Product Thinking",
    description:
      "Turning messy requirements and complex user flows into sharp, focused, and intuitive experiences.",
  },
  {
    index: "02",
    title: "Thoughtful Interfaces",
    description:
      "Balancing high-fashion editorial typography with smooth micro-interactions, accessibility, and speed.",
  },
  {
    index: "03",
    title: "Reliable Engineering",
    description:
      "Building scalable backends, type-safe full-stack architectures, and production-grade software that lasts.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="border-b border-line px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      {/* Section Kicker */}
      <div className="mb-14 flex items-center justify-between border-b border-[var(--line)]/60 pb-4 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        <span>(01) About</span>
        <span>Philosophy &amp; Approach</span>
        <span className="hidden sm:inline">Craft / Mindset</span>
      </div>

      {/* Main Lede Statement */}
      <div className="mb-20 max-w-4xl">
        <p className="font-serif text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.05] font-normal tracking-tight text-foreground">
          <Words>
            I build digital products that are useful, clear, and made to last.
          </Words>
        </p>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 gap-10 border-t border-[var(--line)]/60 pt-12 md:grid-cols-3 md:gap-12">
        {PILLARS.map((pillar) => (
          <div key={pillar.index} className="flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] text-muted-foreground">
                ({pillar.index})
              </span>
              <h3 className="mt-3 text-lg font-medium text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Availability Footer Note */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)]/60 pt-8">
        <div className="flex items-center gap-3 font-mono text-[12px] text-muted-foreground">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
          <span>{profile.availability}</span>
        </div>
        <div className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
          Next.js · TypeScript · Full-Stack
        </div>
      </div>
    </section>
  )
}
