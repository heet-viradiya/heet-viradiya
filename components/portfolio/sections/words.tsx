"use client"

import { motion } from "framer-motion"

export function Words({ children }: { children: string }) {
  const words = children.split(" ")

  return (
    <span className="word-reveal" aria-label={children}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="reveal-word"
          aria-hidden="true"
          initial={{ color: "var(--muted)" }}
          whileInView={{ color: "var(--foreground)" }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.35, delay: i * 0.035 }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  )
}
