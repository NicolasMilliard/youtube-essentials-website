import { HouseIcon, LockSimpleIcon, SidebarSimpleIcon } from '@phosphor-icons/react'
import { SplitSection } from '../components/layout/split-section'
import { useTranslation } from 'react-i18next'

function ShortsMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M5 6 15 1.7a4 4 0 0 1 3.5 7.2L16 10l2.4 1.4a3.7 3.7 0 0 1 .2 6.7L9 22.4a4 4 0 0 1-3.6-7.2L8 14l-2.8-1.5A3.6 3.6 0 0 1 5 6Z" />
      <path d="M10 9v6l5-3Z" stroke="none" fill="currentColor" />
    </svg>
  )
}

const features = [
  ['shorts', ShortsMark],
  ['home', HouseIcon],
  ['watch', SidebarSimpleIcon],
  ['privacy', LockSimpleIcon],
] as const

export function Features() {
  const { t } = useTranslation()
  return (
    <SplitSection id="features" title={t('features.title')}>
      <ul className="space-y-6 md:space-y-8">
        {features.map(([key, Icon]) => (
          <li key={key} className="flex items-start gap-4 md:gap-5.5">
            <span aria-hidden className="mt-0.5 size-6 shrink-0 md:size-6.5 [&>svg]:size-full">
              <Icon />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.04em] md:text-xl">
                {t(`features.${key}.title`)}
              </h3>
              <p className="mt-1.5 leading-[1.65] tracking-[-0.02em] text-pretty text-secondary">
                {t(`features.${key}.description`)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SplitSection>
  )
}
