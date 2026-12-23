import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { site } from '../data/site'
import { Icon } from './Icon'

const NAV = [['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hover, setHover] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null), panel = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id)
    }), { rootMargin: '-45% 0px -50% 0px' })
    ;['top', ...NAV.map(([id]) => id), 'experience'].forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll()
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector('button')?.focus()
    const key = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
      if (e.key !== 'Tab' || !panel.current) return
      const f = [...panel.current.querySelectorAll('a, button')]
      const edge = e.shiftKey ? f[0] : f[f.length - 1]
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus() }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])

  const cv = site.cv && <a className="btn btn--primary btn--sm" href={site.cv} download>Download CV</a>
  return (
    <header className={`head ${scrolled ? 'is-scrolled' : ''}`}>
      <span className="progress" aria-hidden="true" />
      <div className="wrap head__in">
        <a className="wordmark" href="#top">Nafiz Imtiaz</a>
        <nav className="head__nav" aria-label="Main" onPointerLeave={() => setHover('')}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onPointerEnter={() => setHover(id)}>
              {(hover || active) === id && <m.span layoutId="nav-pill" className="head__pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span>{label}</span>
            </a>
          ))}
          {cv}
        </nav>
        <button ref={toggle} type="button" className="head__menu" aria-expanded={open} aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" size={22} /></button>
      </div>
      <AnimatePresence>
        {open && (
          <m.div key="menu" ref={panel} className="menu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ opacity: 0, rotateX: -35, y: -20 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, rotateX: -25, y: -14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }} style={{ transformPerspective: 900, originY: 0 }}>
            <button type="button" className="menu__close" onClick={() => { setOpen(false); toggle.current?.focus() }}><Icon name="close" size={20} /> Close</button>
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
            {cv}
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
