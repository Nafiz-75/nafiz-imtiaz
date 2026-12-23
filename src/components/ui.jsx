import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Icon } from './Icon'

export function Title({ children, id }) {
  return (
    <h2 className="title" id={id} data-title>
      {children.split(' ').map((w, i) => <span key={i}><span className="w"><span>{w}</span></span> </span>)}
    </h2>
  )
}

/* Tilt, after Motion Primitives' <Tilt> (21st.dev #1448). Mouse only; static on touch. */
export function Tilt({ children, className = '', max = 8 }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const spring = { stiffness: 180, damping: 18, mass: 0.4 }
  const rx = useTransform(useSpring(y, spring), [-0.5, 0.5], [max, -max])
  const ry = useTransform(useSpring(x, spring), [-0.5, 0.5], [-max, max])
  const transform = useMotionTemplate`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <m.div className={`tilt ${className}`} style={{ transform }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </m.div>
  )
}

/* Fluid tabs, after Watermelon UI "fluid-tabs" (MIT). */
export function FluidTabs({ items, value, onChange, label }) {
  return (
    <div className="ftabs" role="group" aria-label={label}>
      {items.map((t) => (
        <button key={t.id} type="button" className="ftabs__tab" aria-pressed={value === t.id} onClick={() => onChange(t.id)}>
          {value === t.id && <m.span layoutId="ftabs-pill" className="ftabs__pill" transition={{ type: 'spring', stiffness: 280, damping: 25, mass: 0.8 }} />}
          <span className="ftabs__label">{t.label}</span>
        </button>
      ))}
    </div>
  )
}

/* Copy button with per-letter swap, after Watermelon UI "copy-confirm" (MIT). */
export function CopyConfirm({ value }) {
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('done') } catch { setState('fail') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2200)
  }
  const text = { idle: 'Copy address', done: 'Copied', fail: 'Select and copy' }[state]
  return (
    <m.button type="button" className={`btn btn--ghost copy copy--${state}`} onClick={copy} whileTap={{ scale: 0.96 }} aria-label={text}>
      <Icon name={state === 'done' ? 'check' : 'copy'} />
      <span className="copy__text" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          {text.split('').map((ch, i) => (
            <m.span key={ch + i} initial={{ opacity: 0, y: 8, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.7 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.018 }}>
              {ch === ' ' ? '\u00A0' : ch}
            </m.span>
          ))}
        </AnimatePresence>
      </span>
      <span className="sr" role="status">{state === 'done' ? 'Email address copied' : ''}</span>
    </m.button>
  )
}

/* Contact dock, after Watermelon UI "dock" (MIT). */
export function Dock({ items }) {
  return (
    <ul className="dock">
      {items.map((it) => (
        <li key={it.label}>
          <m.a href={it.href} whileHover={{ y: -10, scale: 1.14 }} whileTap={{ scale: 0.94 }} whileFocus={{ y: -10, scale: 1.14 }} transition={{ type: 'spring', stiffness: 550, damping: 15 }}>
            <Icon name={it.icon} size={24} />
            <span>{it.label}</span>
          </m.a>
        </li>
      ))}
    </ul>
  )
}
