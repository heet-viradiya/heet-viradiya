'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contactLinks, experience, profile, projects, skills } from './data'

function OrbitalMark() {
  return <div className="orbital-mark" aria-hidden="true"><span /><span /><span /></div>
}

export function PortfolioClient() {
  const [open, setOpen] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down')
  const shellRef = useRef<HTMLElement>(null)
  const lastScrollY = useRef(0)
  const scrollTick = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => {
      if (scrollTick.current) return
      scrollTick.current = window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        const delta = currentY - lastScrollY.current
        if (Math.abs(delta) > 2) {
          setScrollDirection(delta < 0 ? 'up' : 'down')
          shellRef.current?.style.setProperty('--scroll-drift', `${Math.max(-1, Math.min(1, delta / 18))}`)
          lastScrollY.current = currentY
        }
        scrollTick.current = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const shell = shellRef.current
    if (!shell || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onMove = (event: PointerEvent) => {
      shell.style.setProperty('--pointer-x', `${event.clientX}px`)
      shell.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const magnetic = (event: React.PointerEvent<HTMLElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--mx', `${(event.clientX - (rect.left + rect.width / 2)) * 0.12}px`)
    target.style.setProperty('--my', `${(event.clientY - (rect.top + rect.height / 2)) * 0.12}px`)
  }
  const resetMagnetic = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--mx', '0px')
    event.currentTarget.style.setProperty('--my', '0px')
  }
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 30 })
  const heroY = useTransform(smoothProgress, [0, 0.25], [0, -90])

  return (
    <main ref={shellRef} className={`site-shell scroll-direction-${scrollDirection}`}>
      <motion.div className="progress-line" style={{ scaleX: smoothProgress }} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Heet Viradiya home"><OrbitalMark /><span>HV<span className="accent">/</span>26</span></a>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#work" onClick={() => setOpen(false)}>Work</a><a href="#about" onClick={() => setOpen(false)}>About</a><a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={21} /> : <Menu size={21} />}</button>
      </header>

      <section id="top" className="hero-section section-pad">
        <motion.div className="hero-copy" style={{ y: heroY }}>
          <p className="eyebrow reveal">Full-Stack Developer <span className="accent">+</span> Product Builder</p>
          <h1 className="hero-title">Interfaces<br /><em>with intent.</em></h1>
          <div className="hero-bottom"><p className="hero-description">{profile.intro}</p><a href="#work" className="circle-link magnetic" onPointerMove={magnetic} onPointerLeave={resetMagnetic} aria-label="Scroll to selected work"><ArrowDownRight size={25} /></a></div>
        </motion.div>
        <div className="hero-index mono">01 <span>/</span> 04</div>
      </section>

      <section className="manifesto-section section-pad" id="about">
        <div className="section-label mono">( A little context )</div>
        <div className="manifesto"><p className="kinetic-line">I care about the space where <span className="muted">clarity</span> meets character.</p><p className="indent kinetic-line">Digital experiences should feel <span className="accent-text">considered</span> — not decorated.</p></div>
        <div className="manifesto-foot"><span>Scroll to explore</span><span className="rule" /><span className="mono">02</span></div>
      </section>

      <div className="scroll-signal" aria-hidden="true"><span>BUILD WITH INTENT</span><span>BUILD WITH INTENT</span><span>BUILD WITH INTENT</span><span>BUILD WITH INTENT</span></div>

      <section className="skills-section section-pad">
        <div className="section-label mono">( What I bring )</div>
        <div className="skills-layout"><div className="skills-heading"><span className="giant-number">{String(skills.length).padStart(2, '0')}</span><p>tools, instincts,<br />and a little magic.</p></div><div className="skill-list">{skills.map((skill, i) => <motion.div key={skill} className="skill-row" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}><span className="mono">0{i + 1}</span><span>{skill}</span><ArrowUpRight size={17} /></motion.div>)}</div></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="work-heading"><div className="section-label mono">( Selected work )</div><span className="mono">03 <span>/</span> 04</span></div>
        <div className="project-list">{projects.map((project, i) => <motion.article className="project-item" key={project.title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: .6 }}><div className="project-art"><div className={'project-orbit orbit-' + i}><span>{String(i + 1).padStart(2, '0')}</span></div></div><div className="project-info"><div><p className="eyebrow">{project.type} · {project.year}</p><h2>{project.title}</h2><p className="project-description">{project.description}</p></div><div className="project-meta"><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={'View ' + project.title}><ArrowUpRight size={22} /></a></div></div></motion.article>)}</div>
      </section>

      <section className="experience-section section-pad"><div className="section-label mono">( The path so far )</div><div className="experience-list">{experience.map(item => <div className="experience-row" key={item.year}><span className="mono">{item.year}</span><strong>{item.role}</strong><span>{item.place}</span></div>)}</div></section>

      <section className="contact-section section-pad" id="contact"><div className="contact-top"><div className="section-label mono">( Let&apos;s make something )</div><span className="mono">04 <span>/</span> 04</span></div><h2>Have a good<br /><em>feeling?</em></h2><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={28} /></a><div className="contact-footer">{contactLinks.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<span className="mono">© 2026 HV</span></div></section>
    </main>
  )
}
