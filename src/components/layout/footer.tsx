import { HeartIcon } from '@phosphor-icons/react'
import { Trans, useTranslation } from 'react-i18next'
import { authorProfile, repository, supportUrl } from '../../lib/constants'
import { GitHubMark } from '../github-mark'

import { pathFor, type Language } from '../../i18n/config'
export function Footer({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center gap-x-6 gap-y-2 px-5 py-7 text-sm tracking-tight sm:flex-row sm:flex-wrap sm:justify-between sm:px-8 sm:py-9">
      <a
        href="#"
        className="flex min-h-11 items-center gap-2 text-base font-bold tracking-tighter transition-colors hover:text-link"
      >
        <img src="/icon.png" alt="" width="30" height="30" />
        YouTube Essentials
      </a>
      <small className="order-last w-full text-center text-[0.8125rem] leading-relaxed text-balance text-secondary sm:text-start xl:order-0 xl:w-auto">
        <Trans
          t={t}
          i18nKey="footer.credit"
          components={{
            author: (
              <a
                href={authorProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap underline underline-offset-4 transition-colors hover:text-link"
              />
            ),
          }}
        />
      </small>
      <div className="flex flex-wrap items-center justify-center gap-x-5 font-medium sm:gap-x-6 xl:ms-auto">
        <a
          className="flex min-h-11 items-center text-secondary transition-colors hover:text-link"
          href={pathFor(language, 'privacy')}
        >
          {t('footer.privacyLink')}
        </a>
        {supportUrl && (
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-1.5 text-secondary transition-colors hover:text-link"
          >
            <HeartIcon aria-hidden size={19} />
            {t('footer.support')}
          </a>
        )}
        <a
          href={repository}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-1.5 transition-colors hover:text-link"
        >
          <GitHubMark />
          GitHub
        </a>
      </div>
    </footer>
  )
}
