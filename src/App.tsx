import { I18nextProvider } from 'react-i18next'
import { codes, createI18n, pathFor, type Language } from './i18n/config'
import { site } from './lib/constants'
import { Footer } from './components/layout/footer'
import { Header } from './components/layout/header'
import { CallToAction } from './sections/call-to-action'
import { Faq } from './sections/faq'
import { Features } from './sections/features'
import { Hero } from './sections/hero'

export function renderPage(language: Language) {
  const i18n = createI18n(language)
  return (
    <I18nextProvider i18n={i18n}>
      <title>{`YouTube Essentials — ${i18n.t('title')}.`}</title>
      <meta name="description" content={i18n.t('meta')} />
      <link rel="canonical" href={site + pathFor(language)} />
      {codes.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={site + pathFor(code)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={site + '/'} />
      <Header language={language} />
      <main>
        <Hero />
        <Features />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </I18nextProvider>
  )
}
