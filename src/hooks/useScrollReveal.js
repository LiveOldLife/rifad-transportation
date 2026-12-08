import { useEffect } from 'react'

// Adds the `is-visible` class to every `.reveal` element when it enters
// the viewport. Used for subtle scroll-triggered animations across the site.
// Includes a fallback timeout so content is always shown even if the
// IntersectionObserver doesn't fire (some headless/older browsers).
export function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (els.length === 0) return

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    els.forEach((el) => observer.observe(el))

    // Safety fallback: after 1.8s, force-reveal anything still hidden so
    // content is never permanently invisible if IntersectionObserver failed.
    const fallback = setTimeout(() => {
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          el.classList.add('is-visible')
        }
      })
    }, 1800)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])
}
