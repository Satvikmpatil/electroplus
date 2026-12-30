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
    <div className="card flex min-w-0 flex-col overflow-hidden p-3 transition hover:shadow-md sm:p-4">
      <div className="mb-2 flex items-center justify-between gap-1 sm:mb-3">
        {savePct(p) > 0 ? <span className="chip bg-brand-50 text-brand-dark">You save {savePct(p)}% vs retail</span> : <span className="chip max-w-full truncate !px-2 text-[10px] sm:text-xs">{p.code}</span>}
        <span className={`text-xs font-bold ${out ? 'text-red-600' : 'text-navy'}`}>{out ? 'Out of stock' : <><span className="hidden sm:inline">Bulk quote available</span></>}</span>
      </div>
      <Link to={`/product/${p.id}`} className="block overflow-hidden rounded-lg bg-navy-50">
        <img src={p.image} alt={p.name} className="h-28 w-full object-contain mix-blend-multiply sm:h-44" loading="lazy" />
      </Link>
      <p className="mt-3 text-xs text-slate-500">{p.brand}</p>
      <h3 className="mt-0.5 line-clamp-2 min-h-[2.5rem] break-words text-sm font-semibold text-navy sm:min-h-[2.75rem] sm:text-base"><Link to={`/product/${p.id}`} className="hover:text-brand">{p.name}</Link></h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-xl font-extrabold text-navy sm:text-2xl">{inr(p.price)}</span>
        {p.retail > p.price ? <span className="text-xs text-slate-400 line-through">{inr(p.retail)} MRP</span> : <span className="text-xs text-slate-400">MRP</span>}
      </div>
      <div className="mt-3 flex items-center gap-2 max-sm:flex-col max-sm:items-stretch">
        <QtyInput width="w-20 max-sm:w-full" value={qty} min={p.moq} onChange={setQty} />
        <button disabled={out} onClick={() => add(p.id, qty)} className="btn-navy flex-1 whitespace-nowrap px-3 max-sm:py-2 max-sm:text-sm disabled:opacity-50">
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  )
}
