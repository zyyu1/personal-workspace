import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { formatDate, formatDateTime, formatNumber, formatTime, getLocale, plural, setLocale, subscribe, syncLocale, t, td, tm, tx, type Locale } from './core'

const api=(locale:Locale)=>({locale,setLocale,t,td,tm,tx,plural,formatDate,formatTime,formatDateTime,formatNumber})
const I18nContext=createContext<ReturnType<typeof api>|null>(null)

export function I18nProvider({children}:{children:ReactNode}){
  useState(()=>{syncLocale();return null})
  const locale=useSyncExternalStore(subscribe,getLocale)
  useEffect(syncLocale,[])
  return <I18nContext.Provider value={api(locale)}>{children}</I18nContext.Provider>
}

export function useI18n(){
  const value=useContext(I18nContext)
  if(!value)throw new Error('useI18n requires I18nProvider')
  return value
}
