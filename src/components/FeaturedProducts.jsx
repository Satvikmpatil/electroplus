import { Link } from 'react-router-dom'
import { getProductByCode } from '../data/products'
import ProductCard from './ProductCard'
import { useLang } from '../i18n/LanguageContext'

// A mix across categories, all with photos: wire, switch, MCB, RCCB, fan.
const POPULAR = ['EL-WR-01-POLYCAB', 'EL-SW-01-LEGRAND', 'EL-SG-01-SCHNEIDER', 'EL-SG-02-LEGRAND', 'EL-FN-01-CROMPTON']

export default function FeaturedProducts() {
  const { t } = useLang()
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">{t('Popular Products')}</h2>
          <p className="text-sm text-slate-500">{t('From our brand price lists, delivered to your city')}</p>
        </div>
        <Link to="/products" className="text-sm font-semibold text-navy hover:text-brand">{t('Browse all products')}</Link>
      </div>
      {/* Swipeable row on phones and tablets (5 cards don't fill a 2- or 3-column grid evenly), 5 across on desktop. */}
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
        {POPULAR.map(getProductByCode).filter(Boolean).map((p) => <div key={p.id} className="grid w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-auto"><ProductCard p={p} /></div>)}
      </div>
    </section>
  )
}
