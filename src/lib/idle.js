export const whenIdle = (fn) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200)
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
