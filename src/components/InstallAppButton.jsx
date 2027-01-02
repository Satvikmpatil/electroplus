import { useEffect, useState } from 'react'
import { Share, SquarePlus, X } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

// "Install app" tile shown above the WhatsApp button.
// Chrome, Edge and Android fire `beforeinstallprompt` when the site can be installed; we keep
// that event and open it when the tile is tapped. iPhones have no such event, so there the
// tile opens short "Add to Home Screen" steps instead. Hidden once the app is installed.

// Listen from the moment this file loads: the event can fire before React has rendered.
let deferred = null
const listeners = new Set()
const notify = () => listeners.forEach((fn) => fn())
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    notify()
  })
}

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export default function InstallAppButton() {
  const { t } = useLang()
  const [, rerender] = useState(0)
  const [help, setHelp] = useState(false)

  useEffect(() => {
    const fn = () => rerender((n) => n + 1)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])

  if (isStandalone()) return null
  const ios = isIOS()
  if (!deferred && !ios) return null

  const install = async () => {
    if (!deferred) return setHelp((v) => !v)
    const prompt = deferred
    try {
      prompt.prompt()
      await prompt.userChoice
    } catch {
      return // the browser refused to show its install dialog; keep the tile for another try
    }
    deferred = null // the event can only be used once
    notify()
  }

  return (
    <div className="relative">
      {help && (
        <div role="dialog" aria-label={t('Install SocketKart')} className="absolute bottom-0 right-full mr-3 w-64 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-xl">
          <button onClick={() => setHelp(false)} aria-label={t('Close')} className="absolute right-2 top-2 rounded p-1 text-slate-400 hover:text-navy"><X size={16} /></button>
          <p className="pr-5 font-display font-bold text-navy">{t('Add SocketKart to your phone')}</p>
          <ol className="mt-2 space-y-1.5">
            <li className="flex items-center gap-2">1. {t('Tap Share in Safari')} <Share size={16} className="shrink-0 text-navy" /></li>
            <li className="flex items-center gap-2">2. {t('Tap Add to Home Screen')} <SquarePlus size={16} className="shrink-0 text-navy" /></li>
          </ol>
        </div>
      )}
      <button
        onClick={install}
        title={t('Install the SocketKart app')}
        aria-label={t('Install the SocketKart app')}
        aria-expanded={ios && !deferred ? help : undefined}
        className="flex w-14 flex-col items-center gap-0.5 rounded-2xl border border-slate-200 bg-white py-2 shadow-lg shadow-black/15 transition hover:scale-105 hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <img src="/icon-192.png" alt="" className="h-8 w-8" />
        <span className="text-xs font-bold text-navy">{t('App')}</span>
      </button>
    </div>
  )
}
