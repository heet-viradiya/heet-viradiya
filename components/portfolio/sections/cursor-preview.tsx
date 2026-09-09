"use client"

import { motion } from "framer-motion"
import type { PortfolioProject } from "../data"

export type PreviewState = {
  project: PortfolioProject
  x: number
  y: number
} | null

export function CursorPreview({ preview }: { preview: PreviewState }) {
  if (!preview) return null

  return (
    <motion.div
      className="pointer-events-none fixed z-50 flex w-[220px] max-w-[calc(100vw-32px)] flex-col gap-2 border border-[var(--line)] bg-[var(--card)] p-4 text-[var(--card-foreground)] shadow-[12px_12px_0_var(--accent)]"
      style={{ left: preview.x, top: preview.y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <small className="font-mono text-[9px] text-muted-foreground uppercase">
        {preview.project.year} / {preview.project.type}
      </small>
      <strong className="font-serif text-[24px] leading-tight font-normal text-foreground">
        {preview.project.title}
      </strong>
      <span className="font-mono text-[9px] text-muted-foreground uppercase">
        {preview.project.tags.join(" · ")}
      </span>
      <em className="font-mono text-[9px] text-[var(--accent)] not-italic">
        CASE STUDY ↗
      </em>
    </motion.div>
  )
}
