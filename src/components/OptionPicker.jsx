// Variant buttons (grade, size, wattage...) used on the product page and in the quick-add panel.
import { useLang } from '../i18n/LanguageContext'

// What the current picks add up to: which required options are still missing, and the cart line text.
export function pickState(options = [], picked = {}) {
  const missing = options.filter((o) => !o.optional && !picked[o.key])
  const opt = missing.length ? undefined : options.filter((o) => picked[o.key]).map((o) => picked[o.key] + (o.unit || '')).join(', ')
  return { missing, opt }
}

const plural = (w) => (/s$/.test(w) ? w : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's')

// Short line for product cards, e.g. "Choose from 21 wattages and 3 colours".
export function optionSummary(options = [], lang = 'en', t = (s) => s) {
  const parts = options.filter((o) => !o.optional && o.values.length > 1).slice(0, 2)
    .map((o) => `${o.values.length} ${lang === 'kn' ? t(o.key) : plural(o.key.toLowerCase())}`)
  if (!parts.length) return ''
  return lang === 'kn' ? t('Choose from {list}', { list: parts.join(t(' and ')) }) : `Choose from ${parts.join(' and ')}`
}

export default function OptionPicker({ options, picked, setPicked, showMissing, compact = false }) {
  const { t, lang } = useLang()
  const { missing } = pickState(options, picked)
  const btn = compact ? 'px-3 py-1.5' : 'px-4 py-2'
  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      {options.map((o) => {
        const needed = showMissing && missing.includes(o)
        return (
          <fieldset key={o.key}>
            <legend className={`mb-1.5 text-sm font-semibold ${needed ? 'text-red-600' : 'text-navy'}`}>
              {t(o.key)}
              {o.optional && <span className="font-normal text-slate-400"> {t('(optional)')}</span>}
              {picked[o.key] && <span className="font-normal text-slate-500">: {picked[o.key]}{o.unit || ''}</span>}
            </legend>
            <div className="flex flex-wrap gap-2">
              {o.values.map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={picked[o.key] === v}
                  onClick={() => setPicked((x) => ({ ...x, [o.key]: o.optional && x[o.key] === v ? '' : v }))}
                  className={`rounded-lg border ${btn} text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    picked[o.key] === v ? 'border-navy bg-navy text-white' : needed ? 'border-red-300 bg-white text-slate-700 hover:border-navy' : 'border-slate-300 bg-white text-slate-700 hover:border-navy'
                  }`}
                >
                  {v}{o.unit || ''}
                </button>
              ))}
            </div>
            {o.hint && <p className="mt-1 text-xs text-slate-500">{o.hint}</p>}
          </fieldset>
        )
      })}
      {showMissing && missing.length > 0 && (
        <p className="text-sm font-medium text-red-600">{t('Choose {list} to continue.', { list: missing.map((o) => (lang === 'kn' ? t(o.key) : o.key.toLowerCase())).join(', ') })}</p>
      )}
    </div>
  )
}
