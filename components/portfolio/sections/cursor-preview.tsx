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
      className="cursor-preview"
      style={{ left: preview.x, top: preview.y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <small>
        {preview.project.year} / {preview.project.type}
      </small>
      <strong>{preview.project.title}</strong>
      <span>{preview.project.tags.join(" · ")}</span>
      <em>CASE STUDY ↗</em>
    </motion.div>
  )
}
