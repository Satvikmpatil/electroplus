import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/products'

// Photos come from the catalogue (picked by product code). Wires have no photo in the price lists, so a generic image is used.
const tiles = [
  { label: 'Wires & Cables', type: 'Wires & Cables', image: '/images/wire.jpg' },
  { label: 'Switches', type: 'Switches', code: '10AC2007XSWAAFT' },
  { label: 'Lighting', type: 'LED Lights & Bulbs', code: '20DL39R100GWHFT' },
  { label: 'Circuit Breakers', type: 'Circuit Breakers', code: '40GHDCX10MPNAFT' },
  { label: 'Fans & Regulators', type: 'Fans & Regulators', code: '10AB1033XRGEAFT' },
  { label: 'Sockets & Plugs', type: 'Sockets & Plugs', code: '10GM3001XPTABFT' },
].map((t) => ({ ...t, image: t.image || products.find((p) => p.code === t.code)?.image }))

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
