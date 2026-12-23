import { Trans, useTranslation } from 'react-i18next'
import { SplitSection } from '../components/layout/split-section'
import { repository, stores } from '../lib/constants'

const topics = ['install', 'restore', 'access', 'ads', 'sidebar', 'mobile'] as const
const links = {
  chrome: <a href={stores.chrome} target="_blank" rel="noopener noreferrer" />,
  firefox: <a href={stores.firefox} target="_blank" rel="noopener noreferrer" />,
  codeLink: <a href={repository} target="_blank" rel="noopener noreferrer" />,
}

export function Faq() {
  const { t } = useTranslation()
  return (
    <SplitSection id="faq" title={t('faq.title')}>
      <div>
        {topics.map((topic) => (
          <details key={topic} className="group border-b border-line">
            <summary className="flex min-h-12 scroll-mt-28 cursor-pointer list-none items-center justify-between gap-5 py-5 text-[1.08rem] font-semibold tracking-[-0.04em] transition-colors group-first:pt-1.5 hover:text-link focus-visible:underline focus-visible:decoration-subtle focus-visible:decoration-1 focus-visible:underline-offset-4 focus-visible:outline-hidden">
              {t(`faq.${topic}.question`)}
              <span aria-hidden className="relative grid size-4 shrink-0 place-items-center">
                <span className="absolute h-0.5 w-full rounded-full bg-current" />
                <span className="absolute h-full w-0.5 rounded-full bg-current transition-transform duration-200 ease-snap group-open:scale-y-0" />
              </span>
            </summary>
            <p className="pe-6 pb-5.5 leading-[1.65] tracking-[-0.02em] text-pretty text-secondary [&_a]:underline [&_a]:underline-offset-3 [&_a]:transition-colors [&_a]:hover:text-link [&_a]:focus-visible:outline-1 [&_a]:focus-visible:outline-subtle">
              <Trans t={t} i18nKey={`faq.${topic}.answer`} components={links} />
            </p>
          </details>
        ))}
      </div>
    </SplitSection>
  )
}
