import { createInstance } from 'i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'

export const languages = {
  en: { name: 'English', translation: en },
  fr: { name: 'Français', translation: fr },
} satisfies Record<string, { name: string; translation: typeof en }>
export type Language = keyof typeof languages
export const codes = Object.keys(languages) as Language[]
export const pages = ['home', 'privacy', '404'] as const
export type Page = (typeof pages)[number]
export const pathFor = (code: Language, page: Page = 'home') =>
  (code === 'en' ? '/' : '/' + code + '/') + (page === 'home' ? '' : page + '/')
export function translationPath(code: Language, page: Page, pathname?: string) {
  if (page !== '404' || !pathname) return pathFor(code, page)
  const suffix = pathname.slice(pathFor(languageFor(pathname)).length)
  return pathFor(code) + suffix
}
export function languageFor(path: string) {
  return codes.find((code) => code === path.split('/')[1]) ?? 'en'
}
export function createI18n(lng: Language) {
  const i18n = createInstance()
  void i18n.init({
    lng,
    resources: languages,
    fallbackLng: 'en',
    initAsync: false,
    interpolation: {
      escapeValue: false,
      defaultVariables: { quietWatch: 'Quiet watch' },
    },
  })
  return i18n
}
