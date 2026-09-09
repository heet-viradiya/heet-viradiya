import { portfolioData } from "../data"
import { Words } from "./words"

const { skillGroups } = portfolioData

export function Skills() {
  return (
    <section
      id="values"
      className="border-b border-line px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      {/* Section Kicker */}
      <div className="mb-14 flex items-center justify-between border-b border-[var(--line)]/60 pb-4 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        <span>(03) Tools &amp; Stack</span>
        <span>Technical Capabilities</span>
        <span className="hidden sm:inline">Modern Web Architecture</span>
      </div>

      {/* Lede Quote */}
      <div className="mb-16 max-w-4xl">
        <h2 className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.05] font-normal tracking-tight text-foreground">
          <Words>Good work is a balance of precision and curiosity.</Words>
        </h2>
      </div>

      {/* 4-Category Matrix Grid */}
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)]/60 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {skillGroups.map((group, groupIdx) => (
          <div
            key={group.label}
            className="flex flex-col rounded-lg border border-[var(--line)]/70 bg-[var(--paper)]/30 p-6 transition-all duration-300 hover:border-[var(--accent)]/60 hover:bg-[var(--paper)]/60"
          >
            <div className="mb-6 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              <span>0{groupIdx + 1}</span>
              <span className="text-foreground">{group.label}</span>
            </div>

            <div className="flex flex-col gap-3">
              {group.items.map((skill, skillIdx) => (
                <div
                  key={skill}
                  tabIndex={0}
                  className="group flex items-center justify-between border-b border-[var(--line)]/40 pb-2.5 text-[14px] transition-all duration-200 hover:pl-1 hover:text-[var(--accent)] focus-visible:outline-none"
                >
                  <span className="text-foreground transition-colors group-hover:text-[var(--accent)]">
                    {skill}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {String(skillIdx + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
