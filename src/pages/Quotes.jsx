import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList, Clock, CheckCircle2, XCircle, FileText, BadgePercent } from 'lucide-react'
import { inr } from '../data/products'

const KEY = 'ep_bulk_requests'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }

const STATUS = {
  pending: { label: 'Under review', cls: 'bg-amber-100 text-amber-800', icon: Clock },
  quoted: { label: 'Quotation received', cls: 'bg-navy-100 text-navy', icon: FileText },
  accepted: { label: 'Accepted', cls: 'bg-success-container text-success', icon: CheckCircle2 },
  declined: { label: 'Declined', cls: 'bg-red-100 text-red-700', icon: XCircle },
}

// DEMO ONLY: stands in for the admin/wholesaler replying. In production the quote comes from the backend.
const simulateQuote = (r) => {
  const lines = r.items.map((it) => ({ ...it, quotePrice: Math.round(it.listPrice * 0.95) }))
  const subtotal = lines.reduce((s, l) => s + l.quotePrice * l.qty, 0)
  return { lines, subtotal, delivery: 0, validUntil: new Date(Date.now() + 48 * 3600 * 1000).toISOString() }
}

const fmt = (iso) => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function Quotes() {
  const [requests, setRequests] = useState(() => load().reverse())

  const update = (ref, patch) => {
    const all = load().map((r) => (r.ref === ref ? { ...r, ...patch } : r))
    localStorage.setItem(KEY, JSON.stringify(all))
    setRequests([...all].reverse())
  }

  if (!requests.length) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <ClipboardList size={56} className="mx-auto text-slate-300" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-navy">No quotes yet</h1>
        <p className="mt-1 text-slate-500">Send your cart or an uploaded product list and we will reply with a wholesale quotation.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/bulk-quote" className="btn-primary">Request a bulk quote</Link>
          <Link to="/cart" className="btn-outline">Go to cart</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10">
      <h1 className="font-display text-3xl font-extrabold text-navy">My Quotes</h1>
      <p className="mt-1 text-slate-600">Track your bulk order requests. When a quotation arrives you can accept or decline it here.</p>

      <div className="mt-6 space-y-5">
        {requests.map((r) => {
          const st = STATUS[r.status] || STATUS.pending
          const Icon = st.icon
          return (
            <article key={r.ref} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-bold text-navy">Request {r.ref}</p>
                  <p className="text-xs text-slate-500">Sent {fmt(r.createdAt)} · Deliver to {r.city}</p>
                </div>
                <span className={`chip ${st.cls}`}><Icon size={14} /> {st.label}</span>
              </div>

              {r.items.length > 0 && (
                <table className="mt-4 w-full text-sm">
                  <thead><tr className="border-b text-left text-xs text-slate-500"><th className="py-2">Product</th><th>Qty</th><th className="text-right">{r.quote ? 'Quoted price' : 'List price'}</th></tr></thead>
                  <tbody>
                    {(r.quote ? r.quote.lines : r.items).map((it) => (
                      <tr key={it.id} className="border-b border-slate-100">
                        <td className="py-2 pr-2 font-medium text-navy">{it.name}</td>
                        <td>{it.qty}</td>
                        <td className="text-right">
                          {r.quote ? <><span className="mr-2 text-xs text-slate-400 line-through">{inr(it.listPrice)}</span><b>{inr(it.quotePrice)}</b></> : inr(it.listPrice)} each
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {r.files.length > 0 && <p className="mt-3 text-sm text-slate-600"><FileText size={14} className="mr-1 inline" />Uploaded: {r.files.map((f) => f.name).join(', ')}</p>}

              {r.status === 'pending' && (
                <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                  <p>We are collecting prices from verified wholesalers. You will get the quotation here and by SMS/email, usually within 2 hours.</p>
                  {r.items.length > 0 ? (
                    <button onClick={() => update(r.ref, { status: 'quoted', quote: simulateQuote(r) })} className="mt-2 text-xs font-bold text-navy underline">Demo only: simulate a quotation reply</button>
                  ) : (
                    <p className="mt-2 text-xs text-slate-500">For uploaded lists, our team replies with a quotation document once the backend is connected.</p>
                  )}
                </div>
              )}

              {r.status === 'quoted' && r.quote && (
                <div className="mt-4 rounded-lg border border-navy-100 bg-navy-50 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-navy"><BadgePercent size={16} className="text-brand" /> Your quotation (valid until {fmt(r.quote.validUntil)})</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-navy">{inr(r.quote.subtotal)} <span className="text-sm font-medium text-slate-500">incl. free delivery, GST extra as applicable</span></p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button onClick={() => update(r.ref, { status: 'accepted' })} className="btn-primary">Accept quotation</button>
                    <button onClick={() => update(r.ref, { status: 'declined' })} className="btn-outline">Decline</button>
                    <Link to="/contact" className="self-center text-sm font-semibold text-navy hover:text-brand">Negotiate price</Link>
                  </div>
                </div>
              )}

              {r.status === 'accepted' && (
                <p className="mt-4 rounded-lg bg-success-container p-3 text-sm text-success">Quotation accepted. Our team will call you to confirm payment and delivery date.</p>
              )}
              {r.status === 'declined' && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">You declined this quotation. You can send a new request anytime.</p>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
