import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpDown, Check, ChevronDown, SlidersHorizontal, X, LayoutGrid } from 'lucide-react'
import { categories, products } from '../data/products'
import { ALL_OPTIONS } from '../data/options'
import { categoryIcon, categoryShort } from '../data/categoryIcons'
import ProductCard from '../components/ProductCard'
import { useLang } from '../i18n/LanguageContext'
import { KN } from '../i18n/kn'

const PAGE = 48
const DEFAULT = { brands: [], types: [], opts: {}, min: '', max: '' }
const optSel = (f, key) => f.opts[key] || []
const RANGES = [['Under ₹100', '', 100], ['₹100 – ₹500', 100, 500], ['₹500 – ₹1,000', 500, 1000], ['₹1,000 – ₹5,000', 1000, 5000], ['Above ₹5,000', 5000, '']]
// Product names start with the brand, so name order is brand order.
const SORTS = [['relevance', 'Recommended'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['az', 'Brand: A to Z'], ['za', 'Brand: Z to A']]
const SORT_FN = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  az: (a, b) => a.name.localeCompare(b.name),
  za: (a, b) => b.name.localeCompare(a.name),
}
const OPEN_OPTION_GROUPS = 2

const tally = (list, key) => {
  const m = new Map()
  list.forEach((p) => p[key] && m.set(p[key], (m.get(p[key]) || 0) + 1))
  return [...m.entries()].sort((a, b) => b[1] - a[1])
}
const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

function Group({ title, children, open = true }) {
  return (
    <details open={open} className="group border-b border-slate-200 pb-4 last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between py-1 font-semibold text-navy">
        {title}<ChevronDown size={16} className="transition group-open:rotate-180" />
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  )
}

function Checks({ items, selected, onToggle, limit = 8 }) {
  const { t } = useLang()
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, limit)
  return (
    <div className="space-y-1.5 text-sm">
      {shown.map(([name, n]) => (
        <label key={name} className="flex cursor-pointer items-start gap-2">
          <input type="checkbox" className="mt-0.5 shrink-0" checked={selected.includes(name)} onChange={() => onToggle(name)} />
          <span className="flex-1 leading-snug">{t(name)}</span>
          <span className="text-xs text-slate-400">{n}</span>
        </label>
      ))}
      {items.length > limit && (
        <button onClick={() => setAll(!all)} className="text-xs font-semibold text-brand">{all ? t('Show less') : t('Show {n} more', { n: items.length - limit })}</button>
      )}
    </div>
  )
}

// Site-styled sort menu (the native <select> looked out of place).
function SortMenu({ value, options, onChange }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc) }
  }, [open])
  const label = options.find(([v]) => v === value)?.[1]
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-2 rounded-full border bg-white py-2 pl-3.5 pr-3 text-sm transition hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${open ? 'border-navy' : 'border-slate-300'}`}
      >
        <ArrowUpDown size={15} className="text-slate-500" />
        <span className="hidden text-slate-500 sm:inline">{t('Sort:')}</span>
        <span className="font-semibold text-navy">{t(label)}</span>
        <ChevronDown size={15} className={`text-navy transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" aria-label={t('Sort products')} className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg">
          {options.map(([v, l]) => (
            <li key={v}>
              <button
                type="button"
                role="option"
                aria-selected={v === value}
                onClick={() => { onChange(v); setOpen(false) }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm ${v === value ? 'bg-navy-50 font-semibold text-navy' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                {t(l)}{v === value && <Check size={16} className="text-brand" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// One tile per product type: what it is, how many brands, and a photo when we have one.
function TypeTile({ tile, onPick }) {
  const { t } = useLang()
  const Icon = categoryIcon(tile.category)
  const more = tile.brands.length - 3
  return (
    <button onClick={() => onPick(tile)} className="card group flex flex-col p-3 text-left transition hover:border-navy hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:p-4">
      <span className="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-navy-50 sm:h-32">
        {tile.image
          ? <img src={tile.image} alt="" className="h-full w-full object-contain mix-blend-multiply" loading="lazy" />
          : <Icon size={40} strokeWidth={1.5} className="text-navy/60" />}
      </span>
      <span className="mt-3 font-display text-sm font-bold leading-snug text-navy group-hover:text-brand sm:text-base">{t(tile.type)}</span>
      <span className="mt-1 text-xs text-slate-500">
        <b className="font-semibold text-slate-700">{t('{n} brands:', { n: tile.brands.length })}</b> {tile.brands.slice(0, 3).join(', ')}{more > 0 && t(' and {n} more', { n: more })}
      </span>
    </button>
  )
}

export default function Products() {
  const { t: tr, locale } = useLang()
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('relevance')
  const rawType = params.get('type') || ''
  const [f, setF] = useState({ ...DEFAULT, types: rawType ? [rawType] : [] })
  const [drawer, setDrawer] = useState(false)
  const [shown, setShown] = useState(PAGE)
  const cat = params.get('category') || ''
  const view = params.get('view') || ''
  const q = (params.get('q') || '').toLowerCase().trim()
  const upd = (patch) => setF((s) => ({ ...s, ...patch }))

  // Products matching category + search only: the base for every filter count.
  const base = useMemo(
    () => products.filter((p) => (!cat || p.category === cat) && (!q || `${p.name} ${p.brand} ${p.code} ${p.type} ${KN[p.type] || ''}`.toLowerCase().includes(q))),
    [cat, q],
  )
  // A ?type= that isn't in this category (e.g. left over from another one) is ignored.
  const typeParam = rawType && base.some((p) => p.type === rawType) ? rawType : ''
  const priced = base.some((p) => p.price > 0)
  const lo = f.min === '' ? 0 : +f.min
  const hi = f.max === '' ? Infinity : +f.max
  // Apply all filters except `skip`, so each group's counts ignore its own selection.
  const run = (skip) => base.filter((p) =>
    (skip === 'brands' || !f.brands.length || f.brands.includes(p.brand)) &&
    (skip === 'types' || !f.types.length || f.types.includes(p.type)) &&
    ALL_OPTIONS.every((o) => skip === 'opt:' + o.key || !optSel(f, o.key).length || (p.options?.find((x) => x.key === o.key)?.values || []).some((v) => optSel(f, o.key).includes(v))) &&
    p.price >= lo && p.price <= hi)

  const list = useMemo(() => {
    const r = run()
    return SORT_FN[sort] ? [...r].sort(SORT_FN[sort]) : r
  }, [base, f, sort]) // eslint-disable-line react-hooks/exhaustive-deps
  const typeItems = useMemo(() => tally(run('types'), 'type'), [base, f]) // eslint-disable-line react-hooks/exhaustive-deps
  const brandItems = useMemo(() => tally(run('brands'), 'brand'), [base, f]) // eslint-disable-line react-hooks/exhaustive-deps
  const optItems = (key) => {
    const l = run('opt:' + key)
    return ALL_OPTIONS.find((o) => o.key === key).values
      .map((v) => [v, l.filter((p) => p.options?.find((x) => x.key === key)?.values.includes(v)).length])
      .filter(([, n]) => n > 0)
  }
  // Variant filters (size, rating, wattage...) only make sense once the list is narrowed to a category or product type.
  const scoped = f.types.length ? base.filter((p) => f.types.includes(p.type)) : base
  const narrowed = !!(cat || f.types.length || q)
  const optKeys = narrowed ? ALL_OPTIONS.filter((o) => scoped.some((p) => p.options?.some((x) => x.key === o.key))) : []

  // Product types in the current category (or everywhere), in catalogue order.
  const typeTiles = useMemo(() => {
    const m = new Map()
    base.forEach((p) => {
      if (!p.type) return
      const t = m.get(p.type) || { type: p.type, category: p.category, brands: [], image: null }
      t.brands.push(p.brand)
      if (!t.image && p.hasPhoto) t.image = p.image
      m.set(p.type, t)
    })
    return [...m.values()]
  }, [base])
  const showTiles = !typeParam && !q && view !== 'all' && !f.types.length

  useEffect(() => setShown(PAGE), [cat, q, sort, f])
  useEffect(() => { setF((s) => ({ ...s, types: typeParam ? [typeParam] : [] })) }, [typeParam])
  // Drop product types that don't exist in the current category/search (e.g. a stale ?type= from another category).
  useEffect(() => {
    setF((s) => {
      const types = s.types.filter((t) => base.some((p) => p.type === t))
      return types.length === s.types.length ? s : { ...s, types }
    })
  }, [base, typeParam])

  const go = (patch) => {
    const n = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? n.set(k, v) : n.delete(k)))
    setParams(n)
    window.scrollTo({ top: 0 })
  }
  // Type, brand and variant filters belong to a category or type, so moving between them starts fresh.
  const setCat = (id) => { setF(DEFAULT); go({ category: id, type: '', view: '' }) }
  const pickType = (t) => { setF({ ...DEFAULT, types: [t.type] }); go({ category: t.category, type: t.type, view: '' }) }
  const resetFilters = () => setF({ ...DEFAULT, types: typeParam ? [typeParam] : [] })

  // Menu links only carry ?type=, so take the category from the type when the URL has none.
  const homeCat = cat || (typeParam && typeTiles.find((t) => t.type === typeParam)?.category) || ''
  const catName = categories.find((c) => c.id === homeCat)?.name
  const catLabel = catName ? tr(catName) : ''
  const backToTypes = () => { setF(DEFAULT); go({ category: homeCat, type: '', view: '' }) }
  const siblings = typeParam ? typeTiles.filter((t) => t.category === homeCat) : []
  // Options that have exactly one value ticked are carried to the product card and pre-selected when choosing.
  const single = Object.fromEntries(Object.entries(f.opts).filter(([, v]) => v.length === 1).map(([k, v]) => [k, v[0]]))
  const priceOn = f.min !== '' || f.max !== ''
  const chips = [
    ...(typeParam ? [] : f.types.map((v) => [tr(v), () => upd({ types: toggle(f.types, v) })])),
    ...f.brands.map((v) => [v, () => upd({ brands: toggle(f.brands, v) })]),
    ...ALL_OPTIONS.flatMap((o) => optSel(f, o.key).map((v) => [`${tr(o.key)}: ${v}${o.unit || ''}`, () => upd({ opts: { ...f.opts, [o.key]: toggle(optSel(f, o.key), v) } })])),
    ...(priceOn ? [[`₹${f.min || 0} – ${f.max ? '₹' + f.max : tr('any')}`, () => upd({ min: '', max: '' })]] : []),
  ]
  const input = 'input !py-1.5 text-sm'
  const title = q ? tr('Results for "{q}"', { q }) : typeParam ? tr(typeParam) : catLabel || tr('All Products')

  const panel = (
    <div className="space-y-4">
      {!typeParam && <Group title={tr('Product type')}><Checks items={typeItems} selected={f.types} onToggle={(v) => upd({ types: toggle(f.types, v) })} /></Group>}
      <Group title={tr('Brand')}><Checks items={brandItems} selected={f.brands} onToggle={(v) => upd({ brands: toggle(f.brands, v) })} /></Group>
      {optKeys.map((o, i) => (
        <Group key={o.key} title={tr(o.key) + (o.unit ? ` (${o.unit.trim()})` : '')} open={i < OPEN_OPTION_GROUPS || optSel(f, o.key).length > 0}>
          <Checks items={optItems(o.key)} selected={optSel(f, o.key)} onToggle={(v) => upd({ opts: { ...f.opts, [o.key]: toggle(optSel(f, o.key), v) } })} limit={10} />
        </Group>
      ))}
      {priced && (
        <Group title={tr('Price')}>
          <div className="flex items-center gap-2">
            <input type="number" min="0" inputMode="numeric" placeholder={tr('Min')} className={input} value={f.min} onChange={(e) => upd({ min: e.target.value })} />
            <span className="text-slate-400">–</span>
            <input type="number" min="0" inputMode="numeric" placeholder={tr('Max')} className={input} value={f.max} onChange={(e) => upd({ max: e.target.value })} />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {RANGES.map(([label, a, b]) => (
              <button key={label} onClick={() => upd({ min: a, max: b })} className={`chip ${f.min === a && f.max === b ? '!bg-navy !text-white' : ''}`}>{tr(label)}</button>
            ))}
          </div>
        </Group>
      )}
      {chips.length > 0 && <button onClick={resetFilters} className="btn-outline w-full">{tr('Clear filters')}</button>}
    </div>
  )

  const pill = (on) => `rounded-lg border px-3 py-2 text-left text-xs sm:px-4 sm:text-sm font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-navy hover:border-navy'}`
  const tileGrid = 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4'

  return (
    <div className="mx-auto max-w-[1280px] px-3 py-5 sm:px-4 sm:py-8">
      {typeParam && (
        <button onClick={backToTypes} className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-brand">
          <ArrowLeft size={15} /> {tr('Back to {name}', { name: catName ? catLabel : tr('all products') })}
        </button>
      )}
      <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{title}</h1>
      <p className="mt-1 max-w-2xl text-sm text-slate-500">
        {showTiles
          ? tr('Pick what you need, then choose the brand, size and quantity. Prices come in your quotation from verified wholesalers.')
          : tr('Choose options and add to cart. We send you a quotation with wholesale prices before you pay.')}
      </p>

      {!typeParam && (
        // "All" plus the 8 categories: one row of nine on desktop, 3 x 3 on phones, so every tile is equal.
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-9">
          {[{ id: '', name: 'All products' }, ...categories].map((c) => {
            const Icon = c.id ? categoryIcon(c.id) : LayoutGrid
            const on = cat === c.id
            return (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                title={c.id ? tr(c.name) : tr('All products')}
                aria-pressed={on}
                className={`flex flex-col items-center gap-2 rounded-lg border px-1.5 py-3 text-center transition ${on ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-brand hover:shadow-md'}`}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${on ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand'}`}><Icon size={22} /></span>
                <span className="flex min-h-8 items-center text-xs font-semibold leading-4 sm:text-[13px]">{tr(categoryShort(c))}</span>
              </button>
            )
          })}
        </div>
      )}
      {siblings.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {siblings.map((s) => <button key={s.type} onClick={() => s.type !== typeParam && pickType(s)} className={pill(s.type === typeParam)}>{tr(s.type)}</button>)}
        </div>
      )}

      {showTiles ? (
        <div className="mt-6 space-y-10">
          {(cat ? categories.filter((c) => c.id === cat) : categories).map((c) => {
            const tiles = typeTiles.filter((t) => t.category === c.id)
            if (!tiles.length) return null
            const Icon = categoryIcon(c.id)
            return (
              <section key={c.id}>
                {!cat && (
                  <div className="mb-3 flex items-end justify-between gap-3">
                    <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy sm:text-xl"><Icon size={20} className="shrink-0 text-brand" /> {tr(c.name)}</h2>
                    <button onClick={() => setCat(c.id)} className="shrink-0 text-sm font-semibold text-navy hover:text-brand">{tr('Open')}</button>
                  </div>
                )}
                <div className={tileGrid}>{tiles.map((x) => <TypeTile key={x.type} tile={x} onPick={pickType} />)}</div>
              </section>
            )
          })}
          <p className="text-center text-sm text-slate-500">
            {tr('Know the brand already?')} <button onClick={() => go({ view: 'all' })} className="font-semibold text-brand hover:underline">{tr('See all {n} products in one list', { n: base.length })}</button>
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-6 lg:grid-cols-[250px_1fr] lg:gap-8">
          <aside className="card hidden h-fit max-h-[calc(100vh-7rem)] overflow-y-auto p-5 lg:sticky lg:top-24 lg:block">{panel}</aside>
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <button onClick={() => setDrawer(true)} className="btn-outline !px-3 !py-2 text-sm lg:hidden"><SlidersHorizontal size={16} /> {tr('Filters')}{chips.length > 0 && ` (${chips.length})`}</button>
              <p className="text-sm text-slate-500">{list.length.toLocaleString(locale)} {tr(list.length === 1 ? 'product' : 'products')}</p>
              <SortMenu value={sort} onChange={setSort} options={SORTS.filter(([v]) => priced || !['low', 'high'].includes(v))} />
            </div>

            {chips.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {chips.map(([label, off]) => (
                  <button key={label} onClick={off} className="chip !bg-navy-50 !text-navy">{label} <X size={12} className="ml-1 inline" /></button>
                ))}
                <button onClick={resetFilters} className="text-xs font-semibold text-brand">{tr('Clear all')}</button>
              </div>
            )}

            {list.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">{list.slice(0, shown).map((p) => <ProductCard key={p.id} p={p} sel={single} />)}</div>
            ) : (
              <div className="card p-8 text-center text-slate-500">
                <p>{tr('Nothing matches these filters.')}</p>
                <button className="mt-2 font-semibold text-brand" onClick={resetFilters}>{tr('Clear filters')}</button>
              </div>
            )}
            {list.length > shown && <button onClick={() => setShown((n) => n + PAGE)} className="btn-outline mx-auto mt-8 flex">{tr('Show more ({n} left)', { n: (list.length - shown).toLocaleString(locale) })}</button>}
          </div>
        </div>
      )}

      {drawer && !showTiles && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="flex w-[88%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b p-4"><h2 className="text-lg font-bold text-navy">{tr('Filters')}</h2><button onClick={() => setDrawer(false)} aria-label={tr('Close filters')}><X /></button></div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="border-t p-3"><button onClick={() => setDrawer(false)} className="btn-primary w-full">{tr('Show {n} products', { n: list.length.toLocaleString(locale) })}</button></div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawer(false)} />
        </div>
      )}
    </div>
  )
}
