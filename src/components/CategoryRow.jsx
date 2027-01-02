import { Link } from 'react-router-dom'
import { ArrowRight, Package } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { categoryIcon } from '../data/categoryIcons'
import { categories as live } from '../data/products'

const categories = [
  ...live.map((c) => ({ name: c.name, icon: categoryIcon(c.id), to: `/products?category=${c.id}` })),
  { name: 'Bulk Order', desc: 'Send your material list and get a wholesale quotation in {hours} hours.', icon: Package, to: '/bulk-quote', highlight: true },
]

export default function CategoryRow() {
  const { t } = useLang()
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-10">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="font-display text-2xl font-extrabold text-navy">{t('Shop by Category')}</h2>
        <Link to="/products" className="text-sm font-semibold text-navy hover:text-brand">{t('View all')}</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map(({ name, desc, icon: Icon, to, highlight }) => highlight ? (
          // Bulk Order is the main way customers buy, so it takes two columns on desktop
          // (the full row on phones) so it fills the last row of the grid at every width.
          <Link
            key={name}
            to={to}
            className="group col-span-2 flex flex-col items-center gap-3 rounded-xl border border-brand bg-brand-50 p-5 text-center transition hover:-translate-y-1 hover:shadow-md md:col-span-1 lg:col-span-2 lg:flex-row lg:gap-5 lg:text-left"
          >
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon size={32} /></span>
            <span className="flex flex-col gap-1">
              <span className="font-display text-lg font-bold text-navy">{t(name)}</span>
              <span className="text-sm text-slate-600">{t(desc)}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 self-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white group-hover:bg-brand-600 lg:self-start">{t('Send your list')} <ArrowRight size={16} /></span>
            </span>
          </Link>
        ) : (
          <Link
            key={name}
            to={to}
            className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-navy hover:shadow-md"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-navy-100 text-navy">
              <Icon size={28} />
            </span>
            <span className="font-display text-sm font-bold leading-snug text-navy sm:text-base">{t(name)}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
