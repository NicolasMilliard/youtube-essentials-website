import {
  ArrowCounterClockwiseIcon,
  SunIcon,
  MoonIcon,
  DesktopIcon,
  YoutubeLogoIcon,
  GameControllerIcon,
  ShoppingBagIcon,
  SidebarSimpleIcon,
  StarIcon,
  StackIcon,
  ArrowElbowDownRightIcon,
} from '@phosphor-icons/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { themes, type Setting } from './data'
import type { DemoState } from './use-demo'

const icons = {
  shorts: YoutubeLogoIcon,
  allow: ArrowElbowDownRightIcon,
  games: GameControllerIcon,
  promo: StarIcon,
  shopping: ShoppingBagIcon,
  quiet: SidebarSimpleIcon,
  subscriptions: StackIcon,
}
const themeIcons = { light: SunIcon, dark: MoonIcon, system: DesktopIcon }
export function Popup({ settings, toggle, theme, setTheme, reset }: DemoState) {
  const { t } = useTranslation()
  const [tooltipDismissed, setTooltipDismissed] = useState(false)
  const next = themes[theme]
  const Icon = themeIcons[theme]
  const label = t('demo.theme', { next: t(`demo.${next}`) })
  function row(key: Setting) {
    const Glyph = icons[key]
    return (
      <button
        key={key}
        type="button"
        role="switch"
        aria-checked={settings[key]}
        onClick={() => toggle(key)}
        className="setting flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2 py-1 text-left hover:bg-muted"
      >
        <Glyph size={18} aria-hidden className="shrink-0" />
        <span className="grow">
          {t(`demo.${key}`)}
          {key === 'quiet' && (
            <small className="mt-0.5 block text-xs text-subtle">{t('demo.quietHint')}</small>
          )}
        </span>
        <span className="track" aria-hidden />
      </button>
    )
  }
  return (
    <aside
      aria-label={t('demo.settings')}
      data-theme={theme}
      className="popup rounded-3xl border border-line bg-background p-3 text-sm tracking-tight text-foreground"
    >
      <div className="popup-header flex items-center gap-2 border-b border-line pb-1 pl-2">
        <img src="/icon.png" alt="" className="size-7" />
        <strong className="grow text-base tracking-tighter">YouTube Essentials</strong>
        <button
          type="button"
          className="theme-button relative grid size-11 place-items-center rounded-xl hover:bg-muted"
          aria-label={`${t(`demo.${theme}`)}. ${label}`}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setTooltipDismissed(true)
          }}
          onPointerEnter={() => setTooltipDismissed(false)}
          onFocus={() => setTooltipDismissed(false)}
          onClick={() => setTheme(next)}
        >
          <Icon key={theme} size={19} aria-hidden />
          <span
            role="tooltip"
            hidden={tooltipDismissed}
            className="pointer-events-none absolute right-0 bottom-full w-max max-w-56 rounded-lg bg-foreground px-3 py-2 text-xs text-background opacity-0"
          >
            {label}
          </span>
        </button>
      </div>
      <h3>{t('demo.content')}</h3>
      {row('shorts')}
      <div className="channel-option" aria-hidden={!settings.shorts} inert={!settings.shorts}>
        <div className="overflow-hidden">{row('allow')}</div>
      </div>
      {row('games')}
      {row('promo')}
      {row('shopping')}
      {row('quiet')}
      <h3>{t('demo.navigation')}</h3>
      {row('subscriptions')}
      <button
        type="button"
        onClick={reset}
        className="reset-demo mt-2 flex min-h-11 w-full items-center justify-center gap-2 border-t border-line text-subtle hover:text-foreground"
      >
        <ArrowCounterClockwiseIcon aria-hidden size={16} />
        {t('demo.reset')}
      </button>
    </aside>
  )
}
