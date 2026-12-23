// Scroll choreography. Loaded after first paint; the page is complete without it.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScroll() {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Only elements still below the fold animate, so nothing on screen flickers.
    const below = gsap.utils.toArray('[data-rise]').filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92)
    gsap.set(below, { y: 56, rotateX: 14, opacity: 0, transformPerspective: 1100, transformOrigin: '50% 100%' })
    ScrollTrigger.batch(below, {
      start: 'top 94%', once: true,
      onEnter: (els) => gsap.to(els, { y: 0, rotateX: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true, clearProps: 'transform' }),
    })
    gsap.utils.toArray('[data-parallax]').forEach((el) =>
      gsap.to(el, { y: Number(el.dataset.parallax), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: 0.4 } }))
  })
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => mm.revert()
}
