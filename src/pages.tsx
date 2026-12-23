import { codes, pathFor, type Language } from './i18n/config'
import en from './i18n/locales/en.pages.json'
import fr from './i18n/locales/fr.pages.json'
import { repository, site } from './lib/constants'

const translations = { en, fr } satisfies Record<Language, typeof en>

export function renderDocument(language: Language, page: 'privacy' | '404') {
  const copy = translations[language]
  const home = pathFor(language)
  const privacy = page === 'privacy'
  const title = privacy ? copy.title : copy.missing
  return (
    <>
      <title>{title + ' — YouTube Essentials'}</title>
      {privacy ? (
        <>
          <meta name="description" content={copy.intro.join(' ')} />
          <link rel="canonical" href={site + pathFor(language, 'privacy')} />
          {[...codes, 'x-default' as const].map((code) => (
            <link
              key={code}
              rel="alternate"
              hrefLang={code}
              href={site + pathFor(code === 'x-default' ? 'en' : code, 'privacy')}
            />
          ))}
        </>
      ) : (
        <meta name="robots" content="noindex" />
      )}
      <main
        id="main"
        tabIndex={-1}
        className={
          'mx-auto max-w-3xl scroll-mt-24 px-5 sm:px-8 ' +
          (privacy
            ? 'py-14 sm:py-20'
            : 'flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center py-16 text-center')
        }
      >
        {!privacy && (
          <p className="mb-4 text-sm font-semibold tracking-widest text-secondary">404</p>
        )}
        <h1 className="text-section leading-tight font-bold tracking-display text-balance">
          {title}
          <span className="text-youtube">.</span>
        </h1>
        {privacy && (
          <>
            <p className="mt-4 mb-10 text-sm text-secondary">{copy.date}</p>
            <article className="leading-relaxed text-secondary [&_p]:mt-4">
              {copy.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {copy.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="mt-10 text-2xl font-semibold tracking-tight text-ink">
                    {section.title}
                  </h2>
                  {section.blocks.map((block) =>
                    typeof block === 'string' ? (
                      <p key={block}>{block}</p>
                    ) : (
                      <ul key={block[0]} className="mt-3 list-disc space-y-1 pl-6">
                        {block.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              ))}
              <a
                href={repository + '/issues/new'}
                className="mt-2 inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4 hover:text-link"
              >
                {copy.contact}
              </a>
            </article>
          </>
        )}
        <a
          href={home}
          className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-link"
        >
          <span aria-hidden>←</span>
          {copy.back}
        </a>
      </main>
    </>
  )
}
