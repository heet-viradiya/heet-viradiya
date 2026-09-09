import { portfolioData } from "../data"

const { sections } = portfolioData

export function SectionMarker({ active }: { active: string }) {
  const index = sections.indexOf(active as (typeof sections)[number])

  return (
    <div className="fixed bottom-8 left-6 z-20 hidden origin-top-left -rotate-90 items-center gap-3 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase md:flex">
      <span>0{index + 1}</span>
      <span>{active}</span>
    </div>
  )
}
