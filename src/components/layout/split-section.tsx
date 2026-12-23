import { useTranslation } from 'react-i18next'
import { punctuation } from '../../i18n/config'
import type { ReactNode } from 'react'
import { useSectionReveal } from '../../sections/use-section-reveal'

type SplitSectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function SplitSection({ id, title, children }: SplitSectionProps) {
  const { i18n } = useTranslation()
  const section = useSectionReveal(id, 'h2, li, details')
  return (
    <section
      ref={section}
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="mx-auto grid w-[86%] max-w-257.5 scroll-mt-24 gap-y-8 md:grid-cols-[35%_1fr] md:gap-x-[4%] min-[68.75rem]:grid-cols-[42%_1fr] border-t border-line py-13.5 md:py-16.5 lg:py-22.5"
    >
      <h2
        id={`${id}-title`}
        className="text-section leading-[1.05] font-bold tracking-display text-balance md:max-w-[11ch]"
      >
        {title}
        <span className="text-youtube">{punctuation(i18n.language)}</span>
      </h2>
      {children}
    </section>
  )
}
