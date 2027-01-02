import { useSyncExternalStore } from 'react'
import { useI18n, type Locale } from '../i18n'
import { getLocale, setLocale, subscribe, t } from '../i18n/core'

const options: ReadonlyArray<readonly [Locale, string]> = [['zh-CN', '中文'], ['en', 'English']]

function LanguageOptions({ locale, onSelect, groupLabel, optionLabel }: {
  locale: Locale
  onSelect: (locale: Locale) => void
  groupLabel: string
  optionLabel?: (label: string) => string
}) {
  return <div className={optionLabel ? 'language-switch language-switch-inline' : 'language-switch'} role="group" aria-label={groupLabel}>
    {options.map(([value, label]) => <button type="button" key={value} lang={value}
      aria-label={optionLabel?.(label)} aria-pressed={locale === value} onClick={() => onSelect(value)}>{label}</button>)}
  </div>
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n()
  return <LanguageOptions locale={locale} onSelect={setLocale} groupLabel={t('Language')}/>
}

export function InlineLanguageSwitcher({ context }: { context: 'inspector' | 'import' }) {
  const locale = useSyncExternalStore(subscribe, getLocale, getLocale)
  return <LanguageOptions locale={locale} onSelect={setLocale}
    groupLabel={t(context === 'inspector' ? 'Inspector language' : 'Import language')}
    optionLabel={label => t(context === 'inspector' ? '{label} (inspector language)' : '{label} (import language)', { label })}/>
}
