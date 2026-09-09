"use client"

import { useRef, useState } from "react"
import { useScroll, useSpring, useTransform } from "framer-motion"
import { useLenis } from "lenis/react"
import { useSectionTracker } from "@/hooks/use-section-tracker"
import {
  ProgressBar,
  SectionMarker,
  CursorPreview,
  Header,
  Hero,
  About,
  Work,
  Skills,
  Background,
  Contact,
} from "./sections"
import type { PreviewState } from "./sections"

const SECTION_IDS = [
  "about",
  "work",
  "values",
  "background",
  "contact",
] as const

export function PortfolioClient() {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<PreviewState>(null)
  const shellRef = useRef<HTMLElement>(null)
  const lenis = useLenis()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30 })
  const heroY = useTransform(progress, [0, 0.22], [0, -80])

  const active = useSectionTracker(SECTION_IDS)

  const scrollTo = (id: string) => {
    if (id === "top") {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    } else {
      const el = document.getElementById(id)
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { duration: 1.2 })
        } else {
          el.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
    setOpen(false)
  }

  return (
    <main
      ref={shellRef}
      className="overflow-x-clip overflow-y-visible"
      id="top"
    >
      <ProgressBar progress={progress} />
      <SectionMarker active={active} />
      <CursorPreview preview={preview} />
      <Header
        open={open}
        onToggleMenu={() => setOpen((o) => !o)}
        onNavigate={scrollTo}
      />
      <Hero heroY={heroY} onNavigate={scrollTo} />
      <About />
      <Work onPreviewChange={setPreview} />
      <Skills />
      <Background />
      <Contact />
    </main>
  )
}
