import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { wedding } from './wedding.ts'

export type Lang = 'it' | 'en'
export const languages: Lang[] = ['it', 'en']

/** Translations live next to the component that uses them: `const text: Localized<{...}> = { it: {...}, en: {...} }`. */
export type Localized<T> = Record<Lang, T>

interface LanguageState {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageState | null>(null)
const STORAGE_KEY = 'lang'

const initialLang = (): Lang => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (languages.includes(stored as Lang)) return stored as Lang
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'it'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = wedding.partners.join(' & ')
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageState {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}

/** Picks the current language from a component's local translations. */
export function useT<T>(text: Localized<T>): T {
  return text[useLanguage().lang]
}
