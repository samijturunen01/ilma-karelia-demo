import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

/**
 * Scroll reveals: adds `is-in` to every [data-reveal] element when it enters the viewport.
 * Positions come only from IntersectionObserver entries (no layout reads at start-up).
 * With reduced motion or without IntersectionObserver everything is shown at once.
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    if (!items.length) return
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}
