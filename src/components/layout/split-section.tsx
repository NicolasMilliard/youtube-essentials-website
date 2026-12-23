import { inView } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'

type SplitSectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function SplitSection({ id, title, children }: SplitSectionProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    // In development Vite serves an empty root before the anchor exists.
    if (import.meta.env.DEV && location.hash === `#${id}`) {
      section.current?.scrollIntoView({ behavior: 'instant' })
    }
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return inView(section.current.querySelectorAll('h2, li, details'), (element) => {
      element.classList.add('revealed')
    })
  }, [id])

  return (
    <section
      ref={section}
      id={id}
      aria-labelledby={`${id}-title`}
      className="split-section mx-auto grid scroll-mt-24 gap-y-8 border-t border-line py-13.5 md:py-16.5 lg:py-22.5"
    >
      <h2 id={`${id}-title`} className="section-title font-bold text-balance">
        {title}
        <span className="text-youtube">.</span>
      </h2>
      {children}
    </section>
  )
}
