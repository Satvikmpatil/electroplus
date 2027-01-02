import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { menu } from '../data/menu'
import { useLang } from '../i18n/LanguageContext'

const bar = 'rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:text-brand'

function useCloseOnNavigate(close) {
  const loc = useLocation()
  useEffect(() => { close() }, [loc.pathname, loc.search]) // eslint-disable-line react-hooks/exhaustive-deps
}

// Desktop: nav row with mega menus.
export default function DesktopNav() {
  const { t } = useLang()
  const [open, setOpen] = useState(null)
  useCloseOnNavigate(() => setOpen(null))
  return (
      <nav className="relative hidden border-t border-slate-100 md:block" onMouseLeave={() => setOpen(null)}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-2 px-4">
          <Link to="/products" className={bar}>{t('All Products')}</Link>
          {menu.map((m) => (
            <button key={m.key} onMouseEnter={() => setOpen(m.key)} onClick={() => setOpen(m.key)}
              className={`${bar} flex items-center gap-1 ${open === m.key ? '!text-brand' : ''}`} aria-expanded={open === m.key}>
              {t(m.label)} <ChevronDown size={14} className={`transition ${open === m.key ? 'rotate-180' : ''}`} />
            </button>
          ))}
          <Link to="/catalogues" className={bar}>{t('Catalogues')}</Link>
          <Link to="/bulk-quote" className={bar}>{t('Bulk Order')}</Link>
        </div>
        {menu.map((m) => open === m.key && (
          <div key={m.key} className="absolute inset-x-0 top-full z-50 border-t border-slate-100 bg-white shadow-xl">
            <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-8 px-6 py-6 lg:grid-cols-4">
              {m.groups.map((g) => (
                <div key={g.title}>
                  <h3 className="mb-2 font-display font-bold text-navy">{t(g.title)}</h3>
                  <ul className="space-y-1.5">
                    {g.items.map((i) => <li key={i.label}><Link to={i.to} className="text-sm text-slate-600 hover:text-brand">{t(i.label)}</Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </nav>
  )
}

// Mobile: hamburger button + slide-in drawer.
export function MobileMenu() {
  const { t } = useLang()
  const [drawer, setDrawer] = useState(false)
  useCloseOnNavigate(() => setDrawer(false))
  return (
    <>
      <button onClick={() => setDrawer(true)} aria-label={t('Open menu')} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-navy md:hidden"><Menu size={20} /></button>
      {drawer && (
        <div className="fixed inset-0 z-[60] flex md:hidden">
          <div className="flex w-[85%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b p-4"><span className="font-display text-lg font-bold text-navy">{t('Menu')}</span><button onClick={() => setDrawer(false)} aria-label={t('Close menu')}><X /></button></div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="mb-3 flex flex-col gap-1 border-b pb-3 font-semibold text-navy">
                <Link to="/products" className="py-2">{t('All Products')}</Link>
                <Link to="/catalogues" className="py-2">{t('Catalogues')}</Link>
                <Link to="/bulk-quote" className="py-2">{t('Bulk Order')}</Link>
              </div>
              {menu.map((m) => (
                <details key={m.key} className="group border-b py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-display font-bold text-navy">{t(m.label)}<ChevronDown size={16} className="transition group-open:rotate-180" /></summary>
                  {m.groups.map((g) => (
                    <div key={g.title} className="mb-3 pl-2">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">{t(g.title)}</p>
                      <ul className="space-y-1">{g.items.map((i) => <li key={i.label}><Link to={i.to} className="block py-1 text-sm text-slate-700">{t(i.label)}</Link></li>)}</ul>
                    </div>
                  ))}
                </details>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawer(false)} />
        </div>
      )}
    </>
  )
}
