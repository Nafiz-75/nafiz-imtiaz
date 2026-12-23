import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { site } from '../data/site'
import { useSite } from '../lib/ctx'
import { Icon } from './Icon'

const NAV = [['work', 'Work'], ['experience', 'Experience'], ['profile', 'Profile']]
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export function Header() {
  const { page, to } = useSite()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null), panel = useRef(null)
  const current = (id) => (page === id ? 'page' : undefined)
  const close = () => { setOpen(false); toggle.current?.focus() }

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector('button')?.focus()
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab' || !panel.current) return
      const f = [...panel.current.querySelectorAll('a, button')]
      const edge = e.shiftKey ? f[0] : f[f.length - 1]
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus() }
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [open])

  return (
    <header className="head">
      <div className="wrap head__in">
        <a className="logo" href={to('home')} aria-label="Nafiz Imtiaz, home">ni<i>.</i></a>
        <nav className="head__nav" aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={to(id)} aria-current={current(id)}>{label}</a>)}
        </nav>
        <div className="head__end">
          <a className="pill pill--dark pill--sm" href={to('contact')} aria-current={current('contact')}>Contact <Icon name="out" size={16} /></a>
          <button ref={toggle} type="button" className="head__menu" aria-expanded={open} aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" size={22} /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.div key="menu" ref={panel} className="menu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ opacity: 0, y: -18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
            <button type="button" className="menu__close" onClick={close}><Icon name="close" size={20} /> Close</button>
            {[['home', 'Home'], ...NAV, ['contact', 'Contact']].map(([id, label]) => <a key={id} href={to(id)} aria-current={current(id)}>{label}</a>)}
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  const { page, to } = useSite()
  if (page === 'contact') {
    return (
      <footer className="foot">
        <div className="wrap foot__in">
          <p className="foot__copy">© {site.name}</p>
          <a className="foot__home" href={to('home')}>Back to home <Icon name="out" size={20} /></a>
        </div>
      </footer>
    )
  }
  return (
    <footer className={`foot ${page === 'home' || page === 'work' ? 'foot--big' : ''}`}>
      <div className="wrap foot__in">
        <p className="foot__title">Let’s connect<span>.</span></p>
        <ul className="foot__links">
          <li><a href={`mailto:${site.email}`}><Icon name="mail" size={24} /> {site.email}</a></li>
          <li><a href={site.linkedin} {...ext}><Icon name="linkedin" size={24} /> LinkedIn <Icon name="out" size={16} /></a></li>
          <li><a href={site.github} {...ext}><Icon name="github" size={24} /> GitHub <Icon name="out" size={16} /></a></li>
        </ul>
      </div>
    </footer>
  )
}
