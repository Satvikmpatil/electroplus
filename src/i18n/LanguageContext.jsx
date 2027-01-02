import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { QUOTE_HOURS } from '../data/bulk'
import { KN } from './kn'

// English / Kannada switch. The English text itself is the key: t('Get bulk quote') returns the
// Kannada line when Kannada is on, and the English text when it is off or no translation exists yet.
// Placeholders: t('Quotation in {hours} hours'). {hours} and {year} are always available.
// rich() also turns <b>..</b> in the text into bold, for sentences with a highlighted value.

const KEY = 'sk_lang'

const initial = () => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'kn' || saved === 'en') return saved
  } catch { /* storage blocked: fall through */ }
  // First visit: a phone set to Kannada gets the Kannada site.
  return /^kn\b/i.test(navigator.language || '') ? 'kn' : 'en'
}

const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))

const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (s) => s, rich: (s) => s, locale: 'en-IN' })

// eslint-disable-next-line react/prop-types
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initial)

  const t = useCallback(
    (text, vars = {}) => fill((lang === 'kn' && KN[text]) || text, { hours: QUOTE_HOURS, year: new Date().getFullYear(), ...vars }),
    [lang],
  )
  const rich = useCallback(
    (text, vars) => t(text, vars).split(/(<b>.*?<\/b>)/g).map((part, i) => (part.startsWith('<b>') ? <b key={i} className="text-navy">{part.slice(3, -4)}</b> : part)),
    [t],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('SocketKart: Wholesale Electricals for North Karnataka')
    try { localStorage.setItem(KEY, lang) } catch { /* storage blocked: the choice lasts until reload */ }
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t, rich, locale: lang === 'kn' ? 'kn-IN' : 'en-IN' }), [lang, t, rich])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(Ctx)
