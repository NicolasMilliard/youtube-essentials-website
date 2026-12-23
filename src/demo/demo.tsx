import { LazyMotion, MotionConfig } from 'motion/react'
import * as m from 'motion/react-m'
import { BellIcon, ListIcon, MagnifyingGlassIcon, YoutubeLogoIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'
import { useDemo } from './use-demo'
import { Feed } from './feed'
import { Popup } from './popup'
import { Watch } from './watch'

const loadFeatures = () => import('./motion-features').then((module) => module.default)

export function Demo() {
  const { t } = useTranslation()
  const state = useDemo()
  const { view, navigate, viewport } = state
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}>
        <section
          aria-labelledby="demo-title"
          className="showcase relative isolate px-4 pt-12 pb-18 sm:px-10 sm:pt-15"
        >
          <h2 className="sr-only" id="demo-title">
            {t('demo.name')}
          </h2>
          <p className="mb-4 text-sm tracking-tight text-secondary">{t('demo.hint')}</p>
          <div
            data-nosnippet=""
            className="stage relative mx-auto max-w-demo text-start @5xl:w-[92%]"
          >
            <div className="screen max-w-demo motion-safe:animate-screen [--offset:24px] rounded-2xl shadow-screen-mobile md:shadow-screen @5xl:pe-64 bg-ink px-3 pb-3 text-white sm:rounded-3xl sm:px-5 sm:pb-5">
              <div className="youtube-bar flex h-14 @max-2xs:h-auto @max-2xs:flex-wrap items-center justify-between gap-3 sm:h-16">
                <div className="flex items-center gap-3">
                  <ListIcon aria-hidden size={19} />
                  <button
                    type="button"
                    aria-label={t('demo.home')}
                    onClick={() => navigate({ page: 'home' })}
                    className="flex min-h-11 items-center gap-1 text-lg font-bold tracking-tighter"
                  >
                    <YoutubeLogoIcon size={30} weight="fill" className="text-youtube" />
                    YouTube
                  </button>
                </div>
                <div
                  aria-hidden
                  className="hidden w-2/5 items-center justify-between overflow-hidden rounded-full border border-white/20 ps-4 text-sm text-white/70 @min-[40rem]:flex"
                >
                  {t('search')}
                  <span className="bg-white/10 px-5 py-2">
                    <MagnifyingGlassIcon size={17} />
                  </span>
                </div>
                <div aria-hidden className="flex items-center gap-4 @max-2xs:hidden">
                  <BellIcon size={19} />
                  <span className="size-7 rounded-full bg-[url(/summit-preview.webp)] bg-cover bg-center" />
                </div>
              </div>
              <m.div
                layoutScroll
                ref={viewport}
                tabIndex={0}
                role="region"
                aria-label={t('demo.feed')}
                className="viewport relative h-[clamp(18rem,43svh,32rem)] scroll-mt-44 overflow-y-auto p-1 @5xl:h-128"
              >
                <div
                  key={view.page === 'watch' ? view.video.id : view.page}
                  className="page motion-safe:animate-page [--offset:6px]"
                >
                  {view.page === 'watch' ? (
                    <Watch video={view.video} state={state} />
                  ) : (
                    <Feed {...state} />
                  )}
                </div>
              </m.div>
            </div>
            <Popup {...state} />
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  )
}
