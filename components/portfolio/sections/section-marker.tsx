import { portfolioData } from "../data"

const { sections } = portfolioData

export function SectionMarker({ active }: { active: string }) {
  const index = sections.indexOf(active as (typeof sections)[number])

  return (
    <div className="section-marker">
      <span>0{index + 1}</span>
      <span>{active}</span>
    </div>
  )
}
