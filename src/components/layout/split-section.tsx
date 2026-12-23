import type { ReactNode } from 'react'
import { useSectionReveal } from '../../sections/use-section-reveal'

type SplitSectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function SplitSection({ id, title, children }: SplitSectionProps) {
  const section = useSectionReveal(id, 'h2, li, details')
  return (
    <section
      ref={section}
      id={id}
      tabIndex={-1}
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
