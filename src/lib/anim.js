// Scroll choreography. Loaded after first paint; the page is complete without it.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScroll() {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Only animate what is still below the fold, so nothing on screen flickers.
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9
    const all = (s) => gsap.utils.toArray(s).filter(below)

    all('[data-title]').forEach((el) =>
      gsap.from(el.querySelectorAll('.w > span'), {
        yPercent: 110, rotateX: -70, duration: 0.9, ease: 'power4.out', stagger: 0.07,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }))
    all('[data-rise]').forEach((el) =>
      gsap.fromTo(el,
        { y: 70, rotateX: 22, z: -110, opacity: 0.3, transformPerspective: 1100, transformOrigin: '50% 100%' },
        { y: 0, rotateX: 0, z: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 80%', scrub: 0.5 } }))
    gsap.utils.toArray('[data-draw]').forEach((el) =>
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 75%', end: 'bottom 60%', scrub: 0.4 } }))
    gsap.utils.toArray('[data-depth]').forEach((el) =>
      gsap.fromTo(el, { y: Number(el.dataset.depth) }, { y: -Number(el.dataset.depth), ease: 'none', scrollTrigger: { trigger: el.closest('section'), scrub: 0.6 } }))
    gsap.to('[data-hero-scene]', { yPercent: 14, scale: 0.94, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
  })
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => mm.revert()
}
