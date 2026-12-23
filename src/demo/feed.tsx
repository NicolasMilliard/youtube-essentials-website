import * as m from 'motion/react-m'
import { YoutubeLogoIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'
import { Playables, Featured } from './promotions'
import { videos, type Video } from './data'
import type { DemoState } from './use-demo'

export function Still({ video }: { video: Video }) {
  return (
    <span
      aria-hidden
      className={
        video.tile
          ? 'still tile absolute top-1/2 left-1/2 aspect-square w-full -translate-1/2'
          : 'still absolute inset-0'
      }
      style={
        video.tile
          ? { backgroundPosition: video.tile }
          : {
              backgroundImage: 'var(--summit-image, url(/summit-preview.webp))',
              backgroundSize: 'cover',
              backgroundPosition: '42% center',
            }
      }
    />
  )
}
export function VideoCard({
  video,
  watch,
  compact = false,
}: {
  video: Video
  watch: DemoState['watch']
  compact?: boolean
}) {
  const { t } = useTranslation()
  return (
    <m.button
      layout="position"
      type="button"
      onClick={() => watch(video)}
      className={'group min-w-0 text-start ' + (compact ? 'flex items-start gap-2' : 'block')}
    >
      <span
        className={
          'relative block aspect-video overflow-hidden rounded-xl ' +
          (compact ? 'w-2/5 shrink-0' : 'w-full')
        }
      >
        <Still video={video} />
        <span
          dir="ltr"
          className="absolute right-1 bottom-1 rounded bg-black/80 px-1 text-[11px] font-medium"
        >
          {video.duration}
        </span>
      </span>
      <span className={compact ? '' : 'mt-2 block'}>
        <span className="line-clamp-2 text-sm leading-tight font-semibold">
          {t(`demo.${video.id}`)}
        </span>
        <span className="mt-1 block text-xs text-white/65">{video.channel}</span>
      </span>
    </m.button>
  )
}
export function Feed({ view, settings, watch }: DemoState) {
  const { t } = useTranslation()
  const channel = view.page === 'channel' ? view.channel : undefined
  const list = channel
    ? videos.filter((v) => v.channel === channel)
    : view.page === 'subscriptions'
      ? videos.filter((v) => v.channel === 'Northbound' || v.channel === 'Road Stories')
      : videos
  const cards = list.map((video) => <VideoCard key={video.id} video={video} watch={watch} />)
  const showShorts =
    view.page !== 'subscriptions' && (!settings.shorts || (channel && settings.allow))
  const split = channel ? list.length : 3
  return (
    <div className="feed grid grid-flow-row-dense @max-2xs:grid-cols-1 grid-cols-2 items-start content-start gap-x-3 gap-y-5 sm:grid-cols-3">
      {view.page !== 'home' && (
        <h3 className="col-span-full text-xl font-bold">{channel ?? t('demo.subs')}</h3>
      )}
      {cards.slice(0, split)}
      {showShorts && (
        <m.section layout="position" className="col-span-full shorts">
          <h3 className="mb-3 flex items-center gap-1 text-lg font-bold">
            <YoutubeLogoIcon size={24} weight="fill" className="text-youtube" aria-hidden />
            {t('demo.shortsHeading')}
          </h3>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 @max-2xs:grid-cols-2">
            {(channel ? list : videos.slice(3)).map((video) => (
              <button
                type="button"
                key={video.id}
                aria-label={t('demo.shortLabel', { title: t(`demo.${video.id}`) })}
                onClick={() => watch(video)}
                className="group relative aspect-3/4 overflow-hidden rounded-xl"
              >
                <Still video={video} />
              </button>
            ))}
            {!channel && (
              <button
                type="button"
                className="group relative hidden aspect-3/4 overflow-hidden rounded-xl sm:block"
                onClick={() => watch(videos[1])}
                aria-label={t('demo.shortLabel', { title: t('demo.car') })}
              >
                <Still video={videos[1]} />
              </button>
            )}
          </div>
        </m.section>
      )}
      {view.page === 'home' && !settings.games && <Playables />}
      {view.page === 'home' && !settings.promo && <Featured watch={watch} />}
      {cards.slice(split)}
    </div>
  )
}
