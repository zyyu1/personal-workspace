import { useI18n, type Locale } from '../i18n'

const options:ReadonlyArray<readonly [Locale,string]>=[['zh-CN','中文'],['en','English']]

export function LanguageSwitcher(){
  const {locale,setLocale,t}=useI18n()
  return <div className="language-switch" role="group" aria-label={t('Language')}>{options.map(([value,label])=><button type="button" key={value} lang={value} aria-pressed={locale===value} onClick={()=>setLocale(value)}>{label}</button>)}</div>
}
