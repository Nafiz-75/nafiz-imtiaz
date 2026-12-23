import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import projects from 'virtual:projects'
import { site, toolkit } from '../data/site'
import { useSite } from '../lib/ctx'
import { Icon } from './Icon'

export const ext = { target: '_blank', rel: 'noopener noreferrer' }

export function Status({ children = 'Open to analyst roles' }) {
  return <p className="status"><i aria-hidden="true" />{children}</p>
}

export function Art({ name, className = '', alt = '', w, h, eager }) {
  const { asset } = useSite()
  return <img className={className} src={asset(`img/art/${name}.webp`)} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

/* Tilt, after Motion Primitives' <Tilt> (21st.dev #1448). Mouse only; static on touch. */
export function Tilt({ children, className = '', max = 5 }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const spring = { stiffness: 160, damping: 18, mass: 0.4 }
  const rx = useTransform(useSpring(y, spring), [-0.5, 0.5], [max, -max])
  const ry = useTransform(useSpring(x, spring), [-0.5, 0.5], [-max, max])
  const transform = useMotionTemplate`perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5)
  }
  return <m.div className={className} style={{ transform }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</m.div>
}

/* Copy with swapped icon, after Watermelon UI "copy-confirm" (MIT). */
export function CopyButton({ value }) {
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('done') } catch { setState('fail') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2200)
  }
  return (
    <span className="copy">
      <m.button type="button" onClick={copy} whileTap={{ scale: 0.88 }} aria-label="Copy email address">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span key={state} initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.3 }}>
            <Icon name={state === 'done' ? 'check' : 'copy'} size={28} />
          </m.span>
        </AnimatePresence>
      </m.button>
      <span className={`copy__tip ${state !== 'idle' ? 'is-on' : ''}`} role="status">{state === 'done' ? 'Copied' : state === 'fail' ? 'Select and copy' : ''}</span>
    </span>
  )
}

export function ProjectCard({ p, compact }) {
  const { asset } = useSite()
  const live = p.status === 'published'
  return (
    // Previews are deliberately inert: no hover lift, focus stop or click target.
    <article className={`pcard pcard--${p.theme} ${compact ? 'pcard--compact' : ''} ${live ? 'pcard--live' : ''}`} data-rise>
      <div className="pcard__art"><img src={asset(p.cover)} alt={p.coverAlt} width="1030" height="506" loading="lazy" decoding="async" /></div>
      <div className="pcard__body">
        <h3>{live ? <a href={asset(`projects/${p.slug}/`)}>{p.title}</a> : p.title}</h3>
        <p className="pcard__tool">{p.label}</p>
        {!compact && <p className="pcard__q">{live ? p.finding : p.question}</p>}
        <p className="pcard__state">{live ? 'Read case study →' : p.status === 'in-progress' ? 'In progress' : 'Coming soon'}</p>
      </div>
    </article>
  )
}
export { projects }

export function ToolCards() {
  return (
    <>
      <ul className="tk">
        {toolkit.main.map((t) => (
          <li key={t.name} data-rise>
            <Tilt className="tk__card">
              <Art name={t.art} className="tk__art" />
              <div><h3>{t.name}</h3><p>{t.text}</p></div>
            </Tilt>
          </li>
        ))}
      </ul>
      <ul className="tk-more">
        {toolkit.more.map((t) => (
          <li key={t.name} data-rise><Icon name={t.icon} size={40} /><div><h3>{t.name}</h3><p>{t.text}</p></div></li>
        ))}
      </ul>
    </>
  )
}

const PLATFORMS = [
  { name: 'Tableau Public', icon: 'tableau', href: site.tableau, text: 'Dashboards' },
  { name: 'Maven Analytics', icon: 'maven', href: site.maven, text: 'Portfolio' },
  { name: 'GitHub', icon: 'github', href: site.github, text: 'Code' },
  { name: 'LinkedIn', icon: 'linkedin', href: site.linkedin, text: 'Profile' },
]
export function Platforms() {
  return (
    <section className="block" aria-labelledby="platforms-t">
      <h2 className="h2" id="platforms-t">Find my published work<span>.</span></h2>
      <ul className="plat">
        {PLATFORMS.map((p) => (
          <li key={p.name} data-rise>
            <a href={p.href} {...ext} className={`plat__a plat__a--${p.icon}`}>
              <Icon name={p.icon} size={34} />
              <span><b>{p.name}</b><small>{p.text}</small></span>
              <Icon name="out" size={20} className="plat__go" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
