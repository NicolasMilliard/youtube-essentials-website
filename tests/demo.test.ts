import { expect, test } from 'bun:test'
import { demoReducer, initialState } from '../src/demo/reducer'
import { videos } from '../src/demo/data'
import { codes, createI18n } from '../src/i18n/config'

test('watch filters keep the selected video and work independently', () => {
  const view = { page: 'watch', video: videos[2] } as const
  const playing = demoReducer(initialState, { type: 'navigate', view })
  const quiet = demoReducer(playing, { type: 'toggle', key: 'quiet' })
  expect(quiet.view).toEqual(view)
  expect(quiet.settings.quiet).toBe(true)
  expect(quiet.settings.shopping).toBe(false)
  const both = demoReducer(quiet, { type: 'toggle', key: 'shopping' })
  expect(both.view).toEqual(view)
  expect(both.settings.shopping).toBe(true)
  expect(both.settings.quiet).toBe(true)
})

test('filters show the relevant page and reset restores the unfiltered feed', () => {
  let state = demoReducer(initialState, { type: 'toggle', key: 'quiet' })
  expect(state.view.page).toBe('watch')
  for (const key of ['games', 'promo', 'shorts'] as const) {
    state = demoReducer(state, { type: 'toggle', key })
    expect(state.view.page).toBe('home')
    expect(state.settings[key]).toBe(true)
  }
  state = demoReducer(state, { type: 'toggle', key: 'allow' })
  expect(state.view.page).toBe('channel')
  expect(state.settings.allow).toBe(false)
  state = demoReducer(state, { type: 'toggle', key: 'subscriptions' })
  expect(state.view.page).toBe('subscriptions')
  state = demoReducer(state, { type: 'cycleTheme' })
  expect(state.settings.quiet).toBe(true)
  expect(demoReducer(state, { type: 'reset' })).toEqual({
    view: { page: 'home' },
    theme: 'system',
    settings: {
      shorts: false,
      allow: true,
      games: false,
      promo: false,
      shopping: false,
      quiet: false,
      subscriptions: false,
    },
  })
})

test('theme cycle follows the popup order', () => {
  let state = initialState
  for (const theme of ['light', 'dark', 'system'] as const) {
    state = demoReducer(state, { type: 'cycleTheme' })
    expect(state.theme).toBe(theme)
  }
})

for (const language of codes) {
  test(`Quiet watch matches the extension across the ${language} page`, async () => {
    const i18n = await createI18n(language)
    expect(i18n.t('demo.quiet')).toBe('Quiet watch')
    expect(i18n.t('features.watch.description')).toContain('Quiet watch')
    expect(i18n.t('faq.sidebar.answer')).toContain('Quiet watch')
  })
}
