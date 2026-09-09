"use client"

import { motion, type MotionValue } from "framer-motion"

export function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  return <motion.div className="progress-line" style={{ scaleX: progress }} />
}
