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
import { punctuation } from '../i18n/config'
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
export function Popup({ settings, toggle, theme, cycleTheme, reset }: DemoState) {
  const { t, i18n } = useTranslation()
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
        className="setting group flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2 py-1 text-start hover:bg-muted"
      >
        <Glyph
          size={18}
          aria-hidden
          className={
            'shrink-0 @max-2xs:hidden' +
            (key === 'allow' || key === 'quiet' ? ' rtl:-scale-x-100' : '')
          }
        />
        <span className="grow">
          {t(`demo.${key}`)}
          {key === 'quiet' && (
            <small className="mt-0.5 block text-xs text-subtle">{t('demo.quietHint')}</small>
          )}
        </span>
        <span
          aria-hidden
          className="track h-5 w-9 flex-none rounded-2xl bg-switch-track p-0.75 group-aria-checked:bg-foreground group-active:scale-93"
        >
          <span className="block size-3.5 rounded-full bg-switch-thumb ltr:group-aria-checked:translate-x-4 rtl:group-aria-checked:-translate-x-4" />
        </span>
      </button>
    )
  }
  return (
    <aside
      aria-label={t('demo.settings')}
      data-theme={theme}
      className="popup relative mx-auto mt-4 max-w-120 rounded-3xl shadow-popup motion-safe:origin-[75%_30%] motion-safe:rtl:origin-[25%_30%] motion-safe:animate-popup transition-colors duration-200 ease-[ease] @5xl:absolute @5xl:top-14 @5xl:inset-e-[-4%] @5xl:m-0 @5xl:w-72 @7xl:inset-e-[-6%] @7xl:w-76 border border-line bg-background p-3 text-sm tracking-tight text-foreground"
    >
      <div className="popup-header flex items-center gap-2 border-b border-line pb-1 ps-2">
        <img src="/icon.png" alt="" className="size-7 @max-2xs:hidden" />
        <strong className="grow text-base tracking-tighter">YouTube Essentials</strong>
        <button
          type="button"
          className="theme-button relative shrink-0 active:scale-93 grid size-11 place-items-center rounded-xl hover:bg-muted"
          aria-label={`${t(`demo.${theme}`)}${punctuation(i18n.language)} ${label}`}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setTooltipDismissed(true)
          }}
          onPointerEnter={() => setTooltipDismissed(false)}
          onFocus={() => setTooltipDismissed(false)}
          onClick={cycleTheme}
        >
          <Icon className="motion-safe:animate-theme-icon" key={theme} size={19} aria-hidden />
          <span
            role="tooltip"
            hidden={tooltipDismissed}
            className="pointer-events-none absolute inset-e-0 bottom-full w-max max-w-56 rounded-lg bg-foreground px-3 py-2 text-xs text-background opacity-0"
          >
            {label}
          </span>
        </button>
      </div>
      <h3 className="mx-2 mt-3 mb-0.5 text-xs/[inherit] font-semibold text-subtle">
        {t('demo.content')}
      </h3>
      {row('shorts')}
      <div
        className="channel-option grid grid-rows-[1fr] inert:grid-rows-[0fr] inert:opacity-0"
        aria-hidden={!settings.shorts}
        inert={!settings.shorts}
      >
        <div className="overflow-hidden">{row('allow')}</div>
      </div>
      {row('games')}
      {row('promo')}
      {row('shopping')}
      {row('quiet')}
      <h3 className="mx-2 mt-3 mb-0.5 text-xs/[inherit] font-semibold text-subtle">
        {t('demo.navigation')}
      </h3>
      {row('subscriptions')}
      <button
        type="button"
        onClick={reset}
        className="reset-demo group mt-2 flex min-h-11 w-full items-center justify-center gap-2 border-t border-line text-subtle hover:text-foreground"
      >
        <ArrowCounterClockwiseIcon className="group-active:-rotate-45" aria-hidden size={16} />
        {t('demo.reset')}
      </button>
    </aside>
  )
}
