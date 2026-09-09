import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
type Language = 'et' | 'en'
const LanguageContext = createContext({ language: 'et' as Language, setLanguage: (_: Language) => {}, t: (et: string, _en: string) => et })
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const query = new URLSearchParams(window.location.search).get('lang')
    if (query === 'en' || query === 'et') return query
    try { return localStorage.getItem('jam-language') === 'en' ? 'en' : 'et' } catch { return 'et' }
  })
  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'et' ? 'TÜ Mängujämm 2026 · 9.–11. oktoober' : 'UT Game Jam 2026 · 9–11 October'
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'et' ? 'Tule ja tee oma esimene mäng! TÜ Mängujämm 9.–11. oktoobril 2026 Delta keskuses Tartus ja veebis. Kõik oskustasemed on oodatud.' : 'Come and make your first game! UT Game Jam, 9–11 October 2026 at Delta in Tartu and online. All experience levels welcome.')
    try { localStorage.setItem('jam-language', language) } catch { /* Storage is optional. */ }
    const url = new URL(window.location.href)
    url.searchParams.set('lang', language)
    window.history.replaceState(null, '', url)
  }, [language])
  return <LanguageContext.Provider value={{ language, setLanguage, t: (et, en) => language === 'et' ? et : en }}>{children}</LanguageContext.Provider>
}
export const useLanguage = () => useContext(LanguageContext)

