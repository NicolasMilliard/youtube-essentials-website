import { BellIcon, ListIcon, MagnifyingGlassIcon, YoutubeLogoIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'

export function HeroPreview() {
  const { t } = useTranslation()
  return (
    <div aria-hidden className="showcase relative isolate px-4 pt-12 pb-18 sm:px-10 sm:pt-15">
      <div className="screen mx-auto rounded-2xl bg-ink px-3 pb-3 text-white sm:rounded-3xl sm:px-6 sm:pb-6">
        <div className="flex h-12 items-center justify-between gap-4 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-4">
            <ListIcon size={20} />
            <span className="flex items-center gap-1 text-lg font-bold tracking-tighter sm:text-xl">
              <YoutubeLogoIcon size={32} weight="fill" className="text-youtube" />
              YouTube
            </span>
          </div>
          <div className="hidden w-2/5 items-center justify-between overflow-hidden rounded-full border border-white/20 pl-4 text-sm text-white/65 sm:flex">
            {t('search')}
            <span className="bg-white/10 px-5 py-2">
              <MagnifyingGlassIcon size={18} />
            </span>
          </div>
          <div className="flex items-center gap-4">
            <MagnifyingGlassIcon className="sm:hidden" size={18} />
            <BellIcon size={19} />
            <span className="size-7 rounded-full bg-[url(/summit.webp)] bg-cover bg-center" />
          </div>
        </div>
        <img
          src="/summit.webp"
          width="1961"
          height="802"
          alt=""
          fetchPriority="high"
          className="aspect-video w-full rounded-lg object-cover sm:aspect-auto sm:rounded-xl"
        />
      </div>
    </div>
  )
}
