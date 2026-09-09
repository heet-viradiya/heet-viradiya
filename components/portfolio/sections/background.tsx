import { portfolioData } from "../data"
import { Words } from "./words"

const { experience } = portfolioData

export function Background() {
  return (
    <section
      id="background"
      className="border-b border-line px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      {/* Section Kicker */}
      <div className="mb-14 flex items-center justify-between border-b border-[var(--line)]/60 pb-4 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        <span>(04) Background</span>
        <span>Education &amp; Credentials</span>
        <span>Foundation</span>
      </div>

      {/* Lede Statement */}
      <div className="mb-16 max-w-4xl md:mb-20">
        <h2 className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.05] font-normal tracking-tight text-foreground">
          <Words>
            A solid foundation in computer science and software craft.
          </Words>
        </h2>
      </div>

      {/* Experience / Education Table */}
      <div className="flex flex-col border-t border-[var(--line)]/60">
        {experience.map((item, i) => (
          <div
            key={item.year}
            className="flex flex-col justify-between gap-4 border-b border-[var(--line)]/60 py-8 transition-colors hover:bg-[var(--paper)]/30 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-6">
              <span className="font-mono text-[11px] text-muted-foreground">
                0{i + 1}
              </span>
              <span className="font-mono text-[13px] tracking-[0.08em] text-foreground">
                {item.year}
              </span>
            </div>

            <div className="sm:max-w-md">
              <h3 className="text-lg font-medium text-foreground">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-muted-foreground">
                {item.place}
              </p>
            </div>

            <div className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase sm:text-right">
              Verified Institution
            </div>
          </div>
        ))}
      </div>

      {/* Proof Row */}
      <div className="mt-20 grid grid-cols-1 gap-4 border-t border-[var(--line)]/60 pt-8 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase sm:grid-cols-3 sm:items-center">
        <span>Architected with care</span>
        <strong className="text-center font-normal text-foreground">
          Next.js · React · TypeScript · AI
        </strong>
        <span className="sm:text-right">Delivered with precision</span>
      </div>
    </section>
  )
}
