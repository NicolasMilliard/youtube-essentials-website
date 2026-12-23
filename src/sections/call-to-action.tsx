import { punctuation } from '../i18n/config'
import { useTranslation } from 'react-i18next'
import { StoreButtons } from '../components/store-button'
import { useSectionReveal } from './use-section-reveal'

export function CallToAction() {
  const { t, i18n } = useTranslation()
  const section = useSectionReveal('install', 'h2, .stores, p')
  return (
    <section
      id="install"
      ref={section}
      aria-labelledby="install-title"
      className="scroll-mt-24 bg-muted py-16 text-center md:py-23"
    >
      <h2
        id="install-title"
        className="px-3 text-section leading-[1.05] font-bold tracking-display text-balance max-[30rem]:text-[clamp(2rem,9vw,2.4rem)]"
      >
        {t('cta.title')}
        <span className="text-youtube">{punctuation(i18n.language)}</span>
      </h2>
      <StoreButtons />
      <p className="mt-5 px-4 text-sm tracking-tight text-balance text-secondary sm:text-base">
        {t('cta.description')}
      </p>
    </section>
  )
}
