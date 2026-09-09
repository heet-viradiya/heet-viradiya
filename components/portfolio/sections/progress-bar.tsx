"use client"

import { motion, type MotionValue } from "framer-motion"

export function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      style={{ scaleX: progress }}
    />
  )
}
