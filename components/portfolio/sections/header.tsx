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
  const isDark = mounted ? resolvedTheme === "dark" : true

  return (
    <header className="absolute top-0 right-0 left-0 z-40 flex items-center justify-between px-6 py-6 md:px-12 lg:px-16">
      <button
        className="group flex cursor-pointer items-center font-serif text-2xl tracking-[-0.08em]"
        onClick={() => onNavigate("top")}
        aria-label="Back to top"
      >
        HV<span className="text-[var(--accent)]">.</span>
      </button>

      <nav
        className={`font-mono text-[11px] tracking-[0.14em] uppercase transition-all ${
          open
            ? "is-open absolute top-full right-6 mt-2 flex flex-col gap-4 border border-[var(--line)] bg-background p-6 shadow-xl md:right-12"
            : "hidden md:flex md:items-center md:gap-8"
        }`}
        aria-label="Main navigation"
      >
        {navigation.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <button
          className="group flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-foreground uppercase transition-opacity hover:opacity-75 focus-visible:outline-1 focus-visible:outline-[var(--accent)]"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-150" />
          {isDark ? "Light" : "Dark"}
        </button>
        <button
          className="cursor-pointer text-foreground md:hidden"
          onClick={onToggleMenu}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
