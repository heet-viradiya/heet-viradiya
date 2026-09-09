"use client"

import { Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { portfolioData } from "../data"
import { useMounted } from "@/hooks/use-mounted"

const { navigation } = portfolioData

interface HeaderProps {
  open: boolean
  onToggleMenu: () => void
  onNavigate: (id: string) => void
}

export function Header({ open, onToggleMenu, onNavigate }: HeaderProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <header className="editorial-header">
      <button
        className="editorial-logo"
        onClick={() => onNavigate("top")}
        aria-label="Back to top"
      >
        HV<span>.</span>
      </button>
      <nav
        className={open ? "editorial-nav is-open" : "editorial-nav"}
        aria-label="Main navigation"
      >
        {navigation.map(({ id, label }) => (
          <button key={id} onClick={() => onNavigate(id)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          }
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <span className="theme-dot" />{" "}
          {mounted ? (isDark ? "Light" : "Dark") : "Dark"}
        </button>
        <button
          className="editorial-menu"
          onClick={onToggleMenu}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
