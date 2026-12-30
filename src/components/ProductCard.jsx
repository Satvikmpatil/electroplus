import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import QtyInput from './QtyInput'
import { inr, savePct } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductCard({ p }) {
  const { add } = useCart()
  const [qty, setQty] = useState(p.moq)
  const out = p.stock === 0
  return (
    <div className="card flex flex-col overflow-hidden p-4 transition hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        {savePct(p) > 0 ? <span className="chip bg-brand-50 text-brand-dark">You save {savePct(p)}% vs retail</span> : <span className="chip">{p.code}</span>}
        <span className={`text-xs font-bold ${out ? 'text-red-600' : 'text-navy'}`}>{out ? 'Out of stock' : 'Bulk quote available'}</span>
      </div>
      <Link to={`/product/${p.id}`} className="block overflow-hidden rounded-lg bg-navy-50">
        <img src={p.image} alt={p.name} className="h-44 w-full object-contain mix-blend-multiply" loading="lazy" />
      </Link>
      <p className="mt-3 text-xs text-slate-500">{p.brand}</p>
      <h3 className="mt-0.5 line-clamp-2 min-h-[2.75rem] font-semibold text-navy"><Link to={`/product/${p.id}`} className="hover:text-brand">{p.name}</Link></h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-2xl font-extrabold text-navy">{inr(p.price)}</span>
        {p.retail > p.price ? <span className="text-xs text-slate-400 line-through">{inr(p.retail)} MRP</span> : <span className="text-xs text-slate-400">MRP</span>}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <QtyInput width="w-20" value={qty} min={p.moq} onChange={setQty} />
        <button disabled={out} onClick={() => add(p.id, qty)} className="btn-navy flex-1 whitespace-nowrap px-3 disabled:opacity-50">
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  )
}
