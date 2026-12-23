import { punctuation } from '../i18n/config'
import { SkipLink } from '../components/skip-link'
import { useTranslation } from 'react-i18next'
import { StoreButtons } from '../components/store-button'
import { Demo } from '../demo/demo'

export function Hero() {
  const { t, i18n } = useTranslation()
  const facts: string[] = t('facts', { returnObjects: true })
  return (
    <section className="hero pt-13.5 text-center md:pt-[clamp(4.125rem,5vw,5.75rem)]">
      <h1 className="mx-auto max-w-[13ch] px-3 text-hero-mobile leading-none font-bold tracking-display text-balance md:max-w-none md:text-hero">
        {t('title')}
        <span className="text-youtube motion-safe:inline-block motion-safe:origin-[50%_85%] motion-safe:animate-punctuation">
          {punctuation(i18n.language)}
        </span>
      </h1>
      <p className="intro mx-auto mt-5 px-4 text-intro max-md:max-w-lg leading-normal tracking-tight text-balance text-secondary">
        {t('description')}
        <br />
        {t('benefit')}
      </p>
      <StoreButtons />
      <ul className="facts mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs tracking-tight text-secondary sm:text-sm">
        {facts.map((fact) => (
          <li
            key={fact}
            className="flex items-center gap-2.5 before:size-0.75 before:rounded-full before:bg-secondary/60 first:before:hidden"
          >
            {fact}
          </li>
        ))}
      </ul>
      <SkipLink href="#features">{t('skipDemo')}</SkipLink>
      <Demo />
    </section>
  )
}
