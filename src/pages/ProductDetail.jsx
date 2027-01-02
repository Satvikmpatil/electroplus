import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ChevronRight, ClipboardList, ShoppingCart, Zap, Truck, ShieldCheck, BadgePercent } from 'lucide-react'
import QtyInput from '../components/QtyInput'
import ProductCard from '../components/ProductCard'
import OptionPicker, { pickState } from '../components/OptionPicker'
import { categories, getProduct, inr, onRequest, products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useLang } from '../i18n/LanguageContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { t } = useLang()
  const p = getProduct(id)
  const { add } = useCart()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [sp] = useSearchParams()
  const fromUrl = () => Object.fromEntries((p?.options || []).filter((o) => o.values.includes(sp.get(o.key))).map((o) => [o.key, sp.get(o.key)]))
  const [picked, setPicked] = useState(fromUrl)
  useEffect(() => { setQty(1); setPicked(fromUrl()) }, [id])
  const [needPick, setNeedPick] = useState(false)

  const similar = useMemo(() => {
    if (!p) return []
    const series = p.specs[0]
    const rank = (x) => (x.specs[0] === series ? 0 : 1)
    return products
      .filter((x) => x.id !== p.id && x.brand === p.brand && x.category === p.category)
      .sort((a, b) => rank(a) - rank(b) || Number(b.hasPhoto) - Number(a.hasPhoto))
      .slice(0, 8)
  }, [p])

  if (!p) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-extrabold text-navy">{t('Product not found')}</h1>
        <Link to="/products" className="btn-primary mt-5 inline-flex">{t('Browse all products')}</Link>
      </div>
    )
  }

  const catName = categories.find((c) => c.id === p.category)?.name
  const rows = [[t('Brand'), p.brand], [t('Model / Code'), p.code], ...p.specs.map((s, i) => {
    const k = s.indexOf(': ')
    return k > 0 ? [t(s.slice(0, k).replace(/^./, (c) => c.toUpperCase())), s.slice(k + 2)] : [t(i === 0 ? 'Series' : 'Detail'), s]
  })]

  const { opt } = pickState(p.options, picked)
  const addToCart = (go) => {
    if (p.options && !opt) { setNeedPick(true); return }
    setNeedPick(false)
    add(p.id, qty, opt)
    if (go) navigate('/cart')
  }
  const buyNow = () => addToCart(true)

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6">
      <nav className="mb-5 flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link to="/" className="hover:text-navy">{t('Home page')}</Link><ChevronRight size={14} />
        <Link to={`/products?category=${p.category}`} className="hover:text-navy">{t(catName)}</Link><ChevronRight size={14} />
        <Link to={`/products?q=${encodeURIComponent(p.brand)}`} className="hover:text-navy">{p.brand}</Link><ChevronRight size={14} />
        <span className="line-clamp-1 text-slate-700">{p.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="card flex items-center justify-center bg-navy-50 p-6 lg:sticky lg:top-24 lg:h-fit">
          <img src={p.image} alt={p.name} className="max-h-[480px] w-full object-contain mix-blend-multiply" />
        </div>

        <div>
          <Link to={`/products?q=${encodeURIComponent(p.brand)}`} className="text-sm font-bold text-navy hover:text-brand">{t('Visit {brand} products', { brand: p.brand })}</Link>
          <h1 className="mt-1 font-display text-2xl font-extrabold leading-snug text-slate-900">{p.name}</h1>
          <p className="mt-1 text-sm text-slate-500">{t('Code: {code}', { code: p.code })}</p>

          <div className="mt-5 flex items-baseline gap-3">
            {onRequest(p)
              ? <><span className="font-display text-3xl font-extrabold text-brand-dark">{t('Price on request')}</span><span className="text-sm text-slate-400">{t('add to cart and we send you a quotation')}</span></>
              : <><span className="font-display text-4xl font-extrabold text-navy">{inr(p.price)}</span><span className="text-sm text-slate-400">{t('MRP (catalogue list price)')}</span></>}
          </div>

          <div className="mt-5 rounded-xl border border-brand/40 bg-brand-50 p-4">
            <p className="flex items-center gap-2 font-semibold text-brand-dark"><BadgePercent size={18} /> {t('Buying 10 or more?')}</p>
            <p className="mt-1 text-sm text-slate-600">{t('Ask for a wholesale bulk quote. We collect prices from verified wholesalers and reply with a quotation.')}</p>
            <Link to="/bulk-quote" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-brand"><ClipboardList size={15} /> {t('Get a bulk quote')}</Link>
          </div>

          {p.options && (
            <div className="mt-6">
              <OptionPicker options={p.options} picked={picked} setPicked={setPicked} showMissing={needPick} />
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-semibold text-navy">{t('Quantity')}</span>
            <QtyInput width="w-24" value={qty} min={1} onChange={setQty} />
          </div>
          <div className="mt-4 flex gap-3">
            <button onClick={() => addToCart(false)} className="btn-outline flex-1 py-3"><ShoppingCart size={18} /> {t('Add to Cart')}</button>
            <button onClick={buyNow} className="btn-primary flex-1 py-3"><Zap size={18} /> {t('Buy Now')}</button>
          </div>
          {!onRequest(p) && <p className="mt-2 text-sm text-slate-500">{t('Total:')} <b className="text-navy">{inr(p.price * qty)}</b></p>}

          <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <p className="flex items-start gap-2"><Truck size={18} className="mt-0.5 shrink-0 text-navy" /> {t('Delivery across North Karnataka')}</p>
            <p className="flex items-start gap-2"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-navy" /> {t('Genuine {brand} product', { brand: p.brand })}</p>
          </div>

          <section className="mt-8">
            <h2 className="mb-3 font-display text-lg font-bold text-navy">{t('Specifications')}</h2>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              {rows.map(([k, v], i) => (
                <div key={k + i} className={`grid grid-cols-[9rem_1fr] gap-3 px-4 py-2.5 text-sm ${i % 2 ? 'bg-white' : 'bg-navy-50/60'}`}>
                  <span className="text-slate-500">{k}</span><span className="break-words font-medium text-slate-800">{v}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-display text-2xl font-extrabold text-navy">{t('Similar Products')}</h2>
            <Link to={`/products?category=${p.category}`} className="text-sm font-semibold text-navy hover:text-brand">{t('View all')}</Link>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-3">
            {similar.map((s) => <div key={s.id} className="w-64 shrink-0"><ProductCard p={s} /></div>)}
          </div>
        </section>
      )}
    </div>
  )
}
