import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  UploadCloud, Camera, FileText, FileImage, FileSpreadsheet, File as FileIcon, X, CheckCircle2, StickyNote,
  ShoppingCart, Building2, Phone, Mail, MapPin, CalendarDays, MessageCircle, Clock, Send, Loader2,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { sendOrderEmail } from '../data/sendOrder'
import { useCart } from '../context/CartContext'
import { onRequest, inr, unitPrice } from '../data/products'
import { BULK_STEPS as NEXT, FILE_TYPES, MAX_DOC_MB, MAX_FILES, PHONES, checkFiles, formatPhone, loadRequests, saveRequests, whatsappLink } from '../data/bulk'
import QtyInput from '../components/QtyInput'
import { useLang } from '../i18n/LanguageContext'

const ACCEPT = FILE_TYPES.map((e) => `.${e}`).join(',')
const ext = (name) => name.split('.').pop().toLowerCase()
const size = (b) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`)
const iconFor = (name) => {
  const e = ext(name)
  if (['jpg', 'jpeg', 'png', 'webp', 'heic'].includes(e)) return FileImage
  if (['xlsx', 'xls', 'csv'].includes(e)) return FileSpreadsheet
  if (['pdf', 'txt', 'doc', 'docx'].includes(e)) return FileText
  return FileIcon
}

// Delivery details are remembered on this device so a returning customer doesn't retype them.
// Date and note change with every order, so they are not kept.
const SAVED_KEY = 'ep_delivery'
const SAVED_FIELDS = ['name', 'phone', 'email', 'address', 'pin']
const loadSaved = () => { try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || {} } catch { return {} } }
const pick = (form) => Object.fromEntries(SAVED_FIELDS.map((k) => [k, form[k]]))

function Field({ icon: Icon, label, error, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-navy"><Icon size={15} className="text-brand" /> {label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}

function Steps({ current = 0 }) {
  const { t } = useLang()
  return (
    <ol className="space-y-4">
      {NEXT.map(([title, desc], i) => (
        <li key={title} className="flex gap-3">
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${i < current ? 'bg-success text-white' : i === current ? 'bg-brand text-white' : 'bg-navy-100 text-navy'}`}>
            {i < current ? <CheckCircle2 size={15} /> : i + 1}
          </span>
          <span className="text-sm"><b className="block text-navy">{t(title)}</b><span className="text-slate-600">{t(desc)}</span></span>
        </li>
      ))}
    </ol>
  )
}

export default function BulkOrder() {
  const { t, rich, locale } = useLang()
  const { user } = useAuth()
  const { items: cartItems } = useCart()
  const location = useLocation()
  const handed = location.state?.files || []

  const [files, setFiles] = useState(() => checkFiles([], handed, t).next)
  const [fileError, setFileError] = useState(() => checkFiles([], handed, t).problems.join('. '))
  // Products already in the cart go into the request by default; the customer can untick them.
  const [useCartLines, setUseCartLines] = useState(true)
  const [lines, setLines] = useState(() => cartItems.map((i) => ({ id: i.id, qty: i.qty, opt: i.opt })))
  const [drag, setDrag] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const [done, setDone] = useState(null)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [form, setForm] = useState(() => ({
    name: user?.name || '', phone: '', email: '', address: '', pin: '', date: '', notes: '',
    ...pick({ ...Object.fromEntries(SAVED_FIELDS.map((k) => [k, ''])), ...loadSaved() }),
  }))
  const [remembered] = useState(() => SAVED_FIELDS.some((k) => loadSaved()[k]))
  useEffect(() => {
    const keep = pick(form)
    if (Object.values(keep).some((v) => v && v.trim())) localStorage.setItem(SAVED_KEY, JSON.stringify(keep))
    else localStorage.removeItem(SAVED_KEY)
  }, [form.name, form.phone, form.email, form.address, form.pin]) // eslint-disable-line react-hooks/exhaustive-deps
  const forget = () => {
    localStorage.removeItem(SAVED_KEY)
    setForm((f) => ({ ...f, ...Object.fromEntries(SAVED_FIELDS.map((k) => [k, ''])) }))
  }
  const fileRef = useRef(null)
  const camRef = useRef(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const addFiles = (list) => {
    const { next, problems } = checkFiles(files, [...list], t)
    setFiles(next)
    setFileError(problems.join('. '))
  }
  const prodOf = (id) => cartItems.find((i) => i.id === id)?.product
  const setLineQty = (id, opt, qty) => setLines((ls) => ls.map((l) => (l.id === id && l.opt === opt ? { ...l, qty: Math.max(1, qty) } : l)))

  const cartCount = useCartLines ? lines.length : 0
  const hasList = files.length + cartCount > 0
  // With cart products in the request, a file is extra, not required.
  const cartIncluded = cartCount > 0

  const check = () => {
    const err = {}
    if (form.name.trim().length < 2) err.name = t('Enter your name')
    if (!/^[6-9]\d{9}$/.test(form.phone)) err.phone = t('Enter a valid 10-digit mobile number')
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = t('Enter a valid email address')
    if (form.address.trim().length < 5) err.address = t('Enter the delivery address')
    if (!/^\d{6}$/.test(form.pin)) err.pin = t('Enter the 6-digit pincode')
    if (!form.date) err.date = t('Choose the delivery date')
    if (!hasList) err.list = t('Add your list first: upload a file or a photo, or include your cart products.')
    return err
  }
  // Errors show only after the first submit, then update as the customer fixes each field.
  const errors = showErrors ? check() : {}

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    setShowErrors(true)
    setSendError('')
    const err = check()
    if (Object.keys(err).length) {
      document.getElementById(err.list ? 'your-list' : 'your-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    const ref = 'BQ' + Date.now().toString().slice(-7)
    const items = useCartLines
      ? lines.map((l) => ({ id: l.id, name: prodOf(l.id).name + (l.opt ? ` (${l.opt})` : ''), brand: prodOf(l.id).brand, qty: l.qty, listPrice: unitPrice(prodOf(l.id), l.qty) }))
      : []
    const record = {
      ref, ...form, items,
      files: files.map((f) => ({ name: f.name, size: f.size })),
      status: 'pending', createdAt: new Date().toISOString(),
    }

    // Email the order (with the uploaded files attached) to the shop. Only show
    // "List received" once the email has actually gone out.
    setSending(true)
    try {
      await sendOrderEmail({
        ref, name: form.name.trim(), phone: form.phone, email: form.email.trim(), address: form.address.trim(), pin: form.pin, date: form.date, notes: form.notes.trim(),
        items: useCartLines ? lines.map((l) => ({ name: prodOf(l.id).name, option: l.opt || '', brand: prodOf(l.id).brand, qty: l.qty })) : [],
      }, files, t)
    } catch (err) {
      setSendError(err.message)
      return
    } finally {
      setSending(false)
    }
    saveRequests([...loadRequests(), record])
    setDone(record)
    window.scrollTo({ top: 0 })
  }

  if (done) {
    const parts = [
      done.files.length && t(done.files.length === 1 ? '{n} file' : '{n} files', { n: done.files.length }),
      done.items.length && t(done.items.length === 1 ? '{n} catalogue item' : '{n} catalogue items', { n: done.items.length }),
    ].filter(Boolean)
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="text-center">
          <CheckCircle2 size={56} className="mx-auto text-success" />
          <h1 className="mt-4 font-display text-3xl font-extrabold text-navy">{t('List received')}</h1>
          <p className="mt-2 text-slate-600">{rich(done.email
            ? 'Your reference is <b>{ref}</b>. Your quotation will reach you on WhatsApp at <b>{phone}</b> and by email at <b>{email}</b>, usually within {hours} hours.'
            : 'Your reference is <b>{ref}</b>. Your quotation will reach you on WhatsApp at <b>{phone}</b>, usually within {hours} hours.',
            { ref: done.ref, phone: done.phone, email: done.email })}</p>
          <p className="mt-2 text-sm text-slate-500">
            {t('Questions? Call or WhatsApp us on')}{' '}
            {PHONES.map((p, i) => (
              <span key={p}>{i > 0 && ` ${t('or')} `}<a href={`tel:+91${p}`} className="font-semibold text-navy hover:underline">{formatPhone(p)}</a></span>
            ))}.
          </p>
        </div>
        <div className="card mt-8 grid gap-6 p-6 sm:grid-cols-2">
          <div className="text-sm">
            <h2 className="mb-2 font-display font-bold text-navy">{t('You sent')}</h2>
            <p>{parts.join(', ')}</p>
            {done.files.length > 0 && <p className="mt-1 break-words text-slate-500">{done.files.map((f) => f.name).join(', ')}</p>}
            <p className="mt-3"><b>{t('Deliver to:')}</b> {done.address}, {done.pin}</p>
            {done.date && <p><b>{t('Delivery date:')}</b> {new Date(done.date).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}</p>}
            {done.notes && <p className="mt-1 break-words"><b>{t('Note:')}</b> {done.notes}</p>}
          </div>
          <div>
            <h2 className="mb-3 font-display font-bold text-navy">{t('What happens next')}</h2>
            <Steps current={1} />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(t('Hi SocketKart, I sent bulk order {ref}.', { ref: done.ref }))} target="_blank" rel="noreferrer" className="btn border border-success px-5 text-success hover:bg-success-container"><MessageCircle size={17} /> {t('Message us on WhatsApp')}</a>
          <button onClick={() => { setDone(null); setFiles([]); setShowErrors(false) }} className="btn-outline">{t('Send another list')}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 sm:py-10">
      <h1 className="font-display text-3xl font-extrabold text-navy md:text-4xl">{t('Send your material list')}</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        {t('Upload your list or a photo of it. We collect prices from verified wholesalers and send you a quotation within {hours} hours. No payment now.')}
      </p>

      <form onSubmit={submit} noValidate className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0 space-y-6">
          <section id="your-list" className="card scroll-mt-28 p-4 sm:p-6">
            <h2 className="font-display text-lg font-bold text-navy">{t('1. Your list')}</h2>
            <p className="text-sm text-slate-500">
              {cartIncluded ? t('Your cart products are included. You can also upload a list or quotation for anything else, and we quote it all together.') : t('Upload an Excel or PDF file, or a photo of your handwritten list.')}
            </p>

            {cartItems.length > 0 && (
              <div className="mt-4 rounded-xl border border-slate-200 p-3 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy"><ShoppingCart size={17} className="text-brand" /> {t('Products from your cart ({n})', { n: lines.length })}</h3>
                  <label className="flex items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" checked={useCartLines} onChange={(e) => setUseCartLines(e.target.checked)} className="h-4 w-4 accent-navy" /> {t('Include in this request')}
                  </label>
                </div>
                {useCartLines && (
                  <ul className="mt-2 divide-y divide-slate-100">
                    {lines.map((l) => {
                      const p = prodOf(l.id)
                      return (
                        <li key={l.id + (l.opt || '')} className="flex flex-wrap items-center gap-3 py-3">
                          <img src={p.image} alt="" className="h-12 w-12 rounded-lg bg-navy-50 object-contain mix-blend-multiply" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-navy">{p.name}</span>
                            <span className="text-xs text-slate-500">{l.opt || p.brand}{!onRequest(p) && t(', list price {price} each', { price: inr(unitPrice(p, l.qty)) })}</span>
                          </span>
                          <QtyInput apply width="w-20" value={l.qty} onChange={(n) => setLineQty(l.id, l.opt, n)} />
                          <button type="button" onClick={() => setLines(lines.filter((x) => !(x.id === l.id && x.opt === l.opt)))} aria-label={t('Remove {name}', { name: p.name })} className="text-slate-400 hover:text-red-500"><X size={18} /></button>
                        </li>
                      )
                    })}
                    {!lines.length && <li className="py-3 text-sm text-slate-500">{t('No cart products left. Upload your list below.')}</li>}
                  </ul>
                )}
              </div>
            )}

            {cartItems.length > 0 && (
              <h3 className="mt-5 text-sm font-bold text-navy">
                {t('Upload a list or quotation')} {cartIncluded && <span className="font-normal text-slate-500">{t('(optional)')}</span>}
              </h3>
            )}

            <div className={cartItems.length ? 'mt-2' : 'mt-4'}>
                <div>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files) }}
                    className={`flex flex-col items-center rounded-xl border-2 border-dashed px-4 text-center transition ${cartIncluded ? 'py-5' : 'py-8 sm:py-10'} ${drag ? 'border-brand bg-brand-50' : 'border-slate-300 bg-navy-50/60'}`}
                  >
                    <UploadCloud size={cartIncluded ? 28 : 40} className="text-navy" />
                    <p className="mt-3 font-semibold text-navy">{t('Drop your list here')}</p>
                    <p className="mt-1 text-xs text-slate-500">{t('Excel, CSV, PDF, Word or a photo of a handwritten list. Up to {max} files; Excel, PDF and Word up to {mb} MB.', { max: MAX_FILES, mb: MAX_DOC_MB })}</p>
                    <p className="mt-2 text-xs font-medium text-navy">{t('Have a quotation from another shop? Upload it too and we will try to beat it.')}</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button type="button" onClick={() => fileRef.current?.click()} className="btn-navy px-5 py-2.5 text-sm"><UploadCloud size={16} /> {t('Choose file')}</button>
                      <button type="button" onClick={() => camRef.current?.click()} className="btn-outline bg-white px-5 py-2.5 text-sm"><Camera size={16} /> {t('Take a photo')}</button>
                    </div>
                    <input ref={fileRef} type="file" multiple accept={ACCEPT} className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
                    <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
                  </div>
                  {fileError && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{fileError}</p>}
                  {files.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {files.map((f, i) => {
                        const Icon = iconFor(f.name)
                        return (
                          <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy-100 text-navy"><Icon size={20} /></span>
                            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-navy">{f.name}</span><span className="text-xs text-slate-500">{size(f.size)}</span></span>
                            <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={t('Remove {name}', { name: f.name })} className="text-slate-400 hover:text-red-500"><X size={18} /></button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
            </div>
            {errors.list && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{errors.list}</p>}
          </section>

          <section id="your-details" className="card scroll-mt-28 p-4 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-navy">{t('2. Delivery details')}</h2>
              <p className="text-xs text-slate-500">
                {(remembered ? t('Filled from your last visit.') : t('Saved on this device for next time.')) + ' '}
                <button type="button" onClick={forget} className="font-semibold text-navy underline-offset-2 hover:underline">{t('Clear')}</button>
              </p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field icon={Building2} label={t('Name')} error={errors.name}>
                <input className="input" value={form.name} onChange={set('name')} placeholder={t('Your name or shop name')} autoComplete="name" />
              </Field>
              <Field icon={Phone} label={t('WhatsApp number')} error={errors.phone} hint={t('We send the quotation here on WhatsApp')}>
                <input className="input" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(-10) }))} inputMode="tel" autoComplete="tel-national" placeholder={t('10-digit mobile')} />
              </Field>
              <div className="sm:col-span-2">
                <Field icon={Mail} label={t('Email (optional)')} error={errors.email} hint={t('We also send the quotation here')}>
                  <input type="email" className="input" value={form.email} onChange={set('email')} inputMode="email" autoComplete="email" placeholder="you@example.com" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field icon={MapPin} label={t('Delivery address')} error={errors.address}>
                  <textarea rows="2" className="input" value={form.address} onChange={set('address')} placeholder={t('Site or shop address, area, town')} autoComplete="street-address" />
                </Field>
              </div>
              <Field icon={MapPin} label={t('Pincode')} error={errors.pin}>
                <input className="input" value={form.pin} onChange={(e) => setForm((f) => ({ ...f, pin: e.target.value.replace(/\D/g, '').slice(0, 6) }))} inputMode="numeric" autoComplete="postal-code" placeholder={t('6 digits')} />
              </Field>
              <Field icon={CalendarDays} label={t('Delivery date')} error={errors.date}>
                <input type="date" className="input" value={form.date} min={new Date().toISOString().slice(0, 10)} onChange={set('date')} />
              </Field>
              <div className="sm:col-span-2">
                <Field icon={StickyNote} label={t('Note (optional)')}>
                  <textarea rows="2" className="input" value={form.notes} onChange={set('notes')} placeholder={t('Preferred brands, landmark, anything else we should know')} />
                </Field>
              </div>
            </div>
          </section>

          <div className="space-y-3 lg:hidden">
            {sendError && (
            <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <p>{sendError}</p>
              <a href={whatsappLink(t('Hi SocketKart, I want a quotation for my material list.'))} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 font-semibold text-success hover:underline"><MessageCircle size={15} /> {t('Send on WhatsApp')}</a>
            </div>
          )}
            <button disabled={sending} className="btn-primary w-full py-3.5 text-lg disabled:opacity-70">{sending ? <><Loader2 size={18} className="animate-spin" /> {t('Sending…')}</> : <><Send size={18} /> {t('Send list for quotation')}</>}</button>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <div className="card p-5">
            <h2 className="font-display font-bold text-navy">{t('Your request')}</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li className="flex justify-between"><span className="text-slate-600">{t('Files and photos')}</span><b className="text-navy">{files.length}</b></li>
              {cartItems.length > 0 && <li className="flex justify-between"><span className="text-slate-600">{t('Cart items')}</span><b className="text-navy">{cartCount}</b></li>}
            </ul>
            <div className="mt-4 hidden space-y-3 lg:block">
              {sendError && (
              <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                <p>{sendError}</p>
                <a href={whatsappLink(t('Hi SocketKart, I want a quotation for my material list.'))} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 font-semibold text-success hover:underline"><MessageCircle size={15} /> {t('Send on WhatsApp')}</a>
              </div>
            )}
              <button disabled={sending} className="btn-primary flex w-full py-3 disabled:opacity-70">{sending ? <><Loader2 size={18} className="animate-spin" /> {t('Sending…')}</> : <><Send size={18} /> {t('Send list for quotation')}</>}</button>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"><Clock size={13} /> {t('Quotation in {hours} hours, no payment now')}</p>
          </div>
          <div className="card p-5">
            <h2 className="mb-4 font-display font-bold text-navy">{t('What happens next')}</h2>
            <Steps current={hasList ? 0 : -1} />
          </div>
          <a href={whatsappLink(t('Hi SocketKart, I want a quotation for my material list.'))} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-success/30 bg-success-container p-4 text-sm text-on-success-container hover:border-success">
            <MessageCircle size={22} className="shrink-0 text-success" />
            <span><b className="block">{t('Prefer WhatsApp?')}</b>{t('Send a photo of your list to us directly.')}</span>
          </a>
        </aside>
      </form>
    </div>
  )
}
