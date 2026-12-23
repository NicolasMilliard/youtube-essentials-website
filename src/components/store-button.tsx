import { useTranslation } from 'react-i18next'
import { stores } from '../lib/constants'

function StoreButton({ browser }: { browser: keyof typeof stores }) {
  const { t } = useTranslation()
  return (
    <a
      href={stores[browser]}
      target="_blank"
      rel="noopener noreferrer"
      className="store flex min-h-12 max-w-full items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-3 text-sm font-semibold tracking-tight shadow-sm max-[24rem]:w-48 focus-visible:outline-ink pointer-fine:hover:shadow-store first:border-ink first:bg-ink first:text-white sm:min-h-14 sm:gap-3 sm:px-6 sm:text-base"
    >
      <img
        src={'/' + browser + '.png'}
        alt=""
        width="24"
        height="24"
        className="size-5 sm:size-6"
      />
      {t(`install.${browser}`)}
    </a>
  )
}

export function StoreButtons() {
  return (
    <div className="stores mt-7 flex flex-wrap justify-center max-[24rem]:flex-col max-[24rem]:items-center gap-2 px-3 sm:gap-3.5">
      <StoreButton browser="chrome" />
      <StoreButton browser="firefox" />
    </div>
  )
}
