import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ShoppingCart, X } from 'lucide-react'
import OptionPicker, { pickState } from './OptionPicker'
import QtyInput from './QtyInput'
import { useCart } from '../context/CartContext'
import { useLang } from '../i18n/LanguageContext'

// Pick options and quantity for one product and add it to the cart without leaving the list.
// Bottom sheet on phones, centred dialog on larger screens.
export default function QuickAdd({ p, initial = {}, onClose }) {
  const { add } = useCart()
  const { t } = useLang()
  const [picked, setPicked] = useState(() => Object.fromEntries(Object.entries(initial).filter(([k, v]) => p.options.find((o) => o.key === k)?.values.includes(v))))
  const [qty, setQty] = useState(1)
  const [showMissing, setShowMissing] = useState(false)
  const [added, setAdded] = useState([])
  const box = useRef(null)
  const close = useRef(onClose)
  close.current = onClose
  const { opt } = pickState(p.options, picked)

  useEffect(() => {
    const prev = document.activeElement
    box.current?.focus()
    const esc = (e) => e.key === 'Escape' && close.current()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; prev?.focus?.() }
  }, [])

  const addLine = () => {
    if (!opt) { setShowMissing(true); return }
    add(p.id, qty, opt, { quiet: true })
    setAdded((a) => [...a, `${qty} × ${opt}`])
    setShowMissing(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        ref={box}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={t('Choose options for {name}', { name: p.name })}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full flex-col rounded-t-2xl bg-white outline-none sm:max-w-lg sm:rounded-2xl"
      >
        <div className="flex items-start gap-3 border-b border-slate-200 p-4">
          {p.hasPhoto
            ? <img src={p.image} alt="" className="h-16 w-16 shrink-0 rounded-lg bg-navy-50 object-contain mix-blend-multiply" />
            : <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-navy-50 font-display text-2xl font-extrabold text-navy/70">{p.brand[0]}</span>}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-500">{p.brand}</p>
            <h2 className="font-display text-base font-bold leading-snug text-navy">{p.name}</h2>
            <Link to={`/product/${p.id}`} className="text-xs font-semibold text-brand hover:underline">{t('Full details and specifications')}</Link>
          </div>
          <button onClick={onClose} aria-label={t('Close')} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <OptionPicker options={p.options} picked={picked} setPicked={setPicked} showMissing={showMissing} compact />
        </div>

        <div className="border-t border-slate-200 p-4">
          {added.length > 0 && (
            <div className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-800">
              {added.map((a, i) => <p key={i} className="flex items-center gap-1.5"><Check size={15} className="shrink-0" /> {t('Added {item}', { item: a })}</p>)}
              <p className="mt-1 text-xs text-green-700">{t('Need another size or colour? Change the options and add again.')}</p>
            </div>
          )}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-navy">{t('Quantity')}</span>
            <QtyInput width="w-20" value={qty} min={1} onChange={setQty} />
            <button onClick={addLine} className="btn-primary flex-1 whitespace-nowrap py-2.5"><ShoppingCart size={17} /> {t('Add to cart')}</button>
          </div>
          {added.length > 0 && (
            <div className="mt-3 flex gap-3">
              <button onClick={onClose} className="btn-outline flex-1 py-2 text-sm">{t('Keep shopping')}</button>
              <Link to="/cart" className="btn-navy flex-1 py-2 text-sm">{t('Go to cart')}</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
