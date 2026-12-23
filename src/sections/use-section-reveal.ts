import { useEffect, useRef } from 'react'

export function useSectionReveal(id: string, selector: string) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    // In development Vite serves an empty root before the anchor exists.
    if (import.meta.env.DEV && location.hash === `#${id}`) {
      section.current?.scrollIntoView({ behavior: 'instant' })
    }
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Stagger only elements entering together, never a row reached later.
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue
          observer.unobserve(target)
          target.style.setProperty('--reveal-delay', `${delay}ms`)
          target.classList.add('revealed')
          delay = Math.min(delay + 45, 135)
        }
      },
      { rootMargin: '0px 0px 16px' },
    )
    section.current.querySelectorAll(selector).forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [id, selector])

  return section
}
