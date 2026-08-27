'use client'

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { contactLinks, experience, profile, projects, skills } from './data'

function Words({ children }: { children: string }) {
  return <span className="word-reveal" aria-label={children}>{children.split(' ').map((word, i) => <motion.span key={`${word}-${i}`} className="reveal-word" aria-hidden="true" initial={{ color: 'var(--muted)' }} whileInView={{ color: 'var(--foreground)' }} viewport={{ once: false, amount: 0.7 }} transition={{ duration: .35, delay: i * .035 }}>{word}{i < children.split(' ').length - 1 ? ' ' : ''}</motion.span>)}</span>
}

function StatusLine() {
  const [time, setTime] = useState('')
  useEffect(() => { const update = () => setTime(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date())); update(); const id = window.setInterval(update, 60000); return () => window.clearInterval(id) }, [])
  return <div className="status-line"><span className="status-pulse" /> OPEN TO BUILDING USEFUL PRODUCTS <span>{profile.location.toUpperCase()}</span><span>LOCAL TIME {time}</span></div>
}

export function PortfolioClient() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [active, setActive] = useState('ABOUT')
  const [preview, setPreview] = useState<{ x: number; y: number; project: typeof projects[number] } | null>(null)
  const shellRef = useRef<HTMLElement>(null)
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30 })
  const heroY = useTransform(progress, [0, .22], [0, -80])
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const smoothX = useSpring(cursorX, { stiffness: 160, damping: 22 })
  const smoothY = useSpring(cursorY, { stiffness: 160, damping: 22 })
  const orbitSkills = useMemo(() => skills.slice(0, 8), [])

  useEffect(() => { const saved = window.localStorage.getItem('heet-theme'); const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; setDark(saved ? saved === 'dark' : prefersDark) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; window.localStorage.setItem('heet-theme', dark ? 'dark' : 'light') }, [dark])
  useEffect(() => { const ids = ['about', 'work', 'values', 'background', 'contact']; const obs = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id.toUpperCase()) }), { rootMargin: '-35% 0px -55% 0px' }); ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) }); return () => obs.disconnect() }, [])

  return <main ref={shellRef} className="editorial-shell">
    <motion.div className="progress-line" style={{ scaleX: progress }} />
    <motion.div className="section-marker" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span>0{['ABOUT','WORK','VALUES','BACKGROUND','CONTACT'].indexOf(active) + 1}</span><span className="marker-wipe">{active}</span></motion.div>
    {preview && <motion.div className="cursor-preview" style={{ x: smoothX, y: smoothY }} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }}><small>{preview.project.year} / {preview.project.type}</small><strong>{preview.project.title}</strong><span>{preview.project.tags.join(' · ')}</span><em>VIEW PROJECT ↗</em></motion.div>}
    <header className="editorial-header"><a href="#top" className="editorial-logo" aria-label="Heet Viradiya home">HV<span>.</span></a><nav className={open ? 'editorial-nav is-open' : 'editorial-nav'} aria-label="Main navigation">{[['work','Work'],['about','About'],['contact','Contact']].map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav><div className="header-actions"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}><span className="theme-dot" /> {dark ? 'Light' : 'Dark'}</button><button className="editorial-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={20} /> : <Menu size={20} />}</button></div></header>

    <section id="top" className="editorial-hero"><motion.div className="editorial-hero-copy" style={{ y: heroY }}><p className="eyebrow">Portfolio / 2026</p><h1>Heet<br /><i>Viradiya</i></h1><div className="hero-intro"><p>{profile.intro}</p><a href="#work" className="text-link">Explore work <ArrowDownRight size={18} /></a></div><div className="hero-orbit" aria-hidden="true">{orbitSkills.map((skill, i) => <span key={skill} style={{ ['--i' as string]: i }}>{skill}</span>)}</div></motion.div><div className="hero-aside"><span>Full-stack developer<br />& product builder</span><span>{profile.location}</span></div></section>

    <section id="about" className="editorial-about editorial-section"><div className="section-kicker"><span>(01)</span><span>About the approach</span></div><div className="about-grid"><p className="about-lede"><Words>I build digital products that are useful, clear, and made to last.</Words></p><div className="about-copy"><p><Words>From academic systems to community platforms, I turn complex requirements into focused experiences.</Words></p><p>My work sits between product thinking, thoughtful interfaces, and reliable full-stack engineering.</p></div></div></section>

    <section id="work" className="editorial-work editorial-section"><div className="section-kicker"><span>(02)</span><span>Selected work</span><span className="section-count">{String(projects.length).padStart(2, '0')} projects</span></div><div className="editorial-projects">{projects.map((project, i) => <motion.article key={project.title} className="editorial-project" tabIndex={0} onPointerMove={e => { cursorX.set(e.clientX + 24); cursorY.set(e.clientY + 24); setPreview({ x: e.clientX, y: e.clientY, project }) }} onPointerLeave={() => setPreview(null)} onFocus={() => setPreview({ x: window.innerWidth * .65, y: window.innerHeight * .45, project })} onBlur={() => setPreview(null)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: .65, delay: i * .06 }}><div className={`project-visual visual-${i + 1}`}><span>0{i + 1}</span><div className="visual-type">{project.title}</div><div className="visual-grid" /></div><div className="project-copy"><div className="project-topline"><span>{project.type}</span><span>{project.year}</span></div><h2>{project.title}</h2><p>{project.description}</p><div className="project-bottom"><span>{project.tags.join(' / ')}</span><ArrowUpRight size={18} /></div></div></motion.article>)}</div></section>

    <section id="values" className="editorial-values editorial-section"><div className="section-kicker"><span>(03)</span><span>What I bring</span></div><div className="values-grid"><p className="values-lede"><Words>Good work is a balance of precision and curiosity.</Words></p><div className="skill-columns">{skills.map((skill, i) => <div className="skill-line" key={skill} tabIndex={0}><span>{String(i + 1).padStart(2, '0')}</span><strong>{skill}</strong></div>)}</div></div></section>

    <section id="background" className="editorial-background editorial-section"><div className="section-kicker"><span>(04)</span><span>Background</span></div><div className="background-list">{experience.map(item => <div className="background-row" key={item.year}><span>{item.year}</span><strong>{item.role}</strong><span>{item.place}</span></div>)}</div></section>

    <section id="contact" className="editorial-contact editorial-section"><div className="section-kicker"><span>(05)</span><span>Get in touch</span></div><StatusLine /><h2>Let&apos;s make<br /><i>something good.</i></h2><a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={24} /></a><footer>{contactLinks.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<span>© 2026 Heet Viradiya</span></footer></section>
  </main>
}
