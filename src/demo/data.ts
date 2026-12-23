export const videos = [
  { id: 'mountain', channel: 'Northbound', duration: '18:42' },
  { id: 'car', channel: 'Road Stories', duration: '12:06', tile: '50% 0%' },
  { id: 'tokyo', channel: 'Night Walks', duration: '32:14', tile: '100% 0%' },
  { id: 'wave', channel: 'Northbound', duration: '8:27', tile: '0% 0%' },
  { id: 'forest', channel: 'Road Stories', duration: '16:25', tile: '100% 100%' },
  { id: 'camera', channel: 'Studio 35', duration: '9:46', tile: '50% 100%' },
  { id: 'building', channel: 'Night Walks', duration: '21:33', tile: '0% 100%' },
] as const
export type Video = {
  id: (typeof videos)[number]['id']
  channel: string
  duration: string
  tile?: string
}

// Start unfiltered so each switch has a visible effect.
export const initialSettings = {
  shorts: false,
  allow: true,
  games: false,
  promo: false,
  shopping: false,
  quiet: false,
  subscriptions: false,
}
export type Setting = keyof typeof initialSettings
export type Settings = typeof initialSettings
export const themes = { system: 'light', light: 'dark', dark: 'system' } as const
export type Theme = keyof typeof themes
