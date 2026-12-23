import { ArrowRightIcon, TranslateIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import {
  codes,
  published,
  direction,
  preferredLanguage,
  languageFor,
  translationPath,
  type Page,
  type Language,
} from '../i18n/config'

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
  const [suggestion, setSuggestion] = useState<{
    language: Language
    suggest: string
    dismissSuggestion: string
  }>()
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
    const preferred = preferredLanguage(navigator.languages, codes)
    if (!preferred || preferred === 'en') return
    let cancelled = false
    const timer = window.setTimeout(async () => {
      const {
        default: { suggest, dismissSuggestion },
      } = await published[preferred].translation()
      if (!cancelled) setSuggestion({ language: preferred, suggest, dismissSuggestion })
    }, 2000)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div role="status" aria-atomic="true">
      {suggestion && (
        <div
          ref={trackScroll}
          lang={suggestion.language}
          dir={direction(suggestion.language)}
          className="language-toast fixed inset-x-4 bottom-6 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-1 rounded-2xl border border-black/10 bg-white p-2 text-sm font-medium tracking-tight shadow-xl sm:bottom-8 md:absolute md:inset-x-auto md:top-full md:right-8 md:bottom-auto md:mt-2.5 md:p-0.5"
        >
          <a
            className="group flex min-h-11 items-center gap-3 rounded-xl px-3 transition-colors hover:text-link"
            href={translationPath(suggestion.language, page, globalThis.location?.pathname)}
            hrefLang={suggestion.language}
          >
            <TranslateIcon aria-hidden size={22} className="shrink-0" />
            {suggestion.suggest}
            <ArrowRightIcon
              aria-hidden
              size={16}
              weight="bold"
              className="shrink-0 transition-transform rtl:-scale-x-100 motion-safe:ltr:group-hover:translate-x-0.5 motion-safe:rtl:group-hover:-translate-x-0.5"
            />
          </a>
          <span className="h-5 w-px bg-line" />
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-xl text-secondary transition-colors hover:bg-muted hover:text-ink"
            aria-label={suggestion.dismissSuggestion}
            onClick={onDismiss}
          >
            <XIcon aria-hidden size={16} weight="bold" />
          </button>
        </div>
      )}
    </div>
  )
}
