import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/products'

// Each tile shows the photo of a real product in that sub-category (picked by product code).
const tiles = [
  { label: 'House Wiring', type: 'House Wiring (Single Core)', code: 'EL-WR-01-HAVELLS' },
  { label: 'Modular Switches', type: 'Modular Switches', code: 'EL-SW-01-LEGRAND' },
  { label: 'MCBs & Isolators', type: 'MCBs & Isolators', code: 'EL-SG-01-SCHNEIDER' },
  { label: 'LED Bulbs & Battens', type: 'LED Bulbs & Battens', code: 'EL-LT-01-PHILIPS' },
  { label: 'Ceiling Fans', type: 'Ceiling Fans', code: 'EL-FN-01-CROMPTON' },
  { label: 'Water Heaters', type: 'Water Heaters (Geysers)', code: 'EL-AP-01-RACOLD' },
].map((t) => ({ ...t, image: products.find((p) => p.code === t.code)?.image || '/images/no-photo.svg' }))

export default function TopCategories() {
  return (
    <section className="mx-auto max-w-[1280px] px-3 pb-12 sm:px-4">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-brand">Shop by Category</p>
          <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Explore Top Categories</h2>
        </div>
        <Link to="/products" className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand hover:text-brand-dark">
          View All <span className="hidden sm:inline">Categories</span> <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {tiles.map((t) => (
          <Link
            key={t.label}
            to={`/products?type=${encodeURIComponent(t.type)}`}
            className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-4"
          >
            <span className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-white sm:h-40">
              <img src={t.image} alt={t.label} loading="lazy" className="h-full w-full object-contain" />
            </span>
            <span className="mt-3 flex items-end justify-between gap-2">
              <span className="font-display text-sm font-bold leading-tight text-slate-800 sm:text-base">{t.label}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:bg-navy"><ArrowRight size={16} /></span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
