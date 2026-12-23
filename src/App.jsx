import { useEffect } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import { site } from './data/site'
import { whenIdle } from './lib/idle'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'

const features = () => import('./lib/features').then((m) => m.default)

export default function App() {
  useEffect(() => {
    let revert, alive = true
    whenIdle(async () => { const { initScroll } = await import('./lib/anim'); if (alive) revert = initScroll() })
    return () => { alive = false; revert?.() }
  }, [])
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#projects">Skip to projects</a>
        <Header />
        <main>
          <Hero />
          <Projects />
          <Experience />
          <About />
          <Contact />
        </main>
        <footer className="foot wrap">
          <p>© 2026 {site.name}</p>
          <a href="#top">Back to top</a>
        </footer>
      </MotionConfig>
    </LazyMotion>
  )
}
