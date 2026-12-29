import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  UploadCloud, FileText, FileImage, File as FileIcon, X, Download, CheckCircle2,
  Building2, Phone, Mail, MapPin, CalendarDays, ClipboardList, Clock, BadgePercent, ShoppingCart,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { inr, unitPrice } from '../data/products'
import QtyInput from '../components/QtyInput'

const MAX_FILES = 5
const MAX_MB = 10
const ALLOWED = ['pdf', 'jpg', 'jpeg', 'png', 'txt', 'doc', 'docx']
const ACCEPT = ALLOWED.map((e) => `.${e}`).join(',')

const ext = (name) => name.split('.').pop().toLowerCase()
const size = (b) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`)
const iconFor = (name) => {
  const e = ext(name)
  if (['jpg', 'jpeg', 'png'].includes(e)) return FileImage
  if (['pdf', 'txt', 'doc', 'docx'].includes(e)) return FileText
  return FileIcon
}

const downloadTemplate = () => {
  const text = `ELECTROPLUS BULK ORDER LIST
(Write one product per line. Add brand, size and quantity.)

No | Product                          | Brand      | Size / Rating | Quantity
1  | Copper wire (house wiring)       | Polycab    | 2.5 sq.mm     | 50 coils
2  | MCB double pole                  | Schneider  | 32A           | 100 pcs
3  | Modular switch                   | Anchor     | 6A            | 300 pcs

Delivery city & pincode:
Required by date:
Notes:
`
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'electroplus-bulk-order-template.txt' })
  a.click()
  URL.revokeObjectURL(url)
}

const Label = ({ icon: Icon, text, children, error }) => (
  <label className="block">
    <span className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-navy"><Icon size={15} className="text-brand" /> {text}</span>
    {children}
    {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
  </label>
)

export default function BulkOrder() {
  const { user } = useAuth()
  const { items: cartItems } = useCart()
  const location = useLocation()
  const [useCartLines, setUseCartLines] = useState(!!location.state?.fromCart)
  const [lines, setLines] = useState(() => cartItems.map((i) => ({ id: i.id, qty: i.qty })))
  const prodOf = (id) => cartItems.find((i) => i.id === id)?.product
  const setLineQty = (id, qty) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l)))
  const inputRef = useRef(null)
  const [files, setFiles] = useState([])
  const [drag, setDrag] = useState(false)
  const [fileError, setFileError] = useState('')
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const [form, setForm] = useState({
    name: user?.name || '', phone: '', email: user?.email || '', city: '', date: '', notes: '',
  })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const addFiles = (list) => {
    const incoming = [...list]
    const next = [...files]
    const problems = []
    for (const f of incoming) {
      if (!ALLOWED.includes(ext(f.name))) { problems.push(`${f.name}: only PDF, JPG, PNG, TXT or Word files`); continue }
      if (f.size > MAX_MB * 1024 * 1024) { problems.push(`${f.name}: larger than ${MAX_MB} MB`); continue }
      if (next.some((x) => x.name === f.name && x.size === f.size)) continue
      if (next.length >= MAX_FILES) { problems.push(`You can upload up to ${MAX_FILES} files`); break }
      next.push(f)
    }
    setFiles(next)
    setFileError(problems.join('. '))
  }

  const onDrop = (e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files) }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 2) err.name = 'Enter your name or company'
    if (!/^[6-9]\d{9}$/.test(form.phone)) err.phone = 'Enter a valid 10-digit mobile number'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email'
    if (!form.city.trim()) err.city = 'Enter your delivery city and pincode'
    setErrors(err)
    const includeCart = useCartLines && lines.length > 0
    if (!files.length && !includeCart) { setFileError('Upload your product list or include the items from your cart before submitting.'); return }
    if (Object.keys(err).length) return

    // Frontend only: save the request summary locally. The files themselves are uploaded once the backend exists.
    const ref = 'BQ' + Date.now().toString().slice(-7)
    const items = includeCart
      ? lines.map((l) => ({ id: l.id, name: prodOf(l.id).name, brand: prodOf(l.id).brand, qty: l.qty, listPrice: unitPrice(prodOf(l.id), l.qty) }))
      : []
    const record = { ref, ...form, items, files: files.map((f) => ({ name: f.name, size: f.size })), status: 'pending', createdAt: new Date().toISOString() }
    const all = JSON.parse(localStorage.getItem('ep_bulk_requests') || '[]')
    localStorage.setItem('ep_bulk_requests', JSON.stringify([...all, record]))
    setDone(record)
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <CheckCircle2 size={56} className="mx-auto text-success" />
        <h1 className="mt-4 font-display text-3xl font-extrabold text-navy">Bulk order request sent</h1>
        <p className="mt-2 text-slate-600">Reference <b className="text-navy">{done.ref}</b>. Our team will review your list and send wholesale slab pricing within 2 hours.</p>
        <div className="card mt-6 p-5 text-left text-sm">
          {done.items.length > 0 && <p><b>Cart items:</b> {done.items.length} product(s)</p>}
          {done.files.length > 0 && <p className="mt-1"><b>Files:</b> {done.files.map((f) => f.name).join(', ')}</p>}
          <p className="mt-1"><b>Delivery:</b> {done.city}</p>
          <p className="mt-1"><b>Contact:</b> {done.name}, {done.phone}</p>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/quotes" className="btn-navy">View my quotes</Link>
          <Link to="/products" className="btn-outline">Continue shopping</Link>
        </div>
      </div>
    )
  }

  const input = 'input'

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10">
      <span className="chip bg-brand-50 text-brand-dark"><ClipboardList size={14} /> Contractors, builders &amp; businesses</span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-navy md:text-4xl">Get a Bulk Order Quote</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Write the products you need (name, brand, size and quantity) in a PDF, image, text or Word file, upload it below and submit. We will get slab pricing from verified wholesalers and reply with the best quote.
      </p>

      <form onSubmit={submit} noValidate className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {cartItems.length > 0 && (
            <section className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-navy"><ShoppingCart size={18} className="mr-2 inline text-brand" />Items from your cart</h2>
                <label className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <input type="checkbox" checked={useCartLines} onChange={(e) => setUseCartLines(e.target.checked)} /> Include in this request
                </label>
              </div>
              {useCartLines ? (
                <ul className="mt-4 divide-y divide-slate-100">
                  {lines.map((l) => {
                    const p = prodOf(l.id)
                    return (
                      <li key={l.id} className="flex flex-wrap items-center gap-3 py-3">
                        <img src={p.image} alt="" className="h-12 w-12 rounded-lg bg-navy-50 object-contain mix-blend-multiply" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-navy">{p.name}</span>
                          <span className="text-xs text-slate-500">{p.brand} · list price {inr(unitPrice(p, l.qty))} each</span>
                        </span>
                        <QtyInput apply width="w-20" value={l.qty} onChange={(n) => setLineQty(l.id, n)} />
                        <button type="button" onClick={() => setLines(lines.filter((x) => x.id !== l.id))} aria-label={`Remove ${p.name}`} className="text-slate-400 hover:text-red-500"><X size={18} /></button>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Tick the box to send your {cartItems.length} cart item(s) with this request. You can also upload a list below.</p>
              )}
              {useCartLines && lines.length === 0 && <p className="mt-3 text-sm text-slate-500">No items left. Add some from the cart or upload a list below.</p>}
            </section>
          )}

          <section className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-navy"><span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-brand text-sm text-white">1</span>Upload your product list{cartItems.length > 0 && <span className="ml-2 text-sm font-medium text-slate-500">(optional if cart items are included)</span>}</h2>
              <button type="button" onClick={downloadTemplate} className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-brand"><Download size={16} /> Download sample template</button>
            </div>

            <div
              onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
              className={`mt-4 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${drag ? 'border-brand bg-brand-50' : 'border-slate-300 bg-navy-50 hover:border-navy'}`}
            >
              <UploadCloud size={40} className="text-navy" />
              <p className="mt-3 font-semibold text-navy">Drag and drop your file here, or <span className="text-brand underline">browse</span></p>
              <p className="mt-1 text-xs text-slate-500">PDF, JPG, PNG, TXT or Word. Up to {MAX_FILES} files, {MAX_MB} MB each.</p>
              <input ref={inputRef} type="file" multiple accept={ACCEPT} className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
            </div>

            {fileError && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{fileError}</p>}

            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((f, i) => {
                  const Icon = iconFor(f.name)
                  return (
                    <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy-100 text-navy"><Icon size={20} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-navy">{f.name}</span>
                        <span className="text-xs text-slate-500">{size(f.size)}</span>
                      </span>
                      <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="text-slate-400 hover:text-red-500"><X size={18} /></button>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>

          <section className="card p-6">
            <h2 className="font-display text-lg font-bold text-navy"><span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-brand text-sm text-white">2</span>Your details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Label icon={Building2} text="Name / Company" error={errors.name}>
                <input className={input} value={form.name} onChange={set('name')} placeholder="e.g. Sai Builders" />
              </Label>
              <Label icon={Phone} text="Mobile number" error={errors.phone}>
                <input className={input} value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))} inputMode="numeric" placeholder="10-digit mobile" />
              </Label>
              <Label icon={Mail} text="Email (optional)" error={errors.email}>
                <input type="email" className={input} value={form.email} onChange={set('email')} placeholder="you@example.com" />
              </Label>
              <Label icon={MapPin} text="Delivery city & pincode" error={errors.city}>
                <input className={input} value={form.city} onChange={set('city')} placeholder="e.g. Hubballi 580020" />
              </Label>
              <Label icon={CalendarDays} text="Required by (optional)">
                <input type="date" className={input} value={form.date} onChange={set('date')} />
              </Label>
              <div className="sm:col-span-2">
                <Label icon={ClipboardList} text="Notes (optional)">
                  <textarea rows="3" className={input} value={form.notes} onChange={set('notes')} placeholder="Brand preference, delivery site details, payment terms..." />
                </Label>
              </div>
            </div>
          </section>

          <button className="btn-primary w-full py-3.5 text-lg">Submit bulk order request</button>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <div className="card p-5">
            <h3 className="font-display font-bold text-navy">What to write in your file</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              <li>Product name and type (wire, MCB, switch...)</li>
              <li>Brand, if you have a preference</li>
              <li>Size or rating (2.5 sq.mm, 32A...)</li>
              <li>Quantity needed</li>
              <li>Delivery city and required date</li>
            </ul>
          </div>
          <div className="card divide-y divide-slate-100 p-5 text-sm">
            <p className="flex items-start gap-3 pb-3"><Clock size={18} className="mt-0.5 shrink-0 text-brand" /> <span>Quote in <b className="text-navy">2 hours</b> during business hours</span></p>
            <p className="flex items-start gap-3 py-3"><BadgePercent size={18} className="mt-0.5 shrink-0 text-brand" /> <span>Wholesale slab pricing, up to 38% below retail</span></p>
            <p className="flex items-start gap-3 pt-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand" /> <span>Direct delivery across North Karnataka</span></p>
          </div>
        </aside>
      </form>
    </div>
  )
}
