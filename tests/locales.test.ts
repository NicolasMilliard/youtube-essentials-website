import { expect, test } from 'bun:test'
import {
  codes,
  direction,
  languageFor,
  languages,
  pathFor,
  preferredLanguage,
  punctuation,
  translationPath,
  type Locale,
} from '../src/i18n/config'

const locales = Object.keys(languages) as Locale[]

test('only Arabic uses RTL and Japanese headings use a full Japanese stop', () => {
  expect(locales.filter((locale) => direction(locale) === 'rtl')).toEqual(['ar'])
  expect(punctuation('ja')).toBe('。')
  expect(punctuation('ar')).toBe('.')
})

test('suggestions respect browser preference order, region and availability', () => {
  expect(preferredLanguage(['PT-pt'], locales)).toBe('pt-PT')
  expect(preferredLanguage(['pt'], locales)).toBe('pt-PT')
  expect(preferredLanguage(['de', 'ar-EG', 'fr'], locales)).toBe('ar')
  expect(preferredLanguage(['ja-JP', 'fr-CA'], ['en', 'fr'])).toBe('fr')
  expect(preferredLanguage(['de'], locales)).toBeUndefined()
})

for (const code of codes) {
  test(`${code} routes preserve the current page and unknown paths`, () => {
    expect(languageFor(pathFor(code, 'privacy'))).toBe(code)
    expect(translationPath(code, '404', '/fr/a/b')).toBe(pathFor(code) + 'a/b')
    expect(translationPath('en', '404', pathFor(code) + 'a/b')).toBe('/a/b')
  })
}

test('each published language has a social preview image', async () => {
  for (const code of codes) {
    const image = Bun.file(new URL(`../public/share-${code}.png`, import.meta.url))
    expect(await image.exists(), code).toBe(true)
  }
})
