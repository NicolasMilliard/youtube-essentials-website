import { CaretDownIcon, CheckIcon, GlobeIcon } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'
import {
  languages,
  direction,
  codes,
  translationPath,
  type Page,
  type Language,
} from '../i18n/config'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './ui/dropdown-menu'

export function LanguageSelector({
  language,
  page,
  onSelect,
}: {
  page: Page
  language: Language
  onSelect: () => void
}) {
  const { t } = useTranslation()
  return (
    <DropdownMenu dir={direction(language)} modal={false}>
      <DropdownMenuTrigger
        aria-label={`${language.toUpperCase()} — ${t('language')}, ${languages[language]}`}
        className="group flex min-h-11 min-w-11 justify-center items-center gap-1.5 uppercase data-[state=open]:text-link"
      >
        <GlobeIcon size={19} className="@max-[23rem]:hidden" aria-hidden />
        <bdi>{language.split('-')[0]}</bdi>
        <CaretDownIcon
          aria-hidden
          size={12}
          weight="bold"
          className="transition-transform group-data-[state=open]:rotate-180"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent navigationLabel={t('language')}>
        {codes.map((code) =>
          code === language ? (
            <DropdownMenuItem key={code} lang={code} aria-current="page" onSelect={onSelect}>
              <bdi dir={direction(code)}>{languages[code]}</bdi>
              <CheckIcon aria-hidden weight="bold" />
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem key={code} asChild onSelect={onSelect}>
              <a
                href={translationPath(code, page, globalThis.location?.pathname)}
                lang={code}
                hrefLang={code}
              >
                <bdi dir={direction(code)}>{languages[code]}</bdi>
              </a>
            </DropdownMenuItem>
          ),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
