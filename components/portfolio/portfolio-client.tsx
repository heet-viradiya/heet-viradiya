'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contactLinks, experience, profile, projects, skills } from './data'

function WordReveal({ children, className = '' }: { children: string; className?: string }) {
  return <span className={`word-reveal ${className}`}>{children.split(' ').map((word, index) => <motion.span key={`${word}-${index}`} className="reveal-word" initial={{ color: 'var(--muted)' }} whileInView={{ color: 'var(--foreground)' }} viewport={{ once: false, amount: .65 }} transition={{ duration: .45, delay: index * .045, ease: 'easeOut' }}>{word}{index < children.split(' ').length - 1 ? ' ' : ''}</motion.span>)}</span>
}

export function PortfolioClient() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30 })
  const heroY = useTransform(progress, [0, 0.22], [0, -80])

  return (
    <main className="editorial-shell">
      <motion.div className="progress-line" style={{ scaleX: progress }} />
      <header className="editorial-header">
        <a href="#top" className="editorial-logo" aria-label="Heet Viradiya home">HV<span>.</span></a>
        <nav className={open ? 'editorial-nav is-open' : 'editorial-nav'} aria-label="Main navigation">
          <a href="#work" onClick={() => setOpen(false)}>Work</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}><span className="theme-dot" /> {dark ? 'Light' : 'Dark'}</button><button className="editorial-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={20} /> : <Menu size={20} />}</button></div>
      </header>

      <section id="top" className="editorial-hero">
        <motion.div className="editorial-hero-copy" style={{ y: heroY }}>
          <p className="eyebrow">Portfolio / 2026</p>
          <h1>Heet<br /><i>Viradiya</i></h1>
          <div className="hero-intro"><p>{profile.intro}</p><a href="#work" className="text-link">Explore work <ArrowDownRight size={18} /></a></div>
        </motion.div>
        <div className="hero-aside"><span>Full-stack developer<br />& product builder</span><span>{profile.location}</span></div>
      </section>

      <section id="about" className="editorial-about editorial-section">
        <div className="section-kicker"><span>(01)</span><span>About the approach</span></div>
        <div className="about-grid"><p className="about-lede"><WordReveal>I build digital products that are useful, clear, and made to last.</WordReveal></p><div className="about-copy"><p>From academic systems to community platforms, I turn complex requirements into focused experiences.</p><p>My work sits between product thinking, thoughtful interfaces, and reliable full-stack engineering.</p></div></div>
      </section>

      <section id="work" className="editorial-work editorial-section">
        <div className="section-kicker"><span>(02)</span><span>Selected work</span><span className="section-count">{String(projects.length).padStart(2, '0')} projects</span></div>
        <div className="editorial-projects">{projects.map((project, i) => <motion.article key={project.title} className="editorial-project" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: .65, delay: i * .06 }}><div className={`project-visual visual-${i + 1}`}><span>0{i + 1}</span><div className="visual-type">{project.title}</div></div><div className="project-copy"><div className="project-topline"><span>{project.type}</span><span>{project.year}</span></div><h2>{project.title}</h2><p>{project.description}</p><div className="project-bottom"><span>{project.tags.join(' / ')}</span><ArrowUpRight size={18} /></div></div></motion.article>)}</div>
      </section>

      <section className="editorial-values editorial-section">
        <div className="section-kicker"><span>(03)</span><span>What I bring</span></div>
        <div className="values-grid"><p className="values-lede"><WordReveal>Good work is a balance of precision and curiosity.</WordReveal></p><div className="skill-columns">{skills.map((skill, i) => <div className="skill-line" key={skill}><span>{String(i + 1).padStart(2, '0')}</span><strong>{skill}</strong></div>)}</div></div>
      </section>

      <section className="editorial-background editorial-section">
        <div className="section-kicker"><span>(04)</span><span>Background</span></div>
        <div className="background-list">{experience.map(item => <div className="background-row" key={item.year}><span>{item.year}</span><strong>{item.role}</strong><span>{item.place}</span></div>)}</div>
      </section>

      <section id="contact" className="editorial-contact editorial-section"><div className="section-kicker"><span>(05)</span><span>Get in touch</span></div><h2>Let&apos;s make<br /><i>something good.</i></h2><a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={24} /></a><footer>{contactLinks.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<span>© 2026 Heet Viradiya</span></footer></section>
    </main>
  )
}
