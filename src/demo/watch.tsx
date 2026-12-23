import * as m from 'motion/react-m'
import { ShoppingBagIcon, PlayIcon, PauseIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { VideoCard, Still } from './feed'
import { videos, type Video } from './data'
import type { DemoState } from './use-demo'

function Player({ video, shopping }: { video: Video; shopping: boolean }) {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState(false)
  return (
    <div
      data-playing={playing}
      className="player group/player relative block aspect-video w-full overflow-hidden rounded-xl"
    >
      <Still video={video} />
      <span
        aria-hidden={shopping}
        className="shopping-card absolute aria-hidden:-translate-y-1 aria-hidden:opacity-0 top-2 inset-e-2 flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-medium text-ink"
      >
        <ShoppingBagIcon size={16} />
        {t('demo.product')}
      </span>
      <button
        type="button"
        className="absolute inset-0 grid place-items-center rounded-xl"
        aria-label={t(playing ? 'demo.pause' : 'demo.play')}
        onClick={() => setPlaying(!playing)}
      >
        <span className="play-control grid group-active/player:scale-93 size-11 place-items-center rounded-full bg-black/60">
          {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
        </span>
      </button>
      <span className="pointer-events-none absolute inset-x-3 bottom-3 h-1 bg-white/40">
        <span className="progress block origin-left motion-reduce:hidden h-full bg-youtube" />
      </span>
    </div>
  )
}
export function Watch({ video, state }: { video: Video; state: DemoState }) {
  const { t } = useTranslation()
  const { settings, watch, navigate } = state
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <m.div layout className="min-w-0 flex-1">
        <Player key={video.id} video={video} shopping={settings.shopping} />
        <m.h3 layout="position" className="mt-3 text-lg leading-tight font-bold">
          {t(`demo.${video.id}`)}
        </m.h3>
        <m.button
          layout="position"
          type="button"
          onClick={() => navigate({ page: 'channel', channel: video.channel }, true)}
          className="mt-2 flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
        >
          <span className="relative size-8 overflow-hidden rounded-full">
            <Still video={video} />
          </span>
          {video.channel}
        </m.button>
      </m.div>
      {!settings.quiet && (
        <aside aria-label={t('demo.recommended')} className="grid content-start gap-3 sm:w-1/3">
          <h3 className="font-semibold">{t('demo.recommended')}</h3>
          {videos
            .filter((v) => v.id !== video.id)
            .map((v) => (
              <VideoCard key={v.id} compact video={v} watch={watch} />
            ))}
        </aside>
      )}
    </div>
  )
}
