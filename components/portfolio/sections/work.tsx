"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { portfolioData } from "../data"
import type { PreviewState } from "./cursor-preview"

const { projects } = portfolioData

interface WorkProps {
  onPreviewChange: (preview: PreviewState) => void
}

export function Work({ onPreviewChange }: WorkProps) {
  return (
    <section id="work" className="editorial-work editorial-section">
      <div className="section-kicker">
        <span>(02)</span>
        <span>Selected work</span>
        <span className="section-count">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </div>
      <div className="editorial-projects">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            className="editorial-project"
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
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.65, delay: i * 0.06 }}
          >
            <div className={`project-visual visual-${i + 1}`}>
              <span>0{i + 1}</span>
              <div className="visual-type">{project.title}</div>
              <div className="visual-grid" />
            </div>
            <div className="project-copy">
              <div className="project-topline">
                <span>{project.type}</span>
                <span>{project.year}</span>
              </div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p className="project-outcome">
                <b>Outcome</b> {project.outcome}
              </p>
              <div className="project-bottom">
                <span>
                  {project.role} · {project.tags.join(" / ")}
                </span>
                <div className="project-links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} live site`}
                  >
                    Live <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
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
