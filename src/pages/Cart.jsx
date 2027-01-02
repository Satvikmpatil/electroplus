import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Truck, BadgePercent, ClipboardList, ShoppingBag, ArrowRight, Paperclip } from 'lucide-react'
import { FILE_TYPES, QUOTE_HOURS } from '../data/bulk'
import { useCart } from '../context/CartContext'
import { inr, onRequest, unitPrice } from '../data/products'
import QtyInput from '../components/QtyInput'

const FREE_DELIVERY_AT = 5000
const DELIVERY_FEE = 150
const BULK_HINT_AT = 25000

// Tells the shopper how many more units unlock the next wholesale slab price.
const nextSlab = (p, qty) => {
  const s = (p.slabs || []).find(([q]) => qty < q)
  return s ? { need: s[0] - qty, price: s[1] } : null
}

export default function Cart() {
  const { items, setQty, remove, clear, total, retailTotal } = useCart()
  const nav = useNavigate()
  const fileRef = useRef(null)

  if (!items.length) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <ShoppingBag size={56} className="mx-auto text-slate-300" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-navy">Your cart is empty</h1>
        <p className="mt-1 text-slate-500">Add switches, wires or MCBs at wholesale prices.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/products" className="btn-primary">Start shopping</Link>
          <Link to="/bulk-quote" className="btn-outline">Bulk order</Link>
        </div>
      </div>
    )
  }

  const delivery = total === 0 || total >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE
  const grand = total + delivery
  const savings = retailTotal - total
  const bulkCandidate = total >= BULK_HINT_AT || items.some(({ product: p, qty }) => qty >= (p.slabs?.[0]?.[0] || Infinity))
  const askQuote = () => nav('/bulk-quote', { state: { fromCart: true } })
  // Cart products and the attached file go into one request on the next page.
  const attach = (list) => list.length && nav('/bulk-quote', { state: { fromCart: true, files: [...list] } })

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8">
      <div className="flex items-end justify-between">
        <h1 className="font-display text-3xl font-extrabold text-navy">Your Cart <span className="text-lg font-semibold text-slate-500">({items.length} {items.length === 1 ? 'item' : 'items'})</span></h1>
        <button onClick={clear} className="text-sm font-semibold text-slate-500 hover:text-red-600">Clear cart</button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="card p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-navy">
              <Truck size={18} className="text-brand" />
              {total === 0 ? 'Delivery charges are confirmed in your quotation' : total >= FREE_DELIVERY_AT ? 'You get FREE delivery' : `Add ${inr(FREE_DELIVERY_AT - total)} more for free delivery`}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, (total / FREE_DELIVERY_AT) * 100)}%` }} />
            </div>
          </div>

          {items.map(({ product: p, qty, opt }) => {
            const unit = unitPrice(p, qty)
            const slab = nextSlab(p, qty)
            return (
              <div key={p.id + (opt || '')} className="card flex gap-4 p-4">
                <img src={p.image} alt={p.name} className="h-24 w-24 shrink-0 rounded-lg bg-navy-50 object-contain mix-blend-multiply sm:h-28 sm:w-28" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">{p.brand}</p>
                  <h3 className="font-semibold text-navy"><Link to={`/product/${p.id}`} className="hover:text-brand">{p.name}</Link></h3>
                  {opt && <p className="mt-0.5 text-xs font-medium text-slate-600">{opt}</p>}
                  {onRequest(p) ? <p className="mt-1 text-sm font-semibold text-brand-dark">Price on request</p> : <p className="mt-1 text-sm">
                    <b className="text-navy">{inr(unit)}</b> each {p.retail > unit && <span className="text-xs text-slate-400 line-through">{inr(p.retail)}</span>}
                    {unit < p.price && <span className="ml-2 chip bg-success-container text-success">Bulk price applied</span>}
                  </p>}
                  {slab && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-brand-dark">
                      <BadgePercent size={14} /> Add {slab.need} more to get {inr(slab.price)} each
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <QtyInput apply value={qty} min={p.moq} onChange={(n) => setQty(p.id, n, opt)} />
                    <button onClick={() => remove(p.id, opt)} aria-label={`Remove ${p.name}`} className="text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
                    {p.moq > 1 && <span className="text-xs text-slate-500">Min. order {p.moq}</span>}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-extrabold text-navy">{onRequest(p) ? 'On request' : inr(unit * qty)}</p>
                  {p.retail > unit && <p className="text-xs text-slate-400 line-through">{inr(p.retail * qty)}</p>}
                </div>
              </div>
            )
          })}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <div className="card space-y-3 p-5">
            <h2 className="font-display text-lg font-bold text-navy">Order summary</h2>
            {savings > 0 && <>
              <div className="flex justify-between text-sm"><span>Retail value (MRP)</span><span className="text-slate-400 line-through">{inr(retailTotal)}</span></div>
              <div className="flex justify-between text-sm font-medium text-success"><span>Wholesale savings</span><span>−{inr(savings)}</span></div>
            </>}
            <div className="flex justify-between text-sm"><span>Delivery</span><span>{delivery ? inr(delivery) : total === 0 ? 'On quote' : 'FREE'}</span></div>
            <div className="flex justify-between border-t pt-3 font-display text-xl font-extrabold text-navy"><span>Total</span><span>{total === 0 ? 'On request' : inr(grand)}</span></div>
            {savings > 0 && <p className="rounded-lg bg-success-container p-2 text-center text-xs font-semibold text-success">You are saving {inr(savings)} on this order</p>}
            {total === 0
              ? <button onClick={askQuote} className="btn-primary w-full py-3">Request quotation <ArrowRight size={18} /></button>
              : <Link to="/checkout" className="btn-primary w-full py-3">Proceed to Checkout <ArrowRight size={18} /></Link>}
            {total === 0 && <p className="text-xs text-slate-500">Prices are on request. We send a quotation within {QUOTE_HOURS} hours; no payment until you accept it.</p>}
          </div>

          {total === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 font-display font-bold text-navy"><ClipboardList size={18} className="text-brand" /> Have a list or another quotation?</h3>
              <p className="mt-1 text-sm text-slate-600">Attach your Excel file, a photo of your list, or a quotation from another shop. We quote it together with these cart products.</p>
              <button onClick={() => fileRef.current?.click()} className="btn-navy mt-3 w-full"><Paperclip size={17} /> Attach a list or quotation</button>
              <input ref={fileRef} type="file" multiple accept={FILE_TYPES.map((t) => '.' + t).join(',')} className="hidden" onChange={(e) => { attach(e.target.files); e.target.value = '' }} />
            </div>
          ) : (
            <div className={`rounded-xl border p-5 ${bulkCandidate ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white'}`}>
              <h3 className="flex items-center gap-2 font-display font-bold text-navy"><ClipboardList size={18} className="text-brand" /> Buying in bulk?</h3>
              <p className="mt-1 text-sm text-slate-600">
                Send this cart to us as a bulk order request. We get wholesale slab prices from verified wholesalers and send you a quotation, usually within {QUOTE_HOURS} hours. We send it on WhatsApp or email, and you can ask for a better price before accepting.
              </p>
              <button onClick={askQuote} className="btn-navy mt-3 w-full">Request bulk quote for this cart</button>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
