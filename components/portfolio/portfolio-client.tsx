"use client"

import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  X,
} from "lucide-react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { portfolioData } from "./portfolio_data"

const emptySubscribe = () => () => {}
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

const {
  contactLinks,
  experience,
  profile,
  projects,
  skillGroups,
  sections,
  footer,
  navigation,
} = portfolioData

function Words({ children }: { children: string }) {
  return (
    <span className="word-reveal" aria-label={children}>
      {children.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="reveal-word"
          aria-hidden="true"
          initial={{ color: "var(--muted)" }}
          whileInView={{ color: "var(--foreground)" }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.35, delay: i * 0.035 }}
        >
          {word}
          {i < children.split(" ").length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  )
}
function StatusLine() {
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
    const id = window.setInterval(update, 60000)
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

export function PortfolioClient() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("ABOUT"),
    [copied, setCopied] = useState(false),
    [preview, setPreview] = useState<{
      project: (typeof projects)[number]
      x: number
      y: number
    } | null>(null)
  const shellRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll(),
    progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30 }),
    heroY = useTransform(progress, [0, 0.22], [0, -80])

  useEffect(() => {
    const saved = window.localStorage.getItem("heet-theme")
    if (saved && !window.localStorage.getItem("theme")) {
      setTheme(saved)
    }
  }, [setTheme])

  const isDark = mounted ? resolvedTheme === "dark" : false

  useEffect(() => {
    const ids = ["about", "work", "values", "background", "contact"]
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && setActive(entry.target.id.toUpperCase())
        ),
      { rootMargin: "-35% 0px -55% 0px" }
    )
    ids.forEach(
      (id) =>
        document.getElementById(id) && obs.observe(document.getElementById(id)!)
    )
    return () => obs.disconnect()
  }, [])
  const copyEmail = async () => {
    await navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }
  return (
    <main ref={shellRef} className="editorial-shell" id="top">
      <motion.div className="progress-line" style={{ scaleX: progress }} />
      <div className="section-marker">
        <span>
          0{sections.indexOf(active as (typeof sections)[number]) + 1}
        </span>
        <span>{active}</span>
      </div>
      {preview && (
        <motion.div
          className="cursor-preview"
          style={{ left: preview.x, top: preview.y }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <small>
            {preview.project.year} / {preview.project.type}
          </small>
          <strong>{preview.project.title}</strong>
          <span>{preview.project.tags.join(" · ")}</span>
          <em>CASE STUDY ↗</em>
        </motion.div>
      )}
      <header className="editorial-header">
        <button
          className="editorial-logo"
          onClick={() => scrollTo("top")}
          aria-label="Back to top"
        >
          HV<span>.</span>
        </button>
        <nav
          className={open ? "editorial-nav is-open" : "editorial-nav"}
          aria-label="Main navigation"
        >
          {navigation.map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)}>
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
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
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
              <button className="text-link" onClick={() => scrollTo("work")}>
                Explore work <ArrowDownRight size={18} />
              </button>
              <button
                className="secondary-link"
                onClick={() => scrollTo("contact")}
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
      <section id="about" className="editorial-about editorial-section">
        <div className="section-kicker">
          <span>(01)</span>
          <span>About the approach</span>
        </div>
        <div className="about-grid">
          <p className="about-lede">
            <Words>
              I build digital products that are useful, clear, and made to last.
            </Words>
          </p>
          <div className="about-copy">
            <p>
              <Words>
                From academic systems to community platforms, I turn complex
                requirements into focused experiences.
              </Words>
            </p>
            <p>
              My work sits between product thinking, thoughtful interfaces, and
              reliable full-stack engineering.
            </p>
            <p className="availability-note">
              <span className="status-pulse" /> {profile.availability}
            </p>
          </div>
        </div>
      </section>
      <section id="work" className="editorial-work editorial-section">
        <div className="section-kicker">
          <span>(02)</span>
          <span>Selected work</span>
          <span className="section-count">
            {String(projects.length).padStart(2, "0")} projects
          </span>
        </div>
        <div className="editorial-projects">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="editorial-project"
              tabIndex={0}
              onPointerMove={(e) =>
                setPreview({
                  x: Math.min(e.clientX + 24, window.innerWidth - 270),
                  y: Math.min(e.clientY + 24, window.innerHeight - 190),
                  project,
                })
              }
              onPointerLeave={() => setPreview(null)}
              onFocus={() =>
                setPreview({
                  x: window.innerWidth * 0.55,
                  y: window.innerHeight * 0.45,
                  project,
                })
              }
              onBlur={() => setPreview(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.65, delay: i * 0.06 }}
            >
              <div className={`project-visual visual-${i + 1}`}>
                <span>0{i + 1}</span>
                <div className="visual-type">{project.title}</div>
                <div className="visual-grid" />
              </div>
              <div className="project-copy">
                <div className="project-topline">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <p className="project-outcome">
                  <b>Outcome</b> {project.outcome}
                </p>
                <div className="project-bottom">
                  <span>
                    {project.role} · {project.tags.join(" / ")}
                  </span>
                  <div className="project-links">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live site`}
                    >
                      Live <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} GitHub repository`}
                    >
                      GitHub <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section id="values" className="editorial-values editorial-section">
        <div className="section-kicker">
          <span>(03)</span>
          <span>Tools I use</span>
        </div>
        <div className="values-grid">
          <p className="values-lede">
            <Words>Good work is a balance of precision and curiosity.</Words>
          </p>
          <div className="skill-columns">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <p>{group.label}</p>
                {group.items.map((skill, i) => (
                  <div className="skill-line" key={skill} tabIndex={0}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <strong>{skill}</strong>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="background"
        className="editorial-background editorial-section"
      >
        <div className="section-kicker">
          <span>(04)</span>
          <span>Background</span>
        </div>
        <div className="background-list">
          {experience.map((item) => (
            <div className="background-row" key={item.year}>
              <span>{item.year}</span>
              <strong>{item.role}</strong>
              <span>{item.place}</span>
            </div>
          ))}
        </div>
        <div className="proof-row">
          <span>Built with</span>
          <strong>Next.js · React · TypeScript · AI</strong>
          <span>Delivered with care</span>
        </div>
      </section>
      <section id="contact" className="editorial-contact editorial-section">
        <div className="section-kicker">
          <span>(05)</span>
          <span>Get in touch</span>
        </div>
        <StatusLine />
        <h2>
          Let&apos;s make
          <br />
          <i>something good.</i>
        </h2>
        <div className="contact-actions">
          <a className="contact-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={24} />
          </a>
          <button className="copy-email" onClick={copyEmail}>
            {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <footer>
          {contactLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
          <span>{footer}</span>
        </footer>
      </section>
    </main>
  )
}
