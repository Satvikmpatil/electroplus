import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { categories, products, brands } from '../data/products'
import ProductCard from '../components/ProductCard'

const MAX = Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000
const PAGE = 48
const DEFAULT = { brands: [], maxPrice: MAX, photoOnly: false }

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('relevance')
  const [f, setF] = useState(DEFAULT)
  const [drawer, setDrawer] = useState(false)
  const [shown, setShown] = useState(PAGE)
  const cat = params.get('category') || ''
  const q = (params.get('q') || '').toLowerCase()
  const upd = (patch) => setF((s) => ({ ...s, ...patch }))

  const list = useMemo(() => {
    const r = products.filter((p) =>
      (!cat || p.category === cat) &&
      (!q || `${p.name} ${p.brand} ${p.code}`.toLowerCase().includes(q)) &&
      (!f.brands.length || f.brands.includes(p.brand)) &&
      p.price <= f.maxPrice &&
      (!f.photoOnly || p.hasPhoto))
    const by = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price }[sort]
    return by ? [...r].sort(by) : r
  }, [cat, q, sort, f])
  useEffect(() => setShown(PAGE), [cat, q, sort, f])

  const setCat = (id) => {
    const n = new URLSearchParams(params)
    id ? n.set('category', id) : n.delete('category')
    setParams(n)
  }
  const toggleBrand = (b) => upd({ brands: f.brands.includes(b) ? f.brands.filter((x) => x !== b) : [...f.brands, b] })
  const activeCount = f.brands.length + (f.maxPrice < MAX) + f.photoOnly
  const catName = categories.find((c) => c.id === cat)?.name

  const group = (title, body) => <div><h3 className="mb-2 font-semibold text-navy">{title}</h3>{body}</div>
  const panel = (
    <div className="space-y-6">
      {group('Brand', <div className="space-y-1 text-sm">{brands.map((b) => (
        <label key={b} className="flex items-center gap-2"><input type="checkbox" checked={f.brands.includes(b)} onChange={() => toggleBrand(b)} /> {b}</label>
      ))}</div>)}
      {group(`Max price: ₹${f.maxPrice.toLocaleString('en-IN')}`, <input type="range" min="100" max={MAX} step="100" value={f.maxPrice} onChange={(e) => upd({ maxPrice: +e.target.value })} className="w-full accent-orange-500" />)}
      {group('Show', <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.photoOnly} onChange={(e) => upd({ photoOnly: e.target.checked })} /> Products with photos only</label>)}
      <button onClick={() => setF(DEFAULT)} className="btn-outline w-full">Reset filters</button>
    </div>
  )

  const pill = (on) => `shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-navy hover:border-navy'}`

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8">
      <h1 className="font-display text-3xl font-extrabold text-navy">{q ? `Results for "${q}"` : catName || 'All Products'}</h1>
      <p className="text-sm text-slate-500">Prices are catalogue list prices (MRP). Ask for a bulk quote for wholesale rates.</p>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setCat('')} className={pill(!cat)}>All</button>
        {categories.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={pill(cat === c.id)}>{c.name}</button>)}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="card hidden h-fit p-5 lg:block">{panel}</aside>
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <button onClick={() => setDrawer(true)} className="btn-outline lg:hidden"><SlidersHorizontal size={16} /> Filters{activeCount > 0 && ` (${activeCount})`}</button>
            <p className="text-sm text-slate-500">{list.length} products</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto">
              <option value="relevance">Sort: Relevance</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{list.slice(0, shown).map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <p className="card p-8 text-center text-slate-500">No products match. <button className="font-semibold text-brand" onClick={() => setF(DEFAULT)}>Reset filters</button></p>
          )}
          {list.length > shown && <button onClick={() => setShown((n) => n + PAGE)} className="btn-outline mx-auto mt-8 flex">Show more ({list.length - shown} left)</button>}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-80 max-w-[85%] overflow-y-auto bg-white p-5">
            <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold text-navy">Filters</h2><button onClick={() => setDrawer(false)}><X /></button></div>
            {panel}
            <button onClick={() => setDrawer(false)} className="btn-primary mt-5 w-full">Show {list.length} products</button>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setDrawer(false)} />
        </div>
      )}
    </div>
  )
}
