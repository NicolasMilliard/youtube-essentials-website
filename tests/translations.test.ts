import { expect, test } from 'bun:test'
import { readdirSync } from 'node:fs'

const directory = new URL('../src/i18n/locales/', import.meta.url)
const files = readdirSync(directory).filter((name) => name.endsWith('.json'))
const locales = new Set(files.map((name) => name.split('.')[0]))

function signature(value: unknown, path: string): unknown {
  if (typeof value === 'string') {
    expect(value.trim(), path).not.toBe('')
    return { tokens: (value.match(/{{[^{}]+}}|<\/?[a-zA-Z]+>/g) ?? []).sort() }
  }
  if (Array.isArray(value))
    return value.map((item, index) => signature(item, path + '[' + index + ']'))
  if (!value || typeof value !== 'object') throw new Error('Invalid translation at ' + path)
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, signature(item, path + '.' + key)]),
  )
}

for (const suffix of ['.json', '.pages.json']) {
  for (const locale of locales) {
    test(locale + suffix + ' matches the English keys, variables and tags', async () => {
      const read = async (code: string) => {
        const name = code + suffix
        return signature(await Bun.file(new URL(name, directory)).json(), name)
      }
      expect(await read(locale)).toEqual(await read('en'))
    })
  }
}
