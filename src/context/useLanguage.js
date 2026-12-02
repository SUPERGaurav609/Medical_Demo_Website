import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)

/**
 * Hook to access current language ('en' | 'hi' | 'hinglish'), setter, and copy dictionary.
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
