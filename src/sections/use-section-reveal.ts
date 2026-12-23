import { inView } from 'motion/react'
import { useEffect, useRef } from 'react'

export function useSectionReveal(id: string, selector: string) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    // In development Vite serves an empty root before the anchor exists.
    if (import.meta.env.DEV && location.hash === `#${id}`) {
      section.current?.scrollIntoView({ behavior: 'instant' })
    }
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return inView(section.current.querySelectorAll(selector), (element) => {
      element.classList.add('revealed')
    })
  }, [id, selector])

  return section
}
