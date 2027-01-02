import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import QtyInput from './QtyInput'
import QuickAdd from './QuickAdd'
import { optionSummary } from './OptionPicker'
import { inr, onRequest, savePct } from '../data/products'
import { useCart } from '../context/CartContext'
import { useLang } from '../i18n/LanguageContext'

export default function ProductCard({ p, sel }) {
  const qs = sel && p.options && Object.keys(sel).length ? '?' + new URLSearchParams(sel).toString() : ''
  const href = `/product/${p.id}${qs}`
  const { add } = useCart()
  const { t, lang } = useLang()
  const [qty, setQty] = useState(p.moq)
  const [picking, setPicking] = useState(false)
  const out = p.stock === 0
  const summary = optionSummary(p.options, lang, t)
  return (
    <div className="card flex min-w-0 flex-col overflow-hidden p-3 transition hover:border-navy-100 hover:shadow-md sm:p-4">
      <Link to={href} className="relative block overflow-hidden rounded-lg bg-navy-50">
        {p.hasPhoto
          ? <img src={p.image} alt={p.name} className="h-28 w-full object-contain mix-blend-multiply sm:h-40" loading="lazy" />
          : <span className="flex h-28 w-full flex-col items-center justify-center px-2 text-center sm:h-40">
            <span className="break-words font-display text-xl font-extrabold leading-tight text-navy/80 sm:text-2xl">{p.brand}</span>
            <span className="mt-1 text-[11px] text-slate-400">{t('Photo coming soon')}</span>
          </span>}
        {savePct(p) > 0 && <span className="chip absolute left-2 top-2 bg-brand text-white">{t('Save {n}%', { n: savePct(p) })}</span>}
      </Link>
      <p className="mt-3 text-xs font-bold text-brand-dark">{p.brand}</p>
      <h3 className="mt-0.5 line-clamp-2 break-words text-sm font-semibold leading-snug text-navy sm:text-base"><Link to={href} className="hover:text-brand">{p.name}</Link></h3>
      {summary && <p className="mt-1 text-xs text-slate-500">{summary}</p>}
      <div className="mt-auto pt-3">
        {onRequest(p)
          ? <p className="text-sm font-semibold text-slate-600">{t('Price on request')}</p>
          : <p className="flex items-baseline gap-2"><span className="font-display text-xl font-extrabold text-navy">{inr(p.price)}</span>{p.retail > p.price && <span className="text-xs text-slate-400 line-through">{inr(p.retail)}</span>}</p>}
        {out && <p className="text-xs font-bold text-red-600">{t('Out of stock')}</p>}
        <div className="mt-2 flex items-center gap-2 max-sm:flex-col max-sm:items-stretch">
          {p.options
            ? <button onClick={() => setPicking(true)} className="btn-navy flex-1 whitespace-nowrap px-3 max-sm:py-2 max-sm:text-sm"><ShoppingCart size={16} /> {t('Select & add')}</button>
            : <>
              <QtyInput width="w-20 max-sm:w-full" value={qty} min={p.moq} onChange={setQty} />
              <button disabled={out} onClick={() => add(p.id, qty)} className="btn-navy flex-1 whitespace-nowrap px-3 max-sm:py-2 max-sm:text-sm disabled:opacity-50"><ShoppingCart size={16} /> {t('Add to cart')}</button>
            </>}
        </div>
      </div>
      {picking && <QuickAdd p={p} initial={sel} onClose={() => setPicking(false)} />}
    </div>
  )
}
