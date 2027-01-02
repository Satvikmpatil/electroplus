import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, ShieldCheck, Store, Truck, Receipt, UploadCloud, Camera, MessageCircle, CheckCircle2 } from 'lucide-react'
import CategoryRow from '../components/CategoryRow'
import PromoBanner from '../components/PromoBanner'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import TopCategories from '../components/TopCategories'
import BrandRow from '../components/BrandRow'
import FeaturedProducts from '../components/FeaturedProducts'
import { FILE_TYPES, whatsappLink } from '../data/bulk'
import { useLang } from '../i18n/LanguageContext'
import { products } from '../data/products'

const features = [
  [ShieldCheck, '100% genuine', 'brands'],
  [Store, 'Verified', 'wholesalers'],
  [Receipt, 'GST invoice', 'on every order'],
  [Truck, 'Site delivery', 'across North Karnataka'],
]

// The first thing on the page: drop a list and go straight to the quote request with it attached.
function SendList() {
  const { t } = useLang()
  const nav = useNavigate()
  const fileRef = useRef(null)
  const camRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const go = (list) => list.length && nav('/bulk-quote', { state: { files: [...list] } })
  return (
    <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-2xl sm:p-6">
      <h2 className="font-display text-xl font-extrabold text-navy">{t('Get a quotation for your list')}</h2>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); go(e.dataTransfer.files) }}
        className={`mt-4 rounded-xl border-2 border-dashed p-5 text-center transition ${drag ? 'border-brand bg-brand-50' : 'border-slate-300 bg-navy-50/60'}`}
      >
        <UploadCloud size={34} className="mx-auto text-navy" />
        <p className="mt-2 text-sm font-semibold text-navy">{t('Drop your Excel, PDF or photo here')}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => fileRef.current?.click()} className="btn-primary px-3 py-2.5 text-sm"><UploadCloud size={16} /> {t('Upload list')}</button>
          <button type="button" onClick={() => camRef.current?.click()} className="btn-outline bg-white px-3 py-2.5 text-sm"><Camera size={16} /> {t('Take photo')}</button>
        </div>
        <input ref={fileRef} type="file" multiple accept={FILE_TYPES.map((e) => `.${e}`).join(',')} className="hidden" onChange={(e) => go(e.target.files)} />
        <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => go(e.target.files)} />
      </div>
      <div className="mt-3 text-sm">
        <a href={whatsappLink(t('Hi SocketKart, I want a quotation for my material list.'))} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 font-semibold text-success hover:border-success"><MessageCircle size={16} /> {t('WhatsApp it')}</a>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-success" /> {t('Quotation in {hours} hours on WhatsApp or email')}</li>
        <li className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-success" /> {t('No payment until you accept the price')}</li>
      </ul>
    </div>
  )
}

export default function Home() {
  const { t } = useLang()
  return (
    <>
      <section className="bg-brand-navy text-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-10 md:grid-cols-[minmax(0,1fr)_420px] md:gap-12 md:py-16">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-dark">
              <MapPin size={14} /> {t('Bulk electricals for North Karnataka')}
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
              {t('Send your material list. Get a wholesale quotation in {hours} hours.')}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-blue-100">
              {t("Need any electrical item? We supply it all. Even if you can't find it on the website, add it to your list and we will get it for you. Don't worry.")}
            </p>
            <Link to="/products" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline">
              {t('Or browse {n} products by brand', { n: products.length })} <ArrowRight size={17} />
            </Link>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              {features.map(([Icon, a, b]) => (
                <div key={a} className="flex items-center gap-2.5">
                  <Icon size={26} className="shrink-0 text-brand-light" />
                  <p className="text-xs leading-tight text-blue-100"><b className="block text-sm text-white">{t(a)}</b>{t(b)}</p>
                </div>
              ))}
            </div>
          </div>
          <SendList />
        </div>
      </section>
      <HowItWorks />
      <CategoryRow />
      <div className="h-10" />
      <TopCategories />
      <FeaturedProducts />
      <PromoBanner />
      <BrandRow />
      <Testimonials />
    </>
  )
}
