import { useTranslation } from 'react-i18next'
import { StoreButton } from '../components/store-button'
import { HeroPreview } from './hero-preview'

export function Hero() {
  const { t } = useTranslation()
  const facts: string[] = t('facts', { returnObjects: true })
  return (
    <section className="hero text-center">
      <h1 className="mx-auto px-3 leading-none font-bold text-balance">
        {t('title')}
        <span className="text-youtube">.</span>
      </h1>
      <p className="intro mx-auto mt-5 px-4 leading-normal tracking-tight text-balance text-secondary">
        {t('description')}
        <br />
        {t('benefit')}
      </p>
      <div className="stores mt-7 flex flex-wrap justify-center gap-2 px-3 sm:gap-3.5">
        <StoreButton browser="chrome" />
        <StoreButton browser="firefox" />
      </div>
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
      <HeroPreview />
    </section>
  )
}
