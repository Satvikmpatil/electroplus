import { Link } from 'react-router-dom'
import { Home, Factory, Building2, Tractor, Package } from 'lucide-react'

const categories = [
  { name: 'Home', desc: 'Switches, wires, MCBs, lights & fans', icon: Home, to: '/products?category=home' },
  { name: 'Industry', desc: 'Contactors, panels & heavy cables', icon: Factory, to: '/products?category=industry' },
  { name: 'Construction & Commercial', desc: 'Wiring, DBs & lighting for sites and shops', icon: Building2, to: '/products?category=construction' },
  { name: 'Agriculture', desc: 'Pump starters, cables & farm power', icon: Tractor, to: '/products?category=agriculture' },
  { name: 'Bulk Order', desc: 'Slab pricing for large quantities', icon: Package, to: '/bulk-quote', highlight: true },
]

export default function CategoryRow() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-10">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="font-display text-2xl font-extrabold text-navy">Shop by Category</h2>
        <Link to="/products" className="text-sm font-semibold text-navy hover:text-brand">View all</Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map(({ name, desc, icon: Icon, to, highlight }) => (
          <Link
            key={name}
            to={to}
            className={`group flex flex-col items-center gap-3 rounded-xl border p-5 text-center transition hover:-translate-y-1 hover:shadow-md ${
              highlight ? 'border-brand bg-brand-50' : 'border-slate-200 bg-white hover:border-navy'
            }`}
          >
            <span className={`grid h-14 w-14 place-items-center rounded-full ${highlight ? 'bg-brand text-white' : 'bg-navy-100 text-navy'}`}>
              <Icon size={28} />
            </span>
            <span className="font-display text-base font-bold text-navy">{name}</span>
            <span className="text-xs text-slate-600">{desc}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
