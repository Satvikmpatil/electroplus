import { Link } from 'react-router-dom'
import { products, savePct } from '../data/products'
import { useLang } from '../i18n/LanguageContext'

// Only brands that have products in the catalogue. Logos are saved locally in public/images/brands.
const main = [
  { name: 'GM', file: 'gm.svg' },
  { name: 'Havells', file: 'havells.png' },
  { name: 'Schneider', file: 'schneider.png' },
  { name: 'ABB', file: 'abb.svg' },
  { name: 'Lisha', file: 'lisha.png' },
].filter((b) => products.some((p) => p.brand === b.name))

const stats = (b) => {
  const list = products.filter((p) => p.brand === b)
  return { count: list.length, max: list.length ? Math.max(...list.map(savePct)) : 0 }
}

function Tile({ name, file }) {
  const { t } = useLang()
  const { count, max } = stats(name)
  return (
    <Link
      to={`/products?q=${encodeURIComponent(name)}`}
      className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-navy hover:shadow-md"
    >
      <span className="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-white p-3">
        <img src={`/images/brands/${file}`} alt={`${name} logo`} className="h-full w-full object-contain" loading="lazy" />
      </span>
      <span className="mt-3 w-full border-t border-slate-100 pt-2 text-xs text-slate-500">{t(count === 1 ? '{n} product' : '{n} products', { n: count.toLocaleString('en-IN') })}</span>
      {max > 0 && <span className="text-xs font-bold text-success">{t('Up to {n}% off', { n: max })}</span>}
    </Link>
  )
}

export default function BrandRow() {
  const { t } = useLang()
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-12">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">{t('Shop by Brand')}</h2>
          <p className="text-sm text-slate-500">{t('Genuine products from trusted brands')}</p>
        </div>
        <Link to="/catalogues" className="text-sm font-semibold text-navy hover:text-brand">{t('View catalogues')}</Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {main.map((b) => <Tile key={b.name} {...b} />)}
      </div>

    </section>
  )
}
