import { useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { LanguageContext } from './useLanguage'

/**
 * Provides global EN / Hindi / Hinglish UI translation state across the app.
 */
export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem('medcare_lang')
      return saved === 'hi' || saved === 'hinglish' ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = (nextLang) => {
    setLangState(nextLang)
    try {
      window.localStorage.setItem('medcare_lang', nextLang)
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }

  const copy = TRANSLATIONS[lang] || TRANSLATIONS.en
  const pick = (entry) => entry?.[lang] ?? entry?.en ?? ''

  return (
    <LanguageContext.Provider value={{ lang, setLang, copy, pick }}>
      {children}
    </LanguageContext.Provider>
  )
}
