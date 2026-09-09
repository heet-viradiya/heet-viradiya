import { useEffect, useState } from "react"

export function useSectionTracker(sectionIds: readonly string[]) {
  const [active, setActive] = useState(sectionIds[0]?.toUpperCase() ?? "")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id.toUpperCase())
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [sectionIds])

  return active
}
