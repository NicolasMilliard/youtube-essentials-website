import { ArrowRightIcon, TranslateIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import {
  codes,
  languages,
  languageFor,
  translationPath,
  type Page,
  type Language,
} from '../i18n/config'

function preferredLanguage() {
  for (const tag of navigator.languages) {
    const match =
      codes.find((code) => code.toLowerCase() === tag.toLowerCase()) ??
      codes.find((code) => code.split('-')[0] === tag.split('-')[0])
    if (match) return match
  }
}

function trackScroll(toast: HTMLDivElement | null) {
  if (!toast) return
  const desktop = window.matchMedia('(min-width: 48rem)')
  let anchor = window.scrollY
  const update = () => {
    const y = Math.max(0, window.scrollY)
    if (!desktop.matches || y === 0 || toast.matches(':focus-within')) {
      toast.inert = false
    } else if (Math.abs(y - anchor) < 8) {
      return
    } else {
      toast.inert = y > anchor
    }
    anchor = y
  }
  desktop.addEventListener('change', update)
  window.addEventListener('scroll', update, { passive: true })
  return () => {
    desktop.removeEventListener('change', update)
    window.removeEventListener('scroll', update)
  }
}

export function LanguageSuggestion({ page, onDismiss }: { page: Page; onDismiss: () => void }) {
  const [language, setLanguage] = useState<Language>()
  useEffect(() => {
    const previous = document.referrer && new URL(document.referrer)
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (
      previous &&
      previous.origin === location.origin &&
      languageFor(previous.pathname) !== 'en' &&
      navigation?.type !== 'reload'
    )
      return
    const preferred = preferredLanguage()
    if (!preferred || preferred === 'en') return
    const timer = window.setTimeout(() => setLanguage(preferred), 2000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div role="status" aria-atomic="true">
      {language && (
        <div
          ref={trackScroll}
          lang={language}
          className="language-toast fixed inset-x-4 bottom-6 mx-auto flex w-fit max-w-full items-center gap-1 rounded-2xl border border-black/10 bg-white p-2 text-sm font-medium tracking-tight shadow-xl sm:bottom-8 md:absolute md:inset-x-auto md:top-full md:right-8 md:bottom-auto md:mt-2.5 md:p-0.5"
        >
          <a
            className="group flex min-h-11 items-center gap-3 rounded-xl px-3 transition-colors hover:text-link"
            href={translationPath(language, page, globalThis.location?.pathname)}
            hrefLang={language}
          >
            <TranslateIcon aria-hidden size={22} className="shrink-0" />
            {languages[language].translation.suggest}
            <ArrowRightIcon
              aria-hidden
              size={16}
              weight="bold"
              className="shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </a>
          <span className="h-5 w-px bg-line" />
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-xl text-secondary transition-colors hover:bg-muted hover:text-ink"
            aria-label={languages[language].translation.dismissSuggestion}
            onClick={onDismiss}
          >
            <XIcon aria-hidden size={16} weight="bold" />
          </button>
        </div>
      )}
    </div>
  )
}
