import { Languages } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

// Shows the language you would switch TO, in that language's own script.
export default function LanguageToggle() {
  const { lang, setLang } = useLang()
  const kn = lang === 'kn'
  return (
    <button
      type="button"
      onClick={() => setLang(kn ? 'en' : 'kn')}
      lang={kn ? 'en' : 'kn'}
      aria-label={kn ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ (Switch to Kannada)'}
      className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 sm:px-3 py-2 text-sm font-semibold text-navy transition hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Languages size={17} className="hidden text-brand sm:block" />
      {kn ? 'English' : 'ಕನ್ನಡ'}
    </button>
  )
}
