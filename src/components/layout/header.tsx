import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSuggestion } from '../language-suggestion'
import { GitHubMark } from '../github-mark'
import { pathFor, type Page, type Language } from '../../i18n/config'
import { repository } from '../../lib/constants'
import { LanguageSelector } from '../language-selector'

export function Header({ language, page }: { language: Language; page: Page }) {
  const home = page === 'home' ? '' : pathFor(language)
  const { t } = useTranslation()
  const [dismissed, setDismissed] = useState(false)
  const dismiss = () => setDismissed(true)
  return (
    <header className="sticky top-4 z-30 mx-auto mt-4 max-w-7xl px-3 sm:px-8">
      <nav className="glass relative shadow-nav max-[24rem]:text-[0.8rem] z-10 flex min-h-15 flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/8 bg-white/85 px-3 text-sm font-medium tracking-tight backdrop-blur-md backdrop-saturate-150 sm:min-h-17 sm:rounded-3xl sm:px-6">
        <a
          href={home || '#'}
          className="flex min-h-11 items-center gap-2 font-bold tracking-tighter @min-[40rem]:text-lg @3xl:text-xl"
        >
          <img src="/icon.png" alt="" width="36" height="36" className="size-7 sm:size-9" />
          <span lang="en" className="@max-[21rem]:sr-only">
            YouTube Essentials
          </span>
        </a>
        <div className="ms-auto flex flex-wrap items-center gap-2 @min-[40rem]:gap-4 @3xl:gap-6">
          <a href={home + '#features'} className="hidden min-h-11 items-center @min-[40rem]:flex">
            {t('features.nav')}
          </a>
          <a href={home + '#faq'} className="hidden min-h-11 items-center @min-[40rem]:flex">
            {t('faq.title')}
          </a>
          <a
            href={repository}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 min-w-11 items-center justify-center gap-1.5"
          >
            <GitHubMark />
            <span className="hidden @3xl:inline">GitHub</span>
          </a>
          <span className="h-5 w-px bg-line" />
          <LanguageSelector page={page} language={language} onSelect={dismiss} />
        </div>
      </nav>
      {language === 'en' && !dismissed && <LanguageSuggestion page={page} onDismiss={dismiss} />}
    </header>
  )
}
