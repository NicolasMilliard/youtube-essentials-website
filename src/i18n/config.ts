import { createInstance } from 'i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'

export const languages = {
  en: { name: 'English', translation: en },
  fr: { name: 'Français', translation: fr },
} satisfies Record<string, { name: string; translation: typeof en }>
export type Language = keyof typeof languages
export const codes = Object.keys(languages) as Language[]
export const pathFor = (code: Language) => (code === 'en' ? '/' : '/' + code + '/')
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
