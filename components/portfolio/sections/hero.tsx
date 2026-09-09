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
    <section className="relative block border-b border-line px-[6vw] pt-16 pb-12 min-[701px]:flex min-[701px]:items-end min-[701px]:justify-between min-[701px]:px-[9vw] min-[701px]:pt-20 min-[701px]:pb-14 lg:pt-53 lg:pb-23">
      <motion.div
        className="relative w-full max-w-[850px]"
        style={{ y: heroY }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
          Portfolio / 2026
        </p>
        <h1 className="mt-4 mb-8 font-serif text-[clamp(5rem,23vw,9rem)] font-normal leading-[0.78] tracking-[-0.1em] text-foreground min-[701px]:mt-4 min-[701px]:mb-10 min-[701px]:text-[clamp(5.5rem,15vw,15rem)] lg:mt-5 lg:mb-12">
          Heet
          <br />
          <i className="font-serif font-normal text-muted-foreground">
            Viradiya
          </i>
        </h1>
        <div className="block min-[701px]:flex min-[701px]:items-end min-[701px]:gap-[8vw]">
          <p className="mb-[34px] max-w-[300px] text-[15px] leading-normal text-muted-foreground min-[701px]:mb-0">
            {profile.intro}
          </p>
          <div className="flex flex-wrap items-center gap-7 min-[701px]:flex-nowrap">
            <button
              className="inline-flex cursor-pointer items-center gap-2.5 border-b border-foreground pb-2 font-mono text-xs uppercase tracking-[0.1em] text-foreground transition-[gap,color] duration-300 hover:gap-[18px]"
              onClick={() => onNavigate("work")}
            >
              Explore work <ArrowDownRight size={18} />
            </button>
            <button
              className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.12em] text-foreground transition-opacity duration-300 hover:opacity-45"
              onClick={() => onNavigate("contact")}
            >
              Let&apos;s talk
            </button>
          </div>
        </div>
      </motion.div>
      <div className="mt-10 flex flex-row justify-between text-left font-mono text-[11px] uppercase leading-normal text-muted-foreground min-[701px]:mt-0 min-[701px]:flex-col min-[701px]:gap-7 min-[701px]:text-right">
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
