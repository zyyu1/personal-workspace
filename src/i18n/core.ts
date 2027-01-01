import { en } from './locales/en'
import { zhCN } from './locales/zh-CN'
import { patterns } from './patterns'

export type Locale='zh-CN'|'en'
export const STORAGE_KEY='pws.locale'
export type MessageKey=keyof typeof en
/** Notices the UI writes itself. A missing dictionary key fails to compile. */
export type NoticeKey={[K in MessageKey]:K extends `${string}{${string}`?never:K}[MessageKey]
type ParamNames<S extends string>=S extends `${string}{${infer P}}${infer Rest}`?P|ParamNames<Rest>:never
export type MessageArgs<K extends string>=[ParamNames<K>] extends [never]?[]:[params:Record<ParamNames<K>,string|number>]

const tables:Record<Locale,Record<string,string>>={'zh-CN':zhCN,en}
const listeners=new Set<()=>void>()
/** Dev/test hook: every lookup that had to fall back to English. */
export const fallbacks=new Set<string>()

function readStored():Locale{
  try{const value=window.localStorage.getItem(STORAGE_KEY);return value==='en'||value==='zh-CN'?value:'zh-CN'}catch{return 'zh-CN'}
}
let locale:Locale=readStored()
const applyDocumentLang=()=>{if(typeof document!=='undefined')document.documentElement.lang=locale}

export const getLocale=()=>locale
/** Re-read the stored preference; used when the app mounts. */
export function syncLocale(){
  const next=readStored()
  if(next!==locale){locale=next;listeners.forEach(notify=>notify())}
  applyDocumentLang()
}
export function setLocale(next:Locale){
  locale=next
  try{window.localStorage.setItem(STORAGE_KEY,next)}catch{/* preference stays in memory */}
  applyDocumentLang()
  listeners.forEach(notify=>notify())
}
export function subscribe(notify:()=>void){listeners.add(notify);return()=>{listeners.delete(notify)}}

const fill=(text:string,params?:Record<string,string|number>)=>params?text.replace(/\{(\w+)\}/g,(match,name:string)=>name in params?String(params[name]):match):text

export function t<K extends MessageKey>(key:K,...args:MessageArgs<K>):string{
  const params=args[0] as Record<string,string|number>|undefined
  let text=tables[locale][key]
  if(text===undefined){fallbacks.add(key);text=(en as Record<string,string>)[key]??key}
  return fill(text,params)
}

/**
 * Display form of a value derived by the UI (enum value, status label). `english` is exactly what
 * English shows today; never pass user content or demo data here.
 */
export function td(english:string,context?:string):string
export function td(english:string|undefined,context?:string):string|undefined
export function td(english:string|undefined,context?:string):string|undefined{
  if(locale==='en'||!english)return english
  const table=tables[locale]
  const text=(context?table[`${english}|${context}`]:undefined)??table[english]
  if(text===undefined){fallbacks.add(english);return english}
  return text
}

/** Translate a fragment only if it is a known UI word; data passes through unchanged and is not counted. */
export function tx(value:string):string{return locale==='en'?value:tables[locale][value]??value}

const lookup=(message:string):string|undefined=>{
  const exact=tables[locale][message]
  if(exact!==undefined)return exact
  for(const [pattern,render] of patterns){const match=pattern.exec(message);if(match)return render(match,part)}
  return undefined
}
/** A known message or field name inside another message. Unknown technical detail stays as it is. */
const part=(text:string):string=>{const found=lookup(text);if(found===undefined)fallbacks.add(text);return found??text}

/** Localise an error held in state or thrown by a service. Services keep their English messages. */
export function tm(message:string):string{
  if(locale==='en'||!message)return message
  const found=lookup(message)
  if(found!==undefined)return found
  fallbacks.add(message)
  return `操作未完成：${message}`
}

export function plural(count:number,forms:{one:MessageKey;other:MessageKey}){
  const key=new Intl.PluralRules(locale).select(count)==='one'?forms.one:forms.other
  return fill(tables[locale][key]??(en as Record<string,string>)[key],{count})
}

const intlLocale=(english:string)=>locale==='en'?english:'zh-CN'
export const formatDate=(value:string|number|Date,options?:Intl.DateTimeFormatOptions,english='en')=>new Date(value).toLocaleDateString(intlLocale(english),options)
export const formatTime=(value:string|number|Date,options?:Intl.DateTimeFormatOptions,english='en')=>new Date(value).toLocaleTimeString(intlLocale(english),options)
export const formatDateTime=(value:string|number|Date,options?:Intl.DateTimeFormatOptions,english='en')=>new Date(value).toLocaleString(intlLocale(english),options)
/** A recorded instant keeps its recorded zone, so it matches the edit fields beside it. */
export function formatRecorded(value:string):string{
  if(Number.isNaN(Date.parse(value)))return value
  return formatDateTime(value,{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
    ...(value.endsWith('Z')?{timeZone:'UTC',timeZoneName:'short'}:{})})
}
/** A size this app stored as "<n> bytes". Any other recorded size stays as it is. */
export function formatStoredSize(value:string):string{
  const count=/^(\d+) bytes$/.exec(value)?.[1]
  return count===undefined?value:t('{count} bytes',{count})
}
export const formatNumber=(value:number,options?:Intl.NumberFormatOptions)=>new Intl.NumberFormat(locale,options).format(value)
/** Formatter for callers that need their own options (e.g. a fixed time zone). */
export const dateFormatter=(options:Intl.DateTimeFormatOptions,english='en')=>new Intl.DateTimeFormat(intlLocale(english),options)
