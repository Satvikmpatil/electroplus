import { useLayoutEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import InstallAppButton from './InstallAppButton'

const NO_BAR = ['/bulk-quote', '/cart', '/login']

export default function Layout() {
  const { pathname, search } = useLocation()
  const { t } = useLang()
  const bar = !NO_BAR.includes(pathname)
  // Every page change starts at the top.
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [pathname, search])
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Phones: the bulk quote is always one tap away (hidden where it would repeat the page's own action). */}
      {/* Install app and WhatsApp, stacked bottom-right; lifted above the phone's quote bar. */}
      <div className={`fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6 lg:bottom-6 ${bar ? 'bottom-[5.25rem]' : 'bottom-5'}`}>
        <InstallAppButton />
        <WhatsAppButton />
      </div>
      {bar && (
        <>
          <div className="h-16 lg:hidden" />
          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-2.5 backdrop-blur lg:hidden">
            <Link to="/bulk-quote" className="btn-primary w-full py-3"><ClipboardList size={18} /> {t('Send your list, get a quote in {hours} hours')}</Link>
          </div>
        </>
      )}
    </div>
  )
}
