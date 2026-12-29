import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { categories, products, brands, savePct } from '../data/products'
import ProductCard from '../components/ProductCard'

const DEFAULT = { brands: [], maxPrice: 5000, minDiscount: 0, inStock: false, bulkReady: false }

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('relevance')
  const [f, setF] = useState(DEFAULT)
  const [drawer, setDrawer] = useState(false)
  const cat = params.get('category') || ''
  const q = (params.get('q') || '').toLowerCase()
  const upd = (patch) => setF((s) => ({ ...s, ...patch }))

  const list = useMemo(() => {
    const r = products.filter((p) =>
      (!cat || p.category === cat) &&
      (!q || `${p.name} ${p.brand}`.toLowerCase().includes(q)) &&
      (!f.brands.length || f.brands.includes(p.brand)) &&
      p.price <= f.maxPrice &&
      savePct(p) >= f.minDiscount &&
      (!f.inStock || p.stock > 0) &&
      (!f.bulkReady || p.bulkReady))
    const by = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, save: (a, b) => savePct(b) - savePct(a), rating: (a, b) => b.rating - a.rating }[sort]
    return by ? [...r].sort(by) : r
  }, [cat, q, sort, f])

  const setCat = (id) => {
    const n = new URLSearchParams(params)
    id ? n.set('category', id) : n.delete('category')
    setParams(n)
  }
  const toggleBrand = (b) => upd({ brands: f.brands.includes(b) ? f.brands.filter((x) => x !== b) : [...f.brands, b] })
  const activeCount = f.brands.length + (f.maxPrice < 5000) + (f.minDiscount > 0) + f.inStock + f.bulkReady
  const catName = categories.find((c) => c.id === cat)?.name

  const group = (title, body) => <div><h3 className="mb-2 font-semibold text-navy">{title}</h3>{body}</div>
  const panel = (
    <div className="space-y-6">
      {group('Brand', <div className="space-y-1 text-sm">{brands.map((b) => (
        <label key={b} className="flex items-center gap-2"><input type="checkbox" checked={f.brands.includes(b)} onChange={() => toggleBrand(b)} /> {b}</label>
      ))}</div>)}
      {group(`Max price: ₹${f.maxPrice.toLocaleString('en-IN')}`, <input type="range" min="100" max="5000" step="100" value={f.maxPrice} onChange={(e) => upd({ maxPrice: +e.target.value })} className="w-full accent-orange-500" />)}
      {group('Discount vs retail', <div className="text-sm">{[0, 20, 25, 30].map((v) => (
        <label key={v} className="flex items-center gap-2 py-0.5"><input type="radio" name="disc" checked={f.minDiscount === v} onChange={() => upd({ minDiscount: v })} /> {v ? `${v}% or more` : 'Any'}</label>
      ))}</div>)}
      {group('Availability', <div className="space-y-1 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={f.inStock} onChange={(e) => upd({ inStock: e.target.checked })} /> In stock only</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={f.bulkReady} onChange={(e) => upd({ bulkReady: e.target.checked })} /> Bulk ready (slab pricing)</label>
      </div>)}
      <button onClick={() => setF(DEFAULT)} className="btn-outline w-full">Reset filters</button>
    </div>
  )

  const pill = (on) => `shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold ${on ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-navy hover:border-navy'}`

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8">
      <h1 className="font-display text-3xl font-extrabold text-navy">{q ? `Results for "${q}"` : catName || 'All Products'}</h1>
      <p className="text-sm text-slate-500">Direct wholesale prices. Savings shown vs. average retail MRP.</p>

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
              <option value="save">Highest savings</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <p className="card p-8 text-center text-slate-500">No products match. <button className="font-semibold text-brand" onClick={() => setF(DEFAULT)}>Reset filters</button></p>
          )}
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
