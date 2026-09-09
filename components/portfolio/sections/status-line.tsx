"use client"

import { useEffect, useState } from "react"
import { portfolioData } from "../data"

const { profile } = portfolioData

export function StatusLine() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
      )
    update()
    const id = window.setInterval(update, 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] tracking-[0.08em] text-muted-foreground">
      <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
      <span>{profile.availability.toUpperCase()}</span>
      <span>{profile.location.toUpperCase()}</span>
      <span>LOCAL TIME {time}</span>
    </div>
  )
}
