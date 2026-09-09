"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { portfolioData } from "../data"
import { Words } from "./words"
import type { PreviewState } from "./cursor-preview"

const { projects } = portfolioData

const PROJECT_THEMES = [
  "bg-[#c8d1ac] text-[#222918] dark:bg-[#222818] dark:text-[#d8f27a]",
  "bg-[#d8d2c5] text-[#2d2a23] dark:bg-[#26241c] dark:text-[#f3f1eb]",
  "bg-[#bfc6c7] text-[#1e292a] dark:bg-[#1c2628] dark:text-[#a5d2d6]",
  "bg-[#d7c4b2] text-[#32251a] dark:bg-[#291e16] dark:text-[#f2cbb2]",
]

interface WorkProps {
  onPreviewChange: (preview: PreviewState) => void
}

export function Work({ onPreviewChange }: WorkProps) {
  return (
    <section
      id="work"
      className="border-b border-line bg-paper px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      {/* Section Kicker */}
      <div className="mb-14 flex items-center justify-between border-b border-[var(--line)]/60 pb-4 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        <span>(02) Work</span>
        <span>Selected Projects</span>
        <span>{String(projects.length).padStart(2, "0")} Cases</span>
      </div>

      {/* Lede Statement */}
      <div className="mb-16 max-w-4xl md:mb-20">
        <h2 className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.05] font-normal tracking-tight text-foreground">
          <Words>Focused engineering for complex, real-world systems.</Words>
        </h2>
      </div>

      {/* Projects List */}
      <div className="flex flex-col border-t border-[var(--line)]">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            className="group grid grid-cols-1 border-b border-[var(--line)] transition-colors hover:bg-background/40 lg:grid-cols-[45%_55%]"
            tabIndex={0}
            onPointerMove={(e) =>
              onPreviewChange({
                x: Math.min(e.clientX + 24, window.innerWidth - 270),
                y: Math.min(e.clientY + 24, window.innerHeight - 190),
                project,
              })
            }
            onPointerLeave={() => onPreviewChange(null)}
            onFocus={() =>
              onPreviewChange({
                x: window.innerWidth * 0.55,
                y: window.innerHeight * 0.45,
                project,
              })
            }
            onBlur={() => onPreviewChange(null)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            {/* Visual Column */}
            <div
              className={`relative flex min-h-[300px] flex-col justify-between overflow-hidden p-8 md:min-h-[420px] lg:p-12 ${
                PROJECT_THEMES[i % PROJECT_THEMES.length]
              } after:pointer-events-none after:absolute after:inset-0 after:-translate-x-[45px] after:bg-[repeating-linear-gradient(90deg,transparent_0_40px,rgba(37,37,34,0.09)_41px_42px)] after:transition-transform after:duration-700 group-hover:after:translate-x-0 dark:after:bg-[repeating-linear-gradient(90deg,transparent_0_40px,rgba(243,241,235,0.05)_41px_42px)]`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-current/70 uppercase">
                <span>
                  0{i + 1} / 0{projects.length}
                </span>
                <span>{project.year}</span>
              </div>
              <div className="relative z-10 my-auto font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-[-0.06em] text-current">
                {project.title}
              </div>
              <div className="font-mono text-[11px] tracking-[0.12em] text-current/70 uppercase">
                {project.type}
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col justify-between p-8 lg:p-12">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
                  <span>{project.type}</span>
                  <span>{project.role}</span>
                </div>

                <h2 className="my-6 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-tight font-normal tracking-tight text-foreground transition-all duration-300 group-hover:tracking-tighter">
                  {project.title}
                </h2>

                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                {/* Highlighted Outcome Box */}
                <div className="mt-6 rounded-lg border border-[var(--line)]/70 bg-background/60 p-4 text-[13px] leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">Outcome: </span>
                  {project.outcome}
                </div>
              </div>

              {/* Tags & Action Links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)]/60 pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-foreground uppercase transition-colors hover:text-[var(--accent)]"
                    aria-label={`Open ${project.title} live site`}
                  >
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase transition-colors hover:text-foreground"
                    aria-label={`Open ${project.title} GitHub repository`}
                  >
                    GitHub <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
