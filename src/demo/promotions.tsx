import * as m from 'motion/react-m'
import { GameControllerIcon, PlayIcon, YoutubeLogoIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'
import { videos } from './data'
import type { DemoState } from './use-demo'

const games = [
  {
    name: 'Orbit Rush',
    color: '#282268',
    art: (
      <>
        <circle cx="78" cy="21" r="13" fill="#ff967c" />
        <path d="M56 30 98 13" stroke="#ffd29c" strokeWidth="4" />
        <g transform="rotate(32 46 50)">
          <path d="M38 68 46 96 54 68" fill="#ffbd36" />
          <path fill="#fa435a" d="M36 40 22 75 46 65 70 75 56 40" />
          <path fill="white" d="M46 9Q25 32 37 67H55Q67 32 46 9" />
          <circle cx="46" cy="38" r="8" fill="#47cdf6" />
        </g>
        <path fill="white" d="M14 13h3v10h-3zM11 16h9v3h-9zM83 64h3v10h-3zM80 67h9v3h-9z" />
      </>
    ),
  },
  {
    name: 'Block Drop',
    color: '#07365e',
    art: (
      <g transform="rotate(-12 50 50)">
        {['..y.', '.yy.', 'b.yg', 'bbgg'].map((line, y) =>
          line
            .split('')
            .map((cell, x) =>
              cell === '.' ? null : (
                <rect
                  key={4 * y + x}
                  x={11 + x * 20}
                  y={10 + y * 20}
                  width="18"
                  height="18"
                  rx="4"
                  fill={cell === 'y' ? '#ffcd42' : cell === 'g' ? '#36dfa4' : '#8883ff'}
                  stroke="#ffffff55"
                  strokeWidth="2"
                />
              ),
            ),
        )}
      </g>
    ),
  },
  {
    name: 'Pool Club',
    color: '#058d72',
    art: (
      <>
        <circle cx="78" cy="28" r="19" fill="#ffbe30" />
        <circle cx="38" cy="60" r="32" fill="#101627" />
        <circle cx="34" cy="54" r="18" fill="white" />
        <g fill="none" stroke="#101627" strokeWidth="4" transform="rotate(25 34 54)">
          <circle cx="34" cy="49" r="5" />
          <circle cx="34" cy="60" r="6" />
        </g>
        <circle cx="93" cy="92" r="24" fill="#ff5964" />
      </>
    ),
  },
  {
    name: 'Peak Rider',
    color: '#ff9d75',
    art: (
      <>
        <circle cx="64" cy="35" r="23" fill="#ffe698" />
        <path fill="#a24d73" d="M0 56 26 26 56 63 81 39 100 59V100H0Z" />
        <path fill="#fff" d="M13 41 26 26 40 43 27 38 22 42 21 38Z" />
        <path fill="#282247" d="M0 64 43 76 100 47V100H0Z" />
        <path fill="#ea4960" d="M64 17 76 21 64 25Z" />
        <path stroke="#fff" strokeWidth="2" d="M64 17V39" />
      </>
    ),
  },
]
export function Playables() {
  const { t } = useTranslation()
  return (
    <m.section
      layout="position"
      data-shelf="games"
      className="col-span-full border-t border-white/15 pt-4"
    >
      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold">
        <GameControllerIcon aria-hidden size={24} weight="fill" />
        {t('demo.playables')}
      </h3>
      <ul className="grid grid-cols-4 gap-2 sm:gap-4 @max-2xs:grid-cols-2">
        {games.map((game) => (
          <li key={game.name} className="text-xs font-medium sm:text-sm">
            <svg
              viewBox="0 0 100 100"
              aria-hidden
              className="mb-2 w-full rounded-xl sm:rounded-2xl"
              style={{ background: game.color }}
            >
              {game.art}
            </svg>
            {game.name}
          </li>
        ))}
      </ul>
    </m.section>
  )
}
export function Featured({ watch }: { watch: DemoState['watch'] }) {
  const { t } = useTranslation()
  return (
    <m.button
      layout="position"
      data-shelf="promo"
      type="button"
      onClick={() => watch(videos[0])}
      className="relative col-span-full isolate overflow-hidden rounded-xl bg-black p-4 text-start sm:p-6"
    >
      <img
        src="/summit-preview.webp"
        loading="lazy"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover object-left opacity-45 sm:opacity-100 sm:ltr:mask-[linear-gradient(90deg,transparent,#0006_16.5rem,black_100%)] sm:rtl:mask-[linear-gradient(270deg,transparent,#0006_16.5rem,black_100%)]"
      />
      <span className="flex max-w-60 items-center gap-2 text-xs font-medium">
        <YoutubeLogoIcon aria-hidden weight="fill" className="text-youtube" size={23} />
        {t('demo.featured')}
      </span>
      <strong className="my-3 block max-w-60 text-lg leading-tight tracking-tight sm:text-2xl">
        {t('demo.mountain')}
      </strong>
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-ink">
        <PlayIcon weight="fill" aria-hidden />
        {t('demo.watchNow')}
      </span>
    </m.button>
  )
}
