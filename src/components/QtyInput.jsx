import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'

// Plain number box: type the quantity you want.
// - default: the value updates as you type (used on product cards, so "Add to Cart" adds what you typed)
// - apply: shows an "Update" button and only changes the value when you press it or hit Enter (cart, bulk list)
export default function QtyInput({ value, onChange, min = 1, max = 99999, apply = false, width = 'w-24' }) {
  const { t } = useLang()
  const [draft, setDraft] = useState(String(value))
  useEffect(() => setDraft(String(value)), [value])

  const clamp = (n) => Math.min(max, Math.max(min, n))
  const commit = (raw = draft) => {
    const n = parseInt(raw, 10)
    const v = Number.isFinite(n) ? clamp(n) : value
    onChange(v)
    setDraft(String(v))
  }
  const type = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 5)
    setDraft(digits)
    const n = parseInt(digits, 10)
    if (!apply && Number.isFinite(n) && n >= min) onChange(clamp(n))
  }
  const changed = apply && draft !== String(value)

  return (
    <div className="flex items-center gap-2">
      <input
        aria-label={t('Quantity')}
        value={draft}
        onChange={type}
        onFocus={(e) => e.target.select()}
        onBlur={() => !apply && commit()}
        onKeyDown={(e) => e.key === 'Enter' && (apply ? commit() : e.currentTarget.blur())}
        inputMode="numeric"
        placeholder={t('Qty')}
        className={`${width} rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-sm font-semibold outline-none focus:border-navy focus:ring-2 focus:ring-navy-100`}
      />
      {changed && (
        <button type="button" onClick={() => commit()} className="rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white hover:bg-navy-700">
          {t('Update')}
        </button>
      )}
    </div>
  )
}
