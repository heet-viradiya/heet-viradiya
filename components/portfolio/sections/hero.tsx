"use client"

import { motion, type MotionValue } from "framer-motion"
import { ArrowDownRight } from "lucide-react"
import { portfolioData } from "../data"

const { profile } = portfolioData

interface HeroProps {
  heroY: MotionValue<number>
  onNavigate: (id: string) => void
}

export function Hero({ heroY, onNavigate }: HeroProps) {
  return (
    <section className="editorial-hero">
      <motion.div className="editorial-hero-copy" style={{ y: heroY }}>
        <p className="eyebrow">Portfolio / 2026</p>
        <h1>
          Heet
          <br />
          <i>Viradiya</i>
        </h1>
        <div className="hero-intro">
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <button className="text-link" onClick={() => onNavigate("work")}>
              Explore work <ArrowDownRight size={18} />
            </button>
            <button
              className="secondary-link"
              onClick={() => onNavigate("contact")}
            >
              Let&apos;s talk
            </button>
          </div>
        </div>
      </motion.div>
      <div className="hero-aside">
        <span>
          Full-stack developer
          <br />
          &amp; product builder
        </span>
        <span>{profile.location}</span>
      </div>
    </section>
  )
}
