import { createInstance } from 'i18next'
import en from './locales/en.json'
import type documents from './locales/en.pages.json'

export const languages = {
  en: 'English',
  fr: 'Français',
  nl: 'Nederlands',
  ro: 'Română',
  'pt-PT': 'Português (Portugal)',
  fi: 'Suomi',
  pl: 'Polski',
  ru: 'Русский',
  ja: '日本語',
  ar: 'العربية',
}
export type Locale = keyof typeof languages
export const direction = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')
export const punctuation = (locale: string) => (locale === 'ja' ? '。' : '.')

// Only reviewed locales belong here. This drives routes, menus, SEO and prerendering.
export const published = {
  en: {
    translation: async () => ({ default: en }),
    pages: () => import('./locales/en.pages.json'),
  },
  fr: {
    translation: () => import('./locales/fr.json'),
    pages: () => import('./locales/fr.pages.json'),
  },
  ar: {
    translation: () => import('./locales/ar.json'),
    pages: () => import('./locales/ar.pages.json'),
  },
  ja: {
    translation: () => import('./locales/ja.json'),
    pages: () => import('./locales/ja.pages.json'),
  },
  nl: {
    translation: () => import('./locales/nl.json'),
    pages: () => import('./locales/nl.pages.json'),
  },
  ro: {
    translation: () => import('./locales/ro.json'),
    pages: () => import('./locales/ro.pages.json'),
  },
  'pt-PT': {
    translation: () => import('./locales/pt-PT.json'),
    pages: () => import('./locales/pt-PT.pages.json'),
  },
  fi: {
    translation: () => import('./locales/fi.json'),
    pages: () => import('./locales/fi.pages.json'),
  },
  pl: {
    translation: () => import('./locales/pl.json'),
    pages: () => import('./locales/pl.pages.json'),
  },
  ru: {
    translation: () => import('./locales/ru.json'),
    pages: () => import('./locales/ru.pages.json'),
  },
} satisfies Partial<
  Record<
    Locale,
    {
      translation: () => Promise<{ default: typeof en }>
      pages: () => Promise<{ default: typeof documents }>
    }
  >
>
export type Language = keyof typeof published
export const codes = Object.keys(published) as Language[]

export function preferredLanguage<T extends string>(
  tags: readonly string[],
  available: readonly T[],
) {
  for (const tag of tags) {
    const lower = tag.toLowerCase()
    const match =
      available.find((code) => code.toLowerCase() === lower) ??
      available.find((code) => code.split('-')[0] === lower.split('-')[0])
    if (match) return match
  }
}

export const pages = ['home', 'privacy', '404'] as const
export type Page = (typeof pages)[number]
export const pathFor = (code: Language, page: Page = 'home') =>
  (code === 'en' ? '/' : '/' + code.toLowerCase() + '/') + (page === 'home' ? '' : page + '/')
export function translationPath(code: Language, page: Page, pathname?: string) {
  if (page !== '404' || !pathname) return pathFor(code, page)
  const suffix = pathname.slice(pathFor(languageFor(pathname)).length)
  return pathFor(code) + suffix
}
export function languageFor(path: string) {
  return codes.find((code) => code.toLowerCase() === path.split('/')[1]) ?? 'en'
}
export async function createI18n(lng: Language) {
  const { default: translation } = await published[lng].translation()
  const i18n = createInstance()
  await i18n.init({
    lng,
    resources: { en: { translation: en }, [lng]: { translation } },
    fallbackLng: 'en',
    initAsync: false,
    interpolation: {
      escapeValue: false,
      defaultVariables: { quietWatch: 'Quiet watch' },
    },
  })
  return i18n
}
