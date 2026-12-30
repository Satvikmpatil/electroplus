import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'

const PAGE = 48
const MAX = Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000
const DEFAULT = { brands: [], types: [], finishes: [], min: '', max: '', photoOnly: false }
const RANGES = [['Under ₹100', '', 100], ['₹100 – ₹500', 100, 500], ['₹500 – ₹1,000', 500, 1000], ['₹1,000 – ₹5,000', 1000, 5000], ['Above ₹5,000', 5000, '']]
const SORTS = [['relevance', 'Relevance'], ['low', 'Price: Low to High'], ['high', 'Price: High to Low'], ['az', 'Name: A to Z'], ['za', 'Name: Z to A']]
const SORT_FN = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  az: (a, b) => a.name.localeCompare(b.name),
  za: (a, b) => b.name.localeCompare(a.name),
}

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
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, limit)
  return (
    <div className="space-y-1.5 text-sm">
      {shown.map(([name, n]) => (
        <label key={name} className="flex cursor-pointer items-start gap-2">
          <input type="checkbox" className="mt-0.5 shrink-0" checked={selected.includes(name)} onChange={() => onToggle(name)} />
          <span className="flex-1 leading-snug">{name}</span>
          <span className="text-xs text-slate-400">{n}</span>
        </label>
      ))}
      {items.length > limit && (
        <button onClick={() => setAll(!all)} className="text-xs font-semibold text-brand">{all ? 'Show less' : `Show ${items.length - limit} more`}</button>
      )}
    </div>
  )
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('relevance')
  const typeParam = params.get('type') || ''
  const [f, setF] = useState({ ...DEFAULT, types: typeParam ? [typeParam] : [] })
  const [drawer, setDrawer] = useState(false)
  const [shown, setShown] = useState(PAGE)
  const cat = params.get('category') || ''
  const q = (params.get('q') || '').toLowerCase().trim()
  const upd = (patch) => setF((s) => ({ ...s, ...patch }))

  // Products matching category + search only: the base for every filter count.
  const base = useMemo(
    () => products.filter((p) => (!cat || p.category === cat) && (!q || `${p.name} ${p.brand} ${p.code} ${p.type}`.toLowerCase().includes(q))),
    [cat, q],
  )
  const lo = f.min === '' ? 0 : +f.min
  const hi = f.max === '' ? Infinity : +f.max
  // Apply all filters except `skip`, so each group's counts ignore its own selection.
  const run = (skip) => base.filter((p) =>
    (skip === 'brands' || !f.brands.length || f.brands.includes(p.brand)) &&
    (skip === 'types' || !f.types.length || f.types.includes(p.type)) &&
    (skip === 'finishes' || !f.finishes.length || f.finishes.includes(p.finish)) &&
    p.price >= lo && p.price <= hi && (!f.photoOnly || p.hasPhoto))

  const list = useMemo(() => {
    const r = run()
    return SORT_FN[sort] ? [...r].sort(SORT_FN[sort]) : r
  }, [base, f, sort]) // eslint-disable-line react-hooks/exhaustive-deps
  const typeItems = useMemo(() => tally(run('types'), 'type'), [base, f]) // eslint-disable-line react-hooks/exhaustive-deps
  const brandItems = useMemo(() => tally(run('brands'), 'brand'), [base, f]) // eslint-disable-line react-hooks/exhaustive-deps
  const finishItems = useMemo(() => tally(run('finishes'), 'finish'), [base, f]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setShown(PAGE), [cat, q, sort, f])
  useEffect(() => { setF((s) => ({ ...s, types: typeParam ? [typeParam] : [] })) }, [typeParam])

  const setCat = (id) => {
    const n = new URLSearchParams(params)
    id ? n.set('category', id) : n.delete('category')
    setParams(n)
  }
  const catName = categories.find((c) => c.id === cat)?.name
  const priceOn = f.min !== '' || f.max !== ''
  const chips = [
    ...f.types.map((v) => [v, () => upd({ types: toggle(f.types, v) })]),
    ...f.brands.map((v) => [v, () => upd({ brands: toggle(f.brands, v) })]),
    ...f.finishes.map((v) => [v, () => upd({ finishes: toggle(f.finishes, v) })]),
    ...(priceOn ? [[`₹${f.min || 0} – ${f.max ? '₹' + f.max : 'any'}`, () => upd({ min: '', max: '' })]] : []),
    ...(f.photoOnly ? [['With photos', () => upd({ photoOnly: false })]] : []),
  ]
  const input = 'input !py-1.5 text-sm'

  const panel = (
    <div className="space-y-4">
      <Group title="Product type"><Checks items={typeItems} selected={f.types} onToggle={(v) => upd({ types: toggle(f.types, v) })} limit={20} /></Group>
      <Group title="Brand"><Checks items={brandItems} selected={f.brands} onToggle={(v) => upd({ brands: toggle(f.brands, v) })} /></Group>
      <Group title="Price">
        <div className="flex items-center gap-2">
          <input type="number" min="0" inputMode="numeric" placeholder="Min" className={input} value={f.min} onChange={(e) => upd({ min: e.target.value })} />
          <span className="text-slate-400">to</span>
          <input type="number" min="0" inputMode="numeric" placeholder="Max" className={input} value={f.max} onChange={(e) => upd({ max: e.target.value })} />
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {RANGES.map(([label, a, b]) => (
            <button key={label} onClick={() => upd({ min: a, max: b })} className={`chip ${f.min === a && f.max === b ? '!bg-navy !text-white' : ''}`}>{label}</button>
          ))}
        </div>
      </Group>
      {finishItems.length > 0 && (
        <Group title="Colour / finish" open={false}><Checks items={finishItems} selected={f.finishes} onToggle={(v) => upd({ finishes: toggle(f.finishes, v) })} limit={10} /></Group>
      )}
      <Group title="Show">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.photoOnly} onChange={(e) => upd({ photoOnly: e.target.checked })} /> Products with photos only</label>
      </Group>
      <button onClick={() => setF(DEFAULT)} className="btn-outline w-full">Reset filters</button>
    </div>
  )

  const pill = (on) => `shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-navy hover:border-navy'}`

  return (
    <div className="mx-auto max-w-[1280px] px-3 py-5 sm:px-4 sm:py-8">
      <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{q ? `Results for "${q}"` : catName || 'All Products'}</h1>
      <p className="text-sm text-slate-500">Prices are catalogue list prices (MRP). Ask for a bulk quote for wholesale rates.</p>

      <div className="-mx-3 mt-4 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0">
        <button onClick={() => setCat('')} className={pill(!cat)}>All</button>
        {categories.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`${pill(cat === c.id)} whitespace-nowrap`}>{c.name}</button>)}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
        <aside className="card hidden h-fit max-h-[calc(100vh-7rem)] overflow-y-auto p-5 lg:sticky lg:top-24 lg:block">{panel}</aside>
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <button onClick={() => setDrawer(true)} className="btn-outline !px-3 !py-2 text-sm lg:hidden"><SlidersHorizontal size={16} /> Filters{chips.length > 0 && ` (${chips.length})`}</button>
            <p className="text-sm text-slate-500">{list.length.toLocaleString('en-IN')} products</p>
            <label className="flex items-center gap-2 text-sm text-slate-500">
              <span className="hidden sm:inline">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto !py-2 text-sm">
                {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>

          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {chips.map(([label, off]) => (
                <button key={label} onClick={off} className="chip !bg-navy-50 !text-navy">{label} <X size={12} className="ml-1 inline" /></button>
              ))}
              <button onClick={() => setF(DEFAULT)} className="text-xs font-semibold text-brand">Clear all</button>
            </div>
          )}

          {list.length ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">{list.slice(0, shown).map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <p className="card p-8 text-center text-slate-500">No products match. <button className="font-semibold text-brand" onClick={() => setF(DEFAULT)}>Reset filters</button></p>
          )}
          {list.length > shown && <button onClick={() => setShown((n) => n + PAGE)} className="btn-outline mx-auto mt-8 flex">Show more ({(list.length - shown).toLocaleString('en-IN')} left)</button>}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="flex w-[88%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b p-4"><h2 className="text-lg font-bold text-navy">Filters</h2><button onClick={() => setDrawer(false)} aria-label="Close filters"><X /></button></div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="border-t p-3"><button onClick={() => setDrawer(false)} className="btn-primary w-full">Show {list.length.toLocaleString('en-IN')} products</button></div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawer(false)} />
        </div>
      )}
    </div>
  )
}
