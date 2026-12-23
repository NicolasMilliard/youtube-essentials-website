import { useState, useRef } from 'react'
import { initialSettings, videos, type Setting, type Video, type Theme } from './data'

type View =
  | { page: 'home' | 'subscriptions' }
  | { page: 'watch'; video: Video }
  | { page: 'channel'; channel: string }

export function useDemo() {
  const [view, setView] = useState<View>({ page: 'home' })
  const [settings, setSettings] = useState(initialSettings)
  const [theme, setTheme] = useState<Theme>('system')
  const viewport = useRef<HTMLDivElement>(null)
  function navigate(next: View, focus = false) {
    setView(next)
    const element = viewport.current
    if (!element) return
    element.scrollTop = 0
    if (focus) element.focus({ preventScroll: true })
    // Keep keyboard focus on the setting that triggered the change.
    if (!focus && document.activeElement?.matches('.popup button:focus-visible')) return
    if (element.getBoundingClientRect().top < 140)
      element.scrollIntoView({ block: 'start', inline: 'nearest' })
  }
  function watch(video: Video) {
    navigate({ page: 'watch', video }, true)
  }
  function toggle(key: Setting) {
    const enabled = !settings[key]
    setSettings({ ...settings, [key]: enabled })
    if (key === 'subscriptions') navigate({ page: enabled ? 'subscriptions' : 'home' })
    else if (key === 'shopping' || key === 'quiet') {
      if (view.page !== 'watch') navigate({ page: 'watch', video: videos[0] })
      else navigate(view)
    } else if (key === 'allow')
      navigate({
        page: 'channel',
        channel: view.page === 'channel' ? view.channel : videos[0].channel,
      })
    else if (key === 'shorts' && view.page === 'channel') navigate(view)
    else {
      const panel = viewport.current
      const selector = `[data-shelf="${key}"]`
      const shelf = panel?.querySelector<HTMLElement>(selector)
      const previousTop = shelf?.offsetTop
      const scroll = panel?.scrollTop ?? 0
      if (view.page !== 'home' || key === 'shorts') navigate({ page: 'home' })
      if (panel && (key === 'games' || key === 'promo')) {
        requestAnimationFrame(() => {
          const target = panel.querySelector<HTMLElement>(selector)
          const top = target?.offsetTop ?? previousTop
          if (top === undefined) return
          // Keep the surrounding videos in view as a shelf disappears.
          const visible =
            top >= scroll && top + Math.min(150, panel.clientHeight) <= scroll + panel.clientHeight
          if (!visible) panel.scrollTop = Math.max(0, top - 40)
        })
      }
    }
  }
  function reset() {
    setSettings(initialSettings)
    setTheme('system')
    navigate({ page: 'home' })
  }
  return { view, settings, theme, setTheme, viewport, navigate, watch, toggle, reset }
}
export type DemoState = ReturnType<typeof useDemo>
