import { useEffect, useRef, useState } from 'react'
import { m } from 'motion/react'
import { hero } from '../data/site'
import { reducedMotion, whenIdle } from '../lib/idle'
import { FluidTabs } from './ui'
import { Icon } from './Icon'

export default function Hero() {
  const canvas = useRef(null), scene = useRef(null), view = useRef('sales')
  const [active, setActive] = useState('sales')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    // three.js arrives after first paint so it never delays the text.
    whenIdle(async () => {
      try {
        const { createDataScene } = await import('../gl/data-scene')
        if (!alive) return
        scene.current = createDataScene(canvas.current, { reduced: reducedMotion(), initial: view.current })
        setReady(true)
      } catch { /* no WebGL: the illustration below stays */ }
    })
    return () => { alive = false; scene.current?.dispose(); scene.current = null }
  }, [])

  const pick = (id) => { view.current = id; setActive(id); scene.current?.setForm(id) }

  return (
    <section className="hero" id="top">
      <div className="wrap hero__in">
        <div className="hero__copy">
          <p className="chip"><img src="img/portrait-cut-640.webp" alt="" width="36" height="36" /> CSE graduate · UI/UX designer in travel tech</p>
          <h1>{hero.headline.map((l, i) => <span className="line" key={l}><span style={{ '--i': i }}>{l} </span></span>)}</h1>
          <p className="hero__intro">{hero.intro}</p>
          <div className="row">
            <a className="btn btn--primary" href="#projects">Explore projects <Icon name="down" /></a>
            <a className="btn btn--ghost" href="#contact">Contact me <Icon name="arrow" /></a>
          </div>
        </div>
        <div className="hero__stage">
          <div className="hero__scene" data-hero-scene>
            <img className={`hero__poster ${ready ? 'is-gone' : ''}`} src="projects/retail-sales/preview.svg" alt="" width="1600" height="1000" />
            <canvas ref={canvas} className={ready ? 'is-on' : ''} aria-hidden="true" />
          </div>
          <FluidTabs items={hero.views} value={active} onChange={pick} label="Change the 3D illustration" />
          <m.p key={active} className="hero__note" initial={ready ? { opacity: 0, y: 6 } : false} animate={{ opacity: 1, y: 0 }}>
            {hero.views.find((v) => v.id === active).note} · Concept illustration, no real data
          </m.p>
        </div>
      </div>
    </section>
  )
}
