import {
  initialSettings,
  themes,
  videos,
  type Setting,
  type Settings,
  type Theme,
  type Video,
} from './data'

export type View =
  | { page: 'home' | 'subscriptions' }
  | { page: 'watch'; video: Video }
  | { page: 'channel'; channel: string }

type State = { view: View; settings: Settings; theme: Theme }
type Action =
  | { type: 'navigate'; view: View }
  | { type: 'toggle'; key: Setting }
  | { type: 'cycleTheme' }
  | { type: 'reset' }

export const initialState: State = {
  view: { page: 'home' },
  settings: initialSettings,
  theme: 'system',
}

function viewForSetting(view: View, key: Setting, enabled: boolean): View {
  switch (key) {
    case 'subscriptions':
      return { page: enabled ? 'subscriptions' : 'home' }
    case 'shopping':
    case 'quiet':
      return view.page === 'watch' ? view : { page: 'watch', video: videos[0] }
    case 'allow':
      return view.page === 'channel' ? view : { page: 'channel', channel: videos[0].channel }
    case 'shorts':
      return view.page === 'channel' ? view : { page: 'home' }
    case 'games':
    case 'promo':
      return { page: 'home' }
  }
}

export function demoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'navigate':
      return { ...state, view: action.view }
    case 'toggle': {
      const { key } = action
      const enabled = !state.settings[key]
      return {
        ...state,
        settings: { ...state.settings, [key]: enabled },
        view: viewForSetting(state.view, key, enabled),
      }
    }
    case 'cycleTheme':
      return { ...state, theme: themes[state.theme] }
    case 'reset':
      return initialState
  }
}
