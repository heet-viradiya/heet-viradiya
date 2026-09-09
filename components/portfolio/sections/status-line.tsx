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
    <div className="status-line">
      <span className="status-pulse" /> {profile.availability.toUpperCase()}{" "}
      <span>{profile.location.toUpperCase()}</span>
      <span>LOCAL TIME {time}</span>
    </div>
  )
}
