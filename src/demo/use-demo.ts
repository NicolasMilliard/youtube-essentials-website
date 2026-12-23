import { useReducer, useRef } from 'react'
import type { Setting, Video } from './data'
import { demoReducer, initialState, type View } from './reducer'

function showStart(panel: HTMLDivElement | null, focus = false) {
  if (!panel) return
  panel.scrollTop = 0
  if (focus) panel.focus({ preventScroll: true })
  if (!focus && document.activeElement?.matches('.popup button:focus-visible')) return
  if (panel.getBoundingClientRect().top < 140)
    panel.scrollIntoView({ block: 'start', inline: 'nearest' })
}

function keepShelfInView(panel: HTMLDivElement, key: 'games' | 'promo') {
  const shelfTop = () => panel.querySelector<HTMLElement>(`[data-shelf="${key}"]`)?.offsetTop
  const previousTop = shelfTop()
  requestAnimationFrame(() => {
    const top = shelfTop() ?? previousTop
    if (top === undefined) return
    const { scrollTop, clientHeight } = panel
    if (top < scrollTop || top + Math.min(150, clientHeight) > scrollTop + clientHeight)
      panel.scrollTop = Math.max(0, top - 40)
  })
}

export function useDemo() {
  const [state, dispatch] = useReducer(demoReducer, initialState)
  const viewport = useRef<HTMLDivElement>(null)
  function navigate(view: View, focus = false) {
    dispatch({ type: 'navigate', view })
    showStart(viewport.current, focus)
  }
  function watch(video: Video) {
    navigate({ page: 'watch', video }, true)
  }
  function toggle(key: Setting) {
    const panel = viewport.current
    if (panel && (key === 'games' || key === 'promo')) {
      if (state.view.page !== 'home') showStart(panel)
      keepShelfInView(panel, key)
    } else showStart(panel)
    dispatch({ type: 'toggle', key })
  }
  function reset() {
    dispatch({ type: 'reset' })
    showStart(viewport.current)
  }
  function cycleTheme() {
    dispatch({ type: 'cycleTheme' })
  }
  return { ...state, cycleTheme, viewport, navigate, watch, toggle, reset }
}
export type DemoState = ReturnType<typeof useDemo>
