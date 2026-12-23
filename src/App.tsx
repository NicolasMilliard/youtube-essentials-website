import { SkipLink } from './components/skip-link'
import { I18nextProvider } from 'react-i18next'
import { codes, createI18n, punctuation, pathFor, type Page, type Language } from './i18n/config'
import { site, repository, stores } from './lib/constants'
import { Footer } from './components/layout/footer'
import { Header } from './components/layout/header'
import { CallToAction } from './sections/call-to-action'
import { Faq } from './sections/faq'
import { Features } from './sections/features'
import { Hero } from './sections/hero'

export async function renderPage(language: Language, page: Page) {
  const i18n = await createI18n(language)
  const content =
    page === 'home'
      ? renderHome(language, i18n)
      : await (await import('./pages')).renderDocument(language, page)
  return (
    <I18nextProvider i18n={i18n}>
      <SkipLink href="#main">{i18n.t('skipMain')}</SkipLink>
      <Header language={language} page={page} />
      {content}
    </I18nextProvider>
  )
}
function renderHome(language: Language, i18n: Awaited<ReturnType<typeof createI18n>>) {
  const title = `YouTube Essentials — ${i18n.t('title')}${punctuation(language)}`
  const description = i18n.t('meta')
  const url = site + pathFor(language)
  const image = `${site}/share-${language}.png`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="YouTube Essentials" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={url} />
      {codes.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={site + pathFor(code)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={site + '/'} />

      <main id="main" tabIndex={-1} className="scroll-mt-24">
        <Hero />
        <Features />
        <Faq />
        <CallToAction />
      </main>
      <Footer language={language} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'YouTube Essentials',
          url,
          description,
          image,
          applicationCategory: 'BrowserApplication',
          operatingSystem: 'Desktop',
          softwareRequirements: 'Chrome or Firefox',
          isAccessibleForFree: true,
          installUrl: Object.values(stores),
          sameAs: repository,
        }).replaceAll('<', '\\u003c')}
      </script>
    </>
  )
}
