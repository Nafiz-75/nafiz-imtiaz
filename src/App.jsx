import { useEffect } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import { Ctx } from './lib/ctx'
import { whenIdle } from './lib/idle'
import { Footer, Header } from './components/Chrome'
import Home from './pages/Home'
import Work from './pages/Work'
import Experience from './pages/Experience'
import Profile from './pages/Profile'
import Contact from './pages/Contact'

const VIEWS = { home: Home, work: Work, experience: Experience, profile: Profile, contact: Contact }
const features = () => import('./lib/features').then((m) => m.default)

export default function App({ page = 'home', root = '' }) {
  const View = VIEWS[page] ?? Home
  useEffect(() => {
    let revert, alive = true
    whenIdle(async () => { const { initScroll } = await import('./lib/anim'); if (alive) revert = initScroll() })
    return () => { alive = false; revert?.() }
  }, [])
  return (
    <Ctx.Provider value={{ page, root }}>
      <LazyMotion features={features} strict>
        <MotionConfig reducedMotion="user">
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main"><View /></main>
          <Footer />
        </MotionConfig>
      </LazyMotion>
    </Ctx.Provider>
  )
}
