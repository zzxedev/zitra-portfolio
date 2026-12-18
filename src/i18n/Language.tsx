import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import type { Language } from '../types'
import { copy } from './copy'
import { profile } from '../data/profile'

const key = 'portfolio.language'
function initialLanguage(): Language {
  try {
    return localStorage.getItem(key) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

const Locale = createContext<{
  lang: Language
  change: (lang: Language) => void
  t: typeof copy.en
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, change] = useState(initialLanguage)
  const t = copy[lang]
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.title = profile.name + ' Portfolio — ' + t.role.join(' & ')
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.intro)
    try { localStorage.setItem(key, lang) } catch { /* Private browsing can block storage. */ }
  }, [lang, t])
  return <Locale.Provider value={{ lang, change, t }}>{children}</Locale.Provider>
}

export function useLanguage() {
  const value = useContext(Locale)
  if (!value) throw new Error('LanguageProvider missing')
  return value
}
