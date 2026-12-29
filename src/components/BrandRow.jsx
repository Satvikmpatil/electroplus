import { Link } from 'react-router-dom'
import { products, savePct } from '../data/products'

// Logos are saved locally in public/images/brands.
const main = [
  { name: 'GM', file: 'gm.svg' },
  { name: 'Polycab', file: 'polycab.png' },
  { name: 'Lisha', file: 'lisha.png' },
  { name: 'Anchor', file: 'anchor.png' },
  { name: 'Havells', file: 'havells.png' },
  { name: 'Schneider', file: 'schneider.png' },
]
const more = [
  { name: 'Philips', file: 'philips.png' },
  { name: 'Syska', file: 'syska.png' },
  { name: 'L&T', file: 'lt.png' },
  { name: 'Finolex', file: 'finolex.png' },
  { name: 'Crompton', file: 'crompton.png' },
  { name: 'Orient', file: 'orient.png' },
  { name: 'Bajaj', file: 'bajaj.png' },
]

const stats = (b) => {
  const list = products.filter((p) => p.brand === b)
  return { count: list.length, max: list.length ? Math.max(...list.map(savePct)) : 0 }
}

function Tile({ name, file, small }) {
  const { count, max } = stats(name)
  return (
    <Link
      to={`/products?q=${encodeURIComponent(name)}`}
      className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-navy hover:shadow-md"
    >
      <span className={`flex w-full items-center justify-center overflow-hidden rounded-lg bg-white p-3 ${small ? 'h-16' : 'h-24'}`}>
        <img src={`/images/brands/${file}`} alt={`${name} logo`} className="h-full w-full object-contain" loading="lazy" />
      </span>
      <span className="mt-3 w-full border-t border-slate-100 pt-2 text-xs text-slate-500">{count} {count === 1 ? 'product' : 'products'}</span>
      {max > 0 && <span className="text-xs font-bold text-success">Up to {max}% off</span>}
    </Link>
  )
}

export default function BrandRow() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">Shop by Brand</h2>
          <p className="text-sm text-slate-500">100% genuine products from trusted brands</p>
        </div>
        <Link to="/catalogues" className="text-sm font-semibold text-navy hover:text-brand">View catalogues</Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {main.map((b) => <Tile key={b.name} {...b} />)}
      </div>

      <p className="mb-3 mt-8 text-sm font-semibold text-navy">More brands</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {more.map((b) => <Tile key={b.name} {...b} small />)}
      </div>
    </section>
  )
}
